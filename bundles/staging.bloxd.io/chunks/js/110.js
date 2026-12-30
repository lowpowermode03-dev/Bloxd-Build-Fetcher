export const id = 110;
export const ids = [110, 134];
export const modules = {
    8451: (mm, Hm, Um) => {
        Um.r(Hm), Um.d(Hm, {
          default: () => LB
        });
        var dm = Um(50),
          xm = Um(1319),
          Am = Um.n(xm),
          Dm = Um(2e3),
          Bm = Um(2008),
          Pm = Um(14),
          Lm = Um(65),
          Fm = Um(8455),
          hm = Um(8470),
          bm = Um(8474),
          am = Um(6100),
          km = Um(1361);
        const Rm = "/textures/docs/icons";

        function lm(mm) {
          let {
            name: Hm,
            isTinted: Um,
            className: dm,
            style: xm
          } = mm;
          const Dm = `${Rm}/${Hm}.png`;
          return Um ? (0, km.jsxs)("span", {
            className: Am()("DocsPixelIcon", "Tinted", dm),
            "aria-hidden": "true",
            style: xm,
            children: [(0, km.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${Dm}")`,
                WebkitMaskImage: `url("${Dm}")`
              }
            }), (0, km.jsx)("img", {
              src: Dm,
              alt: ""
            })]
          }) : (0, km.jsx)("img", {
            className: Am()("DocsPixelIcon", dm),
            src: Dm,
            alt: "",
            "aria-hidden": "true",
            style: xm
          })
        }
        const Im = 1500;

        function Nm() {
          const [mm, Hm] = (0, dm.useState)(null);
          (0, dm.useEffect)((() => {
            if (null === mm) return;
            const Um = setTimeout((() => {
              Hm(null)
            }), Im);
            return () => {
              clearTimeout(Um)
            }
          }), [mm]);
          return [mm, mm => {
            (0, am.g)(mm).then((() => {
              Hm({
                text: mm,
                failed: !1
              })
            }), (Um => {
              console.error("Could not copy to the clipboard", Um), Hm({
                text: mm,
                failed: !0
              })
            }))
          }]
        }

        function sm(mm) {
          let {
            text: Hm,
            label: Um,
            className: dm
          } = mm;
          const [xm, Dm] = Nm(), Bm = !1 === (null === xm || void 0 === xm ? void 0 : xm.failed);
          return (0, km.jsxs)("button", {
            type: "button",
            className: Am()("DocsCopyButton", dm, {
              Copied: Bm
            }),
            title: "Copy to clipboard",
            "aria-label": Um ? void 0 : `Copy ${Hm}`,
            onClick: mm => {
              mm.stopPropagation(), Dm(Hm)
            },
            children: [(0, km.jsx)(lm, {
              name: Bm ? "check" : "copy"
            }), Um && (0, km.jsx)("span", {
              children: Bm ? "Copied" : null !== xm && void 0 !== xm && xm.failed ? "Copy failed" : Um
            })]
          })
        }
        const pm = "vec[234N][fiuh]?|mat[234CRN]x[234CRN][fh]?",
          Mm = new RegExp(`(?:${pm}|array|ptr)<[^<>]*(?:<[^<>]*>[^<>]*)?>|(?:vec[234N][fiuh]|mat[234CRN]x[234CRN][fh]|f32|f16|i32|u32)\\b`, "y");

        function Km(mm, Hm) {
          let Um = "",
            dm = 0;
          for (; dm < mm.length;) {
            var xm;
            const Am = null !== (xm = mm[dm - 1]) && void 0 !== xm ? xm : " ",
              Dm = !/[\w`#.]/.test(Am) ? Qm(mm, dm, Hm) : 0;
            Dm > 0 ? (Um += `\`${mm.slice(dm,dm+Dm)}\``, dm += Dm) : (Um += mm[dm], dm++)
          }
          return Um
        }

        function Qm(mm, Hm, Um) {
          var dm;
          const xm = mm.slice(Hm),
            Am = /^#(?:ifdef|ifndef|else|endif|define)\b/.exec(xm);
          if (Am) return Am[0].length;
          const Dm = /^[\w-]+\.(?:png|md|wgsl|json|zip)\b/.exec(xm);
          if (Dm) return Dm[0].length;
          Mm.lastIndex = 0;
          const Bm = Mm.exec(xm);
          if (Bm) return Bm[0].length + cm(xm, Bm[0].length);
          const Pm = /^!?([A-Za-z_]\w*)/.exec(xm);
          if (!Pm) return 0;
          const Lm = Pm[1],
            Fm = /^(?:bloxd[A-Z0-9]|Bloxd[A-Z]|BLOXD_)/.test(Lm);
          let hm = Pm[0].length;
          if ((Fm || /^[a-z]/.test(Lm)) && "*" === xm[hm] && !/\w/.test(null !== (dm = xm[hm + 1]) && void 0 !== dm ? dm : "")) return hm + 1;
          const bm = /^<[\w<>, ]*>/.exec(xm.slice(hm)),
            am = hm + (bm && Um.has(Lm) ? bm[0].length : 0),
            km = cm(xm, am);
          if (km > 0 && (Fm || Um.has(Lm))) hm = am + km;
          else if (!Fm && ! function(mm, Hm) {
              return Hm.has(mm) && !qm.has(mm) || /^[a-z][a-z0-9]*[A-Z0-9]\w*$/.test(mm)
            }(Lm, Um)) return 0;
          const Rm = /^(?:\.[A-Za-z_]\w*)+/.exec(xm.slice(hm));
          return hm + (Rm ? Rm[0].length : 0)
        }
        const qm = new Set("abs all any ceil clamp cross degrees distance dot exp floor length log max min pow radians round select sign step".split(" "));

        function cm(mm, Hm) {
          if ("(" !== mm[Hm]) return 0;
          let Um = 0;
          for (let dm = Hm; dm < mm.length; dm++)
            if ("(" === mm[dm]) Um++;
            else if (")" === mm[dm] && (Um--, 0 === Um)) return dm - Hm + 1;
          return 0
        }

        function Xm(mm, Hm) {
          const Um = [];
          let dm = [],
            xm = [],
            Am = !1;
          const Dm = () => {
              dm.length > 0 && (Um.push(Km(dm.join(" "), Hm)), dm = [])
            },
            Bm = () => {
              xm.length > 0 && (Um.push(xm.map((mm => `- ${Km(mm,Hm)}`)).join("\n")), xm = []), Am = !1
            };
          for (const Pm of mm) {
            const mm = /^([A-Z][A-Z/]+):\s+(.*)$/.exec(Pm);
            "" === Pm.trim() ? (Dm(), Bm()) : Pm.startsWith("- ") ? (Dm(), xm.push(Pm.slice(2))) : mm ? (Dm(), xm.push(`**${mm[1]}**: ${mm[2]}`)) : /^\s/.test(Pm) && xm.length > 0 ? xm[xm.length - 1] += ` ${Pm.trim()}` : Am ? xm.push(Pm) : /^\w+:$/.test(Pm) && 0 === dm.length ? (Bm(), dm.push(Pm), Dm(), Am = !0) : (Bm(), dm.push(Pm))
          }
          return Dm(), Bm(), Um.join("\n\n")
        }
        Fm.e.registerLanguage("javascript", hm.b), Fm.e.registerLanguage("typescript", bm.e), Fm.e.registerLanguage("wgsl", (function(mm) {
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
              match: new RegExp(`\\b(?:${pm}|Bloxd\\w*)\\b`)
            }, {
              scope: "number",
              match: /\b(?:0[xX][0-9a-fA-F]+|\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)[fhiu]?\b/
            }, {
              scope: "title.function",
              match: /\b(?!(?:if|for|while|switch|return|loop)\b)[A-Za-z_]\w*(?=\s*(?:<[\w<>, ]*>)?\()/
            }]
          }
        }));
        const tm = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript",
            wgsl: "wgsl"
          },
          jm = {
            javascript: "JavaScript",
            typescript: "TypeScript",
            wgsl: "WGSL"
          },
          Zm = 24;

        function Cm(mm) {
          let {
            code: Hm,
            lang: Um,
            compact: xm = !1
          } = mm;
          const Dm = (0, dm.useMemo)((() => function(mm, Hm) {
              const Um = tm[Hm];
              return Um ? Fm.e.highlight(mm, {
                language: Um
              }).value : mm.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(Hm, Um)), [Hm, Um]),
            Bm = Hm.split("\n").length,
            Pm = !xm && Bm > Zm + 6,
            [Lm, hm] = (0, dm.useState)(!1),
            bm = tm[Um];
          return (0, km.jsxs)("div", {
            className: Am()("DocsCodeBlock", {
              Compact: xm,
              Collapsed: Pm && !Lm
            }),
            children: [!xm && (0, km.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, km.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: bm ? jm[bm] : "Text"
              }), (0, km.jsx)(sm, {
                text: Hm,
                label: "Copy"
              })]
            }), (0, km.jsx)("pre", {
              children: (0, km.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: Dm
                }
              })
            }), Pm && (0, km.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": Lm,
              onClick: () => {
                hm(!Lm)
              },
              children: [(0, km.jsx)(lm, {
                name: Lm ? "chevron-up" : "chevron-down"
              }), Lm ? "Show less" : `Show all ${Bm} lines`]
            })]
          })
        }
        var nm = Um(8523);
        var om = Um(8483);
        const zm = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function Jm(mm) {
          const Hm = new Map;
          let Um, dm = [],
            xm = !1;
          const Am = () => {
            Um && Hm.set(Um.name, Um.lines.join("\n").trimEnd())
          };
          for (const Dm of mm.split("\n")) {
            const mm = Dm.match(zm);
            xm || Dm.startsWith("/*") ? (xm || (Am(), Um = void 0), dm.push(Dm), xm = !Dm.includes("*/")) : mm ? (Am(), Um = {
              name: mm[1],
              lines: [...dm, Dm]
            }, dm = []) : Um && (Dm.startsWith(" ") || Dm.startsWith("\t") || /^[}\])|]/.test(Dm)) ? Um.lines.push(Dm) : Um && "" !== Dm.trim() && (Am(), Um = void 0)
          }
          return Am(), Hm
        }
        var um = Um(8499),
          Tm = Um(8506),
          em = Um(8515);
        const Sm = "# Block Textures\n\nThe 1034 block textures a shader pack can name, the texture pack files and the\nblocks that use them. After `bloxdTextureId`, case and underscores don't matter,\nso `bloxdTextureIdGrassTop` and `bloxdTextureId_grass_top` are the same texture.\nAnimated textures are named without their frame number.\nSee `bloxdTexel` in `bloxd-api.wgsl` for how to read them.\n\n| Name                                           | File                                          | Blocks |\n| ---------------------------------------------- | --------------------------------------------- | --- |\n| `bloxdTextureIdAlloyKilnBack`                  | `alloy_kiln_back.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnFront`                 | `alloy_kiln_front.png`                        | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSide`                  | `alloy_kiln_side.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSideRunning`           | `alloy_kiln_side_running0.png` (0-3)          | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnTop`                   | `alloy_kiln_top.png`                          | Alloy Kiln |\n| `bloxdTextureIdAndesiteBrick`                  | `andesite_brick.png`                          | Andesite Bricks, Andesite Bricks Slab, Andesite Bricks Stairs |\n| `bloxdTextureIdAppleBlockBottom`               | `apple_block_bottom.png`                      | Apple Block |\n| `bloxdTextureIdAppleBlockSide`                 | `apple_block_side.png`                        | Apple Block |\n| `bloxdTextureIdAppleBlockTop`                  | `apple_block_top.png`                         | Apple Block |\n| `bloxdTextureIdArmourLuckyBlock`               | `armour_lucky_block.png`                      | Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockRare`           | `armour_lucky_block_rare.png`                 | Rare Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockSuper`          | `armour_lucky_block_super.png`                | Super Armour Lucky Block |\n| `bloxdTextureIdAsh`                            | `ash.png`                                     | Ash |\n| `bloxdTextureIdAtomicBenchSide`                | `atomic_bench_side.png`                       | Atomic Bench |\n| `bloxdTextureIdAtomicBenchTop`                 | `atomic_bench_top.png`                        | Atomic Bench |\n| `bloxdTextureIdAtomicBombSide`                 | `atomic_bomb_side.png`                        | Atomic Bomb |\n| `bloxdTextureIdAtomicBombTop`                  | `atomic_bomb_top.png`                         | Atomic Bomb |\n| `bloxdTextureIdAtomicSpire`                    | `atomic_spire.png`                            | _Atomic Spire |\n| `bloxdTextureIdAutoBenchBack`                  | `auto_bench_back.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchFront`                 | `auto_bench_front.png`                        | Assembler |\n| `bloxdTextureIdAutoBenchSide`                  | `auto_bench_side.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchSideRunning`           | `auto_bench_side_running0.png` (0-3)          | Assembler |\n| `bloxdTextureIdAutoBenchTop`                   | `auto_bench_top.png`                          | Assembler |\n| `bloxdTextureIdAutocrafterBottom`              | `autocrafter_bottom.png`                      | Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteBottom`        | `autocrafter_lunite_bottom.png`               | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteSide`          | `autocrafter_lunite_side.png`                 | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterSide`                | `autocrafter_side.png`                        | Auto Crafter |\n| `bloxdTextureIdBananaBlockSide`                | `banana_block_side.png`                       | Banana Block |\n| `bloxdTextureIdBananaBlockTop`                 | `banana_block_top.png`                        | Banana Block |\n| `bloxdTextureIdBatteryCasing`                  | `battery_casing.png`                          | Battery Casing, Battery Controller |\n| `bloxdTextureIdBatteryCell`                    | `battery_cell.png`                            | Battery Cell |\n| `bloxdTextureIdBatteryCellBottom`              | `battery_cell_bottom.png`                     | Battery Cell |\n| `bloxdTextureIdBatteryCellRunning`             | `battery_cell_running0.png` (0-3)             | Battery Cell |\n| `bloxdTextureIdBatteryCellTop`                 | `battery_cell_top.png`                        | Battery Cell |\n| `bloxdTextureIdBatteryControllerFront`         | `battery_controller_front.png`                | Battery Controller |\n| `bloxdTextureIdBatteryControllerFrontRunning`  | `battery_controller_front_running0.png` (0-3) | Battery Controller |\n| `bloxdTextureIdBeacon`                         | `beacon.png`                                  | Beacon |\n| `bloxdTextureIdBedrock`                        | `bedrock.png`                                 | Bedrock |\n| `bloxdTextureIdBeetrootBlockBottom`            | `beetroot_block_bottom.png`                   | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockSide`              | `beetroot_block_side.png`                     | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockTop`               | `beetroot_block_top.png`                      | Beetroot Block |\n| `bloxdTextureIdBeltDropSide`                   | `belt_drop_side.png`                          | Belt Drop |\n| `bloxdTextureIdBeltDropTop`                    | `belt_drop_top.png`                           | Belt Drop |\n| `bloxdTextureIdBeltLiftSide`                   | `belt_lift_side.png`                          | Belt Lift |\n| `bloxdTextureIdBeltLiftTop`                    | `belt_lift_top.png`                           | Belt Lift |\n| `bloxdTextureIdBeltLoaderSlabFront`            | `belt_loader_slab_front.png`                  | Belt Loader |\n| `bloxdTextureIdBeltLoaderTop`                  | `belt_loader_top.png`                         | Belt Loader |\n| `bloxdTextureIdBeltTunnelBack`                 | `belt_tunnel_back.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelExitTop`              | `belt_tunnel_exit_top.png`                    | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelMouth`                | `belt_tunnel_mouth.png`                       | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelSide`                 | `belt_tunnel_side.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelTop`                  | `belt_tunnel_top.png`                         | Belt Tunnel |\n| `bloxdTextureIdBlackConcrete`                  | `black_concrete.png`                          | Black Concrete, Black Concrete Slab, Black Concrete Stairs |\n| `bloxdTextureIdBlackGlazedTerracotta`          | `black_glazed_terracotta.png`                 | Black Ceramic |\n| `bloxdTextureIdBlackPlanks`                    | `black_planks.png`                            | Black Planks |\n| `bloxdTextureIdBlackPortal`                    | `black_portal0.png` (0-3)                     | Black Portal |\n| `bloxdTextureIdBlackSpawnBlockSide`            | `black_spawn_block_side.png`                  | Spawn Block (Black) |\n| `bloxdTextureIdBlackSpawnBlockTop`             | `black_spawn_block_top.png`                   | Spawn Block (Black) |\n| `bloxdTextureIdBlockDestroyerTntSide`          | `block_destroyer_tnt_side.png`                | Block Destroyer TNT |\n| `bloxdTextureIdBlockDestroyerTntTop`           | `block_destroyer_tnt_top.png`                 | Block Destroyer TNT |\n| `bloxdTextureIdBlueConcrete`                   | `blue_concrete.png`                           | Blue Concrete, Blue Concrete Slab, Blue Concrete Stairs |\n| `bloxdTextureIdBlueGenSpawnCoal`               | `blue_gen_spawn_coal.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnIron`               | `blue_gen_spawn_iron.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnTop`                | `blue_gen_spawn_top.png`                      | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGlazedTerracotta`           | `blue_glazed_terracotta.png`                  | Blue Ceramic |\n| `bloxdTextureIdBlueLuckyBlock`                 | `blue_lucky_block.png`                        | Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockRare`             | `blue_lucky_block_rare.png`                   | Rare Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockSuper`            | `blue_lucky_block_super.png`                  | Super Armour Lucky Block |\n| `bloxdTextureIdBluePlanks`                     | `blue_planks.png`                             | Blue Planks |\n| `bloxdTextureIdBluePortal`                     | `blue_portal0.png` (0-3)                      | Blue Portal |\n| `bloxdTextureIdBlueSpawnBlockSide`             | `blue_spawn_block_side.png`                   | Spawn Block (Blue) |\n| `bloxdTextureIdBlueSpawnBlockTop`              | `blue_spawn_block_top.png`                    | Goal Block (Blue), Spawn Block (Blue) |\n| `bloxdTextureIdBoneBlockSide`                  | `bone_block_side.png`                         | Bone Block |\n| `bloxdTextureIdBoneBlockTop`                   | `bone_block_top.png`                          | Bone Block |\n| `bloxdTextureIdBookshelf`                      | `bookshelf.png`                               | Bookshelf |\n| `bloxdTextureIdBookshelf1`                     | `bookshelf_1.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf2`                     | `bookshelf_2.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf3`                     | `bookshelf_3.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf4`                     | `bookshelf_4.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf5`                     | `bookshelf_5.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelfEmpty`                 | `bookshelf_empty.png`                         | Empty Bookshelf |\n| `bloxdTextureIdBouncyBombBlock`                | `bouncy_bomb_block.png`                       | Bouncy Bomb Block |\n| `bloxdTextureIdBowlingAlleyFloor`              | `bowling_alley_floor.png`                     | Bowling Alley Floor |\n| `bloxdTextureIdBreadBlockBack`                 | `bread_block_back.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockFront`                | `bread_block_front.png`                       | Bread Block |\n| `bloxdTextureIdBreadBlockSide`                 | `bread_block_side.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockTop`                  | `bread_block_top.png`                         | Bread Block |\n| `bloxdTextureIdBrick`                          | `brick.png`                                   | Bricks, Bricks Slab, Bricks Stairs |\n| `bloxdTextureIdBrownConcrete`                  | `brown_concrete.png`                          | Brown Concrete, Brown Concrete Slab, Brown Concrete Stairs |\n| `bloxdTextureIdBrownGlazedTerracotta`          | `brown_glazed_terracotta.png`                 | Brown Ceramic |\n| `bloxdTextureIdBrownMushroomBlock`             | `brown_mushroom_block.png`                    | Brown Mushroom Block |\n| `bloxdTextureIdBrownPlanks`                    | `brown_planks.png`                            | Brown Planks |\n| `bloxdTextureIdBrownPortal`                    | `brown_portal0.png` (0-3)                     | Brown Portal |\n| `bloxdTextureIdBrownSpawnBlockSide`            | `brown_spawn_block_side.png`                  | Spawn Block (Brown) |\n| `bloxdTextureIdBrownSpawnBlockTop`             | `brown_spawn_block_top.png`                   | Spawn Block (Brown) |\n| `bloxdTextureIdBuildingLuckyBlock`             | `building_lucky_block.png`                    | Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockRare`         | `building_lucky_block_rare.png`               | Rare Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockSuper`        | `building_lucky_block_super.png`              | Super Building Lucky Block |\n| `bloxdTextureIdBurnerDrillBack`                | `burner_drill_back.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillBottom`              | `burner_drill_bottom.png`                     | Burner Drill |\n| `bloxdTextureIdBurnerDrillFront`               | `burner_drill_front.png`                      | Burner Drill |\n| `bloxdTextureIdBurnerDrillSide`                | `burner_drill_side.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillSideRunning`         | `burner_drill_side_running0.png` (0-3)        | Burner Drill |\n| `bloxdTextureIdBurnerDrillTop`                 | `burner_drill_top.png`                        | Burner Drill |\n| `bloxdTextureIdCactusDry`                      | `cactus_dry.png`                              | Dry Fat Cactus |\n| `bloxdTextureIdCactusTop`                      | `cactus_top.png`                              | Fat Cactus |\n| `bloxdTextureIdCarrotBlockBottom`              | `carrot_block_bottom.png`                     | Carrot Block |\n| `bloxdTextureIdCarrotBlockSide`                | `carrot_block_side.png`                       | Carrot Block |\n| `bloxdTextureIdCarrotBlockTop`                 | `carrot_block_top.png`                        | Carrot Block, Carrot Helper |\n| `bloxdTextureIdCarvedMessyStone`               | `carved_messy_stone.png`                      | Carved Messy Stone |\n| `bloxdTextureIdCarvedPumpkin`                  | `carved_pumpkin.png`                          | Carved Pumpkin |\n| `bloxdTextureIdCentrifugeBack`                 | `centrifuge_back.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeBackRunning`          | `centrifuge_back_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeBottom`               | `centrifuge_bottom.png`                       | Centrifuge |\n| `bloxdTextureIdCentrifugeSide`                 | `centrifuge_side.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlip`             | `centrifuge_side_flip.png`                    | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlipRunning`      | `centrifuge_side_flip_running0.png` (0-3)     | Centrifuge |\n| `bloxdTextureIdCentrifugeSideRunning`          | `centrifuge_side_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeTop`                  | `centrifuge_top.png`                          | Centrifuge |\n| `bloxdTextureIdChalk`                          | `chalk.png`                                   | Chalk |\n| `bloxdTextureIdChalkBlack`                     | `chalk_black.png`                             | Black Chalk, Black Chalk Slab, Black Chalk Stairs |\n| `bloxdTextureIdChalkBlue`                      | `chalk_blue.png`                              | Blue Chalk, Blue Chalk Slab, Blue Chalk Stairs |\n| `bloxdTextureIdChalkBricksBlack`               | `chalk_bricks_black.png`                      | Black Chalk Bricks, Black Chalk Bricks Slab, Black Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBlue`                | `chalk_bricks_blue.png`                       | Blue Chalk Bricks, Blue Chalk Bricks Slab, Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBrown`               | `chalk_bricks_brown.png`                      | Brown Chalk Bricks, Brown Chalk Bricks Slab, Brown Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksCyan`                | `chalk_bricks_cyan.png`                       | Cyan Chalk Bricks, Cyan Chalk Bricks Slab, Cyan Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGray`                | `chalk_bricks_gray.png`                       | Gray Chalk Bricks, Gray Chalk Bricks Slab, Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGreen`               | `chalk_bricks_green.png`                      | Green Chalk Bricks, Green Chalk Bricks Slab, Green Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightBlue`           | `chalk_bricks_light_blue.png`                 | Light Blue Chalk Bricks, Light Blue Chalk Bricks Slab, Light Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightGray`           | `chalk_bricks_light_gray.png`                 | Light Gray Chalk Bricks, Light Gray Chalk Bricks Slab, Light Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLime`                | `chalk_bricks_lime.png`                       | Lime Chalk Bricks, Lime Chalk Bricks Slab, Lime Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksMagenta`             | `chalk_bricks_magenta.png`                    | Magenta Chalk Bricks, Magenta Chalk Bricks Slab, Magenta Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksOrange`              | `chalk_bricks_orange.png`                     | Orange Chalk Bricks, Orange Chalk Bricks Slab, Orange Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPink`                | `chalk_bricks_pink.png`                       | Pink Chalk Bricks, Pink Chalk Bricks Slab, Pink Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPurple`              | `chalk_bricks_purple.png`                     | Purple Chalk Bricks, Purple Chalk Bricks Slab, Purple Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksRed`                 | `chalk_bricks_red.png`                        | Red Chalk Bricks, Red Chalk Bricks Slab, Red Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksSlabSideBlack`       | `chalk_bricks_slab_side_black.png`            | Black Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBlue`        | `chalk_bricks_slab_side_blue.png`             | Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBrown`       | `chalk_bricks_slab_side_brown.png`            | Brown Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideCyan`        | `chalk_bricks_slab_side_cyan.png`             | Cyan Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGray`        | `chalk_bricks_slab_side_gray.png`             | Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGreen`       | `chalk_bricks_slab_side_green.png`            | Green Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightBlue`   | `chalk_bricks_slab_side_light_blue.png`       | Light Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightGray`   | `chalk_bricks_slab_side_light_gray.png`       | Light Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLime`        | `chalk_bricks_slab_side_lime.png`             | Lime Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideMagenta`     | `chalk_bricks_slab_side_magenta.png`          | Magenta Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideOrange`      | `chalk_bricks_slab_side_orange.png`           | Orange Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePink`        | `chalk_bricks_slab_side_pink.png`             | Pink Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePurple`      | `chalk_bricks_slab_side_purple.png`           | Purple Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideRed`         | `chalk_bricks_slab_side_red.png`              | Red Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideWhite`       | `chalk_bricks_slab_side_white.png`            | White Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideYellow`      | `chalk_bricks_slab_side_yellow.png`           | Yellow Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksWhite`               | `chalk_bricks_white.png`                      | White Chalk Bricks, White Chalk Bricks Slab, White Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksYellow`              | `chalk_bricks_yellow.png`                     | Yellow Chalk Bricks, Yellow Chalk Bricks Slab, Yellow Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBrown`                     | `chalk_brown.png`                             | Brown Chalk, Brown Chalk Slab, Brown Chalk Stairs |\n| `bloxdTextureIdChalkCyan`                      | `chalk_cyan.png`                              | Cyan Chalk, Cyan Chalk Slab, Cyan Chalk Stairs |\n| `bloxdTextureIdChalkGray`                      | `chalk_gray.png`                              | Gray Chalk, Gray Chalk Slab, Gray Chalk Stairs |\n| `bloxdTextureIdChalkGreen`                     | `chalk_green.png`                             | Green Chalk, Green Chalk Slab, Green Chalk Stairs |\n| `bloxdTextureIdChalkLightBlue`                 | `chalk_light_blue.png`                        | Light Blue Chalk, Light Blue Chalk Slab, Light Blue Chalk Stairs |\n| `bloxdTextureIdChalkLightGray`                 | `chalk_light_gray.png`                        | Light Gray Chalk, Light Gray Chalk Slab, Light Gray Chalk Stairs |\n| `bloxdTextureIdChalkLime`                      | `chalk_lime.png`                              | Lime Chalk, Lime Chalk Slab, Lime Chalk Stairs |\n| `bloxdTextureIdChalkMagenta`                   | `chalk_magenta.png`                           | Magenta Chalk, Magenta Chalk Slab, Magenta Chalk Stairs |\n| `bloxdTextureIdChalkOrange`                    | `chalk_orange.png`                            | Orange Chalk, Orange Chalk Slab, Orange Chalk Stairs |\n| `bloxdTextureIdChalkPink`                      | `chalk_pink.png`                              | Pink Chalk, Pink Chalk Slab, Pink Chalk Stairs |\n| `bloxdTextureIdChalkPurple`                    | `chalk_purple.png`                            | Purple Chalk, Purple Chalk Slab, Purple Chalk Stairs |\n| `bloxdTextureIdChalkRed`                       | `chalk_red.png`                               | Red Chalk, Red Chalk Slab, Red Chalk Stairs |\n| `bloxdTextureIdChalkWhite`                     | `chalk_white.png`                             | White Chalk, White Chalk Slab, White Chalk Stairs |\n| `bloxdTextureIdChalkYellow`                    | `chalk_yellow.png`                            | Yellow Chalk, Yellow Chalk Slab, Yellow Chalk Stairs |\n| `bloxdTextureIdChargeVaultSide`                | `charge_vault_side.png`                       | Charge Vault |\n| `bloxdTextureIdChargeVaultTop`                 | `charge_vault_top.png`                        | Charge Vault |\n| `bloxdTextureIdChargingPadSide`                | `charging_pad_side.png`                       | Charging Pad |\n| `bloxdTextureIdChargingPadTop`                 | `charging_pad_top.png`                        | Charging Pad |\n| `bloxdTextureIdCheckpointBlock`                | `checkpoint_block.png`                        | Checkpoint Block |\n| `bloxdTextureIdCherryBlockBottom`              | `cherry_block_bottom.png`                     | Cherry Block |\n| `bloxdTextureIdCherryBlockSide`                | `cherry_block_side.png`                       | Cherry Block |\n| `bloxdTextureIdCherryBlockTop`                 | `cherry_block_top.png`                        | Cherry Block |\n| `bloxdTextureIdChestBack`                      | `chest_back.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestDoubleBackHi`              | `chest_double_back_hi.png`                    | Chest |\n| `bloxdTextureIdChestDoubleBackLo`              | `chest_double_back_lo.png`                    | Chest |\n| `bloxdTextureIdChestDoubleFrontHi`             | `chest_double_front_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleFrontLo`             | `chest_double_front_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Hi`              | `chest_double_top_1_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Lo`              | `chest_double_top_1_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Hi`              | `chest_double_top_2_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Lo`              | `chest_double_top_2_lo.png`                   | Chest |\n| `bloxdTextureIdChestFront`                     | `chest_front.png`                             | Chest, Loot Chest |\n| `bloxdTextureIdChestSide`                      | `chest_side.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestTop`                       | `chest_top.png`                               | Chest, Loot Chest |\n| `bloxdTextureIdChiliPepperBlockBottom`         | `chili_pepper_block_bottom.png`               | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockSide`           | `chili_pepper_block_side.png`                 | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockTop`            | `chili_pepper_block_top.png`                  | Chili Pepper Block |\n| `bloxdTextureIdChiseledRedSandstone`           | `chiseled_red_sandstone.png`                  | Engraved Red Sandstone, Engraved Red Sandstone Slab, Engraved Red Sandstone Stairs |\n| `bloxdTextureIdChiseledSandstone`              | `chiseled_sandstone.png`                      | Engraved Sandstone, Engraved Sandstone Slab, Engraved Sandstone Stairs |\n| `bloxdTextureIdClay`                           | `clay.png`                                    | Clay |\n| `bloxdTextureIdCoalBlock`                      | `coal_block.png`                              | Block of Coal |\n| `bloxdTextureIdCoalDeposit`                    | `coal_deposit.png`                            | Coal Deposit |\n| `bloxdTextureIdCoalOre`                        | `coal_ore.png`                                | Coal Ore |\n| `bloxdTextureIdCoarseDirt`                     | `coarse_dirt.png`                             | Messy Dirt |\n| `bloxdTextureIdCoconutBlockBottom`             | `coconut_block_bottom.png`                    | Coconut Block |\n| `bloxdTextureIdCoconutBlockSide`               | `coconut_block_side.png`                      | Coconut Block |\n| `bloxdTextureIdCoconutBlockTop`                | `coconut_block_top.png`                       | Coconut Block |\n| `bloxdTextureIdCodeBlock`                      | `code_block.png`                              | Code Block |\n| `bloxdTextureIdColliderBottom`                 | `collider_bottom.png`                         | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideOff`                | `collider_side_off.png`                       | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideRunning`            | `collider_side_running0.png` (0-15)           | Collider, _Collider Focus |\n| `bloxdTextureIdColliderTop`                    | `collider_top.png`                            | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdCometHeart`                     | `comet_heart.png`                             | Comet Heart |\n| `bloxdTextureIdCometOre`                       | `comet_ore.png`                               | Comet Ore |\n| `bloxdTextureIdCompressedMessyStone`           | `compressed_messy_stone.png`                  | Compressed Messy Stone |\n| `bloxdTextureIdCondenserBack`                  | `condenser_back.png`                          | Condenser |\n| `bloxdTextureIdCondenserBackRunning`           | `condenser_back_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserBottom`                | `condenser_bottom.png`                        | Condenser |\n| `bloxdTextureIdCondenserSide`                  | `condenser_side.png`                          | Condenser |\n| `bloxdTextureIdCondenserSideFlip`              | `condenser_side_flip.png`                     | Condenser |\n| `bloxdTextureIdCondenserSideFlipRunning`       | `condenser_side_flip_running0.png` (0-3)      | Condenser |\n| `bloxdTextureIdCondenserSideRunning`           | `condenser_side_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserTop`                   | `condenser_top.png`                           | Condenser |\n| `bloxdTextureIdConveyorBeltBottom`             | `conveyor_belt_bottom.png`                    | Belt Drop, Belt Lift, Belt Loader, Belt Tunnel, Conveyor Belt, Express Belt, Fast Belt, Fast Loader, Sorting Gate, Splitter |\n| `bloxdTextureIdConveyorBeltSlabSide`           | `conveyor_belt_slab_side.png`                 | Belt Loader, Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTop`                | `conveyor_belt_top.png`                       | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnLeft`           | `conveyor_belt_turn_left.png`                 | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnRight`          | `conveyor_belt_turn_right.png`                | Conveyor Belt |\n| `bloxdTextureIdCoolantChannel`                 | `coolant_channel0.png` (0-3)                  | Coolant Channel |\n| `bloxdTextureIdCoolantMixerBack`               | `coolant_mixer_back.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBackRunning`        | `coolant_mixer_back_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBottom`             | `coolant_mixer_bottom.png`                    | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSide`               | `coolant_mixer_side.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlip`           | `coolant_mixer_side_flip.png`                 | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlipRunning`    | `coolant_mixer_side_flip_running0.png` (0-3)  | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideRunning`        | `coolant_mixer_side_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerTop`                | `coolant_mixer_top.png`                       | Coolant Mixer |\n| `bloxdTextureIdCopperBlock`                    | `copper_block.png`                            | Copper Block |\n| `bloxdTextureIdCopperDeposit`                  | `copper_deposit.png`                          | Copper Deposit |\n| `bloxdTextureIdCopperOre`                      | `copper_ore.png`                              | Copper Ore |\n| `bloxdTextureIdCornBlockBottom`                | `corn_block_bottom.png`                       | Corn Block |\n| `bloxdTextureIdCornBlockSide`                  | `corn_block_side.png`                         | Corn Block |\n| `bloxdTextureIdCornBlockTop`                   | `corn_block_top.png`                          | Corn Block |\n| `bloxdTextureIdCraftingTableTop`               | `crafting_table_top.png`                      | Auto Crafter, Lunite Auto Crafter |\n| `bloxdTextureIdCrate`                          | `crate.png`                                   | Carrot Helper, Crate, Hollow Crate, Melon Helper, Wheat Helper |\n| `bloxdTextureIdCropHarvesterBack`              | `crop_harvester_back.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterBackRunning`       | `crop_harvester_back_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterFront`             | `crop_harvester_front.png`                    | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSide`              | `crop_harvester_side.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSideRunning`       | `crop_harvester_side_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterTop`               | `crop_harvester_top.png`                      | Crop Harvester |\n| `bloxdTextureIdCrusherBack`                    | `crusher_back.png`                            | Crusher |\n| `bloxdTextureIdCrusherFront`                   | `crusher_front.png`                           | Crusher |\n| `bloxdTextureIdCrusherSide`                    | `crusher_side.png`                            | Crusher |\n| `bloxdTextureIdCrusherSideRunning`             | `crusher_side_running0.png` (0-3)             | Crusher |\n| `bloxdTextureIdCrusherTop`                     | `crusher_top.png`                             | Crusher |\n| `bloxdTextureIdCrystalBlock`                   | `crystal_block.png`                           | Crystal Block |\n| `bloxdTextureIdCrystalVatBack`                 | `crystal_vat_back.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatFront`                | `crystal_vat_front.png`                       | Crystal Vat |\n| `bloxdTextureIdCrystalVatSide`                 | `crystal_vat_side.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatSideRunning`          | `crystal_vat_side_running0.png` (0-3)         | Crystal Vat |\n| `bloxdTextureIdCrystalVatTop`                  | `crystal_vat_top.png`                         | Crystal Vat |\n| `bloxdTextureIdCustomLobbyBlockSide`           | `custom_lobby_block_side.png`                 | Custom Lobby Block |\n| `bloxdTextureIdCustomLobbyBlockTop`            | `custom_lobby_block_top.png`                  | Custom Lobby Block |\n| `bloxdTextureIdCutRedSandstone`                | `cut_red_sandstone.png`                       | Marked Red Sandstone, Marked Red Sandstone Slab, Marked Red Sandstone Stairs |\n| `bloxdTextureIdCutSandstone`                   | `cut_sandstone.png`                           | Marked Sandstone, Marked Sandstone Slab, Marked Sandstone Stairs |\n| `bloxdTextureIdCyanConcrete`                   | `cyan_concrete.png`                           | Cyan Concrete, Cyan Concrete Slab, Cyan Concrete Stairs |\n| `bloxdTextureIdCyanGenSpawnCoal`               | `cyan_gen_spawn_coal.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnIron`               | `cyan_gen_spawn_iron.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnTop`                | `cyan_gen_spawn_top.png`                      | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGlazedTerracotta`           | `cyan_glazed_terracotta.png`                  | Cyan Ceramic |\n| `bloxdTextureIdCyanPlanks`                     | `cyan_planks.png`                             | Cyan Planks |\n| `bloxdTextureIdCyanPortal`                     | `cyan_portal0.png` (0-3)                      | Cyan Portal |\n| `bloxdTextureIdCyanSpawnBlockSide`             | `cyan_spawn_block_side.png`                   | Spawn Block (Cyan) |\n| `bloxdTextureIdCyanSpawnBlockTop`              | `cyan_spawn_block_top.png`                    | Spawn Block (Cyan) |\n| `bloxdTextureIdDarkGreenBricks`                | `dark_green_bricks.png`                       | Dark Green Bricks |\n| `bloxdTextureIdDarkstone`                      | `darkstone.png`                               | Darkstone |\n| `bloxdTextureIdDarkstoneBricks`                | `darkstone_bricks.png`                        | Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksCracked`         | `darkstone_bricks_cracked.png`                | Cracked Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksLava`            | `darkstone_bricks_lava.png`                   | Molten Darkstone Bricks |\n| `bloxdTextureIdDarkstoneEngraved`              | `darkstone_engraved.png`                      | Engraved Darkstone |\n| `bloxdTextureIdDarkstoneSmooth`                | `darkstone_smooth.png`                        | Smooth Darkstone |\n| `bloxdTextureIdDeepDrillBack`                  | `deep_drill_back.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillBottom`                | `deep_drill_bottom.png`                       | Deep Drill |\n| `bloxdTextureIdDeepDrillFront`                 | `deep_drill_front.png`                        | Deep Drill |\n| `bloxdTextureIdDeepDrillSide`                  | `deep_drill_side.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillSideRunning`           | `deep_drill_side_running0.png` (0-3)          | Deep Drill |\n| `bloxdTextureIdDeepDrillTop`                   | `deep_drill_top.png`                          | Deep Drill |\n| `bloxdTextureIdDenseSiloSide`                  | `dense_silo_side.png`                         | Dense Silo |\n| `bloxdTextureIdDenseSiloTop`                   | `dense_silo_top.png`                          | Dense Silo |\n| `bloxdTextureIdDiamondBlock`                   | `diamond_block.png`                           | Block of Diamond |\n| `bloxdTextureIdDiamondGenSpawnSide`            | `diamond_gen_spawn_side.png`                  | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondGenSpawnTop`             | `diamond_gen_spawn_top.png`                   | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondOre`                     | `diamond_ore.png`                             | Diamond Ore |\n| `bloxdTextureIdDioriteBrick`                   | `diorite_brick.png`                           | Diorite Bricks, Diorite Bricks Slab, Diorite Bricks Stairs |\n| `bloxdTextureIdDirt`                           | `dirt.png`                                    | Dirt, Dirt Slab, Dry Grass Block, Grass Block, Jungle Grass Block, Pine Grass Block |\n| `bloxdTextureIdDropLocationBlockSide`          | `drop_location_block_side.png`                | Drop Location Block |\n| `bloxdTextureIdDropLocationBlockTop`           | `drop_location_block_top.png`                 | Drop Location Block |\n| `bloxdTextureIdDropPad`                        | `drop_pad.png`                                | Drop Pad |\n| `bloxdTextureIdDryGrassBlock`                  | `dry_grass_block.png`                         | Dry Grass Block, Dry Grass Slab, Overgrown Dry Grass Block |\n| `bloxdTextureIdDryGrassBlockSide`              | `dry_grass_block_side.png`                    | Dry Grass Block |\n| `bloxdTextureIdElectricDrillBack`              | `electric_drill_back.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillBottom`            | `electric_drill_bottom.png`                   | Electric Drill |\n| `bloxdTextureIdElectricDrillFront`             | `electric_drill_front.png`                    | Electric Drill |\n| `bloxdTextureIdElectricDrillSide`              | `electric_drill_side.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillSideRunning`       | `electric_drill_side_running0.png` (0-3)      | Electric Drill |\n| `bloxdTextureIdElectricDrillTop`               | `electric_drill_top.png`                      | Electric Drill |\n| `bloxdTextureIdEmeraldBlock`                   | `emerald_block.png`                           | Block of Emerald |\n| `bloxdTextureIdEmeraldOre`                     | `emerald_ore.png`                             | Emerald Ore |\n| `bloxdTextureIdEndStone`                       | `end_stone.png`                               | Yellowstone |\n| `bloxdTextureIdEngravedAndesite`               | `engraved_andesite.png`                       | Engraved Andesite, Engraved Andesite Slab, Engraved Andesite Stairs |\n| `bloxdTextureIdEngravedDiorite`                | `engraved_diorite.png`                        | Engraved Diorite, Engraved Diorite Slab, Engraved Diorite Stairs |\n| `bloxdTextureIdEngravedGranite`                | `engraved_granite.png`                        | Engraved Granite, Engraved Granite Slab, Engraved Granite Stairs |\n| `bloxdTextureIdEvilLuckyBlock`                 | `evil_lucky_block.png`                        | Evil Lucky Block |\n| `bloxdTextureIdEvilLuckyBlockFace`             | `evil_lucky_block_face.png`                   | Evil Lucky Block |\n| `bloxdTextureIdExplosivePaintBlackSide`        | `explosive_paint_black_side.png`              | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlackTop`         | `explosive_paint_black_top.png`               | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueSide`         | `explosive_paint_blue_side.png`               | Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueTop`          | `explosive_paint_blue_top.png`                | Blue Paintball Explosive, Goal Block (Blue) |\n| `bloxdTextureIdExplosivePaintBrownSide`        | `explosive_paint_brown_side.png`              | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBrownTop`         | `explosive_paint_brown_top.png`               | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanSide`         | `explosive_paint_cyan_side.png`               | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanTop`          | `explosive_paint_cyan_top.png`                | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGraySide`         | `explosive_paint_gray_side.png`               | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGrayTop`          | `explosive_paint_gray_top.png`                | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenSide`        | `explosive_paint_green_side.png`              | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenTop`         | `explosive_paint_green_top.png`               | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueSide`    | `explosive_paint_light_blue_side.png`         | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueTop`     | `explosive_paint_light_blue_top.png`          | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGraySide`    | `explosive_paint_light_gray_side.png`         | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGrayTop`     | `explosive_paint_light_gray_top.png`          | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeSide`         | `explosive_paint_lime_side.png`               | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeTop`          | `explosive_paint_lime_top.png`                | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaSide`      | `explosive_paint_magenta_side.png`            | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaTop`       | `explosive_paint_magenta_top.png`             | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeSide`       | `explosive_paint_orange_side.png`             | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeTop`        | `explosive_paint_orange_top.png`              | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkSide`         | `explosive_paint_pink_side.png`               | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkTop`          | `explosive_paint_pink_top.png`                | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleSide`       | `explosive_paint_purple_side.png`             | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleTop`        | `explosive_paint_purple_top.png`              | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlack`       | `explosive_paint_quick_black.png`             | Black Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlue`        | `explosive_paint_quick_blue.png`              | Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBrown`       | `explosive_paint_quick_brown.png`             | Brown Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickCyan`        | `explosive_paint_quick_cyan.png`              | Cyan Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGray`        | `explosive_paint_quick_gray.png`              | Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGreen`       | `explosive_paint_quick_green.png`             | Green Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightBlue`   | `explosive_paint_quick_light_blue.png`        | Light Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightGray`   | `explosive_paint_quick_light_gray.png`        | Light Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLime`        | `explosive_paint_quick_lime.png`              | Lime Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickMagenta`     | `explosive_paint_quick_magenta.png`           | Magenta Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickOrange`      | `explosive_paint_quick_orange.png`            | Orange Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPink`        | `explosive_paint_quick_pink.png`              | Pink Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPurple`      | `explosive_paint_quick_purple.png`            | Purple Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickRed`         | `explosive_paint_quick_red.png`               | Red Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickWhite`       | `explosive_paint_quick_white.png`             | White Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickYellow`      | `explosive_paint_quick_yellow.png`            | Yellow Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedSide`          | `explosive_paint_red_side.png`                | Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedTop`           | `explosive_paint_red_top.png`                 | Goal Block (Red), Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlack`     | `explosive_paint_seeking_black.png`           | Black Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlue`      | `explosive_paint_seeking_blue.png`            | Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBrown`     | `explosive_paint_seeking_brown.png`           | Brown Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingCyan`      | `explosive_paint_seeking_cyan.png`            | Cyan Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGray`      | `explosive_paint_seeking_gray.png`            | Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGreen`     | `explosive_paint_seeking_green.png`           | Green Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightBlue` | `explosive_paint_seeking_light_blue.png`      | Light Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightGray` | `explosive_paint_seeking_light_gray.png`      | Light Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLime`      | `explosive_paint_seeking_lime.png`            | Lime Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingMagenta`   | `explosive_paint_seeking_magenta.png`         | Magenta Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingOrange`    | `explosive_paint_seeking_orange.png`          | Orange Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPink`      | `explosive_paint_seeking_pink.png`            | Pink Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPurple`    | `explosive_paint_seeking_purple.png`          | Purple Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingRed`       | `explosive_paint_seeking_red.png`             | Red Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingWhite`     | `explosive_paint_seeking_white.png`           | White Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingYellow`    | `explosive_paint_seeking_yellow.png`          | Yellow Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlack`      | `explosive_paint_sticky_black.png`            | Black Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlue`       | `explosive_paint_sticky_blue.png`             | Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBrown`      | `explosive_paint_sticky_brown.png`            | Brown Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyCyan`       | `explosive_paint_sticky_cyan.png`             | Cyan Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGray`       | `explosive_paint_sticky_gray.png`             | Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGreen`      | `explosive_paint_sticky_green.png`            | Green Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightBlue`  | `explosive_paint_sticky_light_blue.png`       | Light Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightGray`  | `explosive_paint_sticky_light_gray.png`       | Light Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLime`       | `explosive_paint_sticky_lime.png`             | Lime Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyMagenta`    | `explosive_paint_sticky_magenta.png`          | Magenta Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyOrange`     | `explosive_paint_sticky_orange.png`           | Orange Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPink`       | `explosive_paint_sticky_pink.png`             | Pink Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPurple`     | `explosive_paint_sticky_purple.png`           | Purple Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyRed`        | `explosive_paint_sticky_red.png`              | Red Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyWhite`      | `explosive_paint_sticky_white.png`            | White Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyYellow`     | `explosive_paint_sticky_yellow.png`           | Yellow Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteSide`        | `explosive_paint_white_side.png`              | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteTop`         | `explosive_paint_white_top.png`               | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowSide`       | `explosive_paint_yellow_side.png`             | Yellow Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowTop`        | `explosive_paint_yellow_top.png`              | Yellow Paintball Explosive |\n| `bloxdTextureIdExpressBeltSlabSide`            | `express_belt_slab_side.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTop`                 | `express_belt_top.png`                        | Express Belt |\n| `bloxdTextureIdExpressBeltTurnLeft`            | `express_belt_turn_left.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTurnRight`           | `express_belt_turn_right.png`                 | Express Belt |\n| `bloxdTextureIdExtraCompressedMessyStone`      | `extra_compressed_messy_stone.png`            | Extra Compressed Messy Stone |\n| `bloxdTextureIdFallenCherryLeavesSide`         | `fallen_cherry_leaves_side.png`               | Fallen Cherry Leaves |\n| `bloxdTextureIdFallenMapleLeavesSide`          | `fallen_maple_leaves_side.png`                | Fallen Maple Leaves |\n| `bloxdTextureIdFarmland`                       | `farmland.png`                                | Tilled Soil |\n| `bloxdTextureIdFastBeltSlabSide`               | `fast_belt_slab_side.png`                     | Fast Belt, Fast Loader |\n| `bloxdTextureIdFastBeltTop`                    | `fast_belt_top.png`                           | Fast Belt |\n| `bloxdTextureIdFastBeltTurnLeft`               | `fast_belt_turn_left.png`                     | Fast Belt |\n| `bloxdTextureIdFastBeltTurnRight`              | `fast_belt_turn_right.png`                    | Fast Belt |\n| `bloxdTextureIdFastLoaderSlabFront`            | `fast_loader_slab_front.png`                  | Fast Loader |\n| `bloxdTextureIdFastLoaderTop`                  | `fast_loader_top.png`                         | Fast Loader |\n| `bloxdTextureIdFertilisedSoil`                 | `fertilised_soil.png`                         | Fertilised Soil |\n| `bloxdTextureIdFinishBlock`                    | `finish_block.png`                            | Finish Block |\n| `bloxdTextureIdFireballBlock`                  | `fireball_block.png`                          | Fireball Block |\n| `bloxdTextureIdFluidTank`                      | `fluid_tank.png`                              | Fluid Tank |\n| `bloxdTextureIdFluidTankFill1`                 | `fluid_tank_fill1_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill2`                 | `fluid_tank_fill2_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill3`                 | `fluid_tank_fill3_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill4`                 | `fluid_tank_fill4_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFoodLuckyBlock`                 | `food_lucky_block.png`                        | Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockRare`             | `food_lucky_block_rare.png`                   | Rare Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockSuper`            | `food_lucky_block_super.png`                  | Super Food Lucky Block |\n| `bloxdTextureIdForgeHopperTop`                 | `forge_hopper_top.png`                        | Forge Hopper |\n| `bloxdTextureIdFuelPort`                       | `fuel_port.png`                               | Reactor Port |\n| `bloxdTextureIdFuelRod`                        | `fuel_rod0.png` (0-3)                         | Fuel Rod |\n| `bloxdTextureIdGeneratorSide`                  | `generator_side.png`                          | Generator |\n| `bloxdTextureIdGeneratorSideRunning`           | `generator_side_running0.png` (0-3)           | Generator |\n| `bloxdTextureIdGeneratorTop`                   | `generator_top.png`                           | Generator |\n| `bloxdTextureIdGhostChestBack`                 | `ghost_chest_back.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestFront`                | `ghost_chest_front.png`                       | Ghost Chest |\n| `bloxdTextureIdGhostChestSide`                 | `ghost_chest_side.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestTop`                  | `ghost_chest_top.png`                         | Ghost Chest |\n| `bloxdTextureIdGhostLuckyBlock`                | `ghost_lucky_block.png`                       | Ghost Lucky Block |\n| `bloxdTextureIdGhostMysteryBlock`              | `ghost_mystery_block.png`                     | Ghost Mystery Block |\n| `bloxdTextureIdGlass`                          | `glass.png`                                   | Glass, Glass Pane |\n| `bloxdTextureIdGlassBlack`                     | `glass_black.png`                             | Black Glass, Black Glass Pane, Black One Way Glass |\n| `bloxdTextureIdGlassBlue`                      | `glass_blue.png`                              | Blue Glass, Blue Glass Pane, Blue One Way Glass |\n| `bloxdTextureIdGlassBrown`                     | `glass_brown.png`                             | Brown Glass, Brown Glass Pane, Brown One Way Glass |\n| `bloxdTextureIdGlassCyan`                      | `glass_cyan.png`                              | Cyan Glass, Cyan Glass Pane, Cyan One Way Glass |\n| `bloxdTextureIdGlassGray`                      | `glass_gray.png`                              | Gray Glass, Gray Glass Pane, Gray One Way Glass |\n| `bloxdTextureIdGlassGreen`                     | `glass_green.png`                             | Green Glass, Green Glass Pane, Green One Way Glass |\n| `bloxdTextureIdGlassLightBlue`                 | `glass_light_blue.png`                        | Light Blue Glass, Light Blue Glass Pane, Light Blue One Way Glass |\n| `bloxdTextureIdGlassLightGray`                 | `glass_light_gray.png`                        | Light Gray Glass, Light Gray Glass Pane, Light Gray One Way Glass |\n| `bloxdTextureIdGlassLime`                      | `glass_lime.png`                              | Lime Glass, Lime Glass Pane, Lime One Way Glass |\n| `bloxdTextureIdGlassMagenta`                   | `glass_magenta.png`                           | Magenta Glass, Magenta Glass Pane, Magenta One Way Glass |\n| `bloxdTextureIdGlassOrange`                    | `glass_orange.png`                            | Orange Glass, Orange Glass Pane, Orange One Way Glass |\n| `bloxdTextureIdGlassPink`                      | `glass_pink.png`                              | Pink Glass, Pink Glass Pane, Pink One Way Glass |\n| `bloxdTextureIdGlassPurple`                    | `glass_purple.png`                            | Purple Glass, Purple Glass Pane, Purple One Way Glass |\n| `bloxdTextureIdGlassRed`                       | `glass_red.png`                               | Red Glass, Red Glass Pane, Red One Way Glass |\n| `bloxdTextureIdGlassSilver`                    | `glass_silver.png`                            |  |\n| `bloxdTextureIdGlassWhite`                     | `glass_white.png`                             | White Glass, White Glass Pane, White One Way Glass |\n| `bloxdTextureIdGlassYellow`                    | `glass_yellow.png`                            | Yellow Glass, Yellow Glass Pane, Yellow One Way Glass |\n| `bloxdTextureIdGlowLamp`                       | `glow_lamp.png`                               | Glow Lamp |\n| `bloxdTextureIdGlowstone`                      | `glowstone.png`                               | Golden Decoration |\n| `bloxdTextureIdGoldBlock`                      | `gold_block.png`                              | Block of Gold |\n| `bloxdTextureIdGoldDeposit`                    | `gold_deposit.png`                            | Gold Deposit |\n| `bloxdTextureIdGoldOre`                        | `gold_ore.png`                                | Gold Ore |\n| `bloxdTextureIdGraniteBrick`                   | `granite_brick.png`                           | Granite Bricks, Granite Bricks Slab, Granite Bricks Stairs |\n| `bloxdTextureIdGraphiteBlock`                  | `graphite_block.png`                          | Graphite Block |\n| `bloxdTextureIdGrassBlockSide`                 | `grass_block_side.png`                        | Grass Block |\n| `bloxdTextureIdGrassTop`                       | `grass_top.png`                               | Grass Block, Grass Slab, Overgrown Grass Block |\n| `bloxdTextureIdGravel`                         | `gravel.png`                                  | Gravel |\n| `bloxdTextureIdGrayConcrete`                   | `gray_concrete.png`                           | Dash Road 12, Dash Road 14, Dash Road 16, Dash Road 18, Dash Road 20, Dash Road 22, Dash Road 24, Dash Road 26, Dash Road 28, Dash Road 30, Dash Road 32, Dash Road 34, Dash Road 36, Dash Road 38, Dash Road 40, Dash Road 42, Dash Road 44, Gray Concrete, Gray Concrete Slab, Gray Concrete Stairs |\n| `bloxdTextureIdGrayGenSpawnCoal`               | `gray_gen_spawn_coal.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnIron`               | `gray_gen_spawn_iron.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnTop`                | `gray_gen_spawn_top.png`                      | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGlazedTerracotta`           | `gray_glazed_terracotta.png`                  | Gray Ceramic |\n| `bloxdTextureIdGrayPlanks`                     | `gray_planks.png`                             | Gray Planks |\n| `bloxdTextureIdGrayPortal`                     | `gray_portal0.png` (0-3)                      | Gray Portal |\n| `bloxdTextureIdGraySpawnBlockSide`             | `gray_spawn_block_side.png`                   | Spawn Block (Gray) |\n| `bloxdTextureIdGraySpawnBlockTop`              | `gray_spawn_block_top.png`                    | Spawn Block (Gray) |\n| `bloxdTextureIdGreenBricks`                    | `green_bricks.png`                            | Green Bricks |\n| `bloxdTextureIdGreenConcrete`                  | `green_concrete.png`                          | Green Concrete, Green Concrete Slab, Green Concrete Stairs |\n| `bloxdTextureIdGreenGlazedTerracotta`          | `green_glazed_terracotta.png`                 | Green Ceramic |\n| `bloxdTextureIdGreenLuckyBlock`                | `green_lucky_block.png`                       | Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockRare`            | `green_lucky_block_rare.png`                  | Rare Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockSuper`           | `green_lucky_block_super.png`                 | Super Food Lucky Block |\n| `bloxdTextureIdGreenPlanks`                    | `green_planks.png`                            | Green Planks |\n| `bloxdTextureIdGreenPortal`                    | `green_portal0.png` (0-3)                     | Green Portal |\n| `bloxdTextureIdGreenSpawnBlockSide`            | `green_spawn_block_side.png`                  | Spawn Block (Green) |\n| `bloxdTextureIdGreenSpawnBlockTop`             | `green_spawn_block_top.png`                   | Spawn Block (Green) |\n| `bloxdTextureIdGreenStone`                     | `green_stone.png`                             | Green Stone |\n| `bloxdTextureIdGrenadeBlock`                   | `grenade_block.png`                           | Grenade |\n| `bloxdTextureIdGreyPortal`                     | `grey_portal0.png` (0-3)                      | Grey Portal |\n| `bloxdTextureIdGunLuckyBlock`                  | `gun_lucky_block.png`                         | Gun Lucky Block |\n| `bloxdTextureIdHardenedClay`                   | `hardened_clay.png`                           | Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlack`       | `hardened_clay_stained_black.png`             | Black Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlue`        | `hardened_clay_stained_blue.png`              | Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBrown`       | `hardened_clay_stained_brown.png`             | Brown Baked Clay |\n| `bloxdTextureIdHardenedClayStainedCyan`        | `hardened_clay_stained_cyan.png`              | Cyan Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGray`        | `hardened_clay_stained_gray.png`              | Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGreen`       | `hardened_clay_stained_green.png`             | Green Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLightBlue`   | `hardened_clay_stained_light_blue.png`        | Light Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLime`        | `hardened_clay_stained_lime.png`              | Lime Baked Clay |\n| `bloxdTextureIdHardenedClayStainedMagenta`     | `hardened_clay_stained_magenta.png`           | Magenta Baked Clay |\n| `bloxdTextureIdHardenedClayStainedOrange`      | `hardened_clay_stained_orange.png`            | Orange Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPink`        | `hardened_clay_stained_pink.png`              | Pink Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPurple`      | `hardened_clay_stained_purple.png`            | Purple Baked Clay |\n| `bloxdTextureIdHardenedClayStainedRed`         | `hardened_clay_stained_red.png`               | Red Baked Clay |\n| `bloxdTextureIdHardenedClayStainedSilver`      | `hardened_clay_stained_silver.png`            | Light Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedWhite`       | `hardened_clay_stained_white.png`             | White Baked Clay |\n| `bloxdTextureIdHardenedClayStainedYellow`      | `hardened_clay_stained_yellow.png`            | Yellow Baked Clay |\n| `bloxdTextureIdHarvesterBottom`                | `harvester_bottom.png`                        | Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteBottom`          | `harvester_lunite_bottom.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide0`           | `harvester_lunite_side_0.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide1`           | `harvester_lunite_side_1.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteTop`             | `harvester_lunite_top.png`                    | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterSide0`                 | `harvester_side0.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterSide1`                 | `harvester_side1.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterTop`                   | `harvester_top.png`                           | Auto Harvester |\n| `bloxdTextureIdHayBlockSide`                   | `hay_block_side.png`                          | Hay Bale |\n| `bloxdTextureIdHayBlockTop`                    | `hay_block_top.png`                           | Wheat Helper |\n| `bloxdTextureIdHomesteadCore`                  | `homestead_core.png`                          | Homestead Core |\n| `bloxdTextureIdHomesteadCoreCap`               | `homestead_core_cap.png`                      | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreCrown`             | `homestead_core_crown.png`                    | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreMid`               | `homestead_core_mid0.png` (0-3)               | _Homestead Core Mid |\n| `bloxdTextureIdHyperCompressedMessyStone`      | `hyper_compressed_messy_stone.png`            | Hyper Compressed Messy Stone |\n| `bloxdTextureIdIce`                            | `ice.png`                                     | Ice, Melting Ice |\n| `bloxdTextureIdIceBrick`                       | `ice_brick.png`                               | Ice Bricks, Ice Bricks Slab, Ice Bricks Stairs |\n| `bloxdTextureIdIceballBlock`                   | `iceball_block.png`                           | Iceball Block |\n| `bloxdTextureIdInvisibleSolid`                 | `invisible_solid.png`                         | Invisible Black Light, Invisible Blue Light, Invisible Brown Light, Invisible Cyan Light, Invisible Gray Light, Invisible Green Light, Invisible Light Blue Light, Invisible Light Gray Light, Invisible Lime Light, Invisible Magenta Light, Invisible Orange Light, Invisible Pink Light, Invisible Purple Light, Invisible Red Light, Invisible Sky Light, Invisible Solid, Invisible White Light, Invisible Yellow Light |\n| `bloxdTextureIdIronBlock`                      | `iron_block.png`                              | Block of Iron |\n| `bloxdTextureIdIronChestBack`                  | `iron_chest_back.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestFront`                 | `iron_chest_front.png`                        | Iron Chest |\n| `bloxdTextureIdIronChestSide`                  | `iron_chest_side.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestTop`                   | `iron_chest_top.png`                          | Iron Chest |\n| `bloxdTextureIdIronDeposit`                    | `iron_deposit.png`                            | Iron Deposit |\n| `bloxdTextureIdIronOre`                        | `iron_ore.png`                                | Iron Ore |\n| `bloxdTextureIdIronWatermelonSide`             | `iron_watermelon_side.png`                    | Iron Watermelon |\n| `bloxdTextureIdIronWatermelonTop`              | `iron_watermelon_top.png`                     | Iron Watermelon |\n| `bloxdTextureIdIsotopeCometHeart`              | `isotope_comet_heart.png`                     | Isotope Comet Heart |\n| `bloxdTextureIdIsotopeCometOre`                | `isotope_comet_ore.png`                       | Isotope Comet Ore |\n| `bloxdTextureIdJetpackBack`                    | `jetpack_back.png`                            | _Jetpack Back |\n| `bloxdTextureIdJungleGrassBlock`               | `jungle_grass_block.png`                      | Jungle Grass Block, Jungle Grass Slab, Overgrown Jungle Grass Block |\n| `bloxdTextureIdJungleGrassBlockSide`           | `jungle_grass_block_side.png`                 | Jungle Grass Block |\n| `bloxdTextureIdLapisBlock`                     | `lapis_block.png`                             | Block of Lapis Lazuli |\n| `bloxdTextureIdLapisOre`                       | `lapis_ore.png`                               | Lapis Lazuli Ore |\n| `bloxdTextureIdLaserBack`                      | `laser_back.png`                              | Laser |\n| `bloxdTextureIdLaserFront`                     | `laser_front.png`                             | Laser |\n| `bloxdTextureIdLaserSide`                      | `laser_side.png`                              | Laser |\n| `bloxdTextureIdLava`                           | `lava0.png` (0-7)                             | Lava, Placed Lava |\n| `bloxdTextureIdLeatherBlockSide`               | `leather_block_side.png`                      | Leather Block |\n| `bloxdTextureIdLeatherBlockTop`                | `leather_block_top.png`                       | Leather Block |\n| `bloxdTextureIdLeavesAspen`                    | `leaves_aspen.png`                            | Aspen Leaves |\n| `bloxdTextureIdLeavesAspenAutumn`              | `leaves_aspen_autumn.png`                     | Autumn Aspen Leaves |\n| `bloxdTextureIdLeavesCedar`                    | `leaves_cedar.png`                            | Cedar Leaves |\n| `bloxdTextureIdLeavesCherry`                   | `leaves_cherry.png`                           | Cherry Leaves, Fallen Cherry Leaves |\n| `bloxdTextureIdLeavesCherryFruity`             | `leaves_cherry_fruity.png`                    | Fruity Cherry Leaves |\n| `bloxdTextureIdLeavesJungle`                   | `leaves_jungle.png`                           | Jungle Leaves |\n| `bloxdTextureIdLeavesMango`                    | `leaves_mango.png`                            | Mango Leaves |\n| `bloxdTextureIdLeavesMangoFruity`              | `leaves_mango_fruity.png`                     | Fruity Mango Leaves |\n| `bloxdTextureIdLeavesMaple`                    | `leaves_maple.png`                            | Maple Leaves |\n| `bloxdTextureIdLeavesMapleAutumn`              | `leaves_maple_autumn.png`                     | Autumn Maple Leaves, Fallen Maple Leaves |\n| `bloxdTextureIdLeavesMapleFruity`              | `leaves_maple_fruity.png`                     | Fruity Maple Leaves |\n| `bloxdTextureIdLeavesPalm`                     | `leaves_palm.png`                             | Palm Leaves |\n| `bloxdTextureIdLeavesPalmFruity`               | `leaves_palm_fruity.png`                      | Fruity Palm Leaves |\n| `bloxdTextureIdLeavesPear`                     | `leaves_pear.png`                             | Pear Leaves |\n| `bloxdTextureIdLeavesPearFruity`               | `leaves_pear_fruity.png`                      | Fruity Pear Leaves |\n| `bloxdTextureIdLeavesPine`                     | `leaves_pine.png`                             | Pine Leaves |\n| `bloxdTextureIdLeavesPineCone`                 | `leaves_pine_cone.png`                        | Pine Cone Leaves |\n| `bloxdTextureIdLeavesPlum`                     | `leaves_plum.png`                             | Plum Leaves |\n| `bloxdTextureIdLeavesPlumFruity`               | `leaves_plum_fruity.png`                      | Fruity Plum Leaves |\n| `bloxdTextureIdLeavesSpectral`                 | `leaves_spectral.png`                         | Spectral Leaves |\n| `bloxdTextureIdLightBlueConcrete`              | `light_blue_concrete.png`                     | Light Blue Concrete, Light Blue Concrete Slab, Light Blue Concrete Stairs |\n| `bloxdTextureIdLightBlueGlazedTerracotta`      | `light_blue_glazed_terracotta.png`            | Light Blue Ceramic |\n| `bloxdTextureIdLightBlueLuckyBlock`            | `light_blue_lucky_block.png`                  | Ultra Lucky Block |\n| `bloxdTextureIdLightBluePlanks`                | `light_blue_planks.png`                       | Light Blue Planks |\n| `bloxdTextureIdLightBlueSpawnBlockSide`        | `light_blue_spawn_block_side.png`             | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightBlueSpawnBlockTop`         | `light_blue_spawn_block_top.png`              | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightGrayConcrete`              | `light_gray_concrete.png`                     | Light Gray Concrete, Light Gray Concrete Slab, Light Gray Concrete Stairs |\n| `bloxdTextureIdLightGrayGlazedTerracotta`      | `light_gray_glazed_terracotta.png`            | Light Gray Ceramic |\n| `bloxdTextureIdLightGrayPlanks`                | `light_gray_planks.png`                       | Light Gray Planks |\n| `bloxdTextureIdLightGraySpawnBlockSide`        | `light_gray_spawn_block_side.png`             | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightGraySpawnBlockTop`         | `light_gray_spawn_block_top.png`              | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightbluePortal`                | `lightblue_portal0.png` (0-3)                 | Light Blue Portal |\n| `bloxdTextureIdLightgrayPortal`                | `lightgray_portal0.png` (0-3)                 | Light Gray Portal |\n| `bloxdTextureIdLimeConcrete`                   | `lime_concrete.png`                           | Lime Concrete, Lime Concrete Slab, Lime Concrete Stairs |\n| `bloxdTextureIdLimeGenSpawnCoal`               | `lime_gen_spawn_coal.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnIron`               | `lime_gen_spawn_iron.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnTop`                | `lime_gen_spawn_top.png`                      | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGlazedTerracotta`           | `lime_glazed_terracotta.png`                  | Lime Ceramic |\n| `bloxdTextureIdLimePlanks`                     | `lime_planks.png`                             | Lime Planks |\n| `bloxdTextureIdLimePortal`                     | `lime_portal0.png` (0-3)                      | Lime Portal |\n| `bloxdTextureIdLimeSpawnBlockSide`             | `lime_spawn_block_side.png`                   | Spawn Block (Lime) |\n| `bloxdTextureIdLimeSpawnBlockTop`              | `lime_spawn_block_top.png`                    | Spawn Block (Lime) |\n| `bloxdTextureIdLogAncientMaple`                | `log_ancient_maple.png`                       | Ancient Maple Log |\n| `bloxdTextureIdLogAspen`                       | `log_aspen.png`                               | Aspen Log |\n| `bloxdTextureIdLogCedar`                       | `log_cedar.png`                               | Cedar Log |\n| `bloxdTextureIdLogCherry`                      | `log_cherry.png`                              | Cherry Log |\n| `bloxdTextureIdLogJungle`                      | `log_jungle.png`                              | Jungle Log |\n| `bloxdTextureIdLogMango`                       | `log_mango.png`                               | Mango Log |\n| `bloxdTextureIdLogMaple`                       | `log_maple.png`                               | Maple Log |\n| `bloxdTextureIdLogPalm`                        | `log_palm.png`                                | Palm Log |\n| `bloxdTextureIdLogPear`                        | `log_pear.png`                                | Pear Log |\n| `bloxdTextureIdLogPine`                        | `log_pine.png`                                | Pine Log |\n| `bloxdTextureIdLogPlum`                        | `log_plum.png`                                | Plum Log |\n| `bloxdTextureIdLogSpectral`                    | `log_spectral.png`                            | Spectral Log |\n| `bloxdTextureIdLuckyBlockPinkQuestion`         | `lucky_block_pink_question.png`               | Pet Lucky Block, Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionRare`     | `lucky_block_pink_question_rare.png`          | Rare Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionSuper`    | `lucky_block_pink_question_super.png`         | Super Potion Lucky Block |\n| `bloxdTextureIdLuniteBlock`                    | `lunite_block.png`                            | Block of Lunite |\n| `bloxdTextureIdLuniteOre`                      | `lunite_ore.png`                              | Lunite Ore |\n| `bloxdTextureIdMachineBenchSide`               | `machine_bench_side.png`                      | Machine Bench |\n| `bloxdTextureIdMachineBenchTop`                | `machine_bench_top.png`                       | Machine Bench |\n| `bloxdTextureIdMachineSide`                    | `machine_side.png`                            | Alloy Kiln, Assembler, Crop Harvester, Crusher, Crystal Vat, Drop Pad, Forge Hopper, Generator, Mob Farm, Press, Recycler, Shatter Mill, Smelter, Tree Cutter, Volt Engine, Wire Mill |\n| `bloxdTextureIdMagentaConcrete`                | `magenta_concrete.png`                        | Magenta Concrete, Magenta Concrete Slab, Magenta Concrete Stairs |\n| `bloxdTextureIdMagentaGlazedTerracotta`        | `magenta_glazed_terracotta.png`               | Magenta Ceramic |\n| `bloxdTextureIdMagentaPlanks`                  | `magenta_planks.png`                          | Magenta Planks |\n| `bloxdTextureIdMagentaPortal`                  | `magenta_portal0.png` (0-3)                   | Magenta Portal |\n| `bloxdTextureIdMagentaSpawnBlockSide`          | `magenta_spawn_block_side.png`                | Spawn Block (Magenta) |\n| `bloxdTextureIdMagentaSpawnBlockTop`           | `magenta_spawn_block_top.png`                 | Spawn Block (Magenta) |\n| `bloxdTextureIdMagma`                          | `magma.png`                                   | Magma |\n| `bloxdTextureIdMailboxFront`                   | `mailbox_front.png`                           | Mailbox |\n| `bloxdTextureIdMailboxFrontFull`               | `mailbox_front_full.png`                      | Mailbox |\n| `bloxdTextureIdMailboxSide`                    | `mailbox_side.png`                            | Mailbox |\n| `bloxdTextureIdMangoBlockBottom`               | `mango_block_bottom.png`                      | Mango Block |\n| `bloxdTextureIdMangoBlockSide`                 | `mango_block_side.png`                        | Mango Block |\n| `bloxdTextureIdMangoBlockTop`                  | `mango_block_top.png`                         | Mango Block |\n| `bloxdTextureIdMegaCompressedMessyStone`       | `mega_compressed_messy_stone.png`             | Mega Compressed Messy Stone |\n| `bloxdTextureIdMelonSide`                      | `melon_side.png`                              | Melon |\n| `bloxdTextureIdMelonTop`                       | `melon_top.png`                               | Melon, Melon Helper |\n| `bloxdTextureIdMeltingIce`                     | `melting_ice.png`                             | Melting Ice |\n| `bloxdTextureIdMessyStone`                     | `messy_stone.png`                             | Messy Stone, Messy Stone Slab, Messy Stone Stairs, Stone Generator |\n| `bloxdTextureIdMobFarmBack`                    | `mob_farm_back.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmFront`                   | `mob_farm_front.png`                          | Mob Farm |\n| `bloxdTextureIdMobFarmSide`                    | `mob_farm_side.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmSideRunning`             | `mob_farm_side_running0.png` (0-3)            | Mob Farm |\n| `bloxdTextureIdMobFarmTop`                     | `mob_farm_top.png`                            | Mob Farm |\n| `bloxdTextureIdMobSpawnerBlockEmptySide`       | `mob_spawner_block_empty_side.png`            | Empty Spawner Block |\n| `bloxdTextureIdMobSpawnerBlockTop`             | `mob_spawner_block_top.png`                   | Bear Spawner Block, Camel Spawner Block, Cave Golem Spawner Block, Cow Spawner Block, Crone Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Empty Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Goofy Golem Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Moonstone Guardian Spawner Block, Pig Spawner Block, Sheep Spawner Block, Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerHostileBlockSide`     | `mob_spawner_hostile_block_side.png`          | Bear Spawner Block, Cave Golem Spawner Block, Crone Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Guardian Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block |\n| `bloxdTextureIdMobSpawnerNeutralBlockSide`     | `mob_spawner_neutral_block_side.png`          | Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerPassiveBlockSide`     | `mob_spawner_passive_block_side.png`          | Camel Spawner Block, Cow Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Gold Goofy Golem Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Pig Spawner Block, Sheep Spawner Block |\n| `bloxdTextureIdMoonstoneBlock`                 | `moonstone_block.png`                         | Block of Moonstone |\n| `bloxdTextureIdMoonstoneChestBack`             | `moonstone_chest_back.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestFront`            | `moonstone_chest_front.png`                   | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestSide`             | `moonstone_chest_side.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestTop`              | `moonstone_chest_top.png`                     | Moonstone Chest |\n| `bloxdTextureIdMoonstoneExplosiveSide`         | `moonstone_explosive_side.png`                | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneExplosiveTop`          | `moonstone_explosive_top.png`                 | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneGenSpawnSide`          | `moonstone_gen_spawn_side.png`                | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneGenSpawnTop`           | `moonstone_gen_spawn_top.png`                 | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneOre`                   | `moonstone_ore.png`                           | Moonstone Ore |\n| `bloxdTextureIdMossyCobblestone`               | `mossy_cobblestone.png`                       | Mossy Messy Stone, Mossy Stone Slab, Mossy Stone Stairs |\n| `bloxdTextureIdMushroomStem`                   | `mushroom_stem.png`                           | Mushroom Stem |\n| `bloxdTextureIdMysteryBlock`                   | `mystery_block.png`                           | Mystery Block |\n| `bloxdTextureIdNeonBlack`                      | `neon_black.png`                              | Black Neon |\n| `bloxdTextureIdNeonBlue`                       | `neon_blue.png`                               | Blue Neon |\n| `bloxdTextureIdNeonBrown`                      | `neon_brown.png`                              | Brown Neon |\n| `bloxdTextureIdNeonCyan`                       | `neon_cyan.png`                               | Cyan Neon |\n| `bloxdTextureIdNeonGray`                       | `neon_gray.png`                               | Gray Neon |\n| `bloxdTextureIdNeonGreen`                      | `neon_green.png`                              | Green Neon |\n| `bloxdTextureIdNeonLightBlue`                  | `neon_light_blue.png`                         | Light Blue Neon |\n| `bloxdTextureIdNeonLightGray`                  | `neon_light_gray.png`                         | Light Gray Neon |\n| `bloxdTextureIdNeonLime`                       | `neon_lime.png`                               | Lime Neon |\n| `bloxdTextureIdNeonMagenta`                    | `neon_magenta.png`                            | Magenta Neon |\n| `bloxdTextureIdNeonOrange`                     | `neon_orange.png`                             | Orange Neon |\n| `bloxdTextureIdNeonPink`                       | `neon_pink.png`                               | Pink Neon |\n| `bloxdTextureIdNeonPurple`                     | `neon_purple.png`                             | Purple Neon |\n| `bloxdTextureIdNeonRed`                        | `neon_red.png`                                | Red Neon |\n| `bloxdTextureIdNeonWhite`                      | `neon_white.png`                              | White Neon |\n| `bloxdTextureIdNeonYellow`                     | `neon_yellow.png`                             | Yellow Neon |\n| `bloxdTextureIdNetherBrick`                    | `nether_brick.png`                            | Dark Red Brick |\n| `bloxdTextureIdNetherrack`                     | `netherrack.png`                              | Dark Red Stone |\n| `bloxdTextureIdNovaBombSide`                   | `nova_bomb_side.png`                          | Nova Bomb |\n| `bloxdTextureIdNovaBombTop`                    | `nova_bomb_top.png`                           | Nova Bomb |\n| `bloxdTextureIdObbyAbsorbBlock`                | `obby_absorb_block.png`                       | Obby Absorb Block |\n| `bloxdTextureIdObbyAbsorbDeathBlock`           | `obby_absorb_death_block.png`                 | Obby Absorb Death Block |\n| `bloxdTextureIdObbyDeathBlock`                 | `obby_death_block.png`                        | Obby Death Block |\n| `bloxdTextureIdObsidian`                       | `obsidian.png`                                | Obsidian |\n| `bloxdTextureIdOneWayGlass`                    | `one_way_glass.png`                           | One Way Glass |\n| `bloxdTextureIdOneWayGlassBlack`               | `one_way_glass_black.png`                     | Black One Way Glass |\n| `bloxdTextureIdOneWayGlassBlue`                | `one_way_glass_blue.png`                      | Blue One Way Glass |\n| `bloxdTextureIdOneWayGlassBrown`               | `one_way_glass_brown.png`                     | Brown One Way Glass |\n| `bloxdTextureIdOneWayGlassClear`               | `one_way_glass_clear.png`                     | One Way Glass |\n| `bloxdTextureIdOneWayGlassCyan`                | `one_way_glass_cyan.png`                      | Cyan One Way Glass |\n| `bloxdTextureIdOneWayGlassGray`                | `one_way_glass_gray.png`                      | Gray One Way Glass |\n| `bloxdTextureIdOneWayGlassGreen`               | `one_way_glass_green.png`                     | Green One Way Glass |\n| `bloxdTextureIdOneWayGlassLightBlue`           | `one_way_glass_light_blue.png`                | Light Blue One Way Glass |\n| `bloxdTextureIdOneWayGlassLightGray`           | `one_way_glass_light_gray.png`                | Light Gray One Way Glass |\n| `bloxdTextureIdOneWayGlassLime`                | `one_way_glass_lime.png`                      | Lime One Way Glass |\n| `bloxdTextureIdOneWayGlassMagenta`             | `one_way_glass_magenta.png`                   | Magenta One Way Glass |\n| `bloxdTextureIdOneWayGlassOrange`              | `one_way_glass_orange.png`                    | Orange One Way Glass |\n| `bloxdTextureIdOneWayGlassPink`                | `one_way_glass_pink.png`                      | Pink One Way Glass |\n| `bloxdTextureIdOneWayGlassPurple`              | `one_way_glass_purple.png`                    | Purple One Way Glass |\n| `bloxdTextureIdOneWayGlassRed`                 | `one_way_glass_red.png`                       | Red One Way Glass |\n| `bloxdTextureIdOneWayGlassWhite`               | `one_way_glass_white.png`                     | White One Way Glass |\n| `bloxdTextureIdOneWayGlassYellow`              | `one_way_glass_yellow.png`                    | Yellow One Way Glass |\n| `bloxdTextureIdOrangeConcrete`                 | `orange_concrete.png`                         | Orange Concrete, Orange Concrete Slab, Orange Concrete Stairs |\n| `bloxdTextureIdOrangeGlazedTerracotta`         | `orange_glazed_terracotta.png`                | Orange Ceramic |\n| `bloxdTextureIdOrangeLuckyBlock`               | `orange_lucky_block.png`                      | Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockRare`           | `orange_lucky_block_rare.png`                 | Rare Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockSuper`          | `orange_lucky_block_super.png`                | Super Tools Lucky Block |\n| `bloxdTextureIdOrangePlanks`                   | `orange_planks.png`                           | Orange Planks |\n| `bloxdTextureIdOrangePortal`                   | `orange_portal0.png` (0-3)                    | Orange Portal |\n| `bloxdTextureIdOrangeSpawnBlockSide`           | `orange_spawn_block_side.png`                 | Spawn Block (Orange) |\n| `bloxdTextureIdOrangeSpawnBlockTop`            | `orange_spawn_block_top.png`                  | Spawn Block (Orange) |\n| `bloxdTextureIdOreGenSpawnSide`                | `ore_gen_spawn_side.png`                      | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOreGenSpawnTop`                 | `ore_gen_spawn_top.png`                       | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOutput`                         | `output.png`                                  | Centrifuge, Collider, Condenser, Coolant Mixer, Reactor Port, Synthesizer |\n| `bloxdTextureIdPackedSnow`                     | `packed_snow.png`                             | Packed Snow |\n| `bloxdTextureIdPartsBenchSide`                 | `parts_bench_side.png`                        | Parts Bench |\n| `bloxdTextureIdPartsBenchTop`                  | `parts_bench_top.png`                         | Parts Bench |\n| `bloxdTextureIdPatternedGlassBlack`            | `patterned_glass_black.png`                   | Patterned Black Glass, Patterned Black Glass Pane |\n| `bloxdTextureIdPatternedGlassBlue`             | `patterned_glass_blue.png`                    | Patterned Blue Glass, Patterned Blue Glass Pane |\n| `bloxdTextureIdPatternedGlassBrown`            | `patterned_glass_brown.png`                   | Patterned Brown Glass, Patterned Brown Glass Pane |\n| `bloxdTextureIdPatternedGlassCyan`             | `patterned_glass_cyan.png`                    | Patterned Cyan Glass, Patterned Cyan Glass Pane |\n| `bloxdTextureIdPatternedGlassGray`             | `patterned_glass_gray.png`                    | Patterned Gray Glass, Patterned Gray Glass Pane |\n| `bloxdTextureIdPatternedGlassGreen`            | `patterned_glass_green.png`                   | Patterned Green Glass, Patterned Green Glass Pane |\n| `bloxdTextureIdPatternedGlassLightBlue`        | `patterned_glass_light_blue.png`              | Patterned Light Blue Glass, Patterned Light Blue Glass Pane |\n| `bloxdTextureIdPatternedGlassLightGray`        | `patterned_glass_light_gray.png`              | Patterned Light Gray Glass, Patterned Light Gray Glass Pane |\n| `bloxdTextureIdPatternedGlassLime`             | `patterned_glass_lime.png`                    | Patterned Lime Glass, Patterned Lime Glass Pane |\n| `bloxdTextureIdPatternedGlassMagenta`          | `patterned_glass_magenta.png`                 | Patterned Magenta Glass, Patterned Magenta Glass Pane |\n| `bloxdTextureIdPatternedGlassOrange`           | `patterned_glass_orange.png`                  | Patterned Orange Glass, Patterned Orange Glass Pane |\n| `bloxdTextureIdPatternedGlassPink`             | `patterned_glass_pink.png`                    | Patterned Pink Glass, Patterned Pink Glass Pane |\n| `bloxdTextureIdPatternedGlassPurple`           | `patterned_glass_purple.png`                  | Patterned Purple Glass, Patterned Purple Glass Pane |\n| `bloxdTextureIdPatternedGlassRed`              | `patterned_glass_red.png`                     | Patterned Red Glass, Patterned Red Glass Pane |\n| `bloxdTextureIdPatternedGlassWhite`            | `patterned_glass_white.png`                   | Patterned White Glass, Patterned White Glass Pane |\n| `bloxdTextureIdPatternedGlassYellow`           | `patterned_glass_yellow.png`                  | Patterned Yellow Glass, Patterned Yellow Glass Pane |\n| `bloxdTextureIdPearBlockBottom`                | `pear_block_bottom.png`                       | Pear Block |\n| `bloxdTextureIdPearBlockSide`                  | `pear_block_side.png`                         | Pear Block |\n| `bloxdTextureIdPearBlockTop`                   | `pear_block_top.png`                          | Pear Block |\n| `bloxdTextureIdPetLuckyBlock`                  | `pet_lucky_block.png`                         | Pet Lucky Block |\n| `bloxdTextureIdPineConeBlockSide`              | `pine_cone_block_side.png`                    | Pine Cone Block |\n| `bloxdTextureIdPineConeBlockTop`               | `pine_cone_block_top.png`                     | Pine Cone Block |\n| `bloxdTextureIdPineGrassBlock`                 | `pine_grass_block.png`                        | Overgrown Pine Grass Block, Pine Grass Block, Pine Grass Slab |\n| `bloxdTextureIdPineGrassBlockSide`             | `pine_grass_block_side.png`                   | Pine Grass Block |\n| `bloxdTextureIdPinkConcrete`                   | `pink_concrete.png`                           | Pink Concrete, Pink Concrete Slab, Pink Concrete Stairs |\n| `bloxdTextureIdPinkGenSpawnCoal`               | `pink_gen_spawn_coal.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnIron`               | `pink_gen_spawn_iron.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnTop`                | `pink_gen_spawn_top.png`                      | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGlazedTerracotta`           | `pink_glazed_terracotta.png`                  | Pink Ceramic |\n| `bloxdTextureIdPinkPlanks`                     | `pink_planks.png`                             | Pink Planks |\n| `bloxdTextureIdPinkPortal`                     | `pink_portal0.png` (0-3)                      | Pink Portal |\n| `bloxdTextureIdPinkSpawnBlockSide`             | `pink_spawn_block_side.png`                   | Spawn Block (Pink) |\n| `bloxdTextureIdPinkSpawnBlockTop`              | `pink_spawn_block_top.png`                    | Spawn Block (Pink) |\n| `bloxdTextureIdPlanksAspen`                    | `planks_aspen.png`                            | Aspen Fence, Aspen Fence Gate, Aspen Slab, Aspen Stairs, Aspen Wood Planks, _Aspen Fence Gate Top, _Aspen Fence Top |\n| `bloxdTextureIdPlanksCedar`                    | `planks_cedar.png`                            | Cedar Fence, Cedar Fence Gate, Cedar Slab, Cedar Stairs, Cedar Wood Planks, _Cedar Fence Gate Top, _Cedar Fence Top |\n| `bloxdTextureIdPlanksCherry`                   | `planks_cherry.png`                           | Cherry Fence, Cherry Fence Gate, Cherry Slab, Cherry Stairs, Cherry Wood Planks, _Cherry Fence Gate Top, _Cherry Fence Top |\n| `bloxdTextureIdPlanksJungle`                   | `planks_jungle.png`                           | Jungle Fence, Jungle Fence Gate, Jungle Slab, Jungle Stairs, Jungle Wood Planks, _Jungle Fence Gate Top, _Jungle Fence Top |\n| `bloxdTextureIdPlanksMango`                    | `planks_mango.png`                            | Mango Fence, Mango Fence Gate, Mango Slab, Mango Stairs, Mango Wood Planks, _Mango Fence Gate Top, _Mango Fence Top |\n| `bloxdTextureIdPlanksMaple`                    | `planks_maple.png`                            | Bookshelf, Empty Bookshelf, Maple Fence, Maple Fence Gate, Maple Slab, Maple Stairs, Maple Wood Planks, _Maple Fence Gate Top, _Maple Fence Top |\n| `bloxdTextureIdPlanksPalm`                     | `planks_palm.png`                             | Palm Fence, Palm Fence Gate, Palm Slab, Palm Stairs, Palm Wood Planks, _Palm Fence Gate Top, _Palm Fence Top |\n| `bloxdTextureIdPlanksPear`                     | `planks_pear.png`                             | Pear Fence, Pear Fence Gate, Pear Slab, Pear Stairs, Pear Wood Planks, _Pear Fence Gate Top, _Pear Fence Top |\n| `bloxdTextureIdPlanksPine`                     | `planks_pine.png`                             | Pine Fence, Pine Fence Gate, Pine Slab, Pine Stairs, Pine Wood Planks, _Pine Fence Gate Top, _Pine Fence Top |\n| `bloxdTextureIdPlanksPlum`                     | `planks_plum.png`                             | Plum Fence, Plum Fence Gate, Plum Slab, Plum Stairs, Plum Wood Planks, _Plum Fence Gate Top, _Plum Fence Top |\n| `bloxdTextureIdPlanksSpectral`                 | `planks_spectral.png`                         | Spectral Fence, Spectral Fence Gate, Spectral Slab, Spectral Stairs, Spectral Wood Planks, _Spectral Fence Gate Top, _Spectral Fence Top |\n| `bloxdTextureIdPlumBlockBottom`                | `plum_block_bottom.png`                       | Plum Block |\n| `bloxdTextureIdPlumBlockSide`                  | `plum_block_side.png`                         | Plum Block |\n| `bloxdTextureIdPlumBlockTop`                   | `plum_block_top.png`                          | Plum Block |\n| `bloxdTextureIdPodzolTop`                      | `podzol_top.png`                              | Useless Soil |\n| `bloxdTextureIdPotatoBlock`                    | `potato_block.png`                            | Potato Block |\n| `bloxdTextureIdPotionLuckyBlock`               | `potion_lucky_block.png`                      | Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockRare`           | `potion_lucky_block_rare.png`                 | Rare Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockSuper`          | `potion_lucky_block_super.png`                | Super Potion Lucky Block |\n| `bloxdTextureIdPressBack`                      | `press_back.png`                              | Press |\n| `bloxdTextureIdPressFront`                     | `press_front.png`                             | Press |\n| `bloxdTextureIdPressSide`                      | `press_side.png`                              | Press |\n| `bloxdTextureIdPressSideRunning`               | `press_side_running0.png` (0-3)               | Press |\n| `bloxdTextureIdPressTop`                       | `press_top.png`                               | Press |\n| `bloxdTextureIdProtector`                      | `protector.png`                               | Protector |\n| `bloxdTextureIdProtectorFaction`               | `protector_faction.png`                       | Faction Protector |\n| `bloxdTextureIdProtectorTribe`                 | `protector_tribe.png`                         | Tribe Protector |\n| `bloxdTextureIdPumpBottom`                     | `pump_bottom.png`                             | Pump |\n| `bloxdTextureIdPumpSide`                       | `pump_side.png`                               | Pump |\n| `bloxdTextureIdPumpSideRunning`                | `pump_side_running0.png` (0-3)                | Pump |\n| `bloxdTextureIdPumpTop`                        | `pump_top.png`                                | Pump |\n| `bloxdTextureIdPumpkinFaceOn`                  | `pumpkin_face_on.png`                         | Jack o'Lantern |\n| `bloxdTextureIdPumpkinSide`                    | `pumpkin_side.png`                            | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPumpkinTop`                     | `pumpkin_top.png`                             | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPureCoalOre`                    | `pure_coal_ore.png`                           | Pure Coal Ore |\n| `bloxdTextureIdPureCopperOre`                  | `pure_copper_ore.png`                         | Pure Copper Ore |\n| `bloxdTextureIdPureDiamondOre`                 | `pure_diamond_ore.png`                        | Pure Diamond Ore |\n| `bloxdTextureIdPureGoldOre`                    | `pure_gold_ore.png`                           | Pure Gold Ore |\n| `bloxdTextureIdPureIronOre`                    | `pure_iron_ore.png`                           | Pure Iron Ore |\n| `bloxdTextureIdPureMoonstoneOre`               | `pure_moonstone_ore.png`                      | Pure Moonstone Ore |\n| `bloxdTextureIdPureUraniumOre`                 | `pure_uranium_ore.png`                        | Pure Uranium Ore |\n| `bloxdTextureIdPureVoltiteOre`                 | `pure_voltite_ore.png`                        | Pure Voltite Ore |\n| `bloxdTextureIdPurpleConcrete`                 | `purple_concrete.png`                         | Purple Concrete, Purple Concrete Slab, Purple Concrete Stairs |\n| `bloxdTextureIdPurpleGlazedTerracotta`         | `purple_glazed_terracotta.png`                | Purple Ceramic |\n| `bloxdTextureIdPurpleLuckyBlock`               | `purple_lucky_block.png`                      | Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockRare`           | `purple_lucky_block_rare.png`                 | Rare Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockSuper`          | `purple_lucky_block_super.png`                | Super Building Lucky Block |\n| `bloxdTextureIdPurplePlanks`                   | `purple_planks.png`                           | Purple Planks |\n| `bloxdTextureIdPurplePortal`                   | `purple_portal0.png` (0-3)                    | Purple Portal |\n| `bloxdTextureIdPurpleSpawnBlockSide`           | `purple_spawn_block_side.png`                 | Spawn Block (Purple) |\n| `bloxdTextureIdPurpleSpawnBlockTop`            | `purple_spawn_block_top.png`                  | Spawn Block (Purple) |\n| `bloxdTextureIdQuartzBlockChiseled`            | `quartz_block_chiseled.png`                   | Chiseled Block of Quartz |\n| `bloxdTextureIdQuartzBlockSide`                | `quartz_block_side.png`                       | Block of Quartz |\n| `bloxdTextureIdRadarBottom`                    | `radar_bottom.png`                            | Active Radar, Inactive Radar, Radar, _Active Radar Back, _Inactive Radar Back, _Radar Back |\n| `bloxdTextureIdRadarScreen`                    | `radar_screen0.png` (0-3)                     | Active Radar |\n| `bloxdTextureIdRadarSideActive`                | `radar_side_active.png`                       | Active Radar, Radar, _Active Radar Back, _Radar Back |\n| `bloxdTextureIdRadarSideInactive`              | `radar_side_inactive.png`                     | Inactive Radar, _Inactive Radar Back |\n| `bloxdTextureIdRadarTopActive`                 | `radar_top_active.png`                        | Radar |\n| `bloxdTextureIdRadarTopInactive`               | `radar_top_inactive.png`                      | Inactive Radar |\n| `bloxdTextureIdReactorBase`                    | `reactor_base.png`                            | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorBaseTop`                 | `reactor_base_top.png`                        | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorCasing`                  | `reactor_casing.png`                          | Reactor Casing |\n| `bloxdTextureIdReactorControllerGreen`         | `reactor_controller_green0.png` (0-1)         | Reactor Controller |\n| `bloxdTextureIdReactorControllerOrange`        | `reactor_controller_orange0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorControllerRed`           | `reactor_controller_red0.png` (0-1)           | Reactor Controller |\n| `bloxdTextureIdReactorControllerYellow`        | `reactor_controller_yellow0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorFrame`                   | `reactor_frame.png`                           | Reactor Controller, Reactor Frame |\n| `bloxdTextureIdReactorGlass`                   | `reactor_glass.png`                           | Reactor Glass |\n| `bloxdTextureIdReactorSlag`                    | `reactor_slag.png`                            | Reactor Slag |\n| `bloxdTextureIdRecyclerBack`                   | `recycler_back.png`                           | Recycler |\n| `bloxdTextureIdRecyclerFront`                  | `recycler_front.png`                          | Recycler |\n| `bloxdTextureIdRecyclerSide`                   | `recycler_side.png`                           | Recycler |\n| `bloxdTextureIdRecyclerSideRunning`            | `recycler_side_running0.png` (0-3)            | Recycler |\n| `bloxdTextureIdRecyclerTop`                    | `recycler_top.png`                            | Recycler |\n| `bloxdTextureIdRedConcrete`                    | `red_concrete.png`                            | Red Concrete, Red Concrete Slab, Red Concrete Stairs |\n| `bloxdTextureIdRedGenSpawnCoal`                | `red_gen_spawn_coal.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnIron`                | `red_gen_spawn_iron.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnTop`                 | `red_gen_spawn_top.png`                       | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGlazedTerracotta`            | `red_glazed_terracotta.png`                   | Red Ceramic |\n| `bloxdTextureIdRedLuckyBlock`                  | `red_lucky_block.png`                         | Gun Lucky Block, Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockRare`              | `red_lucky_block_rare.png`                    | Rare Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockSuper`             | `red_lucky_block_super.png`                   | Super Weapon Lucky Block |\n| `bloxdTextureIdRedMushroomBlock`               | `red_mushroom_block.png`                      | Red Mushroom Block |\n| `bloxdTextureIdRedPlanks`                      | `red_planks.png`                              | Red Planks |\n| `bloxdTextureIdRedPortal`                      | `red_portal0.png` (0-3)                       | Red Portal |\n| `bloxdTextureIdRedSand`                        | `red_sand.png`                                | Red Sand |\n| `bloxdTextureIdRedSandstone`                   | `red_sandstone.png`                           | Red Sandstone, Red Sandstone Slab, Red Sandstone Stairs |\n| `bloxdTextureIdRedSandstoneBrick`              | `red_sandstone_brick.png`                     | Red Sandstone Bricks, Red Sandstone Bricks Slab, Red Sandstone Bricks Stairs |\n| `bloxdTextureIdRedSandstoneTop`                | `red_sandstone_top.png`                       | Smooth Red Sandstone, Smooth Red Sandstone Slab, Smooth Red Sandstone Stairs |\n| `bloxdTextureIdRedSpawnBlockSide`              | `red_spawn_block_side.png`                    | Spawn Block (Red) |\n| `bloxdTextureIdRedSpawnBlockTop`               | `red_spawn_block_top.png`                     | Goal Block (Red), Spawn Block (Red) |\n| `bloxdTextureIdRedstoneLampOff`                | `redstone_lamp_off.png`                       | Dim Lamp Off |\n| `bloxdTextureIdRedstoneLampOn`                 | `redstone_lamp_on.png`                        | Dim Lamp On |\n| `bloxdTextureIdRocketBlock`                    | `rocket_block.png`                            | Obby Rocket, Rocket |\n| `bloxdTextureIdRockyDirt`                      | `rocky_dirt.png`                              | Rocky Dirt |\n| `bloxdTextureIdRopeBlock`                      | `rope_block.png`                              | Rope Block |\n| `bloxdTextureIdSand`                           | `sand.png`                                    | Sand |\n| `bloxdTextureIdSandstoneBrick`                 | `sandstone_brick.png`                         | Sandstone Bricks, Sandstone Bricks Slab, Sandstone Bricks Stairs |\n| `bloxdTextureIdSandstoneNormal`                | `sandstone_normal.png`                        | Sandstone, Sandstone Slab, Sandstone Stairs |\n| `bloxdTextureIdSandstoneTop`                   | `sandstone_top.png`                           | Smooth Sandstone, Smooth Sandstone Slab, Smooth Sandstone Stairs |\n| `bloxdTextureIdScaffolding`                    | `scaffolding.png`                             | Scaffolding |\n| `bloxdTextureIdScorpionEggs`                   | `scorpion_eggs.png`                           | Scorpion Eggs Block |\n| `bloxdTextureIdShatterMillBack`                | `shatter_mill_back.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillFront`               | `shatter_mill_front.png`                      | Shatter Mill |\n| `bloxdTextureIdShatterMillSide`                | `shatter_mill_side.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillSideRunning`         | `shatter_mill_side_running0.png` (0-3)        | Shatter Mill |\n| `bloxdTextureIdShatterMillTop`                 | `shatter_mill_top.png`                        | Shatter Mill |\n| `bloxdTextureIdShopTraderSpawnFace`            | `shop_trader_spawn_face.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnSide`            | `shop_trader_spawn_side.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnTop`             | `shop_trader_spawn_top.png`                   | Trader Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnFace`            | `shop_wizard_spawn_face.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnSide`            | `shop_wizard_spawn_side.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnTop`             | `shop_wizard_spawn_top.png`                   | Wizard Shop Spawn Block |\n| `bloxdTextureIdSkySpring`                      | `sky_spring0.png` (0-3)                       | Sky Spring |\n| `bloxdTextureIdSkyTapBack`                     | `sky_tap_back.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapBottom`                   | `sky_tap_bottom.png`                          | Sky Tap |\n| `bloxdTextureIdSkyTapFront`                    | `sky_tap_front.png`                           | Sky Tap |\n| `bloxdTextureIdSkyTapSide`                     | `sky_tap_side.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapSideRunning`              | `sky_tap_side_running0.png` (0-3)             | Sky Tap |\n| `bloxdTextureIdSkyTapTop`                      | `sky_tap_top.png`                             | Sky Tap |\n| `bloxdTextureIdSlabAndesiteBrickSide`          | `slab_andesite_brick_side.png`                | Andesite Bricks Slab |\n| `bloxdTextureIdSlabAspenSide`                  | `slab_aspen_side.png`                         | Aspen Slab |\n| `bloxdTextureIdSlabBrickSide`                  | `slab_brick_side.png`                         | Bricks Slab |\n| `bloxdTextureIdSlabCedarSide`                  | `slab_cedar_side.png`                         | Cedar Slab |\n| `bloxdTextureIdSlabCherrySide`                 | `slab_cherry_side.png`                        | Cherry Slab |\n| `bloxdTextureIdSlabChiseledRedSandstoneSide`   | `slab_chiseled_red_sandstone_side.png`        | Engraved Red Sandstone Slab |\n| `bloxdTextureIdSlabChiseledSandstoneSide`      | `slab_chiseled_sandstone_side.png`            | Engraved Sandstone Slab |\n| `bloxdTextureIdSlabCobblestoneSide`            | `slab_cobblestone_side.png`                   | Messy Stone Slab |\n| `bloxdTextureIdSlabCutRedSandstoneSide`        | `slab_cut_red_sandstone_side.png`             | Marked Red Sandstone Slab |\n| `bloxdTextureIdSlabCutSandstoneSide`           | `slab_cut_sandstone_side.png`                 | Marked Sandstone Slab |\n| `bloxdTextureIdSlabDioriteBrickSide`           | `slab_diorite_brick_side.png`                 | Diorite Bricks Slab |\n| `bloxdTextureIdSlabDirtSide`                   | `slab_dirt_side.png`                          | Dirt Slab |\n| `bloxdTextureIdSlabDryGrassTopSide`            | `slab_dry_grass_top_side.png`                 | Dry Grass Slab |\n| `bloxdTextureIdSlabEngravedAndesiteSide`       | `slab_engraved_andesite_side.png`             | Engraved Andesite Slab |\n| `bloxdTextureIdSlabEngravedDioriteSide`        | `slab_engraved_diorite_side.png`              | Engraved Diorite Slab |\n| `bloxdTextureIdSlabEngravedGraniteSide`        | `slab_engraved_granite_side.png`              | Engraved Granite Slab |\n| `bloxdTextureIdSlabGraniteBrickSide`           | `slab_granite_brick_side.png`                 | Granite Bricks Slab |\n| `bloxdTextureIdSlabGrassTopSide`               | `slab_grass_top_side.png`                     | Grass Slab |\n| `bloxdTextureIdSlabIceBrickSide`               | `slab_ice_brick_side.png`                     | Ice Bricks Slab |\n| `bloxdTextureIdSlabJungleGrassTopSide`         | `slab_jungle_grass_top_side.png`              | Jungle Grass Slab |\n| `bloxdTextureIdSlabJungleSide`                 | `slab_jungle_side.png`                        | Jungle Slab |\n| `bloxdTextureIdSlabMangoSide`                  | `slab_mango_side.png`                         | Mango Slab |\n| `bloxdTextureIdSlabMapleSide`                  | `slab_maple_side.png`                         | Maple Slab |\n| `bloxdTextureIdSlabMossyCobblestoneSide`       | `slab_mossy_cobblestone_side.png`             | Mossy Stone Slab |\n| `bloxdTextureIdSlabPalmSide`                   | `slab_palm_side.png`                          | Palm Slab |\n| `bloxdTextureIdSlabPearSide`                   | `slab_pear_side.png`                          | Pear Slab |\n| `bloxdTextureIdSlabPineGrassTopSide`           | `slab_pine_grass_top_side.png`                | Pine Grass Slab |\n| `bloxdTextureIdSlabPineSide`                   | `slab_pine_side.png`                          | Pine Slab |\n| `bloxdTextureIdSlabPlumSide`                   | `slab_plum_side.png`                          | Plum Slab |\n| `bloxdTextureIdSlabRedSandstoneBrickSide`      | `slab_red_sandstone_brick_side.png`           | Red Sandstone Bricks Slab |\n| `bloxdTextureIdSlabRedSandstoneSide`           | `slab_red_sandstone_side.png`                 | Red Sandstone Slab |\n| `bloxdTextureIdSlabSandstoneBrickSide`         | `slab_sandstone_brick_side.png`               | Sandstone Bricks Slab |\n| `bloxdTextureIdSlabSandstoneNormalSide`        | `slab_sandstone_normal_side.png`              | Sandstone Slab |\n| `bloxdTextureIdSlabSmoothStoneSide`            | `slab_smooth_stone_side.png`                  | Smooth Stone Slab |\n| `bloxdTextureIdSlabSpectralSide`               | `slab_spectral_side.png`                      | Spectral Slab |\n| `bloxdTextureIdSlabStoneAndesiteSide`          | `slab_stone_andesite_side.png`                | Andesite Slab |\n| `bloxdTextureIdSlabStoneAndesiteSmoothSide`    | `slab_stone_andesite_smooth_side.png`         | Smooth Andesite Slab |\n| `bloxdTextureIdSlabStoneDioriteSide`           | `slab_stone_diorite_side.png`                 | Diorite Slab |\n| `bloxdTextureIdSlabStoneDioriteSmoothSide`     | `slab_stone_diorite_smooth_side.png`          | Smooth Diorite Slab |\n| `bloxdTextureIdSlabStoneGraniteSide`           | `slab_stone_granite_side.png`                 | Granite Slab |\n| `bloxdTextureIdSlabStoneGraniteSmoothSide`     | `slab_stone_granite_smooth_side.png`          | Smooth Granite Slab |\n| `bloxdTextureIdSlabStoneSide`                  | `slab_stone_side.png`                         | Stone Slab |\n| `bloxdTextureIdSlabStonebrickCarvedSide`       | `slab_stonebrick_carved_side.png`             | Engraved Stone Slab |\n| `bloxdTextureIdSlabStonebrickMossySide`        | `slab_stonebrick_mossy_side.png`              | Mossy Stone Bricks Slab |\n| `bloxdTextureIdSlabStonebrickSide`             | `slab_stonebrick_side.png`                    | Stone Bricks Slab |\n| `bloxdTextureIdSmelterBack`                    | `smelter_back.png`                            | Smelter |\n| `bloxdTextureIdSmelterFront`                   | `smelter_front.png`                           | Smelter |\n| `bloxdTextureIdSmelterSide`                    | `smelter_side.png`                            | Smelter |\n| `bloxdTextureIdSmelterSideRunning`             | `smelter_side_running0.png` (0-3)             | Smelter |\n| `bloxdTextureIdSmelterTop`                     | `smelter_top.png`                             | Smelter |\n| `bloxdTextureIdSmoke`                          | `smoke0.png` (0-3)                            | Smoke Block |\n| `bloxdTextureIdSmoothStone`                    | `smooth_stone.png`                            | Smooth Double Stone Slab, Smooth Stone, Smooth Stone Slab, Smooth Stone Stairs |\n| `bloxdTextureIdSnow`                           | `snow.png`                                    | Snow |\n| `bloxdTextureIdSnowyMessyStone`                | `snowy_messy_stone.png`                       | Snowy Messy Stone, Snowy Stone Slab |\n| `bloxdTextureIdSnowyMessyStoneSide`            | `snowy_messy_stone_side.png`                  | Snowy Stone Slab |\n| `bloxdTextureIdSolarPanelBottom`               | `solar_panel_bottom.png`                      | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelSide`                 | `solar_panel_side.png`                        | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelTop`                  | `solar_panel_top.png`                         | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSortingGateSlabSide`            | `sorting_gate_slab_side.png`                  | Sorting Gate |\n| `bloxdTextureIdSortingGateTop`                 | `sorting_gate_top.png`                        | Sorting Gate |\n| `bloxdTextureIdSortingGateTopRight`            | `sorting_gate_top_right.png`                  | Sorting Gate |\n| `bloxdTextureIdSplitterSlabSide`               | `splitter_slab_side.png`                      | Splitter |\n| `bloxdTextureIdSplitterTop`                    | `splitter_top.png`                            | Splitter |\n| `bloxdTextureIdSplitterTopFrontRight`          | `splitter_top_front_right.png`                | Splitter |\n| `bloxdTextureIdSplitterTopLeftFront`           | `splitter_top_left_front.png`                 | Splitter |\n| `bloxdTextureIdSponge`                         | `sponge.png`                                  | Sponge |\n| `bloxdTextureIdStarframe`                      | `starframe.png`                               | Starframe, _Starframe Spire |\n| `bloxdTextureIdStone`                          | `stone.png`                                   | Sky Spring, Stone, Stone Slab, Stone Stairs |\n| `bloxdTextureIdStoneAndesite`                  | `stone_andesite.png`                          | Andesite, Andesite Slab, Andesite Stairs |\n| `bloxdTextureIdStoneAndesiteSmooth`            | `stone_andesite_smooth.png`                   | Smooth Andesite, Smooth Andesite Slab, Smooth Andesite Stairs |\n| `bloxdTextureIdStoneDeposit`                   | `stone_deposit.png`                           | Stone Deposit |\n| `bloxdTextureIdStoneDiorite`                   | `stone_diorite.png`                           | Diorite, Diorite Slab, Diorite Stairs |\n| `bloxdTextureIdStoneDioriteSmooth`             | `stone_diorite_smooth.png`                    | Smooth Diorite, Smooth Diorite Slab, Smooth Diorite Stairs |\n| `bloxdTextureIdStoneGeneratorSide`             | `stone_generator_side.png`                    | Stone Generator |\n| `bloxdTextureIdStoneGeneratorTop`              | `stone_generator_top.png`                     | Stone Generator |\n| `bloxdTextureIdStoneGranite`                   | `stone_granite.png`                           | Granite, Granite Slab, Granite Stairs |\n| `bloxdTextureIdStoneGraniteSmooth`             | `stone_granite_smooth.png`                    | Smooth Granite, Smooth Granite Slab, Smooth Granite Stairs |\n| `bloxdTextureIdStonebrick`                     | `stonebrick.png`                              | Stone Bricks, Stone Bricks Slab, Stone Bricks Stairs |\n| `bloxdTextureIdStonebrickCarved`               | `stonebrick_carved.png`                       | Engraved Stone, Engraved Stone Slab, Engraved Stone Stairs |\n| `bloxdTextureIdStonebrickCracked`              | `stonebrick_cracked.png`                      | Cracked Stone Bricks |\n| `bloxdTextureIdStonebrickMossy`                | `stonebrick_mossy.png`                        | Mossy Stone Bricks, Mossy Stone Bricks Slab, Mossy Stone Bricks Stairs |\n| `bloxdTextureIdStorageSiloSide`                | `storage_silo_side.png`                       | Storage Silo |\n| `bloxdTextureIdStorageSiloTop`                 | `storage_silo_top.png`                        | Storage Silo |\n| `bloxdTextureIdStrippedAspenLog`               | `stripped_aspen_log.png`                      | Barkless Aspen Log |\n| `bloxdTextureIdStrippedCedarLog`               | `stripped_cedar_log.png`                      | Barkless Cedar Log |\n| `bloxdTextureIdStrippedCherryLog`              | `stripped_cherry_log.png`                     | Barkless Cherry Log |\n| `bloxdTextureIdStrippedJungleLog`              | `stripped_jungle_log.png`                     | Barkless Jungle Log |\n| `bloxdTextureIdStrippedMangoLog`               | `stripped_mango_log.png`                      | Barkless Mango Log |\n| `bloxdTextureIdStrippedMapleLog`               | `stripped_maple_log.png`                      | Barkless Maple Log |\n| `bloxdTextureIdStrippedPalmLog`                | `stripped_palm_log.png`                       | Barkless Palm Log |\n| `bloxdTextureIdStrippedPearLog`                | `stripped_pear_log.png`                       | Barkless Pear Log |\n| `bloxdTextureIdStrippedPineLog`                | `stripped_pine_log.png`                       | Barkless Pine Log |\n| `bloxdTextureIdStrippedPlumLog`                | `stripped_plum_log.png`                       | Barkless Plum Log |\n| `bloxdTextureIdStrippedSpectralLog`            | `stripped_spectral_log.png`                   | Barkless Spectral Log |\n| `bloxdTextureIdSuperCompressedMessyStone`      | `super_compressed_messy_stone.png`            | Super Compressed Messy Stone |\n| `bloxdTextureIdSuperRocketBlock`               | `super_rocket_block.png`                      | Super Rocket |\n| `bloxdTextureIdSynthesizerBack`                | `synthesizer_back.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerBackRunning`         | `synthesizer_back_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerBottom`              | `synthesizer_bottom.png`                      | Synthesizer |\n| `bloxdTextureIdSynthesizerSide`                | `synthesizer_side.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlip`            | `synthesizer_side_flip.png`                   | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlipRunning`     | `synthesizer_side_flip_running0.png` (0-3)    | Synthesizer |\n| `bloxdTextureIdSynthesizerSideRunning`         | `synthesizer_side_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerTop`                 | `synthesizer_top.png`                         | Synthesizer |\n| `bloxdTextureIdToolBenchSide`                  | `tool_bench_side.png`                         | Tool Bench |\n| `bloxdTextureIdToolBenchTop`                   | `tool_bench_top.png`                          | Tool Bench |\n| `bloxdTextureIdToolsLuckyBlock`                | `tools_lucky_block.png`                       | Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockRare`            | `tools_lucky_block_rare.png`                  | Rare Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockSuper`           | `tools_lucky_block_super.png`                 | Super Tools Lucky Block |\n| `bloxdTextureIdToxicWaste`                     | `toxic_waste0.png` (0-7)                      | Toxic Waste |\n| `bloxdTextureIdToxicWasteBarrelBottom`         | `toxic_waste_barrel_bottom.png`               | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelSide`           | `toxic_waste_barrel_side.png`                 | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelTop`            | `toxic_waste_barrel_top0.png` (0-3)           | Toxic Waste Barrel |\n| `bloxdTextureIdToxinBallBlock`                 | `toxin_ball_block.png`                        | Toxin Ball Block |\n| `bloxdTextureIdTradingTerminalFront`           | `trading_terminal_front0.png` (0-7)           | Trading Terminal |\n| `bloxdTextureIdTradingTerminalSide`            | `trading_terminal_side.png`                   | Trading Terminal |\n| `bloxdTextureIdTradingTerminalTop`             | `trading_terminal_top.png`                    | Trading Terminal |\n| `bloxdTextureIdTreeCutterBack`                 | `tree_cutter_back.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterBackRunning`          | `tree_cutter_back_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterFront`                | `tree_cutter_front.png`                       | Tree Cutter |\n| `bloxdTextureIdTreeCutterSide`                 | `tree_cutter_side.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterSideRunning`          | `tree_cutter_side_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterTop`                  | `tree_cutter_top.png`                         | Tree Cutter |\n| `bloxdTextureIdUltraCompressedMessyStone`      | `ultra_compressed_messy_stone.png`            | Ultra Compressed Messy Stone |\n| `bloxdTextureIdUnloaded`                       | `unloaded.png`                                | Unloaded |\n| `bloxdTextureIdUraniumBlock`                   | `uranium_block.png`                           | Uranium Block |\n| `bloxdTextureIdUraniumDeposit`                 | `uranium_deposit.png`                         | Uranium Deposit |\n| `bloxdTextureIdUraniumGlass`                   | `uranium_glass.png`                           | Uranium Glass |\n| `bloxdTextureIdUraniumOre`                     | `uranium_ore.png`                             | Uranium Ore |\n| `bloxdTextureIdVoltEngineSide`                 | `volt_engine_side.png`                        | Volt Engine |\n| `bloxdTextureIdVoltEngineSideRunning`          | `volt_engine_side_running0.png` (0-3)         | Volt Engine |\n| `bloxdTextureIdVoltEngineTop`                  | `volt_engine_top.png`                         | Volt Engine |\n| `bloxdTextureIdVoltiteBlock`                   | `voltite_block.png`                           | Voltite Block |\n| `bloxdTextureIdVoltiteDeposit`                 | `voltite_deposit.png`                         | Voltite Deposit |\n| `bloxdTextureIdVoltiteOre`                     | `voltite_ore.png`                             | Voltite Ore |\n| `bloxdTextureIdWaterPort`                      | `water_port.png`                              | Reactor Port |\n| `bloxdTextureIdWatermelonSide`                 | `watermelon_side.png`                         | Watermelon |\n| `bloxdTextureIdWatermelonTop`                  | `watermelon_top.png`                          | Watermelon |\n| `bloxdTextureIdWeaponLuckyBlock`               | `weapon_lucky_block.png`                      | Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockRare`           | `weapon_lucky_block_rare.png`                 | Rare Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockSuper`          | `weapon_lucky_block_super.png`                | Super Weapon Lucky Block |\n| `bloxdTextureIdWhiteConcrete`                  | `white_concrete.png`                          | Dash Lane Line 12, Dash Lane Line 14, Dash Lane Line 16, Dash Lane Line 18, Dash Lane Line 20, Dash Lane Line 22, Dash Lane Line 24, Dash Lane Line 26, Dash Lane Line 28, Dash Lane Line 30, Dash Lane Line 32, Dash Lane Line 34, Dash Lane Line 36, Dash Lane Line 38, Dash Lane Line 40, Dash Lane Line 42, Dash Lane Line 44, White Concrete, White Concrete Slab, White Concrete Stairs |\n| `bloxdTextureIdWhiteGenSpawnCoal`              | `white_gen_spawn_coal.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnIron`              | `white_gen_spawn_iron.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnTop`               | `white_gen_spawn_top.png`                     | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGlazedTerracotta`          | `white_glazed_terracotta.png`                 | White Ceramic |\n| `bloxdTextureIdWhitePlanks`                    | `white_planks.png`                            | White Planks |\n| `bloxdTextureIdWhitePortal`                    | `white_portal0.png` (0-3)                     | White Portal |\n| `bloxdTextureIdWhiteSpawnBlockSide`            | `white_spawn_block_side.png`                  | Spawn Block (White) |\n| `bloxdTextureIdWhiteSpawnBlockTop`             | `white_spawn_block_top.png`                   | Spawn Block (White) |\n| `bloxdTextureIdWireMillBack`                   | `wire_mill_back.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillFront`                  | `wire_mill_front.png`                         | Wire Mill |\n| `bloxdTextureIdWireMillSide`                   | `wire_mill_side.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillSideRunning`            | `wire_mill_side_running0.png` (0-3)           | Wire Mill |\n| `bloxdTextureIdWireMillTop`                    | `wire_mill_top.png`                           | Wire Mill |\n| `bloxdTextureIdWirelessTerminalBottom`         | `wireless_terminal_bottom.png`                | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalFront`          | `wireless_terminal_front.png`                 | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalTop`            | `wireless_terminal_top.png`                   | Wireless Terminal |\n| `bloxdTextureIdWoolColoredBlack`               | `wool_colored_black.png`                      | Black Wool |\n| `bloxdTextureIdWoolColoredBlue`                | `wool_colored_blue.png`                       | Blue Wool |\n| `bloxdTextureIdWoolColoredBrown`               | `wool_colored_brown.png`                      | Brown Wool |\n| `bloxdTextureIdWoolColoredCyan`                | `wool_colored_cyan.png`                       | Cyan Wool |\n| `bloxdTextureIdWoolColoredGray`                | `wool_colored_gray.png`                       | Gray Wool |\n| `bloxdTextureIdWoolColoredGreen`               | `wool_colored_green.png`                      | Green Wool |\n| `bloxdTextureIdWoolColoredLightBlue`           | `wool_colored_light_blue.png`                 | Light Blue Wool |\n| `bloxdTextureIdWoolColoredLightGrey`           | `wool_colored_light_grey.png`                 | Light Gray Wool |\n| `bloxdTextureIdWoolColoredLime`                | `wool_colored_lime.png`                       | Lime Wool |\n| `bloxdTextureIdWoolColoredMagenta`             | `wool_colored_magenta.png`                    | Magenta Wool |\n| `bloxdTextureIdWoolColoredOrange`              | `wool_colored_orange.png`                     | Orange Wool |\n| `bloxdTextureIdWoolColoredPink`                | `wool_colored_pink.png`                       | Pink Wool |\n| `bloxdTextureIdWoolColoredPurple`              | `wool_colored_purple.png`                     | Purple Wool |\n| `bloxdTextureIdWoolColoredRed`                 | `wool_colored_red.png`                        | Red Wool |\n| `bloxdTextureIdWoolColoredWhite`               | `wool_colored_white.png`                      | White Wool |\n| `bloxdTextureIdWoolColoredYellow`              | `wool_colored_yellow.png`                     | Yellow Wool |\n| `bloxdTextureIdYellowConcrete`                 | `yellow_concrete.png`                         | Dash Centre Line 12, Dash Centre Line 14, Dash Centre Line 16, Dash Centre Line 18, Dash Centre Line 20, Dash Centre Line 22, Dash Centre Line 24, Dash Centre Line 26, Dash Centre Line 28, Dash Centre Line 30, Dash Centre Line 32, Dash Centre Line 34, Dash Centre Line 36, Dash Centre Line 38, Dash Centre Line 40, Dash Centre Line 42, Dash Centre Line 44, Yellow Concrete, Yellow Concrete Slab, Yellow Concrete Stairs |\n| `bloxdTextureIdYellowGenSpawnCoal`             | `yellow_gen_spawn_coal.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnIron`             | `yellow_gen_spawn_iron.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnTop`              | `yellow_gen_spawn_top.png`                    | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGlazedTerracotta`         | `yellow_glazed_terracotta.png`                | Yellow Ceramic |\n| `bloxdTextureIdYellowLuckyBlock`               | `yellow_lucky_block.png`                      | Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockRare`           | `yellow_lucky_block_rare.png`                 | Rare Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockSuper`          | `yellow_lucky_block_super.png`                | Super Lucky Block |\n| `bloxdTextureIdYellowPlanks`                   | `yellow_planks.png`                           | Yellow Planks |\n| `bloxdTextureIdYellowPortal`                   | `yellow_portal0.png` (0-3)                    | Yellow Portal |\n| `bloxdTextureIdYellowSpawnBlockSide`           | `yellow_spawn_block_side.png`                 | Spawn Block (Yellow) |\n| `bloxdTextureIdYellowSpawnBlockTop`            | `yellow_spawn_block_top.png`                  | Spawn Block (Yellow) |\n",
          rm = "bloxdTextureId",
          gm = /^\|\s*`(bloxdTextureId\w+)`\s*\|\s*`([^`]+)`(?:\s*\(([^)]+)\)|\s+to\s+`([^`]+)`)?\s*\|\s*(.*?)\s*\|$/;
        let ym = null;

        function Em() {
          return ym ??= function(mm) {
            var Hm, Um;
            const dm = mm.replace(/\r\n/g, "\n").split("\n"),
              xm = dm.findIndex((mm => mm.startsWith("|")));
            if (-1 === xm) throw new Error("BLOCK_TEXTURES.md has no table");
            const Am = dm.slice(0, xm),
              Dm = null === (Hm = /^# (.+)$/.exec(null !== (Um = Am[0]) && void 0 !== Um ? Um : "")) || void 0 === Hm ? void 0 : Hm[1];
            if (!Dm) throw new Error("BLOCK_TEXTURES.md has no title");
            const Bm = dm.slice(xm + 2).filter((mm => mm.startsWith("|"))).map((mm => {
              var Hm;
              const Um = gm.exec(mm);
              if (!Um) throw new Error(`Unexpected BLOCK_TEXTURES.md row: ${mm}`);
              return {
                name: Um[1],
                file: Um[2],
                frames: null !== (Hm = Um[3]) && void 0 !== Hm ? Hm : Um[4] ? `to ${Um[4]}` : null,
                blocks: Um[5]
              }
            }));
            return {
              title: Dm,
              intro: Am.slice(1).join("\n").trim(),
              textures: Bm
            }
          }(Sm), ym
        }

        function Vm() {
          return Em().textures
        }

        function Wm(mm) {
          return `texture-${mm.slice(rm.length)}`
        }
        const Om = /^(?:fn|struct|const)\s+([A-Za-z_]\w*)/;

        function fm(mm) {
          return /^fn\b/.test(mm) ? "fn" : /^struct\b/.test(mm) ? "struct" : "const"
        }
        const Gm = /^fn (bloxd\w+)\(/;

        function wm(mm) {
          return mm.replace(/^\/\/ ?/, "")
        }

        function Ym(mm) {
          const Hm = mm.replace(/\r\n/g, "\n").split("\n"),
            Um = {
              intro: [],
              declarations: [],
              endNotes: []
            };
          let dm = [],
            xm = null,
            Am = null,
            Dm = -2,
            Bm = 0;
          const Pm = (mm, Hm, Bm, Pm, Lm) => {
            const Fm = Um.declarations.at(-1);
            var hm;
            "fn" !== mm || null !== xm || 0 !== dm.length || "fn" !== (null === Fm || void 0 === Fm ? void 0 : Fm.kind) || !Fm.names.includes(Hm) && Dm !== Pm - 1 || Fm.condition !== Am ? (Um.declarations.push({
              kind: mm,
              names: [Hm],
              doc: null !== (hm = xm) && void 0 !== hm ? hm : [],
              notes: dm,
              code: Bm,
              condition: Am
            }), dm = []) : (Fm.code.push(...Dm === Pm - 1 ? [] : [""], ...Bm), Fm.names.includes(Hm) || Fm.names.push(Hm));
            xm = null, Dm = Lm
          };
          for (; Bm < Hm.length;) {
            const mm = Hm[Bm];
            if (mm.startsWith("//")) {
              var Lm;
              const mm = Bm,
                Am = [];
              for (; Bm < Hm.length && Hm[Bm].startsWith("//");) Am.push(wm(Hm[Bm])), Bm++;
              if (Am.every((mm => Gm.test(mm)))) {
                Am.forEach(((Hm, Um) => {
                  Pm("hook", Gm.exec(Hm)[1], [Hm], mm + Um, mm + Um)
                }));
                continue
              }
              const Dm = null !== (Lm = Hm[Bm]) && void 0 !== Lm ? Lm : "";
              "" === Dm.trim() || Dm.startsWith("#") ? 0 === Um.declarations.length && 0 === dm.length && "" === Dm.trim() ? Um.intro.push(Am) : dm.push(Am) : xm = Am;
              continue
            }
            if ("" === mm.trim()) {
              Bm++;
              continue
            }
            if (/^#(ifdef|ifndef)\b/.test(mm)) {
              Am = mm.trim(), Bm++;
              continue
            }
            if ("#endif" === mm.trim()) {
              Am = null, Bm++;
              continue
            }
            const Dm = /^#define\s+(\w+)\s*(?:\/\/\s*(.*))?$/.exec(mm);
            if (Dm) {
              var Fm;
              xm = Dm[2] ? [Dm[2]] : null !== (Fm = xm) && void 0 !== Fm ? Fm : [], Pm("define", Dm[1], [`#define ${Dm[1]}`], Bm, Bm), Bm++;
              continue
            }
            const hm = Om.exec(mm);
            if (!hm) throw new Error(`Unexpected line ${Bm+1} of a kit .wgsl file: ${mm}`);
            const bm = Bm,
              am = [mm],
              km = !mm.endsWith("{");
            if (!km)
              do {
                if (Bm++, Bm >= Hm.length) throw new Error(`${hm[1]}, from line ${bm+1}, never closes`);
                am.push(Hm[Bm])
              } while ("}" !== Hm[Bm]);
            const Rm = km ? [mm.replace(/\s*\{ \.\.\. \}$/, "")] : am;
            Pm(fm(mm), hm[1], Rm, bm, Bm), Bm++
          }
          return Um.endNotes = dm, Um
        }

        function im(mm) {
          const Hm = [...arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? mm.doc.map((mm => `// ${mm}`)) : [], ...mm.code];
          return (mm.condition ? [mm.condition, ...Hm, "#endif"] : Hm).join("\n")
        }

        function mH(mm) {
          var Hm, Um, dm;
          const [xm, ...Am] = mm.split(/^(?=## )/m);
          return {
            title: null !== (Hm = null === (Um = /^# (.+)$/m.exec(xm)) || void 0 === Um || null === (dm = Um[1]) || void 0 === dm ? void 0 : dm.trim()) && void 0 !== Hm ? Hm : "",
            intro: xm.replace(/^# .+\n/m, "").trim(),
            groups: Am.map((mm => {
              var Hm;
              const Um = mm.indexOf("\n"),
                dm = mm.slice(3, -1 === Um ? void 0 : Um).trim();
              let xm = -1 === Um ? "" : mm.slice(Um + 1);
              const Am = /^\s*<!-- (?:from (\S+)|(end)) -->\n?/.exec(xm);
              return Am && (xm = xm.slice(Am[0].length)), {
                heading: dm,
                from: Am ? null !== (Hm = Am[1]) && void 0 !== Hm ? Hm : "end" : null,
                prose: xm.trim()
              }
            }))
          }
        }

        function HH(mm) {
          var Hm;
          const {
            guide: Um,
            declarations: dm,
            functionNames: xm
          } = mm, Am = mm => mm.map((mm => Xm(mm, xm))), Dm = new Map;
          let Bm = -1;
          for (const bm of Um.groups) {
            if (null === bm.from || "end" === bm.from) continue;
            const mm = dm.findIndex((mm => mm.names.includes(bm.from)));
            if (-1 === mm) throw new Error(`"${Um.title}" starts its group "${bm.heading}" at ${bm.from}, which it doesn't show`);
            if (mm <= Bm) throw new Error(`"${Um.title}"'s group "${bm.heading}" starts before the group above it`);
            Dm.set(bm.heading, mm), Bm = mm
          }
          if (dm.length > 0 && (0 === Dm.size || 0 !== Math.min(...Dm.values()))) throw new Error(`"${Um.title}" has no group for ${dm[0].names[0]}`);
          const Pm = [...Dm.values()].sort(((mm, Hm) => mm - Hm)),
            Lm = [];
          for (const bm of Um.groups) {
            const Hm = [`## ${bm.heading}`];
            var Fm;
            if ("end" === bm.from) Hm.push(...Am(null !== (Fm = mm.endNotes) && void 0 !== Fm ? Fm : []));
            const Um = Dm.get(bm.heading),
              xm = [];
            if (void 0 !== Um) {
              const Dm = Pm.find((mm => mm > Um));
              dm.slice(Um, Dm).forEach(((Um, dm) => {
                var Dm, Bm;
                0 === dm && Hm.push(...Am(Um.notes), ...Am(null !== (Dm = null === (Bm = mm.groupNotes) || void 0 === Bm ? void 0 : Bm.call(mm, Um)) && void 0 !== Dm ? Dm : []));
                xm.push(UH(Um, 0 === dm ? [] : Um.notes, mm))
              }))
            }
            Hm.push(bm.prose, ...xm), Lm.push(Hm.filter(Boolean).join("\n\n"))
          }
          const hm = [Um.intro, ...Am(null !== (Hm = mm.intro) && void 0 !== Hm ? Hm : [])];
          return [`# ${Um.title}`, hm.filter(Boolean).join("\n\n"), ...Lm].join("\n\n") + "\n"
        }

        function UH(mm, Hm, Um) {
          var dm, xm;
          const Am = null !== (dm = null === (xm = Um.source) || void 0 === xm ? void 0 : xm.call(Um, mm)) && void 0 !== dm ? dm : im(mm),
            Dm = [mm.doc, ...Hm].filter((mm => mm.length > 0)).map((mm => Xm(mm, Um.functionNames)));
          return [`### ${mm.names.join(", ")}`, `\`\`\`wgsl\n${Am}\n\`\`\``, ...Dm].join("\n\n")
        }
        const dH = new WeakMap;

        function xH(mm) {
          let Hm = dH.get(mm);
          if (!Hm) {
            Hm = {
              intro: [],
              cards: []
            };
            for (const Um of mm.blocks) "heading" === Um.kind && 3 === Um.level ? Hm.cards.push({
              heading: Um,
              blocks: []
            }) : Hm.cards.length > 0 ? Hm.cards[Hm.cards.length - 1].blocks.push(Um) : Hm.intro.push(Um);
            dH.set(mm, Hm)
          }
          return Hm
        }

        function AH(mm, Hm, Um) {
          return mm.toLowerCase().includes(Um) || Hm.some((mm => (0, nm.p)(mm).toLowerCase().includes(Um)))
        }

        function DH(mm, Hm) {
          const {
            cards: Um
          } = xH(mm);
          return !Hm || mm.heading.text.toLowerCase().includes(Hm) ? Um : Um.filter((mm => AH(mm.heading.text, mm.blocks, Hm)))
        }
        const BH = "shaders",
          PH = "shaders";
        let LH = null;

        function FH() {
          return LH ??= {
            api: Ym(um),
            wgsl: Ym(Tm),
            defaultPack: Ym(em)
          }, LH
        }

        function hH() {
          const {
            api: mm,
            wgsl: Hm
          } = FH();
          return new Set([...mm.declarations, ...Hm.declarations].filter((mm => "fn" === mm.kind || "hook" === mm.kind)).flatMap((mm => mm.names)))
        }
        const bH = {
            define: 0,
            const: 1,
            struct: 2
          },
          aH = [{
            id: BH,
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
                api: Hm,
                defaultPack: Um
              } = FH(), [dm, ...xm] = Hm.declarations.filter((mm => "hook" === mm.kind)), Am = new Map(Um.declarations.map((mm => [mm.names[0], mm])));
              return HH({
                guide: mH(mm),
                intro: dm.notes,
                declarations: [{
                  ...dm,
                  notes: []
                }, ...xm],
                functionNames: hH(),
                source: mm => {
                  const Hm = Am.get(mm.names[0]);
                  return Hm ? im(Hm, !0) : im(mm)
                },
                groupNotes: mm => {
                  const Hm = Am.get(mm.names[0]);
                  return Hm && Hm.notes.length > 0 ? [Hm.notes[Hm.notes.length - 1]] : []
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
                api: Hm
              } = FH();
              return HH({
                guide: mH(mm),
                declarations: Hm.declarations.filter((mm => "fn" === mm.kind)),
                intro: Hm.intro,
                functionNames: hH()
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
                api: Hm
              } = FH(), Um = Hm.declarations.filter((mm => void 0 !== bH[mm.kind])).sort(((mm, Hm) => bH[mm.kind] - bH[Hm.kind]));
              return HH({
                guide: mH(mm),
                declarations: Um,
                functionNames: hH()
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
                wgsl: Hm
              } = FH();
              return HH({
                guide: mH(mm),
                declarations: Hm.declarations,
                intro: Hm.intro,
                endNotes: Hm.endNotes,
                functionNames: hH()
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
                intro: Hm,
                textures: Um
              } = Em(), dm = new Map;
              for (const Am of Um) {
                var xm;
                const mm = Am.name.charAt(rm.length).toUpperCase();
                dm.set(mm, [...null !== (xm = dm.get(mm)) && void 0 !== xm ? xm : [], Am])
              }
              return [`# ${mm}`, Hm, ...[...dm].map((mm => {
                let [Hm, Um] = mm;
                return [`## ${Hm}`, "| Name | File | Blocks |\n|---|---|---|\n" + Um.map((mm => {
                  const Hm = mm.frames ? ` (${mm.frames})` : "";
                  return `| \`${mm.name}\` | \`${mm.file}\`${Hm} | ${mm.blocks} |`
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
          kH = Object.fromEntries(aH.flatMap((mm => mm.file ? [
            [mm.file, mm.id]
          ] : []))),
          RH = {
            "bloxd-api.wgsl": "shaderApi",
            "wgsl-api.wgsl": "shaderWgsl"
          };

        function lH(mm) {
          return "methods" === mm || "callbacks" === mm || "settings" === mm
        }
        const IH = {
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
              setterSnippet: (mm, Hm) => `api.setClientOption(playerId, "${mm}", ${Hm})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (mm, Hm) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${mm}", ${Hm})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (mm, Hm) => `api.setMobSetting(mobId, "${mm}", ${Hm})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (mm, Hm) => `api.setVehicleSetting(vehicleId, "${mm}", ${Hm})`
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
          NH = {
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

        function sH(mm) {
          return mm.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function pH(mm) {
          let Hm = !1;
          return mm.split("\n").map((mm => (mm.startsWith("```") && (Hm = !Hm), !Hm && /^#{3,} /.test(mm) ? mm.slice(1) : mm))).join("\n")
        }

        function MH(mm, Hm, Um) {
          const dm = Um.trimStart(),
            xm = dm.search(/\n\s*\n/);
          if (-1 === xm) throw new Error(`The "${mm}" How-To has a ${Hm} badge, so it opens with a paragraph saying what that means`);
          return [{
            label: Hm,
            note: dm.slice(0, xm).replace(/\s*\n\s*/g, " ")
          }, dm.slice(xm).trimStart()]
        }

        function KH(mm) {
          return "readme" === mm ? "getting-started" : sH(mm)
        }
        const QH = "## Glossary of Referenced Types";
        const qH = [{
            id: "welcome",
            slug: "",
            section: "codeApi",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...om.c.flatMap((mm => {
            const Hm = {
              id: mm.id,
              slug: KH(mm.id),
              section: "codeApi",
              title: mm.title,
              markdown: mm.content,
              ...IH[mm.id]
            };
            if ("readme" === mm.id) return function(mm) {
              const Hm = mm.markdown.indexOf(QH),
                Um = mm.markdown.indexOf("\n```", Hm),
                dm = mm.markdown.indexOf("\n```", Um + 1);
              if (-1 === Hm || -1 === Um || -1 === dm) throw new Error(`Getting started has no "${QH}" section with a code block`);
              const xm = mm.markdown.slice(Hm + 31, Um).trim(),
                Am = [...Jm(mm.markdown.slice(mm.markdown.indexOf("\n", Um + 1) + 1, dm))].map((mm => {
                  let [Hm, Um] = mm;
                  return `## ${Hm}\n\n\`\`\`ts\n${Um}\n\`\`\`\n`
                })),
                Dm = mm.markdown.slice(mm.markdown.indexOf("\n", dm + 1) + 1);
              return [{
                ...mm,
                markdown: `${mm.markdown.slice(0,Hm)}${Dm}`
              }, {
                id: "types",
                slug: "types",
                section: "codeApi",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${xm}\n\n${Am.join("\n")}`
              }]
            }(Hm);
            if ("howTo" === mm.id) {
              const {
                parent: mm,
                guides: Um
              } = function(mm) {
                const [Hm, ...Um] = mm.markdown.split(/^(?=## )/m), dm = [Hm], xm = [];
                for (const Dm of Um) {
                  var Am;
                  const Hm = Dm.indexOf("\n"),
                    Um = Dm.slice(3, Hm).trim(),
                    Bm = Dm.slice(Hm + 1);
                  if (!Bm.includes("```")) {
                    dm.push(Dm);
                    continue
                  }
                  const {
                    badge: Pm,
                    ...Lm
                  } = null !== (Am = NH[Um]) && void 0 !== Am ? Am : {
                    icon: "lightbulb",
                    summary: `How to use ${Um.toLowerCase()} in World Code.`
                  }, [Fm, hm] = Pm ? MH(Um, Pm, Bm) : [void 0, Bm];
                  xm.push({
                    section: mm.section,
                    id: `${mm.id}${Um.split(/[^A-Za-z0-9]+/).map((mm=>mm.charAt(0).toUpperCase()+mm.slice(1))).join("")}`,
                    slug: `${mm.slug}-${sH(Um)}`,
                    title: Um,
                    layout: "article",
                    sourceAnchor: (0, nm.w)(Um),
                    markdown: `# ${Um}\n\n${pH(hm)}`,
                    badge: Fm,
                    ...Lm
                  })
                }
                return {
                  parent: {
                    ...mm,
                    markdown: dm.join(""),
                    childPageIds: xm.map((mm => mm.id))
                  },
                  guides: xm
                }
              }(Hm);
              return [mm, ...Um]
            }
            return [Hm]
          })), ... function() {
            const mm = aH.map((mm => {
              var Hm, Um;
              let {
                id: dm,
                file: xm,
                path: Am,
                source: Dm,
                build: Bm,
                ...Pm
              } = mm;
              const Lm = function(mm) {
                  return mm.replace(/\r\n/g, "\n").replace(/\]\(([A-Z_]+\.md|[\w/-]+\.wgsl)(?:#([^)]+))?\)/g, ((mm, Hm, Um) => {
                    var dm;
                    const xm = null !== (dm = kH[Hm]) && void 0 !== dm ? dm : RH[Hm];
                    if (!xm) throw new Error(`A link to ${Hm}, which isn't a docs page`);
                    return `](#${xm}${Um?`-${Um}`:""})`
                  }))
                }(null !== Dm && void 0 !== Dm ? Dm : ""),
                Fm = function(mm) {
                  return mm.replace(/`BLOCK_TEXTURES\.md`/g, `[BLOCK_TEXTURES.md](#${kH["BLOCK_TEXTURES.md"]})`)
                }(Bm ? Bm(Lm) : Lm),
                hm = null === (Hm = /^# (.+)$/m.exec(Fm)) || void 0 === Hm || null === (Um = Hm[1]) || void 0 === Um ? void 0 : Um.trim();
              if (!hm) throw new Error(`The shader docs page ${dm} has no # title`);
              return {
                id: dm,
                slug: Am ? `${PH}/${Am}` : PH,
                title: hm,
                markdown: Fm,
                section: "shaders",
                ...Pm
              }
            }));
            return mm[0].cardPageIds = mm.slice(1).map((mm => mm.id)), mm
          }()],
          cH = [{
            title: "Get started",
            section: "codeApi",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            section: "codeApi",
            pageIds: ["howTo", ...qH.filter((mm => void 0 !== mm.sourceAnchor)).map((mm => mm.id))]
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
            pageIds: qH.filter((mm => "shaders" === mm.section)).map((mm => mm.id))
          }];

        function vH(mm) {
          return qH.find((Hm => Hm.id === mm))
        }
        const XH = new Map;

        function tH(mm) {
          let Hm = XH.get(mm.id);
          return Hm || (Hm = (0, nm.E)(mm.markdown, "changelog" === mm.layout ? 3 : 2), XH.set(mm.id, Hm)), Hm
        }

        function jH(mm, Hm) {
          return tH(mm).sections.some((mm => mm.heading.anchor === Hm || mm.blocks.some((mm => "heading" === mm.kind && mm.anchor === Hm))))
        }

        function ZH(mm) {
          const [Hm, ...Um] = mm.replace(/^#/, "").split("-"), dm = qH.find((mm => mm.id === Hm));
          if (!dm) return null;
          const xm = Um.length > 0 ? (0, nm.w)(Um.join("-")) : "";
          for (const Dm of null !== (Am = dm.childPageIds) && void 0 !== Am ? Am : []) {
            var Am;
            const mm = vH(Dm);
            if (mm.sourceAnchor === xm) return {
              page: mm,
              anchor: ""
            };
            if (jH(mm, xm)) return {
              page: mm,
              anchor: xm
            }
          }
          return {
            page: dm,
            anchor: xm
          }
        }
        const CH = {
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

        function nH(mm, Hm) {
          let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const dm = Hm.slug ? `${mm}/${Hm.slug}` : mm;
          return Um ? `${dm}#${Um}` : dm
        }
        var oH = Um(8532);
        const zH = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          JH = new Set(["GameApi", "Console", "_TypeOf"]),
          uH = 4;

        function TH(mm) {
          let Hm = mm.length;
          for (; Hm > 0 && "" === mm[Hm - 1].trim();) Hm--;
          return mm.slice(0, Hm)
        }

        function eH(mm) {
          var Hm;
          const Um = TH(mm);
          if (null === (Hm = Um.at(-1)) || void 0 === Hm || !Hm.trimEnd().endsWith("*/")) return {
            lines: Um,
            doc: ""
          };
          const dm = Um.findLastIndex((mm => mm.startsWith("/**")));
          return -1 === dm ? {
            lines: Um,
            doc: ""
          } : {
            lines: TH(Um.slice(0, dm)),
            doc: Um.slice(dm).join("\n")
          }
        }

        function SH(mm) {
          var Hm;
          const Um = mm.split("\n"),
            dm = Um.flatMap(((mm, Hm) => zH.test(mm) ? [Hm] : []));
          let xm = eH(Um.slice(0, null !== (Hm = dm[0]) && void 0 !== Hm ? Hm : Um.length)).doc;
          return dm.map(((mm, Hm) => {
            var Am;
            const Dm = eH(Um.slice(mm, null !== (Am = dm[Hm + 1]) && void 0 !== Am ? Am : Um.length)),
              Bm = {
                name: Um[mm].match(zH)[1],
                doc: xm,
                lines: Dm.lines
              };
            return xm = Dm.doc, Bm
          }))
        }

        function rH(mm) {
          var Hm;
          const Um = mm.match(/^readonly \[([\s\S]*)\]$/);
          return Um ? null !== (Hm = Um[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== Hm ? Hm : [] : null
        }

        function gH(mm) {
          if (!mm.startsWith("{") || !mm.endsWith("}")) return null;
          const Hm = {
              keys: [],
              values: []
            },
            Um = mm => {
              const Um = mm.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              Um && (Hm.keys.push(Um[1].startsWith('"') ? Um[1] : `"${Um[1]}"`), Hm.values.push(Um[2].trim()))
            };
          let dm = 0,
            xm = "";
          for (const Am of mm.slice(1, -1)) "{[(".includes(Am) ? dm++ : "}])".includes(Am) && dm--, ";" === Am && 0 === dm ? (Um(xm), xm = "") : xm += Am;
          return Um(xm), Hm
        }

        function yH(mm) {
          return mm.length > uH ? `\n\t| ${mm.join("\n\t| ")}` : mm.join(" | ")
        }

        function EH(mm, Hm) {
          const Um = function(mm, Hm) {
            return mm.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((mm, Um) => {
              var dm;
              const xm = null === (dm = Hm.get(Um)) || void 0 === dm ? void 0 : dm.object;
              return xm ? yH(xm.values) : mm
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((mm, Um) => {
              var dm, xm;
              const Am = null === (dm = Hm.get(Um)) || void 0 === dm || null === (xm = dm.object) || void 0 === xm ? void 0 : xm.values.map(rH);
              return null !== Am && void 0 !== Am && Am.every((mm => null !== mm)) ? yH([...new Set(Am.flat())]) : mm
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((mm, Um) => {
              var dm;
              const xm = null === (dm = Hm.get(Um)) || void 0 === dm ? void 0 : dm.members;
              return xm ? yH(xm) : mm
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((mm, Um) => {
              var dm;
              const xm = null === (dm = Hm.get(Um)) || void 0 === dm ? void 0 : dm.object;
              return xm ? yH(xm.keys) : mm
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((mm, Um) => {
              var dm, xm;
              return null !== (dm = null === (xm = Hm.get(Um)) || void 0 === xm ? void 0 : xm.text) && void 0 !== dm ? dm : mm
            }))
          }(mm.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), Hm);
          return [mm.doc, Um].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function VH(mm) {
          const Hm = SH(mm),
            Um = function(mm) {
              const Hm = new Map,
                Um = mm.find((mm => "_TypeOf" === mm.name));
              let dm = null;
              const xm = () => {
                if (dm) {
                  const mm = dm.lines.join("\n");
                  Hm.set(dm.name, {
                    text: mm,
                    members: rH(mm),
                    object: gH(mm)
                  })
                }
              };
              for (const Am of Um.lines.slice(1, -1)) {
                const mm = Am.match(/^\t([\w$]+): (.+)$/);
                mm ? (xm(), dm = {
                  name: mm[1],
                  lines: [mm[2]]
                }) : dm && dm.lines.push(Am.replace(/^\t/, ""))
              }
              return xm(), Hm
            }(Hm),
            dm = new Map;
          for (const xm of Hm) JH.has(xm.name) || dm.has(xm.name) || dm.set(xm.name, EH(xm, Um));
          return dm
        }
        let WH, OH, fH;

        function GH() {
          return OH ??= function(mm) {
            const Hm = SH(mm).find((mm => "GameApi" === mm.name)),
              Um = new Map,
              dm = Hm.lines;
            for (let Am = 0; Am < dm.length; Am++) {
              var xm;
              if (!dm[Am].trimStart().startsWith("/**")) continue;
              const mm = Am;
              for (; Am < dm.length && !dm[Am].includes("*/");) Am++;
              const Hm = null === (xm = dm[Am + 1]) || void 0 === xm ? void 0 : xm.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!Hm) continue;
              let Dm = null;
              const Bm = [];
              let Pm = "description",
                Lm = !1;
              for (const Um of dm.slice(mm, Am + 1).join("\n").split("\n").map((mm => mm.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const mm = Um.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                mm ? (Dm = mm[1].trim(), Pm = "deprecation") : Um.startsWith("@") ? (Pm = "otherTag", Lm = !0) : "" === Um.trim() ? Lm || (Pm = "description", Bm.push(Um)) : "deprecation" !== Pm || /^[A-Z]/.test(Um.trim()) ? "otherTag" !== Pm && (Pm = "description", Bm.push(Um)) : Dm = `${Dm} ${Um.trim()}`.trim()
              }
              Um.set(Hm[1], {
                deprecation: Dm,
                description: Bm.join("\n").trim()
              })
            }
            return Um
          }(oH.default), OH
        }

        function wH() {
          if (!fH) {
            fH = new Map;
            for (const mm of qH) {
              const Hm = (0, nm.A)(tH(mm)).flatMap((mm => mm.blocks));
              for (const mm of (0, nm.s)(Hm))
                if ("ts" === mm.lang || "typescript" === mm.lang)
                  for (const [Hm, Um] of Jm(mm.code)) fH.set(Hm, Um)
            }
            for (const [mm, Hm] of(WH ??= VH(oH.default), WH)) fH.has(mm) || fH.set(mm, Hm)
          }
          return fH
        }
        const YH = {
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
          iH = new Map;

        function mU() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "codeApi",
            Hm = iH.get(mm);
          if (!Hm) {
            Hm = new Map;
            const Um = (mm, Um) => {
              Hm.has(mm) || Hm.set(mm, Um)
            };
            for (const Hm of qH)
              if (Hm.section === mm)
                for (const mm of tH(Hm).sections)
                  if (lH(Hm.layout)) Um(mm.heading.text, {
                    pageId: Hm.id,
                    anchor: mm.heading.anchor
                  });
                  else if ("wgsl" === Hm.layout)
              for (const dm of xH(mm).cards)
                for (const mm of dm.heading.text.split(", ")) Um(mm, {
                  pageId: Hm.id,
                  anchor: dm.heading.anchor
                });
            iH.set(mm, Hm)
          }
          return Hm
        }

        function HU(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "codeApi";
          const Um = "shaders" === Hm ? /^!?([A-Za-z_]\w*)(?:<[^>]*>)?(?:\(.*\))?(?:\.\w+)*$/ : /^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/,
            dm = mm.trim().match(Um);
          return dm ? mU(Hm).get(dm[1]) : void 0
        }
        var UU = Um(1572),
          dU = Um(1943);
        const xU = (0, dm.createContext)("/docs"),
          AU = (0, dm.createContext)("codeApi"),
          DU = (0, dm.createContext)(null),
          BU = (0, dm.createContext)(!1),
          PU = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function LU(mm) {
          const Hm = mm.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return Hm ? Hm[1] : null
        }

        function FU(mm) {
          let {
            colour: Hm
          } = mm;
          return (0, km.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: Hm
            },
            "aria-hidden": "true"
          })
        }

        function hU(mm) {
          const Hm = [];
          let Um = 0;
          for (const dm of mm.matchAll(PU)) Hm.push(mm.slice(Um, dm.index), (0, km.jsx)(FU, {
            colour: dm[0]
          }), dm[0]), Um = dm.index + dm[0].length;
          return Hm.push(mm.slice(Um)), Hm
        }

        function bU(mm) {
          let {
            href: Hm,
            children: Um
          } = mm;
          const xm = (0, dm.useContext)(xU);
          if (Hm.startsWith("#")) {
            const mm = ZH(Hm);
            if (mm) return (0, km.jsx)(Dm.c, {
              to: nH(xm, mm.page, mm.anchor),
              children: (0, km.jsx)(BU.Provider, {
                value: !0,
                children: Um
              })
            })
          }
          return (0, km.jsx)("a", {
            href: Hm,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, km.jsx)(BU.Provider, {
              value: !0,
              children: Um
            })
          })
        }

        function aU(mm) {
          let {
            code: Hm
          } = mm;
          const Um = (0, dm.useContext)(xU),
            xm = (0, dm.useContext)(AU);
          if ((0, dm.useContext)(BU)) return (0, km.jsx)("code", {
            className: "DocsInlineCode",
            children: Hm
          });
          if ("codeApi" === xm && wH().has(Hm)) return (0, km.jsx)(IU, {
            type: Hm
          });
          const Am = HU(Hm, xm);
          if (Am) return (0, km.jsx)(Dm.c, {
            className: "DocsInlineCode DocsSymbolLink",
            to: nH(Um, vH(Am.pageId), Am.anchor),
            children: Hm
          });
          const Bm = LU(Hm);
          return (0, km.jsxs)("code", {
            className: "DocsInlineCode",
            children: [Bm && (0, km.jsx)(FU, {
              colour: Bm
            }), Hm]
          })
        }

        function kU(mm) {
          let {
            text: Hm
          } = mm;
          const Um = [];
          let xm = 0;
          for (const dm of Hm.matchAll(nm.l)) {
            dm.index > xm && Um.push(...hU(Hm.slice(xm, dm.index)));
            const [, mm, Am, Dm, Bm, Pm] = dm;
            mm ? Um.push((0, km.jsx)(aU, {
              code: (0, nm.u)(mm, Am)
            })) : Dm ? Um.push((0, km.jsx)("strong", {
              children: (0, km.jsx)(kU, {
                text: Dm
              })
            })) : Um.push((0, km.jsx)(bU, {
              href: Pm,
              children: (0, km.jsx)(kU, {
                text: Bm
              })
            })), xm = dm.index + dm[0].length
          }
          return xm < Hm.length && Um.push(...hU(Hm.slice(xm))), (0, km.jsx)(km.Fragment, {
            children: Um.map(((mm, Hm) => (0, km.jsx)(dm.Fragment, {
              children: mm
            }, Hm)))
          })
        }
        const RU = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          lU = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function IU(mm) {
          let {
            type: Hm
          } = mm;
          const Um = wH(),
            xm = [];
          for (const dm of Hm.trim().matchAll(RU)) {
            const [mm, Hm, Am, Dm, Bm] = dm;
            Hm ? xm.push((0, km.jsx)("span", {
              className: "DocsTypeString",
              children: mm
            })) : Am && Um.has(Am) ? xm.push((0, km.jsx)(MU, {
              name: Am,
              definition: Um.get(Am)
            })) : Am ? xm.push((0, km.jsx)("span", {
              className: lU.has(Am) ? "DocsTypeKeyword" : "DocsTypeName",
              children: mm
            })) : Dm ? xm.push((0, km.jsx)("span", {
              className: "DocsTypeNumber",
              children: mm
            })) : Bm ? xm.push(" ") : xm.push((0, km.jsx)("span", {
              className: "DocsTypePunctuation",
              children: mm
            }))
          }
          return (0, km.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: xm.map(((mm, Hm) => (0, km.jsx)(dm.Fragment, {
              children: mm
            }, Hm)))
          })
        }
        const NU = 480,
          sU = 6;
        let pU = 0;

        function MU(mm) {
          let {
            name: Hm,
            definition: Um
          } = mm;
          const xm = (0, dm.useContext)(xU),
            Am = YH[Hm],
            Bm = (0, dm.useRef)(null),
            Pm = (0, dm.useRef)(null),
            Fm = (0, dm.useRef)(null),
            [hm, bm] = (0, dm.useState)(!1),
            [am, Rm] = (0, dm.useState)(null),
            Im = (0, dm.useRef)(),
            Nm = (0, dm.useContext)(DU),
            [sm] = (0, dm.useState)((() => "DocsTypePopover-" + pU++)),
            pm = () => {
              clearTimeout(Im.current), bm(!0)
            },
            Mm = () => {
              clearTimeout(Im.current), Im.current = setTimeout((() => {
                bm(!1)
              }), 120)
            };
          return (0, dm.useEffect)((() => {
            if (!hm) return;
            const mm = mm => {
              if ("Escape" === mm.key) {
                var Hm, Um;
                if (null !== (Hm = Pm.current) && void 0 !== Hm && Hm.contains(document.activeElement)) null === (Um = Bm.current) || void 0 === Um || Um.focus();
                bm(!1)
              }
            };
            return document.addEventListener("keydown", mm), () => {
              document.removeEventListener("keydown", mm)
            }
          }), [hm]), (0, dm.useEffect)((() => () => {
            clearTimeout(Im.current)
          }), []), (0, dm.useLayoutEffect)((() => {
            if (!hm || !Bm.current || !Pm.current) return void Rm(null);
            const mm = Bm.current.getBoundingClientRect(),
              Hm = Pm.current.offsetHeight,
              Um = Math.min(NU, window.innerWidth - 32),
              dm = Math.min(Math.max(16, mm.left), window.innerWidth - Um - 16),
              xm = mm.bottom + sU + Hm < window.innerHeight;
            Rm({
              left: dm,
              top: xm ? mm.bottom + sU : Math.max(16, mm.top - sU - Hm)
            })
          }), [hm]), (0, km.jsxs)(km.Fragment, {
            children: [(0, km.jsx)("button", {
              type: "button",
              ref: Bm,
              className: "DocsTypeLink",
              "aria-expanded": hm,
              "aria-describedby": hm ? sm : void 0,
              onMouseEnter: pm,
              onMouseLeave: Mm,
              onFocus: pm,
              onBlur: Mm,
              onKeyDown: mm => {
                "Tab" === mm.key && !mm.shiftKey && Fm.current && (mm.preventDefault(), Fm.current.focus())
              },
              onClick: pm,
              children: Hm
            }), hm && (0, Lm.createPortal)((0, km.jsxs)("span", {
              ref: Pm,
              id: sm,
              className: "DocsTypePopover",
              role: "tooltip",
              style: am ? {
                left: am.left,
                top: am.top,
                maxWidth: NU
              } : {
                visibility: "hidden"
              },
              onMouseEnter: pm,
              onMouseLeave: Mm,
              onFocus: pm,
              onBlur: Mm,
              children: [(0, km.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, km.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: Hm
                }), Am && (0, km.jsxs)(Dm.c, {
                  ref: Fm,
                  className: "DocsTypePopoverLink",
                  to: nH(xm, vH(Am)),
                  onClick: () => {
                    bm(!1)
                  },
                  onKeyDown: mm => {
                    if ("Tab" === mm.key) {
                      var Hm;
                      if (mm.preventDefault(), mm.shiftKey || !Bm.current || ! function(mm, Hm) {
                          const Um = [...document.querySelectorAll(UU.e)],
                            dm = Um.slice(Um.indexOf(mm) + 1).find((mm => mm.getClientRects().length > 0 && !(null !== Hm && void 0 !== Hm && Hm.contains(mm))));
                          return null === dm || void 0 === dm || dm.focus(), void 0 !== dm
                        }(Bm.current, Pm.current)) null === (Hm = Bm.current) || void 0 === Hm || Hm.focus();
                      mm.shiftKey || bm(!1)
                    }
                  },
                  children: [vH(Am).title, (0, km.jsx)(lm, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, km.jsx)(Cm, {
                lang: "ts",
                code: Um,
                compact: !0
              })]
            }), null !== Nm && void 0 !== Nm ? Nm : (0, dU.e)())]
          })
        }

        function KU(mm) {
          let {
            label: Hm,
            isTitle: Um = !1
          } = mm;
          return (0, km.jsx)("span", {
            className: Am()("DocsBadge", {
              Title: Um
            }),
            children: Hm
          })
        }
        var QU = Um(911),
          qU = Um(8538),
          cU = Um(8545),
          vU = Um(8550);
        const XU = {
          progressBar: {
            Xx: 30,
            jx: .075,
            Zx: 5,
            Cx: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            nx: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            zx: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            Jx: !0,
            scale: 3,
            rotation: 15,
            ux: !1
          },
          gravityBar: {
            Xx: 30,
            Sx: .25,
            gx: 3,
            yx: .8,
            gravity: 1,
            Ex: 1.5,
            Vx: 8,
            Wx: 4,
            Cx: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            Gx: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            Yx: 5,
            ix: 1200,
            mA: .15,
            HA: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var tU = Um(483),
          jU = Um(2678);

        function ZU(mm) {
          return mm.startsWith("fa-")
        }
        const CU = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          nU = {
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

        function oU(mm) {
          return "string" === typeof mm ? "text" : "entityName" in mm || "translationKey" in mm ? "other" : (0, tU.Vb)(mm) ? "progressBar" : (0, tU.Rb)(mm) ? "keyBinding" : "icon" in mm ? "icon" : "str" in mm && "string" === typeof mm.str ? "text" : "other"
        }
        const zU = [{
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
          JU = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...zU],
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
                options: jU.h
              },
              isRequired: !0
            }, ...zU],
            other: []
          };

        function uU(mm) {
          return "string" === typeof mm ? {
            str: mm
          } : mm
        }

        function TU(mm, Hm) {
          let Um = uU(mm);
          for (const dm of Hm) Um = Um && "object" === typeof Um ? Um[dm] : void 0;
          return Um
        }

        function eU(mm, Hm, Um) {
          const dm = (mm, xm) => {
            var Am;
            const Dm = Hm[xm],
              Bm = {
                ...mm
              };
            if (xm === Hm.length - 1) return void 0 === Um ? delete Bm[Dm] : Bm[Dm] = Um, Bm;
            const Pm = dm(null !== (Am = mm[Dm]) && void 0 !== Am ? Am : {}, xm + 1);
            return 0 === Object.keys(Pm).length ? delete Bm[Dm] : Bm[Dm] = Pm, Bm
          };
          return function(mm) {
            const Hm = Object.keys(mm);
            return "string" === typeof mm.str && 1 === Hm.length ? mm.str : mm
          }(dm(uU(mm), 0))
        }

        function SU(mm, Hm) {
          const Um = oU(mm),
            dm = JU[Um].find((mm => mm.path.join(".") === Hm.join("."))),
            xm = null !== dm && void 0 !== dm && dm.isRequired && "other" !== Um ? TU(nU[Um], Hm) : void 0;
          return eU(mm, Hm, xm)
        }

        function rU(mm) {
          switch (oU(mm)) {
            case "text":
              return String(TU(mm, ["str"]));
            case "icon":
              return String(TU(mm, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(TU(mm,["progress"])))}%`;
            case "keyBinding":
              return String(TU(mm, ["action"]));
            case "other":
              return JSON.stringify(mm)
          }
        }
        const gU = /^[A-Za-z_$][\w$]*$/;

        function yU(mm) {
          if (Array.isArray(mm)) return `[${mm.map(yU).join(", ")}]`;
          if (mm && "object" === typeof mm) {
            const Hm = Object.entries(mm).map((mm => {
              let [Hm, Um] = mm;
              return `${gU.test(Hm)?Hm:JSON.stringify(Hm)}: ${yU(Um)}`
            }));
            return 0 === Hm.length ? "{}" : `{ ${Hm.join(", ")} }`
          }
          return JSON.stringify(mm)
        }

        function EU(mm) {
          const Hm = mm.map(yU),
            Um = `[${Hm.join(", ")}]`;
          return Um.length <= 60 ? Um : `[\n${Hm.map((mm=>`    ${mm},`)).join("\n")}\n]`
        }
        const VU = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function WU(mm) {
          let Hm = "";
          for (let xm = 0; xm < mm.length; xm++) {
            const Am = mm[xm];
            if ("\\" === Am) {
              var Um;
              const dm = null !== (Um = mm[xm + 1]) && void 0 !== Um ? Um : "";
              Hm += "'" === dm ? "'" : Am + dm, xm++
            } else if ('"' === Am) Hm += '\\"';
            else {
              var dm;
              Hm += null !== (dm = VU[Am]) && void 0 !== dm ? dm : Am
            }
          }
          return `"${Hm}"`
        }

        function OU(mm) {
          if ("string" === typeof mm) return !0;
          if (!mm || "object" !== typeof mm || Array.isArray(mm)) return !1;
          const Hm = mm;
          return "ProgressBar" === Hm.type ? "number" === typeof Hm.progress : "StyledKeyBinding" === Hm.type ? jU.h.includes(Hm.action) : "string" === typeof Hm.icon || "string" === typeof Hm.str || "string" === typeof Hm.entityName || "string" === typeof Hm.translationKey
        }

        function fU(mm) {
          let Hm;
          try {
            Hm = function(mm) {
              let Hm = "",
                Um = "",
                dm = 0;
              const xm = () => {
                Hm += Um.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), Um = ""
              };
              for (; dm < mm.length;) {
                const Am = mm.slice(dm).search(/["'`]|\/\//);
                if (-1 === Am) {
                  Um += mm.slice(dm);
                  break
                }
                Um += mm.slice(dm, dm + Am);
                const Dm = dm + Am,
                  Bm = mm[Dm];
                if ("/" === Bm) {
                  const Hm = mm.indexOf("\n", Dm);
                  dm = -1 === Hm ? mm.length : Hm;
                  continue
                }
                if (xm(), "`" === Bm) throw new Error("Use quotes rather than template strings.");
                let Pm = Dm + 1;
                for (; Pm < mm.length && mm[Pm] !== Bm;) Pm += "\\" === mm[Pm] ? 2 : 1;
                if (Pm >= mm.length) throw new Error("A string is missing its closing quote.");
                const Lm = mm.slice(Dm + 1, Pm);
                Hm += WU(Lm), dm = Pm + 1
              }
              return xm(), JSON.parse(Hm)
            }(mm.trim())
          } catch (dm) {
            return {
              parts: null,
              error: dm instanceof SyntaxError ? "This isn't a valid array yet." : dm.message
            }
          }
          if (!Array.isArray(Hm)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const Um = Hm.findIndex((mm => !OU(mm)));
          return -1 !== Um ? {
            parts: null,
            error: `Part ${Um+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: Hm,
            error: null
          }
        }
        const GU = 1 / QU.h.clientTicksPerSecond,
          wU = 700,
          YU = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          iU = {
            progressBar: XU.progressBar.nx,
            timedClick: XU.timedClick.icon,
            gravityBar: XU.gravityBar.icon,
            precisionBar: XU.precisionBar.icon,
            rhythmClick: XU.rhythmClick.icon
          };

        function md(mm) {
          let {
            type: Hm
          } = mm;
          const [Um, xm] = (0, dm.useState)("ready"), [Dm, Bm] = (0, dm.useState)(1), [Pm, Lm] = (0, dm.useState)(!0), Fm = (0, dm.useRef)(null), hm = (0, dm.useRef)(null), bm = (0, dm.useRef)(null), am = (0, dm.useRef)(new Set), Rm = (0, dm.useRef)(!1), Im = iU[Hm], Nm = (0, dm.useMemo)((() => ({
            getState: () => {
              var mm, Hm;
              return null !== (mm = null === (Hm = bm.current) || void 0 === Hm ? void 0 : Hm.getState()) && void 0 !== mm ? mm : YU
            },
            onFrame: mm => (am.current.add(mm), () => {
              am.current.delete(mm)
            })
          })), []);
          (0, dm.useEffect)((() => {
            const mm = Fm.current,
              Hm = hm.current;
            if (!mm || !Hm) return;
            const Um = new ResizeObserver((() => {
              Bm(mm.clientWidth / Math.max(1, Hm.offsetWidth))
            }));
            return Um.observe(mm), () => {
              Um.disconnect()
            }
          }), []), (0, dm.useEffect)((() => {
            var mm;
            if ("playing" !== Um) return;
            let dm = !1;
            const Am = new vU.g[Hm](XU[Hm], (mm => {
              dm = !0, Lm(!1), xm(mm ? "succeeded" : "failed")
            }), (() => {}));
            bm.current = Am;
            let Dm = 0,
              Bm = performance.now(),
              Pm = requestAnimationFrame((function mm(Hm) {
                for (Dm += Math.min(.25, (Hm - Bm) / 1e3), Bm = Hm; Dm >= GU && !dm;) Dm -= GU, Am.handleTick(GU);
                for (const Um of am.current) Um();
                dm || (Pm = requestAnimationFrame(mm))
              }));
            return null === (mm = Fm.current) || void 0 === mm || mm.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(Pm), Am.tearDown(), bm.current = null, Rm.current = !1
            }
          }), [Um, Hm]), (0, dm.useEffect)((() => {
            if (Pm) return;
            const mm = setTimeout((() => {
              Lm(!0)
            }), wU);
            return () => {
              clearTimeout(mm)
            }
          }), [Pm]);
          const sm = mm => {
            var Hm;
            "playing" === Um && Rm.current !== mm && (Rm.current = mm, null === (Hm = bm.current) || void 0 === Hm || Hm.handleMouseInput(mm))
          };
          return (0, km.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, km.jsxs)("div", {
              ref: Fm,
              className: Am()("DocsQteStage", {
                Playing: "playing" === Um
              }),
              "data-click-sound": "off",
              tabIndex: "playing" === Um ? 0 : -1,
              role: "playing" === Um ? "button" : void 0,
              "aria-label": "playing" === Um ? `${Hm} quick time event: click or press Space` : void 0,
              onPointerDown: mm => {
                0 === mm.button && sm(!0)
              },
              onPointerUp: () => {
                sm(!1)
              },
              onPointerLeave: () => {
                sm(!1)
              },
              onPointerCancel: () => {
                sm(!1)
              },
              onKeyDown: mm => {
                "playing" !== Um || " " !== mm.key && "Enter" !== mm.key || (mm.preventDefault(), sm(!0))
              },
              onKeyUp: mm => {
                "playing" !== Um || " " !== mm.key && "Enter" !== mm.key || sm(!1)
              },
              children: [(0, km.jsx)("div", {
                ref: hm,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${Dm})`
                },
                children: "playing" === Um && (0, km.jsx)(cU.b.Provider, {
                  value: Nm,
                  children: (0, km.jsx)(qU.d, {
                    qte: {
                      type: Hm,
                      parameters: XU[Hm]
                    }
                  })
                })
              }), "playing" !== Um && (0, km.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== Um && (0, km.jsxs)("div", {
                  className: Am()("DocsQteResult", "succeeded" === Um ? "Succeeded" : "Failed"),
                  children: [(0, km.jsx)(lm, {
                    name: "succeeded" === Um ? "check" : "cross",
                    isTinted: !0
                  }), (0, km.jsx)("span", {
                    children: "succeeded" === Um ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, km.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !Pm,
                  onClick: () => {
                    xm("playing")
                  },
                  children: [(0, km.jsx)(lm, {
                    name: "ready" === Um ? "play" : "replay"
                  }), (0, km.jsx)("span", {
                    children: "ready" === Um ? `Try ${Hm}` : "Play again"
                  })]
                })]
              })]
            }), Im && !ZU(Im) && (0, km.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, km.jsx)("code", {
                children: Im
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function Hd(mm) {
          let {
            level: Hm,
            text: Um,
            anchor: dm,
            className: xm
          } = mm;
          const Dm = `h${Math.min(Hm,6)}`;
          return (0, km.jsxs)(Dm, {
                id: dm,
                className: Am()("DocsHeading", xm),
                children: [(0, km.jsx)(kU, {
                      text: Um
                    }), (0, km.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${dm}`,
                        "aria-label": `Link to ${Um.replace(/`/g,"")}`,children:"#"})]})}function Ud(mm){let{items:Hm,ordered:Um}=mm;const dm=Um?"ol":"ul";return(0,km.jsx)(dm,{className:"DocsList",children:Hm.map(((mm,Hm)=>(0,km.jsxs)("li",{children:[(0,km.jsx)(kU,{text:mm.text}),mm.children.length>0&&(0,km.jsx)(Ud,{items:mm.children,ordered:Um})]},Hm)))})}function dd(mm){const Hm=mm[0],Um="paragraph"===(null===Hm||void 0===Hm?void 0:Hm.kind)?Hm.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(Um)?"warning":/^\*\*(tip|prefer)/.test(Um)?"tip":"note"}function xd(mm){let{block:Hm}=mm;switch(Hm.kind){case"heading":return(0,km.jsx)(Hd,{level:Hm.level,text:Hm.text,anchor:Hm.anchor});case"paragraph":return(0,km.jsx)("p",{children:(0,km.jsx)(kU,{text:Hm.text})});case"code":{const mm="ts"===Hm.lang?function(mm){const Hm=mm.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return Hm&&Object.hasOwn(XU,Hm[1])?Hm[1]:null}(Hm.code):null;return(0,km.jsxs)(km.Fragment,{children:[(0,km.jsx)(Cm,{code:Hm.code,lang:Hm.lang}),mm&&(0,km.jsx)(md,{type:mm})]})}case"table":return(0,km.jsx)("div",{className:"DocsTableScroll",children:(0,km.jsxs)("table",{className:"DocsTable",children:[(0,km.jsx)("thead",{children:(0,km.jsx)("tr",{children:Hm.header.map(((mm,Hm)=>(0,km.jsx)("th",{children:(0,km.jsx)(kU,{text:mm})},Hm)))})}),(0,km.jsx)("tbody",{children:Hm.rows.map(((mm,Hm)=>(0,km.jsx)("tr",{children:mm.map(((mm,Hm)=>(0,km.jsx)("td",{children:(0,km.jsx)(kU,{text:mm})},Hm)))},Hm)))})]})});case"list":return(0,km.jsx)(Ud,{items:Hm.items,ordered:Hm.ordered});case"quote":return(0,km.jsx)("aside",{className:Am()("DocsCallout",dd(Hm.blocks)),children:(0,km.jsx)(Ad,{blocks:Hm.blocks})});case"image":return(0,km.jsx)("img",{className:"DocsImage",src:Hm.src,alt:Hm.alt,loading:"lazy"});case"rule":return(0,km.jsx)("hr",{className:"DocsRule"})}}function Ad(mm){let{blocks:Hm}=mm;return(0,km.jsx)(km.Fragment,{children:Hm.map(((mm,Hm)=>(0,km.jsx)(xd,{block:mm},Hm)))})}var Dd=Um(8488),Bd=Um(8491);function Pd(mm){return"blocks"===mm||"items"===mm}const Ld=new Map;function Fd(mm){let Hm=Ld.get(mm);return Hm||(Hm=function(mm){const Hm={entries:[],legend:[],notes:[],examples:[]};let Um=!1;for(const Am of mm.split(/\r?\n/).slice(1)){if(Am.startsWith("#")){const mm=Am.replace(/^# ?/,""),dm=mm.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);dm?Hm.legend.push({code:dm[1],meaning:dm[2],usage:dm[3].trim()}):/^Examples:/.test(mm.trim())?Um=!0:Um&&mm.trim()?Hm.examples.push(mm.trim()):mm.trim()&&!/^\s/.test(mm)&&Hm.notes.push(mm.trim());continue}const mm=Am.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var dm,xm;mm&&Hm.entries.push({name:mm[1],variants:null!==(dm=null===(xm=mm[2])||void 0===xm?void 0:xm.split(","))&&void 0!==dm?dm:[]})}return Hm}("blocks"===mm?Dd:Bd),Ld.set(mm,Hm)),Hm}function hd(mm){let{className:Hm,value:Um,placeholder:dm,label:xm,onChange:Am,count:Dm,children:Bm}=mm;return(0,km.jsxs)("div",{className:Hm,children:[(0,km.jsx)(lm,{name:"magnifying-glass"}),(0,km.jsx)("input",{type:"search",value:Um,placeholder:dm,"aria-label":xm,onChange:mm=>{Am(mm.target.value)}}),Bm,Dm&&(0,km.jsxs)("span",{className:"DocsFilterCount",children:[Dm.visible," of ",Dm.total]})]})}var bd=Um(1844);function kd(mm){const Hm=mm.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return Hm?Hm[2]:null}function Rd(mm){return"paragraph"===mm.kind&&""===mm.text.trim()}function ld(mm){const Hm={name:mm.heading.text,description:[],params:[],returns:null};let Um="description";for(const xm of mm.blocks)if(!Rd(xm))if("heading"===xm.kind&&/^Parameters:?$/.test(xm.text))Um="params";else if("heading"===xm.kind&&/^Returns:?$/.test(xm.text))Um="returns",Hm.returns={type:"",description:[]};else if("params"!==Um||"table"!==xm.kind){if("returns"===Um&&"paragraph"===xm.kind&&""===Hm.returns.type){const mm=kd(xm.text);if(null!==mm){Hm.returns.type=mm.replaceAll("\\|","|");continue}}"returns"===Um?Hm.returns.description.push(xm):Hm.description.push(xm)}else for(const[mm,Um,Am]of xm.rows){var dm;Hm.params.push({name:mm,type:null!==(dm=kd(Um))&&void 0!==dm?dm:Um,description:null!==Am&&void 0!==Am?Am:""})}return Hm}const Id=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function Nd(mm){return mm.filter((mm=>!Rd(mm)))}const sd=/^[\w][\w .'&!:()-]*$/,pd=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function Md(mm){var Hm;if("code"===mm.kind&&"text"===mm.lang){const Hm=mm.code.split("\n").map((mm=>mm.trim())).filter(Boolean);return Hm.length>0&&Hm.every((mm=>sd.test(mm)))?Hm.map((mm=>({name:mm}))):null}return"paragraph"===mm.kind&&pd.test(mm.text.trim())?[...mm.text.matchAll(/`([ ^ `]+)` / g)].flatMap((mm => mm[1].split(/,\s*/).map((mm => ({
                              name: mm.trim()
                            }))))): "table" === mm.kind && null !== (Hm = mm.header[0]) && void 0 !== Hm && Hm.startsWith("Song") ? mm.rows.map((mm => {
                              let [Hm, Um] = mm;
                              return {
                                name: Hm.replace(/`/g, ""),
                                caption: Um
                              }
                            })) : null
                          }

                          function Kd(mm) {
                            const Hm = [];
                            for (const Um of mm) {
                              const mm = Md(Um),
                                dm = Hm.at(-1),
                                xm = "table" === Um.kind;
                              mm ? "names" === (null === dm || void 0 === dm ? void 0 : dm.kind) && dm.isSongs === xm ? dm.names.push(...mm) : Hm.push({
                                kind: "names",
                                names: mm,
                                isSongs: xm
                              }) : Hm.push({
                                kind: "block",
                                block: Um
                              })
                            }
                            return Hm
                          }
                          const Qd = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function qd(mm, Hm) {
                            return `${Qd[mm]}-${(0,nm.w)(Hm)}`
                          }
                          const cd = new WeakMap;

                          function vd(mm, Hm, Um) {
                            let dm = cd.get(Hm);
                            if (!dm) {
                              dm = new Map;
                              const Um = new Set;
                              for (const xm of (0, nm.A)(Hm)) {
                                const Hm = Kd(Nd(xm.blocks)).map((Hm => {
                                  if ("block" === Hm.kind) return Hm;
                                  return {
                                    kind: "names",
                                    names: Hm.names.map((Hm => {
                                      var dm, Am;
                                      const Dm = qd(mm, Hm.name);
                                      let Bm = Dm;
                                      for (let mm = 2; Um.has(Bm); mm++) Bm = `${Dm}-${mm}`;
                                      return Um.add(Bm), {
                                        ...Hm,
                                        anchor: Bm,
                                        heading: null !== (dm = null === (Am = xm.heading) || void 0 === Am ? void 0 : Am.text) && void 0 !== dm ? dm : ""
                                      }
                                    })),
                                    isSongs: Hm.isSongs
                                  }
                                }));
                                dm.set(xm.blocks, Hm)
                              }
                              cd.set(Hm, dm)
                            }
                            const xm = dm.get(Um);
                            if (!xm) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return xm
                          }
                          const Xd = "/textures/docs/skinPreviews",
                            td = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var jd = Um(4697),
                            Zd = Um(4714);

                          function Cd(mm) {
                            return Object.hasOwn(jd.c, mm) ? jd.c[mm] : null
                          }
                          const nd = {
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
                            blendMode: Zd.d.Standard
                          };

                          function od(mm, Hm, Um) {
                            return Hm + (Um - Hm) * mm()
                          }

                          function zd(mm, Hm, Um) {
                            return mm + (Hm - mm) * Um
                          }

                          function Jd(mm) {
                            return mm.length > 0 && "timeFraction" in mm[0]
                          }

                          function ud(mm, Hm) {
                            if (0 === mm.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!Jd(mm.colorGradients)) {
                              const Um = mm.colorGradients,
                                {
                                  color: dm
                                } = Um[Math.floor(Hm() * Um.length) % Um.length];
                              return [{
                                at: 0,
                                colour: [dm[0] / 255, dm[1] / 255, dm[2] / 255, 1]
                              }]
                            }
                            return [...mm.colorGradients].sort(((mm, Hm) => mm.timeFraction - Hm.timeFraction)).map((mm => {
                              var Um, dm, xm;
                              const Am = mm.minColor,
                                Dm = null !== (Um = mm.maxColor) && void 0 !== Um ? Um : Am,
                                Bm = Hm(),
                                Pm = [zd(Am[0], Dm[0], Bm) / 255, zd(Am[1], Dm[1], Bm) / 255, zd(Am[2], Dm[2], Bm) / 255, zd(null !== (dm = Am[3]) && void 0 !== dm ? dm : 1, null !== (xm = Dm[3]) && void 0 !== xm ? xm : 1, Bm)];
                              return {
                                at: mm.timeFraction,
                                colour: Pm
                              }
                            }))
                          }

                          function Td(mm, Hm, Um, dm) {
                            const xm = od(dm, mm.minEmitPower, mm.maxEmitPower),
                              Am = Hm => od(dm, Math.min(mm.dir1[Hm], mm.dir2[Hm]), Math.max(mm.dir1[Hm], mm.dir2[Hm])) * xm,
                              Dm = [...mm.velocityGradients].sort(((mm, Hm) => mm.timeFraction - Hm.timeFraction)).map((mm => ({
                                at: mm.timeFraction,
                                factor: od(dm, mm.factor, mm.factor2)
                              })));
                            return {
                              pos: [od(dm, Hm[0], Um[0]), od(dm, Hm[1], Um[1]), od(dm, Hm[2], Um[2])],
                              dir: [Am(0), Am(1), Am(2)],
                              age: 0,
                              life: od(dm, mm.minLifeTime, mm.maxLifeTime),
                              size: od(dm, mm.minSize, mm.maxSize),
                              colours: ud(mm, dm),
                              velocityFactors: Dm
                            }
                          }

                          function ed(mm, Hm, Um, dm) {
                            if (Hm < mm[0].at) return Um(Math.min(1, mm.length - 1));
                            for (let xm = 0; xm < mm.length - 1; xm++)
                              if (Hm <= mm[xm + 1].at) {
                                const Am = mm[xm + 1].at - mm[xm].at;
                                return dm(Um(xm), Um(xm + 1), Am > 0 ? (Hm - mm[xm].at) / Am : 1)
                              } return Um(mm.length - 1)
                          }

                          function Sd(mm) {
                            return ed(mm.colours, mm.age / mm.life, (Hm => mm.colours[Hm].colour), ((mm, Hm, Um) => [zd(mm[0], Hm[0], Um), zd(mm[1], Hm[1], Um), zd(mm[2], Hm[2], Um), zd(mm[3], Hm[3], Um)]))
                          }

                          function rd(mm, Hm, Um) {
                            if (mm.age += Um, mm.age >= mm.life) return !1;
                            const dm = function(mm) {
                              return 0 === mm.velocityFactors.length ? 1 : ed(mm.velocityFactors, mm.age / mm.life, (Hm => mm.velocityFactors[Hm].factor), zd)
                            }(mm) * Um;
                            for (let Am = 0; Am < 3; Am++) {
                              var xm;
                              mm.pos[Am] += mm.dir[Am] * dm, mm.dir[Am] += (null !== (xm = Hm[Am]) && void 0 !== xm ? xm : 0) * Um
                            }
                            return !0
                          }

                          function gd(mm) {
                            return String(Math.round(1e6 * mm) / 1e6)
                          }

                          function yd(mm) {
                            return `[${mm.map(gd).join(", ")}]`
                          }

                          function Ed(mm, Hm) {
                            const Um = `${Hm}    `;
                            return `[\n${(Jd(mm)?mm.map((mm=>{const Hm=[`${Um}    timeFraction: ${gd(mm.timeFraction)},`,`${Um}    minColor: ${yd(mm.minColor)},`];return mm.maxColor&&Hm.push(`${Um}    maxColor: ${yd(mm.maxColor)},`),`${Um}{\n${Hm.join("\n")}\n${Um}},`})):mm.map((mm=>`
                            $ {
                              Um
                            } {
                              color: $ {
                                yd(mm.color)
                              }
                            }, `))).join("\n")}\n${Hm}]`
                          }
                          const Vd = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            Wd = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const Od = .6;

                          function fd(mm, Hm) {
                            return `${Hm?"song":"sound"}:${mm}`
                          }
                          let Gd = {
                              track: null,
                              volume: Od
                            },
                            wd = null,
                            Yd = 0,
                            mx = 0;
                          const Hx = new Set;

                          function Ux(mm) {
                            Gd = {
                              ...Gd,
                              ...mm
                            }, Hx.forEach((mm => {
                              mm()
                            }))
                          }

                          function dx(mm) {
                            Gd.track && Ux({
                              track: {
                                ...Gd.track,
                                ...mm
                              }
                            })
                          }

                          function xx(mm) {
                            const [Hm, Um] = (0, dm.useState)((() => mm(Gd))), xm = (0, dm.useRef)(mm);
                            return xm.current = mm, (0, dm.useEffect)((() => {
                              const mm = () => {
                                Um((() => xm.current(Gd)))
                              };
                              return Hx.add(mm), mm(), () => {
                                Hx.delete(mm)
                              }
                            }), []), Hm
                          }

                          function Ax() {
                            Yd++;
                            const mm = wd;
                            wd = null, null === mm || void 0 === mm || mm.stop()
                          }

                          function Dx(mm, Hm) {
                            let dm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            Ax();
                            const xm = Yd,
                              {
                                track: Am
                              } = Gd,
                              Dm = Am && Am.name === mm && Am.isSong === Hm ? Am.duration : 0;
                            mx = dm, Ux({
                              track: {
                                name: mm,
                                isSong: Hm,
                                status: "loading",
                                duration: Dm
                              }
                            }), Promise.all([Um.e(265), Um.e(337)]).then((() => Um(43763))).then((Um => {
                              let {
                                playDocsSound: Am
                              } = Um;
                              xm === Yd && (wd = Am(mm, Hm, Gd.volume, dm, {
                                onPlay: mm => {
                                  xm === Yd && dx({
                                    status: "playing",
                                    duration: mm
                                  })
                                },
                                onEnd: mm => {
                                  var Hm, Um;
                                  xm === Yd && (wd = null, mm ? Ux({
                                    track: null
                                  }) : (mx = null !== (Hm = null === (Um = Gd.track) || void 0 === Um ? void 0 : Um.duration) && void 0 !== Hm ? Hm : 0, dx({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((Hm => {
                              console.error(`Could not play docs sound ${mm}`, Hm), xm === Yd && Ux({
                                track: null
                              })
                            }))
                          }

                          function Bx() {
                            const {
                              track: mm
                            } = Gd;
                            if (!mm) return;
                            if ("playing" === mm.status && wd) return mx = wd.zN(), wd.pause(), void dx({
                              status: "paused"
                            });
                            if ("loading" === mm.status) return Ax(), void dx({
                              status: "paused"
                            });
                            if (wd) return void wd.resume();
                            const Hm = mm.duration > 0 && mx >= mm.duration - .05;
                            Dx(mm.name, mm.isSong, Hm ? 0 : mx)
                          }

                          function Px() {
                            var mm;
                            return wd && "playing" === (null === (mm = Gd.track) || void 0 === mm ? void 0 : mm.status) ? wd.zN() : mx
                          }

                          function Lx(mm) {
                            var Hm;
                            null === (Hm = wd) || void 0 === Hm || Hm.setVolume(mm), Ux({
                              volume: mm
                            })
                          }

                          function Fx() {
                            Ax(), mx = 0, Ux({
                              track: null
                            })
                          }
                          var hx = Um(8595);
                          const bx = (0, dm.createContext)(null),
                            ax = 24,
                            kx = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function Rx(mm, Hm) {
                            const Um = "skins" === mm ? function(mm, Hm) {
                              const Um = td.find((Hm => mm.startsWith(Hm.heading)));
                              return Um ? function(mm, Hm) {
                                return `${mm}-${Hm}`
                              }(Um.prefix, Hm) : null
                            }(Hm.heading, Hm.name) : null;
                            return null === Um ? null : `${Xd}/${Um}.webp`
                          }

                          function lx(mm) {
                            let {
                              kind: Hm,
                              entry: Um,
                              assets: xm,
                              renderedUrl: Dm
                            } = mm;
                            const {
                              name: Bm
                            } = Um, [Pm, Lm] = (0, dm.useState)(!1);
                            if ("icons" === Hm && ZU(Bm)) return (0, km.jsx)(bd.d, {
                              className: "DocsTileIcon",
                              name: Bm
                            });
                            let Fm = null;
                            var hm;
                            if ("icons" === Hm) Fm = null !== (hm = null === xm || void 0 === xm ? void 0 : xm.getIngameIconUrl(Bm)) && void 0 !== hm ? hm : null;
                            else if ("particles" === Hm) {
                              var bm, am, Rm;
                              Fm = null !== (bm = null === xm || void 0 === xm ? void 0 : xm.getParticleTextureUrl(null !== (am = null === (Rm = Cd(Bm)) || void 0 === Rm ? void 0 : Rm.texture) && void 0 !== am ? am : Bm)) && void 0 !== bm ? bm : null
                            } else "skins" === Hm && (Fm = null !== Dm && void 0 !== Dm ? Dm : kx.test(Bm) ? `/textures/charSkins/previews/${Bm}_preview.png` : null);
                            return !Fm || Pm ? (0, km.jsx)(lm, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === Hm ? "person" : "image"
                            }) : (0, km.jsx)("img", {
                              className: Am()("DocsTileImage", {
                                Pixelated: "skins" !== Hm
                              }),
                              src: Fm,
                              srcSet: Fm === Dm ? `${Fm} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${Fm}`), Lm(!0)
                              }
                            })
                          }

                          function Ix(mm) {
                            let {
                              entry: Hm,
                              isSong: Um
                            } = mm;
                            const dm = xx((mm => {
                                let {
                                  track: dm
                                } = mm;
                                return (null === dm || void 0 === dm ? void 0 : dm.name) === Hm.name && dm.isSong === Um ? dm.status : null
                              })),
                              xm = null !== dm && "paused" !== dm;
                            return (0, km.jsxs)("button", {
                              type: "button",
                              id: Hm.anchor,
                              className: Am()("DocsSoundTile", {
                                Playing: xm
                              }),
                              "data-docs-track": fd(Hm.name, Um),
                              "aria-label": xm ? `Pause ${Hm.name}` : `Play ${Hm.name}`,
                              onClick: () => {
                                null !== dm ? Bx() : Dx(Hm.name, Um)
                              },
                              children: [(0, km.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, km.jsx)(lm, {
                                  name: xm ? "pause" : "play"
                                })
                              }), (0, km.jsx)("code", {
                                className: "DocsSoundName",
                                children: Hm.name
                              }), Hm.caption && (0, km.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: Hm.caption
                              })]
                            })
                          }

                          function Nx(mm) {
                            let {
                              kind: Hm,
                              names: Um,
                              isSongs: xm
                            } = mm;
                            const Dm = (0, hx.d)(),
                              [Bm, Pm] = Nm(),
                              Lm = !1 === (null === Bm || void 0 === Bm ? void 0 : Bm.failed) ? Bm.text : null,
                              Fm = (0, dm.useContext)(bx),
                              [hm, bm] = (0, dm.useState)(""),
                              am = hm.trim().toLowerCase(),
                              Rm = am ? Um.filter((mm => mm.name.toLowerCase().includes(am))) : Um;
                            return (0, km.jsxs)("div", {
                              className: "DocsGallery",
                              children: [Um.length > ax && (0, km.jsx)(hd, {
                                className: "DocsGalleryFilter",
                                value: hm,
                                placeholder: `Filter ${Um.length} names\u2026`,
                                label: "Filter names",
                                onChange: bm,
                                count: am ? {
                                  visible: Rm.length,
                                  total: Um.length
                                } : null
                              }), (0, km.jsx)("div", {
                                className: Am()("DocsGalleryGrid", `Kind-${Hm}`, {
                                  Songs: xm
                                }),
                                children: Rm.map((mm => {
                                  if ("sounds" === Hm) return (0, km.jsx)(Ix, {
                                    entry: mm,
                                    isSong: xm
                                  }, mm.anchor);
                                  if (Fm && "particles" === Hm && Cd(mm.name)) return (0, km.jsxs)("button", {
                                    type: "button",
                                    id: mm.anchor,
                                    className: Am()("DocsTile Previewable", {
                                      Copied: Lm === mm.name
                                    }),
                                    title: `Play "${mm.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      Fm(mm.name), Pm(mm.name)
                                    },
                                    children: [(0, km.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, km.jsx)(lx, {
                                        kind: Hm,
                                        entry: mm,
                                        assets: Dm,
                                        renderedUrl: null
                                      }), (0, km.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, km.jsx)(lm, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, km.jsx)("span", {
                                      className: "DocsTileName",
                                      children: Lm === mm.name ? "Copied!" : mm.name
                                    })]
                                  }, mm.anchor);
                                  const Um = Rx(Hm, mm);
                                  return (0, km.jsxs)("button", {
                                    type: "button",
                                    id: mm.anchor,
                                    className: Am()("DocsTile", {
                                      Copied: Lm === mm.name
                                    }),
                                    title: `Copy "${mm.name}"`,
                                    onClick: () => {
                                      Pm(mm.name)
                                    },
                                    children: [(0, km.jsx)("span", {
                                      className: Am()("DocsTilePreview", {
                                        Rendered: null !== Um
                                      }),
                                      children: (0, km.jsx)(lx, {
                                        kind: Hm,
                                        entry: mm,
                                        assets: Dm,
                                        renderedUrl: Um
                                      })
                                    }), (0, km.jsx)("span", {
                                      className: "DocsTileName",
                                      children: Lm === mm.name ? "Copied!" : mm.name
                                    })]
                                  }, mm.anchor)
                                }))
                              })]
                            })
                          }

                          function sx(mm) {
                            let {
                              kind: Hm,
                              content: Um,
                              blocks: dm
                            } = mm;
                            return (0, km.jsx)(km.Fragment, {
                              children: vd(Hm, Um, dm).map(((mm, Um) => "block" === mm.kind ? (0, km.jsx)(xd, {
                                block: mm.block
                              }, Um) : (0, km.jsx)(Nx, {
                                kind: Hm,
                                names: mm.names,
                                isSongs: mm.isSongs
                              }, Um)))
                            })
                          }
                          const px = [{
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

                          function Mx(mm) {
                            let {
                              cards: Hm = px,
                              label: Um = "Start here"
                            } = mm;
                            const xm = (0, dm.useContext)(xU);
                            return (0, km.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": Um,
                              children: Hm.map((mm => {
                                let {
                                  pageId: Hm,
                                  countNoun: Um
                                } = mm;
                                const dm = vH(Hm);
                                return (0, km.jsxs)(Dm.c, {
                                  to: nH(xm, dm),
                                  className: "DocsLandingCard",
                                  children: [(0, km.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, km.jsx)(lm, {
                                      name: dm.icon
                                    })
                                  }), (0, km.jsxs)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: [dm.title, dm.badge && (0, km.jsx)(KU, {
                                      label: dm.badge.label
                                    })]
                                  }), (0, km.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: dm.summary
                                  }), Um && (0, km.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [tH(dm).sections.length, " ", Um]
                                  })]
                                }, Hm)
                              }))
                            })
                          }

                          function Kx(mm, Hm, Um) {
                            const xm = (0, Bm.q)(),
                              [Am, Dm] = (0, dm.useState)(""),
                              [Pm, Lm] = (0, dm.useState)(null),
                              Fm = (0, dm.useRef)(null);
                            return (0, dm.useEffect)((() => {
                              const dm = (0, nm.v)(xm.hash),
                                Am = mm.find((mm => Hm(mm) === dm));
                              if (void 0 !== Am) Fm.current = Am, Dm(Am), null === Um || void 0 === Um || Um(), Lm(Am);
                              else if (null !== Fm.current) {
                                const mm = Fm.current;
                                Fm.current = null, Dm((Hm => Hm === mm ? "" : Hm)), Lm(null)
                              }
                            }), [mm, Hm, Um, xm.hash, xm.key]), (0, dm.useEffect)((() => {
                              var mm;
                              null !== Pm && (null === (mm = document.getElementById(Hm(Pm))) || void 0 === mm || mm.scrollIntoView({
                                block: "center"
                              }))
                            }), [Hm, Pm]), {
                              filter: Am,
                              setFilter: Dm,
                              targetName: Pm
                            }
                          }
                          const Qx = 240;

                          function qx(mm) {
                            let {
                              faces: Hm
                            } = mm;
                            return (0, km.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, km.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${Hm.top}")`
                                }
                              }), (0, km.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${Hm.left}")`
                                }
                              }), (0, km.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${Hm.right}")`
                                }
                              })]
                            })
                          }

                          function cx(mm) {
                            let {
                              src: Hm
                            } = mm;
                            const [Um, xm] = (0, dm.useState)(!1);
                            return Um ? null : (0, km.jsx)("img", {
                              src: Hm,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${Hm}`), xm(!0)
                              }
                            })
                          }

                          function vx(mm) {
                            let {
                              kind: Hm
                            } = mm;
                            const Um = Fd(Hm),
                              xm = (0, hx.d)(),
                              [Dm, Bm] = (0, dm.useState)(null),
                              [Pm, Lm] = (0, dm.useState)(Qx),
                              Fm = (0, dm.useMemo)((() => Um.entries.map((mm => mm.name))), [Um]),
                              hm = (0, dm.useCallback)((mm => qd(Hm, mm)), [Hm]),
                              bm = (0, dm.useCallback)((() => {
                                Bm(null)
                              }), []),
                              {
                                filter: am,
                                setFilter: Rm,
                                targetName: Im
                              } = Kx(Fm, hm, bm),
                              Nm = am.trim().toLowerCase(),
                              pm = Um.entries.filter((mm => (!Nm || mm.name.toLowerCase().includes(Nm)) && (!Dm || mm.variants.includes(Dm))));
                            return (0, km.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [Um.notes.length > 0 && (0, km.jsx)("div", {
                                className: "DocsProse",
                                children: Um.notes.map((mm => (0, km.jsx)("p", {
                                  children: mm
                                }, mm)))
                              }), Um.legend.length > 0 && (0, km.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, km.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, km.jsx)("thead", {
                                    children: (0, km.jsxs)("tr", {
                                      children: [(0, km.jsx)("th", {
                                        children: "Code"
                                      }), (0, km.jsx)("th", {
                                        children: "Variant"
                                      }), (0, km.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, km.jsx)("tbody", {
                                    children: Um.legend.map((mm => (0, km.jsxs)("tr", {
                                      children: [(0, km.jsx)("td", {
                                        children: (0, km.jsx)("button", {
                                          type: "button",
                                          className: Am()("DocsVariantChip", {
                                            Active: Dm === mm.code
                                          }),
                                          "aria-pressed": Dm === mm.code,
                                          title: `Show only ${Hm} with ${mm.meaning} variants`,
                                          onClick: () => {
                                            Bm(Dm === mm.code ? null : mm.code)
                                          },
                                          children: mm.code
                                        })
                                      }), (0, km.jsx)("td", {
                                        children: mm.meaning
                                      }), (0, km.jsx)("td", {
                                        children: (0, km.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: mm.usage
                                        })
                                      })]
                                    }, mm.code)))
                                  })]
                                })
                              }), Um.examples.length > 0 && (0, km.jsx)(Cm, {
                                lang: "text",
                                code: Um.examples.join("\n")
                              }), (0, km.jsx)(hd, {
                                className: "DocsFilterBar",
                                value: am,
                                placeholder: `Search ${Um.entries.length} ${Hm}\u2026`,
                                label: `Search ${Hm}`,
                                onChange: mm => {
                                  Rm(mm), Lm(Qx)
                                },
                                count: Nm || Dm ? {
                                  visible: pm.length,
                                  total: Um.entries.length
                                } : null,
                                children: Dm && (0, km.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    Bm(null)
                                  },
                                  children: [Dm, " ", (0, km.jsx)(lm, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, km.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: pm.slice(0, Pm).map((mm => {
                                  const Um = "blocks" === Hm ? null === xm || void 0 === xm ? void 0 : xm.getBlockFaces(mm.name) : null,
                                    dm = xm && !Um ? xm.getItemTextureUrl(mm.name) : null;
                                  return (0, km.jsxs)("div", {
                                    id: qd(Hm, mm.name),
                                    className: Am()("DocsCatalogueTile", {
                                      Linked: mm.name === Im
                                    }),
                                    children: [(0, km.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [Um && (0, km.jsx)(qx, {
                                        faces: Um
                                      }), dm && (0, km.jsx)(cx, {
                                        src: dm
                                      })]
                                    }), (0, km.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: mm.name
                                    }), mm.variants.length > 0 && (0, km.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: mm.variants.map((mm => (0, km.jsx)("span", {
                                        children: mm
                                      }, mm)))
                                    }), (0, km.jsx)(sm, {
                                      text: mm.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, mm.name)
                                }))
                              }), pm.length > Pm && (0, km.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  Lm(pm.length)
                                },
                                children: ["Show all ", pm.length]
                              }), 0 === pm.length && (0, km.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", Hm, " match."]
                              })]
                            })
                          }
                          var Xx = Um(2101),
                            tx = Um(799);
                          const jx = .95 * Xx.e;

                          function Zx(mm) {
                            return /^\s*```/.test(mm)
                          }

                          function Cx(mm, Hm) {
                            const Um = [
                              []
                            ];
                            let dm = !1;
                            for (const xm of mm.split("\n")) !dm && Hm(xm) && Um.at(-1).length > 0 && Um.push([]), Zx(xm) && (dm = !dm), Um.at(-1).push(xm);
                            return Um.map((mm => mm.join("\n").trim())).filter(Boolean)
                          }

                          function nx(mm, Hm) {
                            const Um = `${"#".repeat(Hm)} `,
                              dm = [];
                            let xm = !1;
                            for (const Am of mm.split("\n")) Zx(Am) ? xm = !xm : !xm && Am.startsWith(Um) && dm.push(Am.slice(Um.length).trim());
                            return dm
                          }

                          function ox(mm) {
                            const Hm = mm.markdown.replace(/^\s*# .*\n/, "").trim();
                            return mm.badge ? `${mm.badge.note}\n\n${Hm}` : Hm
                          }

                          function zx(mm) {
                            return mm.badge ? `${mm.title} (${mm.badge.label})` : mm.title
                          }
                          class Jx {
                            constructor(mm, Hm) {
                              this.origin = Hm, this.pages = void 0, this.partPaths = new Map;
                              const Um = mm.map((mm => {
                                const Hm = Hm => this.resolveLinks(mm, Hm).length,
                                  Um = function(mm, Hm) {
                                    const Um = mm.map((mm => Hm(mm.markdown) + 2)),
                                      dm = Um.reduce(((mm, Hm) => mm + Hm), 0),
                                      xm = dm / Math.ceil(dm / jx),
                                      Am = [];
                                    let Dm = 0;
                                    return mm.forEach(((mm, Hm) => {
                                      const dm = Um[Hm];
                                      (0 === Am.length || Dm + dm > jx || Dm + dm / 2 > xm) && (Am.push([]), Dm = 0), Am.at(-1).push(mm), Dm += dm
                                    })), Am
                                  }(function(mm, Hm) {
                                    return Cx(mm, (mm => mm.startsWith("## "))).flatMap((mm => {
                                      var Um;
                                      const dm = null !== (Um = nx(mm, 2)[0]) && void 0 !== Um ? Um : "";
                                      if (Hm(mm) <= jx) return [{
                                        markdown: mm,
                                        section: dm
                                      }];
                                      let xm = !1,
                                        Am = "";
                                      return Cx(mm, (mm => {
                                        const Hm = xm && "" !== mm.trim();
                                        return xm = "" === mm.trim(), Hm
                                      })).map((mm => {
                                        var Hm;
                                        const Um = nx(mm, 3),
                                          xm = mm.startsWith("### ") ? Um[0] : Am;
                                        return Am = null !== (Hm = Um.at(-1)) && void 0 !== Hm ? Hm : Am, {
                                          markdown: mm,
                                          section: dm || xm
                                        }
                                      }))
                                    }))
                                  }(ox(mm), Hm), Hm);
                                return {
                                  page: mm,
                                  groups: Um.length > 1 ? Um : []
                                }
                              }));
                              for (const {
                                  page: dm,
                                  groups: xm
                                }
                                of Um) xm.forEach(((mm, Hm) => {
                                const Um = (0, Xx.y)(dm.slug, Hm);
                                for (const xm of mm.flatMap((mm => [...nx(mm.markdown, 2), ...nx(mm.markdown, 3)]))) {
                                  const mm = `${dm.id}#${(0,nm.w)(xm)}`;
                                  this.partPaths.has(mm) || this.partPaths.set(mm, Um)
                                }
                              }));
                              this.pages = Um.map((mm => {
                                let {
                                  page: Hm,
                                  groups: Um
                                } = mm;
                                return {
                                  page: Hm,
                                  path: (0, Xx.u)(Hm.slug),
                                  markdown: `# ${zx(Hm)}\n\n${this.resolveLinks(Hm,ox(Hm))}\n`,
                                  parts: Um.map(((mm, dm) => this.renderPart(Hm, mm, dm, Um.length)))
                                }
                              }))
                            }
                            url(mm) {
                              return `${this.origin}${mm}`
                            }
                            getPage(mm) {
                              return this.pages.find((Hm => Hm.page.id === mm))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((mm => (mm.parts.length > 0 ? mm.parts : [{
                                path: mm.path,
                                label: "",
                                markdown: mm.markdown
                              }]).filter((mm => mm.markdown.length > Xx.e))))
                            }
                            markdownUrl(mm, Hm) {
                              const Um = Hm && this.partPaths.get(`${mm.id}#${Hm}`) || (0, Xx.u)(mm.slug);
                              return this.url(Hm ? `${Um}#${Hm}` : Um)
                            }
                            resolveLinks(mm, Hm) {
                              return Hm.replace(/\]\((#[^)]+|\/[^)\s]*)\)/g, ((Hm, Um) => {
                                var dm;
                                if (Um.startsWith("/")) return `](${this.url(Um)})`;
                                const xm = null !== (dm = ZH(Um)) && void 0 !== dm ? dm : this.samePageTarget(mm, Um);
                                return xm ? `](${this.markdownUrl(xm.page,xm.anchor)})` : Hm
                              }))
                            }
                            samePageTarget(mm, Hm) {
                              const Um = (0, nm.w)(Hm.slice(1));
                              return jH(mm, Um) ? {
                                page: mm,
                                anchor: Um
                              } : null
                            }
                            renderPart(mm, Hm, Um, dm) {
                              const xm = function(mm) {
                                  const Hm = mm.map((mm => mm.section)).filter(Boolean);
                                  if (0 === Hm.length) return "";
                                  const Um = Hm[0],
                                    dm = Hm.at(-1);
                                  return Um === dm ? Um : `${Um} to ${dm}`
                                }(Hm),
                                Am = Hm.map((mm => mm.markdown)).join("\n\n"),
                                Dm = xm ? `It covers ${xm}. ` : "",
                                Bm = `Part ${Um+1} of ${dm} of [${zx(mm)}](${this.url((0,Xx.u)(mm.slug))}). ${Dm}[llms.txt](${this.url(Xx.g)}) lists every part.`;
                              return {
                                path: (0, Xx.y)(mm.slug, Um),
                                label: xm,
                                markdown: `# ${zx(mm)}, part ${Um+1} of ${dm}\n\n${Bm}\n\n${this.resolveLinks(mm,Am)}\n`
                              }
                            }
                            llmsTxt(mm) {
                              const Hm = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", "The Shaders section is the other kind of code players write for Bloxd: shader packs, WGSL that recolours, relights or moves blocks, items, players and mobs, and recolours the sky.", "", `Each link is a page of the docs as Markdown. A page longer than about ${ux(Xx.e)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const Um of cH) {
                                Hm.push("", `## ${Um.title}`, "");
                                for (const mm of Um.pageIds) {
                                  const Um = this.getPage(mm),
                                    {
                                      page: dm,
                                      parts: xm
                                    } = Um,
                                    Am = `About ${ux(Um.markdown.length)} tokens${xm.length>0?`, in ${xm.length} parts:`:"."}`;
                                  Hm.push(`- [${zx(dm)}](${this.url(Um.path)}): ${dm.summary} ${Am}`), xm.forEach(((mm, Um) => {
                                    Hm.push(`  - [Part ${Um+1}${mm.label?`: ${mm.label}`:""}](${this.url(mm.path)})`)
                                  }))
                                }
                              }
                              return Hm.push("", "## Optional", "", `- [Every page in one file](${this.url(Xx.f)}): About ${ux(mm.length)} tokens, for a model with a large context window.`, ""), Hm.join("\n")
                            }
                            llmsFullTxt() {
                              return cH.flatMap((mm => mm.pageIds.map((mm => this.getPage(mm).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const mm = this.llmsFullTxt(),
                                Hm = this.llmsTxt(mm),
                                Um = new Map([
                                  [Xx.n, Hm],
                                  [Xx.g, Hm],
                                  [Xx.f, mm]
                                ]);
                              for (const dm of this.pages) {
                                Um.set(dm.path, dm.markdown);
                                for (const mm of dm.parts) Um.set(mm.path, mm.markdown)
                              }
                              return Um
                            }
                          }

                          function ux(mm) {
                            return `${Math.max(1,Math.round(mm/4e3))}K`
                          }
                          let Tx = null;

                          function ex() {
                            return Tx ??= new Jx(qH, tx.b), Tx
                          }
                          var Sx = Um(8601);
                          const rx = {
                            codeApi: {
                              name: "Code API",
                              searchPlaceholder: "Search methods, callbacks, settings and guides\u2026",
                              landingPageId: "welcome",
                              groupTitle: "Code API",
                              linkTitle: "Code API Docs",
                              inStudio: !0,
                              promptOwner: "the Bloxd Code API's",
                              promptIndex: Sx.m
                            },
                            shaders: {
                              name: "Shader Packs",
                              searchPlaceholder: "Search hooks, functions, types, textures and guides\u2026",
                              landingPageId: BH,
                              groupTitle: "Shaders",
                              linkTitle: "Shader Packs",
                              inStudio: !1,
                              promptOwner: "Bloxd's shader pack docs'",
                              promptIndex: `${Xx.i} lists every page of Bloxd's shader pack docs, under Shaders.`
                            }
                          };

                          function gx(mm, Hm) {
                            const Um = new Set;
                            return cH.flatMap((dm => {
                              if (dm.section === mm) return [{
                                key: dm.title,
                                title: dm.title,
                                links: dm.pageIds.map((mm => ({
                                  pageId: mm
                                })))
                              }];
                              const xm = rx[dm.section];
                              return Um.has(dm.section) || Hm && !xm.inStudio ? [] : (Um.add(dm.section), [{
                                key: dm.section,
                                title: xm.groupTitle,
                                links: [{
                                  pageId: xm.landingPageId,
                                  label: xm.linkTitle
                                }]
                              }])
                            }))
                          }
                          const yx = [Sx.h, Sx.p];

                          function Ex(mm) {
                            return ex().getPage(mm.id).parts.length > 0 ? `Read ${Xx.i}, then the parts of ${rx[mm.section].promptOwner} ${mm.title} page it lists, so I can ask questions about it.` : `Read ${tx.b}${(0,Xx.u)(mm.slug)} so I can ask questions about it. ${rx[mm.section].promptIndex}`
                          }

                          function Vx(mm) {
                            let {
                              page: Hm
                            } = mm;
                            const [Um, dm] = Nm();
                            return (0, km.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, km.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  dm(ex().getPage(Hm.id).markdown)
                                },
                                children: [(0, km.jsx)(lm, {
                                  name: !1 === (null === Um || void 0 === Um ? void 0 : Um.failed) ? "check" : "copy"
                                }), (0, km.jsx)("span", {
                                  children: Um ? Um.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), yx.map((mm => (0, km.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, Sx.e)(mm, Ex(Hm)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, km.jsx)(lm, {
                                  name: "external-link"
                                }), (0, km.jsxs)("span", {
                                  children: ["Open in ", mm.name]
                                })]
                              }, mm.name)))]
                            })
                          }
                          var Wx = Um(8607);

                          function Ox(mm) {
                            let {
                              label: Hm,
                              min: Um,
                              max: dm,
                              step: xm,
                              low: Am,
                              high: Dm,
                              onChange: Bm
                            } = mm;
                            return (0, km.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, km.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, km.jsx)("span", {
                                  children: Hm
                                }), (0, km.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: Am === Dm ? Am : `${Am}\u2013${Dm}`
                                })]
                              }), (0, km.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, km.jsx)("input", {
                                  type: "range",
                                  min: Um,
                                  max: dm,
                                  step: xm,
                                  value: Math.min(dm, Am),
                                  "aria-label": `Minimum ${Hm.toLowerCase()}`,
                                  onChange: mm => {
                                    const Hm = Number(mm.target.value);
                                    Bm(Hm, Math.max(Hm, Dm))
                                  }
                                }), (0, km.jsx)("input", {
                                  type: "range",
                                  min: Um,
                                  max: dm,
                                  step: xm,
                                  value: Math.min(dm, Dm),
                                  "aria-label": `Maximum ${Hm.toLowerCase()}`,
                                  onChange: mm => {
                                    const Hm = Number(mm.target.value);
                                    Bm(Math.min(Hm, Am), Hm)
                                  }
                                })]
                              })]
                            })
                          }

                          function fx(mm) {
                            let {
                              label: Hm,
                              min: Um,
                              max: dm,
                              step: xm,
                              value: Am,
                              onChange: Dm,
                              format: Bm = String
                            } = mm;
                            return (0, km.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, km.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, km.jsx)("span", {
                                  children: Hm
                                }), (0, km.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: Bm(Am)
                                })]
                              }), (0, km.jsx)("input", {
                                type: "range",
                                min: Um,
                                max: dm,
                                step: xm,
                                value: Math.min(dm, Math.max(Um, Am)),
                                "aria-label": Hm,
                                onChange: mm => {
                                  Dm(Number(mm.target.value))
                                }
                              })]
                            })
                          }

                          function Gx(mm) {
                            let {
                              opts: Hm,
                              onChange: Um
                            } = mm;
                            const dm = Hm.colorGradients;
                            if (!Jd(dm)) return (0, km.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, km.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, km.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, km.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: dm.map(((mm, Hm) => (0, km.jsx)("input", {
                                  type: "color",
                                  value: (0, Wx.h)(mm.color),
                                  "aria-label": `Colour ${Hm+1}`,
                                  onChange: mm => {
                                    const xm = [...dm];
                                    xm[Hm] = {
                                      color: (0, Wx.d)(mm.target.value)
                                    }, Um(xm)
                                  }
                                }, Hm)))
                              })]
                            });
                            const xm = (mm, Hm) => {
                              const xm = [...dm];
                              xm[mm] = Hm, Um(xm)
                            };
                            return (0, km.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, km.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, km.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, km.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), dm.map(((mm, Hm) => {
                                var Um;
                                const dm = null !== (Um = mm.maxColor) && void 0 !== Um ? Um : mm.minColor;
                                return (0, km.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, km.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * mm.timeFraction), "%"]
                                  }), (0, km.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${(0,Wx.h)(mm.minColor)}, ${(0,Wx.h)(dm)})`
                                    }
                                  }), (0, km.jsx)("input", {
                                    type: "color",
                                    value: (0, Wx.h)(mm.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*mm.timeFraction)}%`,
                                    onChange: Um => {
                                      xm(Hm, {
                                        ...mm,
                                        minColor: [...(0, Wx.d)(Um.target.value), mm.minColor[3]]
                                      })
                                    }
                                  }), (0, km.jsx)("input", {
                                    type: "color",
                                    value: (0, Wx.h)(dm),
                                    "aria-label": `Maximum colour at ${Math.round(100*mm.timeFraction)}%`,
                                    onChange: Um => {
                                      xm(Hm, {
                                        ...mm,
                                        maxColor: [...(0, Wx.d)(Um.target.value), dm[3]]
                                      })
                                    }
                                  })]
                                }, Hm)
                              }))]
                            })
                          }
                          const wx = [-.5, -.5, -.5],
                            Yx = [.5, .5, .5],
                            ix = [0, 1, 2, 3, 4, 5, 6, 7].map((mm => [1 & mm ? Yx[0] : wx[0], 2 & mm ? Yx[1] : wx[1], 4 & mm ? Yx[2] : wx[2]]));class mA {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(mm, Hm, Um, dm) {
                              const xm = Math.round(31 * Hm),
                                Am = Math.round(31 * Um),
                                Dm = Math.round(31 * dm),
                                Bm = `${xm}|${Am}|${Dm}`;
                              let Pm = this.tints.get(mm);
                              (!Pm || Pm.size > 2e3) && (Pm = new Map, this.tints.set(mm, Pm));
                              let Lm = Pm.get(Bm);
                              if (Lm) return Lm;
                              Lm = document.createElement("canvas"), Lm.width = mm.naturalWidth || 16, Lm.height = mm.naturalHeight || 16;
                              const Fm = Lm.getContext("2d");
                              return Fm ? (Fm.imageSmoothingEnabled = !1, Fm.drawImage(mm, 0, 0, Lm.width, Lm.height), Fm.globalCompositeOperation = "multiply", Fm.fillStyle = `rgb(${xm/31*255}, ${Am/31*255}, ${Dm/31*255})`, Fm.fillRect(0, 0, Lm.width, Lm.height), Fm.globalCompositeOperation = "destination-in", Fm.drawImage(mm, 0, 0, Lm.width, Lm.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), Pm.set(Bm, Lm), Lm
                            }
                          }

                          function HA(mm) {
                            let {
                              opts: Hm,
                              textureUrl: Um,
                              burst: xm,
                              paused: Am
                            } = mm;
                            const Dm = (0, dm.useRef)(null),
                              Bm = (0, dm.useRef)(Hm);
                            Bm.current = Hm;
                            const Pm = (0, dm.useRef)(Am);
                            Pm.current = Am;
                            const Lm = (0, dm.useRef)(null),
                              Fm = (0, dm.useRef)(null),
                              hm = (0, dm.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(mm) {
                                let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const Um = [-.5, -.5, -.5],
                                  dm = [.5, .5, .5];
                                let xm = .5;
                                for (let Am = 0; Am < 40; Am++) {
                                  const Am = Td(mm, Um, dm, Hm),
                                    Dm = Math.max(Am.life / 30, .001);
                                  for (; rd(Am, mm.gravity, Dm);) xm = Math.max(xm, Math.hypot(Am.pos[0], Am.pos[1], Am.pos[2]) + Am.size / 2)
                                }
                                return xm
                              }(Hm)))), [Hm]),
                              bm = (0, dm.useRef)(hm);
                            return bm.current = hm, (0, dm.useEffect)((() => {
                              if (Lm.current = null, !Um) return;
                              const mm = new Image;
                              let Hm = !1;
                              return mm.onload = () => {
                                Hm || (Lm.current = mm)
                              }, mm.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${Um}`)
                              }, mm.src = Um, () => {
                                Hm = !0
                              }
                            }), [Um]), (0, dm.useEffect)((() => {
                              var mm;
                              null === (mm = Fm.current) || void 0 === mm || mm.call(Fm)
                            }), [Hm, xm]), (0, dm.useEffect)((() => {
                              const mm = Dm.current,
                                Hm = null === mm || void 0 === mm ? void 0 : mm.getContext("2d");
                              if (!mm || !Hm) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const Um = new mA;
                              let dm = [],
                                xm = 0,
                                Am = -.7,
                                hm = bm.current,
                                am = performance.now(),
                                km = 0,
                                Rm = !0,
                                lm = null;
                              const Im = () => {
                                const mm = Bm.current,
                                  Hm = Math.min(400, Math.max(0, Math.ceil(mm.manualEmitCount)));
                                dm = [];
                                for (let Um = 0; Um < Hm; Um++) dm.push(Td(mm, wx, Yx, Math.random));
                                xm = 0
                              };
                              Fm.current = Im, Im();
                              const Nm = Dm => {
                                km = requestAnimationFrame(Nm);
                                const Fm = Math.min(.05, (Dm - am) / 1e3);
                                if (am = Dm, !Rm) return;
                                const sm = window.devicePixelRatio || 1,
                                  pm = Math.round(mm.clientWidth * sm),
                                  Mm = Math.round(mm.clientHeight * sm);
                                if (0 === pm || 0 === Mm) return;
                                mm.width === pm && mm.height === Mm || (mm.width = pm, mm.height = Mm);
                                const Km = Bm.current;
                                null === lm && (Am += .18 * Fm), hm += (bm.current - hm) * Math.min(1, 4 * Fm);
                                const Qm = .6 * Fm;
                                dm = dm.filter((mm => rd(mm, Km.gravity, Qm))), 0 !== dm.length || Pm.current || (xm += Fm, xm > .6 && Im());
                                const qm = function(mm, Hm, Um, dm) {
                                  const xm = 3.2 * dm,
                                    Am = .44 * Math.min(mm, Hm) * xm / dm,
                                    Dm = Math.cos(Um),
                                    Bm = Math.sin(Um),
                                    Pm = Math.cos(.42),
                                    Lm = Math.sin(.42);
                                  return (Um, dm, Fm) => {
                                    const hm = Um * Bm + Fm * Dm,
                                      bm = xm - (dm * Lm + hm * Pm);
                                    if (bm < .05) return null;
                                    const am = Am / bm;
                                    return {
                                      x: mm / 2 + (Um * Dm - Fm * Bm) * am,
                                      y: Hm / 2 - (dm * Pm - hm * Lm) * am,
                                      scale: am,
                                      depth: bm
                                    }
                                  }
                                }(pm, Mm, Am, hm);
                                ! function(mm, Hm, Um, dm, xm) {
                                  const Am = mm.createLinearGradient(0, 0, 0, Um);
                                  Am.addColorStop(0, "#23262d"), Am.addColorStop(1, "#16181c"), mm.globalCompositeOperation = "source-over", mm.globalAlpha = 1, mm.fillStyle = Am, mm.fillRect(0, 0, Hm, Um);
                                  const Dm = (Hm, Um) => {
                                      const xm = dm(Hm[0], Hm[1], Hm[2]),
                                        Am = dm(Um[0], Um[1], Um[2]);
                                      xm && Am && (mm.beginPath(), mm.moveTo(xm.x, xm.y), mm.lineTo(Am.x, Am.y), mm.stroke())
                                    },
                                    Bm = Math.ceil(xm) + 1,
                                    Pm = wx[1];
                                  mm.lineWidth = 1, mm.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let Lm = -Bm; Lm <= Bm; Lm++) Dm([Lm + .5, Pm, .5 - Bm], [Lm + .5, Pm, Bm + .5]), Dm([.5 - Bm, Pm, Lm + .5], [Bm + .5, Pm, Lm + .5]);
                                  mm.strokeStyle = "rgba(255, 255, 255, 0.28)", mm.setLineDash([4, 4]);
                                  for (const Lm of ix)
                                    for (const mm of ix) {
                                      const Hm = [0, 1, 2].filter((Hm => Lm[Hm] !== mm[Hm]));
                                      1 === Hm.length && Lm[Hm[0]] < mm[Hm[0]] && Dm(Lm, mm)
                                    }
                                  mm.setLineDash([])
                                }(Hm, pm, Mm, qm, hm);
                                const cm = Lm.current,
                                  Xm = dm.map((mm => ({
                                    particle: mm,
                                    at: qm(mm.pos[0], mm.pos[1], mm.pos[2])
                                  }))).filter((mm => null !== mm.at)).sort(((mm, Hm) => Hm.at.depth - mm.at.depth));
                                Hm.imageSmoothingEnabled = !1;
                                for (const mm of function(mm) {
                                    switch (mm) {
                                      case Zd.d.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case Zd.d.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case Zd.d.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case Zd.d.MultiplyAdd:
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
                                  }(Km.blendMode)) {
                                  Hm.globalCompositeOperation = mm.operation;
                                  for (const {
                                      particle: dm,
                                      at: xm
                                    }
                                    of Xm) {
                                    const [Am, Dm, Bm, Pm] = Sd(dm), Lm = Math.max(1, dm.size * xm.scale);
                                    Hm.globalAlpha = mm.usesAlpha ? Math.min(1, Math.max(0, Pm)) : 1, cm ? Hm.drawImage(Um.get(cm, Am, Dm, Bm), xm.x - Lm / 2, xm.y - Lm / 2, Lm, Lm) : (Hm.fillStyle = `rgb(${255*Am}, ${255*Dm}, ${255*Bm})`, Hm.fillRect(xm.x - Lm / 2, xm.y - Lm / 2, Lm, Lm))
                                  }
                                }
                                Hm.globalCompositeOperation = "source-over", Hm.globalAlpha = 1
                              };
                              km = requestAnimationFrame(Nm);
                              const sm = new IntersectionObserver((mm => {
                                let [Hm] = mm;
                                Rm = Hm.isIntersecting
                              }));
                              sm.observe(mm);
                              const pm = Hm => {
                                  lm = Hm.clientX, mm.setPointerCapture(Hm.pointerId)
                                },
                                Mm = mm => {
                                  null !== lm && (Am += .01 * (mm.clientX - lm), lm = mm.clientX)
                                },
                                Km = () => {
                                  lm = null
                                };
                              return mm.addEventListener("pointerdown", pm), mm.addEventListener("pointermove", Mm), mm.addEventListener("pointerup", Km), mm.addEventListener("pointercancel", Km), () => {
                                cancelAnimationFrame(km), sm.disconnect(), Fm.current = null, mm.removeEventListener("pointerdown", pm), mm.removeEventListener("pointermove", Mm), mm.removeEventListener("pointerup", Km), mm.removeEventListener("pointercancel", Km)
                              }
                            }), []), (0, km.jsx)("canvas", {
                              ref: Dm,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${Hm.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const UA = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            dA = [{
                              mode: Zd.d.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: Zd.d.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: Zd.d.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: Zd.d.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: Zd.d.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            xA = (0, dm.forwardRef)((function(mm, Hm) {
                              var Um, xm;
                              let {
                                textures: Dm
                              } = mm;
                              const Bm = (0, hx.d)(),
                                Pm = (0, dm.useRef)(null),
                                [Lm, Fm] = (0, dm.useState)(nd),
                                [hm, bm] = (0, dm.useState)("example"),
                                [am, Rm] = (0, dm.useState)(0),
                                [Im, Nm] = (0, dm.useState)(!1),
                                pm = mm => {
                                  const Hm = "example" === mm ? nd : Cd(mm);
                                  Hm && (Fm(Hm), bm(mm))
                                };
                              (0, dm.useImperativeHandle)(Hm, (() => ({
                                preview: mm => {
                                  var Hm;
                                  pm(mm), null === (Hm = Pm.current) || void 0 === Hm || Hm.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const Mm = mm => {
                                  Fm({
                                    ...Lm,
                                    ...mm
                                  }), bm(null)
                                },
                                Km = function(mm, Hm) {
                                  if (null !== Hm) return `${Vd}    presetId: "${Hm}",\n${Wd}\n})`;
                                  const Um = mm.velocityGradients.map((mm => `        {\n            timeFraction: ${gd(mm.timeFraction)},\n            factor: ${gd(mm.factor)},\n            factor2: ${gd(mm.factor2)},\n        },`)),
                                    dm = [`    dir1: ${yd(mm.dir1)},`, `    dir2: ${yd(mm.dir2)},`, Wd, `    texture: "${mm.texture}",`, `    minLifeTime: ${gd(mm.minLifeTime)},`, `    maxLifeTime: ${gd(mm.maxLifeTime)},`, `    minEmitPower: ${gd(mm.minEmitPower)},`, `    maxEmitPower: ${gd(mm.maxEmitPower)},`, `    minSize: ${gd(mm.minSize)},`, `    maxSize: ${gd(mm.maxSize)},`, `    manualEmitCount: ${gd(mm.manualEmitCount)},`, `    gravity: ${yd(mm.gravity)},`, `    colorGradients: ${Ed(mm.colorGradients,"    ")},`, `    velocityGradients: ${Um.length>0?`[\n${Um.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${gd(mm.blendMode)},`];
                                  return void 0 !== mm.hideDist && dm.push(`    hideDist: ${gd(mm.hideDist)},`), `${Vd}${dm.join("\n")}\n})`
                                }(Lm, null === hm || "example" === hm ? null : hm),
                                Qm = Dm.includes(Lm.texture) ? Dm : [...Dm, Lm.texture];
                              return (0, km.jsxs)("section", {
                                ref: Pm,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, km.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, km.jsxs)("div", {
                                    children: [(0, km.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, km.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, km.jsx)(sm, {
                                    text: Km,
                                    label: "Copy code"
                                  })]
                                }), (0, km.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, km.jsx)("button", {
                                    type: "button",
                                    className: Am()("DocsVariantChip", {
                                      Active: "example" === hm
                                    }),
                                    onClick: () => {
                                      pm("example")
                                    },
                                    children: "Example"
                                  }), UA.filter((mm => null !== Cd(mm))).map((mm => (0, km.jsx)("button", {
                                    type: "button",
                                    className: Am()("DocsVariantChip", {
                                      Active: hm === mm
                                    }),
                                    onClick: () => {
                                      pm(mm)
                                    },
                                    children: mm
                                  }, mm))), (0, km.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== hm && void 0 !== hm ? hm : "custom",
                                    "aria-label": "Preset",
                                    onChange: mm => {
                                      pm(mm.target.value)
                                    },
                                    children: [(0, km.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === hm && (0, km.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), jd.b.map((mm => (0, km.jsx)("option", {
                                      value: mm,
                                      children: mm
                                    }, mm)))]
                                  })]
                                }), (0, km.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, km.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, km.jsx)(HA, {
                                      opts: Lm,
                                      textureUrl: null !== (Um = null === Bm || void 0 === Bm ? void 0 : Bm.getParticleTextureUrl(Lm.texture)) && void 0 !== Um ? Um : null,
                                      burst: am,
                                      paused: Im
                                    }), (0, km.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, km.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          Rm(am + 1)
                                        },
                                        children: [(0, km.jsx)(lm, {
                                          name: "replay"
                                        }), (0, km.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, km.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": Im,
                                        onClick: () => {
                                          Nm(!Im)
                                        },
                                        children: [(0, km.jsx)(lm, {
                                          name: Im ? "play" : "pause"
                                        }), (0, km.jsx)("span", {
                                          children: Im ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, km.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, km.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, km.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, km.jsx)("span", {
                                          children: "Texture"
                                        }), (0, km.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: Lm.texture
                                        })]
                                      }), (0, km.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: Qm.map((mm => {
                                          var Hm;
                                          const Um = null !== (Hm = null === Bm || void 0 === Bm ? void 0 : Bm.getParticleTextureUrl(mm)) && void 0 !== Hm ? Hm : null;
                                          return (0, km.jsx)("button", {
                                            type: "button",
                                            className: Am()("DocsParticleTexture", {
                                              Active: Lm.texture === mm
                                            }),
                                            title: mm,
                                            "aria-label": mm,
                                            "aria-pressed": Lm.texture === mm,
                                            onClick: () => {
                                              Mm({
                                                texture: mm
                                              })
                                            },
                                            children: Um ? (0, km.jsx)("img", {
                                              src: Um,
                                              alt: ""
                                            }) : (0, km.jsx)(lm, {
                                              name: "image"
                                            })
                                          }, mm)
                                        }))
                                      })]
                                    }), (0, km.jsx)(fx, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: Lm.manualEmitCount,
                                      onChange: mm => {
                                        Mm({
                                          manualEmitCount: mm
                                        })
                                      }
                                    }), (0, km.jsx)(Ox, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: Lm.minLifeTime,
                                      high: Lm.maxLifeTime,
                                      onChange: (mm, Hm) => {
                                        Mm({
                                          minLifeTime: mm,
                                          maxLifeTime: Hm
                                        })
                                      }
                                    }), (0, km.jsx)(Ox, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: Lm.minEmitPower,
                                      high: Lm.maxEmitPower,
                                      onChange: (mm, Hm) => {
                                        Mm({
                                          minEmitPower: mm,
                                          maxEmitPower: Hm
                                        })
                                      }
                                    }), (0, km.jsx)(Ox, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: Lm.minSize,
                                      high: Lm.maxSize,
                                      onChange: (mm, Hm) => {
                                        Mm({
                                          minSize: mm,
                                          maxSize: Hm
                                        })
                                      }
                                    }), (0, km.jsx)(fx, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (xm = Lm.gravity[1]) && void 0 !== xm ? xm : 0,
                                      onChange: mm => {
                                        var Hm, Um;
                                        Mm({
                                          gravity: [null !== (Hm = Lm.gravity[0]) && void 0 !== Hm ? Hm : 0, mm, null !== (Um = Lm.gravity[2]) && void 0 !== Um ? Um : 0]
                                        })
                                      }
                                    }), (0, km.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, km.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, km.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, km.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: Lm.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: mm => {
                                          Mm({
                                            blendMode: Number(mm.target.value)
                                          })
                                        },
                                        children: dA.map((mm => {
                                          let {
                                            mode: Hm,
                                            label: Um
                                          } = mm;
                                          return (0, km.jsx)("option", {
                                            value: Hm,
                                            children: Um
                                          }, Hm)
                                        }))
                                      })]
                                    }), (0, km.jsx)(Gx, {
                                      opts: Lm,
                                      onChange: mm => {
                                        Mm({
                                          colorGradients: mm
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, km.jsx)(Cm, {
                                  code: Km,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var AA = Um(8615),
                            DA = Um(2660);

                          function BA(mm, Hm) {
                            return mm ? AA.b.includes(Hm) ? mm.getIngameIconUrl(Hm) : mm.getItemIconUrl(Hm) : null
                          }

                          function PA(mm) {
                            var Hm, Um, dm;
                            let {
                              part: xm,
                              assets: Dm
                            } = mm;
                            const Bm = BA(Dm, xm.icon),
                              Pm = null !== (Hm = null === (Um = xm.style) || void 0 === Um ? void 0 : Um.fontSize) && void 0 !== Hm ? Hm : "1.8em",
                              Lm = (0, tU.Dc)(xm.style);
                            return (0, km.jsxs)("span", {
                              className: Am()("DocsBloxdTextIcon", {
                                Missing: !Bm
                              }),
                              style: {
                                width: Pm,
                                height: Pm,
                                opacity: null === (dm = xm.style) || void 0 === dm ? void 0 : dm.opacity
                              },
                              title: Bm ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [Bm && Lm && (0, km.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: Lm,
                                  maskImage: `url("${Bm}")`,
                                  WebkitMaskImage: `url("${Bm}")`
                                }
                              }), Bm ? (0, km.jsx)("img", {
                                src: Bm,
                                alt: "",
                                className: Am()({
                                  Tinted: Lm
                                })
                              }) : (0, km.jsx)(lm, {
                                name: "image"
                              })]
                            })
                          }

                          function LA(mm) {
                            let {
                              parts: Hm,
                              className: Um
                            } = mm;
                            const dm = (0, hx.d)(),
                              xm = [];
                            let Dm = [];
                            const Bm = mm => {
                              Dm.length > 0 && (xm.push((0, km.jsx)(DA.d, {
                                text: Dm
                              }, `run-${mm}`)), Dm = [])
                            };
                            return Hm.forEach(((mm, Hm) => {
                              "icon" !== oU(mm) || ZU(mm.icon) ? Dm.push(mm) : (Bm(Hm), xm.push((0, km.jsx)(PA, {
                                part: mm,
                                assets: dm
                              }, `icon-${Hm}`)))
                            })), Bm(Hm.length), (0, km.jsx)("div", {
                              className: Am()("DocsStyledTextPreview", Um),
                              children: xm
                            })
                          }
                          const FA = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let hA = null;

                          function bA(mm) {
                            if (hA ??= document.createElement("canvas").getContext("2d"), !hA) return "#000000";
                            hA.fillStyle = "#000000", hA.fillStyle = mm;
                            const Hm = hA.fillStyle;
                            return Hm.startsWith("#") ? Hm : "#000000"
                          }

                          function aA(mm) {
                            let {
                              value: Hm,
                              label: Um,
                              onChange: dm
                            } = mm;
                            return (0, km.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, km.jsx)("input", {
                                type: "color",
                                value: bA(Hm),
                                "aria-label": `${Um} picker`,
                                onChange: mm => {
                                  dm(mm.target.value)
                                }
                              }), (0, km.jsx)("input", {
                                type: "text",
                                value: Hm,
                                placeholder: "#ffb914 or gold",
                                "aria-label": Um,
                                spellCheck: !1,
                                onChange: mm => {
                                  dm(mm.target.value)
                                }
                              })]
                            })
                          }

                          function kA(mm) {
                            let {
                              value: Hm,
                              fontAwesomeIcons: Um,
                              onChange: xm
                            } = mm;
                            const Dm = (0, hx.d)(),
                              [Bm, Pm] = (0, dm.useState)(ZU(Hm) ? "fontAwesome" : "bloxd"),
                              [Lm, Fm] = (0, dm.useState)(""),
                              hm = Lm.trim().toLowerCase(),
                              bm = "bloxd" === Bm ? AA.b : Um,
                              am = hm ? bm.filter((mm => mm.toLowerCase().includes(hm))) : bm;
                            return (0, km.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, km.jsx)("input", {
                                type: "text",
                                value: Hm,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: mm => {
                                  xm(mm.target.value)
                                }
                              }), (0, km.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, km.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((mm => (0, km.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": Bm === mm,
                                    className: Am()("DocsVariantChip", {
                                      Active: Bm === mm
                                    }),
                                    onClick: () => {
                                      Pm(mm)
                                    },
                                    children: "bloxd" === mm ? `Bloxd icons (${AA.b.length})` : `Font Awesome (${Um.length})`
                                  }, mm))), (0, km.jsx)("input", {
                                    type: "search",
                                    value: Lm,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: mm => {
                                      Fm(mm.target.value)
                                    }
                                  })
                                ]
                              }), (0, km.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [am.map((mm => {
                                  const Um = "bloxd" === Bm ? BA(Dm, mm) : null;
                                  return (0, km.jsx)("button", {
                                    type: "button",
                                    title: mm,
                                    "aria-label": mm,
                                    "aria-pressed": mm === Hm,
                                    className: Am()("DocsIconPickerOption", {
                                      Active: mm === Hm
                                    }),
                                    onClick: () => {
                                      xm(mm)
                                    },
                                    children: "fontAwesome" === Bm ? (0, km.jsx)(bd.d, {
                                      name: mm
                                    }) : Um ? (0, km.jsx)("img", {
                                      src: Um,
                                      alt: ""
                                    }) : (0, km.jsx)(lm, {
                                      name: "image"
                                    })
                                  }, mm)
                                })), 0 === am.length && (0, km.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", Lm, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function RA(mm) {
                            let {
                              property: Hm,
                              value: Um,
                              fontAwesomeIcons: dm,
                              onChange: xm
                            } = mm;
                            const {
                              field: Am,
                              label: Dm
                            } = Hm, Bm = mm => "" !== mm || Hm.isRequired ? mm : void 0;
                            switch (Am.kind) {
                              case "text":
                                return Am.multiline ? (0, km.jsx)("textarea", {
                                  value: String(null !== Um && void 0 !== Um ? Um : ""),
                                  rows: 2,
                                  "aria-label": Dm,
                                  onChange: mm => {
                                    xm(mm.target.value)
                                  }
                                }) : (0, km.jsx)("input", {
                                  type: "text",
                                  value: String(null !== Um && void 0 !== Um ? Um : ""),
                                  "aria-label": Dm,
                                  onChange: mm => {
                                    xm(Bm(mm.target.value))
                                  }
                                });
                              case "size":
                                return (0, km.jsx)("input", {
                                  type: "text",
                                  value: String(null !== Um && void 0 !== Um ? Um : ""),
                                  placeholder: Hm.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": Dm,
                                  spellCheck: !1,
                                  onChange: mm => {
                                    xm(Bm(mm.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, km.jsx)(aA, {
                                  value: String(null !== Um && void 0 !== Um ? Um : ""),
                                  label: Dm,
                                  onChange: mm => {
                                    xm(Bm(mm))
                                  }
                                });
                              case "colours": {
                                const mm = Array.isArray(Um) ? Um : [],
                                  Hm = mm => {
                                    xm(mm.length > 0 ? mm : void 0)
                                  };
                                return (0, km.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [mm.map(((Um, dm) => (0, km.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, km.jsx)(aA, {
                                      value: Um,
                                      label: `${Dm} ${dm+1}`,
                                      onChange: Um => {
                                        Hm(mm.map(((mm, Hm) => Hm === dm ? Um : mm)))
                                      }
                                    }), (0, km.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${dm+1}`,
                                      onClick: () => {
                                        Hm(mm.filter(((mm, Hm) => Hm !== dm)))
                                      },
                                      children: (0, km.jsx)(lm, {
                                        name: "cross"
                                      })
                                    })]
                                  }, dm))), (0, km.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var Um;
                                      Hm([...mm, null !== (Um = mm.at(-1)) && void 0 !== Um ? Um : "#ffffff"])
                                    },
                                    children: [(0, km.jsx)(lm, {
                                      name: "plus"
                                    }), 0 === mm.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var Pm;
                                const mm = "number" === typeof Um ? Um : Number(null !== (Pm = Hm.defaultText) && void 0 !== Pm ? Pm : 0);
                                return (0, km.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, km.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: mm,
                                    "aria-label": Dm,
                                    onChange: mm => {
                                      xm(Number(mm.target.value))
                                    }
                                  }), (0, km.jsx)("output", {
                                    children: mm.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, km.jsxs)("select", {
                                  value: String(null !== Um && void 0 !== Um ? Um : ""),
                                  "aria-label": Dm,
                                  onChange: mm => {
                                    xm(Bm(mm.target.value))
                                  },
                                  children: [!Hm.isRequired && (0, km.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", Hm.defaultText, ")"]
                                  }), Am.options.map((mm => (0, km.jsx)("option", {
                                    value: mm,
                                    children: mm
                                  }, mm)))]
                                });
                              case "icon":
                                return (0, km.jsx)(kA, {
                                  value: String(null !== Um && void 0 !== Um ? Um : ""),
                                  fontAwesomeIcons: dm,
                                  onChange: xm
                                })
                            }
                          }

                          function lA(mm) {
                            let Hm;
                            try {
                              Hm = JSON.parse(mm)
                            } catch (Um) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${Um.message}`
                              }
                            }
                            return OU(Hm) ? {
                              part: Hm,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function IA(mm) {
                            let {
                              parts: Hm,
                              index: Um,
                              fontAwesomeIcons: xm,
                              onChange: Am,
                              xJ: Dm,
                              onClose: Bm
                            } = mm;
                            const Pm = (0, dm.useContext)(DU),
                              Fm = (0, dm.useRef)(null),
                              hm = Hm[Um],
                              bm = oU(hm),
                              [am, Rm] = (0, dm.useState)((() => JSON.stringify(hm, null, 2))),
                              Im = (0, dm.useMemo)((() => "other" === bm ? lA(am).error : null), [bm, am]);
                            (0, dm.useEffect)((() => {
                              var mm;
                              null === (mm = Fm.current) || void 0 === mm || mm.focus()
                            }), []);
                            const Nm = (0, km.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: mm => {
                                mm.target === mm.currentTarget && Bm()
                              },
                              children: (0, km.jsxs)("div", {
                                ref: Fm,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${Um+1}: ${CU[bm]}`,
                                tabIndex: -1,
                                onKeyDown: mm => {
                                  "Escape" === mm.key ? (mm.stopPropagation(), Bm()) : "Tab" === mm.key && Fm.current && function(mm, Hm) {
                                    const Um = Array.from(mm.querySelectorAll(UU.e)),
                                      dm = Um[0],
                                      xm = Um.at(-1);
                                    if (!dm || !xm) return;
                                    const Am = document.activeElement;
                                    !Hm.shiftKey || Am !== dm && Am !== mm ? Hm.shiftKey || Am !== xm || (Hm.preventDefault(), dm.focus()) : (Hm.preventDefault(), xm.focus())
                                  }(Fm.current, mm)
                                },
                                children: [(0, km.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, km.jsxs)("div", {
                                    children: [(0, km.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", Um + 1]
                                    }), (0, km.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: CU[bm]
                                    })]
                                  }), (0, km.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: Bm,
                                    children: (0, km.jsx)(lm, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, km.jsx)(LA, {
                                  parts: Hm,
                                  className: "DocsTextDialogPreview"
                                }), (0, km.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === bm ? (0, km.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, km.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, km.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: am,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: mm => {
                                        Rm(mm.target.value);
                                        const Hm = lA(mm.target.value);
                                        null !== Hm.part && Am(Hm.part)
                                      }
                                    }), Im && (0, km.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: Im
                                    })]
                                  }) : JU[bm].map((mm => {
                                    const Hm = TU(hm, mm.path),
                                      Um = mm.isRequired ? JSON.stringify(SU(hm, mm.path)) === JSON.stringify(hm) : void 0 === Hm;
                                    return (0, km.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, km.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, km.jsx)("span", {
                                          children: mm.label
                                        }), (0, km.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: Um,
                                          "aria-label": `Reset ${mm.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            Am(SU(hm, mm.path))
                                          },
                                          children: [(0, km.jsx)(lm, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, km.jsx)(RA, {
                                        property: mm,
                                        value: Hm,
                                        fontAwesomeIcons: xm,
                                        onChange: Hm => {
                                          Am(eU(hm, mm.path, Hm))
                                        }
                                      }), !mm.isRequired && (0, km.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", mm.defaultText]
                                      })]
                                    }, mm.path.join("."))
                                  }))
                                }), (0, km.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, km.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: Dm,
                                    children: [(0, km.jsx)(lm, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, km.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: Bm,
                                    children: "Done"
                                  })]
                                }), (0, km.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: FA.map((mm => (0, km.jsx)("option", {
                                    value: mm
                                  }, mm)))
                                })]
                              })
                            });
                            return Pm ? (0, Lm.createPortal)(Nm, Pm) : Nm
                          }
                          const NA = [{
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
                            sA = Object.keys(nU);

                          function pA(mm) {
                            let {
                              fontAwesomeIcons: Hm
                            } = mm;
                            const [Um, xm] = (0, dm.useState)(NA[0].parts), [Dm, Bm] = (0, dm.useState)((() => EU(NA[0].parts))), [Pm, Lm] = (0, dm.useState)(null), [Fm, hm] = (0, dm.useState)(!1), [bm, am] = (0, dm.useState)(null), [Rm, Im] = (0, dm.useState)(!1), [Nm, sm] = (0, dm.useState)(null), pm = (0, dm.useRef)(null), Mm = EU(Um);
                            (0, dm.useLayoutEffect)((() => {
                              var mm;
                              if (!Nm) return;
                              const Hm = mm => {
                                  var Hm;
                                  return null === (Hm = pm.current) || void 0 === Hm ? void 0 : Hm.querySelector(`[data-focus-key="${mm}"]`)
                                },
                                Um = Hm(Nm.key);
                              null === (mm = Um && !Um.disabled ? Um : Hm(Nm.fallback)) || void 0 === mm || mm.focus(), sm(null)
                            }), [Nm]);
                            const Km = mm => {
                                xm(mm), Bm(EU(mm)), Lm(null)
                              },
                              Qm = mm => {
                                Km(Um.filter(((Hm, Um) => Um !== mm))), sm({
                                  key: `edit-${Math.min(mm,Um.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              qm = (mm, Hm) => {
                                const dm = [...Um],
                                  [xm] = dm.splice(mm, 1);
                                dm.splice(mm + Hm, 0, xm), Km(dm);
                                sm({
                                  key: `${Hm<0?"up":"down"}-${mm+Hm}`,
                                  fallback: `edit-${mm+Hm}`
                                })
                              };
                            return (0, km.jsxs)("section", {
                              ref: pm,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, km.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, km.jsxs)("div", {
                                  children: [(0, km.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, km.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, km.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: NA.map((mm => (0, km.jsx)("button", {
                                  type: "button",
                                  className: Am()("DocsVariantChip", {
                                    Active: Mm === EU(mm.parts)
                                  }),
                                  onClick: () => {
                                    Km(mm.parts)
                                  },
                                  children: mm.label
                                }, mm.label)))
                              }), (0, km.jsx)(LA, {
                                parts: Um,
                                className: "DocsTextEditorPreview"
                              }), (0, km.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, km.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, km.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, km.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [Um.map(((mm, Hm) => {
                                      const dm = oU(mm);
                                      return (0, km.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, km.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${Hm}`,
                                          "aria-label": `Edit part ${Hm+1}, ${CU[dm]}`,
                                          onClick: () => {
                                            am(Hm)
                                          },
                                          children: [(0, km.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: CU[dm]
                                          }), (0, km.jsx)(LA, {
                                            parts: [mm],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== dm && (0, km.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: rU(mm)
                                          })]
                                        }), (0, km.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, km.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${Hm+1} up`,
                                            "data-focus-key": `up-${Hm}`,
                                            disabled: 0 === Hm,
                                            onClick: () => {
                                              qm(Hm, -1)
                                            },
                                            children: (0, km.jsx)(lm, {
                                              name: "chevron-up"
                                            })
                                          }), (0, km.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${Hm+1} down`,
                                            "data-focus-key": `down-${Hm}`,
                                            disabled: Hm === Um.length - 1,
                                            onClick: () => {
                                              qm(Hm, 1)
                                            },
                                            children: (0, km.jsx)(lm, {
                                              name: "chevron-down"
                                            })
                                          }), (0, km.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${Hm+1}`,
                                            onClick: () => {
                                              Qm(Hm)
                                            },
                                            children: (0, km.jsx)(lm, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, Hm)
                                    })), 0 === Um.length && (0, km.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, km.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: mm => {
                                      "Escape" === mm.key && Rm && (mm.stopPropagation(), Im(!1), sm({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, km.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": Rm,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        Im(!Rm)
                                      },
                                      children: [(0, km.jsx)(lm, {
                                        name: "plus"
                                      }), "Add a part", (0, km.jsx)(lm, {
                                        name: Rm ? "chevron-up" : "chevron-down"
                                      })]
                                    }), Rm && (0, km.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: sA.map((mm => (0, km.jsx)("li", {
                                        children: (0, km.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (mm => {
                                              Km([...Um, nU[mm]]), Im(!1), am(Um.length)
                                            })(mm)
                                          },
                                          children: CU[mm]
                                        })
                                      }, mm)))
                                    })]
                                  })]
                                }), (0, km.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, km.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, km.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": Fm,
                                      onClick: () => {
                                        hm(!Fm)
                                      },
                                      children: [(0, km.jsx)(lm, {
                                        name: Fm ? "check" : "pencil"
                                      }), Fm ? "Done" : "Edit"]
                                    })]
                                  }), Fm ? (0, km.jsxs)(km.Fragment, {
                                    children: [(0, km.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: Dm,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: mm => {
                                        Bm(mm.target.value);
                                        const Hm = fU(mm.target.value);
                                        Lm(Hm.error), Hm.parts && xm(Hm.parts)
                                      }
                                    }), Pm && (0, km.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: Pm
                                    })]
                                  }) : (0, km.jsx)(Cm, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${Mm})`
                                  })]
                                })]
                              }), null !== bm && bm < Um.length && (0, km.jsx)(IA, {
                                parts: Um,
                                index: bm,
                                fontAwesomeIcons: Hm,
                                onChange: mm => {
                                  ((mm, Hm) => {
                                    Km(Um.map(((Um, dm) => dm === mm ? Hm : Um)))
                                  })(bm, mm)
                                },
                                xJ: () => {
                                  Qm(bm), am(null)
                                },
                                onClose: () => {
                                  am(null), sm({
                                    key: `edit-${bm}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var MA = Um(8639),
                            KA = Um(8620),
                            QA = Um(8635),
                            qA = Um(8647),
                            cA = Um(7428);
                          const vA = 40,
                            XA = 800,
                            tA = 150,
                            jA = 8e3,
                            ZA = 2e3;

                          function CA(mm, Hm) {
                            return 12 * Math.log2(Hm / mm)
                          }

                          function nA(mm, Hm) {
                            return Math.round(mm * 2 ** (Hm / 12) * 10) / 10
                          }

                          function oA(mm) {
                            return `${mm} ms`
                          }

                          function zA(mm) {
                            return `${mm} st`
                          }
                          const JA = [{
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

                          function uA(mm) {
                            let {
                              synth: Hm,
                              onChange: Um
                            } = mm;
                            const dm = (0, MA.k)(Hm);
                            return (0, km.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, km.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, km.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, km.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, km.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, km.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, km.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: MA.d.map((mm => (0, km.jsx)("button", {
                                      type: "button",
                                      className: Am()("DocsVariantChip", {
                                        Active: Hm.waveform === mm
                                      }),
                                      "aria-pressed": Hm.waveform === mm,
                                      onClick: () => {
                                        Um({
                                          waveform: mm
                                        })
                                      },
                                      children: mm
                                    }, mm)))
                                  })]
                                }), (0, km.jsx)(fx, {
                                  label: "Pitch",
                                  min: 0,
                                  max: CA(vA, XA),
                                  step: .1,
                                  value: CA(vA, Hm.pitchHz),
                                  format: () => `${Hm.pitchHz} Hz`,
                                  onChange: mm => {
                                    Um({
                                      pitchHz: nA(vA, mm)
                                    })
                                  }
                                }), (0, km.jsx)(fx, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: Hm.syllableMs,
                                  format: oA,
                                  onChange: mm => {
                                    Um({
                                      syllableMs: mm
                                    })
                                  }
                                }), (0, km.jsx)(fx, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: Hm.volume,
                                  onChange: mm => {
                                    Um({
                                      volume: mm
                                    })
                                  }
                                })]
                              }), (0, km.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, km.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, km.jsx)(fx, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: Hm.durationMs,
                                  format: oA,
                                  onChange: mm => {
                                    Um({
                                      durationMs: mm
                                    })
                                  }
                                }), (0, km.jsx)(fx, {
                                  label: "Fade in",
                                  min: 0,
                                  max: dm.durationMs,
                                  step: 1,
                                  value: dm.attackMs,
                                  format: oA,
                                  onChange: mm => {
                                    Um({
                                      attackMs: mm
                                    })
                                  }
                                }), (0, km.jsx)(fx, {
                                  label: "Fade out",
                                  min: 0,
                                  max: dm.durationMs - dm.attackMs,
                                  step: 1,
                                  value: dm.releaseMs,
                                  format: oA,
                                  onChange: mm => {
                                    Um({
                                      releaseMs: mm
                                    })
                                  }
                                }), (0, km.jsx)(fx, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: Hm.glideSemitones,
                                  format: zA,
                                  onChange: mm => {
                                    Um({
                                      glideSemitones: mm
                                    })
                                  }
                                }), (0, km.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, km.jsx)(cA.b, {
                                    checked: null !== Hm.lowpassHz,
                                    onChange: mm => {
                                      Um({
                                        lowpassHz: mm.target.checked ? ZA : null
                                      })
                                    }
                                  }), (0, km.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== Hm.lowpassHz && (0, km.jsx)(fx, {
                                  label: "Filter",
                                  min: 0,
                                  max: CA(tA, jA),
                                  step: .1,
                                  value: CA(tA, Hm.lowpassHz),
                                  format: () => `${Hm.lowpassHz} Hz`,
                                  onChange: mm => {
                                    Um({
                                      lowpassHz: nA(tA, mm)
                                    })
                                  }
                                })]
                              }), (0, km.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, km.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), JA.map((mm => {
                                  let {
                                    key: dm,
                                    label: xm,
                                    max: Am
                                  } = mm;
                                  return (0, km.jsx)(fx, {
                                    label: xm,
                                    min: 0,
                                    max: Am,
                                    step: .1,
                                    value: Hm.intonation[dm],
                                    format: zA,
                                    onChange: mm => {
                                      Um({
                                        intonation: {
                                          ...Hm.intonation,
                                          [dm]: mm
                                        }
                                      })
                                    }
                                  }, dm)
                                }))]
                              })]
                            })
                          }
                          const TA = Object.keys(MA.h),
                            eA = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function SA(mm) {
                            var Hm;
                            const Um = JSON.stringify((0, MA.k)(mm));
                            return null !== (Hm = TA.find((mm => JSON.stringify((0, MA.k)(MA.h[mm])) === Um))) && void 0 !== Hm ? Hm : null
                          }

                          function rA(mm) {
                            let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof mm || null === mm) return JSON.stringify(mm);
                            return `{\n${Object.entries(mm).map((mm=>{let[Um,dm]=mm;return`${Hm}    ${Um}: ${rA(dm,`${Hm}    `)},`})).join("\n")}\n${Hm}}`
                          }

                          function gA(mm, Hm, Um) {
                            const dm = SA(mm),
                              xm = [`    line: ${JSON.stringify(Hm)},`];
                            return Um && xm.push(`    speakerName: ${JSON.stringify(Um)},`), xm.push("    voice,"), `const voice = ${dm?JSON.stringify(dm):rA((0,MA.k)(mm))}\n\napi.setClientOption(playerId, "dialogue", {\n${xm.join("\n")}\n})`
                          }
                          const yA = 400,
                            EA = 90;
                          let VA = null;

                          function WA(mm, Hm, Um) {
                            return VA ??= new AudioContext, VA.resume(), (0, qA.b)(VA, VA.destination, mm, Hm, Um, (() => {}))
                          }

                          function OA() {
                            const [mm, Hm] = (0, dm.useState)(MA.h.regular), [Um, xm] = (0, dm.useState)(eA[0]), [Dm, Bm] = (0, dm.useState)("Innkeeper"), [Pm, Lm] = (0, dm.useState)(0), Fm = xx((mm => mm.volume)), hm = (0, dm.useRef)(null), bm = (0, dm.useRef)(0), am = (0, dm.useRef)(0), Rm = () => {
                              var mm;
                              null === (mm = hm.current) || void 0 === mm || mm.call(hm), hm.current = null
                            };
                            (0, dm.useEffect)((() => () => {
                              var mm;
                              null === (mm = hm.current) || void 0 === mm || mm.call(hm), window.clearTimeout(bm.current)
                            }), []);
                            const Im = (0, dm.useMemo)((() => ({
                                line: Um,
                                speakerName: Dm || void 0,
                                voice: mm
                              })), [Um, Dm, mm]),
                              Nm = (0, dm.useRef)(Im);
                            Nm.current = Im;
                            const pm = SA(mm),
                              Mm = mm => {
                                window.clearTimeout(bm.current), Rm();
                                const {
                                  plan: Hm,
                                  synth: Um
                                } = (0, QA.g)(mm);
                                Um && (hm.current = WA(Um, Hm.blips, Fm)), Lm((mm => mm + 1))
                              },
                              Km = gA(mm, Um, Dm);
                            return (0, km.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, km.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, km.jsxs)("div", {
                                  children: [(0, km.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, km.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, km.jsx)(sm, {
                                  text: Km,
                                  label: "Copy code"
                                })]
                              }), (0, km.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [TA.map((mm => (0, km.jsx)("button", {
                                  type: "button",
                                  className: Am()("DocsVariantChip", {
                                    Active: pm === mm
                                  }),
                                  "aria-pressed": pm === mm,
                                  onClick: () => {
                                    (mm => {
                                      const Um = MA.h[mm];
                                      Hm(Um), Mm({
                                        ...Im,
                                        voice: Um
                                      })
                                    })(mm)
                                  },
                                  children: mm
                                }, mm))), !pm && (0, km.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, km.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, km.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, km.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, km.jsx)(KA.e, {
                                      display: Im
                                    }, Pm)
                                  }), (0, km.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: mm => {
                                      mm.preventDefault(), Mm(Im)
                                    },
                                    children: [(0, km.jsx)("input", {
                                      value: Um,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: mm => {
                                        xm(mm.target.value)
                                      }
                                    }), (0, km.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, km.jsx)(lm, {
                                        name: "play"
                                      }), (0, km.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, km.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: eA.map((mm => (0, km.jsx)("button", {
                                      type: "button",
                                      className: Am()("DocsVariantChip", {
                                        Active: Um === mm
                                      }),
                                      onClick: () => {
                                        var Hm;
                                        xm(Hm = mm), Mm({
                                          ...Im,
                                          line: Hm
                                        })
                                      },
                                      children: mm
                                    }, mm)))
                                  }), (0, km.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, km.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, km.jsx)("input", {
                                      value: Dm,
                                      placeholder: "No name",
                                      onChange: mm => {
                                        Bm(mm.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, km.jsx)(uA, {
                                  synth: mm,
                                  onChange: Um => {
                                    const dm = {
                                      ...mm,
                                      ...Um
                                    };
                                    Hm(dm);
                                    const xm = {
                                        ...Im,
                                        voice: dm
                                      },
                                      Am = performance.now();
                                    if (Am - am.current >= EA) {
                                      am.current = Am, Rm();
                                      const mm = (0, QA.g)(xm).plan.blips[0];
                                      mm && (hm.current = WA((0, MA.k)(dm), [{
                                        ...mm,
                                        atMs: 0
                                      }], Fm))
                                    }
                                    window.clearTimeout(bm.current), bm.current = window.setTimeout((() => {
                                      Mm(Nm.current)
                                    }), yA)
                                  }
                                })]
                              }), (0, km.jsx)(Cm, {
                                code: Km,
                                lang: "ts"
                              })]
                            })
                          }
                          var fA = Um(8660);
                          const GA = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            wA = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            YA = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${wA}`, "g"), fA.n],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, fA.n]
                            ];

                          function iA(mm) {
                            return `${mm.pageId}#${mm.anchor}`
                          }
                          let mD, HD, UD;

                          function dD(mm) {
                            const Hm = (0, nm.p)(mm),
                              Um = new Set;
                            for (const [, , dm] of Hm.matchAll(nm.h)) {
                              const mm = dm.startsWith("#") ? ZH(dm) : null,
                                Hm = mm ? iA({
                                  pageId: mm.page.id,
                                  anchor: mm.anchor
                                }) : null;
                              null !== Hm && (mD || (mD = new Set(qH.flatMap((mm => lH(mm.layout) ? tH(mm).sections.map((Hm => iA({
                                pageId: mm.id,
                                anchor: Hm.heading.anchor
                              }))) : [])))), mD).has(Hm) && Um.add(Hm)
                            }
                            for (const [, , dm] of Hm.matchAll(GA)) {
                              const mm = HU(dm);
                              mm && Um.add(iA(mm))
                            }
                            return Um
                          }

                          function xD(mm, Hm) {
                            const Um = new Set,
                              dm = function(mm) {
                                return mm.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(mm);
                            for (const [, xm] of dm.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) Um.add(xm);
                            for (const [xm, Am] of YA)
                              for (const [, mm] of(0, fA.g)(dm, xm, Am)) Hm.has(mm) && Um.add(mm);
                            return Um
                          }

                          function AD(mm, Hm, Um, dm) {
                            const xm = mm.get(Hm);
                            xm ? !dm && xm.some((mm => mm.pageId === Um.pageId)) || xm.push(Um) : mm.set(Hm, [Um])
                          }
                          const DD = /^[A-Za-z_$][\w$]*$/;

                          function BD(mm) {
                            return DD.test(mm.name) ? mm.name : "options"
                          }

                          function PD(mm, Hm) {
                            const Um = mm.params.map(BD).join(", ");
                            return Hm ? `${mm.name} = (${Um}) => {\n\t\n}` : `api.${mm.name}(${Um})`
                          }

                          function LD(mm) {
                            let {
                              method: Hm,
                              isCallback: Um
                            } = mm;
                            return (0, km.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, km.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [Um ? (0, km.jsxs)(km.Fragment, {
                                  children: [(0, km.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: Hm.name
                                  }), (0, km.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, km.jsxs)(km.Fragment, {
                                  children: [(0, km.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, km.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: Hm.name
                                  }), (0, km.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), Hm.params.map(((mm, Um) => (0, km.jsxs)(dm.Fragment, {
                                  children: [Um > 0 && (0, km.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, km.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${Hm.name}-${BD(mm)}`,
                                    children: mm.name
                                  })]
                                }, mm.name))), (0, km.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: Um ? ") => " : ")"
                                }), Um && !Hm.returns && (0, km.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), Hm.returns && Hm.returns.type && (0, km.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!Um && (0, km.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, km.jsx)(IU, {
                                  type: Hm.returns.type
                                })]
                              })]
                            })
                          }

                          function FD(mm) {
                            let {
                              title: Hm,
                              references: Um
                            } = mm;
                            const xm = (0, dm.useContext)(xU);
                            return (0, km.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, km.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: Hm
                              }), Um.map((mm => (0, km.jsx)(Dm.c, {
                                to: nH(xm, vH(mm.pageId), mm.anchor),
                                children: mm.label
                              }, `${mm.pageId}#${mm.anchor}`)))]
                            })
                          }

                          function hD(mm) {
                            var Hm, Um;
                            let {
                              pageId: dm,
                              anchor: xm
                            } = mm;
                            const Am = iA({
                                pageId: dm,
                                anchor: xm
                              }),
                              Dm = null !== (Hm = function() {
                                if (!UD) {
                                  UD = new Map;
                                  const dm = new Set(qH.filter((mm => "callbacks" === mm.layout)).flatMap((mm => tH(mm).sections.map((mm => mm.heading.text)))));
                                  for (const xm of qH)
                                    if (("article" === xm.layout || "snippets" === xm.layout) && "codeApi" === xm.section)
                                      for (const Am of (0, nm.A)(tH(xm)))
                                        for (const {
                                            code: Dm
                                          }
                                          of(0, nm.s)(Am.blocks))
                                          for (const Bm of xD(Dm, dm)) {
                                            const dm = mU().get(Bm);
                                            if (dm) {
                                              var mm, Hm, Um;
                                              const Dm = {
                                                pageId: xm.id,
                                                anchor: null !== (mm = null === (Hm = Am.heading) || void 0 === Hm ? void 0 : Hm.anchor) && void 0 !== mm ? mm : "",
                                                label: null !== (Um = xm.navTitle) && void 0 !== Um ? Um : xm.title
                                              };
                                              AD(UD, iA(dm), Dm, !1)
                                            }
                                          }
                                }
                                return UD
                              }().get(Am)) && void 0 !== Hm ? Hm : [],
                              Bm = null !== (Um = function() {
                                if (!HD) {
                                  HD = new Map;
                                  const mm = vH("changelog");
                                  for (const Hm of tH(mm).sections) {
                                    const Um = new Set(Hm.blocks.flatMap((mm => [...dD(mm)])));
                                    for (const dm of Um) {
                                      const Um = {
                                        pageId: mm.id,
                                        anchor: Hm.heading.anchor,
                                        label: Hm.heading.text
                                      };
                                      AD(HD, dm, Um, !0)
                                    }
                                  }
                                }
                                return HD
                              }().get(Am)) && void 0 !== Um ? Um : [];
                            return 0 === Dm.length && 0 === Bm.length ? null : (0, km.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [Dm.length > 0 && (0, km.jsx)(FD, {
                                title: "Used in",
                                references: Dm
                              }), Bm.length > 0 && (0, km.jsx)(FD, {
                                title: "Changelog",
                                references: Bm
                              })]
                            })
                          }

                          function bD(mm) {
                            let {
                              method: Hm,
                              pageId: Um,
                              anchor: dm,
                              isCallback: xm
                            } = mm;
                            const Am = xm ? void 0 : GH().get(Hm.name),
                              Dm = Hm.description.length > 0 || null === Am || void 0 === Am || !Am.description ? Hm.description : (0, nm.G)(Am.description);
                            return (0, km.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, km.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, km.jsx)(Hd, {
                                  level: 2,
                                  text: Hm.name,
                                  anchor: dm,
                                  className: "DocsCardTitle"
                                }), (0, km.jsx)(sm, {
                                  text: PD(Hm, xm),
                                  label: xm ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, km.jsx)(LD, {
                                method: Hm,
                                isCallback: xm
                              }), Am && null !== Am.deprecation && (0, km.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, km.jsx)("strong", {
                                  children: "Deprecated"
                                }), Am.deprecation && (0, km.jsxs)(km.Fragment, {
                                  children: [": ", (0, km.jsx)(kU, {
                                    text: (Bm = Am.deprecation, (0, fA.t)(Bm, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, fA.l)("`\\w"), (mm => {
                                      let [Hm] = mm;
                                      return mU().has(Hm) ? `\`${Hm}\`` : Hm
                                    })))
                                  })]
                                })]
                              }), Dm.length > 0 && (0, km.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, km.jsx)(Ad, {
                                  blocks: Dm
                                })
                              }), Hm.params.length > 0 && (0, km.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, km.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, km.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: Hm.params.map((mm => (0, km.jsxs)("div", {
                                    id: `${Hm.name}-${BD(mm)}`,
                                    className: "DocsParam",
                                    children: [(0, km.jsxs)("dt", {
                                      children: [(0, km.jsx)("code", {
                                        className: "DocsParamName",
                                        children: mm.name
                                      }), (0, km.jsx)(IU, {
                                        type: mm.type
                                      })]
                                    }), mm.description && (0, km.jsx)("dd", {
                                      children: (0, km.jsx)(kU, {
                                        text: mm.description
                                      })
                                    })]
                                  }, mm.name)))
                                })]
                              }), Hm.returns && (Hm.returns.type || Hm.returns.description.length > 0) && (0, km.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, km.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, km.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [Hm.returns.type && (0, km.jsx)(IU, {
                                    type: Hm.returns.type
                                  }), Hm.returns.description.length > 0 && (0, km.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, km.jsx)(Ad, {
                                      blocks: Hm.returns.description
                                    })
                                  })]
                                })]
                              }), (0, km.jsx)(hD, {
                                pageId: Um,
                                anchor: dm
                              })]
                            });
                            var Bm
                          }

                          function aD(mm) {
                            var Hm;
                            return null !== mm.defaultValue && "undefined" !== mm.defaultValue ? mm.defaultValue : null !== (Hm = mm.example) && void 0 !== Hm ? Hm : "value"
                          }

                          function kD(mm) {
                            let {
                              setting: Hm,
                              pageId: Um,
                              anchor: dm,
                              setterSnippet: xm
                            } = mm;
                            const Am = null === Hm.defaultValue ? null : LU(Hm.defaultValue);
                            return (0, km.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, km.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, km.jsx)(Hd, {
                                  level: 2,
                                  text: Hm.name,
                                  anchor: dm,
                                  className: "DocsCardTitle"
                                }), (0, km.jsx)(sm, {
                                  text: xm(Hm.name, aD(Hm)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, km.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, km.jsxs)("div", {
                                  children: [(0, km.jsx)("dt", {
                                    children: "Type"
                                  }), (0, km.jsx)("dd", {
                                    children: (0, km.jsx)(IU, {
                                      type: Hm.type
                                    })
                                  })]
                                }), null !== Hm.defaultValue && (0, km.jsxs)("div", {
                                  children: [(0, km.jsx)("dt", {
                                    children: "Default"
                                  }), (0, km.jsx)("dd", {
                                    children: (0, km.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [Am && (0, km.jsx)(FU, {
                                        colour: Am
                                      }), Hm.defaultValue]
                                    })
                                  })]
                                }), null !== Hm.example && (0, km.jsxs)("div", {
                                  children: [(0, km.jsx)("dt", {
                                    children: "Example"
                                  }), (0, km.jsx)("dd", {
                                    children: (0, km.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: Hm.example
                                    })
                                  })]
                                })]
                              }), Hm.description.length > 0 && (0, km.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, km.jsx)(Ad, {
                                  blocks: Hm.description
                                })
                              }), (0, km.jsx)(hD, {
                                pageId: Um,
                                anchor: dm
                              })]
                            })
                          }

                          function RD(mm) {
                            let {
                              section: Hm
                            } = mm;
                            return (0, km.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, km.jsx)(Hd, {
                                level: 2,
                                text: Hm.heading.text,
                                anchor: Hm.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, km.jsx)("div", {
                                className: "DocsProse",
                                children: (0, km.jsx)(Ad, {
                                  blocks: Hm.blocks
                                })
                              })]
                            })
                          }

                          function lD(mm) {
                            let {
                              section: Hm
                            } = mm;
                            return (0, km.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, km.jsx)(Hd, {
                                level: Hm.heading.level,
                                text: Hm.heading.text,
                                anchor: Hm.heading.anchor
                              }), (0, km.jsx)(Ad, {
                                blocks: Hm.blocks
                              })]
                            })
                          }
                          var ID = Um(2446);

                          function ND(mm) {
                            let {
                              action: Hm,
                              detail: Um
                            } = mm;
                            return (0, km.jsxs)("div", {
                              className: "DocsActionRow",
                              children: [Hm, (0, km.jsx)("span", {
                                className: "DocsActionDetail",
                                children: Um
                              })]
                            })
                          }

                          function sD(mm) {
                            let {
                              label: Hm,
                              fileName: Um,
                              detail: dm,
                              blob: xm
                            } = mm;
                            return (0, km.jsx)(ND, {
                              action: (0, km.jsxs)("button", {
                                type: "button",
                                className: "DocsActionButton",
                                onClick: () => {
                                  (0, ID.b)(xm(), Um)
                                },
                                "aria-label": `Download ${Um}`,
                                children: [(0, km.jsx)(lm, {
                                  name: "layers"
                                }), (0, km.jsx)("span", {
                                  children: Hm
                                })]
                              }),
                              detail: (0, km.jsxs)(km.Fragment, {
                                children: [(0, km.jsx)("code", {
                                  className: "DocsInlineCode",
                                  children: Um
                                }), dm && (0, km.jsx)("span", {
                                  children: dm
                                })]
                              })
                            })
                          }

                          function pD(mm) {
                            let {
                              title: Hm,
                              downloads: Um
                            } = mm;
                            return (0, km.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, km.jsx)(Hd, {
                                level: 2,
                                text: Hm,
                                anchor: (0, nm.w)(Hm)
                              }), Um.map((mm => (0, km.jsx)(sD, {
                                label: mm.name,
                                fileName: mm.fileName,
                                detail: mm.detail,
                                blob: mm.blob
                              }, mm.fileName)))]
                            })
                          }

                          function MD() {
                            const [mm, Hm] = (0, dm.useState)(null), [xm, Am] = (0, dm.useState)(!1);
                            return (0, dm.useEffect)((() => {
                              let mm = !1;
                              return Um.e(173).then((() => Um(43778))).then((Um => {
                                const dm = Um.getShaderKitDownloads();
                                mm || Hm(dm)
                              })).catch((Hm => {
                                console.error("Could not load the shader pack downloads", Hm), mm || Am(!0)
                              })), () => {
                                mm = !0
                              }
                            }), []), xm ? (0, km.jsx)("p", {
                              className: "DocsEmpty",
                              children: "The downloads couldn't load. Reload the page to try again."
                            }) : mm ? (0, km.jsxs)("div", {
                              className: "DocsSections Layout-article",
                              children: [(0, km.jsx)(pD, {
                                title: "Packs",
                                downloads: mm.packs
                              }), (0, km.jsx)(pD, {
                                title: "Presets",
                                downloads: mm.presets
                              }), (0, km.jsx)(pD, {
                                title: "API files",
                                downloads: mm.apiFiles
                              })]
                            }) : (0, km.jsx)("p", {
                              className: "DocsEmpty",
                              children: "Loading the downloads\u2026"
                            })
                          }
                          var KD = Um(7951);

                          function QD() {
                            return (0, km.jsx)(ND, {
                              action: (0, km.jsxs)(Dm.c, {
                                className: "DocsActionButton",
                                to: KD.f,
                                children: [(0, km.jsx)(lm, {
                                  name: "sparkle"
                                }), (0, km.jsx)("span", {
                                  children: "Browse Shader Packs"
                                })]
                              }),
                              detail: "Try the packs other players have made."
                            })
                          }

                          function qD() {
                            const mm = Vm(),
                              Hm = (0, hx.d)(),
                              [Um, xm] = (0, dm.useState)(Qx),
                              Dm = (0, dm.useMemo)((() => mm.map((mm => mm.name))), [mm]),
                              {
                                filter: Bm,
                                setFilter: Pm,
                                targetName: Lm
                              } = Kx(Dm, Wm),
                              Fm = Bm.trim().toLowerCase(),
                              hm = (0, dm.useMemo)((() => Fm ? mm.filter((mm => [mm.name, mm.file, mm.blocks].some((mm => mm.toLowerCase().includes(Fm))))) : mm), [mm, Fm]);
                            return (0, km.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [(0, km.jsx)(sD, {
                                label: "Texture list",
                                fileName: "BLOCK_TEXTURES.md",
                                detail: "Every name below, its file and its blocks, as a table",
                                blob: () => new Blob([Sm], {
                                  type: "text/markdown"
                                })
                              }), (0, km.jsx)(hd, {
                                className: "DocsFilterBar",
                                value: Bm,
                                placeholder: `Search ${mm.length} textures or the blocks using them\u2026`,
                                label: "Search textures",
                                onChange: mm => {
                                  Pm(mm), xm(Qx)
                                },
                                count: Fm ? {
                                  visible: hm.length,
                                  total: mm.length
                                } : null
                              }), (0, km.jsx)("div", {
                                className: "DocsCatalogueGrid DocsTextureGrid",
                                children: hm.slice(0, Um).map((mm => {
                                  var Um;
                                  const dm = null !== (Um = null === Hm || void 0 === Hm ? void 0 : Hm.getBlockTextureUrl(mm.file)) && void 0 !== Um ? Um : null;
                                  return (0, km.jsxs)("div", {
                                    id: Wm(mm.name),
                                    className: Am()("DocsCatalogueTile", {
                                      Linked: mm.name === Lm
                                    }),
                                    children: [(0, km.jsx)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: dm && (0, km.jsx)(cx, {
                                        src: dm
                                      })
                                    }), (0, km.jsxs)("span", {
                                      className: "DocsCatalogueName",
                                      title: mm.name,
                                      children: [(0, km.jsx)("span", {
                                        className: "DocsTexturePrefix",
                                        children: rm
                                      }), mm.name.slice(rm.length)]
                                    }), (0, km.jsxs)("span", {
                                      className: "DocsTextureFile",
                                      children: [mm.file, mm.frames && ` (${mm.frames})`]
                                    }), mm.blocks && (0, km.jsx)("span", {
                                      className: "DocsTextureBlocks",
                                      children: mm.blocks
                                    }), (0, km.jsx)(sm, {
                                      text: mm.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, mm.name)
                                }))
                              }), hm.length > Um && (0, km.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  xm(hm.length)
                                },
                                children: ["Show all ", hm.length]
                              }), 0 === hm.length && (0, km.jsx)("p", {
                                className: "DocsEmpty",
                                children: "No textures match."
                              })]
                            })
                          }

                          function cD(mm) {
                            let {
                              section: Hm,
                              query: Um
                            } = mm;
                            const {
                              intro: dm
                            } = xH(Hm);
                            return (0, km.jsxs)("section", {
                              className: "DocsWgslGroup",
                              children: [(0, km.jsxs)("div", {
                                className: "DocsProse DocsArticleSection",
                                children: [(0, km.jsx)(Hd, {
                                  level: Hm.heading.level,
                                  text: Hm.heading.text,
                                  anchor: Hm.heading.anchor
                                }), (!Um || AH("", dm, Um)) && (0, km.jsx)(Ad, {
                                  blocks: dm
                                })]
                              }), DH(Hm, Um).map((mm => (0, km.jsxs)("article", {
                                className: "DocsCard DocsWgslCard",
                                children: [(0, km.jsx)(Hd, {
                                  level: 3,
                                  text: mm.heading.text,
                                  anchor: mm.heading.anchor,
                                  className: "DocsCardTitle"
                                }), (0, km.jsx)("div", {
                                  className: "DocsProse DocsCardBody",
                                  children: (0, km.jsx)(Ad, {
                                    blocks: mm.blocks
                                  })
                                })]
                              }, mm.heading.anchor)))]
                            })
                          }
                          const vD = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections",
                            wgsl: "entries"
                          };

                          function XD(mm) {
                            var Hm, Um;
                            return null !== (Hm = null === (Um = mm.cardKind) || void 0 === Um ? void 0 : Um.many) && void 0 !== Hm ? Hm : vD[mm.layout]
                          }

                          function tD(mm, Hm, Um) {
                            return "wgsl" !== mm.layout ? Hm.length : Hm.reduce(((mm, Hm) => mm + DH(Hm, Um).length), 0)
                          }

                          function jD(mm) {
                            let {
                              page: Hm,
                              section: Um,
                              query: dm
                            } = mm;
                            if ("wgsl" === Hm.layout) return (0, km.jsx)(cD, {
                              section: Um,
                              query: dm
                            });
                            if ("methods" === Hm.layout || "callbacks" === Hm.layout) return (0, km.jsx)(bD, {
                              method: ld(Um),
                              pageId: Hm.id,
                              anchor: Um.heading.anchor,
                              isCallback: "callbacks" === Hm.layout
                            });
                            if ("settings" === Hm.layout) {
                              const mm = function(mm) {
                                const Hm = {
                                  name: mm.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const dm of mm.blocks) {
                                  var Um;
                                  if (Rd(dm)) continue;
                                  const mm = "paragraph" === dm.kind ? dm.text.match(Id) : null;
                                  if (!mm) {
                                    Hm.description.push(dm);
                                    continue
                                  }
                                  const xm = null !== (Um = kd(mm[2])) && void 0 !== Um ? Um : mm[2];
                                  "Type" === mm[1] ? Hm.type = xm : "Default" === mm[1] ? Hm.defaultValue = xm : "" !== xm && (Hm.example = xm)
                                }
                                return Hm.type ? Hm : null
                              }(Um);
                              if (mm) return (0, km.jsx)(kD, {
                                setting: mm,
                                pageId: Hm.id,
                                anchor: Um.heading.anchor,
                                setterSnippet: Hm.setterSnippet
                              })
                            }
                            return "snippets" === Hm.layout ? (0, km.jsx)(RD, {
                              section: Um
                            }) : "changelog" === Hm.layout ? (0, km.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, km.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, km.jsx)(Hd, {
                                  level: 2,
                                  text: Um.heading.text,
                                  anchor: Um.heading.anchor
                                })
                              }), (0, km.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, km.jsx)(Ad, {
                                  blocks: Nd(Um.blocks)
                                })
                              })]
                            }) : Hm.gallery ? (0, km.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, km.jsx)(Hd, {
                                level: Um.heading.level,
                                text: Um.heading.text,
                                anchor: Um.heading.anchor
                              }), (0, km.jsx)(sx, {
                                kind: Hm.gallery,
                                content: tH(Hm),
                                blocks: Um.blocks
                              })]
                            }) : (0, km.jsx)(lD, {
                              section: Um
                            })
                          }

                          function ZD(mm) {
                            var Hm, Um, xm;
                            let {
                              page: Am,
                              onTocChange: Dm
                            } = mm;
                            const Bm = tH(Am),
                              [Pm, Lm] = (0, dm.useState)(""),
                              Fm = "article" !== Am.layout,
                              hm = Pd(Am.gallery) ? Am.gallery : null,
                              bm = null !== hm,
                              am = Pm.trim().toLowerCase(),
                              Rm = (0, dm.useRef)(null),
                              lm = (0, dm.useCallback)((mm => {
                                var Hm;
                                null === (Hm = Rm.current) || void 0 === Hm || Hm.preview(mm)
                              }), []),
                              Im = (0, dm.useMemo)((() => {
                                if (!Am.hasParticlePlayground) return [];
                                const mm = Kd(Bm.intro).find((mm => "names" === mm.kind && !mm.names.some((mm => null !== Cd(mm.name)))));
                                return "names" === (null === mm || void 0 === mm ? void 0 : mm.kind) ? mm.names.map((mm => mm.name)) : []
                              }), [Am, Bm]),
                              Nm = (0, dm.useMemo)((() => {
                                if (!Am.hasTextPlayground) return [];
                                const mm = Bm.sections.flatMap((mm => mm.blocks.flatMap((mm => {
                                  var Hm;
                                  return (null !== (Hm = Md(mm)) && void 0 !== Hm ? Hm : []).flatMap((mm => ZU(mm.name) ? [mm.name] : []))
                                }))));
                                return [...new Set(mm)]
                              }), [Am, Bm]),
                              sm = (0, dm.useMemo)((() => am ? Bm.sections.filter((mm => AH(mm.heading.text, mm.blocks, am))) : Bm.sections), [Bm, am]),
                              pm = (0, dm.useMemo)((() => function(mm, Hm) {
                                let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
                                return mm.hasTextureCatalogue ? [] : "wgsl" === mm.layout ? Hm.flatMap((mm => {
                                  const Hm = DH(mm, Um).map((mm => ({
                                    anchor: mm.heading.anchor,
                                    text: mm.heading.text,
                                    level: 3
                                  })));
                                  return [{
                                    anchor: mm.heading.anchor,
                                    text: mm.heading.text,
                                    level: 2
                                  }, ...Hm]
                                })) : "article" !== mm.layout ? Hm.map((mm => ({
                                  anchor: mm.heading.anchor,
                                  text: mm.heading.text,
                                  level: 2
                                }))) : Hm.flatMap((mm => {
                                  const Hm = mm.blocks.flatMap((mm => "heading" === mm.kind && 3 === mm.level ? [{
                                    anchor: mm.anchor,
                                    text: mm.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: mm.heading.anchor,
                                    text: mm.heading.text,
                                    level: 2
                                  }, ...Hm]
                                }))
                              }(Am, sm, am)), [Am, sm, am]),
                              Mm = tD(Am, Bm.sections, ""),
                              Km = null !== (Hm = Am.childPageIds) && void 0 !== Hm ? Hm : Am.cardPageIds;
                            return (0, dm.useEffect)((() => {
                              Dm(pm)
                            }), [pm, Dm]), (0, km.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, km.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, km.jsxs)("h1", {
                                  className: "DocsPageTitle",
                                  children: [Bm.title || Am.title, Am.badge && (0, km.jsx)(KU, {
                                    label: Am.badge.label,
                                    isTitle: !0
                                  })]
                                }), (0, km.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: null !== (Um = null === (xm = Am.badge) || void 0 === xm ? void 0 : xm.note) && void 0 !== Um ? Um : Am.summary
                                }), (0, km.jsx)(Vx, {
                                  page: Am
                                }), Fm && (0, km.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, km.jsxs)("span", {
                                    children: [(0, km.jsx)("strong", {
                                      children: Mm
                                    }), " ", XD(Am)]
                                  })
                                })]
                              }), "" === Am.slug && (0, km.jsx)(Mx, {}), hm && (0, km.jsx)(vx, {
                                kind: hm
                              }, hm), Am.hasParticlePlayground && (0, km.jsx)(xA, {
                                ref: Rm,
                                textures: Im
                              }), !bm && Bm.intro.length > 0 && (0, km.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: Am.gallery ? (0, km.jsx)(bx.Provider, {
                                  value: Am.hasParticlePlayground ? lm : null,
                                  children: (0, km.jsx)(sx, {
                                    kind: Am.gallery,
                                    content: Bm,
                                    blocks: Bm.intro
                                  })
                                }) : (0, km.jsx)(Ad, {
                                  blocks: Nd(Bm.intro)
                                })
                              }), Am.hasShaderPackBrowse && (0, km.jsx)(QD, {}), Am.hasTextPlayground && (0, km.jsx)(pA, {
                                fontAwesomeIcons: Nm
                              }), Am.hasVoicePlayground && (0, km.jsx)(OA, {}), Km && (0, km.jsx)(Mx, {
                                cards: Km.map((mm => ({
                                  pageId: mm
                                }))),
                                label: Am.title
                              }), Am.hasTextureCatalogue && (0, km.jsx)(qD, {}), Am.hasShaderDownloads && (0, km.jsx)(MD, {}), Fm && (0, km.jsx)(hd, {
                                className: "DocsFilterBar",
                                value: Pm,
                                placeholder: `Filter ${Mm} ${XD(Am)}\u2026`,
                                label: `Filter ${XD(Am)}`,
                                onChange: Lm,
                                count: am ? {
                                  visible: tD(Am, sm, am),
                                  total: Mm
                                } : null
                              }), !bm && !Am.hasTextureCatalogue && (0, km.jsxs)("div", {
                                className: `DocsSections Layout-${Am.layout}`,
                                children: [sm.map((mm => (0, km.jsx)(jD, {
                                  page: Am,
                                  section: mm,
                                  query: am
                                }, mm.heading.anchor))), am && 0 === sm.length && (0, km.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", XD(Am), " match \u201c", Pm, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const CD = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function nD(mm) {
                            let {
                              entry: Hm,
                              isActive: Um,
                              onNavigate: dm,
                              label: xm,
                              children: Dm
                            } = mm;
                            return (0, km.jsx)("a", {
                              href: `#${Hm.anchor}`,
                              "aria-label": xm,
                              className: Am()(`Level${Hm.level}`, {
                                Active: Um
                              }),
                              "aria-current": Um ? "location" : void 0,
                              onClick: mm => {
                                mm.preventDefault(), dm(Hm.anchor)
                              },
                              children: Dm
                            })
                          }

                          function oD(mm) {
                            let {
                              toc: Hm,
                              activeAnchor: Um,
                              onNavigate: xm
                            } = mm;
                            const Dm = Math.max(0, Hm.findIndex((mm => mm.anchor === Um))),
                              Bm = (0, dm.useRef)(null),
                              Pm = (0, dm.useRef)(!1);
                            (0, dm.useEffect)((() => {
                              var mm, Um;
                              const dm = null === (mm = Bm.current) || void 0 === mm ? void 0 : mm.closest(".DocsToc"),
                                xm = null === (Um = Bm.current) || void 0 === Um ? void 0 : Um.querySelector(".DocsTimelineNotch.Active");
                              if (!dm || !xm) return;
                              let Am = 0;
                              if (Dm === Hm.length - 1) Am = dm.scrollHeight;
                              else if (Dm > 0) {
                                const mm = dm.getBoundingClientRect(),
                                  Hm = xm.getBoundingClientRect();
                                Am = dm.scrollTop + Hm.top + Hm.height / 2 - (mm.top + dm.clientHeight / 2)
                              }
                              dm.scrollTo({
                                top: Am,
                                behavior: Pm.current ? "smooth" : "auto"
                              }), Pm.current = !0
                            }), [Dm, Hm.length]);
                            const Lm = [];
                            return Hm.forEach(((mm, Hm) => {
                              var Um, dm, xm;
                              const Am = function(mm) {
                                  const Hm = mm.trim().match(CD);
                                  return Hm ? {
                                    day: Hm[1],
                                    month: `${Hm[2]} ${Hm[3]}`
                                  } : null
                                }(mm.text),
                                Dm = null !== (Um = null === Am || void 0 === Am ? void 0 : Am.month) && void 0 !== Um ? Um : null;
                              null !== Dm && (null === (dm = Lm.at(-1)) || void 0 === dm ? void 0 : dm.month) === Dm || Lm.push({
                                month: Dm,
                                entries: []
                              }), Lm.at(-1).entries.push({
                                entry: mm,
                                day: null !== (xm = null === Am || void 0 === Am ? void 0 : Am.day) && void 0 !== xm ? xm : null,
                                index: Hm
                              })
                            })), (0, km.jsx)("ol", {
                              ref: Bm,
                              className: "DocsTimeline",
                              children: Lm.map((mm => {
                                let {
                                  month: Hm,
                                  entries: Um
                                } = mm;
                                return (0, km.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [Hm && (0, km.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: Hm
                                  }), (0, km.jsx)("ol", {
                                    children: Um.map((mm => {
                                      let {
                                        entry: Hm,
                                        day: Um,
                                        index: dm
                                      } = mm;
                                      return (0, km.jsx)("li", {
                                        className: Am()("DocsTimelineNotch", {
                                          Passed: dm < Dm,
                                          Active: dm === Dm
                                        }),
                                        children: (0, km.jsx)(nD, {
                                          entry: Hm,
                                          isActive: dm === Dm,
                                          onNavigate: xm,
                                          label: Hm.text,
                                          children: (0, km.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== Um && void 0 !== Um ? Um : Hm.text
                                          })
                                        })
                                      }, Hm.anchor)
                                    }))
                                  })]
                                }, Um[0].entry.anchor)
                              }))
                            })
                          }

                          function zD(mm) {
                            let {
                              isChangelog: Hm,
                              toc: Um,
                              activeAnchor: dm,
                              onNavigate: xm
                            } = mm;
                            return 0 === Um.length ? null : (0, km.jsxs)(km.Fragment, {
                              children: [(0, km.jsx)("div", {
                                className: "DocsTocTitle",
                                children: Hm ? "Updates" : "On this page"
                              }), Hm ? (0, km.jsx)(oD, {
                                toc: Um,
                                activeAnchor: dm,
                                onNavigate: xm
                              }) : (0, km.jsx)("ul", {
                                children: Um.map((mm => (0, km.jsx)("li", {
                                  children: (0, km.jsx)(nD, {
                                    entry: mm,
                                    isActive: mm.anchor === dm,
                                    onNavigate: xm,
                                    children: mm.text.replace(/`/g, "")
                                  })
                                }, mm.anchor)))
                              })]
                            })
                          }
                          const JD = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section",
                              wgsl: "Section"
                            },
                            uD = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            TD = 20,
                            eD = 10,
                            SD = 40,
                            rD = 120,
                            gD = new Map;

                          function yD(mm) {
                            if (mm.hasTextureCatalogue) return Vm().map((Hm => ({
                              page: mm,
                              anchor: Wm(Hm.name),
                              title: Hm.name,
                              kind: "Texture",
                              text: Hm.blocks,
                              listedUnder: mm.title
                            })));
                            const Hm = mm.gallery;
                            if (!Hm) return [];
                            if (Pd(Hm)) return function(mm) {
                              return Fd(mm).entries.map((mm => mm.name))
                            }(Hm).map((Um => ({
                              page: mm,
                              anchor: qd(Hm, Um),
                              title: Um,
                              kind: uD[Hm],
                              text: "",
                              listedUnder: mm.title
                            })));
                            const Um = tH(mm);
                            return (0, nm.A)(Um).flatMap((dm => {
                              const xm = dm.heading ? `${mm.title} \u203a ${dm.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : mm.title;
                              return vd(Hm, Um, dm.blocks).flatMap((Um => "names" !== Um.kind ? [] : Um.names.map((dm => {
                                const Am = Um.isSongs ? "Song" : uD[Hm];
                                return {
                                  page: mm,
                                  anchor: dm.anchor,
                                  title: dm.name,
                                  kind: Am,
                                  text: "",
                                  listedUnder: xm
                                }
                              }))))
                            }))
                          }

                          function ED(mm) {
                            return mm.filter((mm => "paragraph" === mm.kind)).map(nm.p).join(" ").replace(/[`*]/g, "")
                          }

                          function VD(mm) {
                            return tH(mm).sections.flatMap((Hm => xH(Hm).cards.map((Hm => {
                              var Um, dm;
                              return {
                                page: mm,
                                anchor: Hm.heading.anchor,
                                title: Hm.heading.text,
                                kind: null !== (Um = null === (dm = mm.cardKind) || void 0 === dm ? void 0 : dm.one) && void 0 !== Um ? Um : "Section",
                                text: ED(Hm.blocks)
                              }
                            }))))
                          }

                          function WD(mm, Hm, Um) {
                            const dm = mm.title.toLowerCase();
                            let xm = 0;
                            if (dm === Hm) xm = 100;
                            else if (dm.startsWith(Hm)) xm = 80;
                            else if (dm.includes(Hm)) xm = 60;
                            else if (Um.every((mm => dm.includes(mm)))) xm = 45;
                            else {
                              if (!mm.text.toLowerCase().includes(Hm)) return 0;
                              xm = 20
                            }
                            return xm - Math.min(dm.length / 10, 9) + ("Page" === mm.kind ? 8 : "Method" === mm.kind ? 3 : 0) - (mm.listedUnder ? TD : 0)
                          }

                          function OD(mm, Hm) {
                            const Um = mm.toLowerCase().indexOf(Hm),
                              dm = Math.max(0, Um - rD / 3);
                            return `${dm>0?"\u2026":""}${mm.slice(dm,dm+rD)}${dm+rD<mm.length?"\u2026":""}`
                          }

                          function fD(mm) {
                            let {
                              text: Hm,
                              query: Um
                            } = mm;
                            const dm = Um ? Hm.toLowerCase().indexOf(Um) : -1;
                            return -1 === dm ? (0, km.jsx)(km.Fragment, {
                              children: Hm
                            }) : (0, km.jsxs)(km.Fragment, {
                              children: [Hm.slice(0, dm), (0, km.jsx)("mark", {
                                children: Hm.slice(dm, dm + Um.length)
                              }), Hm.slice(dm + Um.length)]
                            })
                          }

                          function GD(mm) {
                            let {
                              basePath: Hm,
                              section: Um,
                              onClose: xm
                            } = mm;
                            const Dm = (0, Bm.t)(),
                              [Pm, Lm] = (0, dm.useState)(""),
                              [Fm, hm] = (0, dm.useState)(0),
                              bm = (0, dm.useRef)(null),
                              am = (0, dm.useRef)(null),
                              Rm = Pm.trim().toLowerCase(),
                              Im = (0, dm.useMemo)((() => {
                                const mm = function(mm) {
                                  let Hm = gD.get(mm);
                                  Hm || (Hm = qH.filter((Hm => Hm.section === mm)).flatMap((mm => {
                                    const Hm = tH(mm),
                                      Um = {
                                        page: mm,
                                        anchor: "",
                                        title: mm.title,
                                        kind: "Page",
                                        text: mm.summary
                                      };
                                    if (mm.hasTextureCatalogue) return [Um, ...yD(mm)];
                                    if ("wgsl" === mm.layout) return [Um, ...Hm.sections.map((Hm => ({
                                      page: mm,
                                      anchor: Hm.heading.anchor,
                                      title: Hm.heading.text,
                                      kind: "Section",
                                      text: ""
                                    }))), ...VD(mm)];
                                    const dm = Hm.sections.flatMap((Hm => {
                                      const Um = {
                                          page: mm,
                                          anchor: Hm.heading.anchor,
                                          title: Hm.heading.text.replace(/`/g, ""),
                                          kind: JD[mm.layout],
                                          text: ED(Hm.blocks)
                                        },
                                        dm = Hm.blocks.flatMap((Hm => "article" === mm.layout && "heading" === Hm.kind && 3 === Hm.level ? [{
                                          page: mm,
                                          anchor: Hm.anchor,
                                          title: Hm.text.replace(/`/g, ""),
                                          kind: "Section",
                                          text: Um.title
                                        }] : []));
                                      return [Um, ...dm]
                                    }));
                                    return [Um, ...dm, ...yD(mm)]
                                  })), gD.set(mm, Hm));
                                  return Hm
                                }(Um);
                                if (!Rm) return mm.filter((mm => "Page" === mm.kind));
                                const Hm = Rm.split(/\s+/);
                                let dm = 0;
                                return mm.map((mm => ({
                                  entry: mm,
                                  score: WD(mm, Rm, Hm)
                                }))).filter((mm => mm.score > 0)).sort(((mm, Hm) => Hm.score - mm.score)).filter((mm => !mm.entry.listedUnder || (dm++, dm <= eD))).slice(0, SD).map((mm => mm.entry))
                              }), [Rm, Um]);
                            (0, dm.useEffect)((() => {
                              hm(0)
                            }), [Rm]), (0, dm.useEffect)((() => {
                              const mm = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === mm || void 0 === mm || mm.focus()
                              }
                            }), []), (0, dm.useEffect)((() => {
                              var mm, Hm;
                              null === (mm = bm.current) || void 0 === mm || null === (Hm = mm.querySelector(".Active")) || void 0 === Hm || Hm.scrollIntoView({
                                block: "nearest"
                              })
                            }), [Fm]);
                            const Nm = mm => {
                              Dm(nH(Hm, mm.page, mm.anchor)), xm()
                            };
                            return (0, km.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: mm => {
                                mm.target === mm.currentTarget && xm()
                              },
                              children: (0, km.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: mm => {
                                  mm.target !== am.current && mm.preventDefault()
                                },
                                onKeyDown: mm => {
                                  if ("Escape" === mm.key) xm();
                                  else if ("Tab" === mm.key) {
                                    var Hm;
                                    mm.preventDefault(), null === (Hm = am.current) || void 0 === Hm || Hm.focus()
                                  }
                                },
                                children: [(0, km.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, km.jsx)(lm, {
                                    name: "magnifying-glass"
                                  }), (0, km.jsx)("input", {
                                    ref: am,
                                    autoFocus: !0,
                                    value: Pm,
                                    placeholder: rx[Um].searchPlaceholder,
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": Im.length > 0 ? `DocsSearchResult-${Fm}` : void 0,
                                    onChange: mm => {
                                      Lm(mm.target.value)
                                    },
                                    onKeyDown: mm => {
                                      if ("ArrowDown" === mm.key || "ArrowUp" === mm.key) {
                                        mm.preventDefault();
                                        const Hm = "ArrowDown" === mm.key ? 1 : -1;
                                        hm((Fm + Hm + Im.length) % Math.max(Im.length, 1))
                                      } else "Enter" === mm.key && Im[Fm] && Nm(Im[Fm])
                                    }
                                  }), (0, km.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, km.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: bm,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!Rm && (0, km.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), Im.map(((mm, Hm) => {
                                    var Um;
                                    return (0, km.jsxs)("li", {
                                      id: `DocsSearchResult-${Hm}`,
                                      role: "option",
                                      "aria-selected": Hm === Fm,
                                      className: Am()("DocsSearchResult", {
                                        Active: Hm === Fm
                                      }),
                                      onMouseMove: () => {
                                        hm(Hm)
                                      },
                                      onClick: () => {
                                        Nm(mm)
                                      },
                                      children: [(0, km.jsx)(lm, {
                                        name: mm.page.icon
                                      }), (0, km.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, km.jsxs)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: [(0, km.jsx)(fD, {
                                            text: mm.title,
                                            query: Rm
                                          }), "Page" === mm.kind && mm.page.badge && (0, km.jsx)(KU, {
                                            label: mm.page.badge.label
                                          })]
                                        }), mm.text && (0, km.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, km.jsx)(fD, {
                                            text: OD(mm.text, Rm),
                                            query: Rm
                                          })
                                        })]
                                      }), (0, km.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === mm.kind ? "Page" : null !== (Um = mm.listedUnder) && void 0 !== Um ? Um : `${mm.kind} \xb7 ${mm.page.title}`
                                      })]
                                    }, `${mm.page.id}#${mm.anchor}`)
                                  })), Rm && 0 === Im.length && (0, km.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", Pm, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function wD(mm, Hm) {
                            if (Hm < 10) return `${mm.toFixed(1)}s`;
                            const Um = Math.floor(mm);
                            return `${Math.floor(Um/60)}:${String(Um%60).padStart(2,"0")}`
                          }

                          function YD() {
                            const mm = xx((mm => mm.track)),
                              Hm = xx((mm => mm.volume)),
                              [Um, xm] = (0, dm.useState)(0),
                              Dm = (0, dm.useRef)(Od);
                            if ((0, dm.useEffect)((() => {
                                if (!mm) return;
                                if (xm(Px()), "playing" !== mm.status) return;
                                let Hm = 0;
                                const Um = () => {
                                  xm(Px()), Hm = requestAnimationFrame(Um)
                                };
                                return Hm = requestAnimationFrame(Um), () => {
                                  cancelAnimationFrame(Hm)
                                }
                              }), [mm]), !mm) return null;
                            const Bm = "paused" !== mm.status,
                              Pm = Math.min(Um, mm.duration);
                            return (0, km.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, km.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, km.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": Bm ? `Pause ${mm.name}` : `Play ${mm.name}`,
                                  onClick: Bx,
                                  children: (0, km.jsx)(lm, {
                                    name: Bm ? "pause" : "play"
                                  })
                                }), (0, km.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, km.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, km.jsx)("code", {
                                      children: mm.name
                                    }), (0, km.jsx)("span", {
                                      children: mm.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, km.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, km.jsx)("span", {
                                      children: wD(Pm, mm.duration)
                                    }), (0, km.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: mm.duration || 1,
                                      step: .01,
                                      value: Pm,
                                      disabled: 0 === mm.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${wD(Pm,mm.duration)} of ${wD(mm.duration,mm.duration)}`,
                                      onChange: mm => {
                                        const Hm = Number(mm.target.value);
                                        ! function(mm) {
                                          var Hm;
                                          mx = mm, null === (Hm = wd) || void 0 === Hm || Hm.seek(mm)
                                        }(Hm), xm(Hm)
                                      }
                                    }), (0, km.jsx)("span", {
                                      children: mm.duration > 0 ? wD(mm.duration, mm.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, km.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, km.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === Hm ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === Hm ? Lx(Dm.current) : (Dm.current = Hm, Lx(0))
                                    },
                                    children: (0, km.jsx)(lm, {
                                      name: "volume",
                                      className: Am()({
                                        Muted: 0 === Hm
                                      })
                                    })
                                  }), (0, km.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: Hm,
                                    "aria-label": "Volume",
                                    onChange: mm => {
                                      Lx(Number(mm.target.value))
                                    }
                                  })]
                                }), (0, km.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var Hm;
                                    null === (Hm = document.querySelector(`[data-docs-track="${CSS.escape(fd(mm.name,mm.isSong))}"]`)) || void 0 === Hm || Hm.focus(), Fx()
                                  },
                                  children: (0, km.jsx)(lm, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var iD = Um(25);
                          const mB = "docsTheme",
                            HB = window.matchMedia("(prefers-color-scheme: light)");

                          function UB(mm) {
                            let {
                              theme: Hm,
                              onChange: Um
                            } = mm;
                            const dm = "dark" === Hm ? "light" : "dark";
                            return (0, km.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${dm} theme`,
                              title: `Switch to ${dm} theme`,
                              onClick: () => {
                                Um(dm)
                              },
                              children: (0, km.jsx)(lm, {
                                name: "dark" === Hm ? "moon" : "sun"
                              })
                            })
                          }
                          const dB = "https://github.com/Bloxdy/code-api",
                            xB = "https://discord.gg/playbloxd",
                            AB = 180,
                            DB = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function BB(mm) {
                            let {
                              basePath: Hm,
                              activePage: Um,
                              embedded: dm,
                              onNavigate: xm
                            } = mm;
                            return (0, km.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: gx(Um.section, dm).map((mm => (0, km.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, km.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: mm.title
                                }), mm.links.map((mm => {
                                  var dm;
                                  let {
                                    pageId: Bm,
                                    label: Pm
                                  } = mm;
                                  const Lm = vH(Bm);
                                  return (0, km.jsxs)(Dm.c, {
                                    to: nH(Hm, Lm),
                                    className: Am()("DocsNavLink", {
                                      Active: Lm.id === Um.id
                                    }),
                                    "aria-current": Lm.id === Um.id ? "page" : void 0,
                                    onClick: xm,
                                    children: [(0, km.jsx)(lm, {
                                      name: Lm.icon
                                    }), (0, km.jsxs)("span", {
                                      children: [null !== (dm = null !== Pm && void 0 !== Pm ? Pm : Lm.navTitle) && void 0 !== dm ? dm : Lm.title, Lm.badge && (0, km.jsx)(KU, {
                                        label: Lm.badge.label
                                      })]
                                    })]
                                  }, Lm.id)
                                }))]
                              }, mm.key)))
                            })
                          }

                          function PB(mm) {
                            let {
                              basePath: Hm,
                              page: Um
                            } = mm;
                            const dm = (xm = Um.section, cH.filter((mm => mm.section === xm)).flatMap((mm => mm.pageIds)));
                            var xm;
                            const Am = dm.indexOf(Um.id),
                              Bm = Am > 0 ? vH(dm[Am - 1]) : null,
                              Pm = Am < dm.length - 1 ? vH(dm[Am + 1]) : null;
                            return (0, km.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [Bm ? (0, km.jsxs)(Dm.c, {
                                className: "DocsPagerLink Previous",
                                to: nH(Hm, Bm),
                                children: [(0, km.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, km.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: Bm.title
                                })]
                              }) : (0, km.jsx)("span", {}), Pm && (0, km.jsxs)(Dm.c, {
                                className: "DocsPagerLink Next",
                                to: nH(Hm, Pm),
                                children: [(0, km.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, km.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: Pm.title
                                })]
                              })]
                            })
                          }

                          function LB(mm) {
                            let {
                              basePath: Hm,
                              embedded: Um = !1
                            } = mm;
                            const {
                              pageSlug: xm = "",
                              subPageSlug: Lm
                            } = (0, Bm.A)(), Fm = (0, Bm.q)(), hm = (0, Bm.t)(), bm = (am = Lm ? `${xm}/${Lm}` : xm, qH.find((mm => mm.slug === am)));
                            var am;
                            const [Rm, Im] = function() {
                              const [mm, Hm] = (0, dm.useState)((() => {
                                const mm = iD.f.getItem(mB);
                                return "dark" === mm || "light" === mm ? mm : null
                              })), [Um, xm] = (0, dm.useState)(HB.matches ? "light" : "dark");
                              return (0, dm.useEffect)((() => {
                                const mm = () => {
                                  xm(HB.matches ? "light" : "dark")
                                };
                                return HB.addEventListener("change", mm), () => {
                                  HB.removeEventListener("change", mm)
                                }
                              }), []), [null !== mm && void 0 !== mm ? mm : Um, mm => {
                                iD.f.setItem(mB, mm), Hm(mm)
                              }]
                            }(), [Nm, sm] = (0, dm.useState)(null), [pm, Mm] = (0, dm.useState)(!1), [Km, Qm] = (0, dm.useState)(!1), [qm, cm] = (0, dm.useState)([]), Xm = function(mm, Hm) {
                              const [Um, xm] = (0, dm.useState)("");
                              return (0, dm.useEffect)((() => {
                                if (!Hm) return;
                                let Um = 0;
                                const dm = () => {
                                    var dm, Am;
                                    Um = 0;
                                    const Dm = Hm.getBoundingClientRect().top + AB;
                                    let Bm = null !== (dm = null === (Am = mm[0]) || void 0 === Am ? void 0 : Am.anchor) && void 0 !== dm ? dm : "";
                                    for (const Hm of mm) {
                                      const mm = document.getElementById(Hm.anchor);
                                      mm && mm.getBoundingClientRect().top <= Dm && (Bm = Hm.anchor)
                                    }
                                    Hm.scrollTop + Hm.clientHeight >= Hm.scrollHeight - 2 && Hm.scrollTop > 0 && mm.length > 0 && (Bm = mm[mm.length - 1].anchor), xm(Bm)
                                  },
                                  Am = () => {
                                    Um || (Um = requestAnimationFrame(dm))
                                  };
                                return dm(), Hm.addEventListener("scroll", Am, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(Um), Hm.removeEventListener("scroll", Am)
                                }
                              }), [mm, Hm]), Um
                            }(qm, Nm), tm = "" === xm && Fm.hash ? function(mm) {
                              const Hm = (0, nm.v)(mm);
                              if (jH(vH("welcome"), Hm)) return null;
                              const Um = Object.hasOwn(CH, Hm) ? CH[Hm] : null;
                              if (Um) return {
                                page: vH(Um.pageId),
                                anchor: Um.anchor
                              };
                              const dm = vH("readme");
                              return jH(dm, Hm) ? {
                                page: dm,
                                anchor: Hm
                              } : ZH(`#${Hm}`)
                            }(Fm.hash) : null;
                            (0, dm.useEffect)((() => (Pm.d.set({
                              musicOnFromPage: !1
                            }), () => {
                              Pm.d.set({
                                musicOnFromPage: !0
                              }), Fx()
                            })), []), (0, dm.useEffect)((() => {
                              const mm = mm => {
                                const Hm = mm.target;
                                if (Hm.closest(".DocsTextDialog")) return;
                                const Um = Hm.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(Hm.tagName);
                                "k" === mm.key && (mm.metaKey || mm.ctrlKey) || "/" === mm.key && !Um ? (mm.preventDefault(), Qm(!0)) : "Escape" === mm.key && Mm(!1)
                              };
                              return window.addEventListener("keydown", mm), () => {
                                window.removeEventListener("keydown", mm)
                              }
                            }), []);
                            const jm = (0, dm.useRef)(null);
                            (0, dm.useLayoutEffect)((() => {
                              var mm, Hm;
                              if (!Nm) return;
                              const Um = jm.current === Fm.pathname;
                              jm.current = Fm.pathname;
                              const dm = (0, nm.v)(Fm.hash),
                                xm = dm ? document.getElementById(dm) : null;
                              if (null === (mm = Nm.querySelector(".DocsTargeted")) || void 0 === mm || mm.classList.remove("DocsTargeted"), null === xm || void 0 === xm || null === (Hm = xm.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === Hm || Hm.classList.add("DocsTargeted"), xm) {
                                var Am;
                                const mm = xm.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (Am = xm.closest(".DocsChangelogEntry")) && void 0 !== Am ? Am : xm).scrollIntoView({
                                  block: mm ? "center" : "start",
                                  behavior: Um ? "smooth" : "auto"
                                })
                              } else Um || Nm.scrollTo({
                                top: 0
                              })
                            }), [Nm, Fm.pathname, Fm.hash, Fm.key]);
                            const Zm = (0, dm.useCallback)((() => {
                                Mm(!1)
                              }), []),
                              Cm = (0, dm.useCallback)((mm => {
                                hm({
                                  hash: mm
                                })
                              }), [hm]);
                            if (tm) return (0, km.jsx)(Bm.c, {
                              replace: !0,
                              to: nH(Hm, tm.page, tm.anchor)
                            });
                            if (!bm) return (0, km.jsx)(Bm.c, {
                              replace: !0,
                              to: Hm
                            });
                            const om = Um ? "div" : "main",
                              zm = rx[bm.section];
                            return (0, km.jsx)(xU.Provider, {
                              value: Hm,
                              children: (0, km.jsx)(DU.Provider, {
                                value: Nm,
                                children: (0, km.jsxs)("div", {
                                  ref: sm,
                                  className: Am()("DocsSite", {
                                    Embedded: Um,
                                    NavOpen: pm
                                  }),
                                  "data-theme": Rm,
                                  children: [(0, km.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, km.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": pm ? "Close menu" : "Open menu",
                                      "aria-expanded": pm,
                                      onClick: () => {
                                        Mm(!pm)
                                      },
                                      children: (0, km.jsx)(lm, {
                                        name: pm ? "cross" : "menu"
                                      })
                                    }), (0, km.jsxs)(Dm.c, {
                                      to: nH(Hm, vH(zm.landingPageId)),
                                      className: "DocsBrand",
                                      children: [(0, km.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, km.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, km.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: zm.name
                                      })]
                                    }), (0, km.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        Qm(!0)
                                      },
                                      children: [(0, km.jsx)(lm, {
                                        name: "magnifying-glass"
                                      }), (0, km.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, km.jsxs)("kbd", {
                                        children: [DB ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, km.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, km.jsxs)("a", {
                                        href: xB,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, km.jsx)(lm, {
                                          name: "discord"
                                        }), (0, km.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), "codeApi" === bm.section && (0, km.jsxs)("a", {
                                        href: dB,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, km.jsx)(lm, {
                                          name: "external-link"
                                        }), (0, km.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !Um && (0, km.jsxs)(Dm.c, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, km.jsx)(lm, {
                                          name: "play"
                                        }), (0, km.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, km.jsx)(UB, {
                                        theme: Rm,
                                        onChange: Im
                                      })]
                                    })]
                                  }), (0, km.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, km.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, km.jsx)(BB, {
                                        basePath: Hm,
                                        activePage: bm,
                                        embedded: Um,
                                        onNavigate: Zm
                                      })
                                    }), (0, km.jsx)("div", {
                                      className: "DocsNavScrim",
                                      "data-click-sound": "off",
                                      onClick: Zm
                                    }), (0, km.jsxs)(om, {
                                      className: "DocsMain",
                                      children: [(0, km.jsx)(AU.Provider, {
                                        value: bm.section,
                                        children: (0, km.jsx)(ZD, {
                                          page: bm,
                                          onTocChange: cm
                                        }, bm.id)
                                      }), (0, km.jsx)(PB, {
                                        basePath: Hm,
                                        page: bm
                                      })]
                                    }), (0, km.jsx)("aside", {
                                      className: Am()("DocsToc", {
                                        Timeline: "changelog" === bm.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, km.jsx)(zD, {
                                        isChangelog: "changelog" === bm.layout,
                                        toc: qm,
                                        activeAnchor: Xm,
                                        onNavigate: Cm
                                      })
                                    })]
                                  }), (0, km.jsx)(YD, {}), Km && (0, km.jsx)(GD, {
                                    basePath: Hm,
                                    section: bm.section,
                                    onClose: () => {
                                      Qm(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 8595: (mm, Hm, Um) => {
                          Um.d(Hm, {
                            d: () => Am
                          });
                          var dm = Um(50);
                          let xm = null;

                          function Am() {
                            const [mm, Hm] = (0, dm.useState)(null);
                            return (0, dm.useEffect)((() => {
                              let mm = !1;
                              return xm ??= Promise.all([Um.e(102), Um.e(104), Um.e(103), Um.e(105), Um.e(101), Um.e(39), Um.e(179)]).then((() => Um(43769))), xm.then((Um => {
                                mm || Hm(Um)
                              }), (mm => {
                                console.error("Could not load the default textures", mm), xm = null
                              })), () => {
                                mm = !0
                              }
                            }), []), mm
                          }
                        }, 8647: (mm, Hm, Um) => {
                          Um.d(Hm, {
                            b: () => Fm,
                            c: () => hm
                          });
                          var dm = Um(8652),
                            xm = Um(14);
                          const Am = .25,
                            Dm = .85,
                            Bm = .02,
                            Pm = .01;

                          function Lm(mm, Hm, Um, dm, xm, Am, Bm) {
                            const {
                              waveform: Pm,
                              pitchHz: Lm,
                              attackMs: Fm,
                              releaseMs: hm,
                              lowpassHz: bm
                            } = Um, am = xm + dm.durationMs / 1e3, km = Lm * 2 ** (dm.semitones / 12), Rm = mm.createOscillator();
                            Rm.type = Pm, Rm.frequency.setValueAtTime(km, xm), Rm.frequency.exponentialRampToValueAtTime(km * 2 ** (dm.glideSemitones / 12), am);
                            const lm = xm + Math.min(Fm, dm.durationMs) / 1e3,
                              Im = mm.createGain();
                            Im.gain.setValueAtTime(0, xm), Im.gain.linearRampToValueAtTime(Am, lm), Im.gain.linearRampToValueAtTime(Am * Dm, Math.max(lm, am - hm / 1e3)), Im.gain.linearRampToValueAtTime(0, am);
                            const Nm = [Rm];
                            if (null !== bm) {
                              const Hm = mm.createBiquadFilter();
                              Hm.type = "lowpass", Hm.frequency.value = bm, Nm.push(Hm)
                            }
                            Nm.push(Im, Hm);
                            for (let Dm = 1; Dm < Nm.length; Dm++) Nm[Dm - 1].connect(Nm[Dm]);
                            return Rm.onended = () => {
                              for (const mm of Nm.slice(0, -1)) mm.disconnect();
                              Bm()
                            }, Rm.start(xm), Rm.stop(am), Rm
                          }

                          function Fm(mm, Hm, Um, dm, xm, Dm) {
                            if (0 === dm.length) return Dm(), () => {};
                            const Fm = Am * Um.volume * xm,
                              hm = mm.createGain();
                            hm.connect(Hm);
                            const bm = mm.currentTime + Bm,
                              am = new Set;
                            for (const Am of dm) {
                              const Hm = Lm(mm, hm, Um, Am, bm + Am.atMs / 1e3, Fm * Am.level, (() => {
                                am.delete(Hm), 0 === am.size && (hm.disconnect(), Dm())
                              }));
                              am.add(Hm)
                            }
                            return () => {
                              const Hm = mm.currentTime;
                              hm.gain.setTargetAtTime(0, Hm, Pm);
                              for (const mm of am) try {
                                mm.stop(Hm + 5 * Pm)
                              } catch {}
                            }
                          }

                          function hm(mm, Hm) {
                            var Um;
                            const Am = dm.Howler.ctx,
                              Dm = dm.Howler.masterGain;
                            if (!Am || !Dm || !xm.d.get("soundOnFromAd")) return () => {};
                            const Bm = dm.Howler;
                            return null === (Um = Bm._autoResume) || void 0 === Um || Um.call(Bm), Fm(Am, Dm, mm, Hm, xm.d.get("soundVolume"), (() => {
                              var mm;
                              null === (mm = Bm._autoSuspend) || void 0 === mm || mm.call(Bm)
                            }))
                          }
                        }, 8601: (mm, Hm, Um) => {
                          Um.d(Hm, {
                            e: () => Bm,
                            h: () => xm,
                            k: () => Pm,
                            m: () => Dm,
                            p: () => Am
                          });
                          var dm = Um(2101);
                          const xm = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            Am = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            Dm = `${dm.i} lists every page of the Bloxd Code API docs.`;

                          function Bm(mm, Hm) {
                            return `${mm.url}${encodeURIComponent(Hm.toWellFormed())}`
                          }

                          function Pm(mm) {
                            const Hm = Bm(xm, mm);
                            return Hm.length <= 3e4 ? {
                              url: Hm,
                              sendsPrompt: !0
                            } : {
                              url: new URL(xm.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 8607: (mm, Hm, Um) => {
                          function dm(mm) {
                            return `#${[0,1,2].map((Hm=>Math.round(Math.min(255,Math.max(0,mm[Hm]))).toString(16).padStart(2,"0"))).join("")}`
                          }

                          function xm(mm) {
                            return [parseInt(mm.slice(1, 3), 16), parseInt(mm.slice(3, 5), 16), parseInt(mm.slice(5, 7), 16)]
                          }
                          Um.d(Hm, {
                            d: () => xm,
                            h: () => dm
                          })
                        }, 8652: (mm, Hm, Um) => {
                          Um.r(Hm), Um.d(Hm, {
                            Howl: () => xm.Howl,
                            Howler: () => xm.Howler,
                            howlerOutput: () => Pm,
                            howlerResumed: () => Qm,
                            musicOutput: () => pm,
                            readyAudioContext: () => cm,
                            resumeHowler: () => Km,
                            whenAudioOutput: () => lm
                          });
                          var dm, xm = Um(8656),
                            Am = Um(1147),
                            Dm = Um(7851);
                          const Bm = xm.Howler,
                            Pm = Bm;

                          function Lm() {
                            var mm, Hm;
                            if (Bm.ctx || !Bm.usingWebAudio || "undefined" === typeof AudioContext || !(0, Dm.i)()) return;
                            const Um = navigator.audioSession;
                            let dm;
                            "auto" === (null === Um || void 0 === Um ? void 0 : Um.type) && (Um.type = "ambient");
                            try {
                              dm = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const xm = dm.createGain();
                            xm.gain.setValueAtTime(Bm._muted ? 0 : null !== (mm = Bm._volume) && void 0 !== mm ? mm : 1, dm.currentTime), xm.connect(dm.destination), Bm.ctx = dm, Bm.masterGain = xm, null === (Hm = Bm._setup) || void 0 === Hm || Hm.call(Bm)
                          }
                          Bm._mobileUnloaded = !0;
                          const Fm = Bm.volume.bind(xm.Howler);
                          Bm.volume = function() {
                            return Lm(), Fm(...arguments)
                          };
                          const hm = Bm.mute.bind(xm.Howler);
                          Bm.mute = mm => (Lm(), hm(mm));
                          const bm = xm.Howl.prototype,
                            am = bm.init;
                          bm.init = function(mm) {
                            return Lm(), am.call(this, mm)
                          };
                          let km = [];
                          const Rm = Bm._setup;

                          function lm(mm) {
                            Bm.ctx && Bm.masterGain ? mm() : km.push(mm)
                          }

                          function Im() {
                            for (; Bm._html5AudioPool.length < Bm.html5PoolSize;) {
                              const mm = new Audio;
                              mm._unlocked = !0, Bm._releaseHtml5Audio(mm)
                            }
                            for (const Hm of Bm._howls)
                              if (!Hm._webAudio)
                                for (const Um of Hm._getSoundIds()) {
                                  var mm;
                                  const dm = null === (mm = Hm._soundById(Um)) || void 0 === mm ? void 0 : mm._node;
                                  dm && !dm._unlocked && (dm._unlocked = !0, dm.load())
                                }
                          }
                          Bm._setup = function() {
                            if (null === Rm || void 0 === Rm || Rm.call(this), Bm.ctx && Bm.masterGain && km.length > 0) {
                              const Hm = km;
                              km = [];
                              for (const Um of Hm) try {
                                Um()
                              } catch (mm) {
                                console.error("Audio output waiter failed", mm)
                              }
                            }
                          }, (0, Dm.i)() && (Bm._unlockAudio = () => {
                            const mm = Bm.ctx;
                            if (Bm._audioUnlocked || !mm) return;
                            Bm.autoUnlock = !1;
                            const Hm = mm.createBuffer(1, 1, 22050);
                            Bm._scratchBuffer = Hm;
                            const Um = new AbortController;
                            let dm = "afterPaint";
                            const xm = () => {
                                var dm;
                                if (Bm._audioUnlocked) return;
                                null === (dm = Bm._autoResume) || void 0 === dm || dm.call(Bm);
                                const xm = mm.createBufferSource();
                                xm.buffer = Hm, xm.connect(mm.destination), xm.start(0), mm.resume().catch((() => {})), xm.onended = () => {
                                  xm.disconnect(0), Bm._audioUnlocked = !0, Um.abort();
                                  for (const mm of Bm._howls) mm._emit("unlock")
                                }
                              },
                              Pm = () => {
                                Im(), xm()
                              },
                              Lm = Hm => {
                                if (Im(), "inTap" === dm) {
                                  if ("running" === mm.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), xm()
                                } else "afterPaint" === dm && (dm = "queued", (0, Am.e)(Hm.timeStamp, (() => {
                                  dm = "inTap", xm()
                                })))
                              };
                            for (const Am of ["touchstart", "touchend"]) document.addEventListener(Am, Pm, {
                              capture: !0,
                              signal: Um.signal
                            });
                            for (const Am of Dm.c) document.addEventListener(Am, Lm, {
                              capture: !0,
                              signal: Um.signal
                            })
                          });
                          let Nm = 0;
                          const sm = null === (dm = Bm._autoSuspend) || void 0 === dm ? void 0 : dm.bind(xm.Howler);

                          function pm() {
                            cm();
                            const {
                              ctx: mm,
                              masterGain: Hm
                            } = Bm;
                            return mm && Hm ? {
                              ctx: mm,
                              destination: Hm,
                              holdAwake: mm => {
                                var Hm, Um;
                                (Nm += mm ? 1 : -1, mm) ? null === (Hm = Bm._autoResume) || void 0 === Hm || Hm.call(Bm): null === (Um = Bm._autoSuspend) || void 0 === Um || Um.call(Bm)
                              },
                              sleep: () => {
                                var Hm;
                                if (Nm > 0 || "suspending" === Bm.state || "running" !== mm.state) return;
                                Mm(), null === (Hm = Bm._autoSuspend) || void 0 === Hm || Hm.call(Bm);
                                const Um = Bm._suspendTimer;
                                if (null === Um || void 0 === Um) return;
                                clearTimeout(Um), Bm._suspendTimer = null, Bm.state = "suspending";
                                const dm = () => {
                                  var mm, Hm;
                                  (Bm.state = "suspended", Bm._resumeAfterSuspend) && (delete Bm._resumeAfterSuspend, null === (mm = Bm._autoResume) || void 0 === mm || mm.call(Bm), null === (Hm = Bm._autoSuspend) || void 0 === Hm || Hm.call(Bm))
                                };
                                mm.suspend().then(dm, dm)
                              },
                              wake: Km
                            } : null
                          }

                          function Mm() {
                            Bm._suspendTimer && (clearTimeout(Bm._suspendTimer), Bm._suspendTimer = null)
                          }

                          function Km() {
                            const mm = Bm.ctx;
                            if (mm && "running" !== mm.state) {
                              if ("suspending" === Bm.state) return Bm._resumeAfterSuspend = !0, void mm.resume().catch((() => {}));
                              Mm(), mm.resume().then(qm, (() => {}))
                            }
                          }

                          function Qm() {
                            "suspending" !== Bm.state ? qm() : Bm._resumeAfterSuspend = !0
                          }

                          function qm() {
                            var mm;
                            Bm.state = "running";
                            for (const Hm of Bm._howls) Hm._emit("resume");
                            null === (mm = Bm._autoSuspend) || void 0 === mm || mm.call(Bm)
                          }

                          function cm() {
                            var mm;
                            (Bm.volume(), Bm.ctx && Bm.autoUnlock) && (null === (mm = Bm._unlockAudio) || void 0 === mm || mm.call(Bm))
                          }
                          sm && (Bm._autoSuspend = () => Nm > 0 ? xm.Howler : sm()), Promise.all([Um.e(265), Um.e(264)]).then((() => Um(14200))).catch((mm => {
                            console.error("Button click sound failed to load", mm)
                          }))
                        }, 8576: (mm, Hm, Um) => {
                          Um.d(Hm, {
                            $: () => Bm,
                            B: () => Im,
                            Bb: () => Lm,
                            Cb: () => Xm,
                            Cc: () => em,
                            E: () => nm,
                            Ec: () => Sm,
                            Fb: () => cm,
                            Gc: () => DH,
                            I: () => PH,
                            Ib: () => ym,
                            Jb: () => Vm,
                            Jc: () => xm,
                            K: () => km,
                            M: () => Tm,
                            Nb: () => Wm,
                            Nc: () => FH,
                            Pb: () => Em,
                            Q: () => BH,
                            Sb: () => Om,
                            T: () => lm,
                            V: () => um,
                            Wb: () => AH,
                            X: () => Jm,
                            Z: () => Dm,
                            Zb: () => dH,
                            _b: () => mH,
                            b: () => qm,
                            cb: () => dm,
                            cc: () => fm,
                            d: () => Qm,
                            dc: () => Ym,
                            e: () => Mm,
                            eb: () => Am,
                            ec: () => Gm,
                            fc: () => tm,
                            gc: () => jm,
                            i: () => Km,
                            ib: () => om,
                            k: () => sm,
                            kc: () => gm,
                            l: () => pm,
                            lb: () => hH,
                            nc: () => rm,
                            o: () => Rm,
                            ob: () => bm,
                            oc: () => wm,
                            qb: () => am,
                            rc: () => xH,
                            s: () => Cm,
                            sb: () => hm,
                            tc: () => im,
                            v: () => Zm,
                            vb: () => Fm,
                            wb: () => Pm,
                            wc: () => HH,
                            x: () => LH,
                            xb: () => zm,
                            z: () => Nm,
                            zc: () => UH
                          });
                          const dm = 42,
                            xm = 33.333333333333336,
                            Am = {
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
                            Dm = {
                              NotYet: 0,
                              Drawn: 1,
                              Backstop: 2,
                              HeldBackstop: 3
                            },
                            Bm = {
                              NotDrawn: 0,
                              Drawn: 1,
                              Paced: 2
                            },
                            Pm = {
                              Refused: 0,
                              Drawn: 1,
                              Paced: 2,
                              NotDrawn: 3
                            },
                            Lm = {
                              AheadMask: 15,
                              Defaulted: 128,
                              LagsShift: 8,
                              CountMask: 4095
                            },
                            Fm = {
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
                            hm = {
                              PlayerBound: 32,
                              JoinPreload: 64,
                              ProgramsAlone: 4096
                            },
                            bm = 22,
                            am = {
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
                            km = {
                              Look: 0,
                              Remesh: 1,
                              CameraSet: 2,
                              Break: 3
                            },
                            Rm = {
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
                            lm = {
                              Default: 0,
                              Cell: 1,
                              Area: 2,
                              Type: 3
                            },
                            Im = {
                              Length: 1,
                              NotFinite: 2,
                              ZeroDirection: 3,
                              OutOfRange: 4,
                              UnknownKind: 5
                            },
                            Nm = {
                              SetCamDir: 1,
                              SetCameraZoom: 2,
                              PlayerZoom: 3,
                              ForcedDirection: 4,
                              ScriptedPose: 449
                            },
                            sm = {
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
                            pm = {
                              LabLow: 0,
                              Default: 1,
                              High: 2,
                              LowPack: 3,
                              Phone: 4,
                              PhoneLowPack: 5
                            },
                            Mm = {
                              LowPack: 0,
                              Phone: 0,
                              PhoneLowPack: 0
                            },
                            Km = 16,
                            Qm = 524288,
                            qm = 1048576,
                            cm = 8,
                            Xm = 1,
                            tm = {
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
                            jm = {
                              Empty: 1,
                              OldGeneration: 2,
                              Waiting: 4,
                              KeptLast: 8
                            },
                            Zm = 6,
                            Cm = 1,
                            nm = {
                              SetCamDir: 0,
                              Forced: 1,
                              ScriptedTake: 2,
                              ScriptedPose: 3,
                              ScriptedRelease: 4
                            },
                            om = {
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
                            zm = {
                              Frame: 1,
                              Open: 2,
                              Close: 3
                            },
                            Jm = {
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
                            um = {
                              EntityInfo: 1,
                              EntityTable: 2,
                              CoreErrors: 4,
                              Other: 8,
                              NetSession: 16,
                              ItemsUi: 32,
                              PlayerHud: 64,
                              GameCalls: 128
                            },
                            Tm = 4,
                            em = 4,
                            Sm = 65535,
                            rm = {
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
                            gm = {
                              Busy: 0,
                              Range: 1,
                              OtherBody: 2,
                              TooLarge: 3,
                              Corrupt: 4,
                              Ended: 5
                            },
                            ym = 88,
                            Em = 0,
                            Vm = 24,
                            Wm = 48,
                            Om = 80,
                            fm = {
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
                            Gm = {
                              ToggleRecording: 0,
                              SaveClip: 1,
                              ViewerOpened: 2,
                              ViewerClosed: 3
                            },
                            wm = {
                              Clip: 0,
                              Recording: 1,
                              Edited: 2
                            },
                            Ym = {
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
                            im = {
                              Cleared: 0,
                              Text: 1,
                              Int: 2,
                              Double: 3
                            },
                            mH = 65535,
                            HH = {
                              FlyingText: 1,
                              PlayerKilled: 2,
                              Killfeed: 3
                            },
                            UH = {
                              None: 0,
                              Paused: 1,
                              Playing: 2,
                              Cropping: 3,
                              Loading: 4
                            },
                            dH = 2,
                            xH = {
                              UiText: 0,
                              Environment: 6,
                              Hud: 12,
                              Count: 19
                            },
                            AH = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
                            DH = {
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
                            BH = {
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
                            PH = {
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
                            LH = 8,
                            FH = {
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
                            hH = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
                        }, 8555: (mm, Hm, Um) => {
                          Um.d(Hm, {
                            A: () => tm,
                            E: () => jm,
                            H: () => Nm,
                            I: () => Dm,
                            K: () => Bm,
                            O: () => cm,
                            c: () => qm,
                            e: () => pm,
                            g: () => Cm,
                            k: () => Zm,
                            o: () => Im,
                            p: () => Km,
                            t: () => sm,
                            v: () => Mm,
                            z: () => Xm
                          });
                          var dm = Um(8564);
                          const xm = {
                            lockPointer: () => !1,
                            unlockPointer: () => {},
                            leaveGame: () => {}
                          };
                          let Am = xm;

                          function Dm(mm) {
                            Am = null !== mm && void 0 !== mm ? mm : xm
                          }

                          function Bm() {
                            return Am
                          }
                          const Pm = new Set,
                            Lm = new Set;
                          let Fm = -1;
                          const hm = new Set,
                            bm = new Set;
                          let am = 0,
                            km = 0;
                          const Rm = new Set,
                            lm = new Set;

                          function Im(mm) {
                            return Pm.add(mm), () => {
                              Pm.delete(mm)
                            }
                          }

                          function Nm(mm, Hm) {
                            for (const dm of Pm) try {
                              dm(mm)
                            } catch (Um) {
                              Hm(Um)
                            }
                          }

                          function sm(mm) {
                            return Lm.add(mm), () => {
                              Lm.delete(mm)
                            }
                          }

                          function pm(mm, Hm) {
                            const Um = Fm < 0 ? 0 : mm - Fm;
                            Fm = mm;
                            for (const xm of Lm) try {
                              xm(Um)
                            } catch (dm) {
                              Hm(dm)
                            }
                          }

                          function Mm(mm) {
                            return hm.add(mm), () => {
                              hm.delete(mm)
                            }
                          }

                          function Km(mm) {
                            return bm.add(mm), () => {
                              bm.delete(mm)
                            }
                          }
                          let Qm = 0;

                          function qm(mm) {
                            Qm += mm
                          }

                          function cm() {
                            const mm = Qm;
                            return Qm = 0, mm
                          }

                          function Xm(mm) {
                            return Rm.add(mm), () => {
                              Rm.delete(mm)
                            }
                          }

                          function tm(mm) {
                            return lm.add(mm), () => {
                              lm.delete(mm)
                            }
                          }

                          function jm() {
                            am = 0, km = 0, Fm = -1
                          }

                          function Zm(mm, Hm) {
                            if ("paced" === mm) return km += Hm, null;
                            if ("drawn" !== mm && "skipped" !== mm) return null;
                            const Um = Hm + km;
                            return km = 0, Um
                          }

                          function Cm(mm, Hm, Um, xm) {
                            const Am = (0, dm.i)(Hm),
                              Dm = mm > 0 ? performance.now() : 0;
                            for (let dm = 0; dm < mm; dm++)
                              for (const mm of Rm) try {
                                mm()
                              } catch (Bm) {
                                xm(Bm)
                              }
                            if (mm > 0 && qm(performance.now() - Dm), null !== Um) {
                              for (const mm of hm) try {
                                mm(Um)
                              } catch (Bm) {
                                xm(Bm)
                              }
                              am += Um
                            }
                            if ("drawn" === Hm) {
                              const mm = am;
                              am = 0;
                              for (const Hm of bm) try {
                                Hm(mm)
                              } catch (Bm) {
                                xm(Bm)
                              }
                            }
                            for (const dm of lm) try {
                              dm(mm, Am)
                            } catch (Bm) {
                              xm(Bm)
                            }
                          }
                        }, 8582: (mm, Hm, Um) => {
                          Um.d(Hm, {
                            d: () => Pm,
                            e: () => Am,
                            f: () => Bm
                          });
                          var dm = Um(4938),
                            xm = Um(8588);

                          function Am(mm) {
                            let {
                              action: Hm,
                              flags: Um
                            } = mm;
                            return "mid-fire" === Hm && 0 !== (Um & dm.d.AltLeftClick)
                          }
                          const Dm = new Set;

                          function Bm(mm) {
                            return Dm.add(mm), () => {
                              Dm.delete(mm)
                            }
                          }

                          function Pm(mm) {
                            const Hm = xm.e[255 & mm];
                            if (void 0 === Hm) return;
                            const Um = mm >>> 8 & 255,
                              Am = {
                                action: Hm,
                                down: 0 !== (Um & dm.d.Down),
                                flags: Um,
                                press: mm >>> 16
                              };
                            for (const dm of Dm) dm(Am)
                          }
                        }, 8588: (mm, Hm, Um) => {
                          Um.d(Hm, {
                            e: () => xm,
                            g: () => Am,
                            j: () => Dm,
                            k: () => dm,
                            l: () => Bm
                          });
                          const dm = {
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
                            xm = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
                            Am = {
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
                            Dm = {
                              jump: [188],
                              crouch: [189],
                              SwapCameraZoom: [190],
                              Zoom: [191],
                              "primary-fire": [195],
                              "alt-fire": [196]
                            },
                            Bm = [16]
                        }, 8343: (mm, Hm, Um) => {
                          Um.d(Hm, {
                            e: () => Bm,
                            i: () => Dm,
                            j: () => Lm
                          });
                          var dm = Um(4938),
                            xm = Um(4943);
                          const Am = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

                          function Dm(mm) {
                            return mm instanceof HTMLElement && (!!(mm.isContentEditable || mm instanceof HTMLTextAreaElement || mm instanceof HTMLSelectElement) || mm instanceof HTMLInputElement && !Am.has(mm.type))
                          }

                          function Bm(mm) {
                            let Hm = null;
                            const Um = Um => {
                                const xm = Dm(Um);
                                xm !== Hm && (Hm = xm, mm(dm.j.UiCapture, dm.z.Keyboard, 0, 0, xm ? dm.z.Keyboard : 0))
                              },
                              xm = mm => {
                                Um(mm.target)
                              },
                              Am = mm => {
                                Um(mm.relatedTarget)
                              },
                              Bm = () => {
                                Um(document.activeElement)
                              },
                              Pm = {
                                capture: !0,
                                passive: !0
                              };
                            return document.addEventListener("focusin", xm, Pm), document.addEventListener("focusout", Am, Pm), document.addEventListener("keydown", Bm, Pm), Um(document.activeElement), () => {
                              document.removeEventListener("focusin", xm, Pm), document.removeEventListener("focusout", Am, Pm), document.removeEventListener("keydown", Bm, Pm)
                            }
                          }
                          const Pm = new Map;

                          function Lm(mm, Hm) {
                            var Um;
                            let dm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
                            Pm.set(dm, (null !== (Um = Pm.get(dm)) && void 0 !== Um ? Um : 0) & ~mm | Hm & mm);
                            let Am = 0;
                            for (const xm of Pm.values()) Am |= xm;
                            return (0, xm.r)(mm, Am & mm)
                          }
                        }, 8660: (mm, Hm, Um) => {
                          function dm(mm) {
                            return {
                              notAfter: mm
                            }
                          }
                          Um.d(Hm, {
                            c: () => Pm,
                            g: () => Lm,
                            k: () => Bm,
                            l: () => dm,
                            n: () => xm,
                            p: () => Am,
                            r: () => Dm,
                            t: () => Fm,
                            x: () => hm
                          });
                          const xm = dm("\\w$."),
                            Am = dm("\\w.,");

                          function Dm(mm) {
                            return Hm => Pm(Hm, mm)
                          }

                          function Bm(mm) {
                            return Hm => !mm.test(Hm.input.slice(0, Hm.index))
                          }

                          function Pm(mm, Hm) {
                            return mm.index > 0 && new RegExp(`[${Hm}]`).test(mm.input[mm.index - 1])
                          }

                          function Lm(mm, Hm, Um) {
                            return function(mm) {
                              return void 0 !== mm && "function" !== typeof mm
                            }(Um) ? function(mm, Hm, Um) {
                              const dm = Hm.flags.replace(/[gy]/g, ""),
                                xm = new RegExp(`[^${Um}](?:${Hm.source})`, `${dm}g`),
                                Am = [],
                                Dm = Um => {
                                  const dm = Um.index + Um[0].length;
                                  return ("" === Um[0] ? bm(mm, Hm, dm) : dm) - 1
                                },
                                Bm = new RegExp(`(?:${Hm.source})`, `${dm}y`).exec(mm);
                              if (Bm) {
                                if (Am.push(Bm), !Hm.global) return Am;
                                xm.lastIndex = Dm(Bm)
                              }
                              for (let Pm = xm.exec(mm); Pm; Pm = xm.exec(mm)) {
                                const Um = bm(mm, Hm, Pm.index) - Pm.index;
                                if (Pm[0] = Pm[0].slice(Um), Pm.index += Um, Am.push(Pm), !Hm.global) break;
                                xm.lastIndex = Dm(Pm)
                              }
                              return Am
                            }(mm, Hm, Um.notAfter) : function(mm, Hm, Um) {
                              const dm = new RegExp(Hm.source, `${Hm.flags.replace(/[gy]/g,"")}g`),
                                xm = [];
                              for (let Am = dm.exec(mm); Am; Am = dm.exec(mm))
                                if (!Um || Um(Am)) {
                                  if (xm.push(Am), !Hm.global) break;
                                  "" === Am[0] && (dm.lastIndex = bm(mm, Hm, dm.lastIndex))
                                } else dm.lastIndex = bm(mm, Hm, Am.index);
                              return xm
                            }(mm, Hm, Um)
                          }

                          function Fm(mm, Hm, Um, dm) {
                            let xm = "",
                              Am = 0;
                            for (const Dm of Lm(mm, Hm, Um)) xm += mm.slice(Am, Dm.index) + dm(Dm), Am = Dm.index + Dm[0].length;
                            return xm + mm.slice(Am)
                          }

                          function hm(mm, Hm, Um) {
                            const dm = [];
                            let xm = 0;
                            for (const Am of Lm(mm, Hm, Um)) dm.push(mm.slice(xm, Am.index)), xm = Am.index + Am[0].length;
                            return [...dm, mm.slice(xm)]
                          }

                          function bm(mm, Hm, Um) {
                            var dm;
                            return Um + (Hm.unicode && (null !== (dm = mm.codePointAt(Um)) && void 0 !== dm ? dm : 0) > 65535 ? 2 : 1)
                          }
                        }, 8615: (mm, Hm, Um) => {
                          Um.d(Hm, {
                            b: () => dm
                          });
                          const dm = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
                        }, 8499: mm => {
                          mm.exports = "// The Bloxd shader pack API, apiVersion 5. Read-only, prepended to all packs.\n\n// Engine-defined only. Can be checked with #ifdef/#ifndef BLOXD_* ... #endif.\n#define BLOXD_STRICT      // Defined in strict games, which enforce visibility.\n#define BLOXD_ALPHA       // Defined for liquids and non-strict games.\n#define BLOXD_SCENE_DEPTH // Defined for liquids, enabling bloxdOpaqueBehind().\n\nconst bloxdPi: f32 = 3.1415926535898;\nconst bloxdTau: f32 = 6.2831853071796;\n\n// Blocks along each side of a chunk.\nconst bloxdChunkSize: i32 = 32;\n\n// These functions return the same value for the entire frame.\n\n// The camera's render position.\nfn bloxdEyePosition() -> vec3f { ... }\n\n// Integer distance, in blocks: render position + this offset = world position.\n// Changes as the player travels, so render positions stay close to 0,0,0.\n// See bloxdWorldPosition for one way to use it.\nfn bloxdRenderOffset() -> vec3i { ... }\n\n// The unit vector towards the sun, in world orientation; 0 when there's no sun.\n// It's below the horizon (y < 0) at night. The moon is always opposite it.\nfn bloxdSunDirection() -> vec3f { ... }\n\n// The unit vector pointing away from bloxdShadow's light, in world orientation.\n// From the sun by day (or skybox), and the moon by night. Never points upwards.\nfn bloxdShadowDirection() -> vec3f { ... }\n\n// Seconds since the page loaded. As an f32, it has sub-millisecond precision\n// for the first 4.5 hours. Get a recurring timer using bloxdSeconds() % period.\nfn bloxdSeconds() -> f32 { ... }\n\n// Whether block and sky lighting is on. When it's off, BloxdLightIn's\n// blockLight and heldLight are 0, and its skyLight and light colours are 1.\nfn bloxdLit() -> bool { ... }\n\n// What kind of block, item or lifeform a face is. Any number of flags may be\n// set, possibly even none. For example, sandstone is sand and rock.\nstruct BloxdFlags {\n    opaque: bool,     // Opaque blocks, i.e. full cubes with no gaps or holes.\n    emissive: bool,   // Blocks that emit light, e.g. lava and glowing ores.\n    vegetation: bool, // Leaves, grass blocks and leafy plants, e.g. tall grass.\n    dirt: bool,       // Soil, grass blocks included. Rocky Dirt is rock too.\n    sand: bool,       // Sand, Red Sand and every sandstone, which is rock too.\n    rock: bool,       // Stone variants, and more, e.g. gravel, ores and magma.\n\n    // Drawn as block models, so never part of terrain or flagged as opaque.\n    slab: bool,       // Half blocks.\n    stairs: bool,     // Stairs and corner stairs.\n    flat: bool,       // Planes, e.g. tall grass, flowers, crops and cobwebs.\n\n    placed: bool,     // Blocks placed as part of chunks. Not items or vehicles.\n    held: bool,       // Items in a hand, in first or third person.\n    dropped: bool,    // Dropped items, on the ground, on a belt or in a pipe.\n    thrown: bool,     // Items in flight, e.g. snowballs, arrows and rockets.\n\n    lifeform: bool,   // Players, mobs and NPCs. Includes armour and cosmetics.\n\n    flowing: bool,    // Flowing or falling water and lava.\n}\n\n// Convert a render position to a world position, with possible f32 inaccuracy.\nfn bloxdWorldPosition(position: vec3f) -> vec3f {\n    return position + vec3f(bloxdRenderOffset());\n}\n\n// Smooth value noise: 4 independent channels, each 0-1, equal to\n// bloxdValueNoise2dLattice at integer coordinates. Repeats every 256 in x and\n// y. It blends in 1/256 steps, so stretching a small range of it shows bands.\nfn bloxdValueNoise2d(p: vec2f) -> vec4f { ... }\n\n// Random values at integer coordinates, the same in every frame and program:\n// 4 independent channels, each 0-1 in 256 levels. Repeats every 256 in x and\n// y. A cheap hash, e.g. a random value per block.\nfn bloxdValueNoise2dLattice(point: vec2i) -> vec4f { ... }\n\n// Smooth value noise in 3D: 4 independent channels, each 0-1. Repeats every\n// 256 along x, y and z, though slanted cuts and volumes wider than about 43\n// can show shifted copies, as can a 2D picture with time as z.\nfn bloxdValueNoise3d(p: vec3f) -> vec4f {\n    let z = floor(p.z);\n    let t = p.z - z;\n    let shift = vec2f(37.0, 81.0);\n    // Integer shifts wrapped to 0-255, exact for |z| < 65536.\n    let low = fract(z * shift / 256.0) * 256.0;\n    let high = fract((z + 1.0) * shift / 256.0) * 256.0;\n    let blend = t * t * (3.0 - 2.0 * t);\n    let lower = bloxdValueNoise2d(p.xy + low);\n    let upper = bloxdValueNoise2d(p.xy + high);\n    return mix(lower, upper, blend);\n}\n\n// bloxdValueNoise2d(p).x and its slope, as (value, d/dx, d/dy), in one read,\n// e.g. for a surface's tilt. Its value is within 2/255 of bloxdValueNoise2d's,\n// without its 1/256 steps. d/dx is 0 at integer x, and d/dy at integer y.\nfn bloxdValueNoise2dSlope(p: vec2f) -> vec3f { ... }\n\n// Smooth gradient noise (simplex): one channel, 0-1, centred on 0.5 and\n// mostly within 0.2-0.8. Repeats every 209 along three slanted directions.\nfn bloxdGradientNoise2d(p: vec2f) -> f32 {\n    let s = floor(p + dot(p, vec2f(0.366025403784439)));\n    let x0 = p - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    let g0 = bloxdValueNoise2dLattice(c).xy * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(c + vec2i(i1)).xy * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(c + 1).xy * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let n = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 2D that tiles every period (both > 0): 2\n// independent channels, each 0-1, centred on 0.5, with features about 0.7\n// across, stretched to fit whole grid cells into each period. Periods up to\n// 100 each way don't repeat within. For periods 1-64, seeds at least twice\n// the larger period apart (mod 256) give unrelated noise; closer ones can\n// give shifted copies.\nfn bloxdGradientNoise2dPeriodic(p: vec2f, period: vec2f, seed: vec2i) -> vec2f {\n    let steps = max(round(period * vec2f(1.2247449, 0.70710678)), vec2f(1.0));\n    // Wrapped to one period first, so far out only this division rounds.\n    let r = p / period;\n    let ab = (r - floor(r)) * steps * vec2f(0.577350269189626, 1.0);\n    let q = vec2f(ab.x + ab.y, ab.x - ab.y);\n    let s = floor(q + dot(q, vec2f(0.366025403784439)));\n    let x0 = q - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    // Corners wrap to the period as i + j and i - j do: the first by its\n    // remainder, the others 0-2 steps on along i + j and -1-1 along i - j.\n    let wrap = vec2i(steps);\n    let span = 2 * wrap;\n    let m = (vec2i(c.x + c.y, c.x - c.y) + wrap) % span;\n    let first = select(m, m + span, m < vec2i(0)) - wrap;\n    var u = first.x + vec3i(0, 1, 2);\n    var v = first.y + vec3i(0, i32(i1.x) - i32(i1.y), 0);\n    u = select(u, u - span.x, u >= vec3i(wrap.x));\n    v = select(v, v - span.y, v >= vec3i(wrap.y));\n    v = select(v, v + span.y, v < vec3i(-wrap.y));\n    // u + v is even, so the shifts halve exactly.\n    let tx = ((u + v) >> vec3u(1u)) + seed.x;\n    let ty = ((u - v) >> vec3u(1u)) + seed.y;\n    let g0 = bloxdValueNoise2dLattice(vec2i(tx.x, ty.x)) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(vec2i(tx.y, ty.y)) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(vec2i(tx.z, ty.z)) * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let nx = vec3f(dot(g0.xy, x0), dot(g1.xy, x1), dot(g2.xy, x2));\n    let ny = vec3f(dot(g0.zw, x0), dot(g1.zw, x1), dot(g2.zw, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * vec2f(dot(w * w, nx), dot(w * w, ny)));\n}\n\n// Smooth gradient noise (simplex) in 3D: one channel, 0-1, centred on 0.5\n// and mostly within 0.25-0.75; 0.5 at its grid's corners, e.g. at integer\n// coordinates that sum to a multiple of 3. Repeats along slanted directions,\n// the shortest about 34; a plane of constant z only every 362.\nfn bloxdGradientNoise3d(p: vec3f) -> f32 {\n    let s = floor(p + dot(p, vec3f(1.0 / 3.0)));\n    let x0 = p - s + dot(s, vec3f(1.0 / 6.0));\n    // One strict test, so ties (as at every integer p) step along x, then y.\n    let e = vec3f(step(x0.yz, x0.xy), select(0.0, 1.0, x0.z > x0.x));\n    let i1 = e * (1.0 - e.zxy);\n    let i2 = 1.0 - e.zxy * (1.0 - e);\n    let x1 = x0 - i1 + 1.0 / 6.0;\n    let x2 = x0 - i2 + 1.0 / 3.0;\n    let x3 = x0 - 0.5;\n    let k = vec2i(15, 109);\n    let c = vec3i(s);\n    let a = c.xy + c.z * k;\n    let o1 = vec3i(i1);\n    let o2 = vec3i(i2);\n    let g0 = bloxdValueNoise2dLattice(a).xyz * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1.xy + o1.z * k).xyz * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2.xy + o2.z * k).xyz * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + 1 + k).xyz * 2.0 - 1.0;\n    let d = vec4f(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3));\n    let n = vec4f(dot(g0, x0), dot(g1, x1), dot(g2, x2), dot(g3, x3));\n    var w = max(0.5 - d, vec4f(0.0));\n    w = w * w;\n    return saturate(0.5 + 33.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 4D: one channel, 0-1, centred on 0.5\n// and mostly within 0.3-0.7. Repeats along slanted directions, the shortest\n// about 14; a 3D cut of constant w only every 362. E.g. for seamless 2D loops,\n// with time on a circle in z and w.\nfn bloxdGradientNoise4d(p: vec4f) -> f32 {\n    let s = floor(p + dot(p, vec4f(0.309016994374947)));\n    let x0 = p - s + dot(s, vec4f(0.138196601125011));\n    // Each axis's rank by offset: corners step along the largest first.\n    let isX = step(x0.yzw, x0.xxx);\n    let isYZ = step(x0.zww, x0.yyz);\n    let rank = vec4f(isX.x + isX.y + isX.z, 1.0 - isX.x + isYZ.x + isYZ.y,\n        2.0 - isX.y - isYZ.x + isYZ.z, 3.0 - isX.z - isYZ.y - isYZ.z);\n    let i1 = saturate(rank - 2.0);\n    let i2 = saturate(rank - 1.0);\n    let i3 = saturate(rank);\n    let x1 = x0 - i1 + 0.138196601125011;\n    let x2 = x0 - i2 + 0.276393202250021;\n    let x3 = x0 - i3 + 0.414589803375032;\n    let x4 = x0 - 0.447213595499958;\n    let kz = vec2i(15, 109);\n    let kw = vec2i(195, 223);\n    let c = vec4i(s);\n    let a = c.xy + c.z * kz + c.w * kw;\n    let j1 = vec4i(i1);\n    let j2 = vec4i(i2);\n    let j3 = vec4i(i3);\n    let o1 = j1.xy + j1.z * kz + j1.w * kw;\n    let o2 = j2.xy + j2.z * kz + j2.w * kw;\n    let o3 = j3.xy + j3.z * kz + j3.w * kw;\n    let g0 = bloxdValueNoise2dLattice(a) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2) * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + o3) * 2.0 - 1.0;\n    let g4 = bloxdValueNoise2dLattice(a + 1 + kz + kw) * 2.0 - 1.0;\n    let d0 = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let d1 = vec2f(dot(x3, x3), dot(x4, x4));\n    let n0 = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    let n1 = vec2f(dot(g3, x3), dot(g4, x4));\n    var w0 = max(0.5 - d0, vec3f(0.0));\n    var w1 = max(0.5 - d1, vec2f(0.0));\n    w0 = w0 * w0;\n    w1 = w1 * w1;\n    return saturate(0.5 + 32.0 * (dot(w0 * w0, n0) + dot(w1 * w1, n1)));\n}\n\n// Texels along each side of the cloud texture.\nconst bloxdCloudTextureSize: i32 = 512;\n\n// The value the pack's bloxdCloudTexture hook gave this texel of the cloud\n// texture, which wraps. It's baked once: to move a pattern, offset the texels\n// you read. For no seam, the hook must repeat every bloxdCloudTextureSize too.\nfn bloxdCloudTexel(texel: vec2i) -> f32 { ... }\n\n// The signed distance, in texels, from a texel to the nearest of the other\n// kind (bloxdCloudTexture's values above 0 are one kind, the rest the other;\n// NaN may count as either), as the larger of |dx| and |dy|: negative from a\n// texel above 0, -1 or 1 beside an edge, capped at 16 either way. 0 where the\n// engine couldn't work it out.\nfn bloxdCloudSignedDistance(texel: vec2i) -> f32 { ... }\n\n// bloxdCloudSignedDistance counting only the texels ahead: those in the\n// quadrant the signs of direction point into, its edges along x and y included\n// (a 0 in direction counts as negative). From a texel where it's r, a march\n// that way, one texel along x or y at a time, can skip its next |r| - 1 steps.\nfn bloxdCloudSignedDistanceAhead(texel: vec2i, direction: vec2f) -> f32 { ... }\n\n// Using a fragment's position and normal, identify the block's world position.\n// Terrain looks half a block behind the face, and models 1/64 behind. Where\n// that point is inside a placed block model's own block, it gives that block.\nfn bloxdFragmentBlockPosition(position: vec3f, normal: vec3f) -> vec3i { ... }\n\nstruct BloxdVertexIn {\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n}\n\nstruct BloxdVertex {\n    position: vec3f,      // The render position output. Normals don't change.\n}\n\nstruct BloxdSurfaceIn {\n    colour: vec3f,        // RGB colour = texture * tint * ambient occlusion.\n    alpha: f32,           // Opacity.\n\n    // Enchanted items and armour only, all 0 for anything else.\n    enchantTier: u32,     // 1-5 for Tier 1-5.\n    enchantColour: vec4f, // RGB enchant colour, and its animated alpha.\n    enchantSpeed: f32,    // How fast the pattern moves, faster at higher tiers.\n\n    // Players and mobs only, 0 for anything else: RGB overlay colour, e.g. the\n    // red flash when hurt, and its alpha. bloxdLitColour mixes it into colour.\n    overlayColour: vec4f,\n\n    // These mean the same as in BloxdVertexIn, after the vertex hook.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n\n    // These are all 0 if the face has no texture. Most models use textureId 0.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\n// Each textureId has a name: bloxdTextureId followed by its texture pack file\n// name, e.g. bloxdTextureIdGrassTop for grass_top.png. For animated textures,\n// skip the frame number, e.g. bloxdTextureIdLava for lava0.png to lava7.png.\n// After bloxdTextureId, case and underscores don't matter.\n// See BLOCK_TEXTURES.md for a list of textureId names.\n\n// Raw RGBA colour of textureId at the given uv coordinates and round(mipLevel).\n// For animated textures, it takes the current animation frame into account.\n// Before tint and ambient occlusion. White if the face has no texture.\n// Faces with a texture of their own rather than an atlas one (players, mobs,\n// plants and other models) read it with textureId 0; other IDs read white.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexel(textureId: u32, uv: vec2f, mipLevel: f32) -> vec4f { ... }\n\n// Texel width and height of the textures bloxdTexel reads for round(mipLevel):\n// atlas textures, which all share the same size, or a face's own texture, e.g.\n// one player's skin. 1 by 1 for faces without any texture.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTextureSize(mipLevel: f32) -> vec2u { ... }\n\n// The 3x3 texels around uv, as bloxdTexel reads them at round(mipLevel): entry\n// (dy + 1) * 3 + dx + 1 is dx texels along u and dy along v, so [4] is uv's.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexelNeighbourhood(textureId: u32, uv: vec2f, mipLevel: f32) -> array<vec4f, 9> { ... }\n\nstruct BloxdSurface {\n    colour: vec3f,        // RGB colour output.\n#ifdef BLOXD_ALPHA\n    alpha: f32,           // Opacity output.\n#endif\n    emission: vec3f,      // Emissive RGB, added after lighting, before fog.\n    enchantColour: vec4f, // Enchant output, mixed in by bloxdLitColour.\n    overlayColour: vec4f, // Overlay output, mixed in by bloxdLitColour.\n}\n\n// blockLight, skyLight and heldLight are 0-1, from the 0-15 light levels on an\n// ease-out curve, e.g. 6->0.45, 12->0.92. They all exclude ambientLightColour.\n// bloxdLitColour lights a surface from these as the engine does.\nstruct BloxdLightIn {\n    litColour: vec3f,  // Lit and enchanted RGB colour, before emission and fog.\n    directional: f32,  // Summed Lambert from directional lights; 0 if none.\n    diffuse: vec3f,    // The material's RGB response to directional light.\n    emissive: vec3f,   // The material's RGB glow, added to directional light.\n    ambient: vec3f,    // RGB ambient colour, added to directional light.\n    blockLight: vec3f, // RGB block light; 0 when !bloxdLit().\n    skyLight: f32,     // Sky light; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n    skyLightColour: vec3f, // RGB colour of skyLight; 1 when !bloxdLit().\n    heldLight: vec3f,  // RGB held light; 0 when !bloxdLit() or no light held.\n    fogColour: vec3f,  // The game's RGB fog colour; 0 when the game has no fog.\n    fogAlpha: f32,     // 0 = no fog, 1 = only fogColour.\n\n    // These are the same as in BloxdSurfaceIn.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\nstruct BloxdLight {\n    colour: vec3f, // Final RGB colour, emission and fog included.\n}\n\n// Sunlight or moonlight reaching this fragment, along bloxdShadowDirection():\n// 0 in shadow, 1 lit. Falls as the sun or moon sets, and as faces turn away.\n// 1 on flags.emissive faces.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdShadow() -> f32 { ... }\n\n// Like bloxdShadow, but at a point between the camera (t = 0) and the fragment\n// (t = 1), t clamped. Blurred to whole blocks; players, mobs, items cast none.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadow(t: f32) -> f32 { ... }\n\n// The mean of bloxdAirShadow((i + offset) / count) for i = 0 to count - 1, in\n// one call. offset is clamped to 0-1, and count to 1 to 2^24.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadowSteps(offset: f32, count: u32) -> f32 { ... }\n\n#ifdef BLOXD_SCENE_DEPTH\n// The nearest opaque surface behind this fragment.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind { ... }\n#endif\n\nstruct BloxdOpaqueBehind {\n    hit: bool,       // False where nothing opaque is behind (sky).\n    position: vec3f, // The render position; 0 when !hit.\n    distance: f32,   // From the camera; 0 when !hit.\n}\n\n// The sky's colour in a direction, e.g. for reflections: what bloxdSkyLight\n// returns, or the skybox's in games with one. It has the Earth sky's small sun\n// disc, but not the fog or the day/night cycle's stars, sun and moon drawn over\n// the sky; in UI previews, one daytime colour. Where bloxdSkyLight discards,\n// so does the caller. Only valid in surface and light hooks other than\n// bloxdSkyLight, and in functions those hooks call.\nfn bloxdSky(direction: vec3f) -> vec3f { ... }\n\n// The Earth sky's colour at sky.position, as the engine draws it from sky's\n// luminance, turbidity, rayleigh, yCameraOffset and tint. For a sky of your\n// own, start from it and overwrite the colour.\nfn bloxdDefaultSkyLight(sky: BloxdSkyIn) -> BloxdSky { ... }\n\n// Sets how much of this sky pixel is covered, from 0 (clear, the default) to\n// 1; the last call counts. The stars, sun and moon show only through the share\n// left clear. Only the sky hook can use it; through bloxdSky it does nothing.\nfn bloxdSetCloudCover(cover: f32) { ... }\n\nstruct BloxdSkyIn {\n    position: vec3f,       // A render position on the Earth sky, far away.\n    direction: vec3f,      // Unit vector from the camera towards position.\n    screenPosition: vec2f, // This pixel, in pixels from the top left.\n\n    // The game's settings for the Earth sky, which bloxdDefaultSkyLight reads.\n    luminance: f32,        // Exposure, above 0: lower is brighter.\n    turbidity: f32,        // Haze: higher is hazier.\n    rayleigh: f32,         // Air scattering: higher is more saturated.\n    yCameraOffset: f32,    // Blocks below the camera the sky is seen from.\n    tint: vec3f,           // RGB colour the sky is multiplied by.\n\n    // Drawn over the sky after this hook, in order: fog, then the day/night\n    // cycle's stars, then its sun and moon. Opacities are 0 when hidden.\n    fogColour: vec3f,      // The game's RGB fog colour; 0 when it has no fog.\n    fogAlpha: f32,         // 0 = no fog, 1 = only fogColour.\n    sunOpacity: f32,\n    moonOpacity: f32,\n    starOpacity: f32,\n\n    // The game's light colours, as BloxdLightIn has them on lit blocks.\n    skyLightColour: vec3f,     // RGB colour of skyLight; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n}\n\nstruct BloxdSky {\n    colour: vec3f, // RGB colour output, before fog and dithering.\n}\n\nfn bloxdDefaultVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return BloxdVertex(vertex.position);\n}\n\nfn bloxdDefaultSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return BloxdSurface(\n        surface.colour,\n#ifdef BLOXD_ALPHA\n        surface.alpha,\n#endif\n        vec3f(0.0),\n        surface.enchantColour,\n        surface.overlayColour,\n    );\n}\n\n// Apply this fragment's fog to colour, as the engine does.\nfn bloxdApplyFog(colour: vec3f, light: BloxdLightIn) -> vec3f {\n    return mix(colour, light.fogColour, light.fogAlpha);\n}\n\n// How the face's material and angle light it: directional light on its\n// diffuse colour, plus its emissive and ambient terms, clamped to 0-1.\nfn bloxdShading(light: BloxdLightIn) -> vec3f {\n    let diffuse = light.directional * light.diffuse;\n    return saturate(diffuse + light.emissive + light.ambient);\n}\n\n// The world's light at this fragment: the brightest of block, sky and held\n// light, none below ambientLightColour.\nfn bloxdWorldLight(light: BloxdLightIn) -> vec3f {\n    let ambientLight = light.ambientLightColour;\n    let blockLight = ambientLight + light.blockLight * (1.0 - ambientLight);\n    let skyLight = mix(ambientLight, light.skyLightColour, light.skyLight);\n    let heldLight = ambientLight + light.heldLight * (1.0 - ambientLight);\n    return max(max(blockLight, skyLight), heldLight);\n}\n\n// The surface's colour lit as the engine does, before emission and fog:\n// mixed with overlayColour, then bloxdShading, then mixed with\n// enchantColour, then bloxdWorldLight.\nfn bloxdLitColour(surface: BloxdSurface, light: BloxdLightIn) -> vec3f {\n    let overlay = surface.overlayColour;\n    let overlaid = mix(surface.colour, overlay.rgb, overlay.a);\n    let shaded = bloxdShading(light) * overlaid;\n    let enchant = surface.enchantColour;\n    let enchanted = mix(shaded, enchant.rgb, enchant.a);\n    return max(enchanted * bloxdWorldLight(light), vec3f(0.0));\n}\n\nfn bloxdDefaultLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    let lit = bloxdLitColour(surface, light);\n    return BloxdLight(bloxdApplyFog(lit + surface.emission, light));\n}\n\n// If you want to override the default hooks, define some in your pack.\n// Each program only runs its own hooks: liquids use bloxdLiquid*; models,\n// such as block models, items, players and mobs, use bloxdModel*; terrain\n// uses bloxdTerrain*; and the Earth sky uses bloxdSkyLight. Skyboxes and\n// the sun, moon and stars don't use hooks.\n// To run the same code in more than one, call one function from each.\n// bloxdCloudTexel, bloxdCloudSignedDistance and bloxdCloudSignedDistanceAhead\n// need bloxdCloudTexture, which runs once per texel outside any draw: it can\n// call the noise functions, but no other function above, derivative or discard.\n\n// fn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky\n// fn bloxdCloudTexture(texel: vec2i) -> f32\n"
                        }, 8515: mm => {
                          mm.exports = "// Every hook here returns its engine default. Modify the return values to start\n// building a shader pack. If you delete a hook, the default is used instead.\n\n// All blocks but water and block models use terrain hooks.\n#ifndef BLOXD_STRICT\n// Strict games keep terrain where it is. Without the #ifndef, this hook would\n// turn the whole shader pack off there.\nfn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Water uses liquid hooks. To share code with another hook, define a function\n// and call it from both places.\n#ifndef BLOXD_STRICT\nfn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Models: block models such as slabs and plants, items, players and mobs.\n#ifndef BLOXD_STRICT\nfn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// The Earth sky, which most games show, uses the sky hook. Skyboxes and the\n// sun, moon and stars don't use hooks.\nfn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky {\n    return bloxdDefaultSkyLight(sky);\n}\n"
                        }, 8506: mm => {
                          mm.exports = "// WGSL's functions and types, as packs can use them. For reference only. Every\n// detail is in the WGSL spec (https://www.w3.org/TR/WGSL/#builtin-functions).\n\n// Not WGSL: these names say which types or sizes functions take and return.\n// Each is the same throughout a call: max(v, vec3f(0.0)), not max(v, 0.0).\n// ANY:     any scalar or vector, bool included.\n// NUMERIC: any non-bool scalar or vector.\n// FLOAT:   floating point NUMERIC types: f32, vec2f, vec3f or vec4f.\n// INT:     integer NUMERIC types: i32 or u32, or a vector of these.\n// SCALAR:  scalar NUMERIC types: i32, u32 or f32.\n// N/C/R:   any vector or matrix size: 2, 3 or 4.\n\n// Types:\n// Scalars: bool, i32, u32, f32.\n// Vectors: vecN<scalar>, or vecNf, vecNi and vecNu for f32, i32, u32.\n// Matrices: matCxR<f32>, C columns of R rows, or matCxRf for f32.\n// Arrays: array<type, length>, where length is a constant.\n// Pointers: ptr<function, type> and ptr<private, type>.\n// Constructors convert: f32(i), vec3f(0.5), vec4f(colour, 1.0), vec3i(normal).\n\n// With vectors, a function returning NUMERIC, FLOAT or INT works per component.\n// Outside its domain, such as sqrt(x) with x < 0, a function's result is\n// indeterminate, and can differ between GPUs. If constant arguments yield an\n// indeterminate result, as in sqrt(-1.0), the pack won't compile.\n\n// Firefox won't allow consts to call the following: mix, smoothstep, reflect,\n// refract, faceForward, transpose, determinant, quantizeToF16, modf, frexp,\n// ldexp, extractBits, insertBits, bitcast, pack* or unpack*. The same goes for\n// a var's starting value outside a function, and a switch case: use a let in a\n// function, or a literal or an if. In a let, give mix, smoothstep, transpose\n// or determinant one typed argument if all are plain numbers or consts made of\n// them, as in smoothstep(0.2f, 0.8, 0.5).\n\n// Absolute value, i.e. the value with positive sign and equal magnitude.\n// The most negative i32, -2147483648, is returned unchanged.\nfn abs(e: NUMERIC) -> NUMERIC { ... }\n\n// Keep e between low and high. Expects low to be no greater than high.\nfn clamp(e: NUMERIC, low: NUMERIC, high: NUMERIC) -> NUMERIC {\n    return min(max(e, low), high);\n}\n\n// The larger of e1 and e2.\nfn max(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e1 < e2);\n}\n\n// The smaller of e1 and e2.\nfn min(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e2 < e1);\n}\n\n// -1 for negative e. 1 for positive e. 0 otherwise. Rejects unsigned e (u32).\nfn sign(e: NUMERIC) -> NUMERIC {\n    return NUMERIC(e > NUMERIC(0)) - NUMERIC(e < NUMERIC(0));\n}\n\n// Inverse cosine (cos() -> e), in radians from 0 to bloxdPi.\n// Expects abs(e) <= 1.\nfn acos(e: FLOAT) -> FLOAT {\n    return atan2(sqrt(1.0 - e * e), e);\n}\n\n// Inverse hyperbolic cosine (cosh() -> e), at least 0. Expects e >= 1.\nfn acosh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e - 1.0));\n}\n\n// Inverse sine (sin() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\n// Expects abs(e) <= 1.\nfn asin(e: FLOAT) -> FLOAT {\n    return atan2(e, sqrt(1.0 - e * e));\n}\n\n// Inverse hyperbolic sine (sinh() -> e).\nfn asinh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e + 1.0));\n}\n\n// Inverse tangent (tan() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\nfn atan(e: FLOAT) -> FLOAT { ... }\n\n// Inverse tangent (tan() -> y/x), in radians from -bloxdPi to bloxdPi.\n// The signs of y and x determine the correct quadrant.\nfn atan2(y: FLOAT, x: FLOAT) -> FLOAT { ... }\n\n// Inverse hyperbolic tangent (tanh() -> e). Expects abs(e) < 1.\nfn atanh(e: FLOAT) -> FLOAT {\n    return log((1.0 + e) / (1.0 - e)) * 0.5;\n}\n\n// Round e up to a whole number: ceil(-1.5) gives -1.0.\nfn ceil(e: FLOAT) -> FLOAT { ... }\n\n// Cosine of e, an angle in radians.\nfn cos(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic cosine of e.\nfn cosh(e: FLOAT) -> FLOAT {\n    return (exp(e) + exp(-e)) * 0.5;\n}\n\n// Radians to degrees.\nfn degrees(e: FLOAT) -> FLOAT {\n    return e * 57.295779513082322865;\n}\n\n// 2.71828 to the power of e (log() -> e).\nfn exp(e: FLOAT) -> FLOAT { ... }\n\n// 2 to the power of e (log2() -> e).\nfn exp2(e: FLOAT) -> FLOAT { ... }\n\n// Round e down to a whole number: floor(-1.5) gives -2.0.\nfn floor(e: FLOAT) -> FLOAT { ... }\n\n// Multiply e1 by e2, then add e3. Offers better numeric precision on some GPUs.\nfn fma(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * e2 + e3;\n}\n\n// How far e is above floor(e), from 0 to 1: fract(-1.25) gives 0.75.\nfn fract(e: FLOAT) -> FLOAT {\n    return e - floor(e);\n}\n\n// 1 divided by sqrt(e). Expects e > 0.\nfn inverseSqrt(e: FLOAT) -> FLOAT {\n    return 1.0 / sqrt(e);\n}\n\n// Reverse frexp: e1 times the e2-th power of 2, e.g. ldexp(0.75, 1) gives 1.5.\nfn ldexp(e1: f32, e2: i32) -> f32 {\n    return e1 * exp2(f32(e2));\n}\n\nfn ldexp(e1: vecNf, e2: vecNi) -> vecNf {\n    return e1 * exp2(vecNf(e2));\n}\n\n// Natural logarithm (exp() -> e). Expects e > 0.\nfn log(e: FLOAT) -> FLOAT { ... }\n\n// Base 2 logarithm (exp2() -> e). Expects e > 0.\nfn log2(e: FLOAT) -> FLOAT { ... }\n\n// Linear interpolation (lerp) between e1 and e2 using interpolation factor e3,\n// which can be an f32 even when FLOAT is a vector.\nfn mix(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * (1.0 - e3) + e2 * e3;\n}\n\n// Raise e1 to the power of e2. Expects e1 >= 0.\nfn pow(e1: FLOAT, e2: FLOAT) -> FLOAT {\n    return exp2(e2 * log2(e1));\n}\n\n// Round e to f16 precision, keeping it an f32. Expects abs(e) <= 65504.\nfn quantizeToF16(e: FLOAT) -> FLOAT { ... }\n\n// Degrees to radians.\nfn radians(e: FLOAT) -> FLOAT {\n    return e * 0.017453292519943295474;\n}\n\n// Round e to the nearest whole number. Halves go to even: 2.5 gives 2.0.\nfn round(e: FLOAT) -> FLOAT { ... }\n\n// Keep e between 0 and 1.\nfn saturate(e: FLOAT) -> FLOAT {\n    return clamp(e, FLOAT(0.0), FLOAT(1.0));\n}\n\n// Sine of e, an angle in radians.\nfn sin(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic sine of e.\nfn sinh(e: FLOAT) -> FLOAT {\n    return (exp(e) - exp(-e)) * 0.5;\n}\n\n// A smooth step(): 0 at edge0, 1 at edge1, flat beyond and curved between.\nfn smoothstep(edge0: FLOAT, edge1: FLOAT, x: FLOAT) -> FLOAT {\n    let t = saturate((x - edge0) / (edge1 - edge0));\n    return t * t * (3.0 - 2.0 * t);\n}\n\n// Square root. Expects e >= 0.\nfn sqrt(e: FLOAT) -> FLOAT { ... }\n\n// 1 when x >= edge, else 0.\nfn step(edge: FLOAT, x: FLOAT) -> FLOAT {\n    return select(FLOAT(0.0), FLOAT(1.0), edge <= x);\n}\n\n// Tangent of e, an angle in radians.\nfn tan(e: FLOAT) -> FLOAT {\n    return sin(e) / cos(e);\n}\n\n// Hyperbolic tangent of e.\nfn tanh(e: FLOAT) -> FLOAT {\n    return sinh(e) / cosh(e);\n}\n\n// Round e towards 0: trunc(-1.5) gives -1.0.\nfn trunc(e: FLOAT) -> FLOAT { ... }\n\n// There's no mod(): x % y truncates, keeping x's sign.\n// For GLSL's mod(x, y), use x - y * floor(x / y).\n\n// For each float, separate the fractional part from the whole-number part.\n// Shaders can't name the return types, so use let result = modf(e).\n// Then result.whole is trunc(e), and result.fract is e - result.whole.\nfn modf(e: FLOAT) -> struct { fract: FLOAT, whole: FLOAT } { ... }\n\n// For each float, separate the fraction (mantissa) from the integer exponent.\n// .fract * exp2(.exp) = e, with abs(.fract) at least 0.5, but less than 1.0, so\n// frexp(1.5) gives .fract 0.75 and .exp 1. For 0.0, .fract is 0.0, .exp is 0.\n// Shaders can't name the return types, so use let result = frexp(e).\n// Then result.fract is the mantissa and result.exp is the integer exponent.\nfn frexp(e: f32) -> struct { fract: f32, exp: i32 } { ... }\nfn frexp(e: vecNf) -> struct { fract: vecNf, exp: vecNi } { ... }\n\n// Cross product: a vector at right angles to both e1 and e2, or 0 when they're\n// parallel.\nfn cross(e1: vec3f, e2: vec3f) -> vec3f {\n    return vec3f(\n        e1.y * e2.z - e1.z * e2.y,\n        e1.z * e2.x - e1.x * e2.z,\n        e1.x * e2.y - e1.y * e2.x,\n    );\n}\n\n// The distance between points e1 and e2.\nfn distance(e1: FLOAT, e2: FLOAT) -> f32 {\n    return length(e1 - e2);\n}\n\n// Dot product: the sum of e1[i] * e2[i]. With unit vectors, it's the cosine\n// of the angle between them.\nfn dot(e1: vecN<SCALAR>, e2: vecN<SCALAR>) -> SCALAR {\n    var sum = SCALAR(0);\n    for (var i = 0; i < N; i++) {\n        sum += e1[i] * e2[i];\n    }\n    return sum;\n}\n\n// e1 if dot(e2, e3) < 0, else -e1. faceForward(n, d, n) turns a normal n to\n// face against a direction d.\nfn faceForward(e1: vecNf, e2: vecNf, e3: vecNf) -> vecNf {\n    return select(-e1, e1, dot(e2, e3) < 0.0);\n}\n\n// The length of e, its distance from 0.\nfn length(e: vecNf) -> f32 {\n    return sqrt(dot(e, e));\n}\n\nfn length(e: f32) -> f32 {\n    return abs(e);\n}\n\n// Scale e to length 1, keeping its direction. Expects length(e) > 0.\nfn normalize(e: vecNf) -> vecNf {\n    return e / length(e);\n}\n\n// Direction e1 reflected off a surface with normal e2. Expects e2 to have\n// length 1.\nfn reflect(e1: vecNf, e2: vecNf) -> vecNf {\n    return e1 - 2.0 * dot(e2, e1) * e2;\n}\n\n// Direction e1 bent through a surface with normal e2, where e3 is the ratio\n// of refractive indices, e.g. 1.0/1.33 from air into water. 0 where it\n// reflects instead. Expects e1 and e2 to have length 1.\nfn refract(e1: vecNf, e2: vecNf, e3: f32) -> vecNf {\n    let k = 1.0 - e3 * e3 * (1.0 - dot(e2, e1) * dot(e2, e1));\n    if (k < 0.0) {\n        return vecNf(0.0);\n    }\n    return e3 * e1 - (e3 * dot(e2, e1) + sqrt(k)) * e2;\n}\n\n// How much e scales area or volume, negative if it flips. There's no inverse().\nfn determinant(e: matNxN<f32>) -> f32 { ... }\n\n// e with its rows and columns swapped.\nfn transpose(e: matCxR<f32>) -> matRxC<f32> {\n    var t: matRxC<f32>;\n    for (var col = 0; col < C; col++) {\n        for (var row = 0; row < R; row++) {\n            t[row][col] = e[col][row];\n        }\n    }\n    return t;\n}\n\n// Bit 0 is the lowest.\n\n// The number of 0 bits above the highest 1 bit: 32 when e is 0.\nfn countLeadingZeros(e: INT) -> INT { ... }\n\n// The number of 1 bits.\nfn countOneBits(e: INT) -> INT { ... }\n\n// The number of 0 bits below the lowest 1 bit: 32 when e is 0.\nfn countTrailingZeros(e: INT) -> INT { ... }\n\n// e's bits in reverse order: bit 0 swaps with bit 31, bit 1 with 30, etc.\nfn reverseBits(e: INT) -> INT { ... }\n\n// The count bits of e starting at bit offset, moved down to bit 0. For i32,\n// the highest of them also fills every bit above. Expects offset + count <= 32.\nfn extractBits(e: INT, offset: u32, count: u32) -> INT { ... }\n\n// e with count bits starting at bit offset replaced by the lowest count bits\n// of newbits. Expects offset + count <= 32.\nfn insertBits(e: INT, newbits: INT, offset: u32, count: u32) -> INT { ... }\n\n// The index of the highest 1 bit, or for a negative i32 the highest 0 bit.\n// All bits set (-1 as i32) when there's no such bit.\nfn firstLeadingBit(e: INT) -> INT { ... }\n\n// The index of the lowest 1 bit. All bits set (-1 as i32) when e is 0.\nfn firstTrailingBit(e: INT) -> INT { ... }\n\n// Whether every component of e is true.\nfn all(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (!e[i]) {\n            return false;\n        }\n    }\n    return true;\n}\n\n// Whether any component of e is true.\nfn any(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (e[i]) {\n            return true;\n        }\n    }\n    return false;\n}\n\n// Choose between f and t based on cond. The argument order may surprise you.\n// WGSL has no ternary operator (cond ? t : f). All arguments are evaluated.\n// When ANY is a vector, cond can be a vecN<bool>.\nfn select(f: ANY, t: ANY, cond: bool) -> ANY {\n    if (cond) {\n        return t;\n    }\n    return f;\n}\n\n// Read the bits of e as type TO, e.g. bitcast<u32>(x) for hashing.\n// TO and FROM are NUMERIC types of the same size.\nfn bitcast<TO>(e: FROM) -> TO { ... }\n\n// Floats packed into a u32's bits, and unpacked. The spec rounds halves up;\n// some GPUs round them to even.\n\n// Pack four floats, clamped to -1 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8snorm(e: vec4f) -> u32 {\n    let v = vec4i(floor(0.5 + 127.0 * clamp(e, vec4f(-1.0), vec4f(1.0))));\n    let bytes = bitcast<vec4u>(v) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack four floats, clamped to 0 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8unorm(e: vec4f) -> u32 {\n    let bytes = vec4u(floor(0.5 + 255.0 * saturate(e)));\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack two floats, clamped to -1 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16snorm(e: vec2f) -> u32 {\n    let v = vec2i(floor(0.5 + 32767.0 * clamp(e, vec2f(-1.0), vec2f(1.0))));\n    let halves = bitcast<vec2u>(v) & vec2u(0xffff);\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats, clamped to 0 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16unorm(e: vec2f) -> u32 {\n    let halves = vec2u(floor(0.5 + 65535.0 * saturate(e)));\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats into a u32 as f16s: e.x in bits 0-15, e.y above.\n// Expects abs(e) <= 65504.\nfn pack2x16float(e: vec2f) -> u32 { ... }\n\n// Reverse pack4x8snorm: four floats from -1 to 1.\nfn unpack4x8snorm(e: u32) -> vec4f {\n    let v = bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n    return max(vec4f(v) / 127.0, vec4f(-1.0));\n}\n\n// Reverse pack4x8unorm: four floats from 0 to 1.\nfn unpack4x8unorm(e: u32) -> vec4f {\n    let v = (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n    return vec4f(v) / 255.0;\n}\n\n// Reverse pack2x16snorm: two floats from -1 to 1.\nfn unpack2x16snorm(e: u32) -> vec2f {\n    let v = bitcast<vec2i>(vec2u(e) << vec2u(16, 0)) >> vec2u(16);\n    return max(vec2f(v) / 32767.0, vec2f(-1.0));\n}\n\n// Reverse pack2x16unorm: two floats from 0 to 1.\nfn unpack2x16unorm(e: u32) -> vec2f {\n    let v = (vec2u(e) >> vec2u(0, 16)) & vec2u(0xffff);\n    return vec2f(v) / 65535.0;\n}\n\n// Reverse pack2x16float.\nfn unpack2x16float(e: u32) -> vec2f { ... }\n\n// Four 8-bit integers in a u32. These come from a WGSL language extension that\n// Chrome and Edge have had since version 123, and Firefox and Safari since\n// their first WebGPU release; a pack calling one won't compile in an older\n// browser.\n\n// Pack the lowest 8 bits of each of e's i32s into a u32: e.x in bits 0-7, etc.\nfn pack4xI8(e: vec4i) -> u32 {\n    let bytes = bitcast<vec4u>(e) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Like pack4xI8, for u32s.\nfn pack4xU8(e: vec4u) -> u32 {\n    let bytes = e & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// pack4xI8, with e clamped to -128 to 127 first.\nfn pack4xI8Clamp(e: vec4i) -> u32 {\n    return pack4xI8(clamp(e, vec4i(-128), vec4i(127)));\n}\n\n// pack4xU8, with e clamped to 0 to 255 first.\nfn pack4xU8Clamp(e: vec4u) -> u32 {\n    return pack4xU8(clamp(e, vec4u(0), vec4u(255)));\n}\n\n// Reverse pack4xI8: four i32s from -128 to 127.\nfn unpack4xI8(e: u32) -> vec4i {\n    return bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n}\n\n// Reverse pack4xU8: four u32s from 0 to 255.\nfn unpack4xU8(e: u32) -> vec4u {\n    return (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n}\n\n// dot() of the 4 i32s in e1 and e2, as unpack4xI8 reads them.\nfn dot4I8Packed(e1: u32, e2: u32) -> i32 {\n    return dot(unpack4xI8(e1), unpack4xI8(e2));\n}\n\n// dot() of the 4 u32s in e1 and e2, as unpack4xU8 reads them.\nfn dot4U8Packed(e1: u32, e2: u32) -> u32 {\n    return dot(unpack4xU8(e1), unpack4xU8(e2));\n}\n\n// Derivatives: how much e changes from one pixel to the next. Only in code a\n// surface or light hook reaches, and not where a per-fragment value, such as\n// a hook input, decides whether the call runs:\n// - inside an if, loop or switch that tests one\n// - after an early return under such a test\n// - right of a && or || that starts with one\n// Coarse versions can share one value across each 2x2 block of pixels; Fine\n// versions can't. The plain names might be either, chosen by the GPU.\n\n// The change in e from this pixel to the one on its right.\nfn dpdx(e: FLOAT) -> FLOAT { ... }\nfn dpdxCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdxFine(e: FLOAT) -> FLOAT { ... }\n\n// The change in e from this pixel to the one above it, same behaviour as GLSL.\n// Normally in WGSL, dpdy looks at the one below, so the engine negates it.\nfn dpdy(e: FLOAT) -> FLOAT { ... }\nfn dpdyCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdyFine(e: FLOAT) -> FLOAT { ... }\n\n// The total magnitude of changes in e to the right and above.\nfn fwidth(e: FLOAT) -> FLOAT {\n    return abs(dpdx(e)) + abs(dpdy(e));\n}\n\n// fwidth, from the Coarse derivatives.\nfn fwidthCoarse(e: FLOAT) -> FLOAT {\n    return abs(dpdxCoarse(e)) + abs(dpdyCoarse(e));\n}\n\n// fwidth, from the Fine derivatives.\nfn fwidthFine(e: FLOAT) -> FLOAT {\n    return abs(dpdxFine(e)) + abs(dpdyFine(e));\n}\n\n// Not available in packs, and what to use instead:\n// - f16: use f32. quantizeToF16 rounds to f16 precision, and pack2x16float\n//   stores two f16s in a u32.\n// - Textures, samplers and texture*: surface and light hooks can read atlas\n//   textures with bloxdTexel, bloxdTexelNeighbourhood and bloxdTextureSize,\n//   and any hook can read a built-in noise texture through the noise\n//   functions (bloxdValueNoise* and bloxdGradientNoise*).\n// - Buffers, buffer* and arrayLength: put data in a const array<type, length>.\n// - Atomics, atomic*, storageBarrier, textureBarrier, workgroupBarrier and\n//   workgroupUniformLoad: use a var. Each vertex and pixel gets its own.\n// - subgroup* and quad*: dpdx and dpdy give changes from one pixel to the next.\n"
                        }
                      }; Object.freeze(modules);
                      for (const mm in modules) Object.freeze(modules[mm]);