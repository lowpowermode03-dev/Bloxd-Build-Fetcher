export const id = 109;
export const ids = [109, 122, 133];
export const modules = {
    7981: (tt, rt, Bt) => {
        Bt.r(rt), Bt.d(rt, {
          default: () => LL
        });
        var kt = Bt(69),
          St = Bt(1313),
          Nt = Bt.n(St),
          gt = Bt(1986),
          Lt = Bt(1989),
          Yt = Bt(13),
          Dt = Bt(91),
          dt = Bt(7990),
          xt = Bt(8004),
          nt = Bt(8010),
          Ut = Bt(5585),
          Mt = Bt(1338);
        const it = "/textures/docs/icons";

        function Wt(tt) {
          let {
            name: rt,
            isTinted: Bt,
            className: kt,
            style: St
          } = tt;
          const gt = `${it}/${rt}.png`;
          return Bt ? (0, Mt.jsxs)("span", {
            className: Nt()("DocsPixelIcon", "Tinted", kt),
            "aria-hidden": "true",
            style: St,
            children: [(0, Mt.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${gt}")`,
                WebkitMaskImage: `url("${gt}")`
              }
            }), (0, Mt.jsx)("img", {
              src: gt,
              alt: ""
            })]
          }) : (0, Mt.jsx)("img", {
            className: Nt()("DocsPixelIcon", kt),
            src: gt,
            alt: "",
            "aria-hidden": "true",
            style: St
          })
        }
        const ft = 1500;

        function Kt() {
          const [tt, rt] = (0, kt.useState)(null);
          (0, kt.useEffect)((() => {
            if (null === tt) return;
            const Bt = setTimeout((() => {
              rt(null)
            }), ft);
            return () => {
              clearTimeout(Bt)
            }
          }), [tt]);
          return [tt, tt => {
            (0, Ut.l)(tt).then((() => {
              rt({
                text: tt,
                failed: !1
              })
            }), (Bt => {
              console.error("Could not copy to the clipboard", Bt), rt({
                text: tt,
                failed: !0
              })
            }))
          }]
        }

        function Zt(tt) {
          let {
            text: rt,
            label: Bt,
            className: kt
          } = tt;
          const [St, gt] = Kt(), Lt = !1 === (null === St || void 0 === St ? void 0 : St.failed);
          return (0, Mt.jsxs)("button", {
            type: "button",
            className: Nt()("DocsCopyButton", kt, {
              Copied: Lt
            }),
            title: "Copy to clipboard",
            "aria-label": Bt ? void 0 : `Copy ${rt}`,
            onClick: tt => {
              tt.stopPropagation(), gt(rt)
            },
            children: [(0, Mt.jsx)(Wt, {
              name: Lt ? "check" : "copy"
            }), Bt && (0, Mt.jsx)("span", {
              children: Lt ? "Copied" : null !== St && void 0 !== St && St.failed ? "Copy failed" : Bt
            })]
          })
        }
        const Xt = "vec[234N][fiuh]?|mat[234CRN]x[234CRN][fh]?",
          Qt = new RegExp(`(?:${Xt}|array|ptr)<[^<>]*(?:<[^<>]*>[^<>]*)?>|(?:vec[234N][fiuh]|mat[234CRN]x[234CRN][fh]|f32|f16|i32|u32)\\b`, "y");

        function wt(tt, rt) {
          let Bt = "",
            kt = 0;
          for (; kt < tt.length;) {
            var St;
            const Nt = null !== (St = tt[kt - 1]) && void 0 !== St ? St : " ",
              gt = !/[\w`#.]/.test(Nt) ? ht(tt, kt, rt) : 0;
            gt > 0 ? (Bt += `\`${tt.slice(kt,kt+gt)}\``, kt += gt) : (Bt += tt[kt], kt++)
          }
          return Bt
        }

        function ht(tt, rt, Bt) {
          var kt;
          const St = tt.slice(rt),
            Nt = /^#(?:ifdef|ifndef|else|endif|define)\b/.exec(St);
          if (Nt) return Nt[0].length;
          const gt = /^[\w-]+\.(?:png|md|wgsl|json|zip)\b/.exec(St);
          if (gt) return gt[0].length;
          Qt.lastIndex = 0;
          const Lt = Qt.exec(St);
          if (Lt) return Lt[0].length + jt(St, Lt[0].length);
          const Yt = /^!?([A-Za-z_]\w*)/.exec(St);
          if (!Yt) return 0;
          const Dt = Yt[1],
            dt = /^(?:bloxd[A-Z0-9]|Bloxd[A-Z]|BLOXD_)/.test(Dt);
          let xt = Yt[0].length;
          if ((dt || /^[a-z]/.test(Dt)) && "*" === St[xt] && !/\w/.test(null !== (kt = St[xt + 1]) && void 0 !== kt ? kt : "")) return xt + 1;
          const nt = /^<[\w<>, ]*>/.exec(St.slice(xt)),
            Ut = xt + (nt && Bt.has(Dt) ? nt[0].length : 0),
            Mt = jt(St, Ut);
          if (Mt > 0 && (dt || Bt.has(Dt))) xt = Ut + Mt;
          else if (!dt && ! function(tt, rt) {
              return rt.has(tt) && !Ot.has(tt) || /^[a-z][a-z0-9]*[A-Z0-9]\w*$/.test(tt)
            }(Dt, Bt)) return 0;
          const it = /^(?:\.[A-Za-z_]\w*)+/.exec(St.slice(xt));
          return xt + (it ? it[0].length : 0)
        }
        const Ot = new Set("abs all any ceil clamp cross degrees distance dot exp floor length log max min pow radians round select sign step".split(" "));

        function jt(tt, rt) {
          if ("(" !== tt[rt]) return 0;
          let Bt = 0;
          for (let kt = rt; kt < tt.length; kt++)
            if ("(" === tt[kt]) Bt++;
            else if (")" === tt[kt] && (Bt--, 0 === Bt)) return kt - rt + 1;
          return 0
        }

        function Pt(tt, rt) {
          const Bt = [];
          let kt = [],
            St = [],
            Nt = !1;
          const gt = () => {
              kt.length > 0 && (Bt.push(wt(kt.join(" "), rt)), kt = [])
            },
            Lt = () => {
              St.length > 0 && (Bt.push(St.map((tt => `- ${wt(tt,rt)}`)).join("\n")), St = []), Nt = !1
            };
          for (const Yt of tt) {
            const tt = /^([A-Z][A-Z/]+):\s+(.*)$/.exec(Yt);
            "" === Yt.trim() ? (gt(), Lt()) : Yt.startsWith("- ") ? (gt(), St.push(Yt.slice(2))) : tt ? (gt(), St.push(`**${tt[1]}**: ${tt[2]}`)) : /^\s/.test(Yt) && St.length > 0 ? St[St.length - 1] += ` ${Yt.trim()}` : Nt ? St.push(Yt) : /^\w+:$/.test(Yt) && 0 === kt.length ? (Lt(), kt.push(Yt), gt(), Nt = !0) : (Lt(), kt.push(Yt))
          }
          return gt(), Lt(), Bt.join("\n\n")
        }
        dt.d.registerLanguage("javascript", xt.e), dt.d.registerLanguage("typescript", nt.b), dt.d.registerLanguage("wgsl", (function(tt) {
          return {
            name: "WGSL",
            keywords: {
              keyword: "alias break case const const_assert continue continuing default discard else fn for if let loop override return struct switch var while private function",
              type: "bool f16 f32 i32 u32 array atomic ptr",
              literal: ["true", "false"]
            },
            contains: [tt.C_LINE_COMMENT_MODE, tt.C_BLOCK_COMMENT_MODE, {
              scope: "meta",
              match: /^\s*#(?:ifdef|ifndef|else|endif|define)\b.*$/
            }, {
              scope: "type",
              match: new RegExp(`\\b(?:${Xt}|Bloxd\\w*)\\b`)
            }, {
              scope: "number",
              match: /\b(?:0[xX][0-9a-fA-F]+|\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)[fhiu]?\b/
            }, {
              scope: "title.function",
              match: /\b(?!(?:if|for|while|switch|return|loop)\b)[A-Za-z_]\w*(?=\s*(?:<[\w<>, ]*>)?\()/
            }]
          }
        }));
        const ct = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript",
            wgsl: "wgsl"
          },
          bt = {
            javascript: "JavaScript",
            typescript: "TypeScript",
            wgsl: "WGSL"
          },
          mt = 24;

        function yt(tt) {
          let {
            code: rt,
            lang: Bt,
            compact: St = !1
          } = tt;
          const gt = (0, kt.useMemo)((() => function(tt, rt) {
              const Bt = ct[rt];
              return Bt ? dt.d.highlight(tt, {
                language: Bt
              }).value : tt.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(rt, Bt)), [rt, Bt]),
            Lt = rt.split("\n").length,
            Yt = !St && Lt > mt + 6,
            [Dt, xt] = (0, kt.useState)(!1),
            nt = ct[Bt];
          return (0, Mt.jsxs)("div", {
            className: Nt()("DocsCodeBlock", {
              Compact: St,
              Collapsed: Yt && !Dt
            }),
            children: [!St && (0, Mt.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, Mt.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: nt ? bt[nt] : "Text"
              }), (0, Mt.jsx)(Zt, {
                text: rt,
                label: "Copy"
              })]
            }), (0, Mt.jsx)("pre", {
              children: (0, Mt.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: gt
                }
              })
            }), Yt && (0, Mt.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": Dt,
              onClick: () => {
                xt(!Dt)
              },
              children: [(0, Mt.jsx)(Wt, {
                name: Dt ? "chevron-up" : "chevron-down"
              }), Dt ? "Show less" : `Show all ${Lt} lines`]
            })]
          })
        }
        var Ft = Bt(8045);
        var pt = Bt(8016);
        const st = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function Ct(tt) {
          const rt = new Map;
          let Bt, kt = [],
            St = !1;
          const Nt = () => {
            Bt && rt.set(Bt.name, Bt.lines.join("\n").trimEnd())
          };
          for (const gt of tt.split("\n")) {
            const tt = gt.match(st);
            St || gt.startsWith("/*") ? (St || (Nt(), Bt = void 0), kt.push(gt), St = !gt.includes("*/")) : tt ? (Nt(), Bt = {
              name: tt[1],
              lines: [...kt, gt]
            }, kt = []) : Bt && (gt.startsWith(" ") || gt.startsWith("\t") || /^[}\])|]/.test(gt)) ? Bt.lines.push(gt) : Bt && "" !== gt.trim() && (Nt(), Bt = void 0)
          }
          return Nt(), rt
        }
        var Vt = Bt(8031),
          Tt = Bt(8034),
          ut = Bt(8043);
        const Jt = "# Block Textures\n\nThe 1034 block textures a shader pack can name, the texture pack files and the\nblocks that use them. After `bloxdTextureId`, case and underscores don't matter,\nso `bloxdTextureIdGrassTop` and `bloxdTextureId_grass_top` are the same texture.\nAnimated textures are named without their frame number.\nSee `bloxdTexel` in `bloxd-api.wgsl` for how to read them.\n\n| Name                                           | File                                          | Blocks |\n| ---------------------------------------------- | --------------------------------------------- | --- |\n| `bloxdTextureIdAlloyKilnBack`                  | `alloy_kiln_back.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnFront`                 | `alloy_kiln_front.png`                        | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSide`                  | `alloy_kiln_side.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSideRunning`           | `alloy_kiln_side_running0.png` (0-3)          | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnTop`                   | `alloy_kiln_top.png`                          | Alloy Kiln |\n| `bloxdTextureIdAndesiteBrick`                  | `andesite_brick.png`                          | Andesite Bricks, Andesite Bricks Slab, Andesite Bricks Stairs |\n| `bloxdTextureIdAppleBlockBottom`               | `apple_block_bottom.png`                      | Apple Block |\n| `bloxdTextureIdAppleBlockSide`                 | `apple_block_side.png`                        | Apple Block |\n| `bloxdTextureIdAppleBlockTop`                  | `apple_block_top.png`                         | Apple Block |\n| `bloxdTextureIdArmourLuckyBlock`               | `armour_lucky_block.png`                      | Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockRare`           | `armour_lucky_block_rare.png`                 | Rare Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockSuper`          | `armour_lucky_block_super.png`                | Super Armour Lucky Block |\n| `bloxdTextureIdAsh`                            | `ash.png`                                     | Ash |\n| `bloxdTextureIdAtomicBenchSide`                | `atomic_bench_side.png`                       | Atomic Bench |\n| `bloxdTextureIdAtomicBenchTop`                 | `atomic_bench_top.png`                        | Atomic Bench |\n| `bloxdTextureIdAtomicBombSide`                 | `atomic_bomb_side.png`                        | Atomic Bomb |\n| `bloxdTextureIdAtomicBombTop`                  | `atomic_bomb_top.png`                         | Atomic Bomb |\n| `bloxdTextureIdAtomicSpire`                    | `atomic_spire.png`                            | _Atomic Spire |\n| `bloxdTextureIdAutoBenchBack`                  | `auto_bench_back.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchFront`                 | `auto_bench_front.png`                        | Assembler |\n| `bloxdTextureIdAutoBenchSide`                  | `auto_bench_side.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchSideRunning`           | `auto_bench_side_running0.png` (0-3)          | Assembler |\n| `bloxdTextureIdAutoBenchTop`                   | `auto_bench_top.png`                          | Assembler |\n| `bloxdTextureIdAutocrafterBottom`              | `autocrafter_bottom.png`                      | Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteBottom`        | `autocrafter_lunite_bottom.png`               | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteSide`          | `autocrafter_lunite_side.png`                 | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterSide`                | `autocrafter_side.png`                        | Auto Crafter |\n| `bloxdTextureIdBananaBlockSide`                | `banana_block_side.png`                       | Banana Block |\n| `bloxdTextureIdBananaBlockTop`                 | `banana_block_top.png`                        | Banana Block |\n| `bloxdTextureIdBatteryCasing`                  | `battery_casing.png`                          | Battery Casing, Battery Controller |\n| `bloxdTextureIdBatteryCell`                    | `battery_cell.png`                            | Battery Cell |\n| `bloxdTextureIdBatteryCellBottom`              | `battery_cell_bottom.png`                     | Battery Cell |\n| `bloxdTextureIdBatteryCellRunning`             | `battery_cell_running0.png` (0-3)             | Battery Cell |\n| `bloxdTextureIdBatteryCellTop`                 | `battery_cell_top.png`                        | Battery Cell |\n| `bloxdTextureIdBatteryControllerFront`         | `battery_controller_front.png`                | Battery Controller |\n| `bloxdTextureIdBatteryControllerFrontRunning`  | `battery_controller_front_running0.png` (0-3) | Battery Controller |\n| `bloxdTextureIdBeacon`                         | `beacon.png`                                  | Beacon |\n| `bloxdTextureIdBedrock`                        | `bedrock.png`                                 | Bedrock |\n| `bloxdTextureIdBeetrootBlockBottom`            | `beetroot_block_bottom.png`                   | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockSide`              | `beetroot_block_side.png`                     | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockTop`               | `beetroot_block_top.png`                      | Beetroot Block |\n| `bloxdTextureIdBeltDropSide`                   | `belt_drop_side.png`                          | Belt Drop |\n| `bloxdTextureIdBeltDropTop`                    | `belt_drop_top.png`                           | Belt Drop |\n| `bloxdTextureIdBeltLiftSide`                   | `belt_lift_side.png`                          | Belt Lift |\n| `bloxdTextureIdBeltLiftTop`                    | `belt_lift_top.png`                           | Belt Lift |\n| `bloxdTextureIdBeltLoaderSlabFront`            | `belt_loader_slab_front.png`                  | Belt Loader |\n| `bloxdTextureIdBeltLoaderTop`                  | `belt_loader_top.png`                         | Belt Loader |\n| `bloxdTextureIdBeltTunnelBack`                 | `belt_tunnel_back.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelExitTop`              | `belt_tunnel_exit_top.png`                    | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelMouth`                | `belt_tunnel_mouth.png`                       | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelSide`                 | `belt_tunnel_side.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelTop`                  | `belt_tunnel_top.png`                         | Belt Tunnel |\n| `bloxdTextureIdBlackConcrete`                  | `black_concrete.png`                          | Black Concrete, Black Concrete Slab, Black Concrete Stairs |\n| `bloxdTextureIdBlackGlazedTerracotta`          | `black_glazed_terracotta.png`                 | Black Ceramic |\n| `bloxdTextureIdBlackPlanks`                    | `black_planks.png`                            | Black Planks |\n| `bloxdTextureIdBlackPortal`                    | `black_portal0.png` (0-3)                     | Black Portal |\n| `bloxdTextureIdBlackSpawnBlockSide`            | `black_spawn_block_side.png`                  | Spawn Block (Black) |\n| `bloxdTextureIdBlackSpawnBlockTop`             | `black_spawn_block_top.png`                   | Spawn Block (Black) |\n| `bloxdTextureIdBlockDestroyerTntSide`          | `block_destroyer_tnt_side.png`                | Block Destroyer TNT |\n| `bloxdTextureIdBlockDestroyerTntTop`           | `block_destroyer_tnt_top.png`                 | Block Destroyer TNT |\n| `bloxdTextureIdBlueConcrete`                   | `blue_concrete.png`                           | Blue Concrete, Blue Concrete Slab, Blue Concrete Stairs |\n| `bloxdTextureIdBlueGenSpawnCoal`               | `blue_gen_spawn_coal.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnIron`               | `blue_gen_spawn_iron.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnTop`                | `blue_gen_spawn_top.png`                      | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGlazedTerracotta`           | `blue_glazed_terracotta.png`                  | Blue Ceramic |\n| `bloxdTextureIdBlueLuckyBlock`                 | `blue_lucky_block.png`                        | Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockRare`             | `blue_lucky_block_rare.png`                   | Rare Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockSuper`            | `blue_lucky_block_super.png`                  | Super Armour Lucky Block |\n| `bloxdTextureIdBluePlanks`                     | `blue_planks.png`                             | Blue Planks |\n| `bloxdTextureIdBluePortal`                     | `blue_portal0.png` (0-3)                      | Blue Portal |\n| `bloxdTextureIdBlueSpawnBlockSide`             | `blue_spawn_block_side.png`                   | Spawn Block (Blue) |\n| `bloxdTextureIdBlueSpawnBlockTop`              | `blue_spawn_block_top.png`                    | Goal Block (Blue), Spawn Block (Blue) |\n| `bloxdTextureIdBoneBlockSide`                  | `bone_block_side.png`                         | Bone Block |\n| `bloxdTextureIdBoneBlockTop`                   | `bone_block_top.png`                          | Bone Block |\n| `bloxdTextureIdBookshelf`                      | `bookshelf.png`                               | Bookshelf |\n| `bloxdTextureIdBookshelf1`                     | `bookshelf_1.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf2`                     | `bookshelf_2.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf3`                     | `bookshelf_3.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf4`                     | `bookshelf_4.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf5`                     | `bookshelf_5.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelfEmpty`                 | `bookshelf_empty.png`                         | Empty Bookshelf |\n| `bloxdTextureIdBouncyBombBlock`                | `bouncy_bomb_block.png`                       | Bouncy Bomb Block |\n| `bloxdTextureIdBowlingAlleyFloor`              | `bowling_alley_floor.png`                     | Bowling Alley Floor |\n| `bloxdTextureIdBreadBlockBack`                 | `bread_block_back.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockFront`                | `bread_block_front.png`                       | Bread Block |\n| `bloxdTextureIdBreadBlockSide`                 | `bread_block_side.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockTop`                  | `bread_block_top.png`                         | Bread Block |\n| `bloxdTextureIdBrick`                          | `brick.png`                                   | Bricks, Bricks Slab, Bricks Stairs |\n| `bloxdTextureIdBrownConcrete`                  | `brown_concrete.png`                          | Brown Concrete, Brown Concrete Slab, Brown Concrete Stairs |\n| `bloxdTextureIdBrownGlazedTerracotta`          | `brown_glazed_terracotta.png`                 | Brown Ceramic |\n| `bloxdTextureIdBrownMushroomBlock`             | `brown_mushroom_block.png`                    | Brown Mushroom Block |\n| `bloxdTextureIdBrownPlanks`                    | `brown_planks.png`                            | Brown Planks |\n| `bloxdTextureIdBrownPortal`                    | `brown_portal0.png` (0-3)                     | Brown Portal |\n| `bloxdTextureIdBrownSpawnBlockSide`            | `brown_spawn_block_side.png`                  | Spawn Block (Brown) |\n| `bloxdTextureIdBrownSpawnBlockTop`             | `brown_spawn_block_top.png`                   | Spawn Block (Brown) |\n| `bloxdTextureIdBuildingLuckyBlock`             | `building_lucky_block.png`                    | Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockRare`         | `building_lucky_block_rare.png`               | Rare Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockSuper`        | `building_lucky_block_super.png`              | Super Building Lucky Block |\n| `bloxdTextureIdBurnerDrillBack`                | `burner_drill_back.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillBottom`              | `burner_drill_bottom.png`                     | Burner Drill |\n| `bloxdTextureIdBurnerDrillFront`               | `burner_drill_front.png`                      | Burner Drill |\n| `bloxdTextureIdBurnerDrillSide`                | `burner_drill_side.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillSideRunning`         | `burner_drill_side_running0.png` (0-3)        | Burner Drill |\n| `bloxdTextureIdBurnerDrillTop`                 | `burner_drill_top.png`                        | Burner Drill |\n| `bloxdTextureIdCactusDry`                      | `cactus_dry.png`                              | Dry Fat Cactus |\n| `bloxdTextureIdCactusTop`                      | `cactus_top.png`                              | Fat Cactus |\n| `bloxdTextureIdCarrotBlockBottom`              | `carrot_block_bottom.png`                     | Carrot Block |\n| `bloxdTextureIdCarrotBlockSide`                | `carrot_block_side.png`                       | Carrot Block |\n| `bloxdTextureIdCarrotBlockTop`                 | `carrot_block_top.png`                        | Carrot Block, Carrot Helper |\n| `bloxdTextureIdCarvedMessyStone`               | `carved_messy_stone.png`                      | Carved Messy Stone |\n| `bloxdTextureIdCarvedPumpkin`                  | `carved_pumpkin.png`                          | Carved Pumpkin |\n| `bloxdTextureIdCentrifugeBack`                 | `centrifuge_back.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeBackRunning`          | `centrifuge_back_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeBottom`               | `centrifuge_bottom.png`                       | Centrifuge |\n| `bloxdTextureIdCentrifugeSide`                 | `centrifuge_side.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlip`             | `centrifuge_side_flip.png`                    | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlipRunning`      | `centrifuge_side_flip_running0.png` (0-3)     | Centrifuge |\n| `bloxdTextureIdCentrifugeSideRunning`          | `centrifuge_side_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeTop`                  | `centrifuge_top.png`                          | Centrifuge |\n| `bloxdTextureIdChalk`                          | `chalk.png`                                   | Chalk |\n| `bloxdTextureIdChalkBlack`                     | `chalk_black.png`                             | Black Chalk, Black Chalk Slab, Black Chalk Stairs |\n| `bloxdTextureIdChalkBlue`                      | `chalk_blue.png`                              | Blue Chalk, Blue Chalk Slab, Blue Chalk Stairs |\n| `bloxdTextureIdChalkBricksBlack`               | `chalk_bricks_black.png`                      | Black Chalk Bricks, Black Chalk Bricks Slab, Black Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBlue`                | `chalk_bricks_blue.png`                       | Blue Chalk Bricks, Blue Chalk Bricks Slab, Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBrown`               | `chalk_bricks_brown.png`                      | Brown Chalk Bricks, Brown Chalk Bricks Slab, Brown Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksCyan`                | `chalk_bricks_cyan.png`                       | Cyan Chalk Bricks, Cyan Chalk Bricks Slab, Cyan Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGray`                | `chalk_bricks_gray.png`                       | Gray Chalk Bricks, Gray Chalk Bricks Slab, Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGreen`               | `chalk_bricks_green.png`                      | Green Chalk Bricks, Green Chalk Bricks Slab, Green Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightBlue`           | `chalk_bricks_light_blue.png`                 | Light Blue Chalk Bricks, Light Blue Chalk Bricks Slab, Light Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightGray`           | `chalk_bricks_light_gray.png`                 | Light Gray Chalk Bricks, Light Gray Chalk Bricks Slab, Light Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLime`                | `chalk_bricks_lime.png`                       | Lime Chalk Bricks, Lime Chalk Bricks Slab, Lime Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksMagenta`             | `chalk_bricks_magenta.png`                    | Magenta Chalk Bricks, Magenta Chalk Bricks Slab, Magenta Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksOrange`              | `chalk_bricks_orange.png`                     | Orange Chalk Bricks, Orange Chalk Bricks Slab, Orange Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPink`                | `chalk_bricks_pink.png`                       | Pink Chalk Bricks, Pink Chalk Bricks Slab, Pink Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPurple`              | `chalk_bricks_purple.png`                     | Purple Chalk Bricks, Purple Chalk Bricks Slab, Purple Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksRed`                 | `chalk_bricks_red.png`                        | Red Chalk Bricks, Red Chalk Bricks Slab, Red Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksSlabSideBlack`       | `chalk_bricks_slab_side_black.png`            | Black Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBlue`        | `chalk_bricks_slab_side_blue.png`             | Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBrown`       | `chalk_bricks_slab_side_brown.png`            | Brown Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideCyan`        | `chalk_bricks_slab_side_cyan.png`             | Cyan Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGray`        | `chalk_bricks_slab_side_gray.png`             | Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGreen`       | `chalk_bricks_slab_side_green.png`            | Green Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightBlue`   | `chalk_bricks_slab_side_light_blue.png`       | Light Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightGray`   | `chalk_bricks_slab_side_light_gray.png`       | Light Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLime`        | `chalk_bricks_slab_side_lime.png`             | Lime Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideMagenta`     | `chalk_bricks_slab_side_magenta.png`          | Magenta Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideOrange`      | `chalk_bricks_slab_side_orange.png`           | Orange Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePink`        | `chalk_bricks_slab_side_pink.png`             | Pink Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePurple`      | `chalk_bricks_slab_side_purple.png`           | Purple Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideRed`         | `chalk_bricks_slab_side_red.png`              | Red Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideWhite`       | `chalk_bricks_slab_side_white.png`            | White Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideYellow`      | `chalk_bricks_slab_side_yellow.png`           | Yellow Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksWhite`               | `chalk_bricks_white.png`                      | White Chalk Bricks, White Chalk Bricks Slab, White Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksYellow`              | `chalk_bricks_yellow.png`                     | Yellow Chalk Bricks, Yellow Chalk Bricks Slab, Yellow Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBrown`                     | `chalk_brown.png`                             | Brown Chalk, Brown Chalk Slab, Brown Chalk Stairs |\n| `bloxdTextureIdChalkCyan`                      | `chalk_cyan.png`                              | Cyan Chalk, Cyan Chalk Slab, Cyan Chalk Stairs |\n| `bloxdTextureIdChalkGray`                      | `chalk_gray.png`                              | Gray Chalk, Gray Chalk Slab, Gray Chalk Stairs |\n| `bloxdTextureIdChalkGreen`                     | `chalk_green.png`                             | Green Chalk, Green Chalk Slab, Green Chalk Stairs |\n| `bloxdTextureIdChalkLightBlue`                 | `chalk_light_blue.png`                        | Light Blue Chalk, Light Blue Chalk Slab, Light Blue Chalk Stairs |\n| `bloxdTextureIdChalkLightGray`                 | `chalk_light_gray.png`                        | Light Gray Chalk, Light Gray Chalk Slab, Light Gray Chalk Stairs |\n| `bloxdTextureIdChalkLime`                      | `chalk_lime.png`                              | Lime Chalk, Lime Chalk Slab, Lime Chalk Stairs |\n| `bloxdTextureIdChalkMagenta`                   | `chalk_magenta.png`                           | Magenta Chalk, Magenta Chalk Slab, Magenta Chalk Stairs |\n| `bloxdTextureIdChalkOrange`                    | `chalk_orange.png`                            | Orange Chalk, Orange Chalk Slab, Orange Chalk Stairs |\n| `bloxdTextureIdChalkPink`                      | `chalk_pink.png`                              | Pink Chalk, Pink Chalk Slab, Pink Chalk Stairs |\n| `bloxdTextureIdChalkPurple`                    | `chalk_purple.png`                            | Purple Chalk, Purple Chalk Slab, Purple Chalk Stairs |\n| `bloxdTextureIdChalkRed`                       | `chalk_red.png`                               | Red Chalk, Red Chalk Slab, Red Chalk Stairs |\n| `bloxdTextureIdChalkWhite`                     | `chalk_white.png`                             | White Chalk, White Chalk Slab, White Chalk Stairs |\n| `bloxdTextureIdChalkYellow`                    | `chalk_yellow.png`                            | Yellow Chalk, Yellow Chalk Slab, Yellow Chalk Stairs |\n| `bloxdTextureIdChargeVaultSide`                | `charge_vault_side.png`                       | Charge Vault |\n| `bloxdTextureIdChargeVaultTop`                 | `charge_vault_top.png`                        | Charge Vault |\n| `bloxdTextureIdChargingPadSide`                | `charging_pad_side.png`                       | Charging Pad |\n| `bloxdTextureIdChargingPadTop`                 | `charging_pad_top.png`                        | Charging Pad |\n| `bloxdTextureIdCheckpointBlock`                | `checkpoint_block.png`                        | Checkpoint Block |\n| `bloxdTextureIdCherryBlockBottom`              | `cherry_block_bottom.png`                     | Cherry Block |\n| `bloxdTextureIdCherryBlockSide`                | `cherry_block_side.png`                       | Cherry Block |\n| `bloxdTextureIdCherryBlockTop`                 | `cherry_block_top.png`                        | Cherry Block |\n| `bloxdTextureIdChestBack`                      | `chest_back.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestDoubleBackHi`              | `chest_double_back_hi.png`                    | Chest |\n| `bloxdTextureIdChestDoubleBackLo`              | `chest_double_back_lo.png`                    | Chest |\n| `bloxdTextureIdChestDoubleFrontHi`             | `chest_double_front_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleFrontLo`             | `chest_double_front_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Hi`              | `chest_double_top_1_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Lo`              | `chest_double_top_1_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Hi`              | `chest_double_top_2_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Lo`              | `chest_double_top_2_lo.png`                   | Chest |\n| `bloxdTextureIdChestFront`                     | `chest_front.png`                             | Chest, Loot Chest |\n| `bloxdTextureIdChestSide`                      | `chest_side.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestTop`                       | `chest_top.png`                               | Chest, Loot Chest |\n| `bloxdTextureIdChiliPepperBlockBottom`         | `chili_pepper_block_bottom.png`               | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockSide`           | `chili_pepper_block_side.png`                 | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockTop`            | `chili_pepper_block_top.png`                  | Chili Pepper Block |\n| `bloxdTextureIdChiseledRedSandstone`           | `chiseled_red_sandstone.png`                  | Engraved Red Sandstone, Engraved Red Sandstone Slab, Engraved Red Sandstone Stairs |\n| `bloxdTextureIdChiseledSandstone`              | `chiseled_sandstone.png`                      | Engraved Sandstone, Engraved Sandstone Slab, Engraved Sandstone Stairs |\n| `bloxdTextureIdClay`                           | `clay.png`                                    | Clay |\n| `bloxdTextureIdCoalBlock`                      | `coal_block.png`                              | Block of Coal |\n| `bloxdTextureIdCoalDeposit`                    | `coal_deposit.png`                            | Coal Deposit |\n| `bloxdTextureIdCoalOre`                        | `coal_ore.png`                                | Coal Ore |\n| `bloxdTextureIdCoarseDirt`                     | `coarse_dirt.png`                             | Messy Dirt |\n| `bloxdTextureIdCoconutBlockBottom`             | `coconut_block_bottom.png`                    | Coconut Block |\n| `bloxdTextureIdCoconutBlockSide`               | `coconut_block_side.png`                      | Coconut Block |\n| `bloxdTextureIdCoconutBlockTop`                | `coconut_block_top.png`                       | Coconut Block |\n| `bloxdTextureIdCodeBlock`                      | `code_block.png`                              | Code Block |\n| `bloxdTextureIdColliderBottom`                 | `collider_bottom.png`                         | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideOff`                | `collider_side_off.png`                       | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideRunning`            | `collider_side_running0.png` (0-15)           | Collider, _Collider Focus |\n| `bloxdTextureIdColliderTop`                    | `collider_top.png`                            | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdCometHeart`                     | `comet_heart.png`                             | Comet Heart |\n| `bloxdTextureIdCometOre`                       | `comet_ore.png`                               | Comet Ore |\n| `bloxdTextureIdCompressedMessyStone`           | `compressed_messy_stone.png`                  | Compressed Messy Stone |\n| `bloxdTextureIdCondenserBack`                  | `condenser_back.png`                          | Condenser |\n| `bloxdTextureIdCondenserBackRunning`           | `condenser_back_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserBottom`                | `condenser_bottom.png`                        | Condenser |\n| `bloxdTextureIdCondenserSide`                  | `condenser_side.png`                          | Condenser |\n| `bloxdTextureIdCondenserSideFlip`              | `condenser_side_flip.png`                     | Condenser |\n| `bloxdTextureIdCondenserSideFlipRunning`       | `condenser_side_flip_running0.png` (0-3)      | Condenser |\n| `bloxdTextureIdCondenserSideRunning`           | `condenser_side_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserTop`                   | `condenser_top.png`                           | Condenser |\n| `bloxdTextureIdConveyorBeltBottom`             | `conveyor_belt_bottom.png`                    | Belt Drop, Belt Lift, Belt Loader, Belt Tunnel, Conveyor Belt, Express Belt, Fast Belt, Fast Loader, Sorting Gate, Splitter |\n| `bloxdTextureIdConveyorBeltSlabSide`           | `conveyor_belt_slab_side.png`                 | Belt Loader, Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTop`                | `conveyor_belt_top.png`                       | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnLeft`           | `conveyor_belt_turn_left.png`                 | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnRight`          | `conveyor_belt_turn_right.png`                | Conveyor Belt |\n| `bloxdTextureIdCoolantChannel`                 | `coolant_channel0.png` (0-3)                  | Coolant Channel |\n| `bloxdTextureIdCoolantMixerBack`               | `coolant_mixer_back.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBackRunning`        | `coolant_mixer_back_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBottom`             | `coolant_mixer_bottom.png`                    | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSide`               | `coolant_mixer_side.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlip`           | `coolant_mixer_side_flip.png`                 | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlipRunning`    | `coolant_mixer_side_flip_running0.png` (0-3)  | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideRunning`        | `coolant_mixer_side_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerTop`                | `coolant_mixer_top.png`                       | Coolant Mixer |\n| `bloxdTextureIdCopperBlock`                    | `copper_block.png`                            | Copper Block |\n| `bloxdTextureIdCopperDeposit`                  | `copper_deposit.png`                          | Copper Deposit |\n| `bloxdTextureIdCopperOre`                      | `copper_ore.png`                              | Copper Ore |\n| `bloxdTextureIdCornBlockBottom`                | `corn_block_bottom.png`                       | Corn Block |\n| `bloxdTextureIdCornBlockSide`                  | `corn_block_side.png`                         | Corn Block |\n| `bloxdTextureIdCornBlockTop`                   | `corn_block_top.png`                          | Corn Block |\n| `bloxdTextureIdCraftingTableTop`               | `crafting_table_top.png`                      | Auto Crafter, Lunite Auto Crafter |\n| `bloxdTextureIdCrate`                          | `crate.png`                                   | Carrot Helper, Crate, Hollow Crate, Melon Helper, Wheat Helper |\n| `bloxdTextureIdCropHarvesterBack`              | `crop_harvester_back.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterBackRunning`       | `crop_harvester_back_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterFront`             | `crop_harvester_front.png`                    | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSide`              | `crop_harvester_side.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSideRunning`       | `crop_harvester_side_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterTop`               | `crop_harvester_top.png`                      | Crop Harvester |\n| `bloxdTextureIdCrusherBack`                    | `crusher_back.png`                            | Crusher |\n| `bloxdTextureIdCrusherFront`                   | `crusher_front.png`                           | Crusher |\n| `bloxdTextureIdCrusherSide`                    | `crusher_side.png`                            | Crusher |\n| `bloxdTextureIdCrusherSideRunning`             | `crusher_side_running0.png` (0-3)             | Crusher |\n| `bloxdTextureIdCrusherTop`                     | `crusher_top.png`                             | Crusher |\n| `bloxdTextureIdCrystalBlock`                   | `crystal_block.png`                           | Crystal Block |\n| `bloxdTextureIdCrystalVatBack`                 | `crystal_vat_back.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatFront`                | `crystal_vat_front.png`                       | Crystal Vat |\n| `bloxdTextureIdCrystalVatSide`                 | `crystal_vat_side.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatSideRunning`          | `crystal_vat_side_running0.png` (0-3)         | Crystal Vat |\n| `bloxdTextureIdCrystalVatTop`                  | `crystal_vat_top.png`                         | Crystal Vat |\n| `bloxdTextureIdCustomLobbyBlockSide`           | `custom_lobby_block_side.png`                 | Custom Lobby Block |\n| `bloxdTextureIdCustomLobbyBlockTop`            | `custom_lobby_block_top.png`                  | Custom Lobby Block |\n| `bloxdTextureIdCutRedSandstone`                | `cut_red_sandstone.png`                       | Marked Red Sandstone, Marked Red Sandstone Slab, Marked Red Sandstone Stairs |\n| `bloxdTextureIdCutSandstone`                   | `cut_sandstone.png`                           | Marked Sandstone, Marked Sandstone Slab, Marked Sandstone Stairs |\n| `bloxdTextureIdCyanConcrete`                   | `cyan_concrete.png`                           | Cyan Concrete, Cyan Concrete Slab, Cyan Concrete Stairs |\n| `bloxdTextureIdCyanGenSpawnCoal`               | `cyan_gen_spawn_coal.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnIron`               | `cyan_gen_spawn_iron.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnTop`                | `cyan_gen_spawn_top.png`                      | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGlazedTerracotta`           | `cyan_glazed_terracotta.png`                  | Cyan Ceramic |\n| `bloxdTextureIdCyanPlanks`                     | `cyan_planks.png`                             | Cyan Planks |\n| `bloxdTextureIdCyanPortal`                     | `cyan_portal0.png` (0-3)                      | Cyan Portal |\n| `bloxdTextureIdCyanSpawnBlockSide`             | `cyan_spawn_block_side.png`                   | Spawn Block (Cyan) |\n| `bloxdTextureIdCyanSpawnBlockTop`              | `cyan_spawn_block_top.png`                    | Spawn Block (Cyan) |\n| `bloxdTextureIdDarkGreenBricks`                | `dark_green_bricks.png`                       | Dark Green Bricks |\n| `bloxdTextureIdDarkstone`                      | `darkstone.png`                               | Darkstone |\n| `bloxdTextureIdDarkstoneBricks`                | `darkstone_bricks.png`                        | Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksCracked`         | `darkstone_bricks_cracked.png`                | Cracked Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksLava`            | `darkstone_bricks_lava.png`                   | Molten Darkstone Bricks |\n| `bloxdTextureIdDarkstoneEngraved`              | `darkstone_engraved.png`                      | Engraved Darkstone |\n| `bloxdTextureIdDarkstoneSmooth`                | `darkstone_smooth.png`                        | Smooth Darkstone |\n| `bloxdTextureIdDeepDrillBack`                  | `deep_drill_back.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillBottom`                | `deep_drill_bottom.png`                       | Deep Drill |\n| `bloxdTextureIdDeepDrillFront`                 | `deep_drill_front.png`                        | Deep Drill |\n| `bloxdTextureIdDeepDrillSide`                  | `deep_drill_side.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillSideRunning`           | `deep_drill_side_running0.png` (0-3)          | Deep Drill |\n| `bloxdTextureIdDeepDrillTop`                   | `deep_drill_top.png`                          | Deep Drill |\n| `bloxdTextureIdDenseSiloSide`                  | `dense_silo_side.png`                         | Dense Silo |\n| `bloxdTextureIdDenseSiloTop`                   | `dense_silo_top.png`                          | Dense Silo |\n| `bloxdTextureIdDiamondBlock`                   | `diamond_block.png`                           | Block of Diamond |\n| `bloxdTextureIdDiamondGenSpawnSide`            | `diamond_gen_spawn_side.png`                  | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondGenSpawnTop`             | `diamond_gen_spawn_top.png`                   | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondOre`                     | `diamond_ore.png`                             | Diamond Ore |\n| `bloxdTextureIdDioriteBrick`                   | `diorite_brick.png`                           | Diorite Bricks, Diorite Bricks Slab, Diorite Bricks Stairs |\n| `bloxdTextureIdDirt`                           | `dirt.png`                                    | Dirt, Dirt Slab, Dry Grass Block, Grass Block, Jungle Grass Block, Pine Grass Block |\n| `bloxdTextureIdDropLocationBlockSide`          | `drop_location_block_side.png`                | Drop Location Block |\n| `bloxdTextureIdDropLocationBlockTop`           | `drop_location_block_top.png`                 | Drop Location Block |\n| `bloxdTextureIdDropPad`                        | `drop_pad.png`                                | Drop Pad |\n| `bloxdTextureIdDryGrassBlock`                  | `dry_grass_block.png`                         | Dry Grass Block, Dry Grass Slab, Overgrown Dry Grass Block |\n| `bloxdTextureIdDryGrassBlockSide`              | `dry_grass_block_side.png`                    | Dry Grass Block |\n| `bloxdTextureIdElectricDrillBack`              | `electric_drill_back.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillBottom`            | `electric_drill_bottom.png`                   | Electric Drill |\n| `bloxdTextureIdElectricDrillFront`             | `electric_drill_front.png`                    | Electric Drill |\n| `bloxdTextureIdElectricDrillSide`              | `electric_drill_side.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillSideRunning`       | `electric_drill_side_running0.png` (0-3)      | Electric Drill |\n| `bloxdTextureIdElectricDrillTop`               | `electric_drill_top.png`                      | Electric Drill |\n| `bloxdTextureIdEmeraldBlock`                   | `emerald_block.png`                           | Block of Emerald |\n| `bloxdTextureIdEmeraldOre`                     | `emerald_ore.png`                             | Emerald Ore |\n| `bloxdTextureIdEndStone`                       | `end_stone.png`                               | Yellowstone |\n| `bloxdTextureIdEngravedAndesite`               | `engraved_andesite.png`                       | Engraved Andesite, Engraved Andesite Slab, Engraved Andesite Stairs |\n| `bloxdTextureIdEngravedDiorite`                | `engraved_diorite.png`                        | Engraved Diorite, Engraved Diorite Slab, Engraved Diorite Stairs |\n| `bloxdTextureIdEngravedGranite`                | `engraved_granite.png`                        | Engraved Granite, Engraved Granite Slab, Engraved Granite Stairs |\n| `bloxdTextureIdEvilLuckyBlock`                 | `evil_lucky_block.png`                        | Evil Lucky Block |\n| `bloxdTextureIdEvilLuckyBlockFace`             | `evil_lucky_block_face.png`                   | Evil Lucky Block |\n| `bloxdTextureIdExplosivePaintBlackSide`        | `explosive_paint_black_side.png`              | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlackTop`         | `explosive_paint_black_top.png`               | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueSide`         | `explosive_paint_blue_side.png`               | Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueTop`          | `explosive_paint_blue_top.png`                | Blue Paintball Explosive, Goal Block (Blue) |\n| `bloxdTextureIdExplosivePaintBrownSide`        | `explosive_paint_brown_side.png`              | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBrownTop`         | `explosive_paint_brown_top.png`               | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanSide`         | `explosive_paint_cyan_side.png`               | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanTop`          | `explosive_paint_cyan_top.png`                | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGraySide`         | `explosive_paint_gray_side.png`               | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGrayTop`          | `explosive_paint_gray_top.png`                | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenSide`        | `explosive_paint_green_side.png`              | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenTop`         | `explosive_paint_green_top.png`               | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueSide`    | `explosive_paint_light_blue_side.png`         | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueTop`     | `explosive_paint_light_blue_top.png`          | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGraySide`    | `explosive_paint_light_gray_side.png`         | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGrayTop`     | `explosive_paint_light_gray_top.png`          | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeSide`         | `explosive_paint_lime_side.png`               | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeTop`          | `explosive_paint_lime_top.png`                | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaSide`      | `explosive_paint_magenta_side.png`            | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaTop`       | `explosive_paint_magenta_top.png`             | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeSide`       | `explosive_paint_orange_side.png`             | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeTop`        | `explosive_paint_orange_top.png`              | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkSide`         | `explosive_paint_pink_side.png`               | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkTop`          | `explosive_paint_pink_top.png`                | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleSide`       | `explosive_paint_purple_side.png`             | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleTop`        | `explosive_paint_purple_top.png`              | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlack`       | `explosive_paint_quick_black.png`             | Black Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlue`        | `explosive_paint_quick_blue.png`              | Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBrown`       | `explosive_paint_quick_brown.png`             | Brown Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickCyan`        | `explosive_paint_quick_cyan.png`              | Cyan Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGray`        | `explosive_paint_quick_gray.png`              | Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGreen`       | `explosive_paint_quick_green.png`             | Green Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightBlue`   | `explosive_paint_quick_light_blue.png`        | Light Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightGray`   | `explosive_paint_quick_light_gray.png`        | Light Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLime`        | `explosive_paint_quick_lime.png`              | Lime Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickMagenta`     | `explosive_paint_quick_magenta.png`           | Magenta Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickOrange`      | `explosive_paint_quick_orange.png`            | Orange Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPink`        | `explosive_paint_quick_pink.png`              | Pink Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPurple`      | `explosive_paint_quick_purple.png`            | Purple Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickRed`         | `explosive_paint_quick_red.png`               | Red Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickWhite`       | `explosive_paint_quick_white.png`             | White Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickYellow`      | `explosive_paint_quick_yellow.png`            | Yellow Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedSide`          | `explosive_paint_red_side.png`                | Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedTop`           | `explosive_paint_red_top.png`                 | Goal Block (Red), Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlack`     | `explosive_paint_seeking_black.png`           | Black Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlue`      | `explosive_paint_seeking_blue.png`            | Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBrown`     | `explosive_paint_seeking_brown.png`           | Brown Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingCyan`      | `explosive_paint_seeking_cyan.png`            | Cyan Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGray`      | `explosive_paint_seeking_gray.png`            | Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGreen`     | `explosive_paint_seeking_green.png`           | Green Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightBlue` | `explosive_paint_seeking_light_blue.png`      | Light Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightGray` | `explosive_paint_seeking_light_gray.png`      | Light Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLime`      | `explosive_paint_seeking_lime.png`            | Lime Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingMagenta`   | `explosive_paint_seeking_magenta.png`         | Magenta Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingOrange`    | `explosive_paint_seeking_orange.png`          | Orange Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPink`      | `explosive_paint_seeking_pink.png`            | Pink Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPurple`    | `explosive_paint_seeking_purple.png`          | Purple Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingRed`       | `explosive_paint_seeking_red.png`             | Red Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingWhite`     | `explosive_paint_seeking_white.png`           | White Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingYellow`    | `explosive_paint_seeking_yellow.png`          | Yellow Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlack`      | `explosive_paint_sticky_black.png`            | Black Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlue`       | `explosive_paint_sticky_blue.png`             | Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBrown`      | `explosive_paint_sticky_brown.png`            | Brown Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyCyan`       | `explosive_paint_sticky_cyan.png`             | Cyan Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGray`       | `explosive_paint_sticky_gray.png`             | Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGreen`      | `explosive_paint_sticky_green.png`            | Green Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightBlue`  | `explosive_paint_sticky_light_blue.png`       | Light Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightGray`  | `explosive_paint_sticky_light_gray.png`       | Light Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLime`       | `explosive_paint_sticky_lime.png`             | Lime Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyMagenta`    | `explosive_paint_sticky_magenta.png`          | Magenta Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyOrange`     | `explosive_paint_sticky_orange.png`           | Orange Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPink`       | `explosive_paint_sticky_pink.png`             | Pink Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPurple`     | `explosive_paint_sticky_purple.png`           | Purple Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyRed`        | `explosive_paint_sticky_red.png`              | Red Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyWhite`      | `explosive_paint_sticky_white.png`            | White Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyYellow`     | `explosive_paint_sticky_yellow.png`           | Yellow Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteSide`        | `explosive_paint_white_side.png`              | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteTop`         | `explosive_paint_white_top.png`               | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowSide`       | `explosive_paint_yellow_side.png`             | Yellow Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowTop`        | `explosive_paint_yellow_top.png`              | Yellow Paintball Explosive |\n| `bloxdTextureIdExpressBeltSlabSide`            | `express_belt_slab_side.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTop`                 | `express_belt_top.png`                        | Express Belt |\n| `bloxdTextureIdExpressBeltTurnLeft`            | `express_belt_turn_left.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTurnRight`           | `express_belt_turn_right.png`                 | Express Belt |\n| `bloxdTextureIdExtraCompressedMessyStone`      | `extra_compressed_messy_stone.png`            | Extra Compressed Messy Stone |\n| `bloxdTextureIdFallenCherryLeavesSide`         | `fallen_cherry_leaves_side.png`               | Fallen Cherry Leaves |\n| `bloxdTextureIdFallenMapleLeavesSide`          | `fallen_maple_leaves_side.png`                | Fallen Maple Leaves |\n| `bloxdTextureIdFarmland`                       | `farmland.png`                                | Tilled Soil |\n| `bloxdTextureIdFastBeltSlabSide`               | `fast_belt_slab_side.png`                     | Fast Belt, Fast Loader |\n| `bloxdTextureIdFastBeltTop`                    | `fast_belt_top.png`                           | Fast Belt |\n| `bloxdTextureIdFastBeltTurnLeft`               | `fast_belt_turn_left.png`                     | Fast Belt |\n| `bloxdTextureIdFastBeltTurnRight`              | `fast_belt_turn_right.png`                    | Fast Belt |\n| `bloxdTextureIdFastLoaderSlabFront`            | `fast_loader_slab_front.png`                  | Fast Loader |\n| `bloxdTextureIdFastLoaderTop`                  | `fast_loader_top.png`                         | Fast Loader |\n| `bloxdTextureIdFertilisedSoil`                 | `fertilised_soil.png`                         | Fertilised Soil |\n| `bloxdTextureIdFinishBlock`                    | `finish_block.png`                            | Finish Block |\n| `bloxdTextureIdFireballBlock`                  | `fireball_block.png`                          | Fireball Block |\n| `bloxdTextureIdFluidTank`                      | `fluid_tank.png`                              | Fluid Tank |\n| `bloxdTextureIdFluidTankFill1`                 | `fluid_tank_fill1_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill2`                 | `fluid_tank_fill2_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill3`                 | `fluid_tank_fill3_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill4`                 | `fluid_tank_fill4_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFoodLuckyBlock`                 | `food_lucky_block.png`                        | Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockRare`             | `food_lucky_block_rare.png`                   | Rare Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockSuper`            | `food_lucky_block_super.png`                  | Super Food Lucky Block |\n| `bloxdTextureIdForgeHopperTop`                 | `forge_hopper_top.png`                        | Forge Hopper |\n| `bloxdTextureIdFuelPort`                       | `fuel_port.png`                               | Reactor Port |\n| `bloxdTextureIdFuelRod`                        | `fuel_rod0.png` (0-3)                         | Fuel Rod |\n| `bloxdTextureIdGeneratorSide`                  | `generator_side.png`                          | Generator |\n| `bloxdTextureIdGeneratorSideRunning`           | `generator_side_running0.png` (0-3)           | Generator |\n| `bloxdTextureIdGeneratorTop`                   | `generator_top.png`                           | Generator |\n| `bloxdTextureIdGhostChestBack`                 | `ghost_chest_back.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestFront`                | `ghost_chest_front.png`                       | Ghost Chest |\n| `bloxdTextureIdGhostChestSide`                 | `ghost_chest_side.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestTop`                  | `ghost_chest_top.png`                         | Ghost Chest |\n| `bloxdTextureIdGhostLuckyBlock`                | `ghost_lucky_block.png`                       | Ghost Lucky Block |\n| `bloxdTextureIdGhostMysteryBlock`              | `ghost_mystery_block.png`                     | Ghost Mystery Block |\n| `bloxdTextureIdGlass`                          | `glass.png`                                   | Glass, Glass Pane |\n| `bloxdTextureIdGlassBlack`                     | `glass_black.png`                             | Black Glass, Black Glass Pane, Black One Way Glass |\n| `bloxdTextureIdGlassBlue`                      | `glass_blue.png`                              | Blue Glass, Blue Glass Pane, Blue One Way Glass |\n| `bloxdTextureIdGlassBrown`                     | `glass_brown.png`                             | Brown Glass, Brown Glass Pane, Brown One Way Glass |\n| `bloxdTextureIdGlassCyan`                      | `glass_cyan.png`                              | Cyan Glass, Cyan Glass Pane, Cyan One Way Glass |\n| `bloxdTextureIdGlassGray`                      | `glass_gray.png`                              | Gray Glass, Gray Glass Pane, Gray One Way Glass |\n| `bloxdTextureIdGlassGreen`                     | `glass_green.png`                             | Green Glass, Green Glass Pane, Green One Way Glass |\n| `bloxdTextureIdGlassLightBlue`                 | `glass_light_blue.png`                        | Light Blue Glass, Light Blue Glass Pane, Light Blue One Way Glass |\n| `bloxdTextureIdGlassLightGray`                 | `glass_light_gray.png`                        | Light Gray Glass, Light Gray Glass Pane, Light Gray One Way Glass |\n| `bloxdTextureIdGlassLime`                      | `glass_lime.png`                              | Lime Glass, Lime Glass Pane, Lime One Way Glass |\n| `bloxdTextureIdGlassMagenta`                   | `glass_magenta.png`                           | Magenta Glass, Magenta Glass Pane, Magenta One Way Glass |\n| `bloxdTextureIdGlassOrange`                    | `glass_orange.png`                            | Orange Glass, Orange Glass Pane, Orange One Way Glass |\n| `bloxdTextureIdGlassPink`                      | `glass_pink.png`                              | Pink Glass, Pink Glass Pane, Pink One Way Glass |\n| `bloxdTextureIdGlassPurple`                    | `glass_purple.png`                            | Purple Glass, Purple Glass Pane, Purple One Way Glass |\n| `bloxdTextureIdGlassRed`                       | `glass_red.png`                               | Red Glass, Red Glass Pane, Red One Way Glass |\n| `bloxdTextureIdGlassSilver`                    | `glass_silver.png`                            |  |\n| `bloxdTextureIdGlassWhite`                     | `glass_white.png`                             | White Glass, White Glass Pane, White One Way Glass |\n| `bloxdTextureIdGlassYellow`                    | `glass_yellow.png`                            | Yellow Glass, Yellow Glass Pane, Yellow One Way Glass |\n| `bloxdTextureIdGlowLamp`                       | `glow_lamp.png`                               | Glow Lamp |\n| `bloxdTextureIdGlowstone`                      | `glowstone.png`                               | Golden Decoration |\n| `bloxdTextureIdGoldBlock`                      | `gold_block.png`                              | Block of Gold |\n| `bloxdTextureIdGoldDeposit`                    | `gold_deposit.png`                            | Gold Deposit |\n| `bloxdTextureIdGoldOre`                        | `gold_ore.png`                                | Gold Ore |\n| `bloxdTextureIdGraniteBrick`                   | `granite_brick.png`                           | Granite Bricks, Granite Bricks Slab, Granite Bricks Stairs |\n| `bloxdTextureIdGraphiteBlock`                  | `graphite_block.png`                          | Graphite Block |\n| `bloxdTextureIdGrassBlockSide`                 | `grass_block_side.png`                        | Grass Block |\n| `bloxdTextureIdGrassTop`                       | `grass_top.png`                               | Grass Block, Grass Slab, Overgrown Grass Block |\n| `bloxdTextureIdGravel`                         | `gravel.png`                                  | Gravel |\n| `bloxdTextureIdGrayConcrete`                   | `gray_concrete.png`                           | Dash Road 12, Dash Road 14, Dash Road 16, Dash Road 18, Dash Road 20, Dash Road 22, Dash Road 24, Dash Road 26, Dash Road 28, Dash Road 30, Dash Road 32, Dash Road 34, Dash Road 36, Dash Road 38, Dash Road 40, Dash Road 42, Dash Road 44, Gray Concrete, Gray Concrete Slab, Gray Concrete Stairs |\n| `bloxdTextureIdGrayGenSpawnCoal`               | `gray_gen_spawn_coal.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnIron`               | `gray_gen_spawn_iron.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnTop`                | `gray_gen_spawn_top.png`                      | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGlazedTerracotta`           | `gray_glazed_terracotta.png`                  | Gray Ceramic |\n| `bloxdTextureIdGrayPlanks`                     | `gray_planks.png`                             | Gray Planks |\n| `bloxdTextureIdGrayPortal`                     | `gray_portal0.png` (0-3)                      | Gray Portal |\n| `bloxdTextureIdGraySpawnBlockSide`             | `gray_spawn_block_side.png`                   | Spawn Block (Gray) |\n| `bloxdTextureIdGraySpawnBlockTop`              | `gray_spawn_block_top.png`                    | Spawn Block (Gray) |\n| `bloxdTextureIdGreenBricks`                    | `green_bricks.png`                            | Green Bricks |\n| `bloxdTextureIdGreenConcrete`                  | `green_concrete.png`                          | Green Concrete, Green Concrete Slab, Green Concrete Stairs |\n| `bloxdTextureIdGreenGlazedTerracotta`          | `green_glazed_terracotta.png`                 | Green Ceramic |\n| `bloxdTextureIdGreenLuckyBlock`                | `green_lucky_block.png`                       | Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockRare`            | `green_lucky_block_rare.png`                  | Rare Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockSuper`           | `green_lucky_block_super.png`                 | Super Food Lucky Block |\n| `bloxdTextureIdGreenPlanks`                    | `green_planks.png`                            | Green Planks |\n| `bloxdTextureIdGreenPortal`                    | `green_portal0.png` (0-3)                     | Green Portal |\n| `bloxdTextureIdGreenSpawnBlockSide`            | `green_spawn_block_side.png`                  | Spawn Block (Green) |\n| `bloxdTextureIdGreenSpawnBlockTop`             | `green_spawn_block_top.png`                   | Spawn Block (Green) |\n| `bloxdTextureIdGreenStone`                     | `green_stone.png`                             | Green Stone |\n| `bloxdTextureIdGrenadeBlock`                   | `grenade_block.png`                           | Grenade |\n| `bloxdTextureIdGreyPortal`                     | `grey_portal0.png` (0-3)                      | Grey Portal |\n| `bloxdTextureIdGunLuckyBlock`                  | `gun_lucky_block.png`                         | Gun Lucky Block |\n| `bloxdTextureIdHardenedClay`                   | `hardened_clay.png`                           | Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlack`       | `hardened_clay_stained_black.png`             | Black Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlue`        | `hardened_clay_stained_blue.png`              | Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBrown`       | `hardened_clay_stained_brown.png`             | Brown Baked Clay |\n| `bloxdTextureIdHardenedClayStainedCyan`        | `hardened_clay_stained_cyan.png`              | Cyan Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGray`        | `hardened_clay_stained_gray.png`              | Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGreen`       | `hardened_clay_stained_green.png`             | Green Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLightBlue`   | `hardened_clay_stained_light_blue.png`        | Light Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLime`        | `hardened_clay_stained_lime.png`              | Lime Baked Clay |\n| `bloxdTextureIdHardenedClayStainedMagenta`     | `hardened_clay_stained_magenta.png`           | Magenta Baked Clay |\n| `bloxdTextureIdHardenedClayStainedOrange`      | `hardened_clay_stained_orange.png`            | Orange Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPink`        | `hardened_clay_stained_pink.png`              | Pink Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPurple`      | `hardened_clay_stained_purple.png`            | Purple Baked Clay |\n| `bloxdTextureIdHardenedClayStainedRed`         | `hardened_clay_stained_red.png`               | Red Baked Clay |\n| `bloxdTextureIdHardenedClayStainedSilver`      | `hardened_clay_stained_silver.png`            | Light Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedWhite`       | `hardened_clay_stained_white.png`             | White Baked Clay |\n| `bloxdTextureIdHardenedClayStainedYellow`      | `hardened_clay_stained_yellow.png`            | Yellow Baked Clay |\n| `bloxdTextureIdHarvesterBottom`                | `harvester_bottom.png`                        | Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteBottom`          | `harvester_lunite_bottom.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide0`           | `harvester_lunite_side_0.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide1`           | `harvester_lunite_side_1.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteTop`             | `harvester_lunite_top.png`                    | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterSide0`                 | `harvester_side0.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterSide1`                 | `harvester_side1.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterTop`                   | `harvester_top.png`                           | Auto Harvester |\n| `bloxdTextureIdHayBlockSide`                   | `hay_block_side.png`                          | Hay Bale |\n| `bloxdTextureIdHayBlockTop`                    | `hay_block_top.png`                           | Wheat Helper |\n| `bloxdTextureIdHomesteadCore`                  | `homestead_core.png`                          | Homestead Core |\n| `bloxdTextureIdHomesteadCoreCap`               | `homestead_core_cap.png`                      | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreCrown`             | `homestead_core_crown.png`                    | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreMid`               | `homestead_core_mid0.png` (0-3)               | _Homestead Core Mid |\n| `bloxdTextureIdHyperCompressedMessyStone`      | `hyper_compressed_messy_stone.png`            | Hyper Compressed Messy Stone |\n| `bloxdTextureIdIce`                            | `ice.png`                                     | Ice, Melting Ice |\n| `bloxdTextureIdIceBrick`                       | `ice_brick.png`                               | Ice Bricks, Ice Bricks Slab, Ice Bricks Stairs |\n| `bloxdTextureIdIceballBlock`                   | `iceball_block.png`                           | Iceball Block |\n| `bloxdTextureIdInvisibleSolid`                 | `invisible_solid.png`                         | Invisible Black Light, Invisible Blue Light, Invisible Brown Light, Invisible Cyan Light, Invisible Gray Light, Invisible Green Light, Invisible Light Blue Light, Invisible Light Gray Light, Invisible Lime Light, Invisible Magenta Light, Invisible Orange Light, Invisible Pink Light, Invisible Purple Light, Invisible Red Light, Invisible Sky Light, Invisible Solid, Invisible White Light, Invisible Yellow Light |\n| `bloxdTextureIdIronBlock`                      | `iron_block.png`                              | Block of Iron |\n| `bloxdTextureIdIronChestBack`                  | `iron_chest_back.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestFront`                 | `iron_chest_front.png`                        | Iron Chest |\n| `bloxdTextureIdIronChestSide`                  | `iron_chest_side.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestTop`                   | `iron_chest_top.png`                          | Iron Chest |\n| `bloxdTextureIdIronDeposit`                    | `iron_deposit.png`                            | Iron Deposit |\n| `bloxdTextureIdIronOre`                        | `iron_ore.png`                                | Iron Ore |\n| `bloxdTextureIdIronWatermelonSide`             | `iron_watermelon_side.png`                    | Iron Watermelon |\n| `bloxdTextureIdIronWatermelonTop`              | `iron_watermelon_top.png`                     | Iron Watermelon |\n| `bloxdTextureIdIsotopeCometHeart`              | `isotope_comet_heart.png`                     | Isotope Comet Heart |\n| `bloxdTextureIdIsotopeCometOre`                | `isotope_comet_ore.png`                       | Isotope Comet Ore |\n| `bloxdTextureIdJetpackBack`                    | `jetpack_back.png`                            | _Jetpack Back |\n| `bloxdTextureIdJungleGrassBlock`               | `jungle_grass_block.png`                      | Jungle Grass Block, Jungle Grass Slab, Overgrown Jungle Grass Block |\n| `bloxdTextureIdJungleGrassBlockSide`           | `jungle_grass_block_side.png`                 | Jungle Grass Block |\n| `bloxdTextureIdLapisBlock`                     | `lapis_block.png`                             | Block of Lapis Lazuli |\n| `bloxdTextureIdLapisOre`                       | `lapis_ore.png`                               | Lapis Lazuli Ore |\n| `bloxdTextureIdLaserBack`                      | `laser_back.png`                              | Laser |\n| `bloxdTextureIdLaserFront`                     | `laser_front.png`                             | Laser |\n| `bloxdTextureIdLaserSide`                      | `laser_side.png`                              | Laser |\n| `bloxdTextureIdLava`                           | `lava0.png` (0-7)                             | Lava, Placed Lava |\n| `bloxdTextureIdLeatherBlockSide`               | `leather_block_side.png`                      | Leather Block |\n| `bloxdTextureIdLeatherBlockTop`                | `leather_block_top.png`                       | Leather Block |\n| `bloxdTextureIdLeavesAspen`                    | `leaves_aspen.png`                            | Aspen Leaves |\n| `bloxdTextureIdLeavesAspenAutumn`              | `leaves_aspen_autumn.png`                     | Autumn Aspen Leaves |\n| `bloxdTextureIdLeavesCedar`                    | `leaves_cedar.png`                            | Cedar Leaves |\n| `bloxdTextureIdLeavesCherry`                   | `leaves_cherry.png`                           | Cherry Leaves, Fallen Cherry Leaves |\n| `bloxdTextureIdLeavesCherryFruity`             | `leaves_cherry_fruity.png`                    | Fruity Cherry Leaves |\n| `bloxdTextureIdLeavesJungle`                   | `leaves_jungle.png`                           | Jungle Leaves |\n| `bloxdTextureIdLeavesMango`                    | `leaves_mango.png`                            | Mango Leaves |\n| `bloxdTextureIdLeavesMangoFruity`              | `leaves_mango_fruity.png`                     | Fruity Mango Leaves |\n| `bloxdTextureIdLeavesMaple`                    | `leaves_maple.png`                            | Maple Leaves |\n| `bloxdTextureIdLeavesMapleAutumn`              | `leaves_maple_autumn.png`                     | Autumn Maple Leaves, Fallen Maple Leaves |\n| `bloxdTextureIdLeavesMapleFruity`              | `leaves_maple_fruity.png`                     | Fruity Maple Leaves |\n| `bloxdTextureIdLeavesPalm`                     | `leaves_palm.png`                             | Palm Leaves |\n| `bloxdTextureIdLeavesPalmFruity`               | `leaves_palm_fruity.png`                      | Fruity Palm Leaves |\n| `bloxdTextureIdLeavesPear`                     | `leaves_pear.png`                             | Pear Leaves |\n| `bloxdTextureIdLeavesPearFruity`               | `leaves_pear_fruity.png`                      | Fruity Pear Leaves |\n| `bloxdTextureIdLeavesPine`                     | `leaves_pine.png`                             | Pine Leaves |\n| `bloxdTextureIdLeavesPineCone`                 | `leaves_pine_cone.png`                        | Pine Cone Leaves |\n| `bloxdTextureIdLeavesPlum`                     | `leaves_plum.png`                             | Plum Leaves |\n| `bloxdTextureIdLeavesPlumFruity`               | `leaves_plum_fruity.png`                      | Fruity Plum Leaves |\n| `bloxdTextureIdLeavesSpectral`                 | `leaves_spectral.png`                         | Spectral Leaves |\n| `bloxdTextureIdLightBlueConcrete`              | `light_blue_concrete.png`                     | Light Blue Concrete, Light Blue Concrete Slab, Light Blue Concrete Stairs |\n| `bloxdTextureIdLightBlueGlazedTerracotta`      | `light_blue_glazed_terracotta.png`            | Light Blue Ceramic |\n| `bloxdTextureIdLightBlueLuckyBlock`            | `light_blue_lucky_block.png`                  | Ultra Lucky Block |\n| `bloxdTextureIdLightBluePlanks`                | `light_blue_planks.png`                       | Light Blue Planks |\n| `bloxdTextureIdLightBlueSpawnBlockSide`        | `light_blue_spawn_block_side.png`             | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightBlueSpawnBlockTop`         | `light_blue_spawn_block_top.png`              | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightGrayConcrete`              | `light_gray_concrete.png`                     | Light Gray Concrete, Light Gray Concrete Slab, Light Gray Concrete Stairs |\n| `bloxdTextureIdLightGrayGlazedTerracotta`      | `light_gray_glazed_terracotta.png`            | Light Gray Ceramic |\n| `bloxdTextureIdLightGrayPlanks`                | `light_gray_planks.png`                       | Light Gray Planks |\n| `bloxdTextureIdLightGraySpawnBlockSide`        | `light_gray_spawn_block_side.png`             | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightGraySpawnBlockTop`         | `light_gray_spawn_block_top.png`              | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightbluePortal`                | `lightblue_portal0.png` (0-3)                 | Light Blue Portal |\n| `bloxdTextureIdLightgrayPortal`                | `lightgray_portal0.png` (0-3)                 | Light Gray Portal |\n| `bloxdTextureIdLimeConcrete`                   | `lime_concrete.png`                           | Lime Concrete, Lime Concrete Slab, Lime Concrete Stairs |\n| `bloxdTextureIdLimeGenSpawnCoal`               | `lime_gen_spawn_coal.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnIron`               | `lime_gen_spawn_iron.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnTop`                | `lime_gen_spawn_top.png`                      | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGlazedTerracotta`           | `lime_glazed_terracotta.png`                  | Lime Ceramic |\n| `bloxdTextureIdLimePlanks`                     | `lime_planks.png`                             | Lime Planks |\n| `bloxdTextureIdLimePortal`                     | `lime_portal0.png` (0-3)                      | Lime Portal |\n| `bloxdTextureIdLimeSpawnBlockSide`             | `lime_spawn_block_side.png`                   | Spawn Block (Lime) |\n| `bloxdTextureIdLimeSpawnBlockTop`              | `lime_spawn_block_top.png`                    | Spawn Block (Lime) |\n| `bloxdTextureIdLogAncientMaple`                | `log_ancient_maple.png`                       | Ancient Maple Log |\n| `bloxdTextureIdLogAspen`                       | `log_aspen.png`                               | Aspen Log |\n| `bloxdTextureIdLogCedar`                       | `log_cedar.png`                               | Cedar Log |\n| `bloxdTextureIdLogCherry`                      | `log_cherry.png`                              | Cherry Log |\n| `bloxdTextureIdLogJungle`                      | `log_jungle.png`                              | Jungle Log |\n| `bloxdTextureIdLogMango`                       | `log_mango.png`                               | Mango Log |\n| `bloxdTextureIdLogMaple`                       | `log_maple.png`                               | Maple Log |\n| `bloxdTextureIdLogPalm`                        | `log_palm.png`                                | Palm Log |\n| `bloxdTextureIdLogPear`                        | `log_pear.png`                                | Pear Log |\n| `bloxdTextureIdLogPine`                        | `log_pine.png`                                | Pine Log |\n| `bloxdTextureIdLogPlum`                        | `log_plum.png`                                | Plum Log |\n| `bloxdTextureIdLogSpectral`                    | `log_spectral.png`                            | Spectral Log |\n| `bloxdTextureIdLuckyBlockPinkQuestion`         | `lucky_block_pink_question.png`               | Pet Lucky Block, Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionRare`     | `lucky_block_pink_question_rare.png`          | Rare Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionSuper`    | `lucky_block_pink_question_super.png`         | Super Potion Lucky Block |\n| `bloxdTextureIdLuniteBlock`                    | `lunite_block.png`                            | Block of Lunite |\n| `bloxdTextureIdLuniteOre`                      | `lunite_ore.png`                              | Lunite Ore |\n| `bloxdTextureIdMachineBenchSide`               | `machine_bench_side.png`                      | Machine Bench |\n| `bloxdTextureIdMachineBenchTop`                | `machine_bench_top.png`                       | Machine Bench |\n| `bloxdTextureIdMachineSide`                    | `machine_side.png`                            | Alloy Kiln, Assembler, Crop Harvester, Crusher, Crystal Vat, Drop Pad, Forge Hopper, Generator, Mob Farm, Press, Recycler, Shatter Mill, Smelter, Tree Cutter, Volt Engine, Wire Mill |\n| `bloxdTextureIdMagentaConcrete`                | `magenta_concrete.png`                        | Magenta Concrete, Magenta Concrete Slab, Magenta Concrete Stairs |\n| `bloxdTextureIdMagentaGlazedTerracotta`        | `magenta_glazed_terracotta.png`               | Magenta Ceramic |\n| `bloxdTextureIdMagentaPlanks`                  | `magenta_planks.png`                          | Magenta Planks |\n| `bloxdTextureIdMagentaPortal`                  | `magenta_portal0.png` (0-3)                   | Magenta Portal |\n| `bloxdTextureIdMagentaSpawnBlockSide`          | `magenta_spawn_block_side.png`                | Spawn Block (Magenta) |\n| `bloxdTextureIdMagentaSpawnBlockTop`           | `magenta_spawn_block_top.png`                 | Spawn Block (Magenta) |\n| `bloxdTextureIdMagma`                          | `magma.png`                                   | Magma |\n| `bloxdTextureIdMailboxFront`                   | `mailbox_front.png`                           | Mailbox |\n| `bloxdTextureIdMailboxFrontFull`               | `mailbox_front_full.png`                      | Mailbox |\n| `bloxdTextureIdMailboxSide`                    | `mailbox_side.png`                            | Mailbox |\n| `bloxdTextureIdMangoBlockBottom`               | `mango_block_bottom.png`                      | Mango Block |\n| `bloxdTextureIdMangoBlockSide`                 | `mango_block_side.png`                        | Mango Block |\n| `bloxdTextureIdMangoBlockTop`                  | `mango_block_top.png`                         | Mango Block |\n| `bloxdTextureIdMegaCompressedMessyStone`       | `mega_compressed_messy_stone.png`             | Mega Compressed Messy Stone |\n| `bloxdTextureIdMelonSide`                      | `melon_side.png`                              | Melon |\n| `bloxdTextureIdMelonTop`                       | `melon_top.png`                               | Melon, Melon Helper |\n| `bloxdTextureIdMeltingIce`                     | `melting_ice.png`                             | Melting Ice |\n| `bloxdTextureIdMessyStone`                     | `messy_stone.png`                             | Messy Stone, Messy Stone Slab, Messy Stone Stairs, Stone Generator |\n| `bloxdTextureIdMobFarmBack`                    | `mob_farm_back.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmFront`                   | `mob_farm_front.png`                          | Mob Farm |\n| `bloxdTextureIdMobFarmSide`                    | `mob_farm_side.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmSideRunning`             | `mob_farm_side_running0.png` (0-3)            | Mob Farm |\n| `bloxdTextureIdMobFarmTop`                     | `mob_farm_top.png`                            | Mob Farm |\n| `bloxdTextureIdMobSpawnerBlockEmptySide`       | `mob_spawner_block_empty_side.png`            | Empty Spawner Block |\n| `bloxdTextureIdMobSpawnerBlockTop`             | `mob_spawner_block_top.png`                   | Bear Spawner Block, Camel Spawner Block, Cave Golem Spawner Block, Cow Spawner Block, Crone Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Empty Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Goofy Golem Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Moonstone Guardian Spawner Block, Pig Spawner Block, Sheep Spawner Block, Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerHostileBlockSide`     | `mob_spawner_hostile_block_side.png`          | Bear Spawner Block, Cave Golem Spawner Block, Crone Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Guardian Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block |\n| `bloxdTextureIdMobSpawnerNeutralBlockSide`     | `mob_spawner_neutral_block_side.png`          | Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerPassiveBlockSide`     | `mob_spawner_passive_block_side.png`          | Camel Spawner Block, Cow Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Gold Goofy Golem Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Pig Spawner Block, Sheep Spawner Block |\n| `bloxdTextureIdMoonstoneBlock`                 | `moonstone_block.png`                         | Block of Moonstone |\n| `bloxdTextureIdMoonstoneChestBack`             | `moonstone_chest_back.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestFront`            | `moonstone_chest_front.png`                   | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestSide`             | `moonstone_chest_side.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestTop`              | `moonstone_chest_top.png`                     | Moonstone Chest |\n| `bloxdTextureIdMoonstoneExplosiveSide`         | `moonstone_explosive_side.png`                | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneExplosiveTop`          | `moonstone_explosive_top.png`                 | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneGenSpawnSide`          | `moonstone_gen_spawn_side.png`                | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneGenSpawnTop`           | `moonstone_gen_spawn_top.png`                 | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneOre`                   | `moonstone_ore.png`                           | Moonstone Ore |\n| `bloxdTextureIdMossyCobblestone`               | `mossy_cobblestone.png`                       | Mossy Messy Stone, Mossy Stone Slab, Mossy Stone Stairs |\n| `bloxdTextureIdMushroomStem`                   | `mushroom_stem.png`                           | Mushroom Stem |\n| `bloxdTextureIdMysteryBlock`                   | `mystery_block.png`                           | Mystery Block |\n| `bloxdTextureIdNeonBlack`                      | `neon_black.png`                              | Black Neon |\n| `bloxdTextureIdNeonBlue`                       | `neon_blue.png`                               | Blue Neon |\n| `bloxdTextureIdNeonBrown`                      | `neon_brown.png`                              | Brown Neon |\n| `bloxdTextureIdNeonCyan`                       | `neon_cyan.png`                               | Cyan Neon |\n| `bloxdTextureIdNeonGray`                       | `neon_gray.png`                               | Gray Neon |\n| `bloxdTextureIdNeonGreen`                      | `neon_green.png`                              | Green Neon |\n| `bloxdTextureIdNeonLightBlue`                  | `neon_light_blue.png`                         | Light Blue Neon |\n| `bloxdTextureIdNeonLightGray`                  | `neon_light_gray.png`                         | Light Gray Neon |\n| `bloxdTextureIdNeonLime`                       | `neon_lime.png`                               | Lime Neon |\n| `bloxdTextureIdNeonMagenta`                    | `neon_magenta.png`                            | Magenta Neon |\n| `bloxdTextureIdNeonOrange`                     | `neon_orange.png`                             | Orange Neon |\n| `bloxdTextureIdNeonPink`                       | `neon_pink.png`                               | Pink Neon |\n| `bloxdTextureIdNeonPurple`                     | `neon_purple.png`                             | Purple Neon |\n| `bloxdTextureIdNeonRed`                        | `neon_red.png`                                | Red Neon |\n| `bloxdTextureIdNeonWhite`                      | `neon_white.png`                              | White Neon |\n| `bloxdTextureIdNeonYellow`                     | `neon_yellow.png`                             | Yellow Neon |\n| `bloxdTextureIdNetherBrick`                    | `nether_brick.png`                            | Dark Red Brick |\n| `bloxdTextureIdNetherrack`                     | `netherrack.png`                              | Dark Red Stone |\n| `bloxdTextureIdNovaBombSide`                   | `nova_bomb_side.png`                          | Nova Bomb |\n| `bloxdTextureIdNovaBombTop`                    | `nova_bomb_top.png`                           | Nova Bomb |\n| `bloxdTextureIdObbyAbsorbBlock`                | `obby_absorb_block.png`                       | Obby Absorb Block |\n| `bloxdTextureIdObbyAbsorbDeathBlock`           | `obby_absorb_death_block.png`                 | Obby Absorb Death Block |\n| `bloxdTextureIdObbyDeathBlock`                 | `obby_death_block.png`                        | Obby Death Block |\n| `bloxdTextureIdObsidian`                       | `obsidian.png`                                | Obsidian |\n| `bloxdTextureIdOneWayGlass`                    | `one_way_glass.png`                           | One Way Glass |\n| `bloxdTextureIdOneWayGlassBlack`               | `one_way_glass_black.png`                     | Black One Way Glass |\n| `bloxdTextureIdOneWayGlassBlue`                | `one_way_glass_blue.png`                      | Blue One Way Glass |\n| `bloxdTextureIdOneWayGlassBrown`               | `one_way_glass_brown.png`                     | Brown One Way Glass |\n| `bloxdTextureIdOneWayGlassClear`               | `one_way_glass_clear.png`                     | One Way Glass |\n| `bloxdTextureIdOneWayGlassCyan`                | `one_way_glass_cyan.png`                      | Cyan One Way Glass |\n| `bloxdTextureIdOneWayGlassGray`                | `one_way_glass_gray.png`                      | Gray One Way Glass |\n| `bloxdTextureIdOneWayGlassGreen`               | `one_way_glass_green.png`                     | Green One Way Glass |\n| `bloxdTextureIdOneWayGlassLightBlue`           | `one_way_glass_light_blue.png`                | Light Blue One Way Glass |\n| `bloxdTextureIdOneWayGlassLightGray`           | `one_way_glass_light_gray.png`                | Light Gray One Way Glass |\n| `bloxdTextureIdOneWayGlassLime`                | `one_way_glass_lime.png`                      | Lime One Way Glass |\n| `bloxdTextureIdOneWayGlassMagenta`             | `one_way_glass_magenta.png`                   | Magenta One Way Glass |\n| `bloxdTextureIdOneWayGlassOrange`              | `one_way_glass_orange.png`                    | Orange One Way Glass |\n| `bloxdTextureIdOneWayGlassPink`                | `one_way_glass_pink.png`                      | Pink One Way Glass |\n| `bloxdTextureIdOneWayGlassPurple`              | `one_way_glass_purple.png`                    | Purple One Way Glass |\n| `bloxdTextureIdOneWayGlassRed`                 | `one_way_glass_red.png`                       | Red One Way Glass |\n| `bloxdTextureIdOneWayGlassWhite`               | `one_way_glass_white.png`                     | White One Way Glass |\n| `bloxdTextureIdOneWayGlassYellow`              | `one_way_glass_yellow.png`                    | Yellow One Way Glass |\n| `bloxdTextureIdOrangeConcrete`                 | `orange_concrete.png`                         | Orange Concrete, Orange Concrete Slab, Orange Concrete Stairs |\n| `bloxdTextureIdOrangeGlazedTerracotta`         | `orange_glazed_terracotta.png`                | Orange Ceramic |\n| `bloxdTextureIdOrangeLuckyBlock`               | `orange_lucky_block.png`                      | Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockRare`           | `orange_lucky_block_rare.png`                 | Rare Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockSuper`          | `orange_lucky_block_super.png`                | Super Tools Lucky Block |\n| `bloxdTextureIdOrangePlanks`                   | `orange_planks.png`                           | Orange Planks |\n| `bloxdTextureIdOrangePortal`                   | `orange_portal0.png` (0-3)                    | Orange Portal |\n| `bloxdTextureIdOrangeSpawnBlockSide`           | `orange_spawn_block_side.png`                 | Spawn Block (Orange) |\n| `bloxdTextureIdOrangeSpawnBlockTop`            | `orange_spawn_block_top.png`                  | Spawn Block (Orange) |\n| `bloxdTextureIdOreGenSpawnSide`                | `ore_gen_spawn_side.png`                      | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOreGenSpawnTop`                 | `ore_gen_spawn_top.png`                       | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOutput`                         | `output.png`                                  | Centrifuge, Collider, Condenser, Coolant Mixer, Reactor Port, Synthesizer |\n| `bloxdTextureIdPackedSnow`                     | `packed_snow.png`                             | Packed Snow |\n| `bloxdTextureIdPartsBenchSide`                 | `parts_bench_side.png`                        | Parts Bench |\n| `bloxdTextureIdPartsBenchTop`                  | `parts_bench_top.png`                         | Parts Bench |\n| `bloxdTextureIdPatternedGlassBlack`            | `patterned_glass_black.png`                   | Patterned Black Glass, Patterned Black Glass Pane |\n| `bloxdTextureIdPatternedGlassBlue`             | `patterned_glass_blue.png`                    | Patterned Blue Glass, Patterned Blue Glass Pane |\n| `bloxdTextureIdPatternedGlassBrown`            | `patterned_glass_brown.png`                   | Patterned Brown Glass, Patterned Brown Glass Pane |\n| `bloxdTextureIdPatternedGlassCyan`             | `patterned_glass_cyan.png`                    | Patterned Cyan Glass, Patterned Cyan Glass Pane |\n| `bloxdTextureIdPatternedGlassGray`             | `patterned_glass_gray.png`                    | Patterned Gray Glass, Patterned Gray Glass Pane |\n| `bloxdTextureIdPatternedGlassGreen`            | `patterned_glass_green.png`                   | Patterned Green Glass, Patterned Green Glass Pane |\n| `bloxdTextureIdPatternedGlassLightBlue`        | `patterned_glass_light_blue.png`              | Patterned Light Blue Glass, Patterned Light Blue Glass Pane |\n| `bloxdTextureIdPatternedGlassLightGray`        | `patterned_glass_light_gray.png`              | Patterned Light Gray Glass, Patterned Light Gray Glass Pane |\n| `bloxdTextureIdPatternedGlassLime`             | `patterned_glass_lime.png`                    | Patterned Lime Glass, Patterned Lime Glass Pane |\n| `bloxdTextureIdPatternedGlassMagenta`          | `patterned_glass_magenta.png`                 | Patterned Magenta Glass, Patterned Magenta Glass Pane |\n| `bloxdTextureIdPatternedGlassOrange`           | `patterned_glass_orange.png`                  | Patterned Orange Glass, Patterned Orange Glass Pane |\n| `bloxdTextureIdPatternedGlassPink`             | `patterned_glass_pink.png`                    | Patterned Pink Glass, Patterned Pink Glass Pane |\n| `bloxdTextureIdPatternedGlassPurple`           | `patterned_glass_purple.png`                  | Patterned Purple Glass, Patterned Purple Glass Pane |\n| `bloxdTextureIdPatternedGlassRed`              | `patterned_glass_red.png`                     | Patterned Red Glass, Patterned Red Glass Pane |\n| `bloxdTextureIdPatternedGlassWhite`            | `patterned_glass_white.png`                   | Patterned White Glass, Patterned White Glass Pane |\n| `bloxdTextureIdPatternedGlassYellow`           | `patterned_glass_yellow.png`                  | Patterned Yellow Glass, Patterned Yellow Glass Pane |\n| `bloxdTextureIdPearBlockBottom`                | `pear_block_bottom.png`                       | Pear Block |\n| `bloxdTextureIdPearBlockSide`                  | `pear_block_side.png`                         | Pear Block |\n| `bloxdTextureIdPearBlockTop`                   | `pear_block_top.png`                          | Pear Block |\n| `bloxdTextureIdPetLuckyBlock`                  | `pet_lucky_block.png`                         | Pet Lucky Block |\n| `bloxdTextureIdPineConeBlockSide`              | `pine_cone_block_side.png`                    | Pine Cone Block |\n| `bloxdTextureIdPineConeBlockTop`               | `pine_cone_block_top.png`                     | Pine Cone Block |\n| `bloxdTextureIdPineGrassBlock`                 | `pine_grass_block.png`                        | Overgrown Pine Grass Block, Pine Grass Block, Pine Grass Slab |\n| `bloxdTextureIdPineGrassBlockSide`             | `pine_grass_block_side.png`                   | Pine Grass Block |\n| `bloxdTextureIdPinkConcrete`                   | `pink_concrete.png`                           | Pink Concrete, Pink Concrete Slab, Pink Concrete Stairs |\n| `bloxdTextureIdPinkGenSpawnCoal`               | `pink_gen_spawn_coal.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnIron`               | `pink_gen_spawn_iron.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnTop`                | `pink_gen_spawn_top.png`                      | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGlazedTerracotta`           | `pink_glazed_terracotta.png`                  | Pink Ceramic |\n| `bloxdTextureIdPinkPlanks`                     | `pink_planks.png`                             | Pink Planks |\n| `bloxdTextureIdPinkPortal`                     | `pink_portal0.png` (0-3)                      | Pink Portal |\n| `bloxdTextureIdPinkSpawnBlockSide`             | `pink_spawn_block_side.png`                   | Spawn Block (Pink) |\n| `bloxdTextureIdPinkSpawnBlockTop`              | `pink_spawn_block_top.png`                    | Spawn Block (Pink) |\n| `bloxdTextureIdPlanksAspen`                    | `planks_aspen.png`                            | Aspen Fence, Aspen Fence Gate, Aspen Slab, Aspen Stairs, Aspen Wood Planks, _Aspen Fence Gate Top, _Aspen Fence Top |\n| `bloxdTextureIdPlanksCedar`                    | `planks_cedar.png`                            | Cedar Fence, Cedar Fence Gate, Cedar Slab, Cedar Stairs, Cedar Wood Planks, _Cedar Fence Gate Top, _Cedar Fence Top |\n| `bloxdTextureIdPlanksCherry`                   | `planks_cherry.png`                           | Cherry Fence, Cherry Fence Gate, Cherry Slab, Cherry Stairs, Cherry Wood Planks, _Cherry Fence Gate Top, _Cherry Fence Top |\n| `bloxdTextureIdPlanksJungle`                   | `planks_jungle.png`                           | Jungle Fence, Jungle Fence Gate, Jungle Slab, Jungle Stairs, Jungle Wood Planks, _Jungle Fence Gate Top, _Jungle Fence Top |\n| `bloxdTextureIdPlanksMango`                    | `planks_mango.png`                            | Mango Fence, Mango Fence Gate, Mango Slab, Mango Stairs, Mango Wood Planks, _Mango Fence Gate Top, _Mango Fence Top |\n| `bloxdTextureIdPlanksMaple`                    | `planks_maple.png`                            | Bookshelf, Empty Bookshelf, Maple Fence, Maple Fence Gate, Maple Slab, Maple Stairs, Maple Wood Planks, _Maple Fence Gate Top, _Maple Fence Top |\n| `bloxdTextureIdPlanksPalm`                     | `planks_palm.png`                             | Palm Fence, Palm Fence Gate, Palm Slab, Palm Stairs, Palm Wood Planks, _Palm Fence Gate Top, _Palm Fence Top |\n| `bloxdTextureIdPlanksPear`                     | `planks_pear.png`                             | Pear Fence, Pear Fence Gate, Pear Slab, Pear Stairs, Pear Wood Planks, _Pear Fence Gate Top, _Pear Fence Top |\n| `bloxdTextureIdPlanksPine`                     | `planks_pine.png`                             | Pine Fence, Pine Fence Gate, Pine Slab, Pine Stairs, Pine Wood Planks, _Pine Fence Gate Top, _Pine Fence Top |\n| `bloxdTextureIdPlanksPlum`                     | `planks_plum.png`                             | Plum Fence, Plum Fence Gate, Plum Slab, Plum Stairs, Plum Wood Planks, _Plum Fence Gate Top, _Plum Fence Top |\n| `bloxdTextureIdPlanksSpectral`                 | `planks_spectral.png`                         | Spectral Fence, Spectral Fence Gate, Spectral Slab, Spectral Stairs, Spectral Wood Planks, _Spectral Fence Gate Top, _Spectral Fence Top |\n| `bloxdTextureIdPlumBlockBottom`                | `plum_block_bottom.png`                       | Plum Block |\n| `bloxdTextureIdPlumBlockSide`                  | `plum_block_side.png`                         | Plum Block |\n| `bloxdTextureIdPlumBlockTop`                   | `plum_block_top.png`                          | Plum Block |\n| `bloxdTextureIdPodzolTop`                      | `podzol_top.png`                              | Useless Soil |\n| `bloxdTextureIdPotatoBlock`                    | `potato_block.png`                            | Potato Block |\n| `bloxdTextureIdPotionLuckyBlock`               | `potion_lucky_block.png`                      | Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockRare`           | `potion_lucky_block_rare.png`                 | Rare Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockSuper`          | `potion_lucky_block_super.png`                | Super Potion Lucky Block |\n| `bloxdTextureIdPressBack`                      | `press_back.png`                              | Press |\n| `bloxdTextureIdPressFront`                     | `press_front.png`                             | Press |\n| `bloxdTextureIdPressSide`                      | `press_side.png`                              | Press |\n| `bloxdTextureIdPressSideRunning`               | `press_side_running0.png` (0-3)               | Press |\n| `bloxdTextureIdPressTop`                       | `press_top.png`                               | Press |\n| `bloxdTextureIdProtector`                      | `protector.png`                               | Protector |\n| `bloxdTextureIdProtectorFaction`               | `protector_faction.png`                       | Faction Protector |\n| `bloxdTextureIdProtectorTribe`                 | `protector_tribe.png`                         | Tribe Protector |\n| `bloxdTextureIdPumpBottom`                     | `pump_bottom.png`                             | Pump |\n| `bloxdTextureIdPumpSide`                       | `pump_side.png`                               | Pump |\n| `bloxdTextureIdPumpSideRunning`                | `pump_side_running0.png` (0-3)                | Pump |\n| `bloxdTextureIdPumpTop`                        | `pump_top.png`                                | Pump |\n| `bloxdTextureIdPumpkinFaceOn`                  | `pumpkin_face_on.png`                         | Jack o'Lantern |\n| `bloxdTextureIdPumpkinSide`                    | `pumpkin_side.png`                            | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPumpkinTop`                     | `pumpkin_top.png`                             | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPureCoalOre`                    | `pure_coal_ore.png`                           | Pure Coal Ore |\n| `bloxdTextureIdPureCopperOre`                  | `pure_copper_ore.png`                         | Pure Copper Ore |\n| `bloxdTextureIdPureDiamondOre`                 | `pure_diamond_ore.png`                        | Pure Diamond Ore |\n| `bloxdTextureIdPureGoldOre`                    | `pure_gold_ore.png`                           | Pure Gold Ore |\n| `bloxdTextureIdPureIronOre`                    | `pure_iron_ore.png`                           | Pure Iron Ore |\n| `bloxdTextureIdPureMoonstoneOre`               | `pure_moonstone_ore.png`                      | Pure Moonstone Ore |\n| `bloxdTextureIdPureUraniumOre`                 | `pure_uranium_ore.png`                        | Pure Uranium Ore |\n| `bloxdTextureIdPureVoltiteOre`                 | `pure_voltite_ore.png`                        | Pure Voltite Ore |\n| `bloxdTextureIdPurpleConcrete`                 | `purple_concrete.png`                         | Purple Concrete, Purple Concrete Slab, Purple Concrete Stairs |\n| `bloxdTextureIdPurpleGlazedTerracotta`         | `purple_glazed_terracotta.png`                | Purple Ceramic |\n| `bloxdTextureIdPurpleLuckyBlock`               | `purple_lucky_block.png`                      | Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockRare`           | `purple_lucky_block_rare.png`                 | Rare Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockSuper`          | `purple_lucky_block_super.png`                | Super Building Lucky Block |\n| `bloxdTextureIdPurplePlanks`                   | `purple_planks.png`                           | Purple Planks |\n| `bloxdTextureIdPurplePortal`                   | `purple_portal0.png` (0-3)                    | Purple Portal |\n| `bloxdTextureIdPurpleSpawnBlockSide`           | `purple_spawn_block_side.png`                 | Spawn Block (Purple) |\n| `bloxdTextureIdPurpleSpawnBlockTop`            | `purple_spawn_block_top.png`                  | Spawn Block (Purple) |\n| `bloxdTextureIdQuartzBlockChiseled`            | `quartz_block_chiseled.png`                   | Chiseled Block of Quartz |\n| `bloxdTextureIdQuartzBlockSide`                | `quartz_block_side.png`                       | Block of Quartz |\n| `bloxdTextureIdRadarBottom`                    | `radar_bottom.png`                            | Active Radar, Inactive Radar, Radar, _Active Radar Back, _Inactive Radar Back, _Radar Back |\n| `bloxdTextureIdRadarScreen`                    | `radar_screen0.png` (0-3)                     | Active Radar |\n| `bloxdTextureIdRadarSideActive`                | `radar_side_active.png`                       | Active Radar, Radar, _Active Radar Back, _Radar Back |\n| `bloxdTextureIdRadarSideInactive`              | `radar_side_inactive.png`                     | Inactive Radar, _Inactive Radar Back |\n| `bloxdTextureIdRadarTopActive`                 | `radar_top_active.png`                        | Radar |\n| `bloxdTextureIdRadarTopInactive`               | `radar_top_inactive.png`                      | Inactive Radar |\n| `bloxdTextureIdReactorBase`                    | `reactor_base.png`                            | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorBaseTop`                 | `reactor_base_top.png`                        | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorCasing`                  | `reactor_casing.png`                          | Reactor Casing |\n| `bloxdTextureIdReactorControllerGreen`         | `reactor_controller_green0.png` (0-1)         | Reactor Controller |\n| `bloxdTextureIdReactorControllerOrange`        | `reactor_controller_orange0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorControllerRed`           | `reactor_controller_red0.png` (0-1)           | Reactor Controller |\n| `bloxdTextureIdReactorControllerYellow`        | `reactor_controller_yellow0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorFrame`                   | `reactor_frame.png`                           | Reactor Controller, Reactor Frame |\n| `bloxdTextureIdReactorGlass`                   | `reactor_glass.png`                           | Reactor Glass |\n| `bloxdTextureIdReactorSlag`                    | `reactor_slag.png`                            | Reactor Slag |\n| `bloxdTextureIdRecyclerBack`                   | `recycler_back.png`                           | Recycler |\n| `bloxdTextureIdRecyclerFront`                  | `recycler_front.png`                          | Recycler |\n| `bloxdTextureIdRecyclerSide`                   | `recycler_side.png`                           | Recycler |\n| `bloxdTextureIdRecyclerSideRunning`            | `recycler_side_running0.png` (0-3)            | Recycler |\n| `bloxdTextureIdRecyclerTop`                    | `recycler_top.png`                            | Recycler |\n| `bloxdTextureIdRedConcrete`                    | `red_concrete.png`                            | Red Concrete, Red Concrete Slab, Red Concrete Stairs |\n| `bloxdTextureIdRedGenSpawnCoal`                | `red_gen_spawn_coal.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnIron`                | `red_gen_spawn_iron.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnTop`                 | `red_gen_spawn_top.png`                       | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGlazedTerracotta`            | `red_glazed_terracotta.png`                   | Red Ceramic |\n| `bloxdTextureIdRedLuckyBlock`                  | `red_lucky_block.png`                         | Gun Lucky Block, Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockRare`              | `red_lucky_block_rare.png`                    | Rare Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockSuper`             | `red_lucky_block_super.png`                   | Super Weapon Lucky Block |\n| `bloxdTextureIdRedMushroomBlock`               | `red_mushroom_block.png`                      | Red Mushroom Block |\n| `bloxdTextureIdRedPlanks`                      | `red_planks.png`                              | Red Planks |\n| `bloxdTextureIdRedPortal`                      | `red_portal0.png` (0-3)                       | Red Portal |\n| `bloxdTextureIdRedSand`                        | `red_sand.png`                                | Red Sand |\n| `bloxdTextureIdRedSandstone`                   | `red_sandstone.png`                           | Red Sandstone, Red Sandstone Slab, Red Sandstone Stairs |\n| `bloxdTextureIdRedSandstoneBrick`              | `red_sandstone_brick.png`                     | Red Sandstone Bricks, Red Sandstone Bricks Slab, Red Sandstone Bricks Stairs |\n| `bloxdTextureIdRedSandstoneTop`                | `red_sandstone_top.png`                       | Smooth Red Sandstone, Smooth Red Sandstone Slab, Smooth Red Sandstone Stairs |\n| `bloxdTextureIdRedSpawnBlockSide`              | `red_spawn_block_side.png`                    | Spawn Block (Red) |\n| `bloxdTextureIdRedSpawnBlockTop`               | `red_spawn_block_top.png`                     | Goal Block (Red), Spawn Block (Red) |\n| `bloxdTextureIdRedstoneLampOff`                | `redstone_lamp_off.png`                       | Dim Lamp Off |\n| `bloxdTextureIdRedstoneLampOn`                 | `redstone_lamp_on.png`                        | Dim Lamp On |\n| `bloxdTextureIdRocketBlock`                    | `rocket_block.png`                            | Obby Rocket, Rocket |\n| `bloxdTextureIdRockyDirt`                      | `rocky_dirt.png`                              | Rocky Dirt |\n| `bloxdTextureIdRopeBlock`                      | `rope_block.png`                              | Rope Block |\n| `bloxdTextureIdSand`                           | `sand.png`                                    | Sand |\n| `bloxdTextureIdSandstoneBrick`                 | `sandstone_brick.png`                         | Sandstone Bricks, Sandstone Bricks Slab, Sandstone Bricks Stairs |\n| `bloxdTextureIdSandstoneNormal`                | `sandstone_normal.png`                        | Sandstone, Sandstone Slab, Sandstone Stairs |\n| `bloxdTextureIdSandstoneTop`                   | `sandstone_top.png`                           | Smooth Sandstone, Smooth Sandstone Slab, Smooth Sandstone Stairs |\n| `bloxdTextureIdScaffolding`                    | `scaffolding.png`                             | Scaffolding |\n| `bloxdTextureIdScorpionEggs`                   | `scorpion_eggs.png`                           | Scorpion Eggs Block |\n| `bloxdTextureIdShatterMillBack`                | `shatter_mill_back.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillFront`               | `shatter_mill_front.png`                      | Shatter Mill |\n| `bloxdTextureIdShatterMillSide`                | `shatter_mill_side.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillSideRunning`         | `shatter_mill_side_running0.png` (0-3)        | Shatter Mill |\n| `bloxdTextureIdShatterMillTop`                 | `shatter_mill_top.png`                        | Shatter Mill |\n| `bloxdTextureIdShopTraderSpawnFace`            | `shop_trader_spawn_face.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnSide`            | `shop_trader_spawn_side.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnTop`             | `shop_trader_spawn_top.png`                   | Trader Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnFace`            | `shop_wizard_spawn_face.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnSide`            | `shop_wizard_spawn_side.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnTop`             | `shop_wizard_spawn_top.png`                   | Wizard Shop Spawn Block |\n| `bloxdTextureIdSkySpring`                      | `sky_spring0.png` (0-3)                       | Sky Spring |\n| `bloxdTextureIdSkyTapBack`                     | `sky_tap_back.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapBottom`                   | `sky_tap_bottom.png`                          | Sky Tap |\n| `bloxdTextureIdSkyTapFront`                    | `sky_tap_front.png`                           | Sky Tap |\n| `bloxdTextureIdSkyTapSide`                     | `sky_tap_side.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapSideRunning`              | `sky_tap_side_running0.png` (0-3)             | Sky Tap |\n| `bloxdTextureIdSkyTapTop`                      | `sky_tap_top.png`                             | Sky Tap |\n| `bloxdTextureIdSlabAndesiteBrickSide`          | `slab_andesite_brick_side.png`                | Andesite Bricks Slab |\n| `bloxdTextureIdSlabAspenSide`                  | `slab_aspen_side.png`                         | Aspen Slab |\n| `bloxdTextureIdSlabBrickSide`                  | `slab_brick_side.png`                         | Bricks Slab |\n| `bloxdTextureIdSlabCedarSide`                  | `slab_cedar_side.png`                         | Cedar Slab |\n| `bloxdTextureIdSlabCherrySide`                 | `slab_cherry_side.png`                        | Cherry Slab |\n| `bloxdTextureIdSlabChiseledRedSandstoneSide`   | `slab_chiseled_red_sandstone_side.png`        | Engraved Red Sandstone Slab |\n| `bloxdTextureIdSlabChiseledSandstoneSide`      | `slab_chiseled_sandstone_side.png`            | Engraved Sandstone Slab |\n| `bloxdTextureIdSlabCobblestoneSide`            | `slab_cobblestone_side.png`                   | Messy Stone Slab |\n| `bloxdTextureIdSlabCutRedSandstoneSide`        | `slab_cut_red_sandstone_side.png`             | Marked Red Sandstone Slab |\n| `bloxdTextureIdSlabCutSandstoneSide`           | `slab_cut_sandstone_side.png`                 | Marked Sandstone Slab |\n| `bloxdTextureIdSlabDioriteBrickSide`           | `slab_diorite_brick_side.png`                 | Diorite Bricks Slab |\n| `bloxdTextureIdSlabDirtSide`                   | `slab_dirt_side.png`                          | Dirt Slab |\n| `bloxdTextureIdSlabDryGrassTopSide`            | `slab_dry_grass_top_side.png`                 | Dry Grass Slab |\n| `bloxdTextureIdSlabEngravedAndesiteSide`       | `slab_engraved_andesite_side.png`             | Engraved Andesite Slab |\n| `bloxdTextureIdSlabEngravedDioriteSide`        | `slab_engraved_diorite_side.png`              | Engraved Diorite Slab |\n| `bloxdTextureIdSlabEngravedGraniteSide`        | `slab_engraved_granite_side.png`              | Engraved Granite Slab |\n| `bloxdTextureIdSlabGraniteBrickSide`           | `slab_granite_brick_side.png`                 | Granite Bricks Slab |\n| `bloxdTextureIdSlabGrassTopSide`               | `slab_grass_top_side.png`                     | Grass Slab |\n| `bloxdTextureIdSlabIceBrickSide`               | `slab_ice_brick_side.png`                     | Ice Bricks Slab |\n| `bloxdTextureIdSlabJungleGrassTopSide`         | `slab_jungle_grass_top_side.png`              | Jungle Grass Slab |\n| `bloxdTextureIdSlabJungleSide`                 | `slab_jungle_side.png`                        | Jungle Slab |\n| `bloxdTextureIdSlabMangoSide`                  | `slab_mango_side.png`                         | Mango Slab |\n| `bloxdTextureIdSlabMapleSide`                  | `slab_maple_side.png`                         | Maple Slab |\n| `bloxdTextureIdSlabMossyCobblestoneSide`       | `slab_mossy_cobblestone_side.png`             | Mossy Stone Slab |\n| `bloxdTextureIdSlabPalmSide`                   | `slab_palm_side.png`                          | Palm Slab |\n| `bloxdTextureIdSlabPearSide`                   | `slab_pear_side.png`                          | Pear Slab |\n| `bloxdTextureIdSlabPineGrassTopSide`           | `slab_pine_grass_top_side.png`                | Pine Grass Slab |\n| `bloxdTextureIdSlabPineSide`                   | `slab_pine_side.png`                          | Pine Slab |\n| `bloxdTextureIdSlabPlumSide`                   | `slab_plum_side.png`                          | Plum Slab |\n| `bloxdTextureIdSlabRedSandstoneBrickSide`      | `slab_red_sandstone_brick_side.png`           | Red Sandstone Bricks Slab |\n| `bloxdTextureIdSlabRedSandstoneSide`           | `slab_red_sandstone_side.png`                 | Red Sandstone Slab |\n| `bloxdTextureIdSlabSandstoneBrickSide`         | `slab_sandstone_brick_side.png`               | Sandstone Bricks Slab |\n| `bloxdTextureIdSlabSandstoneNormalSide`        | `slab_sandstone_normal_side.png`              | Sandstone Slab |\n| `bloxdTextureIdSlabSmoothStoneSide`            | `slab_smooth_stone_side.png`                  | Smooth Stone Slab |\n| `bloxdTextureIdSlabSpectralSide`               | `slab_spectral_side.png`                      | Spectral Slab |\n| `bloxdTextureIdSlabStoneAndesiteSide`          | `slab_stone_andesite_side.png`                | Andesite Slab |\n| `bloxdTextureIdSlabStoneAndesiteSmoothSide`    | `slab_stone_andesite_smooth_side.png`         | Smooth Andesite Slab |\n| `bloxdTextureIdSlabStoneDioriteSide`           | `slab_stone_diorite_side.png`                 | Diorite Slab |\n| `bloxdTextureIdSlabStoneDioriteSmoothSide`     | `slab_stone_diorite_smooth_side.png`          | Smooth Diorite Slab |\n| `bloxdTextureIdSlabStoneGraniteSide`           | `slab_stone_granite_side.png`                 | Granite Slab |\n| `bloxdTextureIdSlabStoneGraniteSmoothSide`     | `slab_stone_granite_smooth_side.png`          | Smooth Granite Slab |\n| `bloxdTextureIdSlabStoneSide`                  | `slab_stone_side.png`                         | Stone Slab |\n| `bloxdTextureIdSlabStonebrickCarvedSide`       | `slab_stonebrick_carved_side.png`             | Engraved Stone Slab |\n| `bloxdTextureIdSlabStonebrickMossySide`        | `slab_stonebrick_mossy_side.png`              | Mossy Stone Bricks Slab |\n| `bloxdTextureIdSlabStonebrickSide`             | `slab_stonebrick_side.png`                    | Stone Bricks Slab |\n| `bloxdTextureIdSmelterBack`                    | `smelter_back.png`                            | Smelter |\n| `bloxdTextureIdSmelterFront`                   | `smelter_front.png`                           | Smelter |\n| `bloxdTextureIdSmelterSide`                    | `smelter_side.png`                            | Smelter |\n| `bloxdTextureIdSmelterSideRunning`             | `smelter_side_running0.png` (0-3)             | Smelter |\n| `bloxdTextureIdSmelterTop`                     | `smelter_top.png`                             | Smelter |\n| `bloxdTextureIdSmoke`                          | `smoke0.png` (0-3)                            | Smoke Block |\n| `bloxdTextureIdSmoothStone`                    | `smooth_stone.png`                            | Smooth Double Stone Slab, Smooth Stone, Smooth Stone Slab, Smooth Stone Stairs |\n| `bloxdTextureIdSnow`                           | `snow.png`                                    | Snow |\n| `bloxdTextureIdSnowyMessyStone`                | `snowy_messy_stone.png`                       | Snowy Messy Stone, Snowy Stone Slab |\n| `bloxdTextureIdSnowyMessyStoneSide`            | `snowy_messy_stone_side.png`                  | Snowy Stone Slab |\n| `bloxdTextureIdSolarPanelBottom`               | `solar_panel_bottom.png`                      | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelSide`                 | `solar_panel_side.png`                        | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelTop`                  | `solar_panel_top.png`                         | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSortingGateSlabSide`            | `sorting_gate_slab_side.png`                  | Sorting Gate |\n| `bloxdTextureIdSortingGateTop`                 | `sorting_gate_top.png`                        | Sorting Gate |\n| `bloxdTextureIdSortingGateTopRight`            | `sorting_gate_top_right.png`                  | Sorting Gate |\n| `bloxdTextureIdSplitterSlabSide`               | `splitter_slab_side.png`                      | Splitter |\n| `bloxdTextureIdSplitterTop`                    | `splitter_top.png`                            | Splitter |\n| `bloxdTextureIdSplitterTopFrontRight`          | `splitter_top_front_right.png`                | Splitter |\n| `bloxdTextureIdSplitterTopLeftFront`           | `splitter_top_left_front.png`                 | Splitter |\n| `bloxdTextureIdSponge`                         | `sponge.png`                                  | Sponge |\n| `bloxdTextureIdStarframe`                      | `starframe.png`                               | Starframe, _Starframe Spire |\n| `bloxdTextureIdStone`                          | `stone.png`                                   | Sky Spring, Stone, Stone Slab, Stone Stairs |\n| `bloxdTextureIdStoneAndesite`                  | `stone_andesite.png`                          | Andesite, Andesite Slab, Andesite Stairs |\n| `bloxdTextureIdStoneAndesiteSmooth`            | `stone_andesite_smooth.png`                   | Smooth Andesite, Smooth Andesite Slab, Smooth Andesite Stairs |\n| `bloxdTextureIdStoneDeposit`                   | `stone_deposit.png`                           | Stone Deposit |\n| `bloxdTextureIdStoneDiorite`                   | `stone_diorite.png`                           | Diorite, Diorite Slab, Diorite Stairs |\n| `bloxdTextureIdStoneDioriteSmooth`             | `stone_diorite_smooth.png`                    | Smooth Diorite, Smooth Diorite Slab, Smooth Diorite Stairs |\n| `bloxdTextureIdStoneGeneratorSide`             | `stone_generator_side.png`                    | Stone Generator |\n| `bloxdTextureIdStoneGeneratorTop`              | `stone_generator_top.png`                     | Stone Generator |\n| `bloxdTextureIdStoneGranite`                   | `stone_granite.png`                           | Granite, Granite Slab, Granite Stairs |\n| `bloxdTextureIdStoneGraniteSmooth`             | `stone_granite_smooth.png`                    | Smooth Granite, Smooth Granite Slab, Smooth Granite Stairs |\n| `bloxdTextureIdStonebrick`                     | `stonebrick.png`                              | Stone Bricks, Stone Bricks Slab, Stone Bricks Stairs |\n| `bloxdTextureIdStonebrickCarved`               | `stonebrick_carved.png`                       | Engraved Stone, Engraved Stone Slab, Engraved Stone Stairs |\n| `bloxdTextureIdStonebrickCracked`              | `stonebrick_cracked.png`                      | Cracked Stone Bricks |\n| `bloxdTextureIdStonebrickMossy`                | `stonebrick_mossy.png`                        | Mossy Stone Bricks, Mossy Stone Bricks Slab, Mossy Stone Bricks Stairs |\n| `bloxdTextureIdStorageSiloSide`                | `storage_silo_side.png`                       | Storage Silo |\n| `bloxdTextureIdStorageSiloTop`                 | `storage_silo_top.png`                        | Storage Silo |\n| `bloxdTextureIdStrippedAspenLog`               | `stripped_aspen_log.png`                      | Barkless Aspen Log |\n| `bloxdTextureIdStrippedCedarLog`               | `stripped_cedar_log.png`                      | Barkless Cedar Log |\n| `bloxdTextureIdStrippedCherryLog`              | `stripped_cherry_log.png`                     | Barkless Cherry Log |\n| `bloxdTextureIdStrippedJungleLog`              | `stripped_jungle_log.png`                     | Barkless Jungle Log |\n| `bloxdTextureIdStrippedMangoLog`               | `stripped_mango_log.png`                      | Barkless Mango Log |\n| `bloxdTextureIdStrippedMapleLog`               | `stripped_maple_log.png`                      | Barkless Maple Log |\n| `bloxdTextureIdStrippedPalmLog`                | `stripped_palm_log.png`                       | Barkless Palm Log |\n| `bloxdTextureIdStrippedPearLog`                | `stripped_pear_log.png`                       | Barkless Pear Log |\n| `bloxdTextureIdStrippedPineLog`                | `stripped_pine_log.png`                       | Barkless Pine Log |\n| `bloxdTextureIdStrippedPlumLog`                | `stripped_plum_log.png`                       | Barkless Plum Log |\n| `bloxdTextureIdStrippedSpectralLog`            | `stripped_spectral_log.png`                   | Barkless Spectral Log |\n| `bloxdTextureIdSuperCompressedMessyStone`      | `super_compressed_messy_stone.png`            | Super Compressed Messy Stone |\n| `bloxdTextureIdSuperRocketBlock`               | `super_rocket_block.png`                      | Super Rocket |\n| `bloxdTextureIdSynthesizerBack`                | `synthesizer_back.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerBackRunning`         | `synthesizer_back_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerBottom`              | `synthesizer_bottom.png`                      | Synthesizer |\n| `bloxdTextureIdSynthesizerSide`                | `synthesizer_side.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlip`            | `synthesizer_side_flip.png`                   | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlipRunning`     | `synthesizer_side_flip_running0.png` (0-3)    | Synthesizer |\n| `bloxdTextureIdSynthesizerSideRunning`         | `synthesizer_side_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerTop`                 | `synthesizer_top.png`                         | Synthesizer |\n| `bloxdTextureIdToolBenchSide`                  | `tool_bench_side.png`                         | Tool Bench |\n| `bloxdTextureIdToolBenchTop`                   | `tool_bench_top.png`                          | Tool Bench |\n| `bloxdTextureIdToolsLuckyBlock`                | `tools_lucky_block.png`                       | Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockRare`            | `tools_lucky_block_rare.png`                  | Rare Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockSuper`           | `tools_lucky_block_super.png`                 | Super Tools Lucky Block |\n| `bloxdTextureIdToxicWaste`                     | `toxic_waste0.png` (0-7)                      | Toxic Waste |\n| `bloxdTextureIdToxicWasteBarrelBottom`         | `toxic_waste_barrel_bottom.png`               | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelSide`           | `toxic_waste_barrel_side.png`                 | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelTop`            | `toxic_waste_barrel_top0.png` (0-3)           | Toxic Waste Barrel |\n| `bloxdTextureIdToxinBallBlock`                 | `toxin_ball_block.png`                        | Toxin Ball Block |\n| `bloxdTextureIdTradingTerminalFront`           | `trading_terminal_front0.png` (0-7)           | Trading Terminal |\n| `bloxdTextureIdTradingTerminalSide`            | `trading_terminal_side.png`                   | Trading Terminal |\n| `bloxdTextureIdTradingTerminalTop`             | `trading_terminal_top.png`                    | Trading Terminal |\n| `bloxdTextureIdTreeCutterBack`                 | `tree_cutter_back.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterBackRunning`          | `tree_cutter_back_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterFront`                | `tree_cutter_front.png`                       | Tree Cutter |\n| `bloxdTextureIdTreeCutterSide`                 | `tree_cutter_side.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterSideRunning`          | `tree_cutter_side_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterTop`                  | `tree_cutter_top.png`                         | Tree Cutter |\n| `bloxdTextureIdUltraCompressedMessyStone`      | `ultra_compressed_messy_stone.png`            | Ultra Compressed Messy Stone |\n| `bloxdTextureIdUnloaded`                       | `unloaded.png`                                | Unloaded |\n| `bloxdTextureIdUraniumBlock`                   | `uranium_block.png`                           | Uranium Block |\n| `bloxdTextureIdUraniumDeposit`                 | `uranium_deposit.png`                         | Uranium Deposit |\n| `bloxdTextureIdUraniumGlass`                   | `uranium_glass.png`                           | Uranium Glass |\n| `bloxdTextureIdUraniumOre`                     | `uranium_ore.png`                             | Uranium Ore |\n| `bloxdTextureIdVoltEngineSide`                 | `volt_engine_side.png`                        | Volt Engine |\n| `bloxdTextureIdVoltEngineSideRunning`          | `volt_engine_side_running0.png` (0-3)         | Volt Engine |\n| `bloxdTextureIdVoltEngineTop`                  | `volt_engine_top.png`                         | Volt Engine |\n| `bloxdTextureIdVoltiteBlock`                   | `voltite_block.png`                           | Voltite Block |\n| `bloxdTextureIdVoltiteDeposit`                 | `voltite_deposit.png`                         | Voltite Deposit |\n| `bloxdTextureIdVoltiteOre`                     | `voltite_ore.png`                             | Voltite Ore |\n| `bloxdTextureIdWaterPort`                      | `water_port.png`                              | Reactor Port |\n| `bloxdTextureIdWatermelonSide`                 | `watermelon_side.png`                         | Watermelon |\n| `bloxdTextureIdWatermelonTop`                  | `watermelon_top.png`                          | Watermelon |\n| `bloxdTextureIdWeaponLuckyBlock`               | `weapon_lucky_block.png`                      | Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockRare`           | `weapon_lucky_block_rare.png`                 | Rare Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockSuper`          | `weapon_lucky_block_super.png`                | Super Weapon Lucky Block |\n| `bloxdTextureIdWhiteConcrete`                  | `white_concrete.png`                          | Dash Lane Line 12, Dash Lane Line 14, Dash Lane Line 16, Dash Lane Line 18, Dash Lane Line 20, Dash Lane Line 22, Dash Lane Line 24, Dash Lane Line 26, Dash Lane Line 28, Dash Lane Line 30, Dash Lane Line 32, Dash Lane Line 34, Dash Lane Line 36, Dash Lane Line 38, Dash Lane Line 40, Dash Lane Line 42, Dash Lane Line 44, White Concrete, White Concrete Slab, White Concrete Stairs |\n| `bloxdTextureIdWhiteGenSpawnCoal`              | `white_gen_spawn_coal.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnIron`              | `white_gen_spawn_iron.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnTop`               | `white_gen_spawn_top.png`                     | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGlazedTerracotta`          | `white_glazed_terracotta.png`                 | White Ceramic |\n| `bloxdTextureIdWhitePlanks`                    | `white_planks.png`                            | White Planks |\n| `bloxdTextureIdWhitePortal`                    | `white_portal0.png` (0-3)                     | White Portal |\n| `bloxdTextureIdWhiteSpawnBlockSide`            | `white_spawn_block_side.png`                  | Spawn Block (White) |\n| `bloxdTextureIdWhiteSpawnBlockTop`             | `white_spawn_block_top.png`                   | Spawn Block (White) |\n| `bloxdTextureIdWireMillBack`                   | `wire_mill_back.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillFront`                  | `wire_mill_front.png`                         | Wire Mill |\n| `bloxdTextureIdWireMillSide`                   | `wire_mill_side.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillSideRunning`            | `wire_mill_side_running0.png` (0-3)           | Wire Mill |\n| `bloxdTextureIdWireMillTop`                    | `wire_mill_top.png`                           | Wire Mill |\n| `bloxdTextureIdWirelessTerminalBottom`         | `wireless_terminal_bottom.png`                | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalFront`          | `wireless_terminal_front.png`                 | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalTop`            | `wireless_terminal_top.png`                   | Wireless Terminal |\n| `bloxdTextureIdWoolColoredBlack`               | `wool_colored_black.png`                      | Black Wool |\n| `bloxdTextureIdWoolColoredBlue`                | `wool_colored_blue.png`                       | Blue Wool |\n| `bloxdTextureIdWoolColoredBrown`               | `wool_colored_brown.png`                      | Brown Wool |\n| `bloxdTextureIdWoolColoredCyan`                | `wool_colored_cyan.png`                       | Cyan Wool |\n| `bloxdTextureIdWoolColoredGray`                | `wool_colored_gray.png`                       | Gray Wool |\n| `bloxdTextureIdWoolColoredGreen`               | `wool_colored_green.png`                      | Green Wool |\n| `bloxdTextureIdWoolColoredLightBlue`           | `wool_colored_light_blue.png`                 | Light Blue Wool |\n| `bloxdTextureIdWoolColoredLightGrey`           | `wool_colored_light_grey.png`                 | Light Gray Wool |\n| `bloxdTextureIdWoolColoredLime`                | `wool_colored_lime.png`                       | Lime Wool |\n| `bloxdTextureIdWoolColoredMagenta`             | `wool_colored_magenta.png`                    | Magenta Wool |\n| `bloxdTextureIdWoolColoredOrange`              | `wool_colored_orange.png`                     | Orange Wool |\n| `bloxdTextureIdWoolColoredPink`                | `wool_colored_pink.png`                       | Pink Wool |\n| `bloxdTextureIdWoolColoredPurple`              | `wool_colored_purple.png`                     | Purple Wool |\n| `bloxdTextureIdWoolColoredRed`                 | `wool_colored_red.png`                        | Red Wool |\n| `bloxdTextureIdWoolColoredWhite`               | `wool_colored_white.png`                      | White Wool |\n| `bloxdTextureIdWoolColoredYellow`              | `wool_colored_yellow.png`                     | Yellow Wool |\n| `bloxdTextureIdYellowConcrete`                 | `yellow_concrete.png`                         | Dash Centre Line 12, Dash Centre Line 14, Dash Centre Line 16, Dash Centre Line 18, Dash Centre Line 20, Dash Centre Line 22, Dash Centre Line 24, Dash Centre Line 26, Dash Centre Line 28, Dash Centre Line 30, Dash Centre Line 32, Dash Centre Line 34, Dash Centre Line 36, Dash Centre Line 38, Dash Centre Line 40, Dash Centre Line 42, Dash Centre Line 44, Yellow Concrete, Yellow Concrete Slab, Yellow Concrete Stairs |\n| `bloxdTextureIdYellowGenSpawnCoal`             | `yellow_gen_spawn_coal.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnIron`             | `yellow_gen_spawn_iron.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnTop`              | `yellow_gen_spawn_top.png`                    | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGlazedTerracotta`         | `yellow_glazed_terracotta.png`                | Yellow Ceramic |\n| `bloxdTextureIdYellowLuckyBlock`               | `yellow_lucky_block.png`                      | Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockRare`           | `yellow_lucky_block_rare.png`                 | Rare Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockSuper`          | `yellow_lucky_block_super.png`                | Super Lucky Block |\n| `bloxdTextureIdYellowPlanks`                   | `yellow_planks.png`                           | Yellow Planks |\n| `bloxdTextureIdYellowPortal`                   | `yellow_portal0.png` (0-3)                    | Yellow Portal |\n| `bloxdTextureIdYellowSpawnBlockSide`           | `yellow_spawn_block_side.png`                 | Spawn Block (Yellow) |\n| `bloxdTextureIdYellowSpawnBlockTop`            | `yellow_spawn_block_top.png`                  | Spawn Block (Yellow) |\n",
          At = "bloxdTextureId",
          qt = /^\|\s*`(bloxdTextureId\w+)`\s*\|\s*`([^`]+)`(?:\s*\(([^)]+)\)|\s+to\s+`([^`]+)`)?\s*\|\s*(.*?)\s*\|$/;
        let zt = null;

        function lt() {
          return zt ??= function(tt) {
            var rt, Bt;
            const kt = tt.replace(/\r\n/g, "\n").split("\n"),
              St = kt.findIndex((tt => tt.startsWith("|")));
            if (-1 === St) throw new Error("BLOCK_TEXTURES.md has no table");
            const Nt = kt.slice(0, St),
              gt = null === (rt = /^# (.+)$/.exec(null !== (Bt = Nt[0]) && void 0 !== Bt ? Bt : "")) || void 0 === rt ? void 0 : rt[1];
            if (!gt) throw new Error("BLOCK_TEXTURES.md has no title");
            const Lt = kt.slice(St + 2).filter((tt => tt.startsWith("|"))).map((tt => {
              var rt;
              const Bt = qt.exec(tt);
              if (!Bt) throw new Error(`Unexpected BLOCK_TEXTURES.md row: ${tt}`);
              return {
                name: Bt[1],
                file: Bt[2],
                frames: null !== (rt = Bt[3]) && void 0 !== rt ? rt : Bt[4] ? `to ${Bt[4]}` : null,
                blocks: Bt[5]
              }
            }));
            return {
              title: gt,
              intro: Nt.slice(1).join("\n").trim(),
              textures: Lt
            }
          }(Jt), zt
        }

        function ot() {
          return lt().textures
        }

        function et(tt) {
          return `texture-${tt.slice(At.length)}`
        }
        const Ht = /^(?:fn|struct|const)\s+([A-Za-z_]\w*)/;

        function vt(tt) {
          return /^fn\b/.test(tt) ? "fn" : /^struct\b/.test(tt) ? "struct" : "const"
        }
        const It = /^fn (bloxd\w+)\(/;

        function Gt(tt) {
          return tt.replace(/^\/\/ ?/, "")
        }

        function Rt(tt) {
          const rt = tt.replace(/\r\n/g, "\n").split("\n"),
            Bt = {
              intro: [],
              declarations: [],
              endNotes: []
            };
          let kt = [],
            St = null,
            Nt = null,
            gt = -2,
            Lt = 0;
          const Yt = (tt, rt, Lt, Yt, Dt) => {
            const dt = Bt.declarations.at(-1);
            var xt;
            "fn" !== tt || null !== St || 0 !== kt.length || "fn" !== (null === dt || void 0 === dt ? void 0 : dt.kind) || !dt.names.includes(rt) && gt !== Yt - 1 || dt.condition !== Nt ? (Bt.declarations.push({
              kind: tt,
              names: [rt],
              doc: null !== (xt = St) && void 0 !== xt ? xt : [],
              notes: kt,
              code: Lt,
              condition: Nt
            }), kt = []) : (dt.code.push(...gt === Yt - 1 ? [] : [""], ...Lt), dt.names.includes(rt) || dt.names.push(rt));
            St = null, gt = Dt
          };
          for (; Lt < rt.length;) {
            const tt = rt[Lt];
            if (tt.startsWith("//")) {
              var Dt;
              const tt = Lt,
                Nt = [];
              for (; Lt < rt.length && rt[Lt].startsWith("//");) Nt.push(Gt(rt[Lt])), Lt++;
              if (Nt.every((tt => It.test(tt)))) {
                Nt.forEach(((rt, Bt) => {
                  Yt("hook", It.exec(rt)[1], [rt], tt + Bt, tt + Bt)
                }));
                continue
              }
              const gt = null !== (Dt = rt[Lt]) && void 0 !== Dt ? Dt : "";
              "" === gt.trim() || gt.startsWith("#") ? 0 === Bt.declarations.length && 0 === kt.length && "" === gt.trim() ? Bt.intro.push(Nt) : kt.push(Nt) : St = Nt;
              continue
            }
            if ("" === tt.trim()) {
              Lt++;
              continue
            }
            if (/^#(ifdef|ifndef)\b/.test(tt)) {
              Nt = tt.trim(), Lt++;
              continue
            }
            if ("#endif" === tt.trim()) {
              Nt = null, Lt++;
              continue
            }
            const gt = /^#define\s+(\w+)\s*(?:\/\/\s*(.*))?$/.exec(tt);
            if (gt) {
              var dt;
              St = gt[2] ? [gt[2]] : null !== (dt = St) && void 0 !== dt ? dt : [], Yt("define", gt[1], [`#define ${gt[1]}`], Lt, Lt), Lt++;
              continue
            }
            const xt = Ht.exec(tt);
            if (!xt) throw new Error(`Unexpected line ${Lt+1} of a kit .wgsl file: ${tt}`);
            const nt = Lt,
              Ut = [tt],
              Mt = !tt.endsWith("{");
            if (!Mt)
              do {
                if (Lt++, Lt >= rt.length) throw new Error(`${xt[1]}, from line ${nt+1}, never closes`);
                Ut.push(rt[Lt])
              } while ("}" !== rt[Lt]);
            const it = Mt ? [tt.replace(/\s*\{ \.\.\. \}$/, "")] : Ut;
            Yt(vt(tt), xt[1], it, nt, Lt), Lt++
          }
          return Bt.endNotes = kt, Bt
        }

        function Et(tt) {
          const rt = [...arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? tt.doc.map((tt => `// ${tt}`)) : [], ...tt.code];
          return (tt.condition ? [tt.condition, ...rt, "#endif"] : rt).join("\n")
        }

        function tr(tt) {
          var rt, Bt, kt;
          const [St, ...Nt] = tt.split(/^(?=## )/m);
          return {
            title: null !== (rt = null === (Bt = /^# (.+)$/m.exec(St)) || void 0 === Bt || null === (kt = Bt[1]) || void 0 === kt ? void 0 : kt.trim()) && void 0 !== rt ? rt : "",
            intro: St.replace(/^# .+\n/m, "").trim(),
            groups: Nt.map((tt => {
              var rt;
              const Bt = tt.indexOf("\n"),
                kt = tt.slice(3, -1 === Bt ? void 0 : Bt).trim();
              let St = -1 === Bt ? "" : tt.slice(Bt + 1);
              const Nt = /^\s*<!-- (?:from (\S+)|(end)) -->\n?/.exec(St);
              return Nt && (St = St.slice(Nt[0].length)), {
                heading: kt,
                from: Nt ? null !== (rt = Nt[1]) && void 0 !== rt ? rt : "end" : null,
                prose: St.trim()
              }
            }))
          }
        }

        function rr(tt) {
          var rt;
          const {
            guide: Bt,
            declarations: kt,
            functionNames: St
          } = tt, Nt = tt => tt.map((tt => Pt(tt, St))), gt = new Map;
          let Lt = -1;
          for (const nt of Bt.groups) {
            if (null === nt.from || "end" === nt.from) continue;
            const tt = kt.findIndex((tt => tt.names.includes(nt.from)));
            if (-1 === tt) throw new Error(`"${Bt.title}" starts its group "${nt.heading}" at ${nt.from}, which it doesn't show`);
            if (tt <= Lt) throw new Error(`"${Bt.title}"'s group "${nt.heading}" starts before the group above it`);
            gt.set(nt.heading, tt), Lt = tt
          }
          if (kt.length > 0 && (0 === gt.size || 0 !== Math.min(...gt.values()))) throw new Error(`"${Bt.title}" has no group for ${kt[0].names[0]}`);
          const Yt = [...gt.values()].sort(((tt, rt) => tt - rt)),
            Dt = [];
          for (const nt of Bt.groups) {
            const rt = [`## ${nt.heading}`];
            var dt;
            if ("end" === nt.from) rt.push(...Nt(null !== (dt = tt.endNotes) && void 0 !== dt ? dt : []));
            const Bt = gt.get(nt.heading),
              St = [];
            if (void 0 !== Bt) {
              const gt = Yt.find((tt => tt > Bt));
              kt.slice(Bt, gt).forEach(((Bt, kt) => {
                var gt, Lt;
                0 === kt && rt.push(...Nt(Bt.notes), ...Nt(null !== (gt = null === (Lt = tt.groupNotes) || void 0 === Lt ? void 0 : Lt.call(tt, Bt)) && void 0 !== gt ? gt : []));
                St.push(Br(Bt, 0 === kt ? [] : Bt.notes, tt))
              }))
            }
            rt.push(nt.prose, ...St), Dt.push(rt.filter(Boolean).join("\n\n"))
          }
          const xt = [Bt.intro, ...Nt(null !== (rt = tt.intro) && void 0 !== rt ? rt : [])];
          return [`# ${Bt.title}`, xt.filter(Boolean).join("\n\n"), ...Dt].join("\n\n") + "\n"
        }

        function Br(tt, rt, Bt) {
          var kt, St;
          const Nt = null !== (kt = null === (St = Bt.source) || void 0 === St ? void 0 : St.call(Bt, tt)) && void 0 !== kt ? kt : Et(tt),
            gt = [tt.doc, ...rt].filter((tt => tt.length > 0)).map((tt => Pt(tt, Bt.functionNames)));
          return [`### ${tt.names.join(", ")}`, `\`\`\`wgsl\n${Nt}\n\`\`\``, ...gt].join("\n\n")
        }
        const kr = new WeakMap;

        function Sr(tt) {
          let rt = kr.get(tt);
          if (!rt) {
            rt = {
              intro: [],
              cards: []
            };
            for (const Bt of tt.blocks) "heading" === Bt.kind && 3 === Bt.level ? rt.cards.push({
              heading: Bt,
              blocks: []
            }) : rt.cards.length > 0 ? rt.cards[rt.cards.length - 1].blocks.push(Bt) : rt.intro.push(Bt);
            kr.set(tt, rt)
          }
          return rt
        }

        function Nr(tt, rt, Bt) {
          return tt.toLowerCase().includes(Bt) || rt.some((tt => (0, Ft.k)(tt).toLowerCase().includes(Bt)))
        }

        function gr(tt, rt) {
          const {
            cards: Bt
          } = Sr(tt);
          return !rt || tt.heading.text.toLowerCase().includes(rt) ? Bt : Bt.filter((tt => Nr(tt.heading.text, tt.blocks, rt)))
        }
        const Lr = "shaders",
          Yr = "shaders";
        let Dr = null;

        function dr() {
          return Dr ??= {
            api: Rt(Vt),
            wgsl: Rt(Tt),
            defaultPack: Rt(ut)
          }, Dr
        }

        function xr() {
          const {
            api: tt,
            wgsl: rt
          } = dr();
          return new Set([...tt.declarations, ...rt.declarations].filter((tt => "fn" === tt.kind || "hook" === tt.kind)).flatMap((tt => tt.names)))
        }
        const nr = {
            define: 0,
            const: 1,
            struct: 2
          },
          Ur = [{
            id: Lr,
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
            build: tt => {
              const {
                api: rt,
                defaultPack: Bt
              } = dr(), [kt, ...St] = rt.declarations.filter((tt => "hook" === tt.kind)), Nt = new Map(Bt.declarations.map((tt => [tt.names[0], tt])));
              return rr({
                guide: tr(tt),
                intro: kt.notes,
                declarations: [{
                  ...kt,
                  notes: []
                }, ...St],
                functionNames: xr(),
                source: tt => {
                  const rt = Nt.get(tt.names[0]);
                  return rt ? Et(rt, !0) : Et(tt)
                },
                groupNotes: tt => {
                  const rt = Nt.get(tt.names[0]);
                  return rt && rt.notes.length > 0 ? [rt.notes[rt.notes.length - 1]] : []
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
            build: tt => {
              const {
                api: rt
              } = dr();
              return rr({
                guide: tr(tt),
                declarations: rt.declarations.filter((tt => "fn" === tt.kind)),
                intro: rt.intro,
                functionNames: xr()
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
            build: tt => {
              const {
                api: rt
              } = dr(), Bt = rt.declarations.filter((tt => void 0 !== nr[tt.kind])).sort(((tt, rt) => nr[tt.kind] - nr[rt.kind]));
              return rr({
                guide: tr(tt),
                declarations: Bt,
                functionNames: xr()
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
            build: tt => {
              const {
                wgsl: rt
              } = dr();
              return rr({
                guide: tr(tt),
                declarations: rt.declarations,
                intro: rt.intro,
                endNotes: rt.endNotes,
                functionNames: xr()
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
                title: tt,
                intro: rt,
                textures: Bt
              } = lt(), kt = new Map;
              for (const Nt of Bt) {
                var St;
                const tt = Nt.name.charAt(At.length).toUpperCase();
                kt.set(tt, [...null !== (St = kt.get(tt)) && void 0 !== St ? St : [], Nt])
              }
              return [`# ${tt}`, rt, ...[...kt].map((tt => {
                let [rt, Bt] = tt;
                return [`## ${rt}`, "| Name | File | Blocks |\n|---|---|---|\n" + Bt.map((tt => {
                  const rt = tt.frames ? ` (${tt.frames})` : "";
                  return `| \`${tt.name}\` | \`${tt.file}\`${rt} | ${tt.blocks} |`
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
          Mr = Object.fromEntries(Ur.flatMap((tt => tt.file ? [
            [tt.file, tt.id]
          ] : []))),
          ir = {
            "bloxd-api.wgsl": "shaderApi",
            "wgsl-api.wgsl": "shaderWgsl"
          };

        function Wr(tt) {
          return "methods" === tt || "callbacks" === tt || "settings" === tt
        }
        const fr = {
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
              setterSnippet: (tt, rt) => `api.setClientOption(playerId, "${tt}", ${rt})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (tt, rt) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${tt}", ${rt})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (tt, rt) => `api.setMobSetting(mobId, "${tt}", ${rt})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (tt, rt) => `api.setVehicleSetting(vehicleId, "${tt}", ${rt})`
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
          Kr = {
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

        function Zr(tt) {
          return tt.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function Xr(tt) {
          let rt = !1;
          return tt.split("\n").map((tt => (tt.startsWith("```") && (rt = !rt), !rt && /^#{3,} /.test(tt) ? tt.slice(1) : tt))).join("\n")
        }

        function Qr(tt, rt, Bt) {
          const kt = Bt.trimStart(),
            St = kt.search(/\n\s*\n/);
          if (-1 === St) throw new Error(`The "${tt}" How-To has a ${rt} badge, so it opens with a paragraph saying what that means`);
          return [{
            label: rt,
            note: kt.slice(0, St).replace(/\s*\n\s*/g, " ")
          }, kt.slice(St).trimStart()]
        }

        function wr(tt) {
          return "readme" === tt ? "getting-started" : Zr(tt)
        }
        const hr = "## Glossary of Referenced Types";
        const Or = [{
            id: "welcome",
            slug: "",
            section: "codeApi",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...pt.c.flatMap((tt => {
            const rt = {
              id: tt.id,
              slug: wr(tt.id),
              section: "codeApi",
              title: tt.title,
              markdown: tt.content,
              ...fr[tt.id]
            };
            if ("readme" === tt.id) return function(tt) {
              const rt = tt.markdown.indexOf(hr),
                Bt = tt.markdown.indexOf("\n```", rt),
                kt = tt.markdown.indexOf("\n```", Bt + 1);
              if (-1 === rt || -1 === Bt || -1 === kt) throw new Error(`Getting started has no "${hr}" section with a code block`);
              const St = tt.markdown.slice(rt + 31, Bt).trim(),
                Nt = [...Ct(tt.markdown.slice(tt.markdown.indexOf("\n", Bt + 1) + 1, kt))].map((tt => {
                  let [rt, Bt] = tt;
                  return `## ${rt}\n\n\`\`\`ts\n${Bt}\n\`\`\`\n`
                })),
                gt = tt.markdown.slice(tt.markdown.indexOf("\n", kt + 1) + 1);
              return [{
                ...tt,
                markdown: `${tt.markdown.slice(0,rt)}${gt}`
              }, {
                id: "types",
                slug: "types",
                section: "codeApi",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${St}\n\n${Nt.join("\n")}`
              }]
            }(rt);
            if ("howTo" === tt.id) {
              const {
                parent: tt,
                guides: Bt
              } = function(tt) {
                const [rt, ...Bt] = tt.markdown.split(/^(?=## )/m), kt = [rt], St = [];
                for (const gt of Bt) {
                  var Nt;
                  const rt = gt.indexOf("\n"),
                    Bt = gt.slice(3, rt).trim(),
                    Lt = gt.slice(rt + 1);
                  if (!Lt.includes("```")) {
                    kt.push(gt);
                    continue
                  }
                  const {
                    badge: Yt,
                    ...Dt
                  } = null !== (Nt = Kr[Bt]) && void 0 !== Nt ? Nt : {
                    icon: "lightbulb",
                    summary: `How to use ${Bt.toLowerCase()} in World Code.`
                  }, [dt, xt] = Yt ? Qr(Bt, Yt, Lt) : [void 0, Lt];
                  St.push({
                    section: tt.section,
                    id: `${tt.id}${Bt.split(/[^A-Za-z0-9]+/).map((tt=>tt.charAt(0).toUpperCase()+tt.slice(1))).join("")}`,
                    slug: `${tt.slug}-${Zr(Bt)}`,
                    title: Bt,
                    layout: "article",
                    sourceAnchor: (0, Ft.t)(Bt),
                    markdown: `# ${Bt}\n\n${Xr(xt)}`,
                    badge: dt,
                    ...Dt
                  })
                }
                return {
                  parent: {
                    ...tt,
                    markdown: kt.join(""),
                    childPageIds: St.map((tt => tt.id))
                  },
                  guides: St
                }
              }(rt);
              return [tt, ...Bt]
            }
            return [rt]
          })), ... function() {
            const tt = Ur.map((tt => {
              var rt, Bt;
              let {
                id: kt,
                file: St,
                path: Nt,
                source: gt,
                build: Lt,
                ...Yt
              } = tt;
              const Dt = function(tt) {
                  return tt.replace(/\r\n/g, "\n").replace(/\]\(([A-Z_]+\.md|[\w/-]+\.wgsl)(?:#([^)]+))?\)/g, ((tt, rt, Bt) => {
                    var kt;
                    const St = null !== (kt = Mr[rt]) && void 0 !== kt ? kt : ir[rt];
                    if (!St) throw new Error(`A link to ${rt}, which isn't a docs page`);
                    return `](#${St}${Bt?`-${Bt}`:""})`
                  }))
                }(null !== gt && void 0 !== gt ? gt : ""),
                dt = function(tt) {
                  return tt.replace(/`BLOCK_TEXTURES\.md`/g, `[BLOCK_TEXTURES.md](#${Mr["BLOCK_TEXTURES.md"]})`)
                }(Lt ? Lt(Dt) : Dt),
                xt = null === (rt = /^# (.+)$/m.exec(dt)) || void 0 === rt || null === (Bt = rt[1]) || void 0 === Bt ? void 0 : Bt.trim();
              if (!xt) throw new Error(`The shader docs page ${kt} has no # title`);
              return {
                id: kt,
                slug: Nt ? `${Yr}/${Nt}` : Yr,
                title: xt,
                markdown: dt,
                section: "shaders",
                ...Yt
              }
            }));
            return tt[0].cardPageIds = tt.slice(1).map((tt => tt.id)), tt
          }()],
          jr = [{
            title: "Get started",
            section: "codeApi",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            section: "codeApi",
            pageIds: ["howTo", ...Or.filter((tt => void 0 !== tt.sourceAnchor)).map((tt => tt.id))]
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
            pageIds: Or.filter((tt => "shaders" === tt.section)).map((tt => tt.id))
          }];

        function Pr(tt) {
          return Or.find((rt => rt.id === tt))
        }
        const cr = new Map;

        function br(tt) {
          let rt = cr.get(tt.id);
          return rt || (rt = (0, Ft.x)(tt.markdown, "changelog" === tt.layout ? 3 : 2), cr.set(tt.id, rt)), rt
        }

        function mr(tt, rt) {
          return br(tt).sections.some((tt => tt.heading.anchor === rt || tt.blocks.some((tt => "heading" === tt.kind && tt.anchor === rt))))
        }

        function yr(tt) {
          const [rt, ...Bt] = tt.replace(/^#/, "").split("-"), kt = Or.find((tt => tt.id === rt));
          if (!kt) return null;
          const St = Bt.length > 0 ? (0, Ft.t)(Bt.join("-")) : "";
          for (const gt of null !== (Nt = kt.childPageIds) && void 0 !== Nt ? Nt : []) {
            var Nt;
            const tt = Pr(gt);
            if (tt.sourceAnchor === St) return {
              page: tt,
              anchor: ""
            };
            if (mr(tt, St)) return {
              page: tt,
              anchor: St
            }
          }
          return {
            page: kt,
            anchor: St
          }
        }
        const Fr = {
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

        function pr(tt, rt) {
          let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const kt = rt.slug ? `${tt}/${rt.slug}` : tt;
          return Bt ? `${kt}#${Bt}` : kt
        }
        var ar = Bt(8054);
        const sr = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          Cr = new Set(["GameApi", "Console", "_TypeOf"]),
          Vr = 4;

        function Tr(tt) {
          let rt = tt.length;
          for (; rt > 0 && "" === tt[rt - 1].trim();) rt--;
          return tt.slice(0, rt)
        }

        function ur(tt) {
          var rt;
          const Bt = Tr(tt);
          if (null === (rt = Bt.at(-1)) || void 0 === rt || !rt.trimEnd().endsWith("*/")) return {
            lines: Bt,
            doc: ""
          };
          const kt = Bt.findLastIndex((tt => tt.startsWith("/**")));
          return -1 === kt ? {
            lines: Bt,
            doc: ""
          } : {
            lines: Tr(Bt.slice(0, kt)),
            doc: Bt.slice(kt).join("\n")
          }
        }

        function Jr(tt) {
          var rt;
          const Bt = tt.split("\n"),
            kt = Bt.flatMap(((tt, rt) => sr.test(tt) ? [rt] : []));
          let St = ur(Bt.slice(0, null !== (rt = kt[0]) && void 0 !== rt ? rt : Bt.length)).doc;
          return kt.map(((tt, rt) => {
            var Nt;
            const gt = ur(Bt.slice(tt, null !== (Nt = kt[rt + 1]) && void 0 !== Nt ? Nt : Bt.length)),
              Lt = {
                name: Bt[tt].match(sr)[1],
                doc: St,
                lines: gt.lines
              };
            return St = gt.doc, Lt
          }))
        }

        function Ar(tt) {
          var rt;
          const Bt = tt.match(/^readonly \[([\s\S]*)\]$/);
          return Bt ? null !== (rt = Bt[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== rt ? rt : [] : null
        }

        function qr(tt) {
          if (!tt.startsWith("{") || !tt.endsWith("}")) return null;
          const rt = {
              keys: [],
              values: []
            },
            Bt = tt => {
              const Bt = tt.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              Bt && (rt.keys.push(Bt[1].startsWith('"') ? Bt[1] : `"${Bt[1]}"`), rt.values.push(Bt[2].trim()))
            };
          let kt = 0,
            St = "";
          for (const Nt of tt.slice(1, -1)) "{[(".includes(Nt) ? kt++ : "}])".includes(Nt) && kt--, ";" === Nt && 0 === kt ? (Bt(St), St = "") : St += Nt;
          return Bt(St), rt
        }

        function zr(tt) {
          return tt.length > Vr ? `\n\t| ${tt.join("\n\t| ")}` : tt.join(" | ")
        }

        function lr(tt, rt) {
          const Bt = function(tt, rt) {
            return tt.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((tt, Bt) => {
              var kt;
              const St = null === (kt = rt.get(Bt)) || void 0 === kt ? void 0 : kt.object;
              return St ? zr(St.values) : tt
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((tt, Bt) => {
              var kt, St;
              const Nt = null === (kt = rt.get(Bt)) || void 0 === kt || null === (St = kt.object) || void 0 === St ? void 0 : St.values.map(Ar);
              return null !== Nt && void 0 !== Nt && Nt.every((tt => null !== tt)) ? zr([...new Set(Nt.flat())]) : tt
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((tt, Bt) => {
              var kt;
              const St = null === (kt = rt.get(Bt)) || void 0 === kt ? void 0 : kt.members;
              return St ? zr(St) : tt
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((tt, Bt) => {
              var kt;
              const St = null === (kt = rt.get(Bt)) || void 0 === kt ? void 0 : kt.object;
              return St ? zr(St.keys) : tt
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((tt, Bt) => {
              var kt, St;
              return null !== (kt = null === (St = rt.get(Bt)) || void 0 === St ? void 0 : St.text) && void 0 !== kt ? kt : tt
            }))
          }(tt.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), rt);
          return [tt.doc, Bt].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function or(tt) {
          const rt = Jr(tt),
            Bt = function(tt) {
              const rt = new Map,
                Bt = tt.find((tt => "_TypeOf" === tt.name));
              let kt = null;
              const St = () => {
                if (kt) {
                  const tt = kt.lines.join("\n");
                  rt.set(kt.name, {
                    text: tt,
                    members: Ar(tt),
                    object: qr(tt)
                  })
                }
              };
              for (const Nt of Bt.lines.slice(1, -1)) {
                const tt = Nt.match(/^\t([\w$]+): (.+)$/);
                tt ? (St(), kt = {
                  name: tt[1],
                  lines: [tt[2]]
                }) : kt && kt.lines.push(Nt.replace(/^\t/, ""))
              }
              return St(), rt
            }(rt),
            kt = new Map;
          for (const St of rt) Cr.has(St.name) || kt.has(St.name) || kt.set(St.name, lr(St, Bt));
          return kt
        }
        let er, Hr, vr;

        function Ir() {
          return Hr ??= function(tt) {
            const rt = Jr(tt).find((tt => "GameApi" === tt.name)),
              Bt = new Map,
              kt = rt.lines;
            for (let Nt = 0; Nt < kt.length; Nt++) {
              var St;
              if (!kt[Nt].trimStart().startsWith("/**")) continue;
              const tt = Nt;
              for (; Nt < kt.length && !kt[Nt].includes("*/");) Nt++;
              const rt = null === (St = kt[Nt + 1]) || void 0 === St ? void 0 : St.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!rt) continue;
              let gt = null;
              const Lt = [];
              let Yt = "description",
                Dt = !1;
              for (const Bt of kt.slice(tt, Nt + 1).join("\n").split("\n").map((tt => tt.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const tt = Bt.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                tt ? (gt = tt[1].trim(), Yt = "deprecation") : Bt.startsWith("@") ? (Yt = "otherTag", Dt = !0) : "" === Bt.trim() ? Dt || (Yt = "description", Lt.push(Bt)) : "deprecation" !== Yt || /^[A-Z]/.test(Bt.trim()) ? "otherTag" !== Yt && (Yt = "description", Lt.push(Bt)) : gt = `${gt} ${Bt.trim()}`.trim()
              }
              Bt.set(rt[1], {
                deprecation: gt,
                description: Lt.join("\n").trim()
              })
            }
            return Bt
          }(ar.default), Hr
        }

        function Gr() {
          if (!vr) {
            vr = new Map;
            for (const tt of Or) {
              const rt = (0, Ft.w)(br(tt)).flatMap((tt => tt.blocks));
              for (const tt of (0, Ft.n)(rt))
                if ("ts" === tt.lang || "typescript" === tt.lang)
                  for (const [rt, Bt] of Ct(tt.code)) vr.set(rt, Bt)
            }
            for (const [tt, rt] of(er ??= or(ar.default), er)) vr.has(tt) || vr.set(tt, rt)
          }
          return vr
        }
        const Rr = {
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
          Er = new Map;

        function tB() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "codeApi",
            rt = Er.get(tt);
          if (!rt) {
            rt = new Map;
            const Bt = (tt, Bt) => {
              rt.has(tt) || rt.set(tt, Bt)
            };
            for (const rt of Or)
              if (rt.section === tt)
                for (const tt of br(rt).sections)
                  if (Wr(rt.layout)) Bt(tt.heading.text, {
                    pageId: rt.id,
                    anchor: tt.heading.anchor
                  });
                  else if ("wgsl" === rt.layout)
              for (const kt of Sr(tt).cards)
                for (const tt of kt.heading.text.split(", ")) Bt(tt, {
                  pageId: rt.id,
                  anchor: kt.heading.anchor
                });
            Er.set(tt, rt)
          }
          return rt
        }

        function rB(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "codeApi";
          const Bt = "shaders" === rt ? /^!?([A-Za-z_]\w*)(?:<[^>]*>)?(?:\(.*\))?(?:\.\w+)*$/ : /^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/,
            kt = tt.trim().match(Bt);
          return kt ? tB(rt).get(kt[1]) : void 0
        }
        var BB = Bt(1567);
        const kB = (0, kt.createContext)("/docs"),
          SB = (0, kt.createContext)("codeApi"),
          NB = (0, kt.createContext)(null),
          gB = (0, kt.createContext)(!1),
          LB = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function YB(tt) {
          const rt = tt.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return rt ? rt[1] : null
        }

        function DB(tt) {
          let {
            colour: rt
          } = tt;
          return (0, Mt.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: rt
            },
            "aria-hidden": "true"
          })
        }

        function dB(tt) {
          const rt = [];
          let Bt = 0;
          for (const kt of tt.matchAll(LB)) rt.push(tt.slice(Bt, kt.index), (0, Mt.jsx)(DB, {
            colour: kt[0]
          }), kt[0]), Bt = kt.index + kt[0].length;
          return rt.push(tt.slice(Bt)), rt
        }

        function xB(tt) {
          let {
            href: rt,
            children: Bt
          } = tt;
          const St = (0, kt.useContext)(kB);
          if (rt.startsWith("#")) {
            const tt = yr(rt);
            if (tt) return (0, Mt.jsx)(gt.d, {
              to: pr(St, tt.page, tt.anchor),
              children: (0, Mt.jsx)(gB.Provider, {
                value: !0,
                children: Bt
              })
            })
          }
          return (0, Mt.jsx)("a", {
            href: rt,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, Mt.jsx)(gB.Provider, {
              value: !0,
              children: Bt
            })
          })
        }

        function nB(tt) {
          let {
            code: rt
          } = tt;
          const Bt = (0, kt.useContext)(kB),
            St = (0, kt.useContext)(SB);
          if ((0, kt.useContext)(gB)) return (0, Mt.jsx)("code", {
            className: "DocsInlineCode",
            children: rt
          });
          if ("codeApi" === St && Gr().has(rt)) return (0, Mt.jsx)(WB, {
            type: rt
          });
          const Nt = rB(rt, St);
          if (Nt) return (0, Mt.jsx)(gt.d, {
            className: "DocsInlineCode DocsSymbolLink",
            to: pr(Bt, Pr(Nt.pageId), Nt.anchor),
            children: rt
          });
          const Lt = YB(rt);
          return (0, Mt.jsxs)("code", {
            className: "DocsInlineCode",
            children: [Lt && (0, Mt.jsx)(DB, {
              colour: Lt
            }), rt]
          })
        }

        function UB(tt) {
          let {
            text: rt
          } = tt;
          const Bt = [];
          let St = 0;
          for (const kt of rt.matchAll(Ft.j)) {
            kt.index > St && Bt.push(...dB(rt.slice(St, kt.index)));
            const [, tt, Nt, gt, Lt, Yt] = kt;
            tt ? Bt.push((0, Mt.jsx)(nB, {
              code: (0, Ft.o)(tt, Nt)
            })) : gt ? Bt.push((0, Mt.jsx)("strong", {
              children: (0, Mt.jsx)(UB, {
                text: gt
              })
            })) : Bt.push((0, Mt.jsx)(xB, {
              href: Yt,
              children: (0, Mt.jsx)(UB, {
                text: Lt
              })
            })), St = kt.index + kt[0].length
          }
          return St < rt.length && Bt.push(...dB(rt.slice(St))), (0, Mt.jsx)(Mt.Fragment, {
            children: Bt.map(((tt, rt) => (0, Mt.jsx)(kt.Fragment, {
              children: tt
            }, rt)))
          })
        }
        const MB = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          iB = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function WB(tt) {
          let {
            type: rt
          } = tt;
          const Bt = Gr(),
            St = [];
          for (const kt of rt.trim().matchAll(MB)) {
            const [tt, rt, Nt, gt, Lt] = kt;
            rt ? St.push((0, Mt.jsx)("span", {
              className: "DocsTypeString",
              children: tt
            })) : Nt && Bt.has(Nt) ? St.push((0, Mt.jsx)(XB, {
              name: Nt,
              definition: Bt.get(Nt)
            })) : Nt ? St.push((0, Mt.jsx)("span", {
              className: iB.has(Nt) ? "DocsTypeKeyword" : "DocsTypeName",
              children: tt
            })) : gt ? St.push((0, Mt.jsx)("span", {
              className: "DocsTypeNumber",
              children: tt
            })) : Lt ? St.push(" ") : St.push((0, Mt.jsx)("span", {
              className: "DocsTypePunctuation",
              children: tt
            }))
          }
          return (0, Mt.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: St.map(((tt, rt) => (0, Mt.jsx)(kt.Fragment, {
              children: tt
            }, rt)))
          })
        }
        const fB = 480,
          KB = 6;
        let ZB = 0;

        function XB(tt) {
          let {
            name: rt,
            definition: Bt
          } = tt;
          const St = (0, kt.useContext)(kB),
            Nt = Rr[rt],
            Lt = (0, kt.useRef)(null),
            Yt = (0, kt.useRef)(null),
            dt = (0, kt.useRef)(null),
            [xt, nt] = (0, kt.useState)(!1),
            [Ut, it] = (0, kt.useState)(null),
            ft = (0, kt.useRef)(),
            Kt = (0, kt.useContext)(NB),
            [Zt] = (0, kt.useState)((() => "DocsTypePopover-" + ZB++)),
            Xt = () => {
              clearTimeout(ft.current), nt(!0)
            },
            Qt = () => {
              clearTimeout(ft.current), ft.current = setTimeout((() => {
                nt(!1)
              }), 120)
            };
          return (0, kt.useEffect)((() => {
            if (!xt) return;
            const tt = tt => {
              if ("Escape" === tt.key) {
                var rt, Bt;
                if (null !== (rt = Yt.current) && void 0 !== rt && rt.contains(document.activeElement)) null === (Bt = Lt.current) || void 0 === Bt || Bt.focus();
                nt(!1)
              }
            };
            return document.addEventListener("keydown", tt), () => {
              document.removeEventListener("keydown", tt)
            }
          }), [xt]), (0, kt.useEffect)((() => () => {
            clearTimeout(ft.current)
          }), []), (0, kt.useLayoutEffect)((() => {
            if (!xt || !Lt.current || !Yt.current) return void it(null);
            const tt = Lt.current.getBoundingClientRect(),
              rt = Yt.current.offsetHeight,
              Bt = Math.min(fB, window.innerWidth - 32),
              kt = Math.min(Math.max(16, tt.left), window.innerWidth - Bt - 16),
              St = tt.bottom + KB + rt < window.innerHeight;
            it({
              left: kt,
              top: St ? tt.bottom + KB : Math.max(16, tt.top - KB - rt)
            })
          }), [xt]), (0, Mt.jsxs)(Mt.Fragment, {
            children: [(0, Mt.jsx)("button", {
              type: "button",
              ref: Lt,
              className: "DocsTypeLink",
              "aria-expanded": xt,
              "aria-describedby": xt ? Zt : void 0,
              onMouseEnter: Xt,
              onMouseLeave: Qt,
              onFocus: Xt,
              onBlur: Qt,
              onKeyDown: tt => {
                "Tab" === tt.key && !tt.shiftKey && dt.current && (tt.preventDefault(), dt.current.focus())
              },
              onClick: Xt,
              children: rt
            }), xt && (0, Dt.createPortal)((0, Mt.jsxs)("span", {
              ref: Yt,
              id: Zt,
              className: "DocsTypePopover",
              role: "tooltip",
              style: Ut ? {
                left: Ut.left,
                top: Ut.top,
                maxWidth: fB
              } : {
                visibility: "hidden"
              },
              onMouseEnter: Xt,
              onMouseLeave: Qt,
              onFocus: Xt,
              onBlur: Qt,
              children: [(0, Mt.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, Mt.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: rt
                }), Nt && (0, Mt.jsxs)(gt.d, {
                  ref: dt,
                  className: "DocsTypePopoverLink",
                  to: pr(St, Pr(Nt)),
                  onClick: () => {
                    nt(!1)
                  },
                  onKeyDown: tt => {
                    if ("Tab" === tt.key) {
                      var rt;
                      if (tt.preventDefault(), tt.shiftKey || !Lt.current || ! function(tt, rt) {
                          const Bt = [...document.querySelectorAll(BB.d)],
                            kt = Bt.slice(Bt.indexOf(tt) + 1).find((tt => tt.getClientRects().length > 0 && !(null !== rt && void 0 !== rt && rt.contains(tt))));
                          return null === kt || void 0 === kt || kt.focus(), void 0 !== kt
                        }(Lt.current, Yt.current)) null === (rt = Lt.current) || void 0 === rt || rt.focus();
                      tt.shiftKey || nt(!1)
                    }
                  },
                  children: [Pr(Nt).title, (0, Mt.jsx)(Wt, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, Mt.jsx)(yt, {
                lang: "ts",
                code: Bt,
                compact: !0
              })]
            }), null !== Kt && void 0 !== Kt ? Kt : document.body)]
          })
        }

        function QB(tt) {
          let {
            label: rt,
            isTitle: Bt = !1
          } = tt;
          return (0, Mt.jsx)("span", {
            className: Nt()("DocsBadge", {
              Title: Bt
            }),
            children: rt
          })
        }
        var wB = Bt(931),
          hB = Bt(8059),
          OB = Bt(8066),
          jB = Bt(8070);
        const PB = {
          progressBar: {
            qN: 30,
            zN: .075,
            lN: 5,
            oN: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            eN: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            vN: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            GN: !0,
            scale: 3,
            rotation: 15,
            RN: !1
          },
          gravityBar: {
            qN: 30,
            tg: .25,
            rg: 3,
            Bg: .8,
            gravity: 1,
            kg: 1.5,
            Sg: 8,
            Ng: 4,
            oN: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            Lg: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            Dg: 5,
            dg: 1200,
            xg: .15,
            ng: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var cB = Bt(471),
          bB = Bt(2544);

        function mB(tt) {
          return tt.startsWith("fa-")
        }
        const yB = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          FB = {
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

        function pB(tt) {
          return "string" === typeof tt ? "text" : "entityName" in tt || "translationKey" in tt ? "other" : (0, cB.Xb)(tt) ? "progressBar" : (0, cB.Ub)(tt) ? "keyBinding" : "icon" in tt ? "icon" : "str" in tt && "string" === typeof tt.str ? "text" : "other"
        }
        const aB = [{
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
          sB = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...aB],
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
                options: bB.f
              },
              isRequired: !0
            }, ...aB],
            other: []
          };

        function CB(tt) {
          return "string" === typeof tt ? {
            str: tt
          } : tt
        }

        function VB(tt, rt) {
          let Bt = CB(tt);
          for (const kt of rt) Bt = Bt && "object" === typeof Bt ? Bt[kt] : void 0;
          return Bt
        }

        function TB(tt, rt, Bt) {
          const kt = (tt, St) => {
            var Nt;
            const gt = rt[St],
              Lt = {
                ...tt
              };
            if (St === rt.length - 1) return void 0 === Bt ? delete Lt[gt] : Lt[gt] = Bt, Lt;
            const Yt = kt(null !== (Nt = tt[gt]) && void 0 !== Nt ? Nt : {}, St + 1);
            return 0 === Object.keys(Yt).length ? delete Lt[gt] : Lt[gt] = Yt, Lt
          };
          return function(tt) {
            const rt = Object.keys(tt);
            return "string" === typeof tt.str && 1 === rt.length ? tt.str : tt
          }(kt(CB(tt), 0))
        }

        function uB(tt, rt) {
          const Bt = pB(tt),
            kt = sB[Bt].find((tt => tt.path.join(".") === rt.join("."))),
            St = null !== kt && void 0 !== kt && kt.isRequired && "other" !== Bt ? VB(FB[Bt], rt) : void 0;
          return TB(tt, rt, St)
        }

        function JB(tt) {
          switch (pB(tt)) {
            case "text":
              return String(VB(tt, ["str"]));
            case "icon":
              return String(VB(tt, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(VB(tt,["progress"])))}%`;
            case "keyBinding":
              return String(VB(tt, ["action"]));
            case "other":
              return JSON.stringify(tt)
          }
        }
        const AB = /^[A-Za-z_$][\w$]*$/;

        function qB(tt) {
          if (Array.isArray(tt)) return `[${tt.map(qB).join(", ")}]`;
          if (tt && "object" === typeof tt) {
            const rt = Object.entries(tt).map((tt => {
              let [rt, Bt] = tt;
              return `${AB.test(rt)?rt:JSON.stringify(rt)}: ${qB(Bt)}`
            }));
            return 0 === rt.length ? "{}" : `{ ${rt.join(", ")} }`
          }
          return JSON.stringify(tt)
        }

        function zB(tt) {
          const rt = tt.map(qB),
            Bt = `[${rt.join(", ")}]`;
          return Bt.length <= 60 ? Bt : `[\n${rt.map((tt=>`    ${tt},`)).join("\n")}\n]`
        }
        const lB = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function oB(tt) {
          let rt = "";
          for (let St = 0; St < tt.length; St++) {
            const Nt = tt[St];
            if ("\\" === Nt) {
              var Bt;
              const kt = null !== (Bt = tt[St + 1]) && void 0 !== Bt ? Bt : "";
              rt += "'" === kt ? "'" : Nt + kt, St++
            } else if ('"' === Nt) rt += '\\"';
            else {
              var kt;
              rt += null !== (kt = lB[Nt]) && void 0 !== kt ? kt : Nt
            }
          }
          return `"${rt}"`
        }

        function eB(tt) {
          if ("string" === typeof tt) return !0;
          if (!tt || "object" !== typeof tt || Array.isArray(tt)) return !1;
          const rt = tt;
          return "ProgressBar" === rt.type ? "number" === typeof rt.progress : "StyledKeyBinding" === rt.type ? bB.f.includes(rt.action) : "string" === typeof rt.icon || "string" === typeof rt.str || "string" === typeof rt.entityName || "string" === typeof rt.translationKey
        }

        function HB(tt) {
          let rt;
          try {
            rt = function(tt) {
              let rt = "",
                Bt = "",
                kt = 0;
              const St = () => {
                rt += Bt.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), Bt = ""
              };
              for (; kt < tt.length;) {
                const Nt = tt.slice(kt).search(/["'`]|\/\//);
                if (-1 === Nt) {
                  Bt += tt.slice(kt);
                  break
                }
                Bt += tt.slice(kt, kt + Nt);
                const gt = kt + Nt,
                  Lt = tt[gt];
                if ("/" === Lt) {
                  const rt = tt.indexOf("\n", gt);
                  kt = -1 === rt ? tt.length : rt;
                  continue
                }
                if (St(), "`" === Lt) throw new Error("Use quotes rather than template strings.");
                let Yt = gt + 1;
                for (; Yt < tt.length && tt[Yt] !== Lt;) Yt += "\\" === tt[Yt] ? 2 : 1;
                if (Yt >= tt.length) throw new Error("A string is missing its closing quote.");
                const Dt = tt.slice(gt + 1, Yt);
                rt += oB(Dt), kt = Yt + 1
              }
              return St(), JSON.parse(rt)
            }(tt.trim())
          } catch (kt) {
            return {
              parts: null,
              error: kt instanceof SyntaxError ? "This isn't a valid array yet." : kt.message
            }
          }
          if (!Array.isArray(rt)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const Bt = rt.findIndex((tt => !eB(tt)));
          return -1 !== Bt ? {
            parts: null,
            error: `Part ${Bt+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: rt,
            error: null
          }
        }
        const vB = 1 / wB.h.clientTicksPerSecond,
          IB = 700,
          GB = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          RB = {
            progressBar: PB.progressBar.eN,
            timedClick: PB.timedClick.icon,
            gravityBar: PB.gravityBar.icon,
            precisionBar: PB.precisionBar.icon,
            rhythmClick: PB.rhythmClick.icon
          };

        function EB(tt) {
          let {
            type: rt
          } = tt;
          const [Bt, St] = (0, kt.useState)("ready"), [gt, Lt] = (0, kt.useState)(1), [Yt, Dt] = (0, kt.useState)(!0), dt = (0, kt.useRef)(null), xt = (0, kt.useRef)(null), nt = (0, kt.useRef)(null), Ut = (0, kt.useRef)(new Set), it = (0, kt.useRef)(!1), ft = RB[rt], Kt = (0, kt.useMemo)((() => ({
            getState: () => {
              var tt, rt;
              return null !== (tt = null === (rt = nt.current) || void 0 === rt ? void 0 : rt.getState()) && void 0 !== tt ? tt : GB
            },
            onFrame: tt => (Ut.current.add(tt), () => {
              Ut.current.delete(tt)
            })
          })), []);
          (0, kt.useEffect)((() => {
            const tt = dt.current,
              rt = xt.current;
            if (!tt || !rt) return;
            const Bt = new ResizeObserver((() => {
              Lt(tt.clientWidth / Math.max(1, rt.offsetWidth))
            }));
            return Bt.observe(tt), () => {
              Bt.disconnect()
            }
          }), []), (0, kt.useEffect)((() => {
            var tt;
            if ("playing" !== Bt) return;
            let kt = !1;
            const Nt = new jB.i[rt](PB[rt], (tt => {
              kt = !0, Dt(!1), St(tt ? "succeeded" : "failed")
            }), (() => {}));
            nt.current = Nt;
            let gt = 0,
              Lt = performance.now(),
              Yt = requestAnimationFrame((function tt(rt) {
                for (gt += Math.min(.25, (rt - Lt) / 1e3), Lt = rt; gt >= vB && !kt;) gt -= vB, Nt.handleTick(vB);
                for (const Bt of Ut.current) Bt();
                kt || (Yt = requestAnimationFrame(tt))
              }));
            return null === (tt = dt.current) || void 0 === tt || tt.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(Yt), Nt.tearDown(), nt.current = null, it.current = !1
            }
          }), [Bt, rt]), (0, kt.useEffect)((() => {
            if (Yt) return;
            const tt = setTimeout((() => {
              Dt(!0)
            }), IB);
            return () => {
              clearTimeout(tt)
            }
          }), [Yt]);
          const Zt = tt => {
            var rt;
            "playing" === Bt && it.current !== tt && (it.current = tt, null === (rt = nt.current) || void 0 === rt || rt.handleMouseInput(tt))
          };
          return (0, Mt.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, Mt.jsxs)("div", {
              ref: dt,
              className: Nt()("DocsQteStage", {
                Playing: "playing" === Bt
              }),
              tabIndex: "playing" === Bt ? 0 : -1,
              role: "playing" === Bt ? "button" : void 0,
              "aria-label": "playing" === Bt ? `${rt} quick time event: click or press Space` : void 0,
              onPointerDown: tt => {
                0 === tt.button && Zt(!0)
              },
              onPointerUp: () => {
                Zt(!1)
              },
              onPointerLeave: () => {
                Zt(!1)
              },
              onPointerCancel: () => {
                Zt(!1)
              },
              onKeyDown: tt => {
                "playing" !== Bt || " " !== tt.key && "Enter" !== tt.key || (tt.preventDefault(), Zt(!0))
              },
              onKeyUp: tt => {
                "playing" !== Bt || " " !== tt.key && "Enter" !== tt.key || Zt(!1)
              },
              children: [(0, Mt.jsx)("div", {
                ref: xt,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${gt})`
                },
                children: "playing" === Bt && (0, Mt.jsx)(OB.c.Provider, {
                  value: Kt,
                  children: (0, Mt.jsx)(hB.d, {
                    qte: {
                      type: rt,
                      parameters: PB[rt]
                    }
                  })
                })
              }), "playing" !== Bt && (0, Mt.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== Bt && (0, Mt.jsxs)("div", {
                  className: Nt()("DocsQteResult", "succeeded" === Bt ? "Succeeded" : "Failed"),
                  children: [(0, Mt.jsx)(Wt, {
                    name: "succeeded" === Bt ? "check" : "cross",
                    isTinted: !0
                  }), (0, Mt.jsx)("span", {
                    children: "succeeded" === Bt ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, Mt.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !Yt,
                  onClick: () => {
                    St("playing")
                  },
                  children: [(0, Mt.jsx)(Wt, {
                    name: "ready" === Bt ? "play" : "replay"
                  }), (0, Mt.jsx)("span", {
                    children: "ready" === Bt ? `Try ${rt}` : "Play again"
                  })]
                })]
              })]
            }), ft && !mB(ft) && (0, Mt.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, Mt.jsx)("code", {
                children: ft
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function tk(tt) {
          let {
            level: rt,
            text: Bt,
            anchor: kt,
            className: St
          } = tt;
          const gt = `h${Math.min(rt,6)}`;
          return (0, Mt.jsxs)(gt, {
                id: kt,
                className: Nt()("DocsHeading", St),
                children: [(0, Mt.jsx)(UB, {
                      text: Bt
                    }), (0, Mt.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${kt}`,
                        "aria-label": `Link to ${Bt.replace(/`/g,"")}`,children:"#"})]})}function rk(tt){let{items:rt,ordered:Bt}=tt;const kt=Bt?"ol":"ul";return(0,Mt.jsx)(kt,{className:"DocsList",children:rt.map(((tt,rt)=>(0,Mt.jsxs)("li",{children:[(0,Mt.jsx)(UB,{text:tt.text}),tt.children.length>0&&(0,Mt.jsx)(rk,{items:tt.children,ordered:Bt})]},rt)))})}function Bk(tt){const rt=tt[0],Bt="paragraph"===(null===rt||void 0===rt?void 0:rt.kind)?rt.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(Bt)?"warning":/^\*\*(tip|prefer)/.test(Bt)?"tip":"note"}function kk(tt){let{block:rt}=tt;switch(rt.kind){case"heading":return(0,Mt.jsx)(tk,{level:rt.level,text:rt.text,anchor:rt.anchor});case"paragraph":return(0,Mt.jsx)("p",{children:(0,Mt.jsx)(UB,{text:rt.text})});case"code":{const tt="ts"===rt.lang?function(tt){const rt=tt.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return rt&&Object.hasOwn(PB,rt[1])?rt[1]:null}(rt.code):null;return(0,Mt.jsxs)(Mt.Fragment,{children:[(0,Mt.jsx)(yt,{code:rt.code,lang:rt.lang}),tt&&(0,Mt.jsx)(EB,{type:tt})]})}case"table":return(0,Mt.jsx)("div",{className:"DocsTableScroll",children:(0,Mt.jsxs)("table",{className:"DocsTable",children:[(0,Mt.jsx)("thead",{children:(0,Mt.jsx)("tr",{children:rt.header.map(((tt,rt)=>(0,Mt.jsx)("th",{children:(0,Mt.jsx)(UB,{text:tt})},rt)))})}),(0,Mt.jsx)("tbody",{children:rt.rows.map(((tt,rt)=>(0,Mt.jsx)("tr",{children:tt.map(((tt,rt)=>(0,Mt.jsx)("td",{children:(0,Mt.jsx)(UB,{text:tt})},rt)))},rt)))})]})});case"list":return(0,Mt.jsx)(rk,{items:rt.items,ordered:rt.ordered});case"quote":return(0,Mt.jsx)("aside",{className:Nt()("DocsCallout",Bk(rt.blocks)),children:(0,Mt.jsx)(Sk,{blocks:rt.blocks})});case"image":return(0,Mt.jsx)("img",{className:"DocsImage",src:rt.src,alt:rt.alt,loading:"lazy"});case"rule":return(0,Mt.jsx)("hr",{className:"DocsRule"})}}function Sk(tt){let{blocks:rt}=tt;return(0,Mt.jsx)(Mt.Fragment,{children:rt.map(((tt,rt)=>(0,Mt.jsx)(kk,{block:tt},rt)))})}var Nk=Bt(8024),gk=Bt(8027);function Lk(tt){return"blocks"===tt||"items"===tt}const Yk=new Map;function Dk(tt){let rt=Yk.get(tt);return rt||(rt=function(tt){const rt={entries:[],legend:[],notes:[],examples:[]};let Bt=!1;for(const Nt of tt.split(/\r?\n/).slice(1)){if(Nt.startsWith("#")){const tt=Nt.replace(/^# ?/,""),kt=tt.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);kt?rt.legend.push({code:kt[1],meaning:kt[2],usage:kt[3].trim()}):/^Examples:/.test(tt.trim())?Bt=!0:Bt&&tt.trim()?rt.examples.push(tt.trim()):tt.trim()&&!/^\s/.test(tt)&&rt.notes.push(tt.trim());continue}const tt=Nt.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var kt,St;tt&&rt.entries.push({name:tt[1],variants:null!==(kt=null===(St=tt[2])||void 0===St?void 0:St.split(","))&&void 0!==kt?kt:[]})}return rt}("blocks"===tt?Nk:gk),Yk.set(tt,rt)),rt}function dk(tt){let{className:rt,value:Bt,placeholder:kt,label:St,onChange:Nt,count:gt,children:Lt}=tt;return(0,Mt.jsxs)("div",{className:rt,children:[(0,Mt.jsx)(Wt,{name:"magnifying-glass"}),(0,Mt.jsx)("input",{type:"search",value:Bt,placeholder:kt,"aria-label":St,onChange:tt=>{Nt(tt.target.value)}}),Lt,gt&&(0,Mt.jsxs)("span",{className:"DocsFilterCount",children:[gt.visible," of ",gt.total]})]})}var xk=Bt(1815);function nk(tt){const rt=tt.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return rt?rt[2]:null}function Uk(tt){return"paragraph"===tt.kind&&""===tt.text.trim()}function Mk(tt){const rt={name:tt.heading.text,description:[],params:[],returns:null};let Bt="description";for(const St of tt.blocks)if(!Uk(St))if("heading"===St.kind&&/^Parameters:?$/.test(St.text))Bt="params";else if("heading"===St.kind&&/^Returns:?$/.test(St.text))Bt="returns",rt.returns={type:"",description:[]};else if("params"!==Bt||"table"!==St.kind){if("returns"===Bt&&"paragraph"===St.kind&&""===rt.returns.type){const tt=nk(St.text);if(null!==tt){rt.returns.type=tt.replaceAll("\\|","|");continue}}"returns"===Bt?rt.returns.description.push(St):rt.description.push(St)}else for(const[tt,Bt,Nt]of St.rows){var kt;rt.params.push({name:tt,type:null!==(kt=nk(Bt))&&void 0!==kt?kt:Bt,description:null!==Nt&&void 0!==Nt?Nt:""})}return rt}const ik=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function Wk(tt){return tt.filter((tt=>!Uk(tt)))}const fk=/^[\w][\w .'&!:()-]*$/,Kk=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function Zk(tt){var rt;if("code"===tt.kind&&"text"===tt.lang){const rt=tt.code.split("\n").map((tt=>tt.trim())).filter(Boolean);return rt.length>0&&rt.every((tt=>fk.test(tt)))?rt.map((tt=>({name:tt}))):null}return"paragraph"===tt.kind&&Kk.test(tt.text.trim())?[...tt.text.matchAll(/`([ ^ `]+)` / g)].flatMap((tt => tt[1].split(/,\s*/).map((tt => ({
                              name: tt.trim()
                            }))))): "table" === tt.kind && null !== (rt = tt.header[0]) && void 0 !== rt && rt.startsWith("Song") ? tt.rows.map((tt => {
                              let [rt, Bt] = tt;
                              return {
                                name: rt.replace(/`/g, ""),
                                caption: Bt
                              }
                            })) : null
                          }

                          function Xk(tt) {
                            const rt = [];
                            for (const Bt of tt) {
                              const tt = Zk(Bt),
                                kt = rt.at(-1),
                                St = "table" === Bt.kind;
                              tt ? "names" === (null === kt || void 0 === kt ? void 0 : kt.kind) && kt.isSongs === St ? kt.names.push(...tt) : rt.push({
                                kind: "names",
                                names: tt,
                                isSongs: St
                              }) : rt.push({
                                kind: "block",
                                block: Bt
                              })
                            }
                            return rt
                          }
                          const Qk = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function wk(tt, rt) {
                            return `${Qk[tt]}-${(0,Ft.t)(rt)}`
                          }
                          const hk = new WeakMap;

                          function Ok(tt, rt, Bt) {
                            let kt = hk.get(rt);
                            if (!kt) {
                              kt = new Map;
                              const Bt = new Set;
                              for (const St of (0, Ft.w)(rt)) {
                                const rt = Xk(Wk(St.blocks)).map((rt => {
                                  if ("block" === rt.kind) return rt;
                                  return {
                                    kind: "names",
                                    names: rt.names.map((rt => {
                                      var kt, Nt;
                                      const gt = wk(tt, rt.name);
                                      let Lt = gt;
                                      for (let tt = 2; Bt.has(Lt); tt++) Lt = `${gt}-${tt}`;
                                      return Bt.add(Lt), {
                                        ...rt,
                                        anchor: Lt,
                                        heading: null !== (kt = null === (Nt = St.heading) || void 0 === Nt ? void 0 : Nt.text) && void 0 !== kt ? kt : ""
                                      }
                                    })),
                                    isSongs: rt.isSongs
                                  }
                                }));
                                kt.set(St.blocks, rt)
                              }
                              hk.set(rt, kt)
                            }
                            const St = kt.get(Bt);
                            if (!St) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return St
                          }
                          const jk = "/textures/docs/skinPreviews",
                            Pk = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var ck = Bt(3838),
                            bk = Bt(3846);

                          function mk(tt) {
                            return Object.hasOwn(ck.d, tt) ? ck.d[tt] : null
                          }
                          const yk = {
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
                            blendMode: bk.b.Standard
                          };

                          function Fk(tt, rt, Bt) {
                            return rt + (Bt - rt) * tt()
                          }

                          function pk(tt, rt, Bt) {
                            return tt + (rt - tt) * Bt
                          }

                          function ak(tt) {
                            return tt.length > 0 && "timeFraction" in tt[0]
                          }

                          function sk(tt, rt) {
                            if (0 === tt.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!ak(tt.colorGradients)) {
                              const Bt = tt.colorGradients,
                                {
                                  color: kt
                                } = Bt[Math.floor(rt() * Bt.length) % Bt.length];
                              return [{
                                at: 0,
                                colour: [kt[0] / 255, kt[1] / 255, kt[2] / 255, 1]
                              }]
                            }
                            return [...tt.colorGradients].sort(((tt, rt) => tt.timeFraction - rt.timeFraction)).map((tt => {
                              var Bt, kt, St;
                              const Nt = tt.minColor,
                                gt = null !== (Bt = tt.maxColor) && void 0 !== Bt ? Bt : Nt,
                                Lt = rt(),
                                Yt = [pk(Nt[0], gt[0], Lt) / 255, pk(Nt[1], gt[1], Lt) / 255, pk(Nt[2], gt[2], Lt) / 255, pk(null !== (kt = Nt[3]) && void 0 !== kt ? kt : 1, null !== (St = gt[3]) && void 0 !== St ? St : 1, Lt)];
                              return {
                                at: tt.timeFraction,
                                colour: Yt
                              }
                            }))
                          }

                          function Ck(tt, rt, Bt, kt) {
                            const St = Fk(kt, tt.minEmitPower, tt.maxEmitPower),
                              Nt = rt => Fk(kt, Math.min(tt.dir1[rt], tt.dir2[rt]), Math.max(tt.dir1[rt], tt.dir2[rt])) * St,
                              gt = [...tt.velocityGradients].sort(((tt, rt) => tt.timeFraction - rt.timeFraction)).map((tt => ({
                                at: tt.timeFraction,
                                factor: Fk(kt, tt.factor, tt.factor2)
                              })));
                            return {
                              pos: [Fk(kt, rt[0], Bt[0]), Fk(kt, rt[1], Bt[1]), Fk(kt, rt[2], Bt[2])],
                              dir: [Nt(0), Nt(1), Nt(2)],
                              age: 0,
                              life: Fk(kt, tt.minLifeTime, tt.maxLifeTime),
                              size: Fk(kt, tt.minSize, tt.maxSize),
                              colours: sk(tt, kt),
                              velocityFactors: gt
                            }
                          }

                          function Vk(tt, rt, Bt, kt) {
                            if (rt < tt[0].at) return Bt(Math.min(1, tt.length - 1));
                            for (let St = 0; St < tt.length - 1; St++)
                              if (rt <= tt[St + 1].at) {
                                const Nt = tt[St + 1].at - tt[St].at;
                                return kt(Bt(St), Bt(St + 1), Nt > 0 ? (rt - tt[St].at) / Nt : 1)
                              } return Bt(tt.length - 1)
                          }

                          function Tk(tt) {
                            return Vk(tt.colours, tt.age / tt.life, (rt => tt.colours[rt].colour), ((tt, rt, Bt) => [pk(tt[0], rt[0], Bt), pk(tt[1], rt[1], Bt), pk(tt[2], rt[2], Bt), pk(tt[3], rt[3], Bt)]))
                          }

                          function uk(tt, rt, Bt) {
                            if (tt.age += Bt, tt.age >= tt.life) return !1;
                            const kt = function(tt) {
                              return 0 === tt.velocityFactors.length ? 1 : Vk(tt.velocityFactors, tt.age / tt.life, (rt => tt.velocityFactors[rt].factor), pk)
                            }(tt) * Bt;
                            for (let Nt = 0; Nt < 3; Nt++) {
                              var St;
                              tt.pos[Nt] += tt.dir[Nt] * kt, tt.dir[Nt] += (null !== (St = rt[Nt]) && void 0 !== St ? St : 0) * Bt
                            }
                            return !0
                          }

                          function Jk(tt) {
                            return String(Math.round(1e6 * tt) / 1e6)
                          }

                          function Ak(tt) {
                            return `[${tt.map(Jk).join(", ")}]`
                          }

                          function qk(tt, rt) {
                            const Bt = `${rt}    `;
                            return `[\n${(ak(tt)?tt.map((tt=>{const rt=[`${Bt}    timeFraction: ${Jk(tt.timeFraction)},`,`${Bt}    minColor: ${Ak(tt.minColor)},`];return tt.maxColor&&rt.push(`${Bt}    maxColor: ${Ak(tt.maxColor)},`),`${Bt}{\n${rt.join("\n")}\n${Bt}},`})):tt.map((tt=>`
                            $ {
                              Bt
                            } {
                              color: $ {
                                Ak(tt.color)
                              }
                            }, `))).join("\n")}\n${rt}]`
                          }
                          const zk = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            lk = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const ek = .6;

                          function Hk(tt, rt) {
                            return `${rt?"song":"sound"}:${tt}`
                          }
                          let vk = {
                              track: null,
                              volume: ek
                            },
                            Ik = null,
                            Gk = 0,
                            Rk = 0;
                          const Ek = new Set;

                          function tS(tt) {
                            vk = {
                              ...vk,
                              ...tt
                            }, Ek.forEach((tt => {
                              tt()
                            }))
                          }

                          function rS(tt) {
                            vk.track && tS({
                              track: {
                                ...vk.track,
                                ...tt
                              }
                            })
                          }

                          function BS(tt) {
                            const [rt, Bt] = (0, kt.useState)((() => tt(vk))), St = (0, kt.useRef)(tt);
                            return St.current = tt, (0, kt.useEffect)((() => {
                              const tt = () => {
                                Bt((() => St.current(vk)))
                              };
                              return Ek.add(tt), tt(), () => {
                                Ek.delete(tt)
                              }
                            }), []), rt
                          }

                          function kS() {
                            Gk++;
                            const tt = Ik;
                            Ik = null, null === tt || void 0 === tt || tt.stop()
                          }

                          function SS(tt, rt) {
                            let kt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            kS();
                            const St = Gk,
                              {
                                track: Nt
                              } = vk,
                              gt = Nt && Nt.name === tt && Nt.isSong === rt ? Nt.duration : 0;
                            Rk = kt, tS({
                              track: {
                                name: tt,
                                isSong: rt,
                                status: "loading",
                                duration: gt
                              }
                            }), Promise.all([Bt.e(262), Bt.e(334)]).then((() => Bt(43051))).then((Bt => {
                              let {
                                playDocsSound: Nt
                              } = Bt;
                              St === Gk && (Ik = Nt(tt, rt, vk.volume, kt, {
                                onPlay: tt => {
                                  St === Gk && rS({
                                    status: "playing",
                                    duration: tt
                                  })
                                },
                                onEnd: tt => {
                                  var rt, Bt;
                                  St === Gk && (Ik = null, tt ? tS({
                                    track: null
                                  }) : (Rk = null !== (rt = null === (Bt = vk.track) || void 0 === Bt ? void 0 : Bt.duration) && void 0 !== rt ? rt : 0, rS({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((rt => {
                              console.error(`Could not play docs sound ${tt}`, rt), St === Gk && tS({
                                track: null
                              })
                            }))
                          }

                          function NS() {
                            const {
                              track: tt
                            } = vk;
                            if (!tt) return;
                            if ("playing" === tt.status && Ik) return Rk = Ik.wZ(), Ik.pause(), void rS({
                              status: "paused"
                            });
                            if ("loading" === tt.status) return kS(), void rS({
                              status: "paused"
                            });
                            if (Ik) return void Ik.resume();
                            const rt = tt.duration > 0 && Rk >= tt.duration - .05;
                            SS(tt.name, tt.isSong, rt ? 0 : Rk)
                          }

                          function gS() {
                            var tt;
                            return Ik && "playing" === (null === (tt = vk.track) || void 0 === tt ? void 0 : tt.status) ? Ik.wZ() : Rk
                          }

                          function LS(tt) {
                            var rt;
                            null === (rt = Ik) || void 0 === rt || rt.setVolume(tt), tS({
                              volume: tt
                            })
                          }

                          function YS() {
                            kS(), Rk = 0, tS({
                              track: null
                            })
                          }
                          var DS = Bt(8113);
                          const dS = (0, kt.createContext)(null),
                            xS = 24,
                            nS = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function US(tt, rt) {
                            const Bt = "skins" === tt ? function(tt, rt) {
                              const Bt = Pk.find((rt => tt.startsWith(rt.heading)));
                              return Bt ? function(tt, rt) {
                                return `${tt}-${rt}`
                              }(Bt.prefix, rt) : null
                            }(rt.heading, rt.name) : null;
                            return null === Bt ? null : `${jk}/${Bt}.webp`
                          }

                          function MS(tt) {
                            let {
                              kind: rt,
                              entry: Bt,
                              assets: St,
                              renderedUrl: gt
                            } = tt;
                            const {
                              name: Lt
                            } = Bt, [Yt, Dt] = (0, kt.useState)(!1);
                            if ("icons" === rt && mB(Lt)) return (0, Mt.jsx)(xk.b, {
                              className: "DocsTileIcon",
                              name: Lt
                            });
                            let dt = null;
                            var xt;
                            if ("icons" === rt) dt = null !== (xt = null === St || void 0 === St ? void 0 : St.getIngameIconUrl(Lt)) && void 0 !== xt ? xt : null;
                            else if ("particles" === rt) {
                              var nt, Ut, it;
                              dt = null !== (nt = null === St || void 0 === St ? void 0 : St.getParticleTextureUrl(null !== (Ut = null === (it = mk(Lt)) || void 0 === it ? void 0 : it.texture) && void 0 !== Ut ? Ut : Lt)) && void 0 !== nt ? nt : null
                            } else "skins" === rt && (dt = null !== gt && void 0 !== gt ? gt : nS.test(Lt) ? `/textures/charSkins/previews/${Lt}_preview.png` : null);
                            return !dt || Yt ? (0, Mt.jsx)(Wt, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === rt ? "person" : "image"
                            }) : (0, Mt.jsx)("img", {
                              className: Nt()("DocsTileImage", {
                                Pixelated: "skins" !== rt
                              }),
                              src: dt,
                              srcSet: dt === gt ? `${dt} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${dt}`), Dt(!0)
                              }
                            })
                          }

                          function iS(tt) {
                            let {
                              entry: rt,
                              isSong: Bt
                            } = tt;
                            const kt = BS((tt => {
                                let {
                                  track: kt
                                } = tt;
                                return (null === kt || void 0 === kt ? void 0 : kt.name) === rt.name && kt.isSong === Bt ? kt.status : null
                              })),
                              St = null !== kt && "paused" !== kt;
                            return (0, Mt.jsxs)("button", {
                              type: "button",
                              id: rt.anchor,
                              className: Nt()("DocsSoundTile", {
                                Playing: St
                              }),
                              "data-docs-track": Hk(rt.name, Bt),
                              "aria-label": St ? `Pause ${rt.name}` : `Play ${rt.name}`,
                              onClick: () => {
                                null !== kt ? NS() : SS(rt.name, Bt)
                              },
                              children: [(0, Mt.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, Mt.jsx)(Wt, {
                                  name: St ? "pause" : "play"
                                })
                              }), (0, Mt.jsx)("code", {
                                className: "DocsSoundName",
                                children: rt.name
                              }), rt.caption && (0, Mt.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: rt.caption
                              })]
                            })
                          }

                          function WS(tt) {
                            let {
                              kind: rt,
                              names: Bt,
                              isSongs: St
                            } = tt;
                            const gt = (0, DS.d)(),
                              [Lt, Yt] = Kt(),
                              Dt = !1 === (null === Lt || void 0 === Lt ? void 0 : Lt.failed) ? Lt.text : null,
                              dt = (0, kt.useContext)(dS),
                              [xt, nt] = (0, kt.useState)(""),
                              Ut = xt.trim().toLowerCase(),
                              it = Ut ? Bt.filter((tt => tt.name.toLowerCase().includes(Ut))) : Bt;
                            return (0, Mt.jsxs)("div", {
                              className: "DocsGallery",
                              children: [Bt.length > xS && (0, Mt.jsx)(dk, {
                                className: "DocsGalleryFilter",
                                value: xt,
                                placeholder: `Filter ${Bt.length} names\u2026`,
                                label: "Filter names",
                                onChange: nt,
                                count: Ut ? {
                                  visible: it.length,
                                  total: Bt.length
                                } : null
                              }), (0, Mt.jsx)("div", {
                                className: Nt()("DocsGalleryGrid", `Kind-${rt}`, {
                                  Songs: St
                                }),
                                children: it.map((tt => {
                                  if ("sounds" === rt) return (0, Mt.jsx)(iS, {
                                    entry: tt,
                                    isSong: St
                                  }, tt.anchor);
                                  if (dt && "particles" === rt && mk(tt.name)) return (0, Mt.jsxs)("button", {
                                    type: "button",
                                    id: tt.anchor,
                                    className: Nt()("DocsTile Previewable", {
                                      Copied: Dt === tt.name
                                    }),
                                    title: `Play "${tt.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      dt(tt.name), Yt(tt.name)
                                    },
                                    children: [(0, Mt.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, Mt.jsx)(MS, {
                                        kind: rt,
                                        entry: tt,
                                        assets: gt,
                                        renderedUrl: null
                                      }), (0, Mt.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, Mt.jsx)(Wt, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, Mt.jsx)("span", {
                                      className: "DocsTileName",
                                      children: Dt === tt.name ? "Copied!" : tt.name
                                    })]
                                  }, tt.anchor);
                                  const Bt = US(rt, tt);
                                  return (0, Mt.jsxs)("button", {
                                    type: "button",
                                    id: tt.anchor,
                                    className: Nt()("DocsTile", {
                                      Copied: Dt === tt.name
                                    }),
                                    title: `Copy "${tt.name}"`,
                                    onClick: () => {
                                      Yt(tt.name)
                                    },
                                    children: [(0, Mt.jsx)("span", {
                                      className: Nt()("DocsTilePreview", {
                                        Rendered: null !== Bt
                                      }),
                                      children: (0, Mt.jsx)(MS, {
                                        kind: rt,
                                        entry: tt,
                                        assets: gt,
                                        renderedUrl: Bt
                                      })
                                    }), (0, Mt.jsx)("span", {
                                      className: "DocsTileName",
                                      children: Dt === tt.name ? "Copied!" : tt.name
                                    })]
                                  }, tt.anchor)
                                }))
                              })]
                            })
                          }

                          function fS(tt) {
                            let {
                              kind: rt,
                              content: Bt,
                              blocks: kt
                            } = tt;
                            return (0, Mt.jsx)(Mt.Fragment, {
                              children: Ok(rt, Bt, kt).map(((tt, Bt) => "block" === tt.kind ? (0, Mt.jsx)(kk, {
                                block: tt.block
                              }, Bt) : (0, Mt.jsx)(WS, {
                                kind: rt,
                                names: tt.names,
                                isSongs: tt.isSongs
                              }, Bt)))
                            })
                          }
                          const KS = [{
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

                          function ZS(tt) {
                            let {
                              cards: rt = KS,
                              label: Bt = "Start here"
                            } = tt;
                            const St = (0, kt.useContext)(kB);
                            return (0, Mt.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": Bt,
                              children: rt.map((tt => {
                                let {
                                  pageId: rt,
                                  countNoun: Bt
                                } = tt;
                                const kt = Pr(rt);
                                return (0, Mt.jsxs)(gt.d, {
                                  to: pr(St, kt),
                                  className: "DocsLandingCard",
                                  children: [(0, Mt.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, Mt.jsx)(Wt, {
                                      name: kt.icon
                                    })
                                  }), (0, Mt.jsxs)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: [kt.title, kt.badge && (0, Mt.jsx)(QB, {
                                      label: kt.badge.label
                                    })]
                                  }), (0, Mt.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: kt.summary
                                  }), Bt && (0, Mt.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [br(kt).sections.length, " ", Bt]
                                  })]
                                }, rt)
                              }))
                            })
                          }

                          function XS(tt, rt, Bt) {
                            const St = (0, Lt.q)(),
                              [Nt, gt] = (0, kt.useState)(""),
                              [Yt, Dt] = (0, kt.useState)(null),
                              dt = (0, kt.useRef)(null);
                            return (0, kt.useEffect)((() => {
                              const kt = (0, Ft.p)(St.hash),
                                Nt = tt.find((tt => rt(tt) === kt));
                              if (void 0 !== Nt) dt.current = Nt, gt(Nt), null === Bt || void 0 === Bt || Bt(), Dt(Nt);
                              else if (null !== dt.current) {
                                const tt = dt.current;
                                dt.current = null, gt((rt => rt === tt ? "" : rt)), Dt(null)
                              }
                            }), [tt, rt, Bt, St.hash, St.key]), (0, kt.useEffect)((() => {
                              var tt;
                              null !== Yt && (null === (tt = document.getElementById(rt(Yt))) || void 0 === tt || tt.scrollIntoView({
                                block: "center"
                              }))
                            }), [rt, Yt]), {
                              filter: Nt,
                              setFilter: gt,
                              targetName: Yt
                            }
                          }
                          const QS = 240;

                          function wS(tt) {
                            let {
                              faces: rt
                            } = tt;
                            return (0, Mt.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, Mt.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${rt.top}")`
                                }
                              }), (0, Mt.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${rt.left}")`
                                }
                              }), (0, Mt.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${rt.right}")`
                                }
                              })]
                            })
                          }

                          function hS(tt) {
                            let {
                              src: rt
                            } = tt;
                            const [Bt, St] = (0, kt.useState)(!1);
                            return Bt ? null : (0, Mt.jsx)("img", {
                              src: rt,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${rt}`), St(!0)
                              }
                            })
                          }

                          function OS(tt) {
                            let {
                              kind: rt
                            } = tt;
                            const Bt = Dk(rt),
                              St = (0, DS.d)(),
                              [gt, Lt] = (0, kt.useState)(null),
                              [Yt, Dt] = (0, kt.useState)(QS),
                              dt = (0, kt.useMemo)((() => Bt.entries.map((tt => tt.name))), [Bt]),
                              xt = (0, kt.useCallback)((tt => wk(rt, tt)), [rt]),
                              nt = (0, kt.useCallback)((() => {
                                Lt(null)
                              }), []),
                              {
                                filter: Ut,
                                setFilter: it,
                                targetName: ft
                              } = XS(dt, xt, nt),
                              Kt = Ut.trim().toLowerCase(),
                              Xt = Bt.entries.filter((tt => (!Kt || tt.name.toLowerCase().includes(Kt)) && (!gt || tt.variants.includes(gt))));
                            return (0, Mt.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [Bt.notes.length > 0 && (0, Mt.jsx)("div", {
                                className: "DocsProse",
                                children: Bt.notes.map((tt => (0, Mt.jsx)("p", {
                                  children: tt
                                }, tt)))
                              }), Bt.legend.length > 0 && (0, Mt.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, Mt.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, Mt.jsx)("thead", {
                                    children: (0, Mt.jsxs)("tr", {
                                      children: [(0, Mt.jsx)("th", {
                                        children: "Code"
                                      }), (0, Mt.jsx)("th", {
                                        children: "Variant"
                                      }), (0, Mt.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, Mt.jsx)("tbody", {
                                    children: Bt.legend.map((tt => (0, Mt.jsxs)("tr", {
                                      children: [(0, Mt.jsx)("td", {
                                        children: (0, Mt.jsx)("button", {
                                          type: "button",
                                          className: Nt()("DocsVariantChip", {
                                            Active: gt === tt.code
                                          }),
                                          "aria-pressed": gt === tt.code,
                                          title: `Show only ${rt} with ${tt.meaning} variants`,
                                          onClick: () => {
                                            Lt(gt === tt.code ? null : tt.code)
                                          },
                                          children: tt.code
                                        })
                                      }), (0, Mt.jsx)("td", {
                                        children: tt.meaning
                                      }), (0, Mt.jsx)("td", {
                                        children: (0, Mt.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: tt.usage
                                        })
                                      })]
                                    }, tt.code)))
                                  })]
                                })
                              }), Bt.examples.length > 0 && (0, Mt.jsx)(yt, {
                                lang: "text",
                                code: Bt.examples.join("\n")
                              }), (0, Mt.jsx)(dk, {
                                className: "DocsFilterBar",
                                value: Ut,
                                placeholder: `Search ${Bt.entries.length} ${rt}\u2026`,
                                label: `Search ${rt}`,
                                onChange: tt => {
                                  it(tt), Dt(QS)
                                },
                                count: Kt || gt ? {
                                  visible: Xt.length,
                                  total: Bt.entries.length
                                } : null,
                                children: gt && (0, Mt.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    Lt(null)
                                  },
                                  children: [gt, " ", (0, Mt.jsx)(Wt, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, Mt.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: Xt.slice(0, Yt).map((tt => {
                                  const Bt = "blocks" === rt ? null === St || void 0 === St ? void 0 : St.getBlockFaces(tt.name) : null,
                                    kt = St && !Bt ? St.getItemTextureUrl(tt.name) : null;
                                  return (0, Mt.jsxs)("div", {
                                    id: wk(rt, tt.name),
                                    className: Nt()("DocsCatalogueTile", {
                                      Linked: tt.name === ft
                                    }),
                                    children: [(0, Mt.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [Bt && (0, Mt.jsx)(wS, {
                                        faces: Bt
                                      }), kt && (0, Mt.jsx)(hS, {
                                        src: kt
                                      })]
                                    }), (0, Mt.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: tt.name
                                    }), tt.variants.length > 0 && (0, Mt.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: tt.variants.map((tt => (0, Mt.jsx)("span", {
                                        children: tt
                                      }, tt)))
                                    }), (0, Mt.jsx)(Zt, {
                                      text: tt.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, tt.name)
                                }))
                              }), Xt.length > Yt && (0, Mt.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  Dt(Xt.length)
                                },
                                children: ["Show all ", Xt.length]
                              }), 0 === Xt.length && (0, Mt.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", rt, " match."]
                              })]
                            })
                          }
                          var jS = Bt(2048),
                            PS = Bt(808);
                          const cS = .95 * jS.b;

                          function bS(tt) {
                            return /^\s*```/.test(tt)
                          }

                          function mS(tt, rt) {
                            const Bt = [
                              []
                            ];
                            let kt = !1;
                            for (const St of tt.split("\n")) !kt && rt(St) && Bt.at(-1).length > 0 && Bt.push([]), bS(St) && (kt = !kt), Bt.at(-1).push(St);
                            return Bt.map((tt => tt.join("\n").trim())).filter(Boolean)
                          }

                          function yS(tt, rt) {
                            const Bt = `${"#".repeat(rt)} `,
                              kt = [];
                            let St = !1;
                            for (const Nt of tt.split("\n")) bS(Nt) ? St = !St : !St && Nt.startsWith(Bt) && kt.push(Nt.slice(Bt.length).trim());
                            return kt
                          }

                          function FS(tt) {
                            const rt = tt.markdown.replace(/^\s*# .*\n/, "").trim();
                            return tt.badge ? `${tt.badge.note}\n\n${rt}` : rt
                          }

                          function pS(tt) {
                            return tt.badge ? `${tt.title} (${tt.badge.label})` : tt.title
                          }
                          class aS {
                            constructor(tt, rt) {
                              this.origin = rt, this.pages = void 0, this.partPaths = new Map;
                              const Bt = tt.map((tt => {
                                const rt = rt => this.resolveLinks(tt, rt).length,
                                  Bt = function(tt, rt) {
                                    const Bt = tt.map((tt => rt(tt.markdown) + 2)),
                                      kt = Bt.reduce(((tt, rt) => tt + rt), 0),
                                      St = kt / Math.ceil(kt / cS),
                                      Nt = [];
                                    let gt = 0;
                                    return tt.forEach(((tt, rt) => {
                                      const kt = Bt[rt];
                                      (0 === Nt.length || gt + kt > cS || gt + kt / 2 > St) && (Nt.push([]), gt = 0), Nt.at(-1).push(tt), gt += kt
                                    })), Nt
                                  }(function(tt, rt) {
                                    return mS(tt, (tt => tt.startsWith("## "))).flatMap((tt => {
                                      var Bt;
                                      const kt = null !== (Bt = yS(tt, 2)[0]) && void 0 !== Bt ? Bt : "";
                                      if (rt(tt) <= cS) return [{
                                        markdown: tt,
                                        section: kt
                                      }];
                                      let St = !1,
                                        Nt = "";
                                      return mS(tt, (tt => {
                                        const rt = St && "" !== tt.trim();
                                        return St = "" === tt.trim(), rt
                                      })).map((tt => {
                                        var rt;
                                        const Bt = yS(tt, 3),
                                          St = tt.startsWith("### ") ? Bt[0] : Nt;
                                        return Nt = null !== (rt = Bt.at(-1)) && void 0 !== rt ? rt : Nt, {
                                          markdown: tt,
                                          section: kt || St
                                        }
                                      }))
                                    }))
                                  }(FS(tt), rt), rt);
                                return {
                                  page: tt,
                                  groups: Bt.length > 1 ? Bt : []
                                }
                              }));
                              for (const {
                                  page: kt,
                                  groups: St
                                }
                                of Bt) St.forEach(((tt, rt) => {
                                const Bt = (0, jS.t)(kt.slug, rt);
                                for (const St of tt.flatMap((tt => [...yS(tt.markdown, 2), ...yS(tt.markdown, 3)]))) {
                                  const tt = `${kt.id}#${(0,Ft.t)(St)}`;
                                  this.partPaths.has(tt) || this.partPaths.set(tt, Bt)
                                }
                              }));
                              this.pages = Bt.map((tt => {
                                let {
                                  page: rt,
                                  groups: Bt
                                } = tt;
                                return {
                                  page: rt,
                                  path: (0, jS.s)(rt.slug),
                                  markdown: `# ${pS(rt)}\n\n${this.resolveLinks(rt,FS(rt))}\n`,
                                  parts: Bt.map(((tt, kt) => this.renderPart(rt, tt, kt, Bt.length)))
                                }
                              }))
                            }
                            url(tt) {
                              return `${this.origin}${tt}`
                            }
                            getPage(tt) {
                              return this.pages.find((rt => rt.page.id === tt))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((tt => (tt.parts.length > 0 ? tt.parts : [{
                                path: tt.path,
                                label: "",
                                markdown: tt.markdown
                              }]).filter((tt => tt.markdown.length > jS.b))))
                            }
                            markdownUrl(tt, rt) {
                              const Bt = rt && this.partPaths.get(`${tt.id}#${rt}`) || (0, jS.s)(tt.slug);
                              return this.url(rt ? `${Bt}#${rt}` : Bt)
                            }
                            resolveLinks(tt, rt) {
                              return rt.replace(/\]\((#[^)]+|\/[^)\s]*)\)/g, ((rt, Bt) => {
                                var kt;
                                if (Bt.startsWith("/")) return `](${this.url(Bt)})`;
                                const St = null !== (kt = yr(Bt)) && void 0 !== kt ? kt : this.samePageTarget(tt, Bt);
                                return St ? `](${this.markdownUrl(St.page,St.anchor)})` : rt
                              }))
                            }
                            samePageTarget(tt, rt) {
                              const Bt = (0, Ft.t)(rt.slice(1));
                              return mr(tt, Bt) ? {
                                page: tt,
                                anchor: Bt
                              } : null
                            }
                            renderPart(tt, rt, Bt, kt) {
                              const St = function(tt) {
                                  const rt = tt.map((tt => tt.section)).filter(Boolean);
                                  if (0 === rt.length) return "";
                                  const Bt = rt[0],
                                    kt = rt.at(-1);
                                  return Bt === kt ? Bt : `${Bt} to ${kt}`
                                }(rt),
                                Nt = rt.map((tt => tt.markdown)).join("\n\n"),
                                gt = St ? `It covers ${St}. ` : "",
                                Lt = `Part ${Bt+1} of ${kt} of [${pS(tt)}](${this.url((0,jS.s)(tt.slug))}). ${gt}[llms.txt](${this.url(jS.g)}) lists every part.`;
                              return {
                                path: (0, jS.t)(tt.slug, Bt),
                                label: St,
                                markdown: `# ${pS(tt)}, part ${Bt+1} of ${kt}\n\n${Lt}\n\n${this.resolveLinks(tt,Nt)}\n`
                              }
                            }
                            llmsTxt(tt) {
                              const rt = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", "The Shaders section is the other kind of code players write for Bloxd: shader packs, WGSL that recolours, relights or moves blocks, items, players and mobs, and recolours the sky.", "", `Each link is a page of the docs as Markdown. A page longer than about ${sS(jS.b)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const Bt of jr) {
                                rt.push("", `## ${Bt.title}`, "");
                                for (const tt of Bt.pageIds) {
                                  const Bt = this.getPage(tt),
                                    {
                                      page: kt,
                                      parts: St
                                    } = Bt,
                                    Nt = `About ${sS(Bt.markdown.length)} tokens${St.length>0?`, in ${St.length} parts:`:"."}`;
                                  rt.push(`- [${pS(kt)}](${this.url(Bt.path)}): ${kt.summary} ${Nt}`), St.forEach(((tt, Bt) => {
                                    rt.push(`  - [Part ${Bt+1}${tt.label?`: ${tt.label}`:""}](${this.url(tt.path)})`)
                                  }))
                                }
                              }
                              return rt.push("", "## Optional", "", `- [Every page in one file](${this.url(jS.d)}): About ${sS(tt.length)} tokens, for a model with a large context window.`, ""), rt.join("\n")
                            }
                            llmsFullTxt() {
                              return jr.flatMap((tt => tt.pageIds.map((tt => this.getPage(tt).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const tt = this.llmsFullTxt(),
                                rt = this.llmsTxt(tt),
                                Bt = new Map([
                                  [jS.m, rt],
                                  [jS.g, rt],
                                  [jS.d, tt]
                                ]);
                              for (const kt of this.pages) {
                                Bt.set(kt.path, kt.markdown);
                                for (const tt of kt.parts) Bt.set(tt.path, tt.markdown)
                              }
                              return Bt
                            }
                          }

                          function sS(tt) {
                            return `${Math.max(1,Math.round(tt/4e3))}K`
                          }
                          let CS = null;

                          function VS() {
                            return CS ??= new aS(Or, PS.e), CS
                          }
                          var TS = Bt(8115);
                          const uS = {
                            codeApi: {
                              name: "Code API",
                              searchPlaceholder: "Search methods, callbacks, settings and guides\u2026",
                              landingPageId: "welcome",
                              groupTitle: "Code API",
                              linkTitle: "Code API Docs",
                              inStudio: !0,
                              promptOwner: "the Bloxd Code API's",
                              promptIndex: TS.l
                            },
                            shaders: {
                              name: "Shader Packs",
                              searchPlaceholder: "Search hooks, functions, types, textures and guides\u2026",
                              landingPageId: Lr,
                              groupTitle: "Shaders",
                              linkTitle: "Shader Packs",
                              inStudio: !1,
                              promptOwner: "Bloxd's shader pack docs'",
                              promptIndex: `${jS.i} lists every page of Bloxd's shader pack docs, under Shaders.`
                            }
                          };

                          function JS(tt, rt) {
                            const Bt = new Set;
                            return jr.flatMap((kt => {
                              if (kt.section === tt) return [{
                                key: kt.title,
                                title: kt.title,
                                links: kt.pageIds.map((tt => ({
                                  pageId: tt
                                })))
                              }];
                              const St = uS[kt.section];
                              return Bt.has(kt.section) || rt && !St.inStudio ? [] : (Bt.add(kt.section), [{
                                key: kt.section,
                                title: St.groupTitle,
                                links: [{
                                  pageId: St.landingPageId,
                                  label: St.linkTitle
                                }]
                              }])
                            }))
                          }
                          const AS = [TS.f, TS.m];

                          function qS(tt) {
                            return VS().getPage(tt.id).parts.length > 0 ? `Read ${jS.i}, then the parts of ${uS[tt.section].promptOwner} ${tt.title} page it lists, so I can ask questions about it.` : `Read ${PS.e}${(0,jS.s)(tt.slug)} so I can ask questions about it. ${uS[tt.section].promptIndex}`
                          }

                          function zS(tt) {
                            let {
                              page: rt
                            } = tt;
                            const [Bt, kt] = Kt();
                            return (0, Mt.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, Mt.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  kt(VS().getPage(rt.id).markdown)
                                },
                                children: [(0, Mt.jsx)(Wt, {
                                  name: !1 === (null === Bt || void 0 === Bt ? void 0 : Bt.failed) ? "check" : "copy"
                                }), (0, Mt.jsx)("span", {
                                  children: Bt ? Bt.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), AS.map((tt => (0, Mt.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, TS.e)(tt, qS(rt)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, Mt.jsx)(Wt, {
                                  name: "external-link"
                                }), (0, Mt.jsxs)("span", {
                                  children: ["Open in ", tt.name]
                                })]
                              }, tt.name)))]
                            })
                          }
                          var lS = Bt(8120);

                          function oS(tt) {
                            let {
                              label: rt,
                              min: Bt,
                              max: kt,
                              step: St,
                              low: Nt,
                              high: gt,
                              onChange: Lt
                            } = tt;
                            return (0, Mt.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Mt.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Mt.jsx)("span", {
                                  children: rt
                                }), (0, Mt.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: Nt === gt ? Nt : `${Nt}\u2013${gt}`
                                })]
                              }), (0, Mt.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, Mt.jsx)("input", {
                                  type: "range",
                                  min: Bt,
                                  max: kt,
                                  step: St,
                                  value: Math.min(kt, Nt),
                                  "aria-label": `Minimum ${rt.toLowerCase()}`,
                                  onChange: tt => {
                                    const rt = Number(tt.target.value);
                                    Lt(rt, Math.max(rt, gt))
                                  }
                                }), (0, Mt.jsx)("input", {
                                  type: "range",
                                  min: Bt,
                                  max: kt,
                                  step: St,
                                  value: Math.min(kt, gt),
                                  "aria-label": `Maximum ${rt.toLowerCase()}`,
                                  onChange: tt => {
                                    const rt = Number(tt.target.value);
                                    Lt(Math.min(rt, Nt), rt)
                                  }
                                })]
                              })]
                            })
                          }

                          function eS(tt) {
                            let {
                              label: rt,
                              min: Bt,
                              max: kt,
                              step: St,
                              value: Nt,
                              onChange: gt,
                              format: Lt = String
                            } = tt;
                            return (0, Mt.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Mt.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Mt.jsx)("span", {
                                  children: rt
                                }), (0, Mt.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: Lt(Nt)
                                })]
                              }), (0, Mt.jsx)("input", {
                                type: "range",
                                min: Bt,
                                max: kt,
                                step: St,
                                value: Math.min(kt, Math.max(Bt, Nt)),
                                "aria-label": rt,
                                onChange: tt => {
                                  gt(Number(tt.target.value))
                                }
                              })]
                            })
                          }

                          function HS(tt) {
                            let {
                              opts: rt,
                              onChange: Bt
                            } = tt;
                            const kt = rt.colorGradients;
                            if (!ak(kt)) return (0, Mt.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Mt.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, Mt.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, Mt.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: kt.map(((tt, rt) => (0, Mt.jsx)("input", {
                                  type: "color",
                                  value: (0, lS.g)(tt.color),
                                  "aria-label": `Colour ${rt+1}`,
                                  onChange: tt => {
                                    const St = [...kt];
                                    St[rt] = {
                                      color: (0, lS.c)(tt.target.value)
                                    }, Bt(St)
                                  }
                                }, rt)))
                              })]
                            });
                            const St = (tt, rt) => {
                              const St = [...kt];
                              St[tt] = rt, Bt(St)
                            };
                            return (0, Mt.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Mt.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Mt.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, Mt.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), kt.map(((tt, rt) => {
                                var Bt;
                                const kt = null !== (Bt = tt.maxColor) && void 0 !== Bt ? Bt : tt.minColor;
                                return (0, Mt.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, Mt.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * tt.timeFraction), "%"]
                                  }), (0, Mt.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${(0,lS.g)(tt.minColor)}, ${(0,lS.g)(kt)})`
                                    }
                                  }), (0, Mt.jsx)("input", {
                                    type: "color",
                                    value: (0, lS.g)(tt.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*tt.timeFraction)}%`,
                                    onChange: Bt => {
                                      St(rt, {
                                        ...tt,
                                        minColor: [...(0, lS.c)(Bt.target.value), tt.minColor[3]]
                                      })
                                    }
                                  }), (0, Mt.jsx)("input", {
                                    type: "color",
                                    value: (0, lS.g)(kt),
                                    "aria-label": `Maximum colour at ${Math.round(100*tt.timeFraction)}%`,
                                    onChange: Bt => {
                                      St(rt, {
                                        ...tt,
                                        maxColor: [...(0, lS.c)(Bt.target.value), kt[3]]
                                      })
                                    }
                                  })]
                                }, rt)
                              }))]
                            })
                          }
                          const vS = [-.5, -.5, -.5],
                            IS = [.5, .5, .5],
                            GS = [0, 1, 2, 3, 4, 5, 6, 7].map((tt => [1 & tt ? IS[0] : vS[0], 2 & tt ? IS[1] : vS[1], 4 & tt ? IS[2] : vS[2]]));class RS {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(tt, rt, Bt, kt) {
                              const St = Math.round(31 * rt),
                                Nt = Math.round(31 * Bt),
                                gt = Math.round(31 * kt),
                                Lt = `${St}|${Nt}|${gt}`;
                              let Yt = this.tints.get(tt);
                              (!Yt || Yt.size > 2e3) && (Yt = new Map, this.tints.set(tt, Yt));
                              let Dt = Yt.get(Lt);
                              if (Dt) return Dt;
                              Dt = document.createElement("canvas"), Dt.width = tt.naturalWidth || 16, Dt.height = tt.naturalHeight || 16;
                              const dt = Dt.getContext("2d");
                              return dt ? (dt.imageSmoothingEnabled = !1, dt.drawImage(tt, 0, 0, Dt.width, Dt.height), dt.globalCompositeOperation = "multiply", dt.fillStyle = `rgb(${St/31*255}, ${Nt/31*255}, ${gt/31*255})`, dt.fillRect(0, 0, Dt.width, Dt.height), dt.globalCompositeOperation = "destination-in", dt.drawImage(tt, 0, 0, Dt.width, Dt.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), Yt.set(Lt, Dt), Dt
                            }
                          }

                          function ES(tt) {
                            let {
                              opts: rt,
                              textureUrl: Bt,
                              burst: St,
                              paused: Nt
                            } = tt;
                            const gt = (0, kt.useRef)(null),
                              Lt = (0, kt.useRef)(rt);
                            Lt.current = rt;
                            const Yt = (0, kt.useRef)(Nt);
                            Yt.current = Nt;
                            const Dt = (0, kt.useRef)(null),
                              dt = (0, kt.useRef)(null),
                              xt = (0, kt.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(tt) {
                                let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const Bt = [-.5, -.5, -.5],
                                  kt = [.5, .5, .5];
                                let St = .5;
                                for (let Nt = 0; Nt < 40; Nt++) {
                                  const Nt = Ck(tt, Bt, kt, rt),
                                    gt = Math.max(Nt.life / 30, .001);
                                  for (; uk(Nt, tt.gravity, gt);) St = Math.max(St, Math.hypot(Nt.pos[0], Nt.pos[1], Nt.pos[2]) + Nt.size / 2)
                                }
                                return St
                              }(rt)))), [rt]),
                              nt = (0, kt.useRef)(xt);
                            return nt.current = xt, (0, kt.useEffect)((() => {
                              if (Dt.current = null, !Bt) return;
                              const tt = new Image;
                              let rt = !1;
                              return tt.onload = () => {
                                rt || (Dt.current = tt)
                              }, tt.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${Bt}`)
                              }, tt.src = Bt, () => {
                                rt = !0
                              }
                            }), [Bt]), (0, kt.useEffect)((() => {
                              var tt;
                              null === (tt = dt.current) || void 0 === tt || tt.call(dt)
                            }), [rt, St]), (0, kt.useEffect)((() => {
                              const tt = gt.current,
                                rt = null === tt || void 0 === tt ? void 0 : tt.getContext("2d");
                              if (!tt || !rt) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const Bt = new RS;
                              let kt = [],
                                St = 0,
                                Nt = -.7,
                                xt = nt.current,
                                Ut = performance.now(),
                                Mt = 0,
                                it = !0,
                                Wt = null;
                              const ft = () => {
                                const tt = Lt.current,
                                  rt = Math.min(400, Math.max(0, Math.ceil(tt.manualEmitCount)));
                                kt = [];
                                for (let Bt = 0; Bt < rt; Bt++) kt.push(Ck(tt, vS, IS, Math.random));
                                St = 0
                              };
                              dt.current = ft, ft();
                              const Kt = gt => {
                                Mt = requestAnimationFrame(Kt);
                                const dt = Math.min(.05, (gt - Ut) / 1e3);
                                if (Ut = gt, !it) return;
                                const Zt = window.devicePixelRatio || 1,
                                  Xt = Math.round(tt.clientWidth * Zt),
                                  Qt = Math.round(tt.clientHeight * Zt);
                                if (0 === Xt || 0 === Qt) return;
                                tt.width === Xt && tt.height === Qt || (tt.width = Xt, tt.height = Qt);
                                const wt = Lt.current;
                                null === Wt && (Nt += .18 * dt), xt += (nt.current - xt) * Math.min(1, 4 * dt);
                                const ht = .6 * dt;
                                kt = kt.filter((tt => uk(tt, wt.gravity, ht))), 0 !== kt.length || Yt.current || (St += dt, St > .6 && ft());
                                const Ot = function(tt, rt, Bt, kt) {
                                  const St = 3.2 * kt,
                                    Nt = .44 * Math.min(tt, rt) * St / kt,
                                    gt = Math.cos(Bt),
                                    Lt = Math.sin(Bt),
                                    Yt = Math.cos(.42),
                                    Dt = Math.sin(.42);
                                  return (Bt, kt, dt) => {
                                    const xt = Bt * Lt + dt * gt,
                                      nt = St - (kt * Dt + xt * Yt);
                                    if (nt < .05) return null;
                                    const Ut = Nt / nt;
                                    return {
                                      x: tt / 2 + (Bt * gt - dt * Lt) * Ut,
                                      y: rt / 2 - (kt * Yt - xt * Dt) * Ut,
                                      scale: Ut,
                                      depth: nt
                                    }
                                  }
                                }(Xt, Qt, Nt, xt);
                                ! function(tt, rt, Bt, kt, St) {
                                  const Nt = tt.createLinearGradient(0, 0, 0, Bt);
                                  Nt.addColorStop(0, "#23262d"), Nt.addColorStop(1, "#16181c"), tt.globalCompositeOperation = "source-over", tt.globalAlpha = 1, tt.fillStyle = Nt, tt.fillRect(0, 0, rt, Bt);
                                  const gt = (rt, Bt) => {
                                      const St = kt(rt[0], rt[1], rt[2]),
                                        Nt = kt(Bt[0], Bt[1], Bt[2]);
                                      St && Nt && (tt.beginPath(), tt.moveTo(St.x, St.y), tt.lineTo(Nt.x, Nt.y), tt.stroke())
                                    },
                                    Lt = Math.ceil(St) + 1,
                                    Yt = vS[1];
                                  tt.lineWidth = 1, tt.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let Dt = -Lt; Dt <= Lt; Dt++) gt([Dt + .5, Yt, .5 - Lt], [Dt + .5, Yt, Lt + .5]), gt([.5 - Lt, Yt, Dt + .5], [Lt + .5, Yt, Dt + .5]);
                                  tt.strokeStyle = "rgba(255, 255, 255, 0.28)", tt.setLineDash([4, 4]);
                                  for (const Dt of GS)
                                    for (const tt of GS) {
                                      const rt = [0, 1, 2].filter((rt => Dt[rt] !== tt[rt]));
                                      1 === rt.length && Dt[rt[0]] < tt[rt[0]] && gt(Dt, tt)
                                    }
                                  tt.setLineDash([])
                                }(rt, Xt, Qt, Ot, xt);
                                const jt = Dt.current,
                                  Pt = kt.map((tt => ({
                                    particle: tt,
                                    at: Ot(tt.pos[0], tt.pos[1], tt.pos[2])
                                  }))).filter((tt => null !== tt.at)).sort(((tt, rt) => rt.at.depth - tt.at.depth));
                                rt.imageSmoothingEnabled = !1;
                                for (const tt of function(tt) {
                                    switch (tt) {
                                      case bk.b.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case bk.b.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case bk.b.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case bk.b.MultiplyAdd:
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
                                  }(wt.blendMode)) {
                                  rt.globalCompositeOperation = tt.operation;
                                  for (const {
                                      particle: kt,
                                      at: St
                                    }
                                    of Pt) {
                                    const [Nt, gt, Lt, Yt] = Tk(kt), Dt = Math.max(1, kt.size * St.scale);
                                    rt.globalAlpha = tt.usesAlpha ? Math.min(1, Math.max(0, Yt)) : 1, jt ? rt.drawImage(Bt.get(jt, Nt, gt, Lt), St.x - Dt / 2, St.y - Dt / 2, Dt, Dt) : (rt.fillStyle = `rgb(${255*Nt}, ${255*gt}, ${255*Lt})`, rt.fillRect(St.x - Dt / 2, St.y - Dt / 2, Dt, Dt))
                                  }
                                }
                                rt.globalCompositeOperation = "source-over", rt.globalAlpha = 1
                              };
                              Mt = requestAnimationFrame(Kt);
                              const Zt = new IntersectionObserver((tt => {
                                let [rt] = tt;
                                it = rt.isIntersecting
                              }));
                              Zt.observe(tt);
                              const Xt = rt => {
                                  Wt = rt.clientX, tt.setPointerCapture(rt.pointerId)
                                },
                                Qt = tt => {
                                  null !== Wt && (Nt += .01 * (tt.clientX - Wt), Wt = tt.clientX)
                                },
                                wt = () => {
                                  Wt = null
                                };
                              return tt.addEventListener("pointerdown", Xt), tt.addEventListener("pointermove", Qt), tt.addEventListener("pointerup", wt), tt.addEventListener("pointercancel", wt), () => {
                                cancelAnimationFrame(Mt), Zt.disconnect(), dt.current = null, tt.removeEventListener("pointerdown", Xt), tt.removeEventListener("pointermove", Qt), tt.removeEventListener("pointerup", wt), tt.removeEventListener("pointercancel", wt)
                              }
                            }), []), (0, Mt.jsx)("canvas", {
                              ref: gt,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${rt.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const tN = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            rN = [{
                              mode: bk.b.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: bk.b.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: bk.b.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: bk.b.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: bk.b.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            BN = (0, kt.forwardRef)((function(tt, rt) {
                              var Bt, St;
                              let {
                                textures: gt
                              } = tt;
                              const Lt = (0, DS.d)(),
                                Yt = (0, kt.useRef)(null),
                                [Dt, dt] = (0, kt.useState)(yk),
                                [xt, nt] = (0, kt.useState)("example"),
                                [Ut, it] = (0, kt.useState)(0),
                                [ft, Kt] = (0, kt.useState)(!1),
                                Xt = tt => {
                                  const rt = "example" === tt ? yk : mk(tt);
                                  rt && (dt(rt), nt(tt))
                                };
                              (0, kt.useImperativeHandle)(rt, (() => ({
                                preview: tt => {
                                  var rt;
                                  Xt(tt), null === (rt = Yt.current) || void 0 === rt || rt.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const Qt = tt => {
                                  dt({
                                    ...Dt,
                                    ...tt
                                  }), nt(null)
                                },
                                wt = function(tt, rt) {
                                  if (null !== rt) return `${zk}    presetId: "${rt}",\n${lk}\n})`;
                                  const Bt = tt.velocityGradients.map((tt => `        {\n            timeFraction: ${Jk(tt.timeFraction)},\n            factor: ${Jk(tt.factor)},\n            factor2: ${Jk(tt.factor2)},\n        },`)),
                                    kt = [`    dir1: ${Ak(tt.dir1)},`, `    dir2: ${Ak(tt.dir2)},`, lk, `    texture: "${tt.texture}",`, `    minLifeTime: ${Jk(tt.minLifeTime)},`, `    maxLifeTime: ${Jk(tt.maxLifeTime)},`, `    minEmitPower: ${Jk(tt.minEmitPower)},`, `    maxEmitPower: ${Jk(tt.maxEmitPower)},`, `    minSize: ${Jk(tt.minSize)},`, `    maxSize: ${Jk(tt.maxSize)},`, `    manualEmitCount: ${Jk(tt.manualEmitCount)},`, `    gravity: ${Ak(tt.gravity)},`, `    colorGradients: ${qk(tt.colorGradients,"    ")},`, `    velocityGradients: ${Bt.length>0?`[\n${Bt.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${Jk(tt.blendMode)},`];
                                  return void 0 !== tt.hideDist && kt.push(`    hideDist: ${Jk(tt.hideDist)},`), `${zk}${kt.join("\n")}\n})`
                                }(Dt, null === xt || "example" === xt ? null : xt),
                                ht = gt.includes(Dt.texture) ? gt : [...gt, Dt.texture];
                              return (0, Mt.jsxs)("section", {
                                ref: Yt,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, Mt.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, Mt.jsxs)("div", {
                                    children: [(0, Mt.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, Mt.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, Mt.jsx)(Zt, {
                                    text: wt,
                                    label: "Copy code"
                                  })]
                                }), (0, Mt.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, Mt.jsx)("button", {
                                    type: "button",
                                    className: Nt()("DocsVariantChip", {
                                      Active: "example" === xt
                                    }),
                                    onClick: () => {
                                      Xt("example")
                                    },
                                    children: "Example"
                                  }), tN.filter((tt => null !== mk(tt))).map((tt => (0, Mt.jsx)("button", {
                                    type: "button",
                                    className: Nt()("DocsVariantChip", {
                                      Active: xt === tt
                                    }),
                                    onClick: () => {
                                      Xt(tt)
                                    },
                                    children: tt
                                  }, tt))), (0, Mt.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== xt && void 0 !== xt ? xt : "custom",
                                    "aria-label": "Preset",
                                    onChange: tt => {
                                      Xt(tt.target.value)
                                    },
                                    children: [(0, Mt.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === xt && (0, Mt.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), ck.b.map((tt => (0, Mt.jsx)("option", {
                                      value: tt,
                                      children: tt
                                    }, tt)))]
                                  })]
                                }), (0, Mt.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, Mt.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, Mt.jsx)(ES, {
                                      opts: Dt,
                                      textureUrl: null !== (Bt = null === Lt || void 0 === Lt ? void 0 : Lt.getParticleTextureUrl(Dt.texture)) && void 0 !== Bt ? Bt : null,
                                      burst: Ut,
                                      paused: ft
                                    }), (0, Mt.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, Mt.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          it(Ut + 1)
                                        },
                                        children: [(0, Mt.jsx)(Wt, {
                                          name: "replay"
                                        }), (0, Mt.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, Mt.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": ft,
                                        onClick: () => {
                                          Kt(!ft)
                                        },
                                        children: [(0, Mt.jsx)(Wt, {
                                          name: ft ? "play" : "pause"
                                        }), (0, Mt.jsx)("span", {
                                          children: ft ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, Mt.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, Mt.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, Mt.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, Mt.jsx)("span", {
                                          children: "Texture"
                                        }), (0, Mt.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: Dt.texture
                                        })]
                                      }), (0, Mt.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: ht.map((tt => {
                                          var rt;
                                          const Bt = null !== (rt = null === Lt || void 0 === Lt ? void 0 : Lt.getParticleTextureUrl(tt)) && void 0 !== rt ? rt : null;
                                          return (0, Mt.jsx)("button", {
                                            type: "button",
                                            className: Nt()("DocsParticleTexture", {
                                              Active: Dt.texture === tt
                                            }),
                                            title: tt,
                                            "aria-label": tt,
                                            "aria-pressed": Dt.texture === tt,
                                            onClick: () => {
                                              Qt({
                                                texture: tt
                                              })
                                            },
                                            children: Bt ? (0, Mt.jsx)("img", {
                                              src: Bt,
                                              alt: ""
                                            }) : (0, Mt.jsx)(Wt, {
                                              name: "image"
                                            })
                                          }, tt)
                                        }))
                                      })]
                                    }), (0, Mt.jsx)(eS, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: Dt.manualEmitCount,
                                      onChange: tt => {
                                        Qt({
                                          manualEmitCount: tt
                                        })
                                      }
                                    }), (0, Mt.jsx)(oS, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: Dt.minLifeTime,
                                      high: Dt.maxLifeTime,
                                      onChange: (tt, rt) => {
                                        Qt({
                                          minLifeTime: tt,
                                          maxLifeTime: rt
                                        })
                                      }
                                    }), (0, Mt.jsx)(oS, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: Dt.minEmitPower,
                                      high: Dt.maxEmitPower,
                                      onChange: (tt, rt) => {
                                        Qt({
                                          minEmitPower: tt,
                                          maxEmitPower: rt
                                        })
                                      }
                                    }), (0, Mt.jsx)(oS, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: Dt.minSize,
                                      high: Dt.maxSize,
                                      onChange: (tt, rt) => {
                                        Qt({
                                          minSize: tt,
                                          maxSize: rt
                                        })
                                      }
                                    }), (0, Mt.jsx)(eS, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (St = Dt.gravity[1]) && void 0 !== St ? St : 0,
                                      onChange: tt => {
                                        var rt, Bt;
                                        Qt({
                                          gravity: [null !== (rt = Dt.gravity[0]) && void 0 !== rt ? rt : 0, tt, null !== (Bt = Dt.gravity[2]) && void 0 !== Bt ? Bt : 0]
                                        })
                                      }
                                    }), (0, Mt.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, Mt.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, Mt.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, Mt.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: Dt.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: tt => {
                                          Qt({
                                            blendMode: Number(tt.target.value)
                                          })
                                        },
                                        children: rN.map((tt => {
                                          let {
                                            mode: rt,
                                            label: Bt
                                          } = tt;
                                          return (0, Mt.jsx)("option", {
                                            value: rt,
                                            children: Bt
                                          }, rt)
                                        }))
                                      })]
                                    }), (0, Mt.jsx)(HS, {
                                      opts: Dt,
                                      onChange: tt => {
                                        Qt({
                                          colorGradients: tt
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, Mt.jsx)(yt, {
                                  code: wt,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var kN = Bt(8128),
                            SN = Bt(2532);

                          function NN(tt, rt) {
                            return tt ? kN.c.includes(rt) ? tt.getIngameIconUrl(rt) : tt.getItemIconUrl(rt) : null
                          }

                          function gN(tt) {
                            var rt, Bt, kt;
                            let {
                              part: St,
                              assets: gt
                            } = tt;
                            const Lt = NN(gt, St.icon),
                              Yt = null !== (rt = null === (Bt = St.style) || void 0 === Bt ? void 0 : Bt.fontSize) && void 0 !== rt ? rt : "1.8em",
                              Dt = (0, cB.Dc)(St.style);
                            return (0, Mt.jsxs)("span", {
                              className: Nt()("DocsBloxdTextIcon", {
                                Missing: !Lt
                              }),
                              style: {
                                width: Yt,
                                height: Yt,
                                opacity: null === (kt = St.style) || void 0 === kt ? void 0 : kt.opacity
                              },
                              title: Lt ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [Lt && Dt && (0, Mt.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: Dt,
                                  maskImage: `url("${Lt}")`,
                                  WebkitMaskImage: `url("${Lt}")`
                                }
                              }), Lt ? (0, Mt.jsx)("img", {
                                src: Lt,
                                alt: "",
                                className: Nt()({
                                  Tinted: Dt
                                })
                              }) : (0, Mt.jsx)(Wt, {
                                name: "image"
                              })]
                            })
                          }

                          function LN(tt) {
                            let {
                              parts: rt,
                              className: Bt
                            } = tt;
                            const kt = (0, DS.d)(),
                              St = [];
                            let gt = [];
                            const Lt = tt => {
                              gt.length > 0 && (St.push((0, Mt.jsx)(SN.c, {
                                text: gt
                              }, `run-${tt}`)), gt = [])
                            };
                            return rt.forEach(((tt, rt) => {
                              "icon" !== pB(tt) || mB(tt.icon) ? gt.push(tt) : (Lt(rt), St.push((0, Mt.jsx)(gN, {
                                part: tt,
                                assets: kt
                              }, `icon-${rt}`)))
                            })), Lt(rt.length), (0, Mt.jsx)("div", {
                              className: Nt()("DocsStyledTextPreview", Bt),
                              children: St
                            })
                          }
                          const YN = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let DN = null;

                          function dN(tt) {
                            if (DN ??= document.createElement("canvas").getContext("2d"), !DN) return "#000000";
                            DN.fillStyle = "#000000", DN.fillStyle = tt;
                            const rt = DN.fillStyle;
                            return rt.startsWith("#") ? rt : "#000000"
                          }

                          function xN(tt) {
                            let {
                              value: rt,
                              label: Bt,
                              onChange: kt
                            } = tt;
                            return (0, Mt.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, Mt.jsx)("input", {
                                type: "color",
                                value: dN(rt),
                                "aria-label": `${Bt} picker`,
                                onChange: tt => {
                                  kt(tt.target.value)
                                }
                              }), (0, Mt.jsx)("input", {
                                type: "text",
                                value: rt,
                                placeholder: "#ffb914 or gold",
                                "aria-label": Bt,
                                spellCheck: !1,
                                onChange: tt => {
                                  kt(tt.target.value)
                                }
                              })]
                            })
                          }

                          function nN(tt) {
                            let {
                              value: rt,
                              fontAwesomeIcons: Bt,
                              onChange: St
                            } = tt;
                            const gt = (0, DS.d)(),
                              [Lt, Yt] = (0, kt.useState)(mB(rt) ? "fontAwesome" : "bloxd"),
                              [Dt, dt] = (0, kt.useState)(""),
                              xt = Dt.trim().toLowerCase(),
                              nt = "bloxd" === Lt ? kN.c : Bt,
                              Ut = xt ? nt.filter((tt => tt.toLowerCase().includes(xt))) : nt;
                            return (0, Mt.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, Mt.jsx)("input", {
                                type: "text",
                                value: rt,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: tt => {
                                  St(tt.target.value)
                                }
                              }), (0, Mt.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, Mt.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((tt => (0, Mt.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": Lt === tt,
                                    className: Nt()("DocsVariantChip", {
                                      Active: Lt === tt
                                    }),
                                    onClick: () => {
                                      Yt(tt)
                                    },
                                    children: "bloxd" === tt ? `Bloxd icons (${kN.c.length})` : `Font Awesome (${Bt.length})`
                                  }, tt))), (0, Mt.jsx)("input", {
                                    type: "search",
                                    value: Dt,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: tt => {
                                      dt(tt.target.value)
                                    }
                                  })
                                ]
                              }), (0, Mt.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [Ut.map((tt => {
                                  const Bt = "bloxd" === Lt ? NN(gt, tt) : null;
                                  return (0, Mt.jsx)("button", {
                                    type: "button",
                                    title: tt,
                                    "aria-label": tt,
                                    "aria-pressed": tt === rt,
                                    className: Nt()("DocsIconPickerOption", {
                                      Active: tt === rt
                                    }),
                                    onClick: () => {
                                      St(tt)
                                    },
                                    children: "fontAwesome" === Lt ? (0, Mt.jsx)(xk.b, {
                                      name: tt
                                    }) : Bt ? (0, Mt.jsx)("img", {
                                      src: Bt,
                                      alt: ""
                                    }) : (0, Mt.jsx)(Wt, {
                                      name: "image"
                                    })
                                  }, tt)
                                })), 0 === Ut.length && (0, Mt.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", Dt, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function UN(tt) {
                            let {
                              property: rt,
                              value: Bt,
                              fontAwesomeIcons: kt,
                              onChange: St
                            } = tt;
                            const {
                              field: Nt,
                              label: gt
                            } = rt, Lt = tt => "" !== tt || rt.isRequired ? tt : void 0;
                            switch (Nt.kind) {
                              case "text":
                                return Nt.multiline ? (0, Mt.jsx)("textarea", {
                                  value: String(null !== Bt && void 0 !== Bt ? Bt : ""),
                                  rows: 2,
                                  "aria-label": gt,
                                  onChange: tt => {
                                    St(tt.target.value)
                                  }
                                }) : (0, Mt.jsx)("input", {
                                  type: "text",
                                  value: String(null !== Bt && void 0 !== Bt ? Bt : ""),
                                  "aria-label": gt,
                                  onChange: tt => {
                                    St(Lt(tt.target.value))
                                  }
                                });
                              case "size":
                                return (0, Mt.jsx)("input", {
                                  type: "text",
                                  value: String(null !== Bt && void 0 !== Bt ? Bt : ""),
                                  placeholder: rt.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": gt,
                                  spellCheck: !1,
                                  onChange: tt => {
                                    St(Lt(tt.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, Mt.jsx)(xN, {
                                  value: String(null !== Bt && void 0 !== Bt ? Bt : ""),
                                  label: gt,
                                  onChange: tt => {
                                    St(Lt(tt))
                                  }
                                });
                              case "colours": {
                                const tt = Array.isArray(Bt) ? Bt : [],
                                  rt = tt => {
                                    St(tt.length > 0 ? tt : void 0)
                                  };
                                return (0, Mt.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [tt.map(((Bt, kt) => (0, Mt.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, Mt.jsx)(xN, {
                                      value: Bt,
                                      label: `${gt} ${kt+1}`,
                                      onChange: Bt => {
                                        rt(tt.map(((tt, rt) => rt === kt ? Bt : tt)))
                                      }
                                    }), (0, Mt.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${kt+1}`,
                                      onClick: () => {
                                        rt(tt.filter(((tt, rt) => rt !== kt)))
                                      },
                                      children: (0, Mt.jsx)(Wt, {
                                        name: "cross"
                                      })
                                    })]
                                  }, kt))), (0, Mt.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var Bt;
                                      rt([...tt, null !== (Bt = tt.at(-1)) && void 0 !== Bt ? Bt : "#ffffff"])
                                    },
                                    children: [(0, Mt.jsx)(Wt, {
                                      name: "plus"
                                    }), 0 === tt.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var Yt;
                                const tt = "number" === typeof Bt ? Bt : Number(null !== (Yt = rt.defaultText) && void 0 !== Yt ? Yt : 0);
                                return (0, Mt.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, Mt.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: tt,
                                    "aria-label": gt,
                                    onChange: tt => {
                                      St(Number(tt.target.value))
                                    }
                                  }), (0, Mt.jsx)("output", {
                                    children: tt.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, Mt.jsxs)("select", {
                                  value: String(null !== Bt && void 0 !== Bt ? Bt : ""),
                                  "aria-label": gt,
                                  onChange: tt => {
                                    St(Lt(tt.target.value))
                                  },
                                  children: [!rt.isRequired && (0, Mt.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", rt.defaultText, ")"]
                                  }), Nt.options.map((tt => (0, Mt.jsx)("option", {
                                    value: tt,
                                    children: tt
                                  }, tt)))]
                                });
                              case "icon":
                                return (0, Mt.jsx)(nN, {
                                  value: String(null !== Bt && void 0 !== Bt ? Bt : ""),
                                  fontAwesomeIcons: kt,
                                  onChange: St
                                })
                            }
                          }

                          function MN(tt) {
                            let rt;
                            try {
                              rt = JSON.parse(tt)
                            } catch (Bt) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${Bt.message}`
                              }
                            }
                            return eB(rt) ? {
                              part: rt,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function iN(tt) {
                            let {
                              parts: rt,
                              index: Bt,
                              fontAwesomeIcons: St,
                              onChange: Nt,
                              ZC: gt,
                              onClose: Lt
                            } = tt;
                            const Yt = (0, kt.useContext)(NB),
                              dt = (0, kt.useRef)(null),
                              xt = rt[Bt],
                              nt = pB(xt),
                              [Ut, it] = (0, kt.useState)((() => JSON.stringify(xt, null, 2))),
                              ft = (0, kt.useMemo)((() => "other" === nt ? MN(Ut).error : null), [nt, Ut]);
                            (0, kt.useEffect)((() => {
                              var tt;
                              null === (tt = dt.current) || void 0 === tt || tt.focus()
                            }), []);
                            const Kt = (0, Mt.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: tt => {
                                tt.target === tt.currentTarget && Lt()
                              },
                              children: (0, Mt.jsxs)("div", {
                                ref: dt,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${Bt+1}: ${yB[nt]}`,
                                tabIndex: -1,
                                onKeyDown: tt => {
                                  "Escape" === tt.key ? (tt.stopPropagation(), Lt()) : "Tab" === tt.key && dt.current && function(tt, rt) {
                                    const Bt = Array.from(tt.querySelectorAll(BB.d)),
                                      kt = Bt[0],
                                      St = Bt.at(-1);
                                    if (!kt || !St) return;
                                    const Nt = document.activeElement;
                                    !rt.shiftKey || Nt !== kt && Nt !== tt ? rt.shiftKey || Nt !== St || (rt.preventDefault(), kt.focus()) : (rt.preventDefault(), St.focus())
                                  }(dt.current, tt)
                                },
                                children: [(0, Mt.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, Mt.jsxs)("div", {
                                    children: [(0, Mt.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", Bt + 1]
                                    }), (0, Mt.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: yB[nt]
                                    })]
                                  }), (0, Mt.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: Lt,
                                    children: (0, Mt.jsx)(Wt, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, Mt.jsx)(LN, {
                                  parts: rt,
                                  className: "DocsTextDialogPreview"
                                }), (0, Mt.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === nt ? (0, Mt.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, Mt.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, Mt.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: Ut,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: tt => {
                                        it(tt.target.value);
                                        const rt = MN(tt.target.value);
                                        null !== rt.part && Nt(rt.part)
                                      }
                                    }), ft && (0, Mt.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: ft
                                    })]
                                  }) : sB[nt].map((tt => {
                                    const rt = VB(xt, tt.path),
                                      Bt = tt.isRequired ? JSON.stringify(uB(xt, tt.path)) === JSON.stringify(xt) : void 0 === rt;
                                    return (0, Mt.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, Mt.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, Mt.jsx)("span", {
                                          children: tt.label
                                        }), (0, Mt.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: Bt,
                                          "aria-label": `Reset ${tt.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            Nt(uB(xt, tt.path))
                                          },
                                          children: [(0, Mt.jsx)(Wt, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, Mt.jsx)(UN, {
                                        property: tt,
                                        value: rt,
                                        fontAwesomeIcons: St,
                                        onChange: rt => {
                                          Nt(TB(xt, tt.path, rt))
                                        }
                                      }), !tt.isRequired && (0, Mt.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", tt.defaultText]
                                      })]
                                    }, tt.path.join("."))
                                  }))
                                }), (0, Mt.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, Mt.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: gt,
                                    children: [(0, Mt.jsx)(Wt, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, Mt.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: Lt,
                                    children: "Done"
                                  })]
                                }), (0, Mt.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: YN.map((tt => (0, Mt.jsx)("option", {
                                    value: tt
                                  }, tt)))
                                })]
                              })
                            });
                            return Yt ? (0, Dt.createPortal)(Kt, Yt) : Kt
                          }
                          const WN = [{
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
                            fN = Object.keys(FB);

                          function KN(tt) {
                            let {
                              fontAwesomeIcons: rt
                            } = tt;
                            const [Bt, St] = (0, kt.useState)(WN[0].parts), [gt, Lt] = (0, kt.useState)((() => zB(WN[0].parts))), [Yt, Dt] = (0, kt.useState)(null), [dt, xt] = (0, kt.useState)(!1), [nt, Ut] = (0, kt.useState)(null), [it, ft] = (0, kt.useState)(!1), [Kt, Zt] = (0, kt.useState)(null), Xt = (0, kt.useRef)(null), Qt = zB(Bt);
                            (0, kt.useLayoutEffect)((() => {
                              var tt;
                              if (!Kt) return;
                              const rt = tt => {
                                  var rt;
                                  return null === (rt = Xt.current) || void 0 === rt ? void 0 : rt.querySelector(`[data-focus-key="${tt}"]`)
                                },
                                Bt = rt(Kt.key);
                              null === (tt = Bt && !Bt.disabled ? Bt : rt(Kt.fallback)) || void 0 === tt || tt.focus(), Zt(null)
                            }), [Kt]);
                            const wt = tt => {
                                St(tt), Lt(zB(tt)), Dt(null)
                              },
                              ht = tt => {
                                wt(Bt.filter(((rt, Bt) => Bt !== tt))), Zt({
                                  key: `edit-${Math.min(tt,Bt.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              Ot = (tt, rt) => {
                                const kt = [...Bt],
                                  [St] = kt.splice(tt, 1);
                                kt.splice(tt + rt, 0, St), wt(kt);
                                Zt({
                                  key: `${rt<0?"up":"down"}-${tt+rt}`,
                                  fallback: `edit-${tt+rt}`
                                })
                              };
                            return (0, Mt.jsxs)("section", {
                              ref: Xt,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, Mt.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, Mt.jsxs)("div", {
                                  children: [(0, Mt.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, Mt.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, Mt.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: WN.map((tt => (0, Mt.jsx)("button", {
                                  type: "button",
                                  className: Nt()("DocsVariantChip", {
                                    Active: Qt === zB(tt.parts)
                                  }),
                                  onClick: () => {
                                    wt(tt.parts)
                                  },
                                  children: tt.label
                                }, tt.label)))
                              }), (0, Mt.jsx)(LN, {
                                parts: Bt,
                                className: "DocsTextEditorPreview"
                              }), (0, Mt.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, Mt.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, Mt.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, Mt.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [Bt.map(((tt, rt) => {
                                      const kt = pB(tt);
                                      return (0, Mt.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, Mt.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${rt}`,
                                          "aria-label": `Edit part ${rt+1}, ${yB[kt]}`,
                                          onClick: () => {
                                            Ut(rt)
                                          },
                                          children: [(0, Mt.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: yB[kt]
                                          }), (0, Mt.jsx)(LN, {
                                            parts: [tt],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== kt && (0, Mt.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: JB(tt)
                                          })]
                                        }), (0, Mt.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, Mt.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${rt+1} up`,
                                            "data-focus-key": `up-${rt}`,
                                            disabled: 0 === rt,
                                            onClick: () => {
                                              Ot(rt, -1)
                                            },
                                            children: (0, Mt.jsx)(Wt, {
                                              name: "chevron-up"
                                            })
                                          }), (0, Mt.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${rt+1} down`,
                                            "data-focus-key": `down-${rt}`,
                                            disabled: rt === Bt.length - 1,
                                            onClick: () => {
                                              Ot(rt, 1)
                                            },
                                            children: (0, Mt.jsx)(Wt, {
                                              name: "chevron-down"
                                            })
                                          }), (0, Mt.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${rt+1}`,
                                            onClick: () => {
                                              ht(rt)
                                            },
                                            children: (0, Mt.jsx)(Wt, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, rt)
                                    })), 0 === Bt.length && (0, Mt.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, Mt.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: tt => {
                                      "Escape" === tt.key && it && (tt.stopPropagation(), ft(!1), Zt({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, Mt.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": it,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        ft(!it)
                                      },
                                      children: [(0, Mt.jsx)(Wt, {
                                        name: "plus"
                                      }), "Add a part", (0, Mt.jsx)(Wt, {
                                        name: it ? "chevron-up" : "chevron-down"
                                      })]
                                    }), it && (0, Mt.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: fN.map((tt => (0, Mt.jsx)("li", {
                                        children: (0, Mt.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (tt => {
                                              wt([...Bt, FB[tt]]), ft(!1), Ut(Bt.length)
                                            })(tt)
                                          },
                                          children: yB[tt]
                                        })
                                      }, tt)))
                                    })]
                                  })]
                                }), (0, Mt.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, Mt.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, Mt.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": dt,
                                      onClick: () => {
                                        xt(!dt)
                                      },
                                      children: [(0, Mt.jsx)(Wt, {
                                        name: dt ? "check" : "pencil"
                                      }), dt ? "Done" : "Edit"]
                                    })]
                                  }), dt ? (0, Mt.jsxs)(Mt.Fragment, {
                                    children: [(0, Mt.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: gt,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: tt => {
                                        Lt(tt.target.value);
                                        const rt = HB(tt.target.value);
                                        Dt(rt.error), rt.parts && St(rt.parts)
                                      }
                                    }), Yt && (0, Mt.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: Yt
                                    })]
                                  }) : (0, Mt.jsx)(yt, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${Qt})`
                                  })]
                                })]
                              }), null !== nt && nt < Bt.length && (0, Mt.jsx)(iN, {
                                parts: Bt,
                                index: nt,
                                fontAwesomeIcons: rt,
                                onChange: tt => {
                                  ((tt, rt) => {
                                    wt(Bt.map(((Bt, kt) => kt === tt ? rt : Bt)))
                                  })(nt, tt)
                                },
                                ZC: () => {
                                  ht(nt), Ut(null)
                                },
                                onClose: () => {
                                  Ut(null), Zt({
                                    key: `edit-${nt}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var ZN = Bt(8150),
                            XN = Bt(8131),
                            QN = Bt(8145),
                            wN = Bt(8154),
                            hN = Bt(6920);
                          const ON = 40,
                            jN = 800,
                            PN = 150,
                            cN = 8e3,
                            bN = 2e3;

                          function mN(tt, rt) {
                            return 12 * Math.log2(rt / tt)
                          }

                          function yN(tt, rt) {
                            return Math.round(tt * 2 ** (rt / 12) * 10) / 10
                          }

                          function FN(tt) {
                            return `${tt} ms`
                          }

                          function pN(tt) {
                            return `${tt} st`
                          }
                          const aN = [{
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

                          function sN(tt) {
                            let {
                              synth: rt,
                              onChange: Bt
                            } = tt;
                            const kt = (0, ZN.m)(rt);
                            return (0, Mt.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, Mt.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Mt.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, Mt.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, Mt.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, Mt.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, Mt.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: ZN.g.map((tt => (0, Mt.jsx)("button", {
                                      type: "button",
                                      className: Nt()("DocsVariantChip", {
                                        Active: rt.waveform === tt
                                      }),
                                      "aria-pressed": rt.waveform === tt,
                                      onClick: () => {
                                        Bt({
                                          waveform: tt
                                        })
                                      },
                                      children: tt
                                    }, tt)))
                                  })]
                                }), (0, Mt.jsx)(eS, {
                                  label: "Pitch",
                                  min: 0,
                                  max: mN(ON, jN),
                                  step: .1,
                                  value: mN(ON, rt.pitchHz),
                                  format: () => `${rt.pitchHz} Hz`,
                                  onChange: tt => {
                                    Bt({
                                      pitchHz: yN(ON, tt)
                                    })
                                  }
                                }), (0, Mt.jsx)(eS, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: rt.syllableMs,
                                  format: FN,
                                  onChange: tt => {
                                    Bt({
                                      syllableMs: tt
                                    })
                                  }
                                }), (0, Mt.jsx)(eS, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: rt.volume,
                                  onChange: tt => {
                                    Bt({
                                      volume: tt
                                    })
                                  }
                                })]
                              }), (0, Mt.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Mt.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, Mt.jsx)(eS, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: rt.durationMs,
                                  format: FN,
                                  onChange: tt => {
                                    Bt({
                                      durationMs: tt
                                    })
                                  }
                                }), (0, Mt.jsx)(eS, {
                                  label: "Fade in",
                                  min: 0,
                                  max: kt.durationMs,
                                  step: 1,
                                  value: kt.attackMs,
                                  format: FN,
                                  onChange: tt => {
                                    Bt({
                                      attackMs: tt
                                    })
                                  }
                                }), (0, Mt.jsx)(eS, {
                                  label: "Fade out",
                                  min: 0,
                                  max: kt.durationMs - kt.attackMs,
                                  step: 1,
                                  value: kt.releaseMs,
                                  format: FN,
                                  onChange: tt => {
                                    Bt({
                                      releaseMs: tt
                                    })
                                  }
                                }), (0, Mt.jsx)(eS, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: rt.glideSemitones,
                                  format: pN,
                                  onChange: tt => {
                                    Bt({
                                      glideSemitones: tt
                                    })
                                  }
                                }), (0, Mt.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, Mt.jsx)(hN.e, {
                                    checked: null !== rt.lowpassHz,
                                    onChange: tt => {
                                      Bt({
                                        lowpassHz: tt.target.checked ? bN : null
                                      })
                                    }
                                  }), (0, Mt.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== rt.lowpassHz && (0, Mt.jsx)(eS, {
                                  label: "Filter",
                                  min: 0,
                                  max: mN(PN, cN),
                                  step: .1,
                                  value: mN(PN, rt.lowpassHz),
                                  format: () => `${rt.lowpassHz} Hz`,
                                  onChange: tt => {
                                    Bt({
                                      lowpassHz: yN(PN, tt)
                                    })
                                  }
                                })]
                              }), (0, Mt.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Mt.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), aN.map((tt => {
                                  let {
                                    key: kt,
                                    label: St,
                                    max: Nt
                                  } = tt;
                                  return (0, Mt.jsx)(eS, {
                                    label: St,
                                    min: 0,
                                    max: Nt,
                                    step: .1,
                                    value: rt.intonation[kt],
                                    format: pN,
                                    onChange: tt => {
                                      Bt({
                                        intonation: {
                                          ...rt.intonation,
                                          [kt]: tt
                                        }
                                      })
                                    }
                                  }, kt)
                                }))]
                              })]
                            })
                          }
                          const CN = Object.keys(ZN.j),
                            VN = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function TN(tt) {
                            var rt;
                            const Bt = JSON.stringify((0, ZN.m)(tt));
                            return null !== (rt = CN.find((tt => JSON.stringify((0, ZN.m)(ZN.j[tt])) === Bt))) && void 0 !== rt ? rt : null
                          }

                          function uN(tt) {
                            let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof tt || null === tt) return JSON.stringify(tt);
                            return `{\n${Object.entries(tt).map((tt=>{let[Bt,kt]=tt;return`${rt}    ${Bt}: ${uN(kt,`${rt}    `)},`})).join("\n")}\n${rt}}`
                          }

                          function JN(tt, rt, Bt) {
                            const kt = TN(tt),
                              St = [`    line: ${JSON.stringify(rt)},`];
                            return Bt && St.push(`    speakerName: ${JSON.stringify(Bt)},`), St.push("    voice,"), `const voice = ${kt?JSON.stringify(kt):uN((0,ZN.m)(tt))}\n\napi.setClientOption(playerId, "dialogue", {\n${St.join("\n")}\n})`
                          }
                          const AN = 400,
                            qN = 90;
                          let zN = null;

                          function lN(tt, rt, Bt) {
                            return zN ??= new AudioContext, zN.resume(), (0, wN.d)(zN, zN.destination, tt, rt, Bt, (() => {}))
                          }

                          function oN() {
                            const [tt, rt] = (0, kt.useState)(ZN.j.regular), [Bt, St] = (0, kt.useState)(VN[0]), [gt, Lt] = (0, kt.useState)("Innkeeper"), [Yt, Dt] = (0, kt.useState)(0), dt = BS((tt => tt.volume)), xt = (0, kt.useRef)(null), nt = (0, kt.useRef)(0), Ut = (0, kt.useRef)(0), it = () => {
                              var tt;
                              null === (tt = xt.current) || void 0 === tt || tt.call(xt), xt.current = null
                            };
                            (0, kt.useEffect)((() => () => {
                              var tt;
                              null === (tt = xt.current) || void 0 === tt || tt.call(xt), window.clearTimeout(nt.current)
                            }), []);
                            const ft = (0, kt.useMemo)((() => ({
                                line: Bt,
                                speakerName: gt || void 0,
                                voice: tt
                              })), [Bt, gt, tt]),
                              Kt = (0, kt.useRef)(ft);
                            Kt.current = ft;
                            const Xt = TN(tt),
                              Qt = tt => {
                                window.clearTimeout(nt.current), it();
                                const {
                                  plan: rt,
                                  synth: Bt
                                } = (0, QN.g)(tt);
                                Bt && (xt.current = lN(Bt, rt.blips, dt)), Dt((tt => tt + 1))
                              },
                              wt = JN(tt, Bt, gt);
                            return (0, Mt.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, Mt.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, Mt.jsxs)("div", {
                                  children: [(0, Mt.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, Mt.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, Mt.jsx)(Zt, {
                                  text: wt,
                                  label: "Copy code"
                                })]
                              }), (0, Mt.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [CN.map((tt => (0, Mt.jsx)("button", {
                                  type: "button",
                                  className: Nt()("DocsVariantChip", {
                                    Active: Xt === tt
                                  }),
                                  "aria-pressed": Xt === tt,
                                  onClick: () => {
                                    (tt => {
                                      const Bt = ZN.j[tt];
                                      rt(Bt), Qt({
                                        ...ft,
                                        voice: Bt
                                      })
                                    })(tt)
                                  },
                                  children: tt
                                }, tt))), !Xt && (0, Mt.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, Mt.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, Mt.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, Mt.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, Mt.jsx)(XN.b, {
                                      display: ft
                                    }, Yt)
                                  }), (0, Mt.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: tt => {
                                      tt.preventDefault(), Qt(ft)
                                    },
                                    children: [(0, Mt.jsx)("input", {
                                      value: Bt,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: tt => {
                                        St(tt.target.value)
                                      }
                                    }), (0, Mt.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, Mt.jsx)(Wt, {
                                        name: "play"
                                      }), (0, Mt.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, Mt.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: VN.map((tt => (0, Mt.jsx)("button", {
                                      type: "button",
                                      className: Nt()("DocsVariantChip", {
                                        Active: Bt === tt
                                      }),
                                      onClick: () => {
                                        var rt;
                                        St(rt = tt), Qt({
                                          ...ft,
                                          line: rt
                                        })
                                      },
                                      children: tt
                                    }, tt)))
                                  }), (0, Mt.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, Mt.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, Mt.jsx)("input", {
                                      value: gt,
                                      placeholder: "No name",
                                      onChange: tt => {
                                        Lt(tt.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, Mt.jsx)(sN, {
                                  synth: tt,
                                  onChange: Bt => {
                                    const kt = {
                                      ...tt,
                                      ...Bt
                                    };
                                    rt(kt);
                                    const St = {
                                        ...ft,
                                        voice: kt
                                      },
                                      Nt = performance.now();
                                    if (Nt - Ut.current >= qN) {
                                      Ut.current = Nt, it();
                                      const tt = (0, QN.g)(St).plan.blips[0];
                                      tt && (xt.current = lN((0, ZN.m)(kt), [{
                                        ...tt,
                                        atMs: 0
                                      }], dt))
                                    }
                                    window.clearTimeout(nt.current), nt.current = window.setTimeout((() => {
                                      Qt(Kt.current)
                                    }), AN)
                                  }
                                })]
                              }), (0, Mt.jsx)(yt, {
                                code: wt,
                                lang: "ts"
                              })]
                            })
                          }
                          var eN = Bt(8172);
                          const HN = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            vN = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            IN = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${vN}`, "g"), eN.m],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, eN.m]
                            ];

                          function GN(tt) {
                            return `${tt.pageId}#${tt.anchor}`
                          }
                          let RN, EN, tg;

                          function rg(tt) {
                            const rt = (0, Ft.k)(tt),
                              Bt = new Set;
                            for (const [, , kt] of rt.matchAll(Ft.h)) {
                              const tt = kt.startsWith("#") ? yr(kt) : null,
                                rt = tt ? GN({
                                  pageId: tt.page.id,
                                  anchor: tt.anchor
                                }) : null;
                              null !== rt && (RN || (RN = new Set(Or.flatMap((tt => Wr(tt.layout) ? br(tt).sections.map((rt => GN({
                                pageId: tt.id,
                                anchor: rt.heading.anchor
                              }))) : [])))), RN).has(rt) && Bt.add(rt)
                            }
                            for (const [, , kt] of rt.matchAll(HN)) {
                              const tt = rB(kt);
                              tt && Bt.add(GN(tt))
                            }
                            return Bt
                          }

                          function Bg(tt, rt) {
                            const Bt = new Set,
                              kt = function(tt) {
                                return tt.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(tt);
                            for (const [, St] of kt.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) Bt.add(St);
                            for (const [St, Nt] of IN)
                              for (const [, tt] of(0, eN.d)(kt, St, Nt)) rt.has(tt) && Bt.add(tt);
                            return Bt
                          }

                          function kg(tt, rt, Bt, kt) {
                            const St = tt.get(rt);
                            St ? !kt && St.some((tt => tt.pageId === Bt.pageId)) || St.push(Bt) : tt.set(rt, [Bt])
                          }
                          const Sg = /^[A-Za-z_$][\w$]*$/;

                          function Ng(tt) {
                            return Sg.test(tt.name) ? tt.name : "options"
                          }

                          function gg(tt, rt) {
                            const Bt = tt.params.map(Ng).join(", ");
                            return rt ? `${tt.name} = (${Bt}) => {\n\t\n}` : `api.${tt.name}(${Bt})`
                          }

                          function Lg(tt) {
                            let {
                              method: rt,
                              isCallback: Bt
                            } = tt;
                            return (0, Mt.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, Mt.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [Bt ? (0, Mt.jsxs)(Mt.Fragment, {
                                  children: [(0, Mt.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: rt.name
                                  }), (0, Mt.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, Mt.jsxs)(Mt.Fragment, {
                                  children: [(0, Mt.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, Mt.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: rt.name
                                  }), (0, Mt.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), rt.params.map(((tt, Bt) => (0, Mt.jsxs)(kt.Fragment, {
                                  children: [Bt > 0 && (0, Mt.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, Mt.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${rt.name}-${Ng(tt)}`,
                                    children: tt.name
                                  })]
                                }, tt.name))), (0, Mt.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: Bt ? ") => " : ")"
                                }), Bt && !rt.returns && (0, Mt.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), rt.returns && rt.returns.type && (0, Mt.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!Bt && (0, Mt.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, Mt.jsx)(WB, {
                                  type: rt.returns.type
                                })]
                              })]
                            })
                          }

                          function Yg(tt) {
                            let {
                              title: rt,
                              references: Bt
                            } = tt;
                            const St = (0, kt.useContext)(kB);
                            return (0, Mt.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, Mt.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: rt
                              }), Bt.map((tt => (0, Mt.jsx)(gt.d, {
                                to: pr(St, Pr(tt.pageId), tt.anchor),
                                children: tt.label
                              }, `${tt.pageId}#${tt.anchor}`)))]
                            })
                          }

                          function Dg(tt) {
                            var rt, Bt;
                            let {
                              pageId: kt,
                              anchor: St
                            } = tt;
                            const Nt = GN({
                                pageId: kt,
                                anchor: St
                              }),
                              gt = null !== (rt = function() {
                                if (!tg) {
                                  tg = new Map;
                                  const kt = new Set(Or.filter((tt => "callbacks" === tt.layout)).flatMap((tt => br(tt).sections.map((tt => tt.heading.text)))));
                                  for (const St of Or)
                                    if (("article" === St.layout || "snippets" === St.layout) && "codeApi" === St.section)
                                      for (const Nt of (0, Ft.w)(br(St)))
                                        for (const {
                                            code: gt
                                          }
                                          of(0, Ft.n)(Nt.blocks))
                                          for (const Lt of Bg(gt, kt)) {
                                            const kt = tB().get(Lt);
                                            if (kt) {
                                              var tt, rt, Bt;
                                              const gt = {
                                                pageId: St.id,
                                                anchor: null !== (tt = null === (rt = Nt.heading) || void 0 === rt ? void 0 : rt.anchor) && void 0 !== tt ? tt : "",
                                                label: null !== (Bt = St.navTitle) && void 0 !== Bt ? Bt : St.title
                                              };
                                              kg(tg, GN(kt), gt, !1)
                                            }
                                          }
                                }
                                return tg
                              }().get(Nt)) && void 0 !== rt ? rt : [],
                              Lt = null !== (Bt = function() {
                                if (!EN) {
                                  EN = new Map;
                                  const tt = Pr("changelog");
                                  for (const rt of br(tt).sections) {
                                    const Bt = new Set(rt.blocks.flatMap((tt => [...rg(tt)])));
                                    for (const kt of Bt) {
                                      const Bt = {
                                        pageId: tt.id,
                                        anchor: rt.heading.anchor,
                                        label: rt.heading.text
                                      };
                                      kg(EN, kt, Bt, !0)
                                    }
                                  }
                                }
                                return EN
                              }().get(Nt)) && void 0 !== Bt ? Bt : [];
                            return 0 === gt.length && 0 === Lt.length ? null : (0, Mt.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [gt.length > 0 && (0, Mt.jsx)(Yg, {
                                title: "Used in",
                                references: gt
                              }), Lt.length > 0 && (0, Mt.jsx)(Yg, {
                                title: "Changelog",
                                references: Lt
                              })]
                            })
                          }

                          function dg(tt) {
                            let {
                              method: rt,
                              pageId: Bt,
                              anchor: kt,
                              isCallback: St
                            } = tt;
                            const Nt = St ? void 0 : Ir().get(rt.name),
                              gt = rt.description.length > 0 || null === Nt || void 0 === Nt || !Nt.description ? rt.description : (0, Ft.z)(Nt.description);
                            return (0, Mt.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, Mt.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, Mt.jsx)(tk, {
                                  level: 2,
                                  text: rt.name,
                                  anchor: kt,
                                  className: "DocsCardTitle"
                                }), (0, Mt.jsx)(Zt, {
                                  text: gg(rt, St),
                                  label: St ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, Mt.jsx)(Lg, {
                                method: rt,
                                isCallback: St
                              }), Nt && null !== Nt.deprecation && (0, Mt.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, Mt.jsx)("strong", {
                                  children: "Deprecated"
                                }), Nt.deprecation && (0, Mt.jsxs)(Mt.Fragment, {
                                  children: [": ", (0, Mt.jsx)(UB, {
                                    text: (Lt = Nt.deprecation, (0, eN.q)(Lt, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, eN.l)("`\\w"), (tt => {
                                      let [rt] = tt;
                                      return tB().has(rt) ? `\`${rt}\`` : rt
                                    })))
                                  })]
                                })]
                              }), gt.length > 0 && (0, Mt.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, Mt.jsx)(Sk, {
                                  blocks: gt
                                })
                              }), rt.params.length > 0 && (0, Mt.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, Mt.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, Mt.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: rt.params.map((tt => (0, Mt.jsxs)("div", {
                                    id: `${rt.name}-${Ng(tt)}`,
                                    className: "DocsParam",
                                    children: [(0, Mt.jsxs)("dt", {
                                      children: [(0, Mt.jsx)("code", {
                                        className: "DocsParamName",
                                        children: tt.name
                                      }), (0, Mt.jsx)(WB, {
                                        type: tt.type
                                      })]
                                    }), tt.description && (0, Mt.jsx)("dd", {
                                      children: (0, Mt.jsx)(UB, {
                                        text: tt.description
                                      })
                                    })]
                                  }, tt.name)))
                                })]
                              }), rt.returns && (rt.returns.type || rt.returns.description.length > 0) && (0, Mt.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, Mt.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, Mt.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [rt.returns.type && (0, Mt.jsx)(WB, {
                                    type: rt.returns.type
                                  }), rt.returns.description.length > 0 && (0, Mt.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, Mt.jsx)(Sk, {
                                      blocks: rt.returns.description
                                    })
                                  })]
                                })]
                              }), (0, Mt.jsx)(Dg, {
                                pageId: Bt,
                                anchor: kt
                              })]
                            });
                            var Lt
                          }

                          function xg(tt) {
                            var rt;
                            return null !== tt.defaultValue && "undefined" !== tt.defaultValue ? tt.defaultValue : null !== (rt = tt.example) && void 0 !== rt ? rt : "value"
                          }

                          function ng(tt) {
                            let {
                              setting: rt,
                              pageId: Bt,
                              anchor: kt,
                              setterSnippet: St
                            } = tt;
                            const Nt = null === rt.defaultValue ? null : YB(rt.defaultValue);
                            return (0, Mt.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, Mt.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, Mt.jsx)(tk, {
                                  level: 2,
                                  text: rt.name,
                                  anchor: kt,
                                  className: "DocsCardTitle"
                                }), (0, Mt.jsx)(Zt, {
                                  text: St(rt.name, xg(rt)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, Mt.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, Mt.jsxs)("div", {
                                  children: [(0, Mt.jsx)("dt", {
                                    children: "Type"
                                  }), (0, Mt.jsx)("dd", {
                                    children: (0, Mt.jsx)(WB, {
                                      type: rt.type
                                    })
                                  })]
                                }), null !== rt.defaultValue && (0, Mt.jsxs)("div", {
                                  children: [(0, Mt.jsx)("dt", {
                                    children: "Default"
                                  }), (0, Mt.jsx)("dd", {
                                    children: (0, Mt.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [Nt && (0, Mt.jsx)(DB, {
                                        colour: Nt
                                      }), rt.defaultValue]
                                    })
                                  })]
                                }), null !== rt.example && (0, Mt.jsxs)("div", {
                                  children: [(0, Mt.jsx)("dt", {
                                    children: "Example"
                                  }), (0, Mt.jsx)("dd", {
                                    children: (0, Mt.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: rt.example
                                    })
                                  })]
                                })]
                              }), rt.description.length > 0 && (0, Mt.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, Mt.jsx)(Sk, {
                                  blocks: rt.description
                                })
                              }), (0, Mt.jsx)(Dg, {
                                pageId: Bt,
                                anchor: kt
                              })]
                            })
                          }

                          function Ug(tt) {
                            let {
                              section: rt
                            } = tt;
                            return (0, Mt.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, Mt.jsx)(tk, {
                                level: 2,
                                text: rt.heading.text,
                                anchor: rt.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, Mt.jsx)("div", {
                                className: "DocsProse",
                                children: (0, Mt.jsx)(Sk, {
                                  blocks: rt.blocks
                                })
                              })]
                            })
                          }

                          function Mg(tt) {
                            let {
                              section: rt
                            } = tt;
                            return (0, Mt.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, Mt.jsx)(tk, {
                                level: rt.heading.level,
                                text: rt.heading.text,
                                anchor: rt.heading.anchor
                              }), (0, Mt.jsx)(Sk, {
                                blocks: rt.blocks
                              })]
                            })
                          }
                          var ig = Bt(2329);

                          function Wg(tt) {
                            let {
                              action: rt,
                              detail: Bt
                            } = tt;
                            return (0, Mt.jsxs)("div", {
                              className: "DocsActionRow",
                              children: [rt, (0, Mt.jsx)("span", {
                                className: "DocsActionDetail",
                                children: Bt
                              })]
                            })
                          }

                          function fg(tt) {
                            let {
                              label: rt,
                              fileName: Bt,
                              detail: kt,
                              blob: St
                            } = tt;
                            return (0, Mt.jsx)(Wg, {
                              action: (0, Mt.jsxs)("button", {
                                type: "button",
                                className: "DocsActionButton",
                                onClick: () => {
                                  (0, ig.d)(St(), Bt)
                                },
                                "aria-label": `Download ${Bt}`,
                                children: [(0, Mt.jsx)(Wt, {
                                  name: "layers"
                                }), (0, Mt.jsx)("span", {
                                  children: rt
                                })]
                              }),
                              detail: (0, Mt.jsxs)(Mt.Fragment, {
                                children: [(0, Mt.jsx)("code", {
                                  className: "DocsInlineCode",
                                  children: Bt
                                }), kt && (0, Mt.jsx)("span", {
                                  children: kt
                                })]
                              })
                            })
                          }

                          function Kg(tt) {
                            let {
                              title: rt,
                              downloads: Bt
                            } = tt;
                            return (0, Mt.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, Mt.jsx)(tk, {
                                level: 2,
                                text: rt,
                                anchor: (0, Ft.t)(rt)
                              }), Bt.map((tt => (0, Mt.jsx)(fg, {
                                label: tt.name,
                                fileName: tt.fileName,
                                detail: tt.detail,
                                blob: tt.blob
                              }, tt.fileName)))]
                            })
                          }

                          function Zg() {
                            const [tt, rt] = (0, kt.useState)(null), [St, Nt] = (0, kt.useState)(!1);
                            return (0, kt.useEffect)((() => {
                              let tt = !1;
                              return Bt.e(173).then((() => Bt(43062))).then((Bt => {
                                const kt = Bt.getShaderKitDownloads();
                                tt || rt(kt)
                              })).catch((rt => {
                                console.error("Could not load the shader pack downloads", rt), tt || Nt(!0)
                              })), () => {
                                tt = !0
                              }
                            }), []), St ? (0, Mt.jsx)("p", {
                              className: "DocsEmpty",
                              children: "The downloads couldn't load. Reload the page to try again."
                            }) : tt ? (0, Mt.jsxs)("div", {
                              className: "DocsSections Layout-article",
                              children: [(0, Mt.jsx)(Kg, {
                                title: "Packs",
                                downloads: tt.packs
                              }), (0, Mt.jsx)(Kg, {
                                title: "Presets",
                                downloads: tt.presets
                              }), (0, Mt.jsx)(Kg, {
                                title: "API files",
                                downloads: tt.apiFiles
                              })]
                            }) : (0, Mt.jsx)("p", {
                              className: "DocsEmpty",
                              children: "Loading the downloads\u2026"
                            })
                          }
                          var Xg = Bt(8176);

                          function Qg() {
                            return (0, Mt.jsx)(Wg, {
                              action: (0, Mt.jsxs)(gt.d, {
                                className: "DocsActionButton",
                                to: Xg.V,
                                children: [(0, Mt.jsx)(Wt, {
                                  name: "sparkle"
                                }), (0, Mt.jsx)("span", {
                                  children: "Browse Shader Packs"
                                })]
                              }),
                              detail: "Try the packs other players have made."
                            })
                          }

                          function wg() {
                            const tt = ot(),
                              rt = (0, DS.d)(),
                              [Bt, St] = (0, kt.useState)(QS),
                              gt = (0, kt.useMemo)((() => tt.map((tt => tt.name))), [tt]),
                              {
                                filter: Lt,
                                setFilter: Yt,
                                targetName: Dt
                              } = XS(gt, et),
                              dt = Lt.trim().toLowerCase(),
                              xt = (0, kt.useMemo)((() => dt ? tt.filter((tt => [tt.name, tt.file, tt.blocks].some((tt => tt.toLowerCase().includes(dt))))) : tt), [tt, dt]);
                            return (0, Mt.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [(0, Mt.jsx)(fg, {
                                label: "Texture list",
                                fileName: "BLOCK_TEXTURES.md",
                                detail: "Every name below, its file and its blocks, as a table",
                                blob: () => new Blob([Jt], {
                                  type: "text/markdown"
                                })
                              }), (0, Mt.jsx)(dk, {
                                className: "DocsFilterBar",
                                value: Lt,
                                placeholder: `Search ${tt.length} textures or the blocks using them\u2026`,
                                label: "Search textures",
                                onChange: tt => {
                                  Yt(tt), St(QS)
                                },
                                count: dt ? {
                                  visible: xt.length,
                                  total: tt.length
                                } : null
                              }), (0, Mt.jsx)("div", {
                                className: "DocsCatalogueGrid DocsTextureGrid",
                                children: xt.slice(0, Bt).map((tt => {
                                  var Bt;
                                  const kt = null !== (Bt = null === rt || void 0 === rt ? void 0 : rt.getBlockTextureUrl(tt.file)) && void 0 !== Bt ? Bt : null;
                                  return (0, Mt.jsxs)("div", {
                                    id: et(tt.name),
                                    className: Nt()("DocsCatalogueTile", {
                                      Linked: tt.name === Dt
                                    }),
                                    children: [(0, Mt.jsx)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: kt && (0, Mt.jsx)(hS, {
                                        src: kt
                                      })
                                    }), (0, Mt.jsxs)("span", {
                                      className: "DocsCatalogueName",
                                      title: tt.name,
                                      children: [(0, Mt.jsx)("span", {
                                        className: "DocsTexturePrefix",
                                        children: At
                                      }), tt.name.slice(At.length)]
                                    }), (0, Mt.jsxs)("span", {
                                      className: "DocsTextureFile",
                                      children: [tt.file, tt.frames && ` (${tt.frames})`]
                                    }), tt.blocks && (0, Mt.jsx)("span", {
                                      className: "DocsTextureBlocks",
                                      children: tt.blocks
                                    }), (0, Mt.jsx)(Zt, {
                                      text: tt.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, tt.name)
                                }))
                              }), xt.length > Bt && (0, Mt.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  St(xt.length)
                                },
                                children: ["Show all ", xt.length]
                              }), 0 === xt.length && (0, Mt.jsx)("p", {
                                className: "DocsEmpty",
                                children: "No textures match."
                              })]
                            })
                          }

                          function hg(tt) {
                            let {
                              section: rt,
                              query: Bt
                            } = tt;
                            const {
                              intro: kt
                            } = Sr(rt);
                            return (0, Mt.jsxs)("section", {
                              className: "DocsWgslGroup",
                              children: [(0, Mt.jsxs)("div", {
                                className: "DocsProse DocsArticleSection",
                                children: [(0, Mt.jsx)(tk, {
                                  level: rt.heading.level,
                                  text: rt.heading.text,
                                  anchor: rt.heading.anchor
                                }), (!Bt || Nr("", kt, Bt)) && (0, Mt.jsx)(Sk, {
                                  blocks: kt
                                })]
                              }), gr(rt, Bt).map((tt => (0, Mt.jsxs)("article", {
                                className: "DocsCard DocsWgslCard",
                                children: [(0, Mt.jsx)(tk, {
                                  level: 3,
                                  text: tt.heading.text,
                                  anchor: tt.heading.anchor,
                                  className: "DocsCardTitle"
                                }), (0, Mt.jsx)("div", {
                                  className: "DocsProse DocsCardBody",
                                  children: (0, Mt.jsx)(Sk, {
                                    blocks: tt.blocks
                                  })
                                })]
                              }, tt.heading.anchor)))]
                            })
                          }
                          const Og = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections",
                            wgsl: "entries"
                          };

                          function jg(tt) {
                            var rt, Bt;
                            return null !== (rt = null === (Bt = tt.cardKind) || void 0 === Bt ? void 0 : Bt.many) && void 0 !== rt ? rt : Og[tt.layout]
                          }

                          function Pg(tt, rt, Bt) {
                            return "wgsl" !== tt.layout ? rt.length : rt.reduce(((tt, rt) => tt + gr(rt, Bt).length), 0)
                          }

                          function cg(tt) {
                            let {
                              page: rt,
                              section: Bt,
                              query: kt
                            } = tt;
                            if ("wgsl" === rt.layout) return (0, Mt.jsx)(hg, {
                              section: Bt,
                              query: kt
                            });
                            if ("methods" === rt.layout || "callbacks" === rt.layout) return (0, Mt.jsx)(dg, {
                              method: Mk(Bt),
                              pageId: rt.id,
                              anchor: Bt.heading.anchor,
                              isCallback: "callbacks" === rt.layout
                            });
                            if ("settings" === rt.layout) {
                              const tt = function(tt) {
                                const rt = {
                                  name: tt.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const kt of tt.blocks) {
                                  var Bt;
                                  if (Uk(kt)) continue;
                                  const tt = "paragraph" === kt.kind ? kt.text.match(ik) : null;
                                  if (!tt) {
                                    rt.description.push(kt);
                                    continue
                                  }
                                  const St = null !== (Bt = nk(tt[2])) && void 0 !== Bt ? Bt : tt[2];
                                  "Type" === tt[1] ? rt.type = St : "Default" === tt[1] ? rt.defaultValue = St : "" !== St && (rt.example = St)
                                }
                                return rt.type ? rt : null
                              }(Bt);
                              if (tt) return (0, Mt.jsx)(ng, {
                                setting: tt,
                                pageId: rt.id,
                                anchor: Bt.heading.anchor,
                                setterSnippet: rt.setterSnippet
                              })
                            }
                            return "snippets" === rt.layout ? (0, Mt.jsx)(Ug, {
                              section: Bt
                            }) : "changelog" === rt.layout ? (0, Mt.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, Mt.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, Mt.jsx)(tk, {
                                  level: 2,
                                  text: Bt.heading.text,
                                  anchor: Bt.heading.anchor
                                })
                              }), (0, Mt.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, Mt.jsx)(Sk, {
                                  blocks: Wk(Bt.blocks)
                                })
                              })]
                            }) : rt.gallery ? (0, Mt.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, Mt.jsx)(tk, {
                                level: Bt.heading.level,
                                text: Bt.heading.text,
                                anchor: Bt.heading.anchor
                              }), (0, Mt.jsx)(fS, {
                                kind: rt.gallery,
                                content: br(rt),
                                blocks: Bt.blocks
                              })]
                            }) : (0, Mt.jsx)(Mg, {
                              section: Bt
                            })
                          }

                          function bg(tt) {
                            var rt, Bt, St;
                            let {
                              page: Nt,
                              onTocChange: gt
                            } = tt;
                            const Lt = br(Nt),
                              [Yt, Dt] = (0, kt.useState)(""),
                              dt = "article" !== Nt.layout,
                              xt = Lk(Nt.gallery) ? Nt.gallery : null,
                              nt = null !== xt,
                              Ut = Yt.trim().toLowerCase(),
                              it = (0, kt.useRef)(null),
                              Wt = (0, kt.useCallback)((tt => {
                                var rt;
                                null === (rt = it.current) || void 0 === rt || rt.preview(tt)
                              }), []),
                              ft = (0, kt.useMemo)((() => {
                                if (!Nt.hasParticlePlayground) return [];
                                const tt = Xk(Lt.intro).find((tt => "names" === tt.kind && !tt.names.some((tt => null !== mk(tt.name)))));
                                return "names" === (null === tt || void 0 === tt ? void 0 : tt.kind) ? tt.names.map((tt => tt.name)) : []
                              }), [Nt, Lt]),
                              Kt = (0, kt.useMemo)((() => {
                                if (!Nt.hasTextPlayground) return [];
                                const tt = Lt.sections.flatMap((tt => tt.blocks.flatMap((tt => {
                                  var rt;
                                  return (null !== (rt = Zk(tt)) && void 0 !== rt ? rt : []).flatMap((tt => mB(tt.name) ? [tt.name] : []))
                                }))));
                                return [...new Set(tt)]
                              }), [Nt, Lt]),
                              Zt = (0, kt.useMemo)((() => Ut ? Lt.sections.filter((tt => Nr(tt.heading.text, tt.blocks, Ut))) : Lt.sections), [Lt, Ut]),
                              Xt = (0, kt.useMemo)((() => function(tt, rt) {
                                let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
                                return tt.hasTextureCatalogue ? [] : "wgsl" === tt.layout ? rt.flatMap((tt => {
                                  const rt = gr(tt, Bt).map((tt => ({
                                    anchor: tt.heading.anchor,
                                    text: tt.heading.text,
                                    level: 3
                                  })));
                                  return [{
                                    anchor: tt.heading.anchor,
                                    text: tt.heading.text,
                                    level: 2
                                  }, ...rt]
                                })) : "article" !== tt.layout ? rt.map((tt => ({
                                  anchor: tt.heading.anchor,
                                  text: tt.heading.text,
                                  level: 2
                                }))) : rt.flatMap((tt => {
                                  const rt = tt.blocks.flatMap((tt => "heading" === tt.kind && 3 === tt.level ? [{
                                    anchor: tt.anchor,
                                    text: tt.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: tt.heading.anchor,
                                    text: tt.heading.text,
                                    level: 2
                                  }, ...rt]
                                }))
                              }(Nt, Zt, Ut)), [Nt, Zt, Ut]),
                              Qt = Pg(Nt, Lt.sections, ""),
                              wt = null !== (rt = Nt.childPageIds) && void 0 !== rt ? rt : Nt.cardPageIds;
                            return (0, kt.useEffect)((() => {
                              gt(Xt)
                            }), [Xt, gt]), (0, Mt.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, Mt.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, Mt.jsxs)("h1", {
                                  className: "DocsPageTitle",
                                  children: [Lt.title || Nt.title, Nt.badge && (0, Mt.jsx)(QB, {
                                    label: Nt.badge.label,
                                    isTitle: !0
                                  })]
                                }), (0, Mt.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: null !== (Bt = null === (St = Nt.badge) || void 0 === St ? void 0 : St.note) && void 0 !== Bt ? Bt : Nt.summary
                                }), (0, Mt.jsx)(zS, {
                                  page: Nt
                                }), dt && (0, Mt.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, Mt.jsxs)("span", {
                                    children: [(0, Mt.jsx)("strong", {
                                      children: Qt
                                    }), " ", jg(Nt)]
                                  })
                                })]
                              }), "" === Nt.slug && (0, Mt.jsx)(ZS, {}), xt && (0, Mt.jsx)(OS, {
                                kind: xt
                              }, xt), Nt.hasParticlePlayground && (0, Mt.jsx)(BN, {
                                ref: it,
                                textures: ft
                              }), !nt && Lt.intro.length > 0 && (0, Mt.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: Nt.gallery ? (0, Mt.jsx)(dS.Provider, {
                                  value: Nt.hasParticlePlayground ? Wt : null,
                                  children: (0, Mt.jsx)(fS, {
                                    kind: Nt.gallery,
                                    content: Lt,
                                    blocks: Lt.intro
                                  })
                                }) : (0, Mt.jsx)(Sk, {
                                  blocks: Wk(Lt.intro)
                                })
                              }), Nt.hasShaderPackBrowse && (0, Mt.jsx)(Qg, {}), Nt.hasTextPlayground && (0, Mt.jsx)(KN, {
                                fontAwesomeIcons: Kt
                              }), Nt.hasVoicePlayground && (0, Mt.jsx)(oN, {}), wt && (0, Mt.jsx)(ZS, {
                                cards: wt.map((tt => ({
                                  pageId: tt
                                }))),
                                label: Nt.title
                              }), Nt.hasTextureCatalogue && (0, Mt.jsx)(wg, {}), Nt.hasShaderDownloads && (0, Mt.jsx)(Zg, {}), dt && (0, Mt.jsx)(dk, {
                                className: "DocsFilterBar",
                                value: Yt,
                                placeholder: `Filter ${Qt} ${jg(Nt)}\u2026`,
                                label: `Filter ${jg(Nt)}`,
                                onChange: Dt,
                                count: Ut ? {
                                  visible: Pg(Nt, Zt, Ut),
                                  total: Qt
                                } : null
                              }), !nt && !Nt.hasTextureCatalogue && (0, Mt.jsxs)("div", {
                                className: `DocsSections Layout-${Nt.layout}`,
                                children: [Zt.map((tt => (0, Mt.jsx)(cg, {
                                  page: Nt,
                                  section: tt,
                                  query: Ut
                                }, tt.heading.anchor))), Ut && 0 === Zt.length && (0, Mt.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", jg(Nt), " match \u201c", Yt, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const mg = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function yg(tt) {
                            let {
                              entry: rt,
                              isActive: Bt,
                              onNavigate: kt,
                              label: St,
                              children: gt
                            } = tt;
                            return (0, Mt.jsx)("a", {
                              href: `#${rt.anchor}`,
                              "aria-label": St,
                              className: Nt()(`Level${rt.level}`, {
                                Active: Bt
                              }),
                              "aria-current": Bt ? "location" : void 0,
                              onClick: tt => {
                                tt.preventDefault(), kt(rt.anchor)
                              },
                              children: gt
                            })
                          }

                          function Fg(tt) {
                            let {
                              toc: rt,
                              activeAnchor: Bt,
                              onNavigate: St
                            } = tt;
                            const gt = Math.max(0, rt.findIndex((tt => tt.anchor === Bt))),
                              Lt = (0, kt.useRef)(null),
                              Yt = (0, kt.useRef)(!1);
                            (0, kt.useEffect)((() => {
                              var tt, Bt;
                              const kt = null === (tt = Lt.current) || void 0 === tt ? void 0 : tt.closest(".DocsToc"),
                                St = null === (Bt = Lt.current) || void 0 === Bt ? void 0 : Bt.querySelector(".DocsTimelineNotch.Active");
                              if (!kt || !St) return;
                              let Nt = 0;
                              if (gt === rt.length - 1) Nt = kt.scrollHeight;
                              else if (gt > 0) {
                                const tt = kt.getBoundingClientRect(),
                                  rt = St.getBoundingClientRect();
                                Nt = kt.scrollTop + rt.top + rt.height / 2 - (tt.top + kt.clientHeight / 2)
                              }
                              kt.scrollTo({
                                top: Nt,
                                behavior: Yt.current ? "smooth" : "auto"
                              }), Yt.current = !0
                            }), [gt, rt.length]);
                            const Dt = [];
                            return rt.forEach(((tt, rt) => {
                              var Bt, kt, St;
                              const Nt = function(tt) {
                                  const rt = tt.trim().match(mg);
                                  return rt ? {
                                    day: rt[1],
                                    month: `${rt[2]} ${rt[3]}`
                                  } : null
                                }(tt.text),
                                gt = null !== (Bt = null === Nt || void 0 === Nt ? void 0 : Nt.month) && void 0 !== Bt ? Bt : null;
                              null !== gt && (null === (kt = Dt.at(-1)) || void 0 === kt ? void 0 : kt.month) === gt || Dt.push({
                                month: gt,
                                entries: []
                              }), Dt.at(-1).entries.push({
                                entry: tt,
                                day: null !== (St = null === Nt || void 0 === Nt ? void 0 : Nt.day) && void 0 !== St ? St : null,
                                index: rt
                              })
                            })), (0, Mt.jsx)("ol", {
                              ref: Lt,
                              className: "DocsTimeline",
                              children: Dt.map((tt => {
                                let {
                                  month: rt,
                                  entries: Bt
                                } = tt;
                                return (0, Mt.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [rt && (0, Mt.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: rt
                                  }), (0, Mt.jsx)("ol", {
                                    children: Bt.map((tt => {
                                      let {
                                        entry: rt,
                                        day: Bt,
                                        index: kt
                                      } = tt;
                                      return (0, Mt.jsx)("li", {
                                        className: Nt()("DocsTimelineNotch", {
                                          Passed: kt < gt,
                                          Active: kt === gt
                                        }),
                                        children: (0, Mt.jsx)(yg, {
                                          entry: rt,
                                          isActive: kt === gt,
                                          onNavigate: St,
                                          label: rt.text,
                                          children: (0, Mt.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== Bt && void 0 !== Bt ? Bt : rt.text
                                          })
                                        })
                                      }, rt.anchor)
                                    }))
                                  })]
                                }, Bt[0].entry.anchor)
                              }))
                            })
                          }

                          function pg(tt) {
                            let {
                              isChangelog: rt,
                              toc: Bt,
                              activeAnchor: kt,
                              onNavigate: St
                            } = tt;
                            return 0 === Bt.length ? null : (0, Mt.jsxs)(Mt.Fragment, {
                              children: [(0, Mt.jsx)("div", {
                                className: "DocsTocTitle",
                                children: rt ? "Updates" : "On this page"
                              }), rt ? (0, Mt.jsx)(Fg, {
                                toc: Bt,
                                activeAnchor: kt,
                                onNavigate: St
                              }) : (0, Mt.jsx)("ul", {
                                children: Bt.map((tt => (0, Mt.jsx)("li", {
                                  children: (0, Mt.jsx)(yg, {
                                    entry: tt,
                                    isActive: tt.anchor === kt,
                                    onNavigate: St,
                                    children: tt.text.replace(/`/g, "")
                                  })
                                }, tt.anchor)))
                              })]
                            })
                          }
                          const ag = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section",
                              wgsl: "Section"
                            },
                            sg = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            Cg = 20,
                            Vg = 10,
                            Tg = 40,
                            ug = 120,
                            Jg = new Map;

                          function Ag(tt) {
                            if (tt.hasTextureCatalogue) return ot().map((rt => ({
                              page: tt,
                              anchor: et(rt.name),
                              title: rt.name,
                              kind: "Texture",
                              text: rt.blocks,
                              listedUnder: tt.title
                            })));
                            const rt = tt.gallery;
                            if (!rt) return [];
                            if (Lk(rt)) return function(tt) {
                              return Dk(tt).entries.map((tt => tt.name))
                            }(rt).map((Bt => ({
                              page: tt,
                              anchor: wk(rt, Bt),
                              title: Bt,
                              kind: sg[rt],
                              text: "",
                              listedUnder: tt.title
                            })));
                            const Bt = br(tt);
                            return (0, Ft.w)(Bt).flatMap((kt => {
                              const St = kt.heading ? `${tt.title} \u203a ${kt.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : tt.title;
                              return Ok(rt, Bt, kt.blocks).flatMap((Bt => "names" !== Bt.kind ? [] : Bt.names.map((kt => {
                                const Nt = Bt.isSongs ? "Song" : sg[rt];
                                return {
                                  page: tt,
                                  anchor: kt.anchor,
                                  title: kt.name,
                                  kind: Nt,
                                  text: "",
                                  listedUnder: St
                                }
                              }))))
                            }))
                          }

                          function qg(tt) {
                            return tt.filter((tt => "paragraph" === tt.kind)).map(Ft.k).join(" ").replace(/[`*]/g, "")
                          }

                          function zg(tt) {
                            return br(tt).sections.flatMap((rt => Sr(rt).cards.map((rt => {
                              var Bt, kt;
                              return {
                                page: tt,
                                anchor: rt.heading.anchor,
                                title: rt.heading.text,
                                kind: null !== (Bt = null === (kt = tt.cardKind) || void 0 === kt ? void 0 : kt.one) && void 0 !== Bt ? Bt : "Section",
                                text: qg(rt.blocks)
                              }
                            }))))
                          }

                          function lg(tt, rt, Bt) {
                            const kt = tt.title.toLowerCase();
                            let St = 0;
                            if (kt === rt) St = 100;
                            else if (kt.startsWith(rt)) St = 80;
                            else if (kt.includes(rt)) St = 60;
                            else if (Bt.every((tt => kt.includes(tt)))) St = 45;
                            else {
                              if (!tt.text.toLowerCase().includes(rt)) return 0;
                              St = 20
                            }
                            return St - Math.min(kt.length / 10, 9) + ("Page" === tt.kind ? 8 : "Method" === tt.kind ? 3 : 0) - (tt.listedUnder ? Cg : 0)
                          }

                          function og(tt, rt) {
                            const Bt = tt.toLowerCase().indexOf(rt),
                              kt = Math.max(0, Bt - ug / 3);
                            return `${kt>0?"\u2026":""}${tt.slice(kt,kt+ug)}${kt+ug<tt.length?"\u2026":""}`
                          }

                          function eg(tt) {
                            let {
                              text: rt,
                              query: Bt
                            } = tt;
                            const kt = Bt ? rt.toLowerCase().indexOf(Bt) : -1;
                            return -1 === kt ? (0, Mt.jsx)(Mt.Fragment, {
                              children: rt
                            }) : (0, Mt.jsxs)(Mt.Fragment, {
                              children: [rt.slice(0, kt), (0, Mt.jsx)("mark", {
                                children: rt.slice(kt, kt + Bt.length)
                              }), rt.slice(kt + Bt.length)]
                            })
                          }

                          function Hg(tt) {
                            let {
                              basePath: rt,
                              section: Bt,
                              onClose: St
                            } = tt;
                            const gt = (0, Lt.r)(),
                              [Yt, Dt] = (0, kt.useState)(""),
                              [dt, xt] = (0, kt.useState)(0),
                              nt = (0, kt.useRef)(null),
                              Ut = (0, kt.useRef)(null),
                              it = Yt.trim().toLowerCase(),
                              ft = (0, kt.useMemo)((() => {
                                const tt = function(tt) {
                                  let rt = Jg.get(tt);
                                  rt || (rt = Or.filter((rt => rt.section === tt)).flatMap((tt => {
                                    const rt = br(tt),
                                      Bt = {
                                        page: tt,
                                        anchor: "",
                                        title: tt.title,
                                        kind: "Page",
                                        text: tt.summary
                                      };
                                    if (tt.hasTextureCatalogue) return [Bt, ...Ag(tt)];
                                    if ("wgsl" === tt.layout) return [Bt, ...rt.sections.map((rt => ({
                                      page: tt,
                                      anchor: rt.heading.anchor,
                                      title: rt.heading.text,
                                      kind: "Section",
                                      text: ""
                                    }))), ...zg(tt)];
                                    const kt = rt.sections.flatMap((rt => {
                                      const Bt = {
                                          page: tt,
                                          anchor: rt.heading.anchor,
                                          title: rt.heading.text.replace(/`/g, ""),
                                          kind: ag[tt.layout],
                                          text: qg(rt.blocks)
                                        },
                                        kt = rt.blocks.flatMap((rt => "article" === tt.layout && "heading" === rt.kind && 3 === rt.level ? [{
                                          page: tt,
                                          anchor: rt.anchor,
                                          title: rt.text.replace(/`/g, ""),
                                          kind: "Section",
                                          text: Bt.title
                                        }] : []));
                                      return [Bt, ...kt]
                                    }));
                                    return [Bt, ...kt, ...Ag(tt)]
                                  })), Jg.set(tt, rt));
                                  return rt
                                }(Bt);
                                if (!it) return tt.filter((tt => "Page" === tt.kind));
                                const rt = it.split(/\s+/);
                                let kt = 0;
                                return tt.map((tt => ({
                                  entry: tt,
                                  score: lg(tt, it, rt)
                                }))).filter((tt => tt.score > 0)).sort(((tt, rt) => rt.score - tt.score)).filter((tt => !tt.entry.listedUnder || (kt++, kt <= Vg))).slice(0, Tg).map((tt => tt.entry))
                              }), [it, Bt]);
                            (0, kt.useEffect)((() => {
                              xt(0)
                            }), [it]), (0, kt.useEffect)((() => {
                              const tt = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === tt || void 0 === tt || tt.focus()
                              }
                            }), []), (0, kt.useEffect)((() => {
                              var tt, rt;
                              null === (tt = nt.current) || void 0 === tt || null === (rt = tt.querySelector(".Active")) || void 0 === rt || rt.scrollIntoView({
                                block: "nearest"
                              })
                            }), [dt]);
                            const Kt = tt => {
                              gt(pr(rt, tt.page, tt.anchor)), St()
                            };
                            return (0, Mt.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: tt => {
                                tt.target === tt.currentTarget && St()
                              },
                              children: (0, Mt.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: tt => {
                                  tt.target !== Ut.current && tt.preventDefault()
                                },
                                onKeyDown: tt => {
                                  if ("Escape" === tt.key) St();
                                  else if ("Tab" === tt.key) {
                                    var rt;
                                    tt.preventDefault(), null === (rt = Ut.current) || void 0 === rt || rt.focus()
                                  }
                                },
                                children: [(0, Mt.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, Mt.jsx)(Wt, {
                                    name: "magnifying-glass"
                                  }), (0, Mt.jsx)("input", {
                                    ref: Ut,
                                    autoFocus: !0,
                                    value: Yt,
                                    placeholder: uS[Bt].searchPlaceholder,
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": ft.length > 0 ? `DocsSearchResult-${dt}` : void 0,
                                    onChange: tt => {
                                      Dt(tt.target.value)
                                    },
                                    onKeyDown: tt => {
                                      if ("ArrowDown" === tt.key || "ArrowUp" === tt.key) {
                                        tt.preventDefault();
                                        const rt = "ArrowDown" === tt.key ? 1 : -1;
                                        xt((dt + rt + ft.length) % Math.max(ft.length, 1))
                                      } else "Enter" === tt.key && ft[dt] && Kt(ft[dt])
                                    }
                                  }), (0, Mt.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, Mt.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: nt,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!it && (0, Mt.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), ft.map(((tt, rt) => {
                                    var Bt;
                                    return (0, Mt.jsxs)("li", {
                                      id: `DocsSearchResult-${rt}`,
                                      role: "option",
                                      "aria-selected": rt === dt,
                                      className: Nt()("DocsSearchResult", {
                                        Active: rt === dt
                                      }),
                                      onMouseMove: () => {
                                        xt(rt)
                                      },
                                      onClick: () => {
                                        Kt(tt)
                                      },
                                      children: [(0, Mt.jsx)(Wt, {
                                        name: tt.page.icon
                                      }), (0, Mt.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, Mt.jsxs)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: [(0, Mt.jsx)(eg, {
                                            text: tt.title,
                                            query: it
                                          }), "Page" === tt.kind && tt.page.badge && (0, Mt.jsx)(QB, {
                                            label: tt.page.badge.label
                                          })]
                                        }), tt.text && (0, Mt.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, Mt.jsx)(eg, {
                                            text: og(tt.text, it),
                                            query: it
                                          })
                                        })]
                                      }), (0, Mt.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === tt.kind ? "Page" : null !== (Bt = tt.listedUnder) && void 0 !== Bt ? Bt : `${tt.kind} \xb7 ${tt.page.title}`
                                      })]
                                    }, `${tt.page.id}#${tt.anchor}`)
                                  })), it && 0 === ft.length && (0, Mt.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", Yt, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function vg(tt, rt) {
                            if (rt < 10) return `${tt.toFixed(1)}s`;
                            const Bt = Math.floor(tt);
                            return `${Math.floor(Bt/60)}:${String(Bt%60).padStart(2,"0")}`
                          }

                          function Ig() {
                            const tt = BS((tt => tt.track)),
                              rt = BS((tt => tt.volume)),
                              [Bt, St] = (0, kt.useState)(0),
                              gt = (0, kt.useRef)(ek);
                            if ((0, kt.useEffect)((() => {
                                if (!tt) return;
                                if (St(gS()), "playing" !== tt.status) return;
                                let rt = 0;
                                const Bt = () => {
                                  St(gS()), rt = requestAnimationFrame(Bt)
                                };
                                return rt = requestAnimationFrame(Bt), () => {
                                  cancelAnimationFrame(rt)
                                }
                              }), [tt]), !tt) return null;
                            const Lt = "paused" !== tt.status,
                              Yt = Math.min(Bt, tt.duration);
                            return (0, Mt.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, Mt.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, Mt.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": Lt ? `Pause ${tt.name}` : `Play ${tt.name}`,
                                  onClick: NS,
                                  children: (0, Mt.jsx)(Wt, {
                                    name: Lt ? "pause" : "play"
                                  })
                                }), (0, Mt.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, Mt.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, Mt.jsx)("code", {
                                      children: tt.name
                                    }), (0, Mt.jsx)("span", {
                                      children: tt.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, Mt.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, Mt.jsx)("span", {
                                      children: vg(Yt, tt.duration)
                                    }), (0, Mt.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: tt.duration || 1,
                                      step: .01,
                                      value: Yt,
                                      disabled: 0 === tt.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${vg(Yt,tt.duration)} of ${vg(tt.duration,tt.duration)}`,
                                      onChange: tt => {
                                        const rt = Number(tt.target.value);
                                        ! function(tt) {
                                          var rt;
                                          Rk = tt, null === (rt = Ik) || void 0 === rt || rt.seek(tt)
                                        }(rt), St(rt)
                                      }
                                    }), (0, Mt.jsx)("span", {
                                      children: tt.duration > 0 ? vg(tt.duration, tt.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, Mt.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, Mt.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === rt ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === rt ? LS(gt.current) : (gt.current = rt, LS(0))
                                    },
                                    children: (0, Mt.jsx)(Wt, {
                                      name: "volume",
                                      className: Nt()({
                                        Muted: 0 === rt
                                      })
                                    })
                                  }), (0, Mt.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: rt,
                                    "aria-label": "Volume",
                                    onChange: tt => {
                                      LS(Number(tt.target.value))
                                    }
                                  })]
                                }), (0, Mt.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var rt;
                                    null === (rt = document.querySelector(`[data-docs-track="${CSS.escape(Hk(tt.name,tt.isSong))}"]`)) || void 0 === rt || rt.focus(), YS()
                                  },
                                  children: (0, Mt.jsx)(Wt, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var Gg = Bt(31);
                          const Rg = "docsTheme",
                            Eg = window.matchMedia("(prefers-color-scheme: light)");

                          function tL(tt) {
                            let {
                              theme: rt,
                              onChange: Bt
                            } = tt;
                            const kt = "dark" === rt ? "light" : "dark";
                            return (0, Mt.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${kt} theme`,
                              title: `Switch to ${kt} theme`,
                              onClick: () => {
                                Bt(kt)
                              },
                              children: (0, Mt.jsx)(Wt, {
                                name: "dark" === rt ? "moon" : "sun"
                              })
                            })
                          }
                          const rL = "https://github.com/Bloxdy/code-api",
                            BL = "https://discord.gg/playbloxd",
                            kL = 180,
                            SL = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function NL(tt) {
                            let {
                              basePath: rt,
                              activePage: Bt,
                              embedded: kt,
                              onNavigate: St
                            } = tt;
                            return (0, Mt.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: JS(Bt.section, kt).map((tt => (0, Mt.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, Mt.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: tt.title
                                }), tt.links.map((tt => {
                                  var kt;
                                  let {
                                    pageId: Lt,
                                    label: Yt
                                  } = tt;
                                  const Dt = Pr(Lt);
                                  return (0, Mt.jsxs)(gt.d, {
                                    to: pr(rt, Dt),
                                    className: Nt()("DocsNavLink", {
                                      Active: Dt.id === Bt.id
                                    }),
                                    "aria-current": Dt.id === Bt.id ? "page" : void 0,
                                    onClick: St,
                                    children: [(0, Mt.jsx)(Wt, {
                                      name: Dt.icon
                                    }), (0, Mt.jsxs)("span", {
                                      children: [null !== (kt = null !== Yt && void 0 !== Yt ? Yt : Dt.navTitle) && void 0 !== kt ? kt : Dt.title, Dt.badge && (0, Mt.jsx)(QB, {
                                        label: Dt.badge.label
                                      })]
                                    })]
                                  }, Dt.id)
                                }))]
                              }, tt.key)))
                            })
                          }

                          function gL(tt) {
                            let {
                              basePath: rt,
                              page: Bt
                            } = tt;
                            const kt = (St = Bt.section, jr.filter((tt => tt.section === St)).flatMap((tt => tt.pageIds)));
                            var St;
                            const Nt = kt.indexOf(Bt.id),
                              Lt = Nt > 0 ? Pr(kt[Nt - 1]) : null,
                              Yt = Nt < kt.length - 1 ? Pr(kt[Nt + 1]) : null;
                            return (0, Mt.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [Lt ? (0, Mt.jsxs)(gt.d, {
                                className: "DocsPagerLink Previous",
                                to: pr(rt, Lt),
                                children: [(0, Mt.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, Mt.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: Lt.title
                                })]
                              }) : (0, Mt.jsx)("span", {}), Yt && (0, Mt.jsxs)(gt.d, {
                                className: "DocsPagerLink Next",
                                to: pr(rt, Yt),
                                children: [(0, Mt.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, Mt.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: Yt.title
                                })]
                              })]
                            })
                          }

                          function LL(tt) {
                            let {
                              basePath: rt,
                              embedded: Bt = !1
                            } = tt;
                            const {
                              pageSlug: St = "",
                              subPageSlug: Dt
                            } = (0, Lt.x)(), dt = (0, Lt.q)(), xt = (0, Lt.r)(), nt = (Ut = Dt ? `${St}/${Dt}` : St, Or.find((tt => tt.slug === Ut)));
                            var Ut;
                            const [it, ft] = function() {
                              const [tt, rt] = (0, kt.useState)((() => {
                                const tt = Gg.i.getItem(Rg);
                                return "dark" === tt || "light" === tt ? tt : null
                              })), [Bt, St] = (0, kt.useState)(Eg.matches ? "light" : "dark");
                              return (0, kt.useEffect)((() => {
                                const tt = () => {
                                  St(Eg.matches ? "light" : "dark")
                                };
                                return Eg.addEventListener("change", tt), () => {
                                  Eg.removeEventListener("change", tt)
                                }
                              }), []), [null !== tt && void 0 !== tt ? tt : Bt, tt => {
                                Gg.i.setItem(Rg, tt), rt(tt)
                              }]
                            }(), [Kt, Zt] = (0, kt.useState)(null), [Xt, Qt] = (0, kt.useState)(!1), [wt, ht] = (0, kt.useState)(!1), [Ot, jt] = (0, kt.useState)([]), Pt = function(tt, rt) {
                              const [Bt, St] = (0, kt.useState)("");
                              return (0, kt.useEffect)((() => {
                                if (!rt) return;
                                let Bt = 0;
                                const kt = () => {
                                    var kt, Nt;
                                    Bt = 0;
                                    const gt = rt.getBoundingClientRect().top + kL;
                                    let Lt = null !== (kt = null === (Nt = tt[0]) || void 0 === Nt ? void 0 : Nt.anchor) && void 0 !== kt ? kt : "";
                                    for (const rt of tt) {
                                      const tt = document.getElementById(rt.anchor);
                                      tt && tt.getBoundingClientRect().top <= gt && (Lt = rt.anchor)
                                    }
                                    rt.scrollTop + rt.clientHeight >= rt.scrollHeight - 2 && rt.scrollTop > 0 && tt.length > 0 && (Lt = tt[tt.length - 1].anchor), St(Lt)
                                  },
                                  Nt = () => {
                                    Bt || (Bt = requestAnimationFrame(kt))
                                  };
                                return kt(), rt.addEventListener("scroll", Nt, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(Bt), rt.removeEventListener("scroll", Nt)
                                }
                              }), [tt, rt]), Bt
                            }(Ot, Kt), ct = "" === St && dt.hash ? function(tt) {
                              const rt = (0, Ft.p)(tt);
                              if (mr(Pr("welcome"), rt)) return null;
                              const Bt = Object.hasOwn(Fr, rt) ? Fr[rt] : null;
                              if (Bt) return {
                                page: Pr(Bt.pageId),
                                anchor: Bt.anchor
                              };
                              const kt = Pr("readme");
                              return mr(kt, rt) ? {
                                page: kt,
                                anchor: rt
                              } : yr(`#${rt}`)
                            }(dt.hash) : null;
                            (0, kt.useEffect)((() => (Yt.e.set({
                              musicOnFromPage: !1
                            }), () => {
                              Yt.e.set({
                                musicOnFromPage: !0
                              }), YS()
                            })), []), (0, kt.useEffect)((() => {
                              const tt = tt => {
                                const rt = tt.target;
                                if (rt.closest(".DocsTextDialog")) return;
                                const Bt = rt.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(rt.tagName);
                                "k" === tt.key && (tt.metaKey || tt.ctrlKey) || "/" === tt.key && !Bt ? (tt.preventDefault(), ht(!0)) : "Escape" === tt.key && Qt(!1)
                              };
                              return window.addEventListener("keydown", tt), () => {
                                window.removeEventListener("keydown", tt)
                              }
                            }), []);
                            const bt = (0, kt.useRef)(null);
                            (0, kt.useLayoutEffect)((() => {
                              var tt, rt;
                              if (!Kt) return;
                              const Bt = bt.current === dt.pathname;
                              bt.current = dt.pathname;
                              const kt = (0, Ft.p)(dt.hash),
                                St = kt ? document.getElementById(kt) : null;
                              if (null === (tt = Kt.querySelector(".DocsTargeted")) || void 0 === tt || tt.classList.remove("DocsTargeted"), null === St || void 0 === St || null === (rt = St.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === rt || rt.classList.add("DocsTargeted"), St) {
                                var Nt;
                                const tt = St.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (Nt = St.closest(".DocsChangelogEntry")) && void 0 !== Nt ? Nt : St).scrollIntoView({
                                  block: tt ? "center" : "start",
                                  behavior: Bt ? "smooth" : "auto"
                                })
                              } else Bt || Kt.scrollTo({
                                top: 0
                              })
                            }), [Kt, dt.pathname, dt.hash, dt.key]);
                            const mt = (0, kt.useCallback)((() => {
                                Qt(!1)
                              }), []),
                              yt = (0, kt.useCallback)((tt => {
                                xt({
                                  hash: tt
                                })
                              }), [xt]);
                            if (ct) return (0, Mt.jsx)(Lt.c, {
                              replace: !0,
                              to: pr(rt, ct.page, ct.anchor)
                            });
                            if (!nt) return (0, Mt.jsx)(Lt.c, {
                              replace: !0,
                              to: rt
                            });
                            const pt = Bt ? "div" : "main",
                              st = uS[nt.section];
                            return (0, Mt.jsx)(kB.Provider, {
                              value: rt,
                              children: (0, Mt.jsx)(NB.Provider, {
                                value: Kt,
                                children: (0, Mt.jsxs)("div", {
                                  ref: Zt,
                                  className: Nt()("DocsSite", {
                                    Embedded: Bt,
                                    NavOpen: Xt
                                  }),
                                  "data-theme": it,
                                  children: [(0, Mt.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, Mt.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": Xt ? "Close menu" : "Open menu",
                                      "aria-expanded": Xt,
                                      onClick: () => {
                                        Qt(!Xt)
                                      },
                                      children: (0, Mt.jsx)(Wt, {
                                        name: Xt ? "cross" : "menu"
                                      })
                                    }), (0, Mt.jsxs)(gt.d, {
                                      to: pr(rt, Pr(st.landingPageId)),
                                      className: "DocsBrand",
                                      children: [(0, Mt.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, Mt.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, Mt.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: st.name
                                      })]
                                    }), (0, Mt.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        ht(!0)
                                      },
                                      children: [(0, Mt.jsx)(Wt, {
                                        name: "magnifying-glass"
                                      }), (0, Mt.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, Mt.jsxs)("kbd", {
                                        children: [SL ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, Mt.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, Mt.jsxs)("a", {
                                        href: BL,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, Mt.jsx)(Wt, {
                                          name: "discord"
                                        }), (0, Mt.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), "codeApi" === nt.section && (0, Mt.jsxs)("a", {
                                        href: rL,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, Mt.jsx)(Wt, {
                                          name: "external-link"
                                        }), (0, Mt.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !Bt && (0, Mt.jsxs)(gt.d, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, Mt.jsx)(Wt, {
                                          name: "play"
                                        }), (0, Mt.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, Mt.jsx)(tL, {
                                        theme: it,
                                        onChange: ft
                                      })]
                                    })]
                                  }), (0, Mt.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, Mt.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, Mt.jsx)(NL, {
                                        basePath: rt,
                                        activePage: nt,
                                        embedded: Bt,
                                        onNavigate: mt
                                      })
                                    }), (0, Mt.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: mt
                                    }), (0, Mt.jsxs)(pt, {
                                      className: "DocsMain",
                                      children: [(0, Mt.jsx)(SB.Provider, {
                                        value: nt.section,
                                        children: (0, Mt.jsx)(bg, {
                                          page: nt,
                                          onTocChange: jt
                                        }, nt.id)
                                      }), (0, Mt.jsx)(gL, {
                                        basePath: rt,
                                        page: nt
                                      })]
                                    }), (0, Mt.jsx)("aside", {
                                      className: Nt()("DocsToc", {
                                        Timeline: "changelog" === nt.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, Mt.jsx)(pg, {
                                        isChangelog: "changelog" === nt.layout,
                                        toc: Ot,
                                        activeAnchor: Pt,
                                        onNavigate: yt
                                      })
                                    })]
                                  }), (0, Mt.jsx)(Ig, {}), wt && (0, Mt.jsx)(Hg, {
                                    basePath: rt,
                                    section: nt.section,
                                    onClose: () => {
                                      ht(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 8176: (tt, rt, Bt) => {
                          Bt.d(rt, {
                            C: () => bt,
                            E: () => xt,
                            H: () => yt,
                            L: () => Wt,
                            P: () => Jt,
                            S: () => Tt,
                            V: () => gt,
                            Y: () => ut,
                            _: () => Dt,
                            bb: () => Lt,
                            d: () => Yt,
                            eb: () => Ct,
                            f: () => Zt,
                            gb: () => Vt,
                            h: () => Pt,
                            j: () => ft,
                            k: () => Ut,
                            kb: () => Xt,
                            m: () => nt,
                            n: () => Ft,
                            nb: () => mt,
                            o: () => Mt,
                            s: () => pt,
                            u: () => At,
                            v: () => it,
                            y: () => Kt
                          });
                          var kt = Bt(8179),
                            St = Bt(459),
                            Nt = Bt(7181);
                          const gt = "/shader-packs",
                            Lt = `${gt}/publish`,
                            Yt = "/docs/shaders";

                          function Dt(tt) {
                            return `${gt}/${encodeURIComponent(tt)}`
                          }
                          let dt = null;

                          function xt(tt) {
                            dt = {
                              path: tt,
                              onPauseMenu: arguments.length > 1 && void 0 !== arguments[1] && arguments[1]
                            }
                          }

                          function nt() {
                            return dt
                          }

                          function Ut() {
                            dt = null
                          }

                          function Mt(tt) {
                            return tt.playerHasRank("developer") || tt.playerHasRank("admin")
                          }
                          const it = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
                            Wt = {
                              terrain: "shaderPackListing:filterTerrain",
                              water: "shaderPackListing:filterWater",
                              models: "shaderPackListing:filterModels",
                              sky: "shaderPackListing:filterSky",
                              sunShadows: "shaderPackListing:filterShadows",
                              strict: "shaderPackListing:filterAllGames"
                            };

                          function ft(tt, rt) {
                            return tt.withFeatures.includes(rt) ? "with" : tt.withoutFeatures.includes(rt) ? "without" : null
                          }

                          function Kt(tt) {
                            return null === tt ? "with" : "with" === tt ? "without" : null
                          }

                          function Zt(tt) {
                            return "with" === tt ? "only" : null === tt ? "include" : void 0
                          }

                          function Xt(tt, rt) {
                            const Bt = ft(tt, rt),
                              kt = tt => tt.filter((tt => tt !== rt));
                            return {
                              withFeatures: null === Bt ? [...tt.withFeatures, rt] : kt(tt.withFeatures),
                              withoutFeatures: "with" === Bt ? [...tt.withoutFeatures, rt] : kt(tt.withoutFeatures)
                            }
                          }
                          const Qt = "section",
                            wt = "sort",
                            ht = "filters",
                            Ot = "q",
                            jt = "banned",
                            Pt = "popular",
                            ct = "strict";

                          function bt(tt) {
                            var rt, Bt, St;
                            const gt = tt.get(Qt),
                              Lt = (null !== (rt = tt.get(ht)) && void 0 !== rt ? rt : ct).split(","),
                              Yt = tt.get(jt);
                            return {
                              section: "favourites" === gt || "mine" === gt ? gt : "explore",
                              sort: null !== (Bt = kt.C.find((rt => rt === tt.get(wt)))) && void 0 !== Bt ? Bt : Pt,
                              withFeatures: it.filter((tt => Lt.includes(tt) && !Lt.includes(`-${tt}`))),
                              withoutFeatures: it.filter((tt => Lt.includes(`-${tt}`))),
                              searchQuery: (null === (St = tt.get(Ot)) || void 0 === St ? void 0 : St.slice(0, kt.Q)) || null,
                              pageNumber: (0, Nt.i)(tt.get(Nt.e)),
                              banned: "only" === Yt ? "with" : "include" === Yt ? null : "without"
                            }
                          }

                          function mt(tt, rt) {
                            var Bt;
                            const kt = st(rt);
                            (0, Nt.j)(tt, Qt, "explore" === rt.section ? null : rt.section), (0, Nt.j)(tt, wt, rt.sort === Pt ? null : rt.sort), (0, Nt.j)(tt, ht, kt === ct ? null : kt), (0, Nt.j)(tt, Ot, rt.searchQuery), (0, Nt.j)(tt, jt, null !== (Bt = Zt(rt.banned)) && void 0 !== Bt ? Bt : null), (0, Nt.m)(tt, rt.pageNumber)
                          }

                          function yt(tt) {
                            const rt = new URLSearchParams;
                            return mt(rt, {
                              section: "explore",
                              sort: Pt,
                              withFeatures: "strict" === tt ? [tt] : [tt, "strict"],
                              withoutFeatures: [],
                              searchQuery: null,
                              pageNumber: 1,
                              banned: "without"
                            }), `${gt}?${rt.toString()}`
                          }

                          function Ft(tt) {
                            return st(tt) === ct
                          }

                          function pt(tt) {
                            return null !== tt.searchQuery || "with" === tt.banned || st(tt) !== ct
                          }

                          function st(tt) {
                            return it.flatMap((rt => {
                              const Bt = ft(tt, rt);
                              return "with" === Bt ? [rt] : "without" === Bt ? [`-${rt}`] : []
                            })).join(",")
                          }
                          const Ct = {
                              popular: "shaderPackListing:sortPopular",
                              updated: "shaderPackListing:sortUpdated",
                              newest: "shaderPackListing:sortNewest"
                            },
                            Vt = {
                              forest: "shaderPackListing:viewForest",
                              desert: "shaderPackListing:viewDesert",
                              water: "shaderPackListing:viewWater",
                              night: "shaderPackListing:viewNight",
                              cave: "shaderPackListing:viewCave"
                            };

                          function Tt(tt) {
                            return Math.round(100 * Math.max(0, 1 - 1 / tt))
                          }

                          function ut(tt, rt, Bt, St) {
                            const Nt = [];
                            tt.isBanned && Nt.push({
                              tone: "warning",
                              text: St("shaderPackListing:ownerBanned"),
                              detail: null
                            });
                            const {
                              pending: gt
                            } = tt;
                            if (null === tt.brokenError || gt && !gt.error || Nt.push({
                                tone: "warning",
                                text: St("shaderPackListing:ownerBroken"),
                                detail: tt.brokenError
                              }), null !== gt && void 0 !== gt && gt.error) Nt.push({
                              tone: "warning",
                              text: St(rt ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
                              detail: (0, kt.k)(gt.error) ? null : gt.error
                            });
                            else if (gt) {
                              const tt = null === gt.renderNotBefore ? 0 : gt.renderNotBefore - Bt,
                                kt = String(Math.ceil(tt / 6e4)),
                                Lt = St(rt ? tt > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : tt > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
                                  minutes: kt
                                });
                              Nt.push({
                                tone: "info",
                                text: Lt,
                                detail: null
                              })
                            }
                            return tt.listed || Nt.push({
                              tone: "info",
                              text: St("shaderPackListing:ownerUnlisted"),
                              detail: null
                            }), Nt
                          }

                          function Jt(tt) {
                            return Math.max(1, Math.round(tt / 1024))
                          }

                          function At(tt, rt, Bt) {
                            return tt instanceof St.c && tt.errorMessageForUser ? tt.errorMessageForUser : rt(Bt)
                          }
                        }, 8113: (tt, rt, Bt) => {
                          Bt.d(rt, {
                            d: () => Nt
                          });
                          var kt = Bt(69);
                          let St = null;

                          function Nt() {
                            const [tt, rt] = (0, kt.useState)(null);
                            return (0, kt.useEffect)((() => {
                              let tt = !1;
                              return St ??= Promise.all([Bt.e(101), Bt.e(103), Bt.e(102), Bt.e(104), Bt.e(100), Bt.e(39), Bt.e(179)]).then((() => Bt(43054))), St.then((Bt => {
                                tt || rt(Bt)
                              }), (tt => {
                                console.error("Could not load the default textures", tt), St = null
                              })), () => {
                                tt = !0
                              }
                            }), []), tt
                          }
                        }, 8154: (tt, rt, Bt) => {
                          Bt.d(rt, {
                            d: () => dt,
                            e: () => xt
                          });
                          var kt = Bt(8159),
                            St = Bt(13);
                          const Nt = .25,
                            gt = .85,
                            Lt = .02,
                            Yt = .01;

                          function Dt(tt, rt, Bt, kt, St, Nt, Lt) {
                            const {
                              waveform: Yt,
                              pitchHz: Dt,
                              attackMs: dt,
                              releaseMs: xt,
                              lowpassHz: nt
                            } = Bt, Ut = St + kt.durationMs / 1e3, Mt = Dt * 2 ** (kt.semitones / 12), it = tt.createOscillator();
                            it.type = Yt, it.frequency.setValueAtTime(Mt, St), it.frequency.exponentialRampToValueAtTime(Mt * 2 ** (kt.glideSemitones / 12), Ut);
                            const Wt = St + Math.min(dt, kt.durationMs) / 1e3,
                              ft = tt.createGain();
                            ft.gain.setValueAtTime(0, St), ft.gain.linearRampToValueAtTime(Nt, Wt), ft.gain.linearRampToValueAtTime(Nt * gt, Math.max(Wt, Ut - xt / 1e3)), ft.gain.linearRampToValueAtTime(0, Ut);
                            const Kt = [it];
                            if (null !== nt) {
                              const rt = tt.createBiquadFilter();
                              rt.type = "lowpass", rt.frequency.value = nt, Kt.push(rt)
                            }
                            Kt.push(ft, rt);
                            for (let gt = 1; gt < Kt.length; gt++) Kt[gt - 1].connect(Kt[gt]);
                            return it.onended = () => {
                              for (const tt of Kt.slice(0, -1)) tt.disconnect();
                              Lt()
                            }, it.start(St), it.stop(Ut), it
                          }

                          function dt(tt, rt, Bt, kt, St, gt) {
                            if (0 === kt.length) return gt(), () => {};
                            const dt = Nt * Bt.volume * St,
                              xt = tt.createGain();
                            xt.connect(rt);
                            const nt = tt.currentTime + Lt,
                              Ut = new Set;
                            for (const Nt of kt) {
                              const rt = Dt(tt, xt, Bt, Nt, nt + Nt.atMs / 1e3, dt * Nt.level, (() => {
                                Ut.delete(rt), 0 === Ut.size && (xt.disconnect(), gt())
                              }));
                              Ut.add(rt)
                            }
                            return () => {
                              const rt = tt.currentTime;
                              xt.gain.setTargetAtTime(0, rt, Yt);
                              for (const tt of Ut) try {
                                tt.stop(rt + 5 * Yt)
                              } catch {}
                            }
                          }

                          function xt(tt, rt) {
                            var Bt;
                            const Nt = kt.Howler.ctx,
                              gt = kt.Howler.masterGain;
                            if (!Nt || !gt || !St.e.get("soundOnFromAd")) return () => {};
                            const Lt = kt.Howler;
                            return null === (Bt = Lt._autoResume) || void 0 === Bt || Bt.call(Lt), dt(Nt, gt, tt, rt, St.e.get("soundVolume"), (() => {
                              var tt;
                              null === (tt = Lt._autoSuspend) || void 0 === tt || tt.call(Lt)
                            }))
                          }
                        }, 8115: (tt, rt, Bt) => {
                          Bt.d(rt, {
                            e: () => Lt,
                            f: () => St,
                            i: () => Yt,
                            l: () => gt,
                            m: () => Nt
                          });
                          var kt = Bt(2048);
                          const St = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            Nt = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            gt = `${kt.i} lists every page of the Bloxd Code API docs.`;

                          function Lt(tt, rt) {
                            return `${tt.url}${encodeURIComponent(rt.toWellFormed())}`
                          }

                          function Yt(tt) {
                            const rt = Lt(St, tt);
                            return rt.length <= 3e4 ? {
                              url: rt,
                              sendsPrompt: !0
                            } : {
                              url: new URL(St.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 8120: (tt, rt, Bt) => {
                          function kt(tt) {
                            return `#${[0,1,2].map((rt=>Math.round(Math.min(255,Math.max(0,tt[rt]))).toString(16).padStart(2,"0"))).join("")}`
                          }

                          function St(tt) {
                            return [parseInt(tt.slice(1, 3), 16), parseInt(tt.slice(3, 5), 16), parseInt(tt.slice(5, 7), 16)]
                          }
                          Bt.d(rt, {
                            c: () => St,
                            g: () => kt
                          })
                        }, 8159: (tt, rt, Bt) => {
                          Bt.r(rt), Bt.d(rt, {
                            Howl: () => St.Howl,
                            Howler: () => St.Howler,
                            howlerOutput: () => Yt,
                            howlerResumed: () => ht,
                            musicOutput: () => Xt,
                            readyAudioContext: () => jt,
                            resumeHowler: () => wt,
                            whenAudioOutput: () => Wt
                          });
                          var kt, St = Bt(8166),
                            Nt = Bt(1120),
                            gt = Bt(7361);
                          const Lt = St.Howler,
                            Yt = Lt;

                          function Dt() {
                            var tt, rt;
                            if (Lt.ctx || !Lt.usingWebAudio || "undefined" === typeof AudioContext || !(0, gt.l)()) return;
                            const Bt = navigator.audioSession;
                            let kt;
                            "auto" === (null === Bt || void 0 === Bt ? void 0 : Bt.type) && (Bt.type = "ambient");
                            try {
                              kt = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const St = kt.createGain();
                            St.gain.setValueAtTime(Lt._muted ? 0 : null !== (tt = Lt._volume) && void 0 !== tt ? tt : 1, kt.currentTime), St.connect(kt.destination), Lt.ctx = kt, Lt.masterGain = St, null === (rt = Lt._setup) || void 0 === rt || rt.call(Lt)
                          }
                          Lt._mobileUnloaded = !0;
                          const dt = Lt.volume.bind(St.Howler);
                          Lt.volume = function() {
                            return Dt(), dt(...arguments)
                          };
                          const xt = Lt.mute.bind(St.Howler);
                          Lt.mute = tt => (Dt(), xt(tt));
                          const nt = St.Howl.prototype,
                            Ut = nt.init;
                          nt.init = function(tt) {
                            return Dt(), Ut.call(this, tt)
                          };
                          let Mt = [];
                          const it = Lt._setup;

                          function Wt(tt) {
                            Lt.ctx && Lt.masterGain ? tt() : Mt.push(tt)
                          }

                          function ft() {
                            for (; Lt._html5AudioPool.length < Lt.html5PoolSize;) {
                              const tt = new Audio;
                              tt._unlocked = !0, Lt._releaseHtml5Audio(tt)
                            }
                            for (const rt of Lt._howls)
                              if (!rt._webAudio)
                                for (const Bt of rt._getSoundIds()) {
                                  var tt;
                                  const kt = null === (tt = rt._soundById(Bt)) || void 0 === tt ? void 0 : tt._node;
                                  kt && !kt._unlocked && (kt._unlocked = !0, kt.load())
                                }
                          }
                          Lt._setup = function() {
                            if (null === it || void 0 === it || it.call(this), Lt.ctx && Lt.masterGain && Mt.length > 0) {
                              const rt = Mt;
                              Mt = [];
                              for (const Bt of rt) try {
                                Bt()
                              } catch (tt) {
                                console.error("Audio output waiter failed", tt)
                              }
                            }
                          }, (0, gt.l)() && (Lt._unlockAudio = () => {
                            const tt = Lt.ctx;
                            if (Lt._audioUnlocked || !tt) return;
                            Lt.autoUnlock = !1;
                            const rt = tt.createBuffer(1, 1, 22050);
                            Lt._scratchBuffer = rt;
                            const Bt = new AbortController;
                            let kt = "afterPaint";
                            const St = () => {
                                var kt;
                                if (Lt._audioUnlocked) return;
                                null === (kt = Lt._autoResume) || void 0 === kt || kt.call(Lt);
                                const St = tt.createBufferSource();
                                St.buffer = rt, St.connect(tt.destination), St.start(0), tt.resume().catch((() => {})), St.onended = () => {
                                  St.disconnect(0), Lt._audioUnlocked = !0, Bt.abort();
                                  for (const tt of Lt._howls) tt._emit("unlock")
                                }
                              },
                              Yt = () => {
                                ft(), St()
                              },
                              Dt = rt => {
                                if (ft(), "inTap" === kt) {
                                  if ("running" === tt.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), St()
                                } else "afterPaint" === kt && (kt = "queued", (0, Nt.d)(rt.timeStamp, (() => {
                                  kt = "inTap", St()
                                })))
                              };
                            for (const Nt of ["touchstart", "touchend"]) document.addEventListener(Nt, Yt, {
                              capture: !0,
                              signal: Bt.signal
                            });
                            for (const Nt of gt.d) document.addEventListener(Nt, Dt, {
                              capture: !0,
                              signal: Bt.signal
                            })
                          });
                          let Kt = 0;
                          const Zt = null === (kt = Lt._autoSuspend) || void 0 === kt ? void 0 : kt.bind(St.Howler);

                          function Xt() {
                            jt();
                            const {
                              ctx: tt,
                              masterGain: rt
                            } = Lt;
                            return tt && rt ? {
                              ctx: tt,
                              destination: rt,
                              holdAwake: tt => {
                                var rt, Bt;
                                (Kt += tt ? 1 : -1, tt) ? null === (rt = Lt._autoResume) || void 0 === rt || rt.call(Lt): null === (Bt = Lt._autoSuspend) || void 0 === Bt || Bt.call(Lt)
                              },
                              sleep: () => {
                                var rt;
                                if (Kt > 0 || "suspending" === Lt.state || "running" !== tt.state) return;
                                Qt(), null === (rt = Lt._autoSuspend) || void 0 === rt || rt.call(Lt);
                                const Bt = Lt._suspendTimer;
                                if (null === Bt || void 0 === Bt) return;
                                clearTimeout(Bt), Lt._suspendTimer = null, Lt.state = "suspending";
                                const kt = () => {
                                  var tt, rt;
                                  (Lt.state = "suspended", Lt._resumeAfterSuspend) && (delete Lt._resumeAfterSuspend, null === (tt = Lt._autoResume) || void 0 === tt || tt.call(Lt), null === (rt = Lt._autoSuspend) || void 0 === rt || rt.call(Lt))
                                };
                                tt.suspend().then(kt, kt)
                              },
                              wake: wt
                            } : null
                          }

                          function Qt() {
                            Lt._suspendTimer && (clearTimeout(Lt._suspendTimer), Lt._suspendTimer = null)
                          }

                          function wt() {
                            const tt = Lt.ctx;
                            if (tt && "running" !== tt.state) {
                              if ("suspending" === Lt.state) return Lt._resumeAfterSuspend = !0, void tt.resume().catch((() => {}));
                              Qt(), tt.resume().then(Ot, (() => {}))
                            }
                          }

                          function ht() {
                            "suspending" !== Lt.state ? Ot() : Lt._resumeAfterSuspend = !0
                          }

                          function Ot() {
                            var tt;
                            Lt.state = "running";
                            for (const rt of Lt._howls) rt._emit("resume");
                            null === (tt = Lt._autoSuspend) || void 0 === tt || tt.call(Lt)
                          }

                          function jt() {
                            var tt;
                            (Lt.volume(), Lt.ctx && Lt.autoUnlock) && (null === (tt = Lt._unlockAudio) || void 0 === tt || tt.call(Lt))
                          }
                          Zt && (Lt._autoSuspend = () => Kt > 0 ? St.Howler : Zt()), Promise.all([Bt.e(262), Bt.e(261)]).then((() => Bt(13661))).catch((tt => {
                            console.error("Button click sound failed to load", tt)
                          }))
                        }, 8095: (tt, rt, Bt) => {
                          Bt.d(rt, {
                            $b: () => Gt,
                            A: () => yt,
                            Bb: () => jt,
                            Bc: () => rr,
                            D: () => Lr,
                            Db: () => Ot,
                            Ec: () => Tt,
                            F: () => Mt,
                            G: () => Vt,
                            Gc: () => ut,
                            Hb: () => qt,
                            I: () => gr,
                            Jb: () => lt,
                            Kb: () => ot,
                            Kc: () => Nr,
                            L: () => Wt,
                            Mc: () => St,
                            Ob: () => zt,
                            P: () => Ct,
                            Pb: () => et,
                            Pc: () => Dr,
                            R: () => st,
                            Sb: () => Sr,
                            T: () => gt,
                            Tb: () => Br,
                            Ub: () => Et,
                            X: () => Lt,
                            Y: () => kt,
                            Yb: () => Ht,
                            Z: () => Nt,
                            ab: () => Ft,
                            b: () => ht,
                            bc: () => vt,
                            c: () => wt,
                            dc: () => Pt,
                            e: () => Qt,
                            eb: () => dr,
                            h: () => Zt,
                            hb: () => nt,
                            hc: () => ct,
                            jc: () => At,
                            kb: () => Ut,
                            l: () => Xt,
                            lb: () => xt,
                            m: () => it,
                            mc: () => Jt,
                            pb: () => dt,
                            q: () => mt,
                            qc: () => It,
                            rb: () => Yt,
                            s: () => bt,
                            ub: () => pt,
                            uc: () => kr,
                            w: () => Yr,
                            wc: () => Rt,
                            x: () => Kt,
                            xb: () => Dt,
                            y: () => ft,
                            yc: () => tr
                          });
                          const kt = 38,
                            St = 33.333333333333336,
                            Nt = {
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
                            gt = {
                              NotYet: 0,
                              Drawn: 1,
                              Backstop: 2,
                              HeldBackstop: 3
                            },
                            Lt = {
                              NotDrawn: 0,
                              Drawn: 1,
                              Paced: 2
                            },
                            Yt = {
                              Refused: 0,
                              Drawn: 1,
                              Paced: 2,
                              NotDrawn: 3
                            },
                            Dt = {
                              AheadMask: 15,
                              Defaulted: 128,
                              LagsShift: 8,
                              CountMask: 4095
                            },
                            dt = {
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
                            xt = {
                              PlayerBound: 32,
                              JoinPreload: 64
                            },
                            nt = 18,
                            Ut = {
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
                            Mt = {
                              Look: 0,
                              Remesh: 1,
                              CameraSet: 2,
                              Break: 3
                            },
                            it = {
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
                            Wt = {
                              Default: 0,
                              Cell: 1,
                              Area: 2,
                              Type: 3
                            },
                            ft = {
                              Length: 1,
                              NotFinite: 2,
                              ZeroDirection: 3,
                              OutOfRange: 4,
                              UnknownKind: 5
                            },
                            Kt = {
                              SetCamDir: 1,
                              SetCameraZoom: 2,
                              PlayerZoom: 3,
                              ForcedDirection: 4,
                              ScriptedPose: 449
                            },
                            Zt = {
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
                            Xt = {
                              Low: 0,
                              Default: 1,
                              High: 2
                            },
                            Qt = 16,
                            wt = 262144,
                            ht = 524288,
                            Ot = 8,
                            jt = 1,
                            Pt = {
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
                            ct = {
                              Empty: 1,
                              OldGeneration: 2,
                              Waiting: 4,
                              KeptLast: 8
                            },
                            bt = 6,
                            mt = 1,
                            yt = {
                              SetCamDir: 0,
                              Forced: 1,
                              ScriptedTake: 2,
                              ScriptedPose: 3,
                              ScriptedRelease: 4
                            },
                            Ft = {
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
                            pt = {
                              Frame: 1,
                              Open: 2,
                              Close: 3
                            },
                            st = {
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
                            Ct = {
                              EntityInfo: 1,
                              EntityTable: 2,
                              CoreErrors: 4,
                              Other: 8,
                              NetSession: 16,
                              ItemsUi: 32,
                              PlayerHud: 64,
                              GameCalls: 128
                            },
                            Vt = 4,
                            Tt = 4,
                            ut = 65535,
                            Jt = {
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
                            At = {
                              Busy: 0,
                              Range: 1,
                              OtherBody: 2,
                              TooLarge: 3,
                              Corrupt: 4,
                              Ended: 5
                            },
                            qt = 88,
                            zt = 0,
                            lt = 24,
                            ot = 48,
                            et = 80,
                            Ht = {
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
                            vt = {
                              ToggleRecording: 0,
                              SaveClip: 1,
                              ViewerOpened: 2,
                              ViewerClosed: 3
                            },
                            It = {
                              Clip: 0,
                              Recording: 1,
                              Edited: 2
                            },
                            Gt = {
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
                            Rt = {
                              Cleared: 0,
                              Text: 1,
                              Int: 2,
                              Double: 3
                            },
                            Et = 65535,
                            tr = {
                              FlyingText: 1,
                              PlayerKilled: 2,
                              Killfeed: 3
                            },
                            rr = {
                              None: 0,
                              Paused: 1,
                              Playing: 2,
                              Cropping: 3,
                              Loading: 4
                            },
                            Br = 2,
                            kr = {
                              UiText: 0,
                              Environment: 6,
                              Hud: 12,
                              Count: 19
                            },
                            Sr = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
                            Nr = {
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
                            gr = {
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
                            Lr = {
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
                            Yr = 8,
                            Dr = {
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
                            dr = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
                        }, 8079: (tt, rt, Bt) => {
                          Bt.d(rt, {
                            C: () => Kt,
                            E: () => gt,
                            G: () => Lt,
                            J: () => jt,
                            d: () => Ot,
                            f: () => Xt,
                            g: () => yt,
                            h: () => mt,
                            l: () => ft,
                            n: () => wt,
                            o: () => Zt,
                            r: () => Qt,
                            u: () => Pt,
                            y: () => ct,
                            z: () => bt
                          });
                          var kt = Bt(8083);
                          const St = {
                            lockPointer: () => !1,
                            unlockPointer: () => {},
                            leaveGame: () => {}
                          };
                          let Nt = St;

                          function gt(tt) {
                            Nt = null !== tt && void 0 !== tt ? tt : St
                          }

                          function Lt() {
                            return Nt
                          }
                          const Yt = new Set,
                            Dt = new Set;
                          let dt = -1;
                          const xt = new Set,
                            nt = new Set;
                          let Ut = 0,
                            Mt = 0;
                          const it = new Set,
                            Wt = new Set;

                          function ft(tt) {
                            return Yt.add(tt), () => {
                              Yt.delete(tt)
                            }
                          }

                          function Kt(tt, rt) {
                            for (const kt of Yt) try {
                              kt(tt)
                            } catch (Bt) {
                              rt(Bt)
                            }
                          }

                          function Zt(tt) {
                            return Dt.add(tt), () => {
                              Dt.delete(tt)
                            }
                          }

                          function Xt(tt, rt) {
                            const Bt = dt < 0 ? 0 : tt - dt;
                            dt = tt;
                            for (const St of Dt) try {
                              St(Bt)
                            } catch (kt) {
                              rt(kt)
                            }
                          }

                          function Qt(tt) {
                            return xt.add(tt), () => {
                              xt.delete(tt)
                            }
                          }

                          function wt(tt) {
                            return nt.add(tt), () => {
                              nt.delete(tt)
                            }
                          }
                          let ht = 0;

                          function Ot(tt) {
                            ht += tt
                          }

                          function jt() {
                            const tt = ht;
                            return ht = 0, tt
                          }

                          function Pt(tt) {
                            return it.add(tt), () => {
                              it.delete(tt)
                            }
                          }

                          function ct(tt) {
                            return Wt.add(tt), () => {
                              Wt.delete(tt)
                            }
                          }

                          function bt() {
                            Ut = 0, Mt = 0, dt = -1
                          }

                          function mt(tt, rt) {
                            if ("paced" === tt) return Mt += rt, null;
                            if ("drawn" !== tt && "skipped" !== tt) return null;
                            const Bt = rt + Mt;
                            return Mt = 0, Bt
                          }

                          function yt(tt, rt, Bt, St) {
                            const Nt = (0, kt.h)(rt),
                              gt = tt > 0 ? performance.now() : 0;
                            for (let kt = 0; kt < tt; kt++)
                              for (const tt of it) try {
                                tt()
                              } catch (Lt) {
                                St(Lt)
                              }
                            if (tt > 0 && Ot(performance.now() - gt), null !== Bt) {
                              for (const tt of xt) try {
                                tt(Bt)
                              } catch (Lt) {
                                St(Lt)
                              }
                              Ut += Bt
                            }
                            if ("drawn" === rt) {
                              const tt = Ut;
                              Ut = 0;
                              for (const rt of nt) try {
                                rt(tt)
                              } catch (Lt) {
                                St(Lt)
                              }
                            }
                            for (const kt of Wt) try {
                              kt(tt, Nt)
                            } catch (Lt) {
                              St(Lt)
                            }
                          }
                        }, 8100: (tt, rt, Bt) => {
                          Bt.d(rt, {
                            c: () => Yt,
                            f: () => Nt,
                            g: () => Lt
                          });
                          var kt = Bt(4381),
                            St = Bt(8108);

                          function Nt(tt) {
                            let {
                              action: rt,
                              flags: Bt
                            } = tt;
                            return "mid-fire" === rt && 0 !== (Bt & kt.e.AltLeftClick)
                          }
                          const gt = new Set;

                          function Lt(tt) {
                            return gt.add(tt), () => {
                              gt.delete(tt)
                            }
                          }

                          function Yt(tt) {
                            const rt = St.c[255 & tt];
                            if (void 0 === rt) return;
                            const Bt = tt >>> 8 & 255,
                              Nt = {
                                action: rt,
                                down: 0 !== (Bt & kt.e.Down),
                                flags: Bt,
                                press: tt >>> 16
                              };
                            for (const kt of gt) kt(Nt)
                          }
                        }, 8108: (tt, rt, Bt) => {
                          Bt.d(rt, {
                            c: () => St,
                            g: () => Nt,
                            j: () => gt,
                            m: () => kt,
                            o: () => Lt
                          });
                          const kt = {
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
                            St = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
                            Nt = {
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
                            gt = {
                              jump: [188],
                              crouch: [189],
                              SwapCameraZoom: [190],
                              Zoom: [191],
                              "primary-fire": [195],
                              "alt-fire": [196]
                            },
                            Lt = [16]
                        }, 7870: (tt, rt, Bt) => {
                          Bt.d(rt, {
                            b: () => Lt,
                            d: () => gt,
                            g: () => Dt
                          });
                          var kt = Bt(4381),
                            St = Bt(4383);
                          const Nt = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

                          function gt(tt) {
                            return tt instanceof HTMLElement && (!!(tt.isContentEditable || tt instanceof HTMLTextAreaElement || tt instanceof HTMLSelectElement) || tt instanceof HTMLInputElement && !Nt.has(tt.type))
                          }

                          function Lt(tt) {
                            let rt = null;
                            const Bt = Bt => {
                                const St = gt(Bt);
                                St !== rt && (rt = St, tt(kt.g.UiCapture, kt.r.Keyboard, 0, 0, St ? kt.r.Keyboard : 0))
                              },
                              St = tt => {
                                Bt(tt.target)
                              },
                              Nt = tt => {
                                Bt(tt.relatedTarget)
                              },
                              Lt = () => {
                                Bt(document.activeElement)
                              },
                              Yt = {
                                capture: !0,
                                passive: !0
                              };
                            return document.addEventListener("focusin", St, Yt), document.addEventListener("focusout", Nt, Yt), document.addEventListener("keydown", Lt, Yt), Bt(document.activeElement), () => {
                              document.removeEventListener("focusin", St, Yt), document.removeEventListener("focusout", Nt, Yt), document.removeEventListener("keydown", Lt, Yt)
                            }
                          }
                          const Yt = new Map;

                          function Dt(tt, rt) {
                            var Bt;
                            let kt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
                            Yt.set(kt, (null !== (Bt = Yt.get(kt)) && void 0 !== Bt ? Bt : 0) & ~tt | rt & tt);
                            let Nt = 0;
                            for (const St of Yt.values()) Nt |= St;
                            return (0, St.x)(tt, Nt & tt)
                          }
                        }, 8172: (tt, rt, Bt) => {
                          function kt(tt) {
                            return {
                              notAfter: tt
                            }
                          }
                          Bt.d(rt, {
                            b: () => Yt,
                            d: () => Dt,
                            h: () => Lt,
                            l: () => kt,
                            m: () => St,
                            n: () => Nt,
                            p: () => gt,
                            q: () => dt,
                            r: () => xt
                          });
                          const St = kt("\\w$."),
                            Nt = kt("\\w.,");

                          function gt(tt) {
                            return rt => Yt(rt, tt)
                          }

                          function Lt(tt) {
                            return rt => !tt.test(rt.input.slice(0, rt.index))
                          }

                          function Yt(tt, rt) {
                            return tt.index > 0 && new RegExp(`[${rt}]`).test(tt.input[tt.index - 1])
                          }

                          function Dt(tt, rt, Bt) {
                            return function(tt) {
                              return void 0 !== tt && "function" !== typeof tt
                            }(Bt) ? function(tt, rt, Bt) {
                              const kt = rt.flags.replace(/[gy]/g, ""),
                                St = new RegExp(`[^${Bt}](?:${rt.source})`, `${kt}g`),
                                Nt = [],
                                gt = Bt => {
                                  const kt = Bt.index + Bt[0].length;
                                  return ("" === Bt[0] ? nt(tt, rt, kt) : kt) - 1
                                },
                                Lt = new RegExp(`(?:${rt.source})`, `${kt}y`).exec(tt);
                              if (Lt) {
                                if (Nt.push(Lt), !rt.global) return Nt;
                                St.lastIndex = gt(Lt)
                              }
                              for (let Yt = St.exec(tt); Yt; Yt = St.exec(tt)) {
                                const Bt = nt(tt, rt, Yt.index) - Yt.index;
                                if (Yt[0] = Yt[0].slice(Bt), Yt.index += Bt, Nt.push(Yt), !rt.global) break;
                                St.lastIndex = gt(Yt)
                              }
                              return Nt
                            }(tt, rt, Bt.notAfter) : function(tt, rt, Bt) {
                              const kt = new RegExp(rt.source, `${rt.flags.replace(/[gy]/g,"")}g`),
                                St = [];
                              for (let Nt = kt.exec(tt); Nt; Nt = kt.exec(tt))
                                if (!Bt || Bt(Nt)) {
                                  if (St.push(Nt), !rt.global) break;
                                  "" === Nt[0] && (kt.lastIndex = nt(tt, rt, kt.lastIndex))
                                } else kt.lastIndex = nt(tt, rt, Nt.index);
                              return St
                            }(tt, rt, Bt)
                          }

                          function dt(tt, rt, Bt, kt) {
                            let St = "",
                              Nt = 0;
                            for (const gt of Dt(tt, rt, Bt)) St += tt.slice(Nt, gt.index) + kt(gt), Nt = gt.index + gt[0].length;
                            return St + tt.slice(Nt)
                          }

                          function xt(tt, rt, Bt) {
                            const kt = [];
                            let St = 0;
                            for (const Nt of Dt(tt, rt, Bt)) kt.push(tt.slice(St, Nt.index)), St = Nt.index + Nt[0].length;
                            return [...kt, tt.slice(St)]
                          }

                          function nt(tt, rt, Bt) {
                            var kt;
                            return Bt + (rt.unicode && (null !== (kt = tt.codePointAt(Bt)) && void 0 !== kt ? kt : 0) > 65535 ? 2 : 1)
                          }
                        }, 8179: (tt, rt, Bt) => {
                          Bt.d(rt, {
                            C: () => Nt,
                            F: () => Lt,
                            J: () => gt,
                            M: () => kt,
                            P: () => nt,
                            Q: () => dt,
                            R: () => Qt,
                            T: () => xt,
                            V: () => Dt,
                            b: () => it,
                            e: () => ft,
                            h: () => Wt,
                            i: () => Ut,
                            k: () => Xt,
                            l: () => Mt,
                            p: () => ht,
                            s: () => Yt,
                            w: () => St,
                            z: () => wt
                          });
                          const kt = ["forest", "desert", "water", "night", "cave"];
                          const St = {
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
                            Nt = ["popular", "updated", "newest"],
                            gt = 3,
                            Lt = 32,
                            Yt = 300;

                          function Dt(tt, rt) {
                            return tt.slice(0, rt).replace(/[\uD800-\uDBFF]$/, "")
                          }
                          const dt = 64,
                            xt = 512,
                            nt = 18e5;

                          function Ut(tt) {
                            const rt = tt,
                              Bt = null === rt || void 0 === rt ? void 0 : rt.files;
                            return "number" === typeof(null === rt || void 0 === rt ? void 0 : rt.apiVersion) && "string" === typeof rt.name && (null === rt.author || "string" === typeof rt.author) && (void 0 === rt.keepCircleShadows || "boolean" === typeof rt.keepCircleShadows) && "object" === typeof Bt && null !== Bt && Object.values(Bt).every((tt => "string" === typeof tt))
                          }

                          function Mt(tt, rt) {
                            return {
                              apiVersion: rt.apiVersion,
                              name: tt.name,
                              author: tt.ownerName,
                              description: tt.description || null,
                              keepCircleShadows: !0 === rt.keepCircleShadows
                            }
                          }
                          const it = "Bloxdhub",
                            Wt = "https://bloxdhub.com/shaders";

                          function ft(tt) {
                            return `https://bloxdhub.com/workshop/${encodeURIComponent(tt)}`
                          }
                          const Kt = "Screenshot generation failed.",
                            Zt = "Its screenshots couldn't be generated:";

                          function Xt(tt) {
                            var rt;
                            return tt === Kt || null !== (rt = null === tt || void 0 === tt ? void 0 : tt.startsWith(Zt)) && void 0 !== rt && rt
                          }

                          function Qt(tt, rt) {
                            return `shaderPacks/${tt}/${rt}.json`
                          }

                          function wt(tt, rt, Bt, kt) {
                            return null === rt.renderId ? ht(tt, rt.baselineVersion, Bt, kt) : `${tt}/${function(tt,rt,Bt,kt){return`shaderPacks/${tt}/${rt}/${Bt}-${kt}.webp`}(rt.packId,rt.renderId,Bt,kt)}`
                          }

                          function ht(tt, rt, Bt, kt) {
                            return `${tt}/${function(tt,rt,Bt){return`shaderPacks/baseline/${tt}/${rt}-${Bt}.webp`}(rt,Bt,kt)}`
                          }
                        }, 8128: (tt, rt, Bt) => {
                          Bt.d(rt, {
                            c: () => kt
                          });
                          const kt = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
                        }, 8031: tt => {
                          tt.exports = "// The Bloxd shader pack API, apiVersion 5. Read-only, prepended to all packs.\n\n// Engine-defined only. Can be checked with #ifdef/#ifndef BLOXD_* ... #endif.\n#define BLOXD_STRICT      // Defined in strict games, which enforce visibility.\n#define BLOXD_ALPHA       // Defined for liquids and non-strict games.\n#define BLOXD_SCENE_DEPTH // Defined for liquids, enabling bloxdOpaqueBehind().\n\nconst bloxdPi: f32 = 3.1415926535898;\nconst bloxdTau: f32 = 6.2831853071796;\n\n// Blocks along each side of a chunk.\nconst bloxdChunkSize: i32 = 32;\n\n// These functions return the same value for the entire frame.\n\n// The camera's render position.\nfn bloxdEyePosition() -> vec3f { ... }\n\n// Integer distance, in blocks: render position + this offset = world position.\n// Changes as the player travels, so render positions stay close to 0,0,0.\n// See bloxdWorldPosition for one way to use it.\nfn bloxdRenderOffset() -> vec3i { ... }\n\n// The unit vector towards the sun, in world orientation; 0 when there's no sun.\n// It's below the horizon (y < 0) at night. The moon is always opposite it.\nfn bloxdSunDirection() -> vec3f { ... }\n\n// The unit vector pointing away from bloxdShadow's light, in world orientation.\n// From the sun by day (or skybox), and the moon by night. Never points upwards.\nfn bloxdShadowDirection() -> vec3f { ... }\n\n// Seconds since the page loaded. As an f32, it has sub-millisecond precision\n// for the first 4.5 hours. Get a recurring timer using bloxdSeconds() % period.\nfn bloxdSeconds() -> f32 { ... }\n\n// Whether block and sky lighting is on. When it's off, BloxdLightIn's\n// blockLight and heldLight are 0, and its skyLight and light colours are 1.\nfn bloxdLit() -> bool { ... }\n\n// What kind of block, item or lifeform a face is. Any number of flags may be\n// set, possibly even none. For example, sandstone is sand and rock.\nstruct BloxdFlags {\n    opaque: bool,     // Opaque blocks, i.e. full cubes with no gaps or holes.\n    emissive: bool,   // Blocks that emit light, e.g. lava and glowing ores.\n    vegetation: bool, // Leaves, grass blocks and leafy plants, e.g. tall grass.\n    dirt: bool,       // Soil, grass blocks included. Rocky Dirt is rock too.\n    sand: bool,       // Sand, Red Sand and every sandstone, which is rock too.\n    rock: bool,       // Stone variants, and more, e.g. gravel, ores and magma.\n\n    // Drawn as block models, so never part of terrain or flagged as opaque.\n    slab: bool,       // Half blocks.\n    stairs: bool,     // Stairs and corner stairs.\n    flat: bool,       // Planes, e.g. tall grass, flowers, crops and cobwebs.\n\n    placed: bool,     // Blocks placed as part of chunks. Not items or vehicles.\n    held: bool,       // Items in a hand, in first or third person.\n    dropped: bool,    // Dropped items, on the ground, on a belt or in a pipe.\n    thrown: bool,     // Items in flight, e.g. snowballs, arrows and rockets.\n\n    lifeform: bool,   // Players, mobs and NPCs. Includes armour and cosmetics.\n\n    flowing: bool,    // Flowing or falling water and lava.\n}\n\n// Convert a render position to a world position, with possible f32 inaccuracy.\nfn bloxdWorldPosition(position: vec3f) -> vec3f {\n    return position + vec3f(bloxdRenderOffset());\n}\n\n// Smooth value noise: 4 independent channels, each 0-1, equal to\n// bloxdValueNoise2dLattice at integer coordinates. Repeats every 256 in x and\n// y. It blends in 1/256 steps, so stretching a small range of it shows bands.\nfn bloxdValueNoise2d(p: vec2f) -> vec4f { ... }\n\n// Random values at integer coordinates, the same in every frame and program:\n// 4 independent channels, each 0-1 in 256 levels. Repeats every 256 in x and\n// y. A cheap hash, e.g. a random value per block.\nfn bloxdValueNoise2dLattice(point: vec2i) -> vec4f { ... }\n\n// Smooth value noise in 3D: 4 independent channels, each 0-1. Repeats every\n// 256 along x, y and z, though slanted cuts and volumes wider than about 43\n// can show shifted copies, as can a 2D picture with time as z.\nfn bloxdValueNoise3d(p: vec3f) -> vec4f {\n    let z = floor(p.z);\n    let t = p.z - z;\n    let shift = vec2f(37.0, 81.0);\n    // Integer shifts wrapped to 0-255, exact for |z| < 65536.\n    let low = fract(z * shift / 256.0) * 256.0;\n    let high = fract((z + 1.0) * shift / 256.0) * 256.0;\n    let blend = t * t * (3.0 - 2.0 * t);\n    let lower = bloxdValueNoise2d(p.xy + low);\n    let upper = bloxdValueNoise2d(p.xy + high);\n    return mix(lower, upper, blend);\n}\n\n// bloxdValueNoise2d(p).x and its slope, as (value, d/dx, d/dy), in one read,\n// e.g. for a surface's tilt. Its value is within 2/255 of bloxdValueNoise2d's,\n// without its 1/256 steps. d/dx is 0 at integer x, and d/dy at integer y.\nfn bloxdValueNoise2dSlope(p: vec2f) -> vec3f { ... }\n\n// Smooth gradient noise (simplex): one channel, 0-1, centred on 0.5 and\n// mostly within 0.2-0.8. Repeats every 209 along three slanted directions.\nfn bloxdGradientNoise2d(p: vec2f) -> f32 {\n    let s = floor(p + dot(p, vec2f(0.366025403784439)));\n    let x0 = p - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    let g0 = bloxdValueNoise2dLattice(c).xy * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(c + vec2i(i1)).xy * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(c + 1).xy * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let n = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 2D that tiles every period (both > 0): 2\n// independent channels, each 0-1, centred on 0.5, with features about 0.7\n// across, stretched to fit whole grid cells into each period. Periods up to\n// 100 each way don't repeat within. For periods 1-64, seeds at least twice\n// the larger period apart (mod 256) give unrelated noise; closer ones can\n// give shifted copies.\nfn bloxdGradientNoise2dPeriodic(p: vec2f, period: vec2f, seed: vec2i) -> vec2f {\n    let steps = max(round(period * vec2f(1.2247449, 0.70710678)), vec2f(1.0));\n    // Wrapped to one period first, so far out only this division rounds.\n    let r = p / period;\n    let ab = (r - floor(r)) * steps * vec2f(0.577350269189626, 1.0);\n    let q = vec2f(ab.x + ab.y, ab.x - ab.y);\n    let s = floor(q + dot(q, vec2f(0.366025403784439)));\n    let x0 = q - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    // Corners wrap to the period as i + j and i - j do: the first by its\n    // remainder, the others 0-2 steps on along i + j and -1-1 along i - j.\n    let wrap = vec2i(steps);\n    let span = 2 * wrap;\n    let m = (vec2i(c.x + c.y, c.x - c.y) + wrap) % span;\n    let first = select(m, m + span, m < vec2i(0)) - wrap;\n    var u = first.x + vec3i(0, 1, 2);\n    var v = first.y + vec3i(0, i32(i1.x) - i32(i1.y), 0);\n    u = select(u, u - span.x, u >= vec3i(wrap.x));\n    v = select(v, v - span.y, v >= vec3i(wrap.y));\n    v = select(v, v + span.y, v < vec3i(-wrap.y));\n    // u + v is even, so the shifts halve exactly.\n    let tx = ((u + v) >> vec3u(1u)) + seed.x;\n    let ty = ((u - v) >> vec3u(1u)) + seed.y;\n    let g0 = bloxdValueNoise2dLattice(vec2i(tx.x, ty.x)) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(vec2i(tx.y, ty.y)) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(vec2i(tx.z, ty.z)) * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let nx = vec3f(dot(g0.xy, x0), dot(g1.xy, x1), dot(g2.xy, x2));\n    let ny = vec3f(dot(g0.zw, x0), dot(g1.zw, x1), dot(g2.zw, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * vec2f(dot(w * w, nx), dot(w * w, ny)));\n}\n\n// Smooth gradient noise (simplex) in 3D: one channel, 0-1, centred on 0.5\n// and mostly within 0.25-0.75; 0.5 at its grid's corners, e.g. at integer\n// coordinates that sum to a multiple of 3. Repeats along slanted directions,\n// the shortest about 34; a plane of constant z only every 362.\nfn bloxdGradientNoise3d(p: vec3f) -> f32 {\n    let s = floor(p + dot(p, vec3f(1.0 / 3.0)));\n    let x0 = p - s + dot(s, vec3f(1.0 / 6.0));\n    // One strict test, so ties (as at every integer p) step along x, then y.\n    let e = vec3f(step(x0.yz, x0.xy), select(0.0, 1.0, x0.z > x0.x));\n    let i1 = e * (1.0 - e.zxy);\n    let i2 = 1.0 - e.zxy * (1.0 - e);\n    let x1 = x0 - i1 + 1.0 / 6.0;\n    let x2 = x0 - i2 + 1.0 / 3.0;\n    let x3 = x0 - 0.5;\n    let k = vec2i(15, 109);\n    let c = vec3i(s);\n    let a = c.xy + c.z * k;\n    let o1 = vec3i(i1);\n    let o2 = vec3i(i2);\n    let g0 = bloxdValueNoise2dLattice(a).xyz * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1.xy + o1.z * k).xyz * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2.xy + o2.z * k).xyz * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + 1 + k).xyz * 2.0 - 1.0;\n    let d = vec4f(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3));\n    let n = vec4f(dot(g0, x0), dot(g1, x1), dot(g2, x2), dot(g3, x3));\n    var w = max(0.5 - d, vec4f(0.0));\n    w = w * w;\n    return saturate(0.5 + 33.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 4D: one channel, 0-1, centred on 0.5\n// and mostly within 0.3-0.7. Repeats along slanted directions, the shortest\n// about 14; a 3D cut of constant w only every 362. E.g. for seamless 2D loops,\n// with time on a circle in z and w.\nfn bloxdGradientNoise4d(p: vec4f) -> f32 {\n    let s = floor(p + dot(p, vec4f(0.309016994374947)));\n    let x0 = p - s + dot(s, vec4f(0.138196601125011));\n    // Each axis's rank by offset: corners step along the largest first.\n    let isX = step(x0.yzw, x0.xxx);\n    let isYZ = step(x0.zww, x0.yyz);\n    let rank = vec4f(isX.x + isX.y + isX.z, 1.0 - isX.x + isYZ.x + isYZ.y,\n        2.0 - isX.y - isYZ.x + isYZ.z, 3.0 - isX.z - isYZ.y - isYZ.z);\n    let i1 = saturate(rank - 2.0);\n    let i2 = saturate(rank - 1.0);\n    let i3 = saturate(rank);\n    let x1 = x0 - i1 + 0.138196601125011;\n    let x2 = x0 - i2 + 0.276393202250021;\n    let x3 = x0 - i3 + 0.414589803375032;\n    let x4 = x0 - 0.447213595499958;\n    let kz = vec2i(15, 109);\n    let kw = vec2i(195, 223);\n    let c = vec4i(s);\n    let a = c.xy + c.z * kz + c.w * kw;\n    let j1 = vec4i(i1);\n    let j2 = vec4i(i2);\n    let j3 = vec4i(i3);\n    let o1 = j1.xy + j1.z * kz + j1.w * kw;\n    let o2 = j2.xy + j2.z * kz + j2.w * kw;\n    let o3 = j3.xy + j3.z * kz + j3.w * kw;\n    let g0 = bloxdValueNoise2dLattice(a) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2) * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + o3) * 2.0 - 1.0;\n    let g4 = bloxdValueNoise2dLattice(a + 1 + kz + kw) * 2.0 - 1.0;\n    let d0 = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let d1 = vec2f(dot(x3, x3), dot(x4, x4));\n    let n0 = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    let n1 = vec2f(dot(g3, x3), dot(g4, x4));\n    var w0 = max(0.5 - d0, vec3f(0.0));\n    var w1 = max(0.5 - d1, vec2f(0.0));\n    w0 = w0 * w0;\n    w1 = w1 * w1;\n    return saturate(0.5 + 32.0 * (dot(w0 * w0, n0) + dot(w1 * w1, n1)));\n}\n\n// Texels along each side of the cloud texture.\nconst bloxdCloudTextureSize: i32 = 512;\n\n// The value the pack's bloxdCloudTexture hook gave this texel of the cloud\n// texture, which wraps. It's baked once: to move a pattern, offset the texels\n// you read. For no seam, the hook must repeat every bloxdCloudTextureSize too.\nfn bloxdCloudTexel(texel: vec2i) -> f32 { ... }\n\n// The signed distance, in texels, from a texel to the nearest of the other\n// kind (bloxdCloudTexture's values above 0 are one kind, the rest the other;\n// NaN may count as either), as the larger of |dx| and |dy|: negative from a\n// texel above 0, -1 or 1 beside an edge, capped at 16 either way. 0 where the\n// engine couldn't work it out.\nfn bloxdCloudSignedDistance(texel: vec2i) -> f32 { ... }\n\n// bloxdCloudSignedDistance counting only the texels ahead: those in the\n// quadrant the signs of direction point into, its edges along x and y included\n// (a 0 in direction counts as negative). From a texel where it's r, a march\n// that way, one texel along x or y at a time, can skip its next |r| - 1 steps.\nfn bloxdCloudSignedDistanceAhead(texel: vec2i, direction: vec2f) -> f32 { ... }\n\n// Using a fragment's position and normal, identify the block's world position.\n// Terrain looks half a block behind the face, and models 1/64 behind. Where\n// that point is inside a placed block model's own block, it gives that block.\nfn bloxdFragmentBlockPosition(position: vec3f, normal: vec3f) -> vec3i { ... }\n\nstruct BloxdVertexIn {\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n}\n\nstruct BloxdVertex {\n    position: vec3f,      // The render position output. Normals don't change.\n}\n\nstruct BloxdSurfaceIn {\n    colour: vec3f,        // RGB colour = texture * tint * ambient occlusion.\n    alpha: f32,           // Opacity.\n\n    // Enchanted items and armour only, all 0 for anything else.\n    enchantTier: u32,     // 1-5 for Tier 1-5.\n    enchantColour: vec4f, // RGB enchant colour, and its animated alpha.\n    enchantSpeed: f32,    // How fast the pattern moves, faster at higher tiers.\n\n    // Players and mobs only, 0 for anything else: RGB overlay colour, e.g. the\n    // red flash when hurt, and its alpha. bloxdLitColour mixes it into colour.\n    overlayColour: vec4f,\n\n    // These mean the same as in BloxdVertexIn, after the vertex hook.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n\n    // These are all 0 if the face has no texture. Most models use textureId 0.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\n// Each textureId has a name: bloxdTextureId followed by its texture pack file\n// name, e.g. bloxdTextureIdGrassTop for grass_top.png. For animated textures,\n// skip the frame number, e.g. bloxdTextureIdLava for lava0.png to lava7.png.\n// After bloxdTextureId, case and underscores don't matter.\n// See BLOCK_TEXTURES.md for a list of textureId names.\n\n// Raw RGBA colour of textureId at the given uv coordinates and round(mipLevel).\n// For animated textures, it takes the current animation frame into account.\n// Before tint and ambient occlusion. White if the face has no texture.\n// Faces with a texture of their own rather than an atlas one (players, mobs,\n// plants and other models) read it with textureId 0; other IDs read white.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexel(textureId: u32, uv: vec2f, mipLevel: f32) -> vec4f { ... }\n\n// Texel width and height of the textures bloxdTexel reads for round(mipLevel):\n// atlas textures, which all share the same size, or a face's own texture, e.g.\n// one player's skin. 1 by 1 for faces without any texture.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTextureSize(mipLevel: f32) -> vec2u { ... }\n\n// The 3x3 texels around uv, as bloxdTexel reads them at round(mipLevel): entry\n// (dy + 1) * 3 + dx + 1 is dx texels along u and dy along v, so [4] is uv's.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexelNeighbourhood(textureId: u32, uv: vec2f, mipLevel: f32) -> array<vec4f, 9> { ... }\n\nstruct BloxdSurface {\n    colour: vec3f,        // RGB colour output.\n#ifdef BLOXD_ALPHA\n    alpha: f32,           // Opacity output.\n#endif\n    emission: vec3f,      // Emissive RGB, added after lighting, before fog.\n    enchantColour: vec4f, // Enchant output, mixed in by bloxdLitColour.\n    overlayColour: vec4f, // Overlay output, mixed in by bloxdLitColour.\n}\n\n// blockLight, skyLight and heldLight are 0-1, from the 0-15 light levels on an\n// ease-out curve, e.g. 6->0.45, 12->0.92. They all exclude ambientLightColour.\n// bloxdLitColour lights a surface from these as the engine does.\nstruct BloxdLightIn {\n    litColour: vec3f,  // Lit and enchanted RGB colour, before emission and fog.\n    directional: f32,  // Summed Lambert from directional lights; 0 if none.\n    diffuse: vec3f,    // The material's RGB response to directional light.\n    emissive: vec3f,   // The material's RGB glow, added to directional light.\n    ambient: vec3f,    // RGB ambient colour, added to directional light.\n    blockLight: vec3f, // RGB block light; 0 when !bloxdLit().\n    skyLight: f32,     // Sky light; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n    skyLightColour: vec3f, // RGB colour of skyLight; 1 when !bloxdLit().\n    heldLight: vec3f,  // RGB held light; 0 when !bloxdLit() or no light held.\n    fogColour: vec3f,  // The game's RGB fog colour; 0 when the game has no fog.\n    fogAlpha: f32,     // 0 = no fog, 1 = only fogColour.\n\n    // These are the same as in BloxdSurfaceIn.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\nstruct BloxdLight {\n    colour: vec3f, // Final RGB colour, emission and fog included.\n}\n\n// Sunlight or moonlight reaching this fragment, along bloxdShadowDirection():\n// 0 in shadow, 1 lit. Falls as the sun or moon sets, and as faces turn away.\n// 1 on flags.emissive faces.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdShadow() -> f32 { ... }\n\n// Like bloxdShadow, but at a point between the camera (t = 0) and the fragment\n// (t = 1), t clamped. Blurred to whole blocks; players, mobs, items cast none.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadow(t: f32) -> f32 { ... }\n\n// The mean of bloxdAirShadow((i + offset) / count) for i = 0 to count - 1, in\n// one call. offset is clamped to 0-1, and count to 1 to 2^24.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadowSteps(offset: f32, count: u32) -> f32 { ... }\n\n#ifdef BLOXD_SCENE_DEPTH\n// The nearest opaque surface behind this fragment.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind { ... }\n#endif\n\nstruct BloxdOpaqueBehind {\n    hit: bool,       // False where nothing opaque is behind (sky).\n    position: vec3f, // The render position; 0 when !hit.\n    distance: f32,   // From the camera; 0 when !hit.\n}\n\n// The sky's colour in a direction, e.g. for reflections: what bloxdSkyLight\n// returns, or the skybox's in games with one. It has the Earth sky's small sun\n// disc, but not the fog or the day/night cycle's stars, sun and moon drawn over\n// the sky; in UI previews, one daytime colour. Where bloxdSkyLight discards,\n// so does the caller. Only valid in surface and light hooks other than\n// bloxdSkyLight, and in functions those hooks call.\nfn bloxdSky(direction: vec3f) -> vec3f { ... }\n\n// The Earth sky's colour at sky.position, as the engine draws it from sky's\n// luminance, turbidity, rayleigh, yCameraOffset and tint. For a sky of your\n// own, start from it and overwrite the colour.\nfn bloxdDefaultSkyLight(sky: BloxdSkyIn) -> BloxdSky { ... }\n\n// Sets how much of this sky pixel is covered, from 0 (clear, the default) to\n// 1; the last call counts. The stars, sun and moon show only through the share\n// left clear. Only the sky hook can use it; through bloxdSky it does nothing.\nfn bloxdSetCloudCover(cover: f32) { ... }\n\nstruct BloxdSkyIn {\n    position: vec3f,       // A render position on the Earth sky, far away.\n    direction: vec3f,      // Unit vector from the camera towards position.\n    screenPosition: vec2f, // This pixel, in pixels from the top left.\n\n    // The game's settings for the Earth sky, which bloxdDefaultSkyLight reads.\n    luminance: f32,        // Exposure, above 0: lower is brighter.\n    turbidity: f32,        // Haze: higher is hazier.\n    rayleigh: f32,         // Air scattering: higher is more saturated.\n    yCameraOffset: f32,    // Blocks below the camera the sky is seen from.\n    tint: vec3f,           // RGB colour the sky is multiplied by.\n\n    // Drawn over the sky after this hook, in order: fog, then the day/night\n    // cycle's stars, then its sun and moon. Opacities are 0 when hidden.\n    fogColour: vec3f,      // The game's RGB fog colour; 0 when it has no fog.\n    fogAlpha: f32,         // 0 = no fog, 1 = only fogColour.\n    sunOpacity: f32,\n    moonOpacity: f32,\n    starOpacity: f32,\n\n    // The game's light colours, as BloxdLightIn has them on lit blocks.\n    skyLightColour: vec3f,     // RGB colour of skyLight; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n}\n\nstruct BloxdSky {\n    colour: vec3f, // RGB colour output, before fog and dithering.\n}\n\nfn bloxdDefaultVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return BloxdVertex(vertex.position);\n}\n\nfn bloxdDefaultSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return BloxdSurface(\n        surface.colour,\n#ifdef BLOXD_ALPHA\n        surface.alpha,\n#endif\n        vec3f(0.0),\n        surface.enchantColour,\n        surface.overlayColour,\n    );\n}\n\n// Apply this fragment's fog to colour, as the engine does.\nfn bloxdApplyFog(colour: vec3f, light: BloxdLightIn) -> vec3f {\n    return mix(colour, light.fogColour, light.fogAlpha);\n}\n\n// How the face's material and angle light it: directional light on its\n// diffuse colour, plus its emissive and ambient terms, clamped to 0-1.\nfn bloxdShading(light: BloxdLightIn) -> vec3f {\n    let diffuse = light.directional * light.diffuse;\n    return saturate(diffuse + light.emissive + light.ambient);\n}\n\n// The world's light at this fragment: the brightest of block, sky and held\n// light, none below ambientLightColour.\nfn bloxdWorldLight(light: BloxdLightIn) -> vec3f {\n    let ambientLight = light.ambientLightColour;\n    let blockLight = ambientLight + light.blockLight * (1.0 - ambientLight);\n    let skyLight = mix(ambientLight, light.skyLightColour, light.skyLight);\n    let heldLight = ambientLight + light.heldLight * (1.0 - ambientLight);\n    return max(max(blockLight, skyLight), heldLight);\n}\n\n// The surface's colour lit as the engine does, before emission and fog:\n// mixed with overlayColour, then bloxdShading, then mixed with\n// enchantColour, then bloxdWorldLight.\nfn bloxdLitColour(surface: BloxdSurface, light: BloxdLightIn) -> vec3f {\n    let overlay = surface.overlayColour;\n    let overlaid = mix(surface.colour, overlay.rgb, overlay.a);\n    let shaded = bloxdShading(light) * overlaid;\n    let enchant = surface.enchantColour;\n    let enchanted = mix(shaded, enchant.rgb, enchant.a);\n    return max(enchanted * bloxdWorldLight(light), vec3f(0.0));\n}\n\nfn bloxdDefaultLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    let lit = bloxdLitColour(surface, light);\n    return BloxdLight(bloxdApplyFog(lit + surface.emission, light));\n}\n\n// If you want to override the default hooks, define some in your pack.\n// Each program only runs its own hooks: liquids use bloxdLiquid*; models,\n// such as block models, items, players and mobs, use bloxdModel*; terrain\n// uses bloxdTerrain*; and the Earth sky uses bloxdSkyLight. Skyboxes and\n// the sun, moon and stars don't use hooks.\n// To run the same code in more than one, call one function from each.\n// bloxdCloudTexel, bloxdCloudSignedDistance and bloxdCloudSignedDistanceAhead\n// need bloxdCloudTexture, which runs once per texel outside any draw: it can\n// call the noise functions, but no other function above, derivative or discard.\n\n// fn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky\n// fn bloxdCloudTexture(texel: vec2i) -> f32\n"
                        }, 8043: tt => {
                          tt.exports = "// Every hook here returns its engine default. Modify the return values to start\n// building a shader pack. If you delete a hook, the default is used instead.\n\n// All blocks but water and block models use terrain hooks.\n#ifndef BLOXD_STRICT\n// Strict games keep terrain where it is. Without the #ifndef, this hook would\n// turn the whole shader pack off there.\nfn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Water uses liquid hooks. To share code with another hook, define a function\n// and call it from both places.\n#ifndef BLOXD_STRICT\nfn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Models: block models such as slabs and plants, items, players and mobs.\n#ifndef BLOXD_STRICT\nfn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// The Earth sky, which most games show, uses the sky hook. Skyboxes and the\n// sun, moon and stars don't use hooks.\nfn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky {\n    return bloxdDefaultSkyLight(sky);\n}\n"
                        }, 8034: tt => {
                          tt.exports = "// WGSL's functions and types, as packs can use them. For reference only. Every\n// detail is in the WGSL spec (https://www.w3.org/TR/WGSL/#builtin-functions).\n\n// Not WGSL: these names say which types or sizes functions take and return.\n// Each is the same throughout a call: max(v, vec3f(0.0)), not max(v, 0.0).\n// ANY:     any scalar or vector, bool included.\n// NUMERIC: any non-bool scalar or vector.\n// FLOAT:   floating point NUMERIC types: f32, vec2f, vec3f or vec4f.\n// INT:     integer NUMERIC types: i32 or u32, or a vector of these.\n// SCALAR:  scalar NUMERIC types: i32, u32 or f32.\n// N/C/R:   any vector or matrix size: 2, 3 or 4.\n\n// Types:\n// Scalars: bool, i32, u32, f32.\n// Vectors: vecN<scalar>, or vecNf, vecNi and vecNu for f32, i32, u32.\n// Matrices: matCxR<f32>, C columns of R rows, or matCxRf for f32.\n// Arrays: array<type, length>, where length is a constant.\n// Pointers: ptr<function, type> and ptr<private, type>.\n// Constructors convert: f32(i), vec3f(0.5), vec4f(colour, 1.0), vec3i(normal).\n\n// With vectors, a function returning NUMERIC, FLOAT or INT works per component.\n// Outside its domain, such as sqrt(x) with x < 0, a function's result is\n// indeterminate, and can differ between GPUs. If constant arguments yield an\n// indeterminate result, as in sqrt(-1.0), the pack won't compile.\n\n// Firefox won't allow consts to call the following: mix, smoothstep, reflect,\n// refract, faceForward, transpose, determinant, quantizeToF16, modf, frexp,\n// ldexp, extractBits, insertBits, bitcast, pack* or unpack*. The same goes for\n// a var's starting value outside a function, and a switch case: use a let in a\n// function, or a literal or an if. In a let, give mix, smoothstep, transpose\n// or determinant one typed argument if all are plain numbers or consts made of\n// them, as in smoothstep(0.2f, 0.8, 0.5).\n\n// Absolute value, i.e. the value with positive sign and equal magnitude.\n// The most negative i32, -2147483648, is returned unchanged.\nfn abs(e: NUMERIC) -> NUMERIC { ... }\n\n// Keep e between low and high. Expects low to be no greater than high.\nfn clamp(e: NUMERIC, low: NUMERIC, high: NUMERIC) -> NUMERIC {\n    return min(max(e, low), high);\n}\n\n// The larger of e1 and e2.\nfn max(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e1 < e2);\n}\n\n// The smaller of e1 and e2.\nfn min(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e2 < e1);\n}\n\n// -1 for negative e. 1 for positive e. 0 otherwise. Rejects unsigned e (u32).\nfn sign(e: NUMERIC) -> NUMERIC {\n    return NUMERIC(e > NUMERIC(0)) - NUMERIC(e < NUMERIC(0));\n}\n\n// Inverse cosine (cos() -> e), in radians from 0 to bloxdPi.\n// Expects abs(e) <= 1.\nfn acos(e: FLOAT) -> FLOAT {\n    return atan2(sqrt(1.0 - e * e), e);\n}\n\n// Inverse hyperbolic cosine (cosh() -> e), at least 0. Expects e >= 1.\nfn acosh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e - 1.0));\n}\n\n// Inverse sine (sin() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\n// Expects abs(e) <= 1.\nfn asin(e: FLOAT) -> FLOAT {\n    return atan2(e, sqrt(1.0 - e * e));\n}\n\n// Inverse hyperbolic sine (sinh() -> e).\nfn asinh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e + 1.0));\n}\n\n// Inverse tangent (tan() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\nfn atan(e: FLOAT) -> FLOAT { ... }\n\n// Inverse tangent (tan() -> y/x), in radians from -bloxdPi to bloxdPi.\n// The signs of y and x determine the correct quadrant.\nfn atan2(y: FLOAT, x: FLOAT) -> FLOAT { ... }\n\n// Inverse hyperbolic tangent (tanh() -> e). Expects abs(e) < 1.\nfn atanh(e: FLOAT) -> FLOAT {\n    return log((1.0 + e) / (1.0 - e)) * 0.5;\n}\n\n// Round e up to a whole number: ceil(-1.5) gives -1.0.\nfn ceil(e: FLOAT) -> FLOAT { ... }\n\n// Cosine of e, an angle in radians.\nfn cos(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic cosine of e.\nfn cosh(e: FLOAT) -> FLOAT {\n    return (exp(e) + exp(-e)) * 0.5;\n}\n\n// Radians to degrees.\nfn degrees(e: FLOAT) -> FLOAT {\n    return e * 57.295779513082322865;\n}\n\n// 2.71828 to the power of e (log() -> e).\nfn exp(e: FLOAT) -> FLOAT { ... }\n\n// 2 to the power of e (log2() -> e).\nfn exp2(e: FLOAT) -> FLOAT { ... }\n\n// Round e down to a whole number: floor(-1.5) gives -2.0.\nfn floor(e: FLOAT) -> FLOAT { ... }\n\n// Multiply e1 by e2, then add e3. Offers better numeric precision on some GPUs.\nfn fma(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * e2 + e3;\n}\n\n// How far e is above floor(e), from 0 to 1: fract(-1.25) gives 0.75.\nfn fract(e: FLOAT) -> FLOAT {\n    return e - floor(e);\n}\n\n// 1 divided by sqrt(e). Expects e > 0.\nfn inverseSqrt(e: FLOAT) -> FLOAT {\n    return 1.0 / sqrt(e);\n}\n\n// Reverse frexp: e1 times the e2-th power of 2, e.g. ldexp(0.75, 1) gives 1.5.\nfn ldexp(e1: f32, e2: i32) -> f32 {\n    return e1 * exp2(f32(e2));\n}\n\nfn ldexp(e1: vecNf, e2: vecNi) -> vecNf {\n    return e1 * exp2(vecNf(e2));\n}\n\n// Natural logarithm (exp() -> e). Expects e > 0.\nfn log(e: FLOAT) -> FLOAT { ... }\n\n// Base 2 logarithm (exp2() -> e). Expects e > 0.\nfn log2(e: FLOAT) -> FLOAT { ... }\n\n// Linear interpolation (lerp) between e1 and e2 using interpolation factor e3,\n// which can be an f32 even when FLOAT is a vector.\nfn mix(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * (1.0 - e3) + e2 * e3;\n}\n\n// Raise e1 to the power of e2. Expects e1 >= 0.\nfn pow(e1: FLOAT, e2: FLOAT) -> FLOAT {\n    return exp2(e2 * log2(e1));\n}\n\n// Round e to f16 precision, keeping it an f32. Expects abs(e) <= 65504.\nfn quantizeToF16(e: FLOAT) -> FLOAT { ... }\n\n// Degrees to radians.\nfn radians(e: FLOAT) -> FLOAT {\n    return e * 0.017453292519943295474;\n}\n\n// Round e to the nearest whole number. Halves go to even: 2.5 gives 2.0.\nfn round(e: FLOAT) -> FLOAT { ... }\n\n// Keep e between 0 and 1.\nfn saturate(e: FLOAT) -> FLOAT {\n    return clamp(e, FLOAT(0.0), FLOAT(1.0));\n}\n\n// Sine of e, an angle in radians.\nfn sin(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic sine of e.\nfn sinh(e: FLOAT) -> FLOAT {\n    return (exp(e) - exp(-e)) * 0.5;\n}\n\n// A smooth step(): 0 at edge0, 1 at edge1, flat beyond and curved between.\nfn smoothstep(edge0: FLOAT, edge1: FLOAT, x: FLOAT) -> FLOAT {\n    let t = saturate((x - edge0) / (edge1 - edge0));\n    return t * t * (3.0 - 2.0 * t);\n}\n\n// Square root. Expects e >= 0.\nfn sqrt(e: FLOAT) -> FLOAT { ... }\n\n// 1 when x >= edge, else 0.\nfn step(edge: FLOAT, x: FLOAT) -> FLOAT {\n    return select(FLOAT(0.0), FLOAT(1.0), edge <= x);\n}\n\n// Tangent of e, an angle in radians.\nfn tan(e: FLOAT) -> FLOAT {\n    return sin(e) / cos(e);\n}\n\n// Hyperbolic tangent of e.\nfn tanh(e: FLOAT) -> FLOAT {\n    return sinh(e) / cosh(e);\n}\n\n// Round e towards 0: trunc(-1.5) gives -1.0.\nfn trunc(e: FLOAT) -> FLOAT { ... }\n\n// There's no mod(): x % y truncates, keeping x's sign.\n// For GLSL's mod(x, y), use x - y * floor(x / y).\n\n// For each float, separate the fractional part from the whole-number part.\n// Shaders can't name the return types, so use let result = modf(e).\n// Then result.whole is trunc(e), and result.fract is e - result.whole.\nfn modf(e: FLOAT) -> struct { fract: FLOAT, whole: FLOAT } { ... }\n\n// For each float, separate the fraction (mantissa) from the integer exponent.\n// .fract * exp2(.exp) = e, with abs(.fract) at least 0.5, but less than 1.0, so\n// frexp(1.5) gives .fract 0.75 and .exp 1. For 0.0, .fract is 0.0, .exp is 0.\n// Shaders can't name the return types, so use let result = frexp(e).\n// Then result.fract is the mantissa and result.exp is the integer exponent.\nfn frexp(e: f32) -> struct { fract: f32, exp: i32 } { ... }\nfn frexp(e: vecNf) -> struct { fract: vecNf, exp: vecNi } { ... }\n\n// Cross product: a vector at right angles to both e1 and e2, or 0 when they're\n// parallel.\nfn cross(e1: vec3f, e2: vec3f) -> vec3f {\n    return vec3f(\n        e1.y * e2.z - e1.z * e2.y,\n        e1.z * e2.x - e1.x * e2.z,\n        e1.x * e2.y - e1.y * e2.x,\n    );\n}\n\n// The distance between points e1 and e2.\nfn distance(e1: FLOAT, e2: FLOAT) -> f32 {\n    return length(e1 - e2);\n}\n\n// Dot product: the sum of e1[i] * e2[i]. With unit vectors, it's the cosine\n// of the angle between them.\nfn dot(e1: vecN<SCALAR>, e2: vecN<SCALAR>) -> SCALAR {\n    var sum = SCALAR(0);\n    for (var i = 0; i < N; i++) {\n        sum += e1[i] * e2[i];\n    }\n    return sum;\n}\n\n// e1 if dot(e2, e3) < 0, else -e1. faceForward(n, d, n) turns a normal n to\n// face against a direction d.\nfn faceForward(e1: vecNf, e2: vecNf, e3: vecNf) -> vecNf {\n    return select(-e1, e1, dot(e2, e3) < 0.0);\n}\n\n// The length of e, its distance from 0.\nfn length(e: vecNf) -> f32 {\n    return sqrt(dot(e, e));\n}\n\nfn length(e: f32) -> f32 {\n    return abs(e);\n}\n\n// Scale e to length 1, keeping its direction. Expects length(e) > 0.\nfn normalize(e: vecNf) -> vecNf {\n    return e / length(e);\n}\n\n// Direction e1 reflected off a surface with normal e2. Expects e2 to have\n// length 1.\nfn reflect(e1: vecNf, e2: vecNf) -> vecNf {\n    return e1 - 2.0 * dot(e2, e1) * e2;\n}\n\n// Direction e1 bent through a surface with normal e2, where e3 is the ratio\n// of refractive indices, e.g. 1.0/1.33 from air into water. 0 where it\n// reflects instead. Expects e1 and e2 to have length 1.\nfn refract(e1: vecNf, e2: vecNf, e3: f32) -> vecNf {\n    let k = 1.0 - e3 * e3 * (1.0 - dot(e2, e1) * dot(e2, e1));\n    if (k < 0.0) {\n        return vecNf(0.0);\n    }\n    return e3 * e1 - (e3 * dot(e2, e1) + sqrt(k)) * e2;\n}\n\n// How much e scales area or volume, negative if it flips. There's no inverse().\nfn determinant(e: matNxN<f32>) -> f32 { ... }\n\n// e with its rows and columns swapped.\nfn transpose(e: matCxR<f32>) -> matRxC<f32> {\n    var t: matRxC<f32>;\n    for (var col = 0; col < C; col++) {\n        for (var row = 0; row < R; row++) {\n            t[row][col] = e[col][row];\n        }\n    }\n    return t;\n}\n\n// Bit 0 is the lowest.\n\n// The number of 0 bits above the highest 1 bit: 32 when e is 0.\nfn countLeadingZeros(e: INT) -> INT { ... }\n\n// The number of 1 bits.\nfn countOneBits(e: INT) -> INT { ... }\n\n// The number of 0 bits below the lowest 1 bit: 32 when e is 0.\nfn countTrailingZeros(e: INT) -> INT { ... }\n\n// e's bits in reverse order: bit 0 swaps with bit 31, bit 1 with 30, etc.\nfn reverseBits(e: INT) -> INT { ... }\n\n// The count bits of e starting at bit offset, moved down to bit 0. For i32,\n// the highest of them also fills every bit above. Expects offset + count <= 32.\nfn extractBits(e: INT, offset: u32, count: u32) -> INT { ... }\n\n// e with count bits starting at bit offset replaced by the lowest count bits\n// of newbits. Expects offset + count <= 32.\nfn insertBits(e: INT, newbits: INT, offset: u32, count: u32) -> INT { ... }\n\n// The index of the highest 1 bit, or for a negative i32 the highest 0 bit.\n// All bits set (-1 as i32) when there's no such bit.\nfn firstLeadingBit(e: INT) -> INT { ... }\n\n// The index of the lowest 1 bit. All bits set (-1 as i32) when e is 0.\nfn firstTrailingBit(e: INT) -> INT { ... }\n\n// Whether every component of e is true.\nfn all(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (!e[i]) {\n            return false;\n        }\n    }\n    return true;\n}\n\n// Whether any component of e is true.\nfn any(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (e[i]) {\n            return true;\n        }\n    }\n    return false;\n}\n\n// Choose between f and t based on cond. The argument order may surprise you.\n// WGSL has no ternary operator (cond ? t : f). All arguments are evaluated.\n// When ANY is a vector, cond can be a vecN<bool>.\nfn select(f: ANY, t: ANY, cond: bool) -> ANY {\n    if (cond) {\n        return t;\n    }\n    return f;\n}\n\n// Read the bits of e as type TO, e.g. bitcast<u32>(x) for hashing.\n// TO and FROM are NUMERIC types of the same size.\nfn bitcast<TO>(e: FROM) -> TO { ... }\n\n// Floats packed into a u32's bits, and unpacked. The spec rounds halves up;\n// some GPUs round them to even.\n\n// Pack four floats, clamped to -1 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8snorm(e: vec4f) -> u32 {\n    let v = vec4i(floor(0.5 + 127.0 * clamp(e, vec4f(-1.0), vec4f(1.0))));\n    let bytes = bitcast<vec4u>(v) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack four floats, clamped to 0 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8unorm(e: vec4f) -> u32 {\n    let bytes = vec4u(floor(0.5 + 255.0 * saturate(e)));\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack two floats, clamped to -1 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16snorm(e: vec2f) -> u32 {\n    let v = vec2i(floor(0.5 + 32767.0 * clamp(e, vec2f(-1.0), vec2f(1.0))));\n    let halves = bitcast<vec2u>(v) & vec2u(0xffff);\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats, clamped to 0 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16unorm(e: vec2f) -> u32 {\n    let halves = vec2u(floor(0.5 + 65535.0 * saturate(e)));\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats into a u32 as f16s: e.x in bits 0-15, e.y above.\n// Expects abs(e) <= 65504.\nfn pack2x16float(e: vec2f) -> u32 { ... }\n\n// Reverse pack4x8snorm: four floats from -1 to 1.\nfn unpack4x8snorm(e: u32) -> vec4f {\n    let v = bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n    return max(vec4f(v) / 127.0, vec4f(-1.0));\n}\n\n// Reverse pack4x8unorm: four floats from 0 to 1.\nfn unpack4x8unorm(e: u32) -> vec4f {\n    let v = (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n    return vec4f(v) / 255.0;\n}\n\n// Reverse pack2x16snorm: two floats from -1 to 1.\nfn unpack2x16snorm(e: u32) -> vec2f {\n    let v = bitcast<vec2i>(vec2u(e) << vec2u(16, 0)) >> vec2u(16);\n    return max(vec2f(v) / 32767.0, vec2f(-1.0));\n}\n\n// Reverse pack2x16unorm: two floats from 0 to 1.\nfn unpack2x16unorm(e: u32) -> vec2f {\n    let v = (vec2u(e) >> vec2u(0, 16)) & vec2u(0xffff);\n    return vec2f(v) / 65535.0;\n}\n\n// Reverse pack2x16float.\nfn unpack2x16float(e: u32) -> vec2f { ... }\n\n// Four 8-bit integers in a u32. These come from a WGSL language extension that\n// Chrome and Edge have had since version 123, and Firefox and Safari since\n// their first WebGPU release; a pack calling one won't compile in an older\n// browser.\n\n// Pack the lowest 8 bits of each of e's i32s into a u32: e.x in bits 0-7, etc.\nfn pack4xI8(e: vec4i) -> u32 {\n    let bytes = bitcast<vec4u>(e) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Like pack4xI8, for u32s.\nfn pack4xU8(e: vec4u) -> u32 {\n    let bytes = e & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// pack4xI8, with e clamped to -128 to 127 first.\nfn pack4xI8Clamp(e: vec4i) -> u32 {\n    return pack4xI8(clamp(e, vec4i(-128), vec4i(127)));\n}\n\n// pack4xU8, with e clamped to 0 to 255 first.\nfn pack4xU8Clamp(e: vec4u) -> u32 {\n    return pack4xU8(clamp(e, vec4u(0), vec4u(255)));\n}\n\n// Reverse pack4xI8: four i32s from -128 to 127.\nfn unpack4xI8(e: u32) -> vec4i {\n    return bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n}\n\n// Reverse pack4xU8: four u32s from 0 to 255.\nfn unpack4xU8(e: u32) -> vec4u {\n    return (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n}\n\n// dot() of the 4 i32s in e1 and e2, as unpack4xI8 reads them.\nfn dot4I8Packed(e1: u32, e2: u32) -> i32 {\n    return dot(unpack4xI8(e1), unpack4xI8(e2));\n}\n\n// dot() of the 4 u32s in e1 and e2, as unpack4xU8 reads them.\nfn dot4U8Packed(e1: u32, e2: u32) -> u32 {\n    return dot(unpack4xU8(e1), unpack4xU8(e2));\n}\n\n// Derivatives: how much e changes from one pixel to the next. Only in code a\n// surface or light hook reaches, and not where a per-fragment value, such as\n// a hook input, decides whether the call runs:\n// - inside an if, loop or switch that tests one\n// - after an early return under such a test\n// - right of a && or || that starts with one\n// Coarse versions can share one value across each 2x2 block of pixels; Fine\n// versions can't. The plain names might be either, chosen by the GPU.\n\n// The change in e from this pixel to the one on its right.\nfn dpdx(e: FLOAT) -> FLOAT { ... }\nfn dpdxCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdxFine(e: FLOAT) -> FLOAT { ... }\n\n// The change in e from this pixel to the one above it, same behaviour as GLSL.\n// Normally in WGSL, dpdy looks at the one below, so the engine negates it.\nfn dpdy(e: FLOAT) -> FLOAT { ... }\nfn dpdyCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdyFine(e: FLOAT) -> FLOAT { ... }\n\n// The total magnitude of changes in e to the right and above.\nfn fwidth(e: FLOAT) -> FLOAT {\n    return abs(dpdx(e)) + abs(dpdy(e));\n}\n\n// fwidth, from the Coarse derivatives.\nfn fwidthCoarse(e: FLOAT) -> FLOAT {\n    return abs(dpdxCoarse(e)) + abs(dpdyCoarse(e));\n}\n\n// fwidth, from the Fine derivatives.\nfn fwidthFine(e: FLOAT) -> FLOAT {\n    return abs(dpdxFine(e)) + abs(dpdyFine(e));\n}\n\n// Not available in packs, and what to use instead:\n// - f16: use f32. quantizeToF16 rounds to f16 precision, and pack2x16float\n//   stores two f16s in a u32.\n// - Textures, samplers and texture*: surface and light hooks can read atlas\n//   textures with bloxdTexel, bloxdTexelNeighbourhood and bloxdTextureSize,\n//   and any hook can read a built-in noise texture through the noise\n//   functions (bloxdValueNoise* and bloxdGradientNoise*).\n// - Buffers, buffer* and arrayLength: put data in a const array<type, length>.\n// - Atomics, atomic*, storageBarrier, textureBarrier, workgroupBarrier and\n//   workgroupUniformLoad: use a var. Each vertex and pixel gets its own.\n// - subgroup* and quad*: dpdx and dpdy give changes from one pixel to the next.\n"
                        }
                      }; Object.freeze(modules);
                      for (const tt in modules) Object.freeze(modules[tt]);