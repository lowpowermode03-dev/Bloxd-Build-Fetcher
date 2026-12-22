export const id = 108;
export const ids = [108, 128];
export const modules = {
    7668: (FF, LF, yF) => {
        yF.r(LF), yF.d(LF, {
          default: () => Up
        });
        var EF = yF(70),
          VF = yF(1302),
          UF = yF.n(VF),
          ZF = yF(2008),
          pF = yF(2014),
          uF = yF(15),
          HF = yF(87),
          NF = yF(7672),
          rF = yF(7677),
          AF = yF(7686),
          CF = yF(5405),
          JF = yF(1343);
        const GF = "/textures/docs/icons";

        function eF(FF) {
          let {
            name: LF,
            isTinted: yF,
            className: EF,
            style: VF
          } = FF;
          const ZF = `${GF}/${LF}.png`;
          return yF ? (0, JF.jsxs)("span", {
            className: UF()("DocsPixelIcon", "Tinted", EF),
            "aria-hidden": "true",
            style: VF,
            children: [(0, JF.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${ZF}")`,
                WebkitMaskImage: `url("${ZF}")`
              }
            }), (0, JF.jsx)("img", {
              src: ZF,
              alt: ""
            })]
          }) : (0, JF.jsx)("img", {
            className: UF()("DocsPixelIcon", EF),
            src: ZF,
            alt: "",
            "aria-hidden": "true",
            style: VF
          })
        }
        const bF = 1500;

        function vF() {
          const [FF, LF] = (0, EF.useState)(null);
          (0, EF.useEffect)((() => {
            if (null === FF) return;
            const yF = setTimeout((() => {
              LF(null)
            }), bF);
            return () => {
              clearTimeout(yF)
            }
          }), [FF]);
          return [FF, FF => {
            (0, CF.f)(FF).then((() => {
              LF({
                text: FF,
                failed: !1
              })
            }), (yF => {
              console.error("Could not copy to the clipboard", yF), LF({
                text: FF,
                failed: !0
              })
            }))
          }]
        }

        function QF(FF) {
          let {
            text: LF,
            label: yF,
            className: EF
          } = FF;
          const [VF, ZF] = vF(), pF = !1 === (null === VF || void 0 === VF ? void 0 : VF.failed);
          return (0, JF.jsxs)("button", {
            type: "button",
            className: UF()("DocsCopyButton", EF, {
              Copied: pF
            }),
            title: "Copy to clipboard",
            "aria-label": yF ? void 0 : `Copy ${LF}`,
            onClick: FF => {
              FF.stopPropagation(), ZF(LF)
            },
            children: [(0, JF.jsx)(eF, {
              name: pF ? "check" : "copy"
            }), yF && (0, JF.jsx)("span", {
              children: pF ? "Copied" : null !== VF && void 0 !== VF && VF.failed ? "Copy failed" : yF
            })]
          })
        }
        const MF = "vec[234N][fiuh]?|mat[234CRN]x[234CRN][fh]?",
          wF = new RegExp(`(?:${MF}|array|ptr)<[^<>]*(?:<[^<>]*>[^<>]*)?>|(?:vec[234N][fiuh]|mat[234CRN]x[234CRN][fh]|f32|f16|i32|u32)\\b`, "y");

        function aF(FF, LF) {
          let yF = "",
            EF = 0;
          for (; EF < FF.length;) {
            var VF;
            const UF = null !== (VF = FF[EF - 1]) && void 0 !== VF ? VF : " ",
              ZF = !/[\w`#.]/.test(UF) ? RF(FF, EF, LF) : 0;
            ZF > 0 ? (yF += `\`${FF.slice(EF,EF+ZF)}\``, EF += ZF) : (yF += FF[EF], EF++)
          }
          return yF
        }

        function RF(FF, LF, yF) {
          var EF;
          const VF = FF.slice(LF),
            UF = /^#(?:ifdef|ifndef|else|endif|define)\b/.exec(VF);
          if (UF) return UF[0].length;
          const ZF = /^[\w-]+\.(?:png|md|wgsl|json|zip)\b/.exec(VF);
          if (ZF) return ZF[0].length;
          wF.lastIndex = 0;
          const pF = wF.exec(VF);
          if (pF) return pF[0].length + gF(VF, pF[0].length);
          const uF = /^!?([A-Za-z_]\w*)/.exec(VF);
          if (!uF) return 0;
          const HF = uF[1],
            NF = /^(?:bloxd[A-Z0-9]|Bloxd[A-Z]|BLOXD_)/.test(HF);
          let rF = uF[0].length;
          if ((NF || /^[a-z]/.test(HF)) && "*" === VF[rF] && !/\w/.test(null !== (EF = VF[rF + 1]) && void 0 !== EF ? EF : "")) return rF + 1;
          const AF = /^<[\w<>, ]*>/.exec(VF.slice(rF)),
            CF = rF + (AF && yF.has(HF) ? AF[0].length : 0),
            JF = gF(VF, CF);
          if (JF > 0 && (NF || yF.has(HF))) rF = CF + JF;
          else if (!NF && ! function(FF, LF) {
              return LF.has(FF) && !qF.has(FF) || /^[a-z][a-z0-9]*[A-Z0-9]\w*$/.test(FF)
            }(HF, yF)) return 0;
          const GF = /^(?:\.[A-Za-z_]\w*)+/.exec(VF.slice(rF));
          return rF + (GF ? GF[0].length : 0)
        }
        const qF = new Set("abs all any ceil clamp cross degrees distance dot exp floor length log max min pow radians round select sign step".split(" "));

        function gF(FF, LF) {
          if ("(" !== FF[LF]) return 0;
          let yF = 0;
          for (let EF = LF; EF < FF.length; EF++)
            if ("(" === FF[EF]) yF++;
            else if (")" === FF[EF] && (yF--, 0 === yF)) return EF - LF + 1;
          return 0
        }

        function fF(FF, LF) {
          const yF = [];
          let EF = [],
            VF = [],
            UF = !1;
          const ZF = () => {
              EF.length > 0 && (yF.push(aF(EF.join(" "), LF)), EF = [])
            },
            pF = () => {
              VF.length > 0 && (yF.push(VF.map((FF => `- ${aF(FF,LF)}`)).join("\n")), VF = []), UF = !1
            };
          for (const uF of FF) {
            const FF = /^([A-Z][A-Z/]+):\s+(.*)$/.exec(uF);
            "" === uF.trim() ? (ZF(), pF()) : uF.startsWith("- ") ? (ZF(), VF.push(uF.slice(2))) : FF ? (ZF(), VF.push(`**${FF[1]}**: ${FF[2]}`)) : /^\s/.test(uF) && VF.length > 0 ? VF[VF.length - 1] += ` ${uF.trim()}` : UF ? VF.push(uF) : /^\w+:$/.test(uF) && 0 === EF.length ? (pF(), EF.push(uF), ZF(), UF = !0) : (pF(), EF.push(uF))
          }
          return ZF(), pF(), yF.join("\n\n")
        }
        NF.b.registerLanguage("javascript", rF.b), NF.b.registerLanguage("typescript", AF.e), NF.b.registerLanguage("wgsl", (function(FF) {
          return {
            name: "WGSL",
            keywords: {
              keyword: "alias break case const const_assert continue continuing default discard else fn for if let loop override return struct switch var while private function",
              type: "bool f16 f32 i32 u32 array atomic ptr",
              literal: ["true", "false"]
            },
            contains: [FF.C_LINE_COMMENT_MODE, FF.C_BLOCK_COMMENT_MODE, {
              scope: "meta",
              match: /^\s*#(?:ifdef|ifndef|else|endif|define)\b.*$/
            }, {
              scope: "type",
              match: new RegExp(`\\b(?:${MF}|Bloxd\\w*)\\b`)
            }, {
              scope: "number",
              match: /\b(?:0[xX][0-9a-fA-F]+|\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)[fhiu]?\b/
            }, {
              scope: "title.function",
              match: /\b(?!(?:if|for|while|switch|return|loop)\b)[A-Za-z_]\w*(?=\s*(?:<[\w<>, ]*>)?\()/
            }]
          }
        }));
        const tF = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript",
            wgsl: "wgsl"
          },
          XF = {
            javascript: "JavaScript",
            typescript: "TypeScript",
            wgsl: "WGSL"
          },
          kF = 24;

        function PF(FF) {
          let {
            code: LF,
            lang: yF,
            compact: VF = !1
          } = FF;
          const ZF = (0, EF.useMemo)((() => function(FF, LF) {
              const yF = tF[LF];
              return yF ? NF.b.highlight(FF, {
                language: yF
              }).value : FF.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(LF, yF)), [LF, yF]),
            pF = LF.split("\n").length,
            uF = !VF && pF > kF + 6,
            [HF, rF] = (0, EF.useState)(!1),
            AF = tF[yF];
          return (0, JF.jsxs)("div", {
            className: UF()("DocsCodeBlock", {
              Compact: VF,
              Collapsed: uF && !HF
            }),
            children: [!VF && (0, JF.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, JF.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: AF ? XF[AF] : "Text"
              }), (0, JF.jsx)(QF, {
                text: LF,
                label: "Copy"
              })]
            }), (0, JF.jsx)("pre", {
              children: (0, JF.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: ZF
                }
              })
            }), uF && (0, JF.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": HF,
              onClick: () => {
                rF(!HF)
              },
              children: [(0, JF.jsx)(eF, {
                name: HF ? "chevron-up" : "chevron-down"
              }), HF ? "Show less" : `Show all ${pF} lines`]
            })]
          })
        }
        var nF = yF(7717);
        var IF = yF(7693);
        const DF = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function WF(FF) {
          const LF = new Map;
          let yF, EF = [],
            VF = !1;
          const UF = () => {
            yF && LF.set(yF.name, yF.lines.join("\n").trimEnd())
          };
          for (const ZF of FF.split("\n")) {
            const FF = ZF.match(DF);
            VF || ZF.startsWith("/*") ? (VF || (UF(), yF = void 0), EF.push(ZF), VF = !ZF.includes("*/")) : FF ? (UF(), yF = {
              name: FF[1],
              lines: [...EF, ZF]
            }, EF = []) : yF && (ZF.startsWith(" ") || ZF.startsWith("\t") || /^[}\])|]/.test(ZF)) ? yF.lines.push(ZF) : yF && "" !== ZF.trim() && (UF(), yF = void 0)
          }
          return UF(), LF
        }
        var KF = yF(7701),
          cF = yF(7706),
          mF = yF(7709);
        const hF = "# Block Textures\n\nThe 1018 block textures a shader pack can name, the texture pack files and the\nblocks that use them. After `bloxdTextureId`, case and underscores don't matter,\nso `bloxdTextureIdGrassTop` and `bloxdTextureId_grass_top` are the same texture.\nAnimated textures are named without their frame number.\nSee `bloxdTexel` in `bloxd-api.wgsl` for how to read them.\n\n| Name                                           | File                                          | Blocks |\n| ---------------------------------------------- | --------------------------------------------- | --- |\n| `bloxdTextureIdAlloyKilnBack`                  | `alloy_kiln_back.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnFront`                 | `alloy_kiln_front.png`                        | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSide`                  | `alloy_kiln_side.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSideRunning`           | `alloy_kiln_side_running0.png` (0-3)          | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnTop`                   | `alloy_kiln_top.png`                          | Alloy Kiln |\n| `bloxdTextureIdAndesiteBrick`                  | `andesite_brick.png`                          | Andesite Bricks, Andesite Bricks Slab, Andesite Bricks Stairs |\n| `bloxdTextureIdAppleBlockBottom`               | `apple_block_bottom.png`                      | Apple Block |\n| `bloxdTextureIdAppleBlockSide`                 | `apple_block_side.png`                        | Apple Block |\n| `bloxdTextureIdAppleBlockTop`                  | `apple_block_top.png`                         | Apple Block |\n| `bloxdTextureIdArmourLuckyBlock`               | `armour_lucky_block.png`                      | Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockRare`           | `armour_lucky_block_rare.png`                 | Rare Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockSuper`          | `armour_lucky_block_super.png`                | Super Armour Lucky Block |\n| `bloxdTextureIdAsh`                            | `ash.png`                                     | Ash |\n| `bloxdTextureIdAtomicBenchSide`                | `atomic_bench_side.png`                       | Atomic Bench |\n| `bloxdTextureIdAtomicBenchTop`                 | `atomic_bench_top.png`                        | Atomic Bench |\n| `bloxdTextureIdAtomicBombSide`                 | `atomic_bomb_side.png`                        | Atomic Bomb |\n| `bloxdTextureIdAtomicBombTop`                  | `atomic_bomb_top.png`                         | Atomic Bomb |\n| `bloxdTextureIdAtomicSpire`                    | `atomic_spire.png`                            | _Atomic Spire |\n| `bloxdTextureIdAutoBenchBack`                  | `auto_bench_back.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchFront`                 | `auto_bench_front.png`                        | Assembler |\n| `bloxdTextureIdAutoBenchSide`                  | `auto_bench_side.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchSideRunning`           | `auto_bench_side_running0.png` (0-3)          | Assembler |\n| `bloxdTextureIdAutoBenchTop`                   | `auto_bench_top.png`                          | Assembler |\n| `bloxdTextureIdAutocrafterBottom`              | `autocrafter_bottom.png`                      | Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteBottom`        | `autocrafter_lunite_bottom.png`               | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteSide`          | `autocrafter_lunite_side.png`                 | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterSide`                | `autocrafter_side.png`                        | Auto Crafter |\n| `bloxdTextureIdBananaBlockSide`                | `banana_block_side.png`                       | Banana Block |\n| `bloxdTextureIdBananaBlockTop`                 | `banana_block_top.png`                        | Banana Block |\n| `bloxdTextureIdBatteryCasing`                  | `battery_casing.png`                          | Battery Casing, Battery Controller |\n| `bloxdTextureIdBatteryCell`                    | `battery_cell.png`                            | Battery Cell |\n| `bloxdTextureIdBatteryCellBottom`              | `battery_cell_bottom.png`                     | Battery Cell |\n| `bloxdTextureIdBatteryCellRunning`             | `battery_cell_running0.png` (0-3)             | Battery Cell |\n| `bloxdTextureIdBatteryCellTop`                 | `battery_cell_top.png`                        | Battery Cell |\n| `bloxdTextureIdBatteryControllerFront`         | `battery_controller_front.png`                | Battery Controller |\n| `bloxdTextureIdBatteryControllerFrontRunning`  | `battery_controller_front_running0.png` (0-3) | Battery Controller |\n| `bloxdTextureIdBeacon`                         | `beacon.png`                                  | Beacon |\n| `bloxdTextureIdBedrock`                        | `bedrock.png`                                 | Bedrock |\n| `bloxdTextureIdBeetrootBlockBottom`            | `beetroot_block_bottom.png`                   | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockSide`              | `beetroot_block_side.png`                     | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockTop`               | `beetroot_block_top.png`                      | Beetroot Block |\n| `bloxdTextureIdBeltDropSide`                   | `belt_drop_side.png`                          | Belt Drop |\n| `bloxdTextureIdBeltDropTop`                    | `belt_drop_top.png`                           | Belt Drop |\n| `bloxdTextureIdBeltLiftSide`                   | `belt_lift_side.png`                          | Belt Lift |\n| `bloxdTextureIdBeltLiftTop`                    | `belt_lift_top.png`                           | Belt Lift |\n| `bloxdTextureIdBeltLoaderSlabFront`            | `belt_loader_slab_front.png`                  | Belt Loader |\n| `bloxdTextureIdBeltLoaderTop`                  | `belt_loader_top.png`                         | Belt Loader |\n| `bloxdTextureIdBeltTunnelBack`                 | `belt_tunnel_back.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelExitTop`              | `belt_tunnel_exit_top.png`                    | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelMouth`                | `belt_tunnel_mouth.png`                       | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelSide`                 | `belt_tunnel_side.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelTop`                  | `belt_tunnel_top.png`                         | Belt Tunnel |\n| `bloxdTextureIdBlackConcrete`                  | `black_concrete.png`                          | Black Concrete, Black Concrete Slab, Black Concrete Stairs |\n| `bloxdTextureIdBlackGlazedTerracotta`          | `black_glazed_terracotta.png`                 | Black Ceramic |\n| `bloxdTextureIdBlackPlanks`                    | `black_planks.png`                            | Black Planks |\n| `bloxdTextureIdBlackPortal`                    | `black_portal0.png` (0-3)                     | Black Portal |\n| `bloxdTextureIdBlackSpawnBlockSide`            | `black_spawn_block_side.png`                  | Spawn Block (Black) |\n| `bloxdTextureIdBlackSpawnBlockTop`             | `black_spawn_block_top.png`                   | Spawn Block (Black) |\n| `bloxdTextureIdBlockDestroyerTntSide`          | `block_destroyer_tnt_side.png`                | Block Destroyer TNT |\n| `bloxdTextureIdBlockDestroyerTntTop`           | `block_destroyer_tnt_top.png`                 | Block Destroyer TNT |\n| `bloxdTextureIdBlueConcrete`                   | `blue_concrete.png`                           | Blue Concrete, Blue Concrete Slab, Blue Concrete Stairs |\n| `bloxdTextureIdBlueGenSpawnCoal`               | `blue_gen_spawn_coal.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnIron`               | `blue_gen_spawn_iron.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnTop`                | `blue_gen_spawn_top.png`                      | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGlazedTerracotta`           | `blue_glazed_terracotta.png`                  | Blue Ceramic |\n| `bloxdTextureIdBlueLuckyBlock`                 | `blue_lucky_block.png`                        | Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockRare`             | `blue_lucky_block_rare.png`                   | Rare Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockSuper`            | `blue_lucky_block_super.png`                  | Super Armour Lucky Block |\n| `bloxdTextureIdBluePlanks`                     | `blue_planks.png`                             | Blue Planks |\n| `bloxdTextureIdBluePortal`                     | `blue_portal0.png` (0-3)                      | Blue Portal |\n| `bloxdTextureIdBlueSpawnBlockSide`             | `blue_spawn_block_side.png`                   | Spawn Block (Blue) |\n| `bloxdTextureIdBlueSpawnBlockTop`              | `blue_spawn_block_top.png`                    | Goal Block (Blue), Spawn Block (Blue) |\n| `bloxdTextureIdBoneBlockSide`                  | `bone_block_side.png`                         | Bone Block |\n| `bloxdTextureIdBoneBlockTop`                   | `bone_block_top.png`                          | Bone Block |\n| `bloxdTextureIdBookshelf`                      | `bookshelf.png`                               | Bookshelf |\n| `bloxdTextureIdBookshelf1`                     | `bookshelf_1.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf2`                     | `bookshelf_2.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf3`                     | `bookshelf_3.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf4`                     | `bookshelf_4.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf5`                     | `bookshelf_5.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelfEmpty`                 | `bookshelf_empty.png`                         | Empty Bookshelf |\n| `bloxdTextureIdBouncyBombBlock`                | `bouncy_bomb_block.png`                       | Bouncy Bomb Block |\n| `bloxdTextureIdBowlingAlleyFloor`              | `bowling_alley_floor.png`                     | Bowling Alley Floor |\n| `bloxdTextureIdBreadBlockBack`                 | `bread_block_back.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockFront`                | `bread_block_front.png`                       | Bread Block |\n| `bloxdTextureIdBreadBlockSide`                 | `bread_block_side.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockTop`                  | `bread_block_top.png`                         | Bread Block |\n| `bloxdTextureIdBrick`                          | `brick.png`                                   | Bricks, Bricks Slab, Bricks Stairs |\n| `bloxdTextureIdBrownConcrete`                  | `brown_concrete.png`                          | Brown Concrete, Brown Concrete Slab, Brown Concrete Stairs |\n| `bloxdTextureIdBrownGlazedTerracotta`          | `brown_glazed_terracotta.png`                 | Brown Ceramic |\n| `bloxdTextureIdBrownMushroomBlock`             | `brown_mushroom_block.png`                    | Brown Mushroom Block |\n| `bloxdTextureIdBrownPlanks`                    | `brown_planks.png`                            | Brown Planks |\n| `bloxdTextureIdBrownPortal`                    | `brown_portal0.png` (0-3)                     | Brown Portal |\n| `bloxdTextureIdBrownSpawnBlockSide`            | `brown_spawn_block_side.png`                  | Spawn Block (Brown) |\n| `bloxdTextureIdBrownSpawnBlockTop`             | `brown_spawn_block_top.png`                   | Spawn Block (Brown) |\n| `bloxdTextureIdBuildingLuckyBlock`             | `building_lucky_block.png`                    | Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockRare`         | `building_lucky_block_rare.png`               | Rare Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockSuper`        | `building_lucky_block_super.png`              | Super Building Lucky Block |\n| `bloxdTextureIdBurnerDrillBack`                | `burner_drill_back.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillBottom`              | `burner_drill_bottom.png`                     | Burner Drill |\n| `bloxdTextureIdBurnerDrillFront`               | `burner_drill_front.png`                      | Burner Drill |\n| `bloxdTextureIdBurnerDrillSide`                | `burner_drill_side.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillSideRunning`         | `burner_drill_side_running0.png` (0-3)        | Burner Drill |\n| `bloxdTextureIdBurnerDrillTop`                 | `burner_drill_top.png`                        | Burner Drill |\n| `bloxdTextureIdCactusDry`                      | `cactus_dry.png`                              | Dry Fat Cactus |\n| `bloxdTextureIdCactusTop`                      | `cactus_top.png`                              | Fat Cactus |\n| `bloxdTextureIdCarrotBlockBottom`              | `carrot_block_bottom.png`                     | Carrot Block |\n| `bloxdTextureIdCarrotBlockSide`                | `carrot_block_side.png`                       | Carrot Block |\n| `bloxdTextureIdCarrotBlockTop`                 | `carrot_block_top.png`                        | Carrot Block, Carrot Helper |\n| `bloxdTextureIdCarvedMessyStone`               | `carved_messy_stone.png`                      | Carved Messy Stone |\n| `bloxdTextureIdCarvedPumpkin`                  | `carved_pumpkin.png`                          | Carved Pumpkin |\n| `bloxdTextureIdCentrifugeBack`                 | `centrifuge_back.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeBackRunning`          | `centrifuge_back_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeBottom`               | `centrifuge_bottom.png`                       | Centrifuge |\n| `bloxdTextureIdCentrifugeSide`                 | `centrifuge_side.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlip`             | `centrifuge_side_flip.png`                    | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlipRunning`      | `centrifuge_side_flip_running0.png` (0-3)     | Centrifuge |\n| `bloxdTextureIdCentrifugeSideRunning`          | `centrifuge_side_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeTop`                  | `centrifuge_top.png`                          | Centrifuge |\n| `bloxdTextureIdChalk`                          | `chalk.png`                                   | Chalk |\n| `bloxdTextureIdChalkBlack`                     | `chalk_black.png`                             | Black Chalk, Black Chalk Slab, Black Chalk Stairs |\n| `bloxdTextureIdChalkBlue`                      | `chalk_blue.png`                              | Blue Chalk, Blue Chalk Slab, Blue Chalk Stairs |\n| `bloxdTextureIdChalkBricksBlack`               | `chalk_bricks_black.png`                      | Black Chalk Bricks, Black Chalk Bricks Slab, Black Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBlue`                | `chalk_bricks_blue.png`                       | Blue Chalk Bricks, Blue Chalk Bricks Slab, Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBrown`               | `chalk_bricks_brown.png`                      | Brown Chalk Bricks, Brown Chalk Bricks Slab, Brown Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksCyan`                | `chalk_bricks_cyan.png`                       | Cyan Chalk Bricks, Cyan Chalk Bricks Slab, Cyan Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGray`                | `chalk_bricks_gray.png`                       | Gray Chalk Bricks, Gray Chalk Bricks Slab, Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGreen`               | `chalk_bricks_green.png`                      | Green Chalk Bricks, Green Chalk Bricks Slab, Green Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightBlue`           | `chalk_bricks_light_blue.png`                 | Light Blue Chalk Bricks, Light Blue Chalk Bricks Slab, Light Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightGray`           | `chalk_bricks_light_gray.png`                 | Light Gray Chalk Bricks, Light Gray Chalk Bricks Slab, Light Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLime`                | `chalk_bricks_lime.png`                       | Lime Chalk Bricks, Lime Chalk Bricks Slab, Lime Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksMagenta`             | `chalk_bricks_magenta.png`                    | Magenta Chalk Bricks, Magenta Chalk Bricks Slab, Magenta Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksOrange`              | `chalk_bricks_orange.png`                     | Orange Chalk Bricks, Orange Chalk Bricks Slab, Orange Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPink`                | `chalk_bricks_pink.png`                       | Pink Chalk Bricks, Pink Chalk Bricks Slab, Pink Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPurple`              | `chalk_bricks_purple.png`                     | Purple Chalk Bricks, Purple Chalk Bricks Slab, Purple Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksRed`                 | `chalk_bricks_red.png`                        | Red Chalk Bricks, Red Chalk Bricks Slab, Red Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksSlabSideBlack`       | `chalk_bricks_slab_side_black.png`            | Black Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBlue`        | `chalk_bricks_slab_side_blue.png`             | Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBrown`       | `chalk_bricks_slab_side_brown.png`            | Brown Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideCyan`        | `chalk_bricks_slab_side_cyan.png`             | Cyan Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGray`        | `chalk_bricks_slab_side_gray.png`             | Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGreen`       | `chalk_bricks_slab_side_green.png`            | Green Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightBlue`   | `chalk_bricks_slab_side_light_blue.png`       | Light Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightGray`   | `chalk_bricks_slab_side_light_gray.png`       | Light Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLime`        | `chalk_bricks_slab_side_lime.png`             | Lime Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideMagenta`     | `chalk_bricks_slab_side_magenta.png`          | Magenta Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideOrange`      | `chalk_bricks_slab_side_orange.png`           | Orange Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePink`        | `chalk_bricks_slab_side_pink.png`             | Pink Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePurple`      | `chalk_bricks_slab_side_purple.png`           | Purple Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideRed`         | `chalk_bricks_slab_side_red.png`              | Red Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideWhite`       | `chalk_bricks_slab_side_white.png`            | White Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideYellow`      | `chalk_bricks_slab_side_yellow.png`           | Yellow Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksWhite`               | `chalk_bricks_white.png`                      | White Chalk Bricks, White Chalk Bricks Slab, White Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksYellow`              | `chalk_bricks_yellow.png`                     | Yellow Chalk Bricks, Yellow Chalk Bricks Slab, Yellow Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBrown`                     | `chalk_brown.png`                             | Brown Chalk, Brown Chalk Slab, Brown Chalk Stairs |\n| `bloxdTextureIdChalkCyan`                      | `chalk_cyan.png`                              | Cyan Chalk, Cyan Chalk Slab, Cyan Chalk Stairs |\n| `bloxdTextureIdChalkGray`                      | `chalk_gray.png`                              | Gray Chalk, Gray Chalk Slab, Gray Chalk Stairs |\n| `bloxdTextureIdChalkGreen`                     | `chalk_green.png`                             | Green Chalk, Green Chalk Slab, Green Chalk Stairs |\n| `bloxdTextureIdChalkLightBlue`                 | `chalk_light_blue.png`                        | Light Blue Chalk, Light Blue Chalk Slab, Light Blue Chalk Stairs |\n| `bloxdTextureIdChalkLightGray`                 | `chalk_light_gray.png`                        | Light Gray Chalk, Light Gray Chalk Slab, Light Gray Chalk Stairs |\n| `bloxdTextureIdChalkLime`                      | `chalk_lime.png`                              | Lime Chalk, Lime Chalk Slab, Lime Chalk Stairs |\n| `bloxdTextureIdChalkMagenta`                   | `chalk_magenta.png`                           | Magenta Chalk, Magenta Chalk Slab, Magenta Chalk Stairs |\n| `bloxdTextureIdChalkOrange`                    | `chalk_orange.png`                            | Orange Chalk, Orange Chalk Slab, Orange Chalk Stairs |\n| `bloxdTextureIdChalkPink`                      | `chalk_pink.png`                              | Pink Chalk, Pink Chalk Slab, Pink Chalk Stairs |\n| `bloxdTextureIdChalkPurple`                    | `chalk_purple.png`                            | Purple Chalk, Purple Chalk Slab, Purple Chalk Stairs |\n| `bloxdTextureIdChalkRed`                       | `chalk_red.png`                               | Red Chalk, Red Chalk Slab, Red Chalk Stairs |\n| `bloxdTextureIdChalkWhite`                     | `chalk_white.png`                             | White Chalk, White Chalk Slab, White Chalk Stairs |\n| `bloxdTextureIdChalkYellow`                    | `chalk_yellow.png`                            | Yellow Chalk, Yellow Chalk Slab, Yellow Chalk Stairs |\n| `bloxdTextureIdChargeVaultSide`                | `charge_vault_side.png`                       | Charge Vault |\n| `bloxdTextureIdChargeVaultTop`                 | `charge_vault_top.png`                        | Charge Vault |\n| `bloxdTextureIdChargingPadSide`                | `charging_pad_side.png`                       | Charging Pad |\n| `bloxdTextureIdChargingPadTop`                 | `charging_pad_top.png`                        | Charging Pad |\n| `bloxdTextureIdCheckpointBlock`                | `checkpoint_block.png`                        | Checkpoint Block |\n| `bloxdTextureIdCherryBlockBottom`              | `cherry_block_bottom.png`                     | Cherry Block |\n| `bloxdTextureIdCherryBlockSide`                | `cherry_block_side.png`                       | Cherry Block |\n| `bloxdTextureIdCherryBlockTop`                 | `cherry_block_top.png`                        | Cherry Block |\n| `bloxdTextureIdChestBack`                      | `chest_back.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestDoubleBackHi`              | `chest_double_back_hi.png`                    | Chest |\n| `bloxdTextureIdChestDoubleBackLo`              | `chest_double_back_lo.png`                    | Chest |\n| `bloxdTextureIdChestDoubleFrontHi`             | `chest_double_front_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleFrontLo`             | `chest_double_front_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Hi`              | `chest_double_top_1_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Lo`              | `chest_double_top_1_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Hi`              | `chest_double_top_2_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Lo`              | `chest_double_top_2_lo.png`                   | Chest |\n| `bloxdTextureIdChestFront`                     | `chest_front.png`                             | Chest, Loot Chest |\n| `bloxdTextureIdChestSide`                      | `chest_side.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestTop`                       | `chest_top.png`                               | Chest, Loot Chest |\n| `bloxdTextureIdChiliPepperBlockBottom`         | `chili_pepper_block_bottom.png`               | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockSide`           | `chili_pepper_block_side.png`                 | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockTop`            | `chili_pepper_block_top.png`                  | Chili Pepper Block |\n| `bloxdTextureIdChiseledRedSandstone`           | `chiseled_red_sandstone.png`                  | Engraved Red Sandstone, Engraved Red Sandstone Slab, Engraved Red Sandstone Stairs |\n| `bloxdTextureIdChiseledSandstone`              | `chiseled_sandstone.png`                      | Engraved Sandstone, Engraved Sandstone Slab, Engraved Sandstone Stairs |\n| `bloxdTextureIdClay`                           | `clay.png`                                    | Clay |\n| `bloxdTextureIdCoalBlock`                      | `coal_block.png`                              | Block of Coal |\n| `bloxdTextureIdCoalDeposit`                    | `coal_deposit.png`                            | Coal Deposit |\n| `bloxdTextureIdCoalOre`                        | `coal_ore.png`                                | Coal Ore |\n| `bloxdTextureIdCoarseDirt`                     | `coarse_dirt.png`                             | Messy Dirt |\n| `bloxdTextureIdCoconutBlockBottom`             | `coconut_block_bottom.png`                    | Coconut Block |\n| `bloxdTextureIdCoconutBlockSide`               | `coconut_block_side.png`                      | Coconut Block |\n| `bloxdTextureIdCoconutBlockTop`                | `coconut_block_top.png`                       | Coconut Block |\n| `bloxdTextureIdCodeBlock`                      | `code_block.png`                              | Code Block |\n| `bloxdTextureIdColliderBottom`                 | `collider_bottom.png`                         | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideOff`                | `collider_side_off.png`                       | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideRunning`            | `collider_side_running0.png` (0-15)           | Collider, _Collider Focus |\n| `bloxdTextureIdColliderTop`                    | `collider_top.png`                            | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdCometHeart`                     | `comet_heart.png`                             | Comet Heart |\n| `bloxdTextureIdCometOre`                       | `comet_ore.png`                               | Comet Ore |\n| `bloxdTextureIdCompressedMessyStone`           | `compressed_messy_stone.png`                  | Compressed Messy Stone |\n| `bloxdTextureIdCondenserBack`                  | `condenser_back.png`                          | Condenser |\n| `bloxdTextureIdCondenserBackRunning`           | `condenser_back_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserBottom`                | `condenser_bottom.png`                        | Condenser |\n| `bloxdTextureIdCondenserSide`                  | `condenser_side.png`                          | Condenser |\n| `bloxdTextureIdCondenserSideFlip`              | `condenser_side_flip.png`                     | Condenser |\n| `bloxdTextureIdCondenserSideFlipRunning`       | `condenser_side_flip_running0.png` (0-3)      | Condenser |\n| `bloxdTextureIdCondenserSideRunning`           | `condenser_side_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserTop`                   | `condenser_top.png`                           | Condenser |\n| `bloxdTextureIdConveyorBeltBottom`             | `conveyor_belt_bottom.png`                    | Belt Drop, Belt Lift, Belt Loader, Belt Tunnel, Conveyor Belt, Express Belt, Fast Belt, Fast Loader, Sorting Gate, Splitter |\n| `bloxdTextureIdConveyorBeltSlabSide`           | `conveyor_belt_slab_side.png`                 | Belt Loader, Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTop`                | `conveyor_belt_top.png`                       | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnLeft`           | `conveyor_belt_turn_left.png`                 | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnRight`          | `conveyor_belt_turn_right.png`                | Conveyor Belt |\n| `bloxdTextureIdCoolantChannel`                 | `coolant_channel0.png` (0-3)                  | Coolant Channel |\n| `bloxdTextureIdCoolantMixerBack`               | `coolant_mixer_back.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBackRunning`        | `coolant_mixer_back_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBottom`             | `coolant_mixer_bottom.png`                    | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSide`               | `coolant_mixer_side.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlip`           | `coolant_mixer_side_flip.png`                 | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlipRunning`    | `coolant_mixer_side_flip_running0.png` (0-3)  | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideRunning`        | `coolant_mixer_side_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerTop`                | `coolant_mixer_top.png`                       | Coolant Mixer |\n| `bloxdTextureIdCopperBlock`                    | `copper_block.png`                            | Copper Block |\n| `bloxdTextureIdCopperDeposit`                  | `copper_deposit.png`                          | Copper Deposit |\n| `bloxdTextureIdCopperOre`                      | `copper_ore.png`                              | Copper Ore |\n| `bloxdTextureIdCornBlockBottom`                | `corn_block_bottom.png`                       | Corn Block |\n| `bloxdTextureIdCornBlockSide`                  | `corn_block_side.png`                         | Corn Block |\n| `bloxdTextureIdCornBlockTop`                   | `corn_block_top.png`                          | Corn Block |\n| `bloxdTextureIdCraftingTableTop`               | `crafting_table_top.png`                      | Auto Crafter, Lunite Auto Crafter |\n| `bloxdTextureIdCrate`                          | `crate.png`                                   | Carrot Helper, Crate, Hollow Crate, Melon Helper, Wheat Helper |\n| `bloxdTextureIdCropHarvesterBack`              | `crop_harvester_back.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterBackRunning`       | `crop_harvester_back_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterFront`             | `crop_harvester_front.png`                    | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSide`              | `crop_harvester_side.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSideRunning`       | `crop_harvester_side_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterTop`               | `crop_harvester_top.png`                      | Crop Harvester |\n| `bloxdTextureIdCrusherBack`                    | `crusher_back.png`                            | Crusher |\n| `bloxdTextureIdCrusherFront`                   | `crusher_front.png`                           | Crusher |\n| `bloxdTextureIdCrusherSide`                    | `crusher_side.png`                            | Crusher |\n| `bloxdTextureIdCrusherSideRunning`             | `crusher_side_running0.png` (0-3)             | Crusher |\n| `bloxdTextureIdCrusherTop`                     | `crusher_top.png`                             | Crusher |\n| `bloxdTextureIdCrystalBlock`                   | `crystal_block.png`                           | Crystal Block |\n| `bloxdTextureIdCrystalVatBack`                 | `crystal_vat_back.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatFront`                | `crystal_vat_front.png`                       | Crystal Vat |\n| `bloxdTextureIdCrystalVatSide`                 | `crystal_vat_side.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatSideRunning`          | `crystal_vat_side_running0.png` (0-3)         | Crystal Vat |\n| `bloxdTextureIdCrystalVatTop`                  | `crystal_vat_top.png`                         | Crystal Vat |\n| `bloxdTextureIdCustomLobbyBlockSide`           | `custom_lobby_block_side.png`                 | Custom Lobby Block |\n| `bloxdTextureIdCustomLobbyBlockTop`            | `custom_lobby_block_top.png`                  | Custom Lobby Block |\n| `bloxdTextureIdCutRedSandstone`                | `cut_red_sandstone.png`                       | Marked Red Sandstone, Marked Red Sandstone Slab, Marked Red Sandstone Stairs |\n| `bloxdTextureIdCutSandstone`                   | `cut_sandstone.png`                           | Marked Sandstone, Marked Sandstone Slab, Marked Sandstone Stairs |\n| `bloxdTextureIdCyanConcrete`                   | `cyan_concrete.png`                           | Cyan Concrete, Cyan Concrete Slab, Cyan Concrete Stairs |\n| `bloxdTextureIdCyanGenSpawnCoal`               | `cyan_gen_spawn_coal.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnIron`               | `cyan_gen_spawn_iron.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnTop`                | `cyan_gen_spawn_top.png`                      | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGlazedTerracotta`           | `cyan_glazed_terracotta.png`                  | Cyan Ceramic |\n| `bloxdTextureIdCyanPlanks`                     | `cyan_planks.png`                             | Cyan Planks |\n| `bloxdTextureIdCyanPortal`                     | `cyan_portal0.png` (0-3)                      | Cyan Portal |\n| `bloxdTextureIdCyanSpawnBlockSide`             | `cyan_spawn_block_side.png`                   | Spawn Block (Cyan) |\n| `bloxdTextureIdCyanSpawnBlockTop`              | `cyan_spawn_block_top.png`                    | Spawn Block (Cyan) |\n| `bloxdTextureIdDarkGreenBricks`                | `dark_green_bricks.png`                       | Dark Green Bricks |\n| `bloxdTextureIdDarkstone`                      | `darkstone.png`                               | Darkstone |\n| `bloxdTextureIdDarkstoneBricks`                | `darkstone_bricks.png`                        | Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksCracked`         | `darkstone_bricks_cracked.png`                | Cracked Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksLava`            | `darkstone_bricks_lava.png`                   | Molten Darkstone Bricks |\n| `bloxdTextureIdDarkstoneEngraved`              | `darkstone_engraved.png`                      | Engraved Darkstone |\n| `bloxdTextureIdDarkstoneSmooth`                | `darkstone_smooth.png`                        | Smooth Darkstone |\n| `bloxdTextureIdDeepDrillBack`                  | `deep_drill_back.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillBottom`                | `deep_drill_bottom.png`                       | Deep Drill |\n| `bloxdTextureIdDeepDrillFront`                 | `deep_drill_front.png`                        | Deep Drill |\n| `bloxdTextureIdDeepDrillSide`                  | `deep_drill_side.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillSideRunning`           | `deep_drill_side_running0.png` (0-3)          | Deep Drill |\n| `bloxdTextureIdDeepDrillTop`                   | `deep_drill_top.png`                          | Deep Drill |\n| `bloxdTextureIdDenseSiloSide`                  | `dense_silo_side.png`                         | Dense Silo |\n| `bloxdTextureIdDenseSiloTop`                   | `dense_silo_top.png`                          | Dense Silo |\n| `bloxdTextureIdDiamondBlock`                   | `diamond_block.png`                           | Block of Diamond |\n| `bloxdTextureIdDiamondGenSpawnSide`            | `diamond_gen_spawn_side.png`                  | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondGenSpawnTop`             | `diamond_gen_spawn_top.png`                   | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondOre`                     | `diamond_ore.png`                             | Diamond Ore |\n| `bloxdTextureIdDioriteBrick`                   | `diorite_brick.png`                           | Diorite Bricks, Diorite Bricks Slab, Diorite Bricks Stairs |\n| `bloxdTextureIdDirt`                           | `dirt.png`                                    | Dirt, Dirt Slab, Dry Grass Block, Grass Block, Jungle Grass Block, Pine Grass Block |\n| `bloxdTextureIdDropLocationBlockSide`          | `drop_location_block_side.png`                | Drop Location Block |\n| `bloxdTextureIdDropLocationBlockTop`           | `drop_location_block_top.png`                 | Drop Location Block |\n| `bloxdTextureIdDropPad`                        | `drop_pad.png`                                | Drop Pad |\n| `bloxdTextureIdDryGrassBlock`                  | `dry_grass_block.png`                         | Dry Grass Block, Dry Grass Slab, Overgrown Dry Grass Block |\n| `bloxdTextureIdDryGrassBlockSide`              | `dry_grass_block_side.png`                    | Dry Grass Block |\n| `bloxdTextureIdElectricDrillBack`              | `electric_drill_back.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillBottom`            | `electric_drill_bottom.png`                   | Electric Drill |\n| `bloxdTextureIdElectricDrillFront`             | `electric_drill_front.png`                    | Electric Drill |\n| `bloxdTextureIdElectricDrillSide`              | `electric_drill_side.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillSideRunning`       | `electric_drill_side_running0.png` (0-3)      | Electric Drill |\n| `bloxdTextureIdElectricDrillTop`               | `electric_drill_top.png`                      | Electric Drill |\n| `bloxdTextureIdEmeraldBlock`                   | `emerald_block.png`                           | Block of Emerald |\n| `bloxdTextureIdEmeraldOre`                     | `emerald_ore.png`                             | Emerald Ore |\n| `bloxdTextureIdEndStone`                       | `end_stone.png`                               | Yellowstone |\n| `bloxdTextureIdEngravedAndesite`               | `engraved_andesite.png`                       | Engraved Andesite, Engraved Andesite Slab, Engraved Andesite Stairs |\n| `bloxdTextureIdEngravedDiorite`                | `engraved_diorite.png`                        | Engraved Diorite, Engraved Diorite Slab, Engraved Diorite Stairs |\n| `bloxdTextureIdEngravedGranite`                | `engraved_granite.png`                        | Engraved Granite, Engraved Granite Slab, Engraved Granite Stairs |\n| `bloxdTextureIdEvilLuckyBlock`                 | `evil_lucky_block.png`                        | Evil Lucky Block |\n| `bloxdTextureIdEvilLuckyBlockFace`             | `evil_lucky_block_face.png`                   | Evil Lucky Block |\n| `bloxdTextureIdExplosivePaintBlackSide`        | `explosive_paint_black_side.png`              | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlackTop`         | `explosive_paint_black_top.png`               | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueSide`         | `explosive_paint_blue_side.png`               | Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueTop`          | `explosive_paint_blue_top.png`                | Blue Paintball Explosive, Goal Block (Blue) |\n| `bloxdTextureIdExplosivePaintBrownSide`        | `explosive_paint_brown_side.png`              | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBrownTop`         | `explosive_paint_brown_top.png`               | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanSide`         | `explosive_paint_cyan_side.png`               | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanTop`          | `explosive_paint_cyan_top.png`                | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGraySide`         | `explosive_paint_gray_side.png`               | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGrayTop`          | `explosive_paint_gray_top.png`                | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenSide`        | `explosive_paint_green_side.png`              | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenTop`         | `explosive_paint_green_top.png`               | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueSide`    | `explosive_paint_light_blue_side.png`         | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueTop`     | `explosive_paint_light_blue_top.png`          | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGraySide`    | `explosive_paint_light_gray_side.png`         | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGrayTop`     | `explosive_paint_light_gray_top.png`          | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeSide`         | `explosive_paint_lime_side.png`               | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeTop`          | `explosive_paint_lime_top.png`                | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaSide`      | `explosive_paint_magenta_side.png`            | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaTop`       | `explosive_paint_magenta_top.png`             | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeSide`       | `explosive_paint_orange_side.png`             | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeTop`        | `explosive_paint_orange_top.png`              | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkSide`         | `explosive_paint_pink_side.png`               | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkTop`          | `explosive_paint_pink_top.png`                | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleSide`       | `explosive_paint_purple_side.png`             | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleTop`        | `explosive_paint_purple_top.png`              | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlack`       | `explosive_paint_quick_black.png`             | Black Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlue`        | `explosive_paint_quick_blue.png`              | Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBrown`       | `explosive_paint_quick_brown.png`             | Brown Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickCyan`        | `explosive_paint_quick_cyan.png`              | Cyan Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGray`        | `explosive_paint_quick_gray.png`              | Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGreen`       | `explosive_paint_quick_green.png`             | Green Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightBlue`   | `explosive_paint_quick_light_blue.png`        | Light Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightGray`   | `explosive_paint_quick_light_gray.png`        | Light Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLime`        | `explosive_paint_quick_lime.png`              | Lime Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickMagenta`     | `explosive_paint_quick_magenta.png`           | Magenta Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickOrange`      | `explosive_paint_quick_orange.png`            | Orange Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPink`        | `explosive_paint_quick_pink.png`              | Pink Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPurple`      | `explosive_paint_quick_purple.png`            | Purple Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickRed`         | `explosive_paint_quick_red.png`               | Red Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickWhite`       | `explosive_paint_quick_white.png`             | White Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickYellow`      | `explosive_paint_quick_yellow.png`            | Yellow Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedSide`          | `explosive_paint_red_side.png`                | Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedTop`           | `explosive_paint_red_top.png`                 | Goal Block (Red), Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlack`     | `explosive_paint_seeking_black.png`           | Black Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlue`      | `explosive_paint_seeking_blue.png`            | Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBrown`     | `explosive_paint_seeking_brown.png`           | Brown Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingCyan`      | `explosive_paint_seeking_cyan.png`            | Cyan Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGray`      | `explosive_paint_seeking_gray.png`            | Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGreen`     | `explosive_paint_seeking_green.png`           | Green Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightBlue` | `explosive_paint_seeking_light_blue.png`      | Light Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightGray` | `explosive_paint_seeking_light_gray.png`      | Light Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLime`      | `explosive_paint_seeking_lime.png`            | Lime Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingMagenta`   | `explosive_paint_seeking_magenta.png`         | Magenta Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingOrange`    | `explosive_paint_seeking_orange.png`          | Orange Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPink`      | `explosive_paint_seeking_pink.png`            | Pink Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPurple`    | `explosive_paint_seeking_purple.png`          | Purple Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingRed`       | `explosive_paint_seeking_red.png`             | Red Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingWhite`     | `explosive_paint_seeking_white.png`           | White Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingYellow`    | `explosive_paint_seeking_yellow.png`          | Yellow Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlack`      | `explosive_paint_sticky_black.png`            | Black Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlue`       | `explosive_paint_sticky_blue.png`             | Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBrown`      | `explosive_paint_sticky_brown.png`            | Brown Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyCyan`       | `explosive_paint_sticky_cyan.png`             | Cyan Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGray`       | `explosive_paint_sticky_gray.png`             | Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGreen`      | `explosive_paint_sticky_green.png`            | Green Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightBlue`  | `explosive_paint_sticky_light_blue.png`       | Light Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightGray`  | `explosive_paint_sticky_light_gray.png`       | Light Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLime`       | `explosive_paint_sticky_lime.png`             | Lime Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyMagenta`    | `explosive_paint_sticky_magenta.png`          | Magenta Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyOrange`     | `explosive_paint_sticky_orange.png`           | Orange Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPink`       | `explosive_paint_sticky_pink.png`             | Pink Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPurple`     | `explosive_paint_sticky_purple.png`           | Purple Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyRed`        | `explosive_paint_sticky_red.png`              | Red Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyWhite`      | `explosive_paint_sticky_white.png`            | White Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyYellow`     | `explosive_paint_sticky_yellow.png`           | Yellow Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteSide`        | `explosive_paint_white_side.png`              | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteTop`         | `explosive_paint_white_top.png`               | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowSide`       | `explosive_paint_yellow_side.png`             | Yellow Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowTop`        | `explosive_paint_yellow_top.png`              | Yellow Paintball Explosive |\n| `bloxdTextureIdExpressBeltSlabSide`            | `express_belt_slab_side.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTop`                 | `express_belt_top.png`                        | Express Belt |\n| `bloxdTextureIdExpressBeltTurnLeft`            | `express_belt_turn_left.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTurnRight`           | `express_belt_turn_right.png`                 | Express Belt |\n| `bloxdTextureIdExtraCompressedMessyStone`      | `extra_compressed_messy_stone.png`            | Extra Compressed Messy Stone |\n| `bloxdTextureIdFallenCherryLeavesSide`         | `fallen_cherry_leaves_side.png`               | Fallen Cherry Leaves |\n| `bloxdTextureIdFallenMapleLeavesSide`          | `fallen_maple_leaves_side.png`                | Fallen Maple Leaves |\n| `bloxdTextureIdFarmland`                       | `farmland.png`                                | Tilled Soil |\n| `bloxdTextureIdFastBeltSlabSide`               | `fast_belt_slab_side.png`                     | Fast Belt, Fast Loader |\n| `bloxdTextureIdFastBeltTop`                    | `fast_belt_top.png`                           | Fast Belt |\n| `bloxdTextureIdFastBeltTurnLeft`               | `fast_belt_turn_left.png`                     | Fast Belt |\n| `bloxdTextureIdFastBeltTurnRight`              | `fast_belt_turn_right.png`                    | Fast Belt |\n| `bloxdTextureIdFastLoaderSlabFront`            | `fast_loader_slab_front.png`                  | Fast Loader |\n| `bloxdTextureIdFastLoaderTop`                  | `fast_loader_top.png`                         | Fast Loader |\n| `bloxdTextureIdFertilisedSoil`                 | `fertilised_soil.png`                         | Fertilised Soil |\n| `bloxdTextureIdFinishBlock`                    | `finish_block.png`                            | Finish Block |\n| `bloxdTextureIdFireballBlock`                  | `fireball_block.png`                          | Fireball Block |\n| `bloxdTextureIdFluidTank`                      | `fluid_tank.png`                              | Fluid Tank |\n| `bloxdTextureIdFluidTankFill1`                 | `fluid_tank_fill1_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill2`                 | `fluid_tank_fill2_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill3`                 | `fluid_tank_fill3_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill4`                 | `fluid_tank_fill4_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFoodLuckyBlock`                 | `food_lucky_block.png`                        | Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockRare`             | `food_lucky_block_rare.png`                   | Rare Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockSuper`            | `food_lucky_block_super.png`                  | Super Food Lucky Block |\n| `bloxdTextureIdForgeHopperTop`                 | `forge_hopper_top.png`                        | Forge Hopper |\n| `bloxdTextureIdFuelPort`                       | `fuel_port.png`                               | Reactor Port |\n| `bloxdTextureIdFuelRod`                        | `fuel_rod0.png` (0-3)                         | Fuel Rod |\n| `bloxdTextureIdGeneratorSide`                  | `generator_side.png`                          | Generator |\n| `bloxdTextureIdGeneratorSideRunning`           | `generator_side_running0.png` (0-3)           | Generator |\n| `bloxdTextureIdGeneratorTop`                   | `generator_top.png`                           | Generator |\n| `bloxdTextureIdGhostChestBack`                 | `ghost_chest_back.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestFront`                | `ghost_chest_front.png`                       | Ghost Chest |\n| `bloxdTextureIdGhostChestSide`                 | `ghost_chest_side.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestTop`                  | `ghost_chest_top.png`                         | Ghost Chest |\n| `bloxdTextureIdGhostLuckyBlock`                | `ghost_lucky_block.png`                       | Ghost Lucky Block |\n| `bloxdTextureIdGhostMysteryBlock`              | `ghost_mystery_block.png`                     | Ghost Mystery Block |\n| `bloxdTextureIdGlass`                          | `glass.png`                                   | Glass, Glass Pane |\n| `bloxdTextureIdGlassBlack`                     | `glass_black.png`                             | Black Glass, Black Glass Pane |\n| `bloxdTextureIdGlassBlue`                      | `glass_blue.png`                              | Blue Glass, Blue Glass Pane |\n| `bloxdTextureIdGlassBrown`                     | `glass_brown.png`                             | Brown Glass, Brown Glass Pane |\n| `bloxdTextureIdGlassCyan`                      | `glass_cyan.png`                              | Cyan Glass, Cyan Glass Pane |\n| `bloxdTextureIdGlassGray`                      | `glass_gray.png`                              | Gray Glass, Gray Glass Pane |\n| `bloxdTextureIdGlassGreen`                     | `glass_green.png`                             | Green Glass, Green Glass Pane |\n| `bloxdTextureIdGlassLightBlue`                 | `glass_light_blue.png`                        | Light Blue Glass, Light Blue Glass Pane |\n| `bloxdTextureIdGlassLightGray`                 | `glass_light_gray.png`                        | Light Gray Glass, Light Gray Glass Pane |\n| `bloxdTextureIdGlassLime`                      | `glass_lime.png`                              | Lime Glass, Lime Glass Pane |\n| `bloxdTextureIdGlassMagenta`                   | `glass_magenta.png`                           | Magenta Glass, Magenta Glass Pane |\n| `bloxdTextureIdGlassOrange`                    | `glass_orange.png`                            | Orange Glass, Orange Glass Pane |\n| `bloxdTextureIdGlassPink`                      | `glass_pink.png`                              | Pink Glass, Pink Glass Pane |\n| `bloxdTextureIdGlassPurple`                    | `glass_purple.png`                            | Purple Glass, Purple Glass Pane |\n| `bloxdTextureIdGlassRed`                       | `glass_red.png`                               | Red Glass, Red Glass Pane |\n| `bloxdTextureIdGlassSilver`                    | `glass_silver.png`                            |  |\n| `bloxdTextureIdGlassWhite`                     | `glass_white.png`                             | White Glass, White Glass Pane |\n| `bloxdTextureIdGlassYellow`                    | `glass_yellow.png`                            | Yellow Glass, Yellow Glass Pane |\n| `bloxdTextureIdGlowLamp`                       | `glow_lamp.png`                               | Glow Lamp |\n| `bloxdTextureIdGlowstone`                      | `glowstone.png`                               | Golden Decoration |\n| `bloxdTextureIdGoldBlock`                      | `gold_block.png`                              | Block of Gold |\n| `bloxdTextureIdGoldDeposit`                    | `gold_deposit.png`                            | Gold Deposit |\n| `bloxdTextureIdGoldOre`                        | `gold_ore.png`                                | Gold Ore |\n| `bloxdTextureIdGraniteBrick`                   | `granite_brick.png`                           | Granite Bricks, Granite Bricks Slab, Granite Bricks Stairs |\n| `bloxdTextureIdGraphiteBlock`                  | `graphite_block.png`                          | Graphite Block |\n| `bloxdTextureIdGrassBlockSide`                 | `grass_block_side.png`                        | Grass Block |\n| `bloxdTextureIdGrassTop`                       | `grass_top.png`                               | Grass Block, Grass Slab, Overgrown Grass Block |\n| `bloxdTextureIdGravel`                         | `gravel.png`                                  | Gravel |\n| `bloxdTextureIdGrayConcrete`                   | `gray_concrete.png`                           | Dash Road 12, Dash Road 14, Dash Road 16, Dash Road 18, Dash Road 20, Dash Road 22, Dash Road 24, Dash Road 26, Dash Road 28, Dash Road 30, Dash Road 32, Dash Road 34, Dash Road 36, Dash Road 38, Dash Road 40, Dash Road 42, Dash Road 44, Gray Concrete, Gray Concrete Slab, Gray Concrete Stairs |\n| `bloxdTextureIdGrayGenSpawnCoal`               | `gray_gen_spawn_coal.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnIron`               | `gray_gen_spawn_iron.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnTop`                | `gray_gen_spawn_top.png`                      | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGlazedTerracotta`           | `gray_glazed_terracotta.png`                  | Gray Ceramic |\n| `bloxdTextureIdGrayPlanks`                     | `gray_planks.png`                             | Gray Planks |\n| `bloxdTextureIdGrayPortal`                     | `gray_portal0.png` (0-3)                      | Gray Portal |\n| `bloxdTextureIdGraySpawnBlockSide`             | `gray_spawn_block_side.png`                   | Spawn Block (Gray) |\n| `bloxdTextureIdGraySpawnBlockTop`              | `gray_spawn_block_top.png`                    | Spawn Block (Gray) |\n| `bloxdTextureIdGreenBricks`                    | `green_bricks.png`                            | Green Bricks |\n| `bloxdTextureIdGreenConcrete`                  | `green_concrete.png`                          | Green Concrete, Green Concrete Slab, Green Concrete Stairs |\n| `bloxdTextureIdGreenGlazedTerracotta`          | `green_glazed_terracotta.png`                 | Green Ceramic |\n| `bloxdTextureIdGreenLuckyBlock`                | `green_lucky_block.png`                       | Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockRare`            | `green_lucky_block_rare.png`                  | Rare Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockSuper`           | `green_lucky_block_super.png`                 | Super Food Lucky Block |\n| `bloxdTextureIdGreenPlanks`                    | `green_planks.png`                            | Green Planks |\n| `bloxdTextureIdGreenPortal`                    | `green_portal0.png` (0-3)                     | Green Portal |\n| `bloxdTextureIdGreenSpawnBlockSide`            | `green_spawn_block_side.png`                  | Spawn Block (Green) |\n| `bloxdTextureIdGreenSpawnBlockTop`             | `green_spawn_block_top.png`                   | Spawn Block (Green) |\n| `bloxdTextureIdGreenStone`                     | `green_stone.png`                             | Green Stone |\n| `bloxdTextureIdGrenadeBlock`                   | `grenade_block.png`                           | Grenade |\n| `bloxdTextureIdGreyPortal`                     | `grey_portal0.png` (0-3)                      | Grey Portal |\n| `bloxdTextureIdGunLuckyBlock`                  | `gun_lucky_block.png`                         | Gun Lucky Block |\n| `bloxdTextureIdHardenedClay`                   | `hardened_clay.png`                           | Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlack`       | `hardened_clay_stained_black.png`             | Black Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlue`        | `hardened_clay_stained_blue.png`              | Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBrown`       | `hardened_clay_stained_brown.png`             | Brown Baked Clay |\n| `bloxdTextureIdHardenedClayStainedCyan`        | `hardened_clay_stained_cyan.png`              | Cyan Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGray`        | `hardened_clay_stained_gray.png`              | Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGreen`       | `hardened_clay_stained_green.png`             | Green Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLightBlue`   | `hardened_clay_stained_light_blue.png`        | Light Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLime`        | `hardened_clay_stained_lime.png`              | Lime Baked Clay |\n| `bloxdTextureIdHardenedClayStainedMagenta`     | `hardened_clay_stained_magenta.png`           | Magenta Baked Clay |\n| `bloxdTextureIdHardenedClayStainedOrange`      | `hardened_clay_stained_orange.png`            | Orange Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPink`        | `hardened_clay_stained_pink.png`              | Pink Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPurple`      | `hardened_clay_stained_purple.png`            | Purple Baked Clay |\n| `bloxdTextureIdHardenedClayStainedRed`         | `hardened_clay_stained_red.png`               | Red Baked Clay |\n| `bloxdTextureIdHardenedClayStainedSilver`      | `hardened_clay_stained_silver.png`            | Light Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedWhite`       | `hardened_clay_stained_white.png`             | White Baked Clay |\n| `bloxdTextureIdHardenedClayStainedYellow`      | `hardened_clay_stained_yellow.png`            | Yellow Baked Clay |\n| `bloxdTextureIdHarvesterBottom`                | `harvester_bottom.png`                        | Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteBottom`          | `harvester_lunite_bottom.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide0`           | `harvester_lunite_side_0.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide1`           | `harvester_lunite_side_1.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteTop`             | `harvester_lunite_top.png`                    | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterSide0`                 | `harvester_side0.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterSide1`                 | `harvester_side1.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterTop`                   | `harvester_top.png`                           | Auto Harvester |\n| `bloxdTextureIdHayBlockSide`                   | `hay_block_side.png`                          | Hay Bale |\n| `bloxdTextureIdHayBlockTop`                    | `hay_block_top.png`                           | Wheat Helper |\n| `bloxdTextureIdHomesteadCore`                  | `homestead_core.png`                          | Homestead Core |\n| `bloxdTextureIdHomesteadCoreCap`               | `homestead_core_cap.png`                      | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreCrown`             | `homestead_core_crown.png`                    | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreMid`               | `homestead_core_mid0.png` (0-3)               | _Homestead Core Mid |\n| `bloxdTextureIdHyperCompressedMessyStone`      | `hyper_compressed_messy_stone.png`            | Hyper Compressed Messy Stone |\n| `bloxdTextureIdIce`                            | `ice.png`                                     | Ice, Melting Ice |\n| `bloxdTextureIdIceBrick`                       | `ice_brick.png`                               | Ice Bricks, Ice Bricks Slab, Ice Bricks Stairs |\n| `bloxdTextureIdIceballBlock`                   | `iceball_block.png`                           | Iceball Block |\n| `bloxdTextureIdInvisibleSolid`                 | `invisible_solid.png`                         | Invisible Black Light, Invisible Blue Light, Invisible Brown Light, Invisible Cyan Light, Invisible Gray Light, Invisible Green Light, Invisible Light Blue Light, Invisible Light Gray Light, Invisible Lime Light, Invisible Magenta Light, Invisible Orange Light, Invisible Pink Light, Invisible Purple Light, Invisible Red Light, Invisible Sky Light, Invisible Solid, Invisible White Light, Invisible Yellow Light |\n| `bloxdTextureIdIronBlock`                      | `iron_block.png`                              | Block of Iron |\n| `bloxdTextureIdIronChestBack`                  | `iron_chest_back.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestFront`                 | `iron_chest_front.png`                        | Iron Chest |\n| `bloxdTextureIdIronChestSide`                  | `iron_chest_side.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestTop`                   | `iron_chest_top.png`                          | Iron Chest |\n| `bloxdTextureIdIronDeposit`                    | `iron_deposit.png`                            | Iron Deposit |\n| `bloxdTextureIdIronOre`                        | `iron_ore.png`                                | Iron Ore |\n| `bloxdTextureIdIronWatermelonSide`             | `iron_watermelon_side.png`                    | Iron Watermelon |\n| `bloxdTextureIdIronWatermelonTop`              | `iron_watermelon_top.png`                     | Iron Watermelon |\n| `bloxdTextureIdIsotopeCometHeart`              | `isotope_comet_heart.png`                     | Isotope Comet Heart |\n| `bloxdTextureIdIsotopeCometOre`                | `isotope_comet_ore.png`                       | Isotope Comet Ore |\n| `bloxdTextureIdJetpackBack`                    | `jetpack_back.png`                            | _Jetpack Back |\n| `bloxdTextureIdJungleGrassBlock`               | `jungle_grass_block.png`                      | Jungle Grass Block, Jungle Grass Slab, Overgrown Jungle Grass Block |\n| `bloxdTextureIdJungleGrassBlockSide`           | `jungle_grass_block_side.png`                 | Jungle Grass Block |\n| `bloxdTextureIdLapisBlock`                     | `lapis_block.png`                             | Block of Lapis Lazuli |\n| `bloxdTextureIdLapisOre`                       | `lapis_ore.png`                               | Lapis Lazuli Ore |\n| `bloxdTextureIdLaserBack`                      | `laser_back.png`                              | Laser |\n| `bloxdTextureIdLaserFront`                     | `laser_front.png`                             | Laser |\n| `bloxdTextureIdLaserSide`                      | `laser_side.png`                              | Laser |\n| `bloxdTextureIdLava`                           | `lava0.png` (0-7)                             | Lava, Placed Lava |\n| `bloxdTextureIdLeatherBlockSide`               | `leather_block_side.png`                      | Leather Block |\n| `bloxdTextureIdLeatherBlockTop`                | `leather_block_top.png`                       | Leather Block |\n| `bloxdTextureIdLeavesAspen`                    | `leaves_aspen.png`                            | Aspen Leaves |\n| `bloxdTextureIdLeavesAspenAutumn`              | `leaves_aspen_autumn.png`                     | Autumn Aspen Leaves |\n| `bloxdTextureIdLeavesCedar`                    | `leaves_cedar.png`                            | Cedar Leaves |\n| `bloxdTextureIdLeavesCherry`                   | `leaves_cherry.png`                           | Cherry Leaves, Fallen Cherry Leaves |\n| `bloxdTextureIdLeavesCherryFruity`             | `leaves_cherry_fruity.png`                    | Fruity Cherry Leaves |\n| `bloxdTextureIdLeavesJungle`                   | `leaves_jungle.png`                           | Jungle Leaves |\n| `bloxdTextureIdLeavesMango`                    | `leaves_mango.png`                            | Mango Leaves |\n| `bloxdTextureIdLeavesMangoFruity`              | `leaves_mango_fruity.png`                     | Fruity Mango Leaves |\n| `bloxdTextureIdLeavesMaple`                    | `leaves_maple.png`                            | Maple Leaves |\n| `bloxdTextureIdLeavesMapleAutumn`              | `leaves_maple_autumn.png`                     | Autumn Maple Leaves, Fallen Maple Leaves |\n| `bloxdTextureIdLeavesMapleFruity`              | `leaves_maple_fruity.png`                     | Fruity Maple Leaves |\n| `bloxdTextureIdLeavesPalm`                     | `leaves_palm.png`                             | Palm Leaves |\n| `bloxdTextureIdLeavesPalmFruity`               | `leaves_palm_fruity.png`                      | Fruity Palm Leaves |\n| `bloxdTextureIdLeavesPear`                     | `leaves_pear.png`                             | Pear Leaves |\n| `bloxdTextureIdLeavesPearFruity`               | `leaves_pear_fruity.png`                      | Fruity Pear Leaves |\n| `bloxdTextureIdLeavesPine`                     | `leaves_pine.png`                             | Pine Leaves |\n| `bloxdTextureIdLeavesPineCone`                 | `leaves_pine_cone.png`                        | Pine Cone Leaves |\n| `bloxdTextureIdLeavesPlum`                     | `leaves_plum.png`                             | Plum Leaves |\n| `bloxdTextureIdLeavesPlumFruity`               | `leaves_plum_fruity.png`                      | Fruity Plum Leaves |\n| `bloxdTextureIdLeavesSpectral`                 | `leaves_spectral.png`                         | Spectral Leaves |\n| `bloxdTextureIdLightBlueConcrete`              | `light_blue_concrete.png`                     | Light Blue Concrete, Light Blue Concrete Slab, Light Blue Concrete Stairs |\n| `bloxdTextureIdLightBlueGlazedTerracotta`      | `light_blue_glazed_terracotta.png`            | Light Blue Ceramic |\n| `bloxdTextureIdLightBlueLuckyBlock`            | `light_blue_lucky_block.png`                  | Ultra Lucky Block |\n| `bloxdTextureIdLightBluePlanks`                | `light_blue_planks.png`                       | Light Blue Planks |\n| `bloxdTextureIdLightBlueSpawnBlockSide`        | `light_blue_spawn_block_side.png`             | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightBlueSpawnBlockTop`         | `light_blue_spawn_block_top.png`              | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightGrayConcrete`              | `light_gray_concrete.png`                     | Light Gray Concrete, Light Gray Concrete Slab, Light Gray Concrete Stairs |\n| `bloxdTextureIdLightGrayGlazedTerracotta`      | `light_gray_glazed_terracotta.png`            | Light Gray Ceramic |\n| `bloxdTextureIdLightGrayPlanks`                | `light_gray_planks.png`                       | Light Gray Planks |\n| `bloxdTextureIdLightGraySpawnBlockSide`        | `light_gray_spawn_block_side.png`             | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightGraySpawnBlockTop`         | `light_gray_spawn_block_top.png`              | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightbluePortal`                | `lightblue_portal0.png` (0-3)                 | Light Blue Portal |\n| `bloxdTextureIdLightgrayPortal`                | `lightgray_portal0.png` (0-3)                 | Light Gray Portal |\n| `bloxdTextureIdLimeConcrete`                   | `lime_concrete.png`                           | Lime Concrete, Lime Concrete Slab, Lime Concrete Stairs |\n| `bloxdTextureIdLimeGenSpawnCoal`               | `lime_gen_spawn_coal.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnIron`               | `lime_gen_spawn_iron.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnTop`                | `lime_gen_spawn_top.png`                      | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGlazedTerracotta`           | `lime_glazed_terracotta.png`                  | Lime Ceramic |\n| `bloxdTextureIdLimePlanks`                     | `lime_planks.png`                             | Lime Planks |\n| `bloxdTextureIdLimePortal`                     | `lime_portal0.png` (0-3)                      | Lime Portal |\n| `bloxdTextureIdLimeSpawnBlockSide`             | `lime_spawn_block_side.png`                   | Spawn Block (Lime) |\n| `bloxdTextureIdLimeSpawnBlockTop`              | `lime_spawn_block_top.png`                    | Spawn Block (Lime) |\n| `bloxdTextureIdLogAncientMaple`                | `log_ancient_maple.png`                       | Ancient Maple Log |\n| `bloxdTextureIdLogAspen`                       | `log_aspen.png`                               | Aspen Log |\n| `bloxdTextureIdLogCedar`                       | `log_cedar.png`                               | Cedar Log |\n| `bloxdTextureIdLogCherry`                      | `log_cherry.png`                              | Cherry Log |\n| `bloxdTextureIdLogJungle`                      | `log_jungle.png`                              | Jungle Log |\n| `bloxdTextureIdLogMango`                       | `log_mango.png`                               | Mango Log |\n| `bloxdTextureIdLogMaple`                       | `log_maple.png`                               | Maple Log |\n| `bloxdTextureIdLogPalm`                        | `log_palm.png`                                | Palm Log |\n| `bloxdTextureIdLogPear`                        | `log_pear.png`                                | Pear Log |\n| `bloxdTextureIdLogPine`                        | `log_pine.png`                                | Pine Log |\n| `bloxdTextureIdLogPlum`                        | `log_plum.png`                                | Plum Log |\n| `bloxdTextureIdLogSpectral`                    | `log_spectral.png`                            | Spectral Log |\n| `bloxdTextureIdLuckyBlockPinkQuestion`         | `lucky_block_pink_question.png`               | Pet Lucky Block, Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionRare`     | `lucky_block_pink_question_rare.png`          | Rare Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionSuper`    | `lucky_block_pink_question_super.png`         | Super Potion Lucky Block |\n| `bloxdTextureIdLuniteBlock`                    | `lunite_block.png`                            | Block of Lunite |\n| `bloxdTextureIdLuniteOre`                      | `lunite_ore.png`                              | Lunite Ore |\n| `bloxdTextureIdMachineBenchSide`               | `machine_bench_side.png`                      | Machine Bench |\n| `bloxdTextureIdMachineBenchTop`                | `machine_bench_top.png`                       | Machine Bench |\n| `bloxdTextureIdMachineSide`                    | `machine_side.png`                            | Alloy Kiln, Assembler, Crop Harvester, Crusher, Crystal Vat, Drop Pad, Forge Hopper, Generator, Mob Farm, Press, Recycler, Shatter Mill, Smelter, Tree Cutter, Volt Engine, Wire Mill |\n| `bloxdTextureIdMagentaConcrete`                | `magenta_concrete.png`                        | Magenta Concrete, Magenta Concrete Slab, Magenta Concrete Stairs |\n| `bloxdTextureIdMagentaGlazedTerracotta`        | `magenta_glazed_terracotta.png`               | Magenta Ceramic |\n| `bloxdTextureIdMagentaPlanks`                  | `magenta_planks.png`                          | Magenta Planks |\n| `bloxdTextureIdMagentaPortal`                  | `magenta_portal0.png` (0-3)                   | Magenta Portal |\n| `bloxdTextureIdMagentaSpawnBlockSide`          | `magenta_spawn_block_side.png`                | Spawn Block (Magenta) |\n| `bloxdTextureIdMagentaSpawnBlockTop`           | `magenta_spawn_block_top.png`                 | Spawn Block (Magenta) |\n| `bloxdTextureIdMagma`                          | `magma.png`                                   | Magma |\n| `bloxdTextureIdMailboxFront`                   | `mailbox_front.png`                           | Mailbox |\n| `bloxdTextureIdMailboxFrontFull`               | `mailbox_front_full.png`                      | Mailbox |\n| `bloxdTextureIdMailboxSide`                    | `mailbox_side.png`                            | Mailbox |\n| `bloxdTextureIdMangoBlockBottom`               | `mango_block_bottom.png`                      | Mango Block |\n| `bloxdTextureIdMangoBlockSide`                 | `mango_block_side.png`                        | Mango Block |\n| `bloxdTextureIdMangoBlockTop`                  | `mango_block_top.png`                         | Mango Block |\n| `bloxdTextureIdMegaCompressedMessyStone`       | `mega_compressed_messy_stone.png`             | Mega Compressed Messy Stone |\n| `bloxdTextureIdMelonSide`                      | `melon_side.png`                              | Melon |\n| `bloxdTextureIdMelonTop`                       | `melon_top.png`                               | Melon, Melon Helper |\n| `bloxdTextureIdMeltingIce`                     | `melting_ice.png`                             | Melting Ice |\n| `bloxdTextureIdMessyStone`                     | `messy_stone.png`                             | Messy Stone, Messy Stone Slab, Messy Stone Stairs, Stone Generator |\n| `bloxdTextureIdMobFarmBack`                    | `mob_farm_back.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmFront`                   | `mob_farm_front.png`                          | Mob Farm |\n| `bloxdTextureIdMobFarmSide`                    | `mob_farm_side.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmSideRunning`             | `mob_farm_side_running0.png` (0-3)            | Mob Farm |\n| `bloxdTextureIdMobFarmTop`                     | `mob_farm_top.png`                            | Mob Farm |\n| `bloxdTextureIdMobSpawnerBlockEmptySide`       | `mob_spawner_block_empty_side.png`            | Empty Spawner Block |\n| `bloxdTextureIdMobSpawnerBlockTop`             | `mob_spawner_block_top.png`                   | Bear Spawner Block, Camel Spawner Block, Cave Golem Spawner Block, Cow Spawner Block, Crone Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Empty Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Goofy Golem Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Moonstone Guardian Spawner Block, Pig Spawner Block, Sheep Spawner Block, Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerHostileBlockSide`     | `mob_spawner_hostile_block_side.png`          | Bear Spawner Block, Cave Golem Spawner Block, Crone Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Guardian Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block |\n| `bloxdTextureIdMobSpawnerNeutralBlockSide`     | `mob_spawner_neutral_block_side.png`          | Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerPassiveBlockSide`     | `mob_spawner_passive_block_side.png`          | Camel Spawner Block, Cow Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Gold Goofy Golem Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Pig Spawner Block, Sheep Spawner Block |\n| `bloxdTextureIdMoonstoneBlock`                 | `moonstone_block.png`                         | Block of Moonstone |\n| `bloxdTextureIdMoonstoneChestBack`             | `moonstone_chest_back.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestFront`            | `moonstone_chest_front.png`                   | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestSide`             | `moonstone_chest_side.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestTop`              | `moonstone_chest_top.png`                     | Moonstone Chest |\n| `bloxdTextureIdMoonstoneExplosiveSide`         | `moonstone_explosive_side.png`                | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneExplosiveTop`          | `moonstone_explosive_top.png`                 | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneGenSpawnSide`          | `moonstone_gen_spawn_side.png`                | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneGenSpawnTop`           | `moonstone_gen_spawn_top.png`                 | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneOre`                   | `moonstone_ore.png`                           | Moonstone Ore |\n| `bloxdTextureIdMossyCobblestone`               | `mossy_cobblestone.png`                       | Mossy Messy Stone, Mossy Stone Slab, Mossy Stone Stairs |\n| `bloxdTextureIdMushroomStem`                   | `mushroom_stem.png`                           | Mushroom Stem |\n| `bloxdTextureIdMysteryBlock`                   | `mystery_block.png`                           | Mystery Block |\n| `bloxdTextureIdNeonBlack`                      | `neon_black.png`                              | Black Neon |\n| `bloxdTextureIdNeonBlue`                       | `neon_blue.png`                               | Blue Neon |\n| `bloxdTextureIdNeonBrown`                      | `neon_brown.png`                              | Brown Neon |\n| `bloxdTextureIdNeonCyan`                       | `neon_cyan.png`                               | Cyan Neon |\n| `bloxdTextureIdNeonGray`                       | `neon_gray.png`                               | Gray Neon |\n| `bloxdTextureIdNeonGreen`                      | `neon_green.png`                              | Green Neon |\n| `bloxdTextureIdNeonLightBlue`                  | `neon_light_blue.png`                         | Light Blue Neon |\n| `bloxdTextureIdNeonLightGray`                  | `neon_light_gray.png`                         | Light Gray Neon |\n| `bloxdTextureIdNeonLime`                       | `neon_lime.png`                               | Lime Neon |\n| `bloxdTextureIdNeonMagenta`                    | `neon_magenta.png`                            | Magenta Neon |\n| `bloxdTextureIdNeonOrange`                     | `neon_orange.png`                             | Orange Neon |\n| `bloxdTextureIdNeonPink`                       | `neon_pink.png`                               | Pink Neon |\n| `bloxdTextureIdNeonPurple`                     | `neon_purple.png`                             | Purple Neon |\n| `bloxdTextureIdNeonRed`                        | `neon_red.png`                                | Red Neon |\n| `bloxdTextureIdNeonWhite`                      | `neon_white.png`                              | White Neon |\n| `bloxdTextureIdNeonYellow`                     | `neon_yellow.png`                             | Yellow Neon |\n| `bloxdTextureIdNetherBrick`                    | `nether_brick.png`                            | Dark Red Brick |\n| `bloxdTextureIdNetherrack`                     | `netherrack.png`                              | Dark Red Stone |\n| `bloxdTextureIdNovaBombSide`                   | `nova_bomb_side.png`                          | Nova Bomb |\n| `bloxdTextureIdNovaBombTop`                    | `nova_bomb_top.png`                           | Nova Bomb |\n| `bloxdTextureIdObbyAbsorbBlock`                | `obby_absorb_block.png`                       | Obby Absorb Block |\n| `bloxdTextureIdObbyAbsorbDeathBlock`           | `obby_absorb_death_block.png`                 | Obby Absorb Death Block |\n| `bloxdTextureIdObbyDeathBlock`                 | `obby_death_block.png`                        | Obby Death Block |\n| `bloxdTextureIdObsidian`                       | `obsidian.png`                                | Obsidian |\n| `bloxdTextureIdOneWayGlass`                    | `one_way_glass.png`                           | One Way Glass |\n| `bloxdTextureIdOneWayGlassClear`               | `one_way_glass_clear.png`                     | One Way Glass |\n| `bloxdTextureIdOrangeConcrete`                 | `orange_concrete.png`                         | Orange Concrete, Orange Concrete Slab, Orange Concrete Stairs |\n| `bloxdTextureIdOrangeGlazedTerracotta`         | `orange_glazed_terracotta.png`                | Orange Ceramic |\n| `bloxdTextureIdOrangeLuckyBlock`               | `orange_lucky_block.png`                      | Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockRare`           | `orange_lucky_block_rare.png`                 | Rare Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockSuper`          | `orange_lucky_block_super.png`                | Super Tools Lucky Block |\n| `bloxdTextureIdOrangePlanks`                   | `orange_planks.png`                           | Orange Planks |\n| `bloxdTextureIdOrangePortal`                   | `orange_portal0.png` (0-3)                    | Orange Portal |\n| `bloxdTextureIdOrangeSpawnBlockSide`           | `orange_spawn_block_side.png`                 | Spawn Block (Orange) |\n| `bloxdTextureIdOrangeSpawnBlockTop`            | `orange_spawn_block_top.png`                  | Spawn Block (Orange) |\n| `bloxdTextureIdOreGenSpawnSide`                | `ore_gen_spawn_side.png`                      | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOreGenSpawnTop`                 | `ore_gen_spawn_top.png`                       | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOutput`                         | `output.png`                                  | Centrifuge, Collider, Condenser, Coolant Mixer, Reactor Port, Synthesizer |\n| `bloxdTextureIdPackedSnow`                     | `packed_snow.png`                             | Packed Snow |\n| `bloxdTextureIdPartsBenchSide`                 | `parts_bench_side.png`                        | Parts Bench |\n| `bloxdTextureIdPartsBenchTop`                  | `parts_bench_top.png`                         | Parts Bench |\n| `bloxdTextureIdPatternedGlassBlack`            | `patterned_glass_black.png`                   | Patterned Black Glass, Patterned Black Glass Pane |\n| `bloxdTextureIdPatternedGlassBlue`             | `patterned_glass_blue.png`                    | Patterned Blue Glass, Patterned Blue Glass Pane |\n| `bloxdTextureIdPatternedGlassBrown`            | `patterned_glass_brown.png`                   | Patterned Brown Glass, Patterned Brown Glass Pane |\n| `bloxdTextureIdPatternedGlassCyan`             | `patterned_glass_cyan.png`                    | Patterned Cyan Glass, Patterned Cyan Glass Pane |\n| `bloxdTextureIdPatternedGlassGray`             | `patterned_glass_gray.png`                    | Patterned Gray Glass, Patterned Gray Glass Pane |\n| `bloxdTextureIdPatternedGlassGreen`            | `patterned_glass_green.png`                   | Patterned Green Glass, Patterned Green Glass Pane |\n| `bloxdTextureIdPatternedGlassLightBlue`        | `patterned_glass_light_blue.png`              | Patterned Light Blue Glass, Patterned Light Blue Glass Pane |\n| `bloxdTextureIdPatternedGlassLightGray`        | `patterned_glass_light_gray.png`              | Patterned Light Gray Glass, Patterned Light Gray Glass Pane |\n| `bloxdTextureIdPatternedGlassLime`             | `patterned_glass_lime.png`                    | Patterned Lime Glass, Patterned Lime Glass Pane |\n| `bloxdTextureIdPatternedGlassMagenta`          | `patterned_glass_magenta.png`                 | Patterned Magenta Glass, Patterned Magenta Glass Pane |\n| `bloxdTextureIdPatternedGlassOrange`           | `patterned_glass_orange.png`                  | Patterned Orange Glass, Patterned Orange Glass Pane |\n| `bloxdTextureIdPatternedGlassPink`             | `patterned_glass_pink.png`                    | Patterned Pink Glass, Patterned Pink Glass Pane |\n| `bloxdTextureIdPatternedGlassPurple`           | `patterned_glass_purple.png`                  | Patterned Purple Glass, Patterned Purple Glass Pane |\n| `bloxdTextureIdPatternedGlassRed`              | `patterned_glass_red.png`                     | Patterned Red Glass, Patterned Red Glass Pane |\n| `bloxdTextureIdPatternedGlassWhite`            | `patterned_glass_white.png`                   | Patterned White Glass, Patterned White Glass Pane |\n| `bloxdTextureIdPatternedGlassYellow`           | `patterned_glass_yellow.png`                  | Patterned Yellow Glass, Patterned Yellow Glass Pane |\n| `bloxdTextureIdPearBlockBottom`                | `pear_block_bottom.png`                       | Pear Block |\n| `bloxdTextureIdPearBlockSide`                  | `pear_block_side.png`                         | Pear Block |\n| `bloxdTextureIdPearBlockTop`                   | `pear_block_top.png`                          | Pear Block |\n| `bloxdTextureIdPetLuckyBlock`                  | `pet_lucky_block.png`                         | Pet Lucky Block |\n| `bloxdTextureIdPineConeBlockSide`              | `pine_cone_block_side.png`                    | Pine Cone Block |\n| `bloxdTextureIdPineConeBlockTop`               | `pine_cone_block_top.png`                     | Pine Cone Block |\n| `bloxdTextureIdPineGrassBlock`                 | `pine_grass_block.png`                        | Overgrown Pine Grass Block, Pine Grass Block, Pine Grass Slab |\n| `bloxdTextureIdPineGrassBlockSide`             | `pine_grass_block_side.png`                   | Pine Grass Block |\n| `bloxdTextureIdPinkConcrete`                   | `pink_concrete.png`                           | Pink Concrete, Pink Concrete Slab, Pink Concrete Stairs |\n| `bloxdTextureIdPinkGenSpawnCoal`               | `pink_gen_spawn_coal.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnIron`               | `pink_gen_spawn_iron.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnTop`                | `pink_gen_spawn_top.png`                      | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGlazedTerracotta`           | `pink_glazed_terracotta.png`                  | Pink Ceramic |\n| `bloxdTextureIdPinkPlanks`                     | `pink_planks.png`                             | Pink Planks |\n| `bloxdTextureIdPinkPortal`                     | `pink_portal0.png` (0-3)                      | Pink Portal |\n| `bloxdTextureIdPinkSpawnBlockSide`             | `pink_spawn_block_side.png`                   | Spawn Block (Pink) |\n| `bloxdTextureIdPinkSpawnBlockTop`              | `pink_spawn_block_top.png`                    | Spawn Block (Pink) |\n| `bloxdTextureIdPlanksAspen`                    | `planks_aspen.png`                            | Aspen Fence, Aspen Fence Gate, Aspen Slab, Aspen Stairs, Aspen Wood Planks, _Aspen Fence Gate Top, _Aspen Fence Top |\n| `bloxdTextureIdPlanksCedar`                    | `planks_cedar.png`                            | Cedar Fence, Cedar Fence Gate, Cedar Slab, Cedar Stairs, Cedar Wood Planks, _Cedar Fence Gate Top, _Cedar Fence Top |\n| `bloxdTextureIdPlanksCherry`                   | `planks_cherry.png`                           | Cherry Fence, Cherry Fence Gate, Cherry Slab, Cherry Stairs, Cherry Wood Planks, _Cherry Fence Gate Top, _Cherry Fence Top |\n| `bloxdTextureIdPlanksJungle`                   | `planks_jungle.png`                           | Jungle Fence, Jungle Fence Gate, Jungle Slab, Jungle Stairs, Jungle Wood Planks, _Jungle Fence Gate Top, _Jungle Fence Top |\n| `bloxdTextureIdPlanksMango`                    | `planks_mango.png`                            | Mango Fence, Mango Fence Gate, Mango Slab, Mango Stairs, Mango Wood Planks, _Mango Fence Gate Top, _Mango Fence Top |\n| `bloxdTextureIdPlanksMaple`                    | `planks_maple.png`                            | Bookshelf, Empty Bookshelf, Maple Fence, Maple Fence Gate, Maple Slab, Maple Stairs, Maple Wood Planks, _Maple Fence Gate Top, _Maple Fence Top |\n| `bloxdTextureIdPlanksPalm`                     | `planks_palm.png`                             | Palm Fence, Palm Fence Gate, Palm Slab, Palm Stairs, Palm Wood Planks, _Palm Fence Gate Top, _Palm Fence Top |\n| `bloxdTextureIdPlanksPear`                     | `planks_pear.png`                             | Pear Fence, Pear Fence Gate, Pear Slab, Pear Stairs, Pear Wood Planks, _Pear Fence Gate Top, _Pear Fence Top |\n| `bloxdTextureIdPlanksPine`                     | `planks_pine.png`                             | Pine Fence, Pine Fence Gate, Pine Slab, Pine Stairs, Pine Wood Planks, _Pine Fence Gate Top, _Pine Fence Top |\n| `bloxdTextureIdPlanksPlum`                     | `planks_plum.png`                             | Plum Fence, Plum Fence Gate, Plum Slab, Plum Stairs, Plum Wood Planks, _Plum Fence Gate Top, _Plum Fence Top |\n| `bloxdTextureIdPlanksSpectral`                 | `planks_spectral.png`                         | Spectral Fence, Spectral Fence Gate, Spectral Slab, Spectral Stairs, Spectral Wood Planks, _Spectral Fence Gate Top, _Spectral Fence Top |\n| `bloxdTextureIdPlumBlockBottom`                | `plum_block_bottom.png`                       | Plum Block |\n| `bloxdTextureIdPlumBlockSide`                  | `plum_block_side.png`                         | Plum Block |\n| `bloxdTextureIdPlumBlockTop`                   | `plum_block_top.png`                          | Plum Block |\n| `bloxdTextureIdPodzolTop`                      | `podzol_top.png`                              | Useless Soil |\n| `bloxdTextureIdPotatoBlock`                    | `potato_block.png`                            | Potato Block |\n| `bloxdTextureIdPotionLuckyBlock`               | `potion_lucky_block.png`                      | Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockRare`           | `potion_lucky_block_rare.png`                 | Rare Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockSuper`          | `potion_lucky_block_super.png`                | Super Potion Lucky Block |\n| `bloxdTextureIdPressBack`                      | `press_back.png`                              | Press |\n| `bloxdTextureIdPressFront`                     | `press_front.png`                             | Press |\n| `bloxdTextureIdPressSide`                      | `press_side.png`                              | Press |\n| `bloxdTextureIdPressSideRunning`               | `press_side_running0.png` (0-3)               | Press |\n| `bloxdTextureIdPressTop`                       | `press_top.png`                               | Press |\n| `bloxdTextureIdProtector`                      | `protector.png`                               | Protector |\n| `bloxdTextureIdProtectorFaction`               | `protector_faction.png`                       | Faction Protector |\n| `bloxdTextureIdProtectorTribe`                 | `protector_tribe.png`                         | Tribe Protector |\n| `bloxdTextureIdPumpBottom`                     | `pump_bottom.png`                             | Pump |\n| `bloxdTextureIdPumpSide`                       | `pump_side.png`                               | Pump |\n| `bloxdTextureIdPumpSideRunning`                | `pump_side_running0.png` (0-3)                | Pump |\n| `bloxdTextureIdPumpTop`                        | `pump_top.png`                                | Pump |\n| `bloxdTextureIdPumpkinFaceOn`                  | `pumpkin_face_on.png`                         | Jack o'Lantern |\n| `bloxdTextureIdPumpkinSide`                    | `pumpkin_side.png`                            | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPumpkinTop`                     | `pumpkin_top.png`                             | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPureCoalOre`                    | `pure_coal_ore.png`                           | Pure Coal Ore |\n| `bloxdTextureIdPureCopperOre`                  | `pure_copper_ore.png`                         | Pure Copper Ore |\n| `bloxdTextureIdPureDiamondOre`                 | `pure_diamond_ore.png`                        | Pure Diamond Ore |\n| `bloxdTextureIdPureGoldOre`                    | `pure_gold_ore.png`                           | Pure Gold Ore |\n| `bloxdTextureIdPureIronOre`                    | `pure_iron_ore.png`                           | Pure Iron Ore |\n| `bloxdTextureIdPureMoonstoneOre`               | `pure_moonstone_ore.png`                      | Pure Moonstone Ore |\n| `bloxdTextureIdPureUraniumOre`                 | `pure_uranium_ore.png`                        | Pure Uranium Ore |\n| `bloxdTextureIdPureVoltiteOre`                 | `pure_voltite_ore.png`                        | Pure Voltite Ore |\n| `bloxdTextureIdPurpleConcrete`                 | `purple_concrete.png`                         | Purple Concrete, Purple Concrete Slab, Purple Concrete Stairs |\n| `bloxdTextureIdPurpleGlazedTerracotta`         | `purple_glazed_terracotta.png`                | Purple Ceramic |\n| `bloxdTextureIdPurpleLuckyBlock`               | `purple_lucky_block.png`                      | Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockRare`           | `purple_lucky_block_rare.png`                 | Rare Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockSuper`          | `purple_lucky_block_super.png`                | Super Building Lucky Block |\n| `bloxdTextureIdPurplePlanks`                   | `purple_planks.png`                           | Purple Planks |\n| `bloxdTextureIdPurplePortal`                   | `purple_portal0.png` (0-3)                    | Purple Portal |\n| `bloxdTextureIdPurpleSpawnBlockSide`           | `purple_spawn_block_side.png`                 | Spawn Block (Purple) |\n| `bloxdTextureIdPurpleSpawnBlockTop`            | `purple_spawn_block_top.png`                  | Spawn Block (Purple) |\n| `bloxdTextureIdQuartzBlockChiseled`            | `quartz_block_chiseled.png`                   | Chiseled Block of Quartz |\n| `bloxdTextureIdQuartzBlockSide`                | `quartz_block_side.png`                       | Block of Quartz |\n| `bloxdTextureIdRadarBottom`                    | `radar_bottom.png`                            | Active Radar, Inactive Radar, Radar, _Active Radar Back, _Inactive Radar Back, _Radar Back |\n| `bloxdTextureIdRadarScreen`                    | `radar_screen0.png` (0-3)                     | Active Radar |\n| `bloxdTextureIdRadarSideActive`                | `radar_side_active.png`                       | Active Radar, Radar, _Active Radar Back, _Radar Back |\n| `bloxdTextureIdRadarSideInactive`              | `radar_side_inactive.png`                     | Inactive Radar, _Inactive Radar Back |\n| `bloxdTextureIdRadarTopActive`                 | `radar_top_active.png`                        | Radar |\n| `bloxdTextureIdRadarTopInactive`               | `radar_top_inactive.png`                      | Inactive Radar |\n| `bloxdTextureIdReactorBase`                    | `reactor_base.png`                            | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorBaseTop`                 | `reactor_base_top.png`                        | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorCasing`                  | `reactor_casing.png`                          | Reactor Casing |\n| `bloxdTextureIdReactorControllerGreen`         | `reactor_controller_green0.png` (0-1)         | Reactor Controller |\n| `bloxdTextureIdReactorControllerOrange`        | `reactor_controller_orange0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorControllerRed`           | `reactor_controller_red0.png` (0-1)           | Reactor Controller |\n| `bloxdTextureIdReactorControllerYellow`        | `reactor_controller_yellow0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorFrame`                   | `reactor_frame.png`                           | Reactor Controller, Reactor Frame |\n| `bloxdTextureIdReactorGlass`                   | `reactor_glass.png`                           | Reactor Glass |\n| `bloxdTextureIdReactorSlag`                    | `reactor_slag.png`                            | Reactor Slag |\n| `bloxdTextureIdRecyclerBack`                   | `recycler_back.png`                           | Recycler |\n| `bloxdTextureIdRecyclerFront`                  | `recycler_front.png`                          | Recycler |\n| `bloxdTextureIdRecyclerSide`                   | `recycler_side.png`                           | Recycler |\n| `bloxdTextureIdRecyclerSideRunning`            | `recycler_side_running0.png` (0-3)            | Recycler |\n| `bloxdTextureIdRecyclerTop`                    | `recycler_top.png`                            | Recycler |\n| `bloxdTextureIdRedConcrete`                    | `red_concrete.png`                            | Red Concrete, Red Concrete Slab, Red Concrete Stairs |\n| `bloxdTextureIdRedGenSpawnCoal`                | `red_gen_spawn_coal.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnIron`                | `red_gen_spawn_iron.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnTop`                 | `red_gen_spawn_top.png`                       | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGlazedTerracotta`            | `red_glazed_terracotta.png`                   | Red Ceramic |\n| `bloxdTextureIdRedLuckyBlock`                  | `red_lucky_block.png`                         | Gun Lucky Block, Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockRare`              | `red_lucky_block_rare.png`                    | Rare Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockSuper`             | `red_lucky_block_super.png`                   | Super Weapon Lucky Block |\n| `bloxdTextureIdRedMushroomBlock`               | `red_mushroom_block.png`                      | Red Mushroom Block |\n| `bloxdTextureIdRedPlanks`                      | `red_planks.png`                              | Red Planks |\n| `bloxdTextureIdRedPortal`                      | `red_portal0.png` (0-3)                       | Red Portal |\n| `bloxdTextureIdRedSand`                        | `red_sand.png`                                | Red Sand |\n| `bloxdTextureIdRedSandstone`                   | `red_sandstone.png`                           | Red Sandstone, Red Sandstone Slab, Red Sandstone Stairs |\n| `bloxdTextureIdRedSandstoneBrick`              | `red_sandstone_brick.png`                     | Red Sandstone Bricks, Red Sandstone Bricks Slab, Red Sandstone Bricks Stairs |\n| `bloxdTextureIdRedSandstoneTop`                | `red_sandstone_top.png`                       | Smooth Red Sandstone, Smooth Red Sandstone Slab, Smooth Red Sandstone Stairs |\n| `bloxdTextureIdRedSpawnBlockSide`              | `red_spawn_block_side.png`                    | Spawn Block (Red) |\n| `bloxdTextureIdRedSpawnBlockTop`               | `red_spawn_block_top.png`                     | Goal Block (Red), Spawn Block (Red) |\n| `bloxdTextureIdRedstoneLampOff`                | `redstone_lamp_off.png`                       | Dim Lamp Off |\n| `bloxdTextureIdRedstoneLampOn`                 | `redstone_lamp_on.png`                        | Dim Lamp On |\n| `bloxdTextureIdRocketBlock`                    | `rocket_block.png`                            | Obby Rocket, Rocket |\n| `bloxdTextureIdRockyDirt`                      | `rocky_dirt.png`                              | Rocky Dirt |\n| `bloxdTextureIdRopeBlock`                      | `rope_block.png`                              | Rope Block |\n| `bloxdTextureIdSand`                           | `sand.png`                                    | Sand |\n| `bloxdTextureIdSandstoneBrick`                 | `sandstone_brick.png`                         | Sandstone Bricks, Sandstone Bricks Slab, Sandstone Bricks Stairs |\n| `bloxdTextureIdSandstoneNormal`                | `sandstone_normal.png`                        | Sandstone, Sandstone Slab, Sandstone Stairs |\n| `bloxdTextureIdSandstoneTop`                   | `sandstone_top.png`                           | Smooth Sandstone, Smooth Sandstone Slab, Smooth Sandstone Stairs |\n| `bloxdTextureIdScaffolding`                    | `scaffolding.png`                             | Scaffolding |\n| `bloxdTextureIdScorpionEggs`                   | `scorpion_eggs.png`                           | Scorpion Eggs Block |\n| `bloxdTextureIdShatterMillBack`                | `shatter_mill_back.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillFront`               | `shatter_mill_front.png`                      | Shatter Mill |\n| `bloxdTextureIdShatterMillSide`                | `shatter_mill_side.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillSideRunning`         | `shatter_mill_side_running0.png` (0-3)        | Shatter Mill |\n| `bloxdTextureIdShatterMillTop`                 | `shatter_mill_top.png`                        | Shatter Mill |\n| `bloxdTextureIdShopTraderSpawnFace`            | `shop_trader_spawn_face.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnSide`            | `shop_trader_spawn_side.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnTop`             | `shop_trader_spawn_top.png`                   | Trader Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnFace`            | `shop_wizard_spawn_face.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnSide`            | `shop_wizard_spawn_side.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnTop`             | `shop_wizard_spawn_top.png`                   | Wizard Shop Spawn Block |\n| `bloxdTextureIdSkySpring`                      | `sky_spring0.png` (0-3)                       | Sky Spring |\n| `bloxdTextureIdSkyTapBack`                     | `sky_tap_back.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapBottom`                   | `sky_tap_bottom.png`                          | Sky Tap |\n| `bloxdTextureIdSkyTapFront`                    | `sky_tap_front.png`                           | Sky Tap |\n| `bloxdTextureIdSkyTapSide`                     | `sky_tap_side.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapSideRunning`              | `sky_tap_side_running0.png` (0-3)             | Sky Tap |\n| `bloxdTextureIdSkyTapTop`                      | `sky_tap_top.png`                             | Sky Tap |\n| `bloxdTextureIdSlabAndesiteBrickSide`          | `slab_andesite_brick_side.png`                | Andesite Bricks Slab |\n| `bloxdTextureIdSlabAspenSide`                  | `slab_aspen_side.png`                         | Aspen Slab |\n| `bloxdTextureIdSlabBrickSide`                  | `slab_brick_side.png`                         | Bricks Slab |\n| `bloxdTextureIdSlabCedarSide`                  | `slab_cedar_side.png`                         | Cedar Slab |\n| `bloxdTextureIdSlabCherrySide`                 | `slab_cherry_side.png`                        | Cherry Slab |\n| `bloxdTextureIdSlabChiseledRedSandstoneSide`   | `slab_chiseled_red_sandstone_side.png`        | Engraved Red Sandstone Slab |\n| `bloxdTextureIdSlabChiseledSandstoneSide`      | `slab_chiseled_sandstone_side.png`            | Engraved Sandstone Slab |\n| `bloxdTextureIdSlabCobblestoneSide`            | `slab_cobblestone_side.png`                   | Messy Stone Slab |\n| `bloxdTextureIdSlabCutRedSandstoneSide`        | `slab_cut_red_sandstone_side.png`             | Marked Red Sandstone Slab |\n| `bloxdTextureIdSlabCutSandstoneSide`           | `slab_cut_sandstone_side.png`                 | Marked Sandstone Slab |\n| `bloxdTextureIdSlabDioriteBrickSide`           | `slab_diorite_brick_side.png`                 | Diorite Bricks Slab |\n| `bloxdTextureIdSlabDirtSide`                   | `slab_dirt_side.png`                          | Dirt Slab |\n| `bloxdTextureIdSlabDryGrassTopSide`            | `slab_dry_grass_top_side.png`                 | Dry Grass Slab |\n| `bloxdTextureIdSlabEngravedAndesiteSide`       | `slab_engraved_andesite_side.png`             | Engraved Andesite Slab |\n| `bloxdTextureIdSlabEngravedDioriteSide`        | `slab_engraved_diorite_side.png`              | Engraved Diorite Slab |\n| `bloxdTextureIdSlabEngravedGraniteSide`        | `slab_engraved_granite_side.png`              | Engraved Granite Slab |\n| `bloxdTextureIdSlabGraniteBrickSide`           | `slab_granite_brick_side.png`                 | Granite Bricks Slab |\n| `bloxdTextureIdSlabGrassTopSide`               | `slab_grass_top_side.png`                     | Grass Slab |\n| `bloxdTextureIdSlabIceBrickSide`               | `slab_ice_brick_side.png`                     | Ice Bricks Slab |\n| `bloxdTextureIdSlabJungleGrassTopSide`         | `slab_jungle_grass_top_side.png`              | Jungle Grass Slab |\n| `bloxdTextureIdSlabJungleSide`                 | `slab_jungle_side.png`                        | Jungle Slab |\n| `bloxdTextureIdSlabMangoSide`                  | `slab_mango_side.png`                         | Mango Slab |\n| `bloxdTextureIdSlabMapleSide`                  | `slab_maple_side.png`                         | Maple Slab |\n| `bloxdTextureIdSlabMossyCobblestoneSide`       | `slab_mossy_cobblestone_side.png`             | Mossy Stone Slab |\n| `bloxdTextureIdSlabPalmSide`                   | `slab_palm_side.png`                          | Palm Slab |\n| `bloxdTextureIdSlabPearSide`                   | `slab_pear_side.png`                          | Pear Slab |\n| `bloxdTextureIdSlabPineGrassTopSide`           | `slab_pine_grass_top_side.png`                | Pine Grass Slab |\n| `bloxdTextureIdSlabPineSide`                   | `slab_pine_side.png`                          | Pine Slab |\n| `bloxdTextureIdSlabPlumSide`                   | `slab_plum_side.png`                          | Plum Slab |\n| `bloxdTextureIdSlabRedSandstoneBrickSide`      | `slab_red_sandstone_brick_side.png`           | Red Sandstone Bricks Slab |\n| `bloxdTextureIdSlabRedSandstoneSide`           | `slab_red_sandstone_side.png`                 | Red Sandstone Slab |\n| `bloxdTextureIdSlabSandstoneBrickSide`         | `slab_sandstone_brick_side.png`               | Sandstone Bricks Slab |\n| `bloxdTextureIdSlabSandstoneNormalSide`        | `slab_sandstone_normal_side.png`              | Sandstone Slab |\n| `bloxdTextureIdSlabSmoothStoneSide`            | `slab_smooth_stone_side.png`                  | Smooth Stone Slab |\n| `bloxdTextureIdSlabSpectralSide`               | `slab_spectral_side.png`                      | Spectral Slab |\n| `bloxdTextureIdSlabStoneAndesiteSide`          | `slab_stone_andesite_side.png`                | Andesite Slab |\n| `bloxdTextureIdSlabStoneAndesiteSmoothSide`    | `slab_stone_andesite_smooth_side.png`         | Smooth Andesite Slab |\n| `bloxdTextureIdSlabStoneDioriteSide`           | `slab_stone_diorite_side.png`                 | Diorite Slab |\n| `bloxdTextureIdSlabStoneDioriteSmoothSide`     | `slab_stone_diorite_smooth_side.png`          | Smooth Diorite Slab |\n| `bloxdTextureIdSlabStoneGraniteSide`           | `slab_stone_granite_side.png`                 | Granite Slab |\n| `bloxdTextureIdSlabStoneGraniteSmoothSide`     | `slab_stone_granite_smooth_side.png`          | Smooth Granite Slab |\n| `bloxdTextureIdSlabStoneSide`                  | `slab_stone_side.png`                         | Stone Slab |\n| `bloxdTextureIdSlabStonebrickCarvedSide`       | `slab_stonebrick_carved_side.png`             | Engraved Stone Slab |\n| `bloxdTextureIdSlabStonebrickMossySide`        | `slab_stonebrick_mossy_side.png`              | Mossy Stone Bricks Slab |\n| `bloxdTextureIdSlabStonebrickSide`             | `slab_stonebrick_side.png`                    | Stone Bricks Slab |\n| `bloxdTextureIdSmelterBack`                    | `smelter_back.png`                            | Smelter |\n| `bloxdTextureIdSmelterFront`                   | `smelter_front.png`                           | Smelter |\n| `bloxdTextureIdSmelterSide`                    | `smelter_side.png`                            | Smelter |\n| `bloxdTextureIdSmelterSideRunning`             | `smelter_side_running0.png` (0-3)             | Smelter |\n| `bloxdTextureIdSmelterTop`                     | `smelter_top.png`                             | Smelter |\n| `bloxdTextureIdSmoke`                          | `smoke0.png` (0-3)                            | Smoke Block |\n| `bloxdTextureIdSmoothStone`                    | `smooth_stone.png`                            | Smooth Double Stone Slab, Smooth Stone, Smooth Stone Slab, Smooth Stone Stairs |\n| `bloxdTextureIdSnow`                           | `snow.png`                                    | Snow |\n| `bloxdTextureIdSnowyMessyStone`                | `snowy_messy_stone.png`                       | Snowy Messy Stone, Snowy Stone Slab |\n| `bloxdTextureIdSnowyMessyStoneSide`            | `snowy_messy_stone_side.png`                  | Snowy Stone Slab |\n| `bloxdTextureIdSolarPanelBottom`               | `solar_panel_bottom.png`                      | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelSide`                 | `solar_panel_side.png`                        | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelTop`                  | `solar_panel_top.png`                         | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSortingGateSlabSide`            | `sorting_gate_slab_side.png`                  | Sorting Gate |\n| `bloxdTextureIdSortingGateTop`                 | `sorting_gate_top.png`                        | Sorting Gate |\n| `bloxdTextureIdSortingGateTopRight`            | `sorting_gate_top_right.png`                  | Sorting Gate |\n| `bloxdTextureIdSplitterSlabSide`               | `splitter_slab_side.png`                      | Splitter |\n| `bloxdTextureIdSplitterTop`                    | `splitter_top.png`                            | Splitter |\n| `bloxdTextureIdSplitterTopFrontRight`          | `splitter_top_front_right.png`                | Splitter |\n| `bloxdTextureIdSplitterTopLeftFront`           | `splitter_top_left_front.png`                 | Splitter |\n| `bloxdTextureIdSponge`                         | `sponge.png`                                  | Sponge |\n| `bloxdTextureIdStarframe`                      | `starframe.png`                               | Starframe, _Starframe Spire |\n| `bloxdTextureIdStone`                          | `stone.png`                                   | Sky Spring, Stone, Stone Slab, Stone Stairs |\n| `bloxdTextureIdStoneAndesite`                  | `stone_andesite.png`                          | Andesite, Andesite Slab, Andesite Stairs |\n| `bloxdTextureIdStoneAndesiteSmooth`            | `stone_andesite_smooth.png`                   | Smooth Andesite, Smooth Andesite Slab, Smooth Andesite Stairs |\n| `bloxdTextureIdStoneDeposit`                   | `stone_deposit.png`                           | Stone Deposit |\n| `bloxdTextureIdStoneDiorite`                   | `stone_diorite.png`                           | Diorite, Diorite Slab, Diorite Stairs |\n| `bloxdTextureIdStoneDioriteSmooth`             | `stone_diorite_smooth.png`                    | Smooth Diorite, Smooth Diorite Slab, Smooth Diorite Stairs |\n| `bloxdTextureIdStoneGeneratorSide`             | `stone_generator_side.png`                    | Stone Generator |\n| `bloxdTextureIdStoneGeneratorTop`              | `stone_generator_top.png`                     | Stone Generator |\n| `bloxdTextureIdStoneGranite`                   | `stone_granite.png`                           | Granite, Granite Slab, Granite Stairs |\n| `bloxdTextureIdStoneGraniteSmooth`             | `stone_granite_smooth.png`                    | Smooth Granite, Smooth Granite Slab, Smooth Granite Stairs |\n| `bloxdTextureIdStonebrick`                     | `stonebrick.png`                              | Stone Bricks, Stone Bricks Slab, Stone Bricks Stairs |\n| `bloxdTextureIdStonebrickCarved`               | `stonebrick_carved.png`                       | Engraved Stone, Engraved Stone Slab, Engraved Stone Stairs |\n| `bloxdTextureIdStonebrickCracked`              | `stonebrick_cracked.png`                      | Cracked Stone Bricks |\n| `bloxdTextureIdStonebrickMossy`                | `stonebrick_mossy.png`                        | Mossy Stone Bricks, Mossy Stone Bricks Slab, Mossy Stone Bricks Stairs |\n| `bloxdTextureIdStorageSiloSide`                | `storage_silo_side.png`                       | Storage Silo |\n| `bloxdTextureIdStorageSiloTop`                 | `storage_silo_top.png`                        | Storage Silo |\n| `bloxdTextureIdStrippedAspenLog`               | `stripped_aspen_log.png`                      | Barkless Aspen Log |\n| `bloxdTextureIdStrippedCedarLog`               | `stripped_cedar_log.png`                      | Barkless Cedar Log |\n| `bloxdTextureIdStrippedCherryLog`              | `stripped_cherry_log.png`                     | Barkless Cherry Log |\n| `bloxdTextureIdStrippedJungleLog`              | `stripped_jungle_log.png`                     | Barkless Jungle Log |\n| `bloxdTextureIdStrippedMangoLog`               | `stripped_mango_log.png`                      | Barkless Mango Log |\n| `bloxdTextureIdStrippedMapleLog`               | `stripped_maple_log.png`                      | Barkless Maple Log |\n| `bloxdTextureIdStrippedPalmLog`                | `stripped_palm_log.png`                       | Barkless Palm Log |\n| `bloxdTextureIdStrippedPearLog`                | `stripped_pear_log.png`                       | Barkless Pear Log |\n| `bloxdTextureIdStrippedPineLog`                | `stripped_pine_log.png`                       | Barkless Pine Log |\n| `bloxdTextureIdStrippedPlumLog`                | `stripped_plum_log.png`                       | Barkless Plum Log |\n| `bloxdTextureIdStrippedSpectralLog`            | `stripped_spectral_log.png`                   | Barkless Spectral Log |\n| `bloxdTextureIdSuperCompressedMessyStone`      | `super_compressed_messy_stone.png`            | Super Compressed Messy Stone |\n| `bloxdTextureIdSuperRocketBlock`               | `super_rocket_block.png`                      | Super Rocket |\n| `bloxdTextureIdSynthesizerBack`                | `synthesizer_back.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerBackRunning`         | `synthesizer_back_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerBottom`              | `synthesizer_bottom.png`                      | Synthesizer |\n| `bloxdTextureIdSynthesizerSide`                | `synthesizer_side.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlip`            | `synthesizer_side_flip.png`                   | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlipRunning`     | `synthesizer_side_flip_running0.png` (0-3)    | Synthesizer |\n| `bloxdTextureIdSynthesizerSideRunning`         | `synthesizer_side_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerTop`                 | `synthesizer_top.png`                         | Synthesizer |\n| `bloxdTextureIdToolBenchSide`                  | `tool_bench_side.png`                         | Tool Bench |\n| `bloxdTextureIdToolBenchTop`                   | `tool_bench_top.png`                          | Tool Bench |\n| `bloxdTextureIdToolsLuckyBlock`                | `tools_lucky_block.png`                       | Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockRare`            | `tools_lucky_block_rare.png`                  | Rare Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockSuper`           | `tools_lucky_block_super.png`                 | Super Tools Lucky Block |\n| `bloxdTextureIdToxicWaste`                     | `toxic_waste0.png` (0-7)                      | Toxic Waste |\n| `bloxdTextureIdToxicWasteBarrelBottom`         | `toxic_waste_barrel_bottom.png`               | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelSide`           | `toxic_waste_barrel_side.png`                 | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelTop`            | `toxic_waste_barrel_top0.png` (0-3)           | Toxic Waste Barrel |\n| `bloxdTextureIdToxinBallBlock`                 | `toxin_ball_block.png`                        | Toxin Ball Block |\n| `bloxdTextureIdTradingTerminalFront`           | `trading_terminal_front0.png` (0-7)           | Trading Terminal |\n| `bloxdTextureIdTradingTerminalSide`            | `trading_terminal_side.png`                   | Trading Terminal |\n| `bloxdTextureIdTradingTerminalTop`             | `trading_terminal_top.png`                    | Trading Terminal |\n| `bloxdTextureIdTreeCutterBack`                 | `tree_cutter_back.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterBackRunning`          | `tree_cutter_back_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterFront`                | `tree_cutter_front.png`                       | Tree Cutter |\n| `bloxdTextureIdTreeCutterSide`                 | `tree_cutter_side.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterSideRunning`          | `tree_cutter_side_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterTop`                  | `tree_cutter_top.png`                         | Tree Cutter |\n| `bloxdTextureIdUltraCompressedMessyStone`      | `ultra_compressed_messy_stone.png`            | Ultra Compressed Messy Stone |\n| `bloxdTextureIdUnloaded`                       | `unloaded.png`                                | Unloaded |\n| `bloxdTextureIdUraniumBlock`                   | `uranium_block.png`                           | Uranium Block |\n| `bloxdTextureIdUraniumDeposit`                 | `uranium_deposit.png`                         | Uranium Deposit |\n| `bloxdTextureIdUraniumGlass`                   | `uranium_glass.png`                           | Uranium Glass |\n| `bloxdTextureIdUraniumOre`                     | `uranium_ore.png`                             | Uranium Ore |\n| `bloxdTextureIdVoltEngineSide`                 | `volt_engine_side.png`                        | Volt Engine |\n| `bloxdTextureIdVoltEngineSideRunning`          | `volt_engine_side_running0.png` (0-3)         | Volt Engine |\n| `bloxdTextureIdVoltEngineTop`                  | `volt_engine_top.png`                         | Volt Engine |\n| `bloxdTextureIdVoltiteBlock`                   | `voltite_block.png`                           | Voltite Block |\n| `bloxdTextureIdVoltiteDeposit`                 | `voltite_deposit.png`                         | Voltite Deposit |\n| `bloxdTextureIdVoltiteOre`                     | `voltite_ore.png`                             | Voltite Ore |\n| `bloxdTextureIdWaterPort`                      | `water_port.png`                              | Reactor Port |\n| `bloxdTextureIdWatermelonSide`                 | `watermelon_side.png`                         | Watermelon |\n| `bloxdTextureIdWatermelonTop`                  | `watermelon_top.png`                          | Watermelon |\n| `bloxdTextureIdWeaponLuckyBlock`               | `weapon_lucky_block.png`                      | Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockRare`           | `weapon_lucky_block_rare.png`                 | Rare Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockSuper`          | `weapon_lucky_block_super.png`                | Super Weapon Lucky Block |\n| `bloxdTextureIdWhiteConcrete`                  | `white_concrete.png`                          | Dash Lane Line 12, Dash Lane Line 14, Dash Lane Line 16, Dash Lane Line 18, Dash Lane Line 20, Dash Lane Line 22, Dash Lane Line 24, Dash Lane Line 26, Dash Lane Line 28, Dash Lane Line 30, Dash Lane Line 32, Dash Lane Line 34, Dash Lane Line 36, Dash Lane Line 38, Dash Lane Line 40, Dash Lane Line 42, Dash Lane Line 44, White Concrete, White Concrete Slab, White Concrete Stairs |\n| `bloxdTextureIdWhiteGenSpawnCoal`              | `white_gen_spawn_coal.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnIron`              | `white_gen_spawn_iron.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnTop`               | `white_gen_spawn_top.png`                     | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGlazedTerracotta`          | `white_glazed_terracotta.png`                 | White Ceramic |\n| `bloxdTextureIdWhitePlanks`                    | `white_planks.png`                            | White Planks |\n| `bloxdTextureIdWhitePortal`                    | `white_portal0.png` (0-3)                     | White Portal |\n| `bloxdTextureIdWhiteSpawnBlockSide`            | `white_spawn_block_side.png`                  | Spawn Block (White) |\n| `bloxdTextureIdWhiteSpawnBlockTop`             | `white_spawn_block_top.png`                   | Spawn Block (White) |\n| `bloxdTextureIdWireMillBack`                   | `wire_mill_back.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillFront`                  | `wire_mill_front.png`                         | Wire Mill |\n| `bloxdTextureIdWireMillSide`                   | `wire_mill_side.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillSideRunning`            | `wire_mill_side_running0.png` (0-3)           | Wire Mill |\n| `bloxdTextureIdWireMillTop`                    | `wire_mill_top.png`                           | Wire Mill |\n| `bloxdTextureIdWirelessTerminalBottom`         | `wireless_terminal_bottom.png`                | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalFront`          | `wireless_terminal_front.png`                 | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalTop`            | `wireless_terminal_top.png`                   | Wireless Terminal |\n| `bloxdTextureIdWoolColoredBlack`               | `wool_colored_black.png`                      | Black Wool |\n| `bloxdTextureIdWoolColoredBlue`                | `wool_colored_blue.png`                       | Blue Wool |\n| `bloxdTextureIdWoolColoredBrown`               | `wool_colored_brown.png`                      | Brown Wool |\n| `bloxdTextureIdWoolColoredCyan`                | `wool_colored_cyan.png`                       | Cyan Wool |\n| `bloxdTextureIdWoolColoredGray`                | `wool_colored_gray.png`                       | Gray Wool |\n| `bloxdTextureIdWoolColoredGreen`               | `wool_colored_green.png`                      | Green Wool |\n| `bloxdTextureIdWoolColoredLightBlue`           | `wool_colored_light_blue.png`                 | Light Blue Wool |\n| `bloxdTextureIdWoolColoredLightGrey`           | `wool_colored_light_grey.png`                 | Light Gray Wool |\n| `bloxdTextureIdWoolColoredLime`                | `wool_colored_lime.png`                       | Lime Wool |\n| `bloxdTextureIdWoolColoredMagenta`             | `wool_colored_magenta.png`                    | Magenta Wool |\n| `bloxdTextureIdWoolColoredOrange`              | `wool_colored_orange.png`                     | Orange Wool |\n| `bloxdTextureIdWoolColoredPink`                | `wool_colored_pink.png`                       | Pink Wool |\n| `bloxdTextureIdWoolColoredPurple`              | `wool_colored_purple.png`                     | Purple Wool |\n| `bloxdTextureIdWoolColoredRed`                 | `wool_colored_red.png`                        | Red Wool |\n| `bloxdTextureIdWoolColoredWhite`               | `wool_colored_white.png`                      | White Wool |\n| `bloxdTextureIdWoolColoredYellow`              | `wool_colored_yellow.png`                     | Yellow Wool |\n| `bloxdTextureIdYellowConcrete`                 | `yellow_concrete.png`                         | Dash Centre Line 12, Dash Centre Line 14, Dash Centre Line 16, Dash Centre Line 18, Dash Centre Line 20, Dash Centre Line 22, Dash Centre Line 24, Dash Centre Line 26, Dash Centre Line 28, Dash Centre Line 30, Dash Centre Line 32, Dash Centre Line 34, Dash Centre Line 36, Dash Centre Line 38, Dash Centre Line 40, Dash Centre Line 42, Dash Centre Line 44, Yellow Concrete, Yellow Concrete Slab, Yellow Concrete Stairs |\n| `bloxdTextureIdYellowGenSpawnCoal`             | `yellow_gen_spawn_coal.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnIron`             | `yellow_gen_spawn_iron.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnTop`              | `yellow_gen_spawn_top.png`                    | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGlazedTerracotta`         | `yellow_glazed_terracotta.png`                | Yellow Ceramic |\n| `bloxdTextureIdYellowLuckyBlock`               | `yellow_lucky_block.png`                      | Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockRare`           | `yellow_lucky_block_rare.png`                 | Rare Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockSuper`          | `yellow_lucky_block_super.png`                | Super Lucky Block |\n| `bloxdTextureIdYellowPlanks`                   | `yellow_planks.png`                           | Yellow Planks |\n| `bloxdTextureIdYellowPortal`                   | `yellow_portal0.png` (0-3)                    | Yellow Portal |\n| `bloxdTextureIdYellowSpawnBlockSide`           | `yellow_spawn_block_side.png`                 | Spawn Block (Yellow) |\n| `bloxdTextureIdYellowSpawnBlockTop`            | `yellow_spawn_block_top.png`                  | Spawn Block (Yellow) |\n",
          zF = "bloxdTextureId",
          BF = /^\|\s*`(bloxdTextureId\w+)`\s*\|\s*`([^`]+)`(?:\s*\(([^)]+)\)|\s+to\s+`([^`]+)`)?\s*\|\s*(.*?)\s*\|$/;
        let oF = null;

        function sF() {
          return oF ??= function(FF) {
            var LF, yF;
            const EF = FF.replace(/\r\n/g, "\n").split("\n"),
              VF = EF.findIndex((FF => FF.startsWith("|")));
            if (-1 === VF) throw new Error("BLOCK_TEXTURES.md has no table");
            const UF = EF.slice(0, VF),
              ZF = null === (LF = /^# (.+)$/.exec(null !== (yF = UF[0]) && void 0 !== yF ? yF : "")) || void 0 === LF ? void 0 : LF[1];
            if (!ZF) throw new Error("BLOCK_TEXTURES.md has no title");
            const pF = EF.slice(VF + 2).filter((FF => FF.startsWith("|"))).map((FF => {
              var LF;
              const yF = BF.exec(FF);
              if (!yF) throw new Error(`Unexpected BLOCK_TEXTURES.md row: ${FF}`);
              return {
                name: yF[1],
                file: yF[2],
                frames: null !== (LF = yF[3]) && void 0 !== LF ? LF : yF[4] ? `to ${yF[4]}` : null,
                blocks: yF[5]
              }
            }));
            return {
              title: ZF,
              intro: UF.slice(1).join("\n").trim(),
              textures: pF
            }
          }(hF), oF
        }

        function SF() {
          return sF().textures
        }

        function lF(FF) {
          return `texture-${FF.slice(zF.length)}`
        }
        const OF = /^(?:fn|struct|const)\s+([A-Za-z_]\w*)/;

        function jF(FF) {
          return /^fn\b/.test(FF) ? "er" : /^struct\b/.test(FF) ? "struct" : "const"
        }
        const YF = /^fn (bloxd\w+)\(/;

        function xF(FF) {
          return FF.replace(/^\/\/ ?/, "")
        }

        function TF(FF) {
          const LF = FF.replace(/\r\n/g, "\n").split("\n"),
            yF = {
              intro: [],
              declarations: [],
              endNotes: []
            };
          let EF = [],
            VF = null,
            UF = null,
            ZF = -2,
            pF = 0;
          const uF = (FF, LF, pF, uF, HF) => {
            const NF = yF.declarations.at(-1);
            var rF;
            "er" !== FF || null !== VF || 0 !== EF.length || "er" !== (null === NF || void 0 === NF ? void 0 : NF.kind) || !NF.names.includes(LF) && ZF !== uF - 1 || NF.condition !== UF ? (yF.declarations.push({
              kind: FF,
              names: [LF],
              doc: null !== (rF = VF) && void 0 !== rF ? rF : [],
              notes: EF,
              code: pF,
              condition: UF
            }), EF = []) : (NF.code.push(...ZF === uF - 1 ? [] : [""], ...pF), NF.names.includes(LF) || NF.names.push(LF));
            VF = null, ZF = HF
          };
          for (; pF < LF.length;) {
            const FF = LF[pF];
            if (FF.startsWith("//")) {
              var HF;
              const FF = pF,
                UF = [];
              for (; pF < LF.length && LF[pF].startsWith("//");) UF.push(xF(LF[pF])), pF++;
              if (UF.every((FF => YF.test(FF)))) {
                UF.forEach(((LF, yF) => {
                  uF("hook", YF.exec(LF)[1], [LF], FF + yF, FF + yF)
                }));
                continue
              }
              const ZF = null !== (HF = LF[pF]) && void 0 !== HF ? HF : "";
              "" === ZF.trim() || ZF.startsWith("#") ? 0 === yF.declarations.length && 0 === EF.length && "" === ZF.trim() ? yF.intro.push(UF) : EF.push(UF) : VF = UF;
              continue
            }
            if ("" === FF.trim()) {
              pF++;
              continue
            }
            if (/^#(ifdef|ifndef)\b/.test(FF)) {
              UF = FF.trim(), pF++;
              continue
            }
            if ("#endif" === FF.trim()) {
              UF = null, pF++;
              continue
            }
            const ZF = /^#define\s+(\w+)\s*(?:\/\/\s*(.*))?$/.exec(FF);
            if (ZF) {
              var NF;
              VF = ZF[2] ? [ZF[2]] : null !== (NF = VF) && void 0 !== NF ? NF : [], uF("define", ZF[1], [`#define ${ZF[1]}`], pF, pF), pF++;
              continue
            }
            const rF = OF.exec(FF);
            if (!rF) throw new Error(`Unexpected line ${pF+1} of a kit .wgsl file: ${FF}`);
            const AF = pF,
              CF = [FF],
              JF = !FF.endsWith("{");
            if (!JF)
              do {
                if (pF++, pF >= LF.length) throw new Error(`${rF[1]}, from line ${AF+1}, never closes`);
                CF.push(LF[pF])
              } while ("}" !== LF[pF]);
            const GF = JF ? [FF.replace(/\s*\{ \.\.\. \}$/, "")] : CF;
            uF(jF(FF), rF[1], GF, AF, pF), pF++
          }
          return yF.endNotes = EF, yF
        }

        function iF(FF) {
          const LF = [...arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? FF.doc.map((FF => `// ${FF}`)) : [], ...FF.code];
          return (FF.condition ? [FF.condition, ...LF, "#endif"] : LF).join("\n")
        }

        function dF(FF) {
          var LF, yF, EF;
          const [VF, ...UF] = FF.split(/^(?=## )/m);
          return {
            title: null !== (LF = null === (yF = /^# (.+)$/m.exec(VF)) || void 0 === yF || null === (EF = yF[1]) || void 0 === EF ? void 0 : EF.trim()) && void 0 !== LF ? LF : "",
            intro: VF.replace(/^# .+\n/m, "").trim(),
            groups: UF.map((FF => {
              var LF;
              const yF = FF.indexOf("\n"),
                EF = FF.slice(3, -1 === yF ? void 0 : yF).trim();
              let VF = -1 === yF ? "" : FF.slice(yF + 1);
              const UF = /^\s*<!-- (?:from (\S+)|(end)) -->\n?/.exec(VF);
              return UF && (VF = VF.slice(UF[0].length)), {
                heading: EF,
                from: UF ? null !== (LF = UF[1]) && void 0 !== LF ? LF : "end" : null,
                prose: VF.trim()
              }
            }))
          }
        }

        function FL(FF) {
          var LF;
          const {
            guide: yF,
            declarations: EF,
            functionNames: VF
          } = FF, UF = FF => FF.map((FF => fF(FF, VF))), ZF = new Map;
          let pF = -1;
          for (const AF of yF.groups) {
            if (null === AF.from || "end" === AF.from) continue;
            const FF = EF.findIndex((FF => FF.names.includes(AF.from)));
            if (-1 === FF) throw new Error(`"${yF.title}" starts its group "${AF.heading}" at ${AF.from}, which it doesn't show`);
            if (FF <= pF) throw new Error(`"${yF.title}"'s group "${AF.heading}" starts before the group above it`);
            ZF.set(AF.heading, FF), pF = FF
          }
          if (EF.length > 0 && (0 === ZF.size || 0 !== Math.min(...ZF.values()))) throw new Error(`"${yF.title}" has no group for ${EF[0].names[0]}`);
          const uF = [...ZF.values()].sort(((FF, LF) => FF - LF)),
            HF = [];
          for (const AF of yF.groups) {
            const LF = [`## ${AF.heading}`];
            var NF;
            if ("end" === AF.from) LF.push(...UF(null !== (NF = FF.endNotes) && void 0 !== NF ? NF : []));
            const yF = ZF.get(AF.heading),
              VF = [];
            if (void 0 !== yF) {
              const ZF = uF.find((FF => FF > yF));
              EF.slice(yF, ZF).forEach(((yF, EF) => {
                var ZF, pF;
                0 === EF && LF.push(...UF(yF.notes), ...UF(null !== (ZF = null === (pF = FF.groupNotes) || void 0 === pF ? void 0 : pF.call(FF, yF)) && void 0 !== ZF ? ZF : []));
                VF.push(LL(yF, 0 === EF ? [] : yF.notes, FF))
              }))
            }
            LF.push(AF.prose, ...VF), HF.push(LF.filter(Boolean).join("\n\n"))
          }
          const rF = [yF.intro, ...UF(null !== (LF = FF.intro) && void 0 !== LF ? LF : [])];
          return [`# ${yF.title}`, rF.filter(Boolean).join("\n\n"), ...HF].join("\n\n") + "\n"
        }

        function LL(FF, LF, yF) {
          var EF, VF;
          const UF = null !== (EF = null === (VF = yF.source) || void 0 === VF ? void 0 : VF.call(yF, FF)) && void 0 !== EF ? EF : iF(FF),
            ZF = [FF.doc, ...LF].filter((FF => FF.length > 0)).map((FF => fF(FF, yF.functionNames)));
          return [`### ${FF.names.join(", ")}`, `\`\`\`wgsl\n${UF}\n\`\`\``, ...ZF].join("\n\n")
        }
        const yL = new WeakMap;

        function EL(FF) {
          let LF = yL.get(FF);
          if (!LF) {
            LF = {
              intro: [],
              cards: []
            };
            for (const yF of FF.blocks) "heading" === yF.kind && 3 === yF.level ? LF.cards.push({
              heading: yF,
              blocks: []
            }) : LF.cards.length > 0 ? LF.cards[LF.cards.length - 1].blocks.push(yF) : LF.intro.push(yF);
            yL.set(FF, LF)
          }
          return LF
        }

        function VL(FF, LF, yF) {
          return FF.toLowerCase().includes(yF) || LF.some((FF => (0, nF.h)(FF).toLowerCase().includes(yF)))
        }

        function UL(FF, LF) {
          const {
            cards: yF
          } = EL(FF);
          return !LF || FF.heading.text.toLowerCase().includes(LF) ? yF : yF.filter((FF => VL(FF.heading.text, FF.blocks, LF)))
        }
        const ZL = "shaders",
          pL = "shaders";
        let uL = null;

        function HL() {
          return uL ??= {
            api: TF(KF),
            wgsl: TF(cF),
            defaultPack: TF(mF)
          }, uL
        }

        function NL() {
          const {
            api: FF,
            wgsl: LF
          } = HL();
          return new Set([...FF.declarations, ...LF.declarations].filter((FF => "er" === FF.kind || "hook" === FF.kind)).flatMap((FF => FF.names)))
        }
        const rL = {
            define: 0,
            const: 1,
            struct: 2
          },
          AL = [{
            id: ZL,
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
            build: FF => {
              const {
                api: LF,
                defaultPack: yF
              } = HL(), [EF, ...VF] = LF.declarations.filter((FF => "hook" === FF.kind)), UF = new Map(yF.declarations.map((FF => [FF.names[0], FF])));
              return FL({
                guide: dF(FF),
                intro: EF.notes,
                declarations: [{
                  ...EF,
                  notes: []
                }, ...VF],
                functionNames: NL(),
                source: FF => {
                  const LF = UF.get(FF.names[0]);
                  return LF ? iF(LF, !0) : iF(FF)
                },
                groupNotes: FF => {
                  const LF = UF.get(FF.names[0]);
                  return LF && LF.notes.length > 0 ? [LF.notes[LF.notes.length - 1]] : []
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
            build: FF => {
              const {
                api: LF
              } = HL();
              return FL({
                guide: dF(FF),
                declarations: LF.declarations.filter((FF => "er" === FF.kind)),
                intro: LF.intro,
                functionNames: NL()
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
            build: FF => {
              const {
                api: LF
              } = HL(), yF = LF.declarations.filter((FF => void 0 !== rL[FF.kind])).sort(((FF, LF) => rL[FF.kind] - rL[LF.kind]));
              return FL({
                guide: dF(FF),
                declarations: yF,
                functionNames: NL()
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
            build: FF => {
              const {
                wgsl: LF
              } = HL();
              return FL({
                guide: dF(FF),
                declarations: LF.declarations,
                intro: LF.intro,
                endNotes: LF.endNotes,
                functionNames: NL()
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
                title: FF,
                intro: LF,
                textures: yF
              } = sF(), EF = new Map;
              for (const UF of yF) {
                var VF;
                const FF = UF.name.charAt(zF.length).toUpperCase();
                EF.set(FF, [...null !== (VF = EF.get(FF)) && void 0 !== VF ? VF : [], UF])
              }
              return [`# ${FF}`, LF, ...[...EF].map((FF => {
                let [LF, yF] = FF;
                return [`## ${LF}`, "| Name | File | Blocks |\n|---|---|---|\n" + yF.map((FF => {
                  const LF = FF.frames ? ` (${FF.frames})` : "";
                  return `| \`${FF.name}\` | \`${FF.file}\`${LF} | ${FF.blocks} |`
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
          CL = Object.fromEntries(AL.flatMap((FF => FF.file ? [
            [FF.file, FF.id]
          ] : []))),
          JL = {
            "bloxd-api.wgsl": "shaderApi",
            "wgsl-api.wgsl": "shaderWgsl"
          };

        function GL(FF) {
          return "methods" === FF || "callbacks" === FF || "settings" === FF
        }
        const eL = {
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
              setterSnippet: (FF, LF) => `api.setClientOption(playerId, "${FF}", ${LF})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (FF, LF) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${FF}", ${LF})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (FF, LF) => `api.setMobSetting(mobId, "${FF}", ${LF})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (FF, LF) => `api.setVehicleSetting(vehicleId, "${FF}", ${LF})`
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
          bL = {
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

        function vL(FF) {
          return FF.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function QL(FF) {
          let LF = !1;
          return FF.split("\n").map((FF => (FF.startsWith("```") && (LF = !LF), !LF && /^#{3,} /.test(FF) ? FF.slice(1) : FF))).join("\n")
        }

        function ML(FF, LF, yF) {
          const EF = yF.trimStart(),
            VF = EF.search(/\n\s*\n/);
          if (-1 === VF) throw new Error(`The "${FF}" How-To has a ${LF} badge, so it opens with a paragraph saying what that means`);
          return [{
            label: LF,
            note: EF.slice(0, VF).replace(/\s*\n\s*/g, " ")
          }, EF.slice(VF).trimStart()]
        }

        function wL(FF) {
          return "readme" === FF ? "getting-started" : vL(FF)
        }
        const aL = "## Glossary of Referenced Types";
        const RL = [{
            id: "welcome",
            slug: "",
            section: "codeApi",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...IF.d.flatMap((FF => {
            const LF = {
              id: FF.id,
              slug: wL(FF.id),
              section: "codeApi",
              title: FF.title,
              markdown: FF.content,
              ...eL[FF.id]
            };
            if ("readme" === FF.id) return function(FF) {
              const LF = FF.markdown.indexOf(aL),
                yF = FF.markdown.indexOf("\n```", LF),
                EF = FF.markdown.indexOf("\n```", yF + 1);
              if (-1 === LF || -1 === yF || -1 === EF) throw new Error(`Getting started has no "${aL}" section with a code block`);
              const VF = FF.markdown.slice(LF + 31, yF).trim(),
                UF = [...WF(FF.markdown.slice(FF.markdown.indexOf("\n", yF + 1) + 1, EF))].map((FF => {
                  let [LF, yF] = FF;
                  return `## ${LF}\n\n\`\`\`ts\n${yF}\n\`\`\`\n`
                })),
                ZF = FF.markdown.slice(FF.markdown.indexOf("\n", EF + 1) + 1);
              return [{
                ...FF,
                markdown: `${FF.markdown.slice(0,LF)}${ZF}`
              }, {
                id: "types",
                slug: "types",
                section: "codeApi",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${VF}\n\n${UF.join("\n")}`
              }]
            }(LF);
            if ("howTo" === FF.id) {
              const {
                parent: FF,
                guides: yF
              } = function(FF) {
                const [LF, ...yF] = FF.markdown.split(/^(?=## )/m), EF = [LF], VF = [];
                for (const ZF of yF) {
                  var UF;
                  const LF = ZF.indexOf("\n"),
                    yF = ZF.slice(3, LF).trim(),
                    pF = ZF.slice(LF + 1);
                  if (!pF.includes("```")) {
                    EF.push(ZF);
                    continue
                  }
                  const {
                    badge: uF,
                    ...HF
                  } = null !== (UF = bL[yF]) && void 0 !== UF ? UF : {
                    icon: "lightbulb",
                    summary: `How to use ${yF.toLowerCase()} in World Code.`
                  }, [NF, rF] = uF ? ML(yF, uF, pF) : [void 0, pF];
                  VF.push({
                    section: FF.section,
                    id: `${FF.id}${yF.split(/[^A-Za-z0-9]+/).map((FF=>FF.charAt(0).toUpperCase()+FF.slice(1))).join("")}`,
                    slug: `${FF.slug}-${vL(yF)}`,
                    title: yF,
                    layout: "article",
                    sourceAnchor: (0, nF.p)(yF),
                    markdown: `# ${yF}\n\n${QL(rF)}`,
                    badge: NF,
                    ...HF
                  })
                }
                return {
                  parent: {
                    ...FF,
                    markdown: EF.join(""),
                    childPageIds: VF.map((FF => FF.id))
                  },
                  guides: VF
                }
              }(LF);
              return [FF, ...yF]
            }
            return [LF]
          })), ... function() {
            const FF = AL.map((FF => {
              var LF, yF;
              let {
                id: EF,
                file: VF,
                path: UF,
                source: ZF,
                build: pF,
                ...uF
              } = FF;
              const HF = function(FF) {
                  return FF.replace(/\r\n/g, "\n").replace(/\]\(([A-Z_]+\.md|[\w/-]+\.wgsl)(?:#([^)]+))?\)/g, ((FF, LF, yF) => {
                    var EF;
                    const VF = null !== (EF = CL[LF]) && void 0 !== EF ? EF : JL[LF];
                    if (!VF) throw new Error(`A link to ${LF}, which isn't a docs page`);
                    return `](#${VF}${yF?`-${yF}`:""})`
                  }))
                }(null !== ZF && void 0 !== ZF ? ZF : ""),
                NF = function(FF) {
                  return FF.replace(/`BLOCK_TEXTURES\.md`/g, `[BLOCK_TEXTURES.md](#${CL["BLOCK_TEXTURES.md"]})`)
                }(pF ? pF(HF) : HF),
                rF = null === (LF = /^# (.+)$/m.exec(NF)) || void 0 === LF || null === (yF = LF[1]) || void 0 === yF ? void 0 : yF.trim();
              if (!rF) throw new Error(`The shader docs page ${EF} has no # title`);
              return {
                id: EF,
                slug: UF ? `${pL}/${UF}` : pL,
                title: rF,
                markdown: NF,
                section: "shaders",
                ...uF
              }
            }));
            return FF[0].cardPageIds = FF.slice(1).map((FF => FF.id)), FF
          }()],
          qL = [{
            title: "Get started",
            section: "codeApi",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            section: "codeApi",
            pageIds: ["howTo", ...RL.filter((FF => void 0 !== FF.sourceAnchor)).map((FF => FF.id))]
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
            pageIds: RL.filter((FF => "shaders" === FF.section)).map((FF => FF.id))
          }];

        function gL(FF) {
          return RL.find((LF => LF.id === FF))
        }
        const fL = new Map;

        function tL(FF) {
          let LF = fL.get(FF.id);
          return LF || (LF = (0, nF.u)(FF.markdown, "changelog" === FF.layout ? 3 : 2), fL.set(FF.id, LF)), LF
        }

        function XL(FF, LF) {
          return tL(FF).sections.some((FF => FF.heading.anchor === LF || FF.blocks.some((FF => "heading" === FF.kind && FF.anchor === LF))))
        }

        function kL(FF) {
          const [LF, ...yF] = FF.replace(/^#/, "").split("-"), EF = RL.find((FF => FF.id === LF));
          if (!EF) return null;
          const VF = yF.length > 0 ? (0, nF.p)(yF.join("-")) : "";
          for (const ZF of null !== (UF = EF.childPageIds) && void 0 !== UF ? UF : []) {
            var UF;
            const FF = gL(ZF);
            if (FF.sourceAnchor === VF) return {
              page: FF,
              anchor: ""
            };
            if (XL(FF, VF)) return {
              page: FF,
              anchor: VF
            }
          }
          return {
            page: EF,
            anchor: VF
          }
        }
        const PL = {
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

        function nL(FF, LF) {
          let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const EF = LF.slug ? `${FF}/${LF.slug}` : FF;
          return yF ? `${EF}#${yF}` : EF
        }
        var IL = yF(7722);
        const DL = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          WL = new Set(["GameApi", "Console", "_TypeOf"]),
          KL = 4;

        function cL(FF) {
          let LF = FF.length;
          for (; LF > 0 && "" === FF[LF - 1].trim();) LF--;
          return FF.slice(0, LF)
        }

        function mL(FF) {
          var LF;
          const yF = cL(FF);
          if (null === (LF = yF.at(-1)) || void 0 === LF || !LF.trimEnd().endsWith("*/")) return {
            lines: yF,
            doc: ""
          };
          const EF = yF.findLastIndex((FF => FF.startsWith("/**")));
          return -1 === EF ? {
            lines: yF,
            doc: ""
          } : {
            lines: cL(yF.slice(0, EF)),
            doc: yF.slice(EF).join("\n")
          }
        }

        function hL(FF) {
          var LF;
          const yF = FF.split("\n"),
            EF = yF.flatMap(((FF, LF) => DL.test(FF) ? [LF] : []));
          let VF = mL(yF.slice(0, null !== (LF = EF[0]) && void 0 !== LF ? LF : yF.length)).doc;
          return EF.map(((FF, LF) => {
            var UF;
            const ZF = mL(yF.slice(FF, null !== (UF = EF[LF + 1]) && void 0 !== UF ? UF : yF.length)),
              pF = {
                name: yF[FF].match(DL)[1],
                doc: VF,
                lines: ZF.lines
              };
            return VF = ZF.doc, pF
          }))
        }

        function zL(FF) {
          var LF;
          const yF = FF.match(/^readonly \[([\s\S]*)\]$/);
          return yF ? null !== (LF = yF[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== LF ? LF : [] : null
        }

        function BL(FF) {
          if (!FF.startsWith("{") || !FF.endsWith("}")) return null;
          const LF = {
              keys: [],
              values: []
            },
            yF = FF => {
              const yF = FF.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              yF && (LF.keys.push(yF[1].startsWith('"') ? yF[1] : `"${yF[1]}"`), LF.values.push(yF[2].trim()))
            };
          let EF = 0,
            VF = "";
          for (const UF of FF.slice(1, -1)) "{[(".includes(UF) ? EF++ : "}])".includes(UF) && EF--, ";" === UF && 0 === EF ? (yF(VF), VF = "") : VF += UF;
          return yF(VF), LF
        }

        function oL(FF) {
          return FF.length > KL ? `\n\t| ${FF.join("\n\t| ")}` : FF.join(" | ")
        }

        function sL(FF, LF) {
          const yF = function(FF, LF) {
            return FF.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((FF, yF) => {
              var EF;
              const VF = null === (EF = LF.get(yF)) || void 0 === EF ? void 0 : EF.object;
              return VF ? oL(VF.values) : FF
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((FF, yF) => {
              var EF, VF;
              const UF = null === (EF = LF.get(yF)) || void 0 === EF || null === (VF = EF.object) || void 0 === VF ? void 0 : VF.values.map(zL);
              return null !== UF && void 0 !== UF && UF.every((FF => null !== FF)) ? oL([...new Set(UF.flat())]) : FF
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((FF, yF) => {
              var EF;
              const VF = null === (EF = LF.get(yF)) || void 0 === EF ? void 0 : EF.members;
              return VF ? oL(VF) : FF
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((FF, yF) => {
              var EF;
              const VF = null === (EF = LF.get(yF)) || void 0 === EF ? void 0 : EF.object;
              return VF ? oL(VF.keys) : FF
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((FF, yF) => {
              var EF, VF;
              return null !== (EF = null === (VF = LF.get(yF)) || void 0 === VF ? void 0 : VF.text) && void 0 !== EF ? EF : FF
            }))
          }(FF.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), LF);
          return [FF.doc, yF].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function SL(FF) {
          const LF = hL(FF),
            yF = function(FF) {
              const LF = new Map,
                yF = FF.find((FF => "_TypeOf" === FF.name));
              let EF = null;
              const VF = () => {
                if (EF) {
                  const FF = EF.lines.join("\n");
                  LF.set(EF.name, {
                    text: FF,
                    members: zL(FF),
                    object: BL(FF)
                  })
                }
              };
              for (const UF of yF.lines.slice(1, -1)) {
                const FF = UF.match(/^\t([\w$]+): (.+)$/);
                FF ? (VF(), EF = {
                  name: FF[1],
                  lines: [FF[2]]
                }) : EF && EF.lines.push(UF.replace(/^\t/, ""))
              }
              return VF(), LF
            }(LF),
            EF = new Map;
          for (const VF of LF) WL.has(VF.name) || EF.has(VF.name) || EF.set(VF.name, sL(VF, yF));
          return EF
        }
        let lL, OL, jL;

        function YL() {
          return OL ??= function(FF) {
            const LF = hL(FF).find((FF => "GameApi" === FF.name)),
              yF = new Map,
              EF = LF.lines;
            for (let UF = 0; UF < EF.length; UF++) {
              var VF;
              if (!EF[UF].trimStart().startsWith("/**")) continue;
              const FF = UF;
              for (; UF < EF.length && !EF[UF].includes("*/");) UF++;
              const LF = null === (VF = EF[UF + 1]) || void 0 === VF ? void 0 : VF.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!LF) continue;
              let ZF = null;
              const pF = [];
              let uF = "description",
                HF = !1;
              for (const yF of EF.slice(FF, UF + 1).join("\n").split("\n").map((FF => FF.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const FF = yF.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                FF ? (ZF = FF[1].trim(), uF = "deprecation") : yF.startsWith("@") ? (uF = "otherTag", HF = !0) : "" === yF.trim() ? HF || (uF = "description", pF.push(yF)) : "deprecation" !== uF || /^[A-Z]/.test(yF.trim()) ? "otherTag" !== uF && (uF = "description", pF.push(yF)) : ZF = `${ZF} ${yF.trim()}`.trim()
              }
              yF.set(LF[1], {
                deprecation: ZF,
                description: pF.join("\n").trim()
              })
            }
            return yF
          }(IL.default), OL
        }

        function xL() {
          if (!jL) {
            jL = new Map;
            for (const FF of RL) {
              const LF = (0, nF.t)(tL(FF)).flatMap((FF => FF.blocks));
              for (const FF of (0, nF.i)(LF))
                if ("ts" === FF.lang || "typescript" === FF.lang)
                  for (const [LF, yF] of WF(FF.code)) jL.set(LF, yF)
            }
            for (const [FF, LF] of(lL ??= SL(IL.default), lL)) jL.has(FF) || jL.set(FF, LF)
          }
          return jL
        }
        const TL = {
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
          iL = new Map;

        function dL() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "codeApi",
            LF = iL.get(FF);
          if (!LF) {
            LF = new Map;
            const yF = (FF, yF) => {
              LF.has(FF) || LF.set(FF, yF)
            };
            for (const LF of RL)
              if (LF.section === FF)
                for (const FF of tL(LF).sections)
                  if (GL(LF.layout)) yF(FF.heading.text, {
                    pageId: LF.id,
                    anchor: FF.heading.anchor
                  });
                  else if ("wgsl" === LF.layout)
              for (const EF of EL(FF).cards)
                for (const FF of EF.heading.text.split(", ")) yF(FF, {
                  pageId: LF.id,
                  anchor: EF.heading.anchor
                });
            iL.set(FF, LF)
          }
          return LF
        }

        function Fy(FF) {
          let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "codeApi";
          const yF = "shaders" === LF ? /^!?([A-Za-z_]\w*)(?:<[^>]*>)?(?:\(.*\))?(?:\.\w+)*$/ : /^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/,
            EF = FF.trim().match(yF);
          return EF ? dL(LF).get(EF[1]) : void 0
        }
        var Ly = yF(1576);
        const yy = (0, EF.createContext)("/docs"),
          Ey = (0, EF.createContext)("codeApi"),
          Vy = (0, EF.createContext)(null),
          Uy = (0, EF.createContext)(!1),
          Zy = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function py(FF) {
          const LF = FF.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return LF ? LF[1] : null
        }

        function uy(FF) {
          let {
            colour: LF
          } = FF;
          return (0, JF.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: LF
            },
            "aria-hidden": "true"
          })
        }

        function Hy(FF) {
          const LF = [];
          let yF = 0;
          for (const EF of FF.matchAll(Zy)) LF.push(FF.slice(yF, EF.index), (0, JF.jsx)(uy, {
            colour: EF[0]
          }), EF[0]), yF = EF.index + EF[0].length;
          return LF.push(FF.slice(yF)), LF
        }

        function Ny(FF) {
          let {
            href: LF,
            children: yF
          } = FF;
          const VF = (0, EF.useContext)(yy);
          if (LF.startsWith("#")) {
            const FF = kL(LF);
            if (FF) return (0, JF.jsx)(ZF.d, {
              to: nL(VF, FF.page, FF.anchor),
              children: (0, JF.jsx)(Uy.Provider, {
                value: !0,
                children: yF
              })
            })
          }
          return (0, JF.jsx)("a", {
            href: LF,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, JF.jsx)(Uy.Provider, {
              value: !0,
              children: yF
            })
          })
        }

        function ry(FF) {
          let {
            code: LF
          } = FF;
          const yF = (0, EF.useContext)(yy),
            VF = (0, EF.useContext)(Ey);
          if ((0, EF.useContext)(Uy)) return (0, JF.jsx)("code", {
            className: "DocsInlineCode",
            children: LF
          });
          if ("codeApi" === VF && xL().has(LF)) return (0, JF.jsx)(Gy, {
            type: LF
          });
          const UF = Fy(LF, VF);
          if (UF) return (0, JF.jsx)(ZF.d, {
            className: "DocsInlineCode DocsSymbolLink",
            to: nL(yF, gL(UF.pageId), UF.anchor),
            children: LF
          });
          const pF = py(LF);
          return (0, JF.jsxs)("code", {
            className: "DocsInlineCode",
            children: [pF && (0, JF.jsx)(uy, {
              colour: pF
            }), LF]
          })
        }

        function Ay(FF) {
          let {
            text: LF
          } = FF;
          const yF = [];
          let VF = 0;
          for (const EF of LF.matchAll(nF.d)) {
            EF.index > VF && yF.push(...Hy(LF.slice(VF, EF.index)));
            const [, FF, UF, ZF, pF, uF] = EF;
            FF ? yF.push((0, JF.jsx)(ry, {
              code: (0, nF.m)(FF, UF)
            })) : ZF ? yF.push((0, JF.jsx)("strong", {
              children: (0, JF.jsx)(Ay, {
                text: ZF
              })
            })) : yF.push((0, JF.jsx)(Ny, {
              href: uF,
              children: (0, JF.jsx)(Ay, {
                text: pF
              })
            })), VF = EF.index + EF[0].length
          }
          return VF < LF.length && yF.push(...Hy(LF.slice(VF))), (0, JF.jsx)(JF.Fragment, {
            children: yF.map(((FF, LF) => (0, JF.jsx)(EF.Fragment, {
              children: FF
            }, LF)))
          })
        }
        const Cy = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          Jy = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function Gy(FF) {
          let {
            type: LF
          } = FF;
          const yF = xL(),
            VF = [];
          for (const EF of LF.trim().matchAll(Cy)) {
            const [FF, LF, UF, ZF, pF] = EF;
            LF ? VF.push((0, JF.jsx)("span", {
              className: "DocsTypeString",
              children: FF
            })) : UF && yF.has(UF) ? VF.push((0, JF.jsx)(Qy, {
              name: UF,
              definition: yF.get(UF)
            })) : UF ? VF.push((0, JF.jsx)("span", {
              className: Jy.has(UF) ? "DocsTypeKeyword" : "DocsTypeName",
              children: FF
            })) : ZF ? VF.push((0, JF.jsx)("span", {
              className: "DocsTypeNumber",
              children: FF
            })) : pF ? VF.push(" ") : VF.push((0, JF.jsx)("span", {
              className: "DocsTypePunctuation",
              children: FF
            }))
          }
          return (0, JF.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: VF.map(((FF, LF) => (0, JF.jsx)(EF.Fragment, {
              children: FF
            }, LF)))
          })
        }
        const ey = 480,
          by = 6;
        let vy = 0;

        function Qy(FF) {
          let {
            name: LF,
            definition: yF
          } = FF;
          const VF = (0, EF.useContext)(yy),
            UF = TL[LF],
            pF = (0, EF.useRef)(null),
            uF = (0, EF.useRef)(null),
            NF = (0, EF.useRef)(null),
            [rF, AF] = (0, EF.useState)(!1),
            [CF, GF] = (0, EF.useState)(null),
            bF = (0, EF.useRef)(),
            vF = (0, EF.useContext)(Vy),
            [QF] = (0, EF.useState)((() => "DocsTypePopover-" + vy++)),
            MF = () => {
              clearTimeout(bF.current), AF(!0)
            },
            wF = () => {
              clearTimeout(bF.current), bF.current = setTimeout((() => {
                AF(!1)
              }), 120)
            };
          return (0, EF.useEffect)((() => {
            if (!rF) return;
            const FF = FF => {
              if ("Escape" === FF.key) {
                var LF, yF;
                if (null !== (LF = uF.current) && void 0 !== LF && LF.contains(document.activeElement)) null === (yF = pF.current) || void 0 === yF || yF.focus();
                AF(!1)
              }
            };
            return document.addEventListener("keydown", FF), () => {
              document.removeEventListener("keydown", FF)
            }
          }), [rF]), (0, EF.useEffect)((() => () => {
            clearTimeout(bF.current)
          }), []), (0, EF.useLayoutEffect)((() => {
            if (!rF || !pF.current || !uF.current) return void GF(null);
            const FF = pF.current.getBoundingClientRect(),
              LF = uF.current.offsetHeight,
              yF = Math.min(ey, window.innerWidth - 32),
              EF = Math.min(Math.max(16, FF.left), window.innerWidth - yF - 16),
              VF = FF.bottom + by + LF < window.innerHeight;
            GF({
              left: EF,
              top: VF ? FF.bottom + by : Math.max(16, FF.top - by - LF)
            })
          }), [rF]), (0, JF.jsxs)(JF.Fragment, {
            children: [(0, JF.jsx)("button", {
              type: "button",
              ref: pF,
              className: "DocsTypeLink",
              "aria-expanded": rF,
              "aria-describedby": rF ? QF : void 0,
              onMouseEnter: MF,
              onMouseLeave: wF,
              onFocus: MF,
              onBlur: wF,
              onKeyDown: FF => {
                "Tab" === FF.key && !FF.shiftKey && NF.current && (FF.preventDefault(), NF.current.focus())
              },
              onClick: MF,
              children: LF
            }), rF && (0, HF.createPortal)((0, JF.jsxs)("span", {
              ref: uF,
              id: QF,
              className: "DocsTypePopover",
              role: "tooltip",
              style: CF ? {
                left: CF.left,
                top: CF.top,
                maxWidth: ey
              } : {
                visibility: "hidden"
              },
              onMouseEnter: MF,
              onMouseLeave: wF,
              onFocus: MF,
              onBlur: wF,
              children: [(0, JF.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, JF.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: LF
                }), UF && (0, JF.jsxs)(ZF.d, {
                  ref: NF,
                  className: "DocsTypePopoverLink",
                  to: nL(VF, gL(UF)),
                  onClick: () => {
                    AF(!1)
                  },
                  onKeyDown: FF => {
                    if ("Tab" === FF.key) {
                      var LF;
                      if (FF.preventDefault(), FF.shiftKey || !pF.current || ! function(FF, LF) {
                          const yF = [...document.querySelectorAll(Ly.b)],
                            EF = yF.slice(yF.indexOf(FF) + 1).find((FF => FF.getClientRects().length > 0 && !(null !== LF && void 0 !== LF && LF.contains(FF))));
                          return null === EF || void 0 === EF || EF.focus(), void 0 !== EF
                        }(pF.current, uF.current)) null === (LF = pF.current) || void 0 === LF || LF.focus();
                      FF.shiftKey || AF(!1)
                    }
                  },
                  children: [gL(UF).title, (0, JF.jsx)(eF, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, JF.jsx)(PF, {
                lang: "ts",
                code: yF,
                compact: !0
              })]
            }), null !== vF && void 0 !== vF ? vF : document.body)]
          })
        }

        function My(FF) {
          let {
            label: LF,
            isTitle: yF = !1
          } = FF;
          return (0, JF.jsx)("span", {
            className: UF()("DocsBadge", {
              Title: yF
            }),
            children: LF
          })
        }
        var wy = yF(870),
          ay = yF(7727),
          Ry = yF(7730),
          qy = yF(7734);
        const gy = {
          progressBar: {
            hV: 30,
            zV: .075,
            BV: 5,
            oV: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            sV: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            lV: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            OV: !0,
            scale: 3,
            rotation: 15,
            jV: !1
          },
          gravityBar: {
            hV: 30,
            xV: .25,
            TV: 3,
            iV: .8,
            gravity: 1,
            dV: 1.5,
            FU: 8,
            LU: 4,
            oV: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            EU: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            UU: 5,
            ZU: 1200,
            pU: .15,
            uU: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var fy = yF(430),
          ty = yF(2618);

        function Xy(FF) {
          return FF.startsWith("fa-")
        }
        const ky = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          Py = {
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

        function ny(FF) {
          return "string" === typeof FF ? "text" : "entityName" in FF || "translationKey" in FF ? "other" : (0, fy.Jb)(FF) ? "progressBar" : (0, fy.Ib)(FF) ? "keyBinding" : "icon" in FF ? "icon" : "str" in FF && "string" === typeof FF.str ? "text" : "other"
        }
        const Iy = [{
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
          Dy = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...Iy],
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
                options: ty.j
              },
              isRequired: !0
            }, ...Iy],
            other: []
          };

        function Wy(FF) {
          return "string" === typeof FF ? {
            str: FF
          } : FF
        }

        function Ky(FF, LF) {
          let yF = Wy(FF);
          for (const EF of LF) yF = yF && "object" === typeof yF ? yF[EF] : void 0;
          return yF
        }

        function cy(FF, LF, yF) {
          const EF = (FF, VF) => {
            var UF;
            const ZF = LF[VF],
              pF = {
                ...FF
              };
            if (VF === LF.length - 1) return void 0 === yF ? delete pF[ZF] : pF[ZF] = yF, pF;
            const uF = EF(null !== (UF = FF[ZF]) && void 0 !== UF ? UF : {}, VF + 1);
            return 0 === Object.keys(uF).length ? delete pF[ZF] : pF[ZF] = uF, pF
          };
          return function(FF) {
            const LF = Object.keys(FF);
            return "string" === typeof FF.str && 1 === LF.length ? FF.str : FF
          }(EF(Wy(FF), 0))
        }

        function my(FF, LF) {
          const yF = ny(FF),
            EF = Dy[yF].find((FF => FF.path.join(".") === LF.join("."))),
            VF = null !== EF && void 0 !== EF && EF.isRequired && "other" !== yF ? Ky(Py[yF], LF) : void 0;
          return cy(FF, LF, VF)
        }

        function hy(FF) {
          switch (ny(FF)) {
            case "text":
              return String(Ky(FF, ["str"]));
            case "icon":
              return String(Ky(FF, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(Ky(FF,["progress"])))}%`;
            case "keyBinding":
              return String(Ky(FF, ["action"]));
            case "other":
              return JSON.stringify(FF)
          }
        }
        const zy = /^[A-Za-z_$][\w$]*$/;

        function By(FF) {
          if (Array.isArray(FF)) return `[${FF.map(By).join(", ")}]`;
          if (FF && "object" === typeof FF) {
            const LF = Object.entries(FF).map((FF => {
              let [LF, yF] = FF;
              return `${zy.test(LF)?LF:JSON.stringify(LF)}: ${By(yF)}`
            }));
            return 0 === LF.length ? "{}" : `{ ${LF.join(", ")} }`
          }
          return JSON.stringify(FF)
        }

        function oy(FF) {
          const LF = FF.map(By),
            yF = `[${LF.join(", ")}]`;
          return yF.length <= 60 ? yF : `[\n${LF.map((FF=>`    ${FF},`)).join("\n")}\n]`
        }
        const sy = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function Sy(FF) {
          let LF = "";
          for (let VF = 0; VF < FF.length; VF++) {
            const UF = FF[VF];
            if ("\\" === UF) {
              var yF;
              const EF = null !== (yF = FF[VF + 1]) && void 0 !== yF ? yF : "";
              LF += "'" === EF ? "'" : UF + EF, VF++
            } else if ('"' === UF) LF += '\\"';
            else {
              var EF;
              LF += null !== (EF = sy[UF]) && void 0 !== EF ? EF : UF
            }
          }
          return `"${LF}"`
        }

        function ly(FF) {
          if ("string" === typeof FF) return !0;
          if (!FF || "object" !== typeof FF || Array.isArray(FF)) return !1;
          const LF = FF;
          return "ProgressBar" === LF.type ? "number" === typeof LF.progress : "StyledKeyBinding" === LF.type ? ty.j.includes(LF.action) : "string" === typeof LF.icon || "string" === typeof LF.str || "string" === typeof LF.entityName || "string" === typeof LF.translationKey
        }

        function Oy(FF) {
          let LF;
          try {
            LF = function(FF) {
              let LF = "",
                yF = "",
                EF = 0;
              const VF = () => {
                LF += yF.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), yF = ""
              };
              for (; EF < FF.length;) {
                const UF = FF.slice(EF).search(/["'`]|\/\//);
                if (-1 === UF) {
                  yF += FF.slice(EF);
                  break
                }
                yF += FF.slice(EF, EF + UF);
                const ZF = EF + UF,
                  pF = FF[ZF];
                if ("/" === pF) {
                  const LF = FF.indexOf("\n", ZF);
                  EF = -1 === LF ? FF.length : LF;
                  continue
                }
                if (VF(), "`" === pF) throw new Error("Use quotes rather than template strings.");
                let uF = ZF + 1;
                for (; uF < FF.length && FF[uF] !== pF;) uF += "\\" === FF[uF] ? 2 : 1;
                if (uF >= FF.length) throw new Error("A string is missing its closing quote.");
                const HF = FF.slice(ZF + 1, uF);
                LF += Sy(HF), EF = uF + 1
              }
              return VF(), JSON.parse(LF)
            }(FF.trim())
          } catch (EF) {
            return {
              parts: null,
              error: EF instanceof SyntaxError ? "This isn't a valid array yet." : EF.message
            }
          }
          if (!Array.isArray(LF)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const yF = LF.findIndex((FF => !ly(FF)));
          return -1 !== yF ? {
            parts: null,
            error: `Part ${yF+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: LF,
            error: null
          }
        }
        const jy = 1 / wy.g.clientTicksPerSecond,
          Yy = 700,
          xy = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          Ty = {
            progressBar: gy.progressBar.sV,
            timedClick: gy.timedClick.icon,
            gravityBar: gy.gravityBar.icon,
            precisionBar: gy.precisionBar.icon,
            rhythmClick: gy.rhythmClick.icon
          };

        function iy(FF) {
          let {
            type: LF
          } = FF;
          const [yF, VF] = (0, EF.useState)("ready"), [ZF, pF] = (0, EF.useState)(1), [uF, HF] = (0, EF.useState)(!0), NF = (0, EF.useRef)(null), rF = (0, EF.useRef)(null), AF = (0, EF.useRef)(null), CF = (0, EF.useRef)(new Set), GF = (0, EF.useRef)(!1), bF = Ty[LF], vF = (0, EF.useMemo)((() => ({
            getState: () => {
              var FF, LF;
              return null !== (FF = null === (LF = AF.current) || void 0 === LF ? void 0 : LF.getState()) && void 0 !== FF ? FF : xy
            },
            onFrame: FF => (CF.current.add(FF), () => {
              CF.current.delete(FF)
            })
          })), []);
          (0, EF.useEffect)((() => {
            const FF = NF.current,
              LF = rF.current;
            if (!FF || !LF) return;
            const yF = new ResizeObserver((() => {
              pF(FF.clientWidth / Math.max(1, LF.offsetWidth))
            }));
            return yF.observe(FF), () => {
              yF.disconnect()
            }
          }), []), (0, EF.useEffect)((() => {
            var FF;
            if ("playing" !== yF) return;
            let EF = !1;
            const UF = new qy.h[LF](gy[LF], (FF => {
              EF = !0, HF(!1), VF(FF ? "succeeded" : "failed")
            }), (() => {}));
            AF.current = UF;
            let ZF = 0,
              pF = performance.now(),
              uF = requestAnimationFrame((function FF(LF) {
                for (ZF += Math.min(.25, (LF - pF) / 1e3), pF = LF; ZF >= jy && !EF;) ZF -= jy, UF.handleTick(jy);
                for (const yF of CF.current) yF();
                EF || (uF = requestAnimationFrame(FF))
              }));
            return null === (FF = NF.current) || void 0 === FF || FF.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(uF), UF.tearDown(), AF.current = null, GF.current = !1
            }
          }), [yF, LF]), (0, EF.useEffect)((() => {
            if (uF) return;
            const FF = setTimeout((() => {
              HF(!0)
            }), Yy);
            return () => {
              clearTimeout(FF)
            }
          }), [uF]);
          const QF = FF => {
            var LF;
            "playing" === yF && GF.current !== FF && (GF.current = FF, null === (LF = AF.current) || void 0 === LF || LF.handleMouseInput(FF))
          };
          return (0, JF.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, JF.jsxs)("div", {
              ref: NF,
              className: UF()("DocsQteStage", {
                Playing: "playing" === yF
              }),
              tabIndex: "playing" === yF ? 0 : -1,
              role: "playing" === yF ? "button" : void 0,
              "aria-label": "playing" === yF ? `${LF} quick time event: click or press Space` : void 0,
              onPointerDown: FF => {
                0 === FF.button && QF(!0)
              },
              onPointerUp: () => {
                QF(!1)
              },
              onPointerLeave: () => {
                QF(!1)
              },
              onPointerCancel: () => {
                QF(!1)
              },
              onKeyDown: FF => {
                "playing" !== yF || " " !== FF.key && "Enter" !== FF.key || (FF.preventDefault(), QF(!0))
              },
              onKeyUp: FF => {
                "playing" !== yF || " " !== FF.key && "Enter" !== FF.key || QF(!1)
              },
              children: [(0, JF.jsx)("div", {
                ref: rF,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${ZF})`
                },
                children: "playing" === yF && (0, JF.jsx)(Ry.e.Provider, {
                  value: vF,
                  children: (0, JF.jsx)(ay.d, {
                    qte: {
                      type: LF,
                      parameters: gy[LF]
                    }
                  })
                })
              }), "playing" !== yF && (0, JF.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== yF && (0, JF.jsxs)("div", {
                  className: UF()("DocsQteResult", "succeeded" === yF ? "Succeeded" : "Failed"),
                  children: [(0, JF.jsx)(eF, {
                    name: "succeeded" === yF ? "check" : "cross",
                    isTinted: !0
                  }), (0, JF.jsx)("span", {
                    children: "succeeded" === yF ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, JF.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !uF,
                  onClick: () => {
                    VF("playing")
                  },
                  children: [(0, JF.jsx)(eF, {
                    name: "ready" === yF ? "play" : "replay"
                  }), (0, JF.jsx)("span", {
                    children: "ready" === yF ? `Try ${LF}` : "Play again"
                  })]
                })]
              })]
            }), bF && !Xy(bF) && (0, JF.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, JF.jsx)("code", {
                children: bF
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function dy(FF) {
          let {
            level: LF,
            text: yF,
            anchor: EF,
            className: VF
          } = FF;
          const ZF = `h${Math.min(LF,6)}`;
          return (0, JF.jsxs)(ZF, {
                id: EF,
                className: UF()("DocsHeading", VF),
                children: [(0, JF.jsx)(Ay, {
                      text: yF
                    }), (0, JF.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${EF}`,
                        "aria-label": `Link to ${yF.replace(/`/g,"")}`,children:"#"})]})}function FE(FF){let{items:LF,ordered:yF}=FF;const EF=yF?"ol":"ul";return(0,JF.jsx)(EF,{className:"DocsList",children:LF.map(((FF,LF)=>(0,JF.jsxs)("li",{children:[(0,JF.jsx)(Ay,{text:FF.text}),FF.children.length>0&&(0,JF.jsx)(FE,{items:FF.children,ordered:yF})]},LF)))})}function LE(FF){const LF=FF[0],yF="paragraph"===(null===LF||void 0===LF?void 0:LF.kind)?LF.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(yF)?"warning":/^\*\*(tip|prefer)/.test(yF)?"tip":"note"}function yE(FF){let{block:LF}=FF;switch(LF.kind){case"heading":return(0,JF.jsx)(dy,{level:LF.level,text:LF.text,anchor:LF.anchor});case"paragraph":return(0,JF.jsx)("p",{children:(0,JF.jsx)(Ay,{text:LF.text})});case"code":{const FF="ts"===LF.lang?function(FF){const LF=FF.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return LF&&Object.hasOwn(gy,LF[1])?LF[1]:null}(LF.code):null;return(0,JF.jsxs)(JF.Fragment,{children:[(0,JF.jsx)(PF,{code:LF.code,lang:LF.lang}),FF&&(0,JF.jsx)(iy,{type:FF})]})}case"table":return(0,JF.jsx)("div",{className:"DocsTableScroll",children:(0,JF.jsxs)("table",{className:"DocsTable",children:[(0,JF.jsx)("thead",{children:(0,JF.jsx)("tr",{children:LF.header.map(((FF,LF)=>(0,JF.jsx)("th",{children:(0,JF.jsx)(Ay,{text:FF})},LF)))})}),(0,JF.jsx)("tbody",{children:LF.rows.map(((FF,LF)=>(0,JF.jsx)("tr",{children:FF.map(((FF,LF)=>(0,JF.jsx)("td",{children:(0,JF.jsx)(Ay,{text:FF})},LF)))},LF)))})]})});case"list":return(0,JF.jsx)(FE,{items:LF.items,ordered:LF.ordered});case"quote":return(0,JF.jsx)("aside",{className:UF()("DocsCallout",LE(LF.blocks)),children:(0,JF.jsx)(EE,{blocks:LF.blocks})});case"image":return(0,JF.jsx)("img",{className:"DocsImage",src:LF.src,alt:LF.alt,loading:"lazy"});case"rule":return(0,JF.jsx)("hr",{className:"DocsRule"})}}function EE(FF){let{blocks:LF}=FF;return(0,JF.jsx)(JF.Fragment,{children:LF.map(((FF,LF)=>(0,JF.jsx)(yE,{block:FF},LF)))})}var VE=yF(7696),UE=yF(7698);function ZE(FF){return"blocks"===FF||"items"===FF}const pE=new Map;function uE(FF){let LF=pE.get(FF);return LF||(LF=function(FF){const LF={entries:[],legend:[],notes:[],examples:[]};let yF=!1;for(const UF of FF.split(/\r?\n/).slice(1)){if(UF.startsWith("#")){const FF=UF.replace(/^# ?/,""),EF=FF.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);EF?LF.legend.push({code:EF[1],meaning:EF[2],usage:EF[3].trim()}):/^Examples:/.test(FF.trim())?yF=!0:yF&&FF.trim()?LF.examples.push(FF.trim()):FF.trim()&&!/^\s/.test(FF)&&LF.notes.push(FF.trim());continue}const FF=UF.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var EF,VF;FF&&LF.entries.push({name:FF[1],variants:null!==(EF=null===(VF=FF[2])||void 0===VF?void 0:VF.split(","))&&void 0!==EF?EF:[]})}return LF}("blocks"===FF?VE:UE),pE.set(FF,LF)),LF}function HE(FF){let{className:LF,value:yF,placeholder:EF,label:VF,onChange:UF,count:ZF,children:pF}=FF;return(0,JF.jsxs)("div",{className:LF,children:[(0,JF.jsx)(eF,{name:"magnifying-glass"}),(0,JF.jsx)("input",{type:"search",value:yF,placeholder:EF,"aria-label":VF,onChange:FF=>{UF(FF.target.value)}}),pF,ZF&&(0,JF.jsxs)("span",{className:"DocsFilterCount",children:[ZF.visible," of ",ZF.total]})]})}var NE=yF(1824);function rE(FF){const LF=FF.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return LF?LF[2]:null}function AE(FF){return"paragraph"===FF.kind&&""===FF.text.trim()}function CE(FF){const LF={name:FF.heading.text,description:[],params:[],returns:null};let yF="description";for(const VF of FF.blocks)if(!AE(VF))if("heading"===VF.kind&&/^Parameters:?$/.test(VF.text))yF="params";else if("heading"===VF.kind&&/^Returns:?$/.test(VF.text))yF="returns",LF.returns={type:"",description:[]};else if("params"!==yF||"table"!==VF.kind){if("returns"===yF&&"paragraph"===VF.kind&&""===LF.returns.type){const FF=rE(VF.text);if(null!==FF){LF.returns.type=FF.replaceAll("\\|","|");continue}}"returns"===yF?LF.returns.description.push(VF):LF.description.push(VF)}else for(const[FF,yF,UF]of VF.rows){var EF;LF.params.push({name:FF,type:null!==(EF=rE(yF))&&void 0!==EF?EF:yF,description:null!==UF&&void 0!==UF?UF:""})}return LF}const JE=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function GE(FF){return FF.filter((FF=>!AE(FF)))}const eE=/^[\w][\w .'&!:()-]*$/,bE=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function vE(FF){var LF;if("code"===FF.kind&&"text"===FF.lang){const LF=FF.code.split("\n").map((FF=>FF.trim())).filter(Boolean);return LF.length>0&&LF.every((FF=>eE.test(FF)))?LF.map((FF=>({name:FF}))):null}return"paragraph"===FF.kind&&bE.test(FF.text.trim())?[...FF.text.matchAll(/`([ ^ `]+)` / g)].flatMap((FF => FF[1].split(/,\s*/).map((FF => ({
                              name: FF.trim()
                            }))))): "table" === FF.kind && null !== (LF = FF.header[0]) && void 0 !== LF && LF.startsWith("Song") ? FF.rows.map((FF => {
                              let [LF, yF] = FF;
                              return {
                                name: LF.replace(/`/g, ""),
                                caption: yF
                              }
                            })) : null
                          }

                          function QE(FF) {
                            const LF = [];
                            for (const yF of FF) {
                              const FF = vE(yF),
                                EF = LF.at(-1),
                                VF = "table" === yF.kind;
                              FF ? "names" === (null === EF || void 0 === EF ? void 0 : EF.kind) && EF.isSongs === VF ? EF.names.push(...FF) : LF.push({
                                kind: "names",
                                names: FF,
                                isSongs: VF
                              }) : LF.push({
                                kind: "block",
                                block: yF
                              })
                            }
                            return LF
                          }
                          const ME = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function wE(FF, LF) {
                            return `${ME[FF]}-${(0,nF.p)(LF)}`
                          }
                          const aE = new WeakMap;

                          function RE(FF, LF, yF) {
                            let EF = aE.get(LF);
                            if (!EF) {
                              EF = new Map;
                              const yF = new Set;
                              for (const VF of (0, nF.t)(LF)) {
                                const LF = QE(GE(VF.blocks)).map((LF => {
                                  if ("block" === LF.kind) return LF;
                                  return {
                                    kind: "names",
                                    names: LF.names.map((LF => {
                                      var EF, UF;
                                      const ZF = wE(FF, LF.name);
                                      let pF = ZF;
                                      for (let FF = 2; yF.has(pF); FF++) pF = `${ZF}-${FF}`;
                                      return yF.add(pF), {
                                        ...LF,
                                        anchor: pF,
                                        heading: null !== (EF = null === (UF = VF.heading) || void 0 === UF ? void 0 : UF.text) && void 0 !== EF ? EF : ""
                                      }
                                    })),
                                    isSongs: LF.isSongs
                                  }
                                }));
                                EF.set(VF.blocks, LF)
                              }
                              aE.set(LF, EF)
                            }
                            const VF = EF.get(yF);
                            if (!VF) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return VF
                          }
                          const qE = "/textures/docs/skinPreviews",
                            gE = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var fE = yF(3872),
                            tE = yF(3889);

                          function XE(FF) {
                            return Object.hasOwn(fE.d, FF) ? fE.d[FF] : null
                          }
                          const kE = {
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
                            blendMode: tE.c.Standard
                          };

                          function PE(FF, LF, yF) {
                            return LF + (yF - LF) * FF()
                          }

                          function nE(FF, LF, yF) {
                            return FF + (LF - FF) * yF
                          }

                          function IE(FF) {
                            return FF.length > 0 && "timeFraction" in FF[0]
                          }

                          function DE(FF, LF) {
                            if (0 === FF.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!IE(FF.colorGradients)) {
                              const yF = FF.colorGradients,
                                {
                                  color: EF
                                } = yF[Math.floor(LF() * yF.length) % yF.length];
                              return [{
                                at: 0,
                                colour: [EF[0] / 255, EF[1] / 255, EF[2] / 255, 1]
                              }]
                            }
                            return [...FF.colorGradients].sort(((FF, LF) => FF.timeFraction - LF.timeFraction)).map((FF => {
                              var yF, EF, VF;
                              const UF = FF.minColor,
                                ZF = null !== (yF = FF.maxColor) && void 0 !== yF ? yF : UF,
                                pF = LF(),
                                uF = [nE(UF[0], ZF[0], pF) / 255, nE(UF[1], ZF[1], pF) / 255, nE(UF[2], ZF[2], pF) / 255, nE(null !== (EF = UF[3]) && void 0 !== EF ? EF : 1, null !== (VF = ZF[3]) && void 0 !== VF ? VF : 1, pF)];
                              return {
                                at: FF.timeFraction,
                                colour: uF
                              }
                            }))
                          }

                          function WE(FF, LF, yF, EF) {
                            const VF = PE(EF, FF.minEmitPower, FF.maxEmitPower),
                              UF = LF => PE(EF, Math.min(FF.dir1[LF], FF.dir2[LF]), Math.max(FF.dir1[LF], FF.dir2[LF])) * VF,
                              ZF = [...FF.velocityGradients].sort(((FF, LF) => FF.timeFraction - LF.timeFraction)).map((FF => ({
                                at: FF.timeFraction,
                                factor: PE(EF, FF.factor, FF.factor2)
                              })));
                            return {
                              pos: [PE(EF, LF[0], yF[0]), PE(EF, LF[1], yF[1]), PE(EF, LF[2], yF[2])],
                              dir: [UF(0), UF(1), UF(2)],
                              age: 0,
                              life: PE(EF, FF.minLifeTime, FF.maxLifeTime),
                              size: PE(EF, FF.minSize, FF.maxSize),
                              colours: DE(FF, EF),
                              velocityFactors: ZF
                            }
                          }

                          function KE(FF, LF, yF, EF) {
                            if (LF < FF[0].at) return yF(Math.min(1, FF.length - 1));
                            for (let VF = 0; VF < FF.length - 1; VF++)
                              if (LF <= FF[VF + 1].at) {
                                const UF = FF[VF + 1].at - FF[VF].at;
                                return EF(yF(VF), yF(VF + 1), UF > 0 ? (LF - FF[VF].at) / UF : 1)
                              } return yF(FF.length - 1)
                          }

                          function cE(FF) {
                            return KE(FF.colours, FF.age / FF.life, (LF => FF.colours[LF].colour), ((FF, LF, yF) => [nE(FF[0], LF[0], yF), nE(FF[1], LF[1], yF), nE(FF[2], LF[2], yF), nE(FF[3], LF[3], yF)]))
                          }

                          function mE(FF, LF, yF) {
                            if (FF.age += yF, FF.age >= FF.life) return !1;
                            const EF = function(FF) {
                              return 0 === FF.velocityFactors.length ? 1 : KE(FF.velocityFactors, FF.age / FF.life, (LF => FF.velocityFactors[LF].factor), nE)
                            }(FF) * yF;
                            for (let UF = 0; UF < 3; UF++) {
                              var VF;
                              FF.pos[UF] += FF.dir[UF] * EF, FF.dir[UF] += (null !== (VF = LF[UF]) && void 0 !== VF ? VF : 0) * yF
                            }
                            return !0
                          }

                          function hE(FF) {
                            return String(Math.round(1e6 * FF) / 1e6)
                          }

                          function zE(FF) {
                            return `[${FF.map(hE).join(", ")}]`
                          }

                          function BE(FF, LF) {
                            const yF = `${LF}    `;
                            return `[\n${(IE(FF)?FF.map((FF=>{const LF=[`${yF}    timeFraction: ${hE(FF.timeFraction)},`,`${yF}    minColor: ${zE(FF.minColor)},`];return FF.maxColor&&LF.push(`${yF}    maxColor: ${zE(FF.maxColor)},`),`${yF}{\n${LF.join("\n")}\n${yF}},`})):FF.map((FF=>`
                            $ {
                              yF
                            } {
                              color: $ {
                                zE(FF.color)
                              }
                            }, `))).join("\n")}\n${LF}]`
                          }
                          const oE = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            sE = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const SE = .6;

                          function lE(FF, LF) {
                            return `${LF?"song":"sound"}:${FF}`
                          }
                          let OE = {
                              track: null,
                              volume: SE
                            },
                            jE = null,
                            YE = 0,
                            xE = 0;
                          const TE = new Set;

                          function iE(FF) {
                            OE = {
                              ...OE,
                              ...FF
                            }, TE.forEach((FF => {
                              FF()
                            }))
                          }

                          function dE(FF) {
                            OE.track && iE({
                              track: {
                                ...OE.track,
                                ...FF
                              }
                            })
                          }

                          function FV(FF) {
                            const [LF, yF] = (0, EF.useState)((() => FF(OE))), VF = (0, EF.useRef)(FF);
                            return VF.current = FF, (0, EF.useEffect)((() => {
                              const FF = () => {
                                yF((() => VF.current(OE)))
                              };
                              return TE.add(FF), FF(), () => {
                                TE.delete(FF)
                              }
                            }), []), LF
                          }

                          function LV() {
                            YE++;
                            const FF = jE;
                            jE = null, null === FF || void 0 === FF || FF.stop()
                          }

                          function yV(FF, LF) {
                            let EF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            LV();
                            const VF = YE,
                              {
                                track: UF
                              } = OE,
                              ZF = UF && UF.name === FF && UF.isSong === LF ? UF.duration : 0;
                            xE = EF, iE({
                              track: {
                                name: FF,
                                isSong: LF,
                                status: "loading",
                                duration: ZF
                              }
                            }), Promise.all([yF.e(259), yF.e(333)]).then((() => yF(43117))).then((yF => {
                              let {
                                playDocsSound: UF
                              } = yF;
                              VF === YE && (jE = UF(FF, LF, OE.volume, EF, {
                                onPlay: FF => {
                                  VF === YE && dE({
                                    status: "playing",
                                    duration: FF
                                  })
                                },
                                onEnd: FF => {
                                  var LF, yF;
                                  VF === YE && (jE = null, FF ? iE({
                                    track: null
                                  }) : (xE = null !== (LF = null === (yF = OE.track) || void 0 === yF ? void 0 : yF.duration) && void 0 !== LF ? LF : 0, dE({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((LF => {
                              console.error(`Could not play docs sound ${FF}`, LF), VF === YE && iE({
                                track: null
                              })
                            }))
                          }

                          function EV() {
                            const {
                              track: FF
                            } = OE;
                            if (!FF) return;
                            if ("playing" === FF.status && jE) return xE = jE.YM(), jE.pause(), void dE({
                              status: "paused"
                            });
                            if ("loading" === FF.status) return LV(), void dE({
                              status: "paused"
                            });
                            if (jE) return void jE.resume();
                            const LF = FF.duration > 0 && xE >= FF.duration - .05;
                            yV(FF.name, FF.isSong, LF ? 0 : xE)
                          }

                          function VV() {
                            var FF;
                            return jE && "playing" === (null === (FF = OE.track) || void 0 === FF ? void 0 : FF.status) ? jE.YM() : xE
                          }

                          function UV(FF) {
                            var LF;
                            null === (LF = jE) || void 0 === LF || LF.setVolume(FF), iE({
                              volume: FF
                            })
                          }

                          function ZV() {
                            LV(), xE = 0, iE({
                              track: null
                            })
                          }
                          var pV = yF(7780);
                          const uV = (0, EF.createContext)(null),
                            HV = 24,
                            NV = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function rV(FF, LF) {
                            const yF = "skins" === FF ? function(FF, LF) {
                              const yF = gE.find((LF => FF.startsWith(LF.heading)));
                              return yF ? function(FF, LF) {
                                return `${FF}-${LF}`
                              }(yF.prefix, LF) : null
                            }(LF.heading, LF.name) : null;
                            return null === yF ? null : `${qE}/${yF}.webp`
                          }

                          function AV(FF) {
                            let {
                              kind: LF,
                              entry: yF,
                              assets: VF,
                              renderedUrl: ZF
                            } = FF;
                            const {
                              name: pF
                            } = yF, [uF, HF] = (0, EF.useState)(!1);
                            if ("icons" === LF && Xy(pF)) return (0, JF.jsx)(NE.b, {
                              className: "DocsTileIcon",
                              name: pF
                            });
                            let NF = null;
                            var rF;
                            if ("icons" === LF) NF = null !== (rF = null === VF || void 0 === VF ? void 0 : VF.getIngameIconUrl(pF)) && void 0 !== rF ? rF : null;
                            else if ("particles" === LF) {
                              var AF, CF, GF;
                              NF = null !== (AF = null === VF || void 0 === VF ? void 0 : VF.getParticleTextureUrl(null !== (CF = null === (GF = XE(pF)) || void 0 === GF ? void 0 : GF.texture) && void 0 !== CF ? CF : pF)) && void 0 !== AF ? AF : null
                            } else "skins" === LF && (NF = null !== ZF && void 0 !== ZF ? ZF : NV.test(pF) ? `/textures/charSkins/previews/${pF}_preview.png` : null);
                            return !NF || uF ? (0, JF.jsx)(eF, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === LF ? "person" : "image"
                            }) : (0, JF.jsx)("img", {
                              className: UF()("DocsTileImage", {
                                Pixelated: "skins" !== LF
                              }),
                              src: NF,
                              srcSet: NF === ZF ? `${NF} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${NF}`), HF(!0)
                              }
                            })
                          }

                          function CV(FF) {
                            let {
                              entry: LF,
                              isSong: yF
                            } = FF;
                            const EF = FV((FF => {
                                let {
                                  track: EF
                                } = FF;
                                return (null === EF || void 0 === EF ? void 0 : EF.name) === LF.name && EF.isSong === yF ? EF.status : null
                              })),
                              VF = null !== EF && "paused" !== EF;
                            return (0, JF.jsxs)("button", {
                              type: "button",
                              id: LF.anchor,
                              className: UF()("DocsSoundTile", {
                                Playing: VF
                              }),
                              "data-docs-track": lE(LF.name, yF),
                              "aria-label": VF ? `Pause ${LF.name}` : `Play ${LF.name}`,
                              onClick: () => {
                                null !== EF ? EV() : yV(LF.name, yF)
                              },
                              children: [(0, JF.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, JF.jsx)(eF, {
                                  name: VF ? "pause" : "play"
                                })
                              }), (0, JF.jsx)("code", {
                                className: "DocsSoundName",
                                children: LF.name
                              }), LF.caption && (0, JF.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: LF.caption
                              })]
                            })
                          }

                          function JV(FF) {
                            let {
                              kind: LF,
                              names: yF,
                              isSongs: VF
                            } = FF;
                            const ZF = (0, pV.d)(),
                              [pF, uF] = vF(),
                              HF = !1 === (null === pF || void 0 === pF ? void 0 : pF.failed) ? pF.text : null,
                              NF = (0, EF.useContext)(uV),
                              [rF, AF] = (0, EF.useState)(""),
                              CF = rF.trim().toLowerCase(),
                              GF = CF ? yF.filter((FF => FF.name.toLowerCase().includes(CF))) : yF;
                            return (0, JF.jsxs)("div", {
                              className: "DocsGallery",
                              children: [yF.length > HV && (0, JF.jsx)(HE, {
                                className: "DocsGalleryFilter",
                                value: rF,
                                placeholder: `Filter ${yF.length} names\u2026`,
                                label: "Filter names",
                                onChange: AF,
                                count: CF ? {
                                  visible: GF.length,
                                  total: yF.length
                                } : null
                              }), (0, JF.jsx)("div", {
                                className: UF()("DocsGalleryGrid", `Kind-${LF}`, {
                                  Songs: VF
                                }),
                                children: GF.map((FF => {
                                  if ("sounds" === LF) return (0, JF.jsx)(CV, {
                                    entry: FF,
                                    isSong: VF
                                  }, FF.anchor);
                                  if (NF && "particles" === LF && XE(FF.name)) return (0, JF.jsxs)("button", {
                                    type: "button",
                                    id: FF.anchor,
                                    className: UF()("DocsTile Previewable", {
                                      Copied: HF === FF.name
                                    }),
                                    title: `Play "${FF.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      NF(FF.name), uF(FF.name)
                                    },
                                    children: [(0, JF.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, JF.jsx)(AV, {
                                        kind: LF,
                                        entry: FF,
                                        assets: ZF,
                                        renderedUrl: null
                                      }), (0, JF.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, JF.jsx)(eF, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, JF.jsx)("span", {
                                      className: "DocsTileName",
                                      children: HF === FF.name ? "Copied!" : FF.name
                                    })]
                                  }, FF.anchor);
                                  const yF = rV(LF, FF);
                                  return (0, JF.jsxs)("button", {
                                    type: "button",
                                    id: FF.anchor,
                                    className: UF()("DocsTile", {
                                      Copied: HF === FF.name
                                    }),
                                    title: `Copy "${FF.name}"`,
                                    onClick: () => {
                                      uF(FF.name)
                                    },
                                    children: [(0, JF.jsx)("span", {
                                      className: UF()("DocsTilePreview", {
                                        Rendered: null !== yF
                                      }),
                                      children: (0, JF.jsx)(AV, {
                                        kind: LF,
                                        entry: FF,
                                        assets: ZF,
                                        renderedUrl: yF
                                      })
                                    }), (0, JF.jsx)("span", {
                                      className: "DocsTileName",
                                      children: HF === FF.name ? "Copied!" : FF.name
                                    })]
                                  }, FF.anchor)
                                }))
                              })]
                            })
                          }

                          function GV(FF) {
                            let {
                              kind: LF,
                              content: yF,
                              blocks: EF
                            } = FF;
                            return (0, JF.jsx)(JF.Fragment, {
                              children: RE(LF, yF, EF).map(((FF, yF) => "block" === FF.kind ? (0, JF.jsx)(yE, {
                                block: FF.block
                              }, yF) : (0, JF.jsx)(JV, {
                                kind: LF,
                                names: FF.names,
                                isSongs: FF.isSongs
                              }, yF)))
                            })
                          }
                          const eV = [{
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

                          function bV(FF) {
                            let {
                              cards: LF = eV,
                              label: yF = "Start here"
                            } = FF;
                            const VF = (0, EF.useContext)(yy);
                            return (0, JF.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": yF,
                              children: LF.map((FF => {
                                let {
                                  pageId: LF,
                                  countNoun: yF
                                } = FF;
                                const EF = gL(LF);
                                return (0, JF.jsxs)(ZF.d, {
                                  to: nL(VF, EF),
                                  className: "DocsLandingCard",
                                  children: [(0, JF.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, JF.jsx)(eF, {
                                      name: EF.icon
                                    })
                                  }), (0, JF.jsxs)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: [EF.title, EF.badge && (0, JF.jsx)(My, {
                                      label: EF.badge.label
                                    })]
                                  }), (0, JF.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: EF.summary
                                  }), yF && (0, JF.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [tL(EF).sections.length, " ", yF]
                                  })]
                                }, LF)
                              }))
                            })
                          }

                          function vV(FF, LF, yF) {
                            const VF = (0, pF.l)(),
                              [UF, ZF] = (0, EF.useState)(""),
                              [uF, HF] = (0, EF.useState)(null),
                              NF = (0, EF.useRef)(null);
                            return (0, EF.useEffect)((() => {
                              const EF = (0, nF.n)(VF.hash),
                                UF = FF.find((FF => LF(FF) === EF));
                              if (void 0 !== UF) NF.current = UF, ZF(UF), null === yF || void 0 === yF || yF(), HF(UF);
                              else if (null !== NF.current) {
                                const FF = NF.current;
                                NF.current = null, ZF((LF => LF === FF ? "" : LF)), HF(null)
                              }
                            }), [FF, LF, yF, VF.hash, VF.key]), (0, EF.useEffect)((() => {
                              var FF;
                              null !== uF && (null === (FF = document.getElementById(LF(uF))) || void 0 === FF || FF.scrollIntoView({
                                block: "center"
                              }))
                            }), [LF, uF]), {
                              filter: UF,
                              setFilter: ZF,
                              targetName: uF
                            }
                          }
                          const QV = 240;

                          function MV(FF) {
                            let {
                              faces: LF
                            } = FF;
                            return (0, JF.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, JF.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${LF.top}")`
                                }
                              }), (0, JF.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${LF.left}")`
                                }
                              }), (0, JF.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${LF.right}")`
                                }
                              })]
                            })
                          }

                          function wV(FF) {
                            let {
                              src: LF
                            } = FF;
                            const [yF, VF] = (0, EF.useState)(!1);
                            return yF ? null : (0, JF.jsx)("img", {
                              src: LF,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${LF}`), VF(!0)
                              }
                            })
                          }

                          function aV(FF) {
                            let {
                              kind: LF
                            } = FF;
                            const yF = uE(LF),
                              VF = (0, pV.d)(),
                              [ZF, pF] = (0, EF.useState)(null),
                              [uF, HF] = (0, EF.useState)(QV),
                              NF = (0, EF.useMemo)((() => yF.entries.map((FF => FF.name))), [yF]),
                              rF = (0, EF.useCallback)((FF => wE(LF, FF)), [LF]),
                              AF = (0, EF.useCallback)((() => {
                                pF(null)
                              }), []),
                              {
                                filter: CF,
                                setFilter: GF,
                                targetName: bF
                              } = vV(NF, rF, AF),
                              vF = CF.trim().toLowerCase(),
                              MF = yF.entries.filter((FF => (!vF || FF.name.toLowerCase().includes(vF)) && (!ZF || FF.variants.includes(ZF))));
                            return (0, JF.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [yF.notes.length > 0 && (0, JF.jsx)("div", {
                                className: "DocsProse",
                                children: yF.notes.map((FF => (0, JF.jsx)("p", {
                                  children: FF
                                }, FF)))
                              }), yF.legend.length > 0 && (0, JF.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, JF.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, JF.jsx)("thead", {
                                    children: (0, JF.jsxs)("tr", {
                                      children: [(0, JF.jsx)("th", {
                                        children: "Code"
                                      }), (0, JF.jsx)("th", {
                                        children: "Variant"
                                      }), (0, JF.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, JF.jsx)("tbody", {
                                    children: yF.legend.map((FF => (0, JF.jsxs)("tr", {
                                      children: [(0, JF.jsx)("td", {
                                        children: (0, JF.jsx)("button", {
                                          type: "button",
                                          className: UF()("DocsVariantChip", {
                                            Active: ZF === FF.code
                                          }),
                                          "aria-pressed": ZF === FF.code,
                                          title: `Show only ${LF} with ${FF.meaning} variants`,
                                          onClick: () => {
                                            pF(ZF === FF.code ? null : FF.code)
                                          },
                                          children: FF.code
                                        })
                                      }), (0, JF.jsx)("td", {
                                        children: FF.meaning
                                      }), (0, JF.jsx)("td", {
                                        children: (0, JF.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: FF.usage
                                        })
                                      })]
                                    }, FF.code)))
                                  })]
                                })
                              }), yF.examples.length > 0 && (0, JF.jsx)(PF, {
                                lang: "text",
                                code: yF.examples.join("\n")
                              }), (0, JF.jsx)(HE, {
                                className: "DocsFilterBar",
                                value: CF,
                                placeholder: `Search ${yF.entries.length} ${LF}\u2026`,
                                label: `Search ${LF}`,
                                onChange: FF => {
                                  GF(FF), HF(QV)
                                },
                                count: vF || ZF ? {
                                  visible: MF.length,
                                  total: yF.entries.length
                                } : null,
                                children: ZF && (0, JF.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    pF(null)
                                  },
                                  children: [ZF, " ", (0, JF.jsx)(eF, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, JF.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: MF.slice(0, uF).map((FF => {
                                  const yF = "blocks" === LF ? null === VF || void 0 === VF ? void 0 : VF.getBlockFaces(FF.name) : null,
                                    EF = VF && !yF ? VF.getItemTextureUrl(FF.name) : null;
                                  return (0, JF.jsxs)("div", {
                                    id: wE(LF, FF.name),
                                    className: UF()("DocsCatalogueTile", {
                                      Linked: FF.name === bF
                                    }),
                                    children: [(0, JF.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [yF && (0, JF.jsx)(MV, {
                                        faces: yF
                                      }), EF && (0, JF.jsx)(wV, {
                                        src: EF
                                      })]
                                    }), (0, JF.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: FF.name
                                    }), FF.variants.length > 0 && (0, JF.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: FF.variants.map((FF => (0, JF.jsx)("span", {
                                        children: FF
                                      }, FF)))
                                    }), (0, JF.jsx)(QF, {
                                      text: FF.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, FF.name)
                                }))
                              }), MF.length > uF && (0, JF.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  HF(MF.length)
                                },
                                children: ["Show all ", MF.length]
                              }), 0 === MF.length && (0, JF.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", LF, " match."]
                              })]
                            })
                          }
                          var RV = yF(2094),
                            qV = yF(731);
                          const gV = .95 * RV.b;

                          function fV(FF) {
                            return /^\s*```/.test(FF)
                          }

                          function tV(FF, LF) {
                            const yF = [
                              []
                            ];
                            let EF = !1;
                            for (const VF of FF.split("\n")) !EF && LF(VF) && yF.at(-1).length > 0 && yF.push([]), fV(VF) && (EF = !EF), yF.at(-1).push(VF);
                            return yF.map((FF => FF.join("\n").trim())).filter(Boolean)
                          }

                          function XV(FF, LF) {
                            const yF = `${"#".repeat(LF)} `,
                              EF = [];
                            let VF = !1;
                            for (const UF of FF.split("\n")) fV(UF) ? VF = !VF : !VF && UF.startsWith(yF) && EF.push(UF.slice(yF.length).trim());
                            return EF
                          }

                          function kV(FF) {
                            const LF = FF.markdown.replace(/^\s*# .*\n/, "").trim();
                            return FF.badge ? `${FF.badge.note}\n\n${LF}` : LF
                          }

                          function PV(FF) {
                            return FF.badge ? `${FF.title} (${FF.badge.label})` : FF.title
                          }
                          class nV {
                            constructor(FF, LF) {
                              this.origin = LF, this.pages = void 0, this.partPaths = new Map;
                              const yF = FF.map((FF => {
                                const LF = LF => this.resolveLinks(FF, LF).length,
                                  yF = function(FF, LF) {
                                    const yF = FF.map((FF => LF(FF.markdown) + 2)),
                                      EF = yF.reduce(((FF, LF) => FF + LF), 0),
                                      VF = EF / Math.ceil(EF / gV),
                                      UF = [];
                                    let ZF = 0;
                                    return FF.forEach(((FF, LF) => {
                                      const EF = yF[LF];
                                      (0 === UF.length || ZF + EF > gV || ZF + EF / 2 > VF) && (UF.push([]), ZF = 0), UF.at(-1).push(FF), ZF += EF
                                    })), UF
                                  }(function(FF, LF) {
                                    return tV(FF, (FF => FF.startsWith("## "))).flatMap((FF => {
                                      var yF;
                                      const EF = null !== (yF = XV(FF, 2)[0]) && void 0 !== yF ? yF : "";
                                      if (LF(FF) <= gV) return [{
                                        markdown: FF,
                                        section: EF
                                      }];
                                      let VF = !1,
                                        UF = "";
                                      return tV(FF, (FF => {
                                        const LF = VF && "" !== FF.trim();
                                        return VF = "" === FF.trim(), LF
                                      })).map((FF => {
                                        var LF;
                                        const yF = XV(FF, 3),
                                          VF = FF.startsWith("### ") ? yF[0] : UF;
                                        return UF = null !== (LF = yF.at(-1)) && void 0 !== LF ? LF : UF, {
                                          markdown: FF,
                                          section: EF || VF
                                        }
                                      }))
                                    }))
                                  }(kV(FF), LF), LF);
                                return {
                                  page: FF,
                                  groups: yF.length > 1 ? yF : []
                                }
                              }));
                              for (const {
                                  page: EF,
                                  groups: VF
                                }
                                of yF) VF.forEach(((FF, LF) => {
                                const yF = (0, RV.s)(EF.slug, LF);
                                for (const VF of FF.flatMap((FF => [...XV(FF.markdown, 2), ...XV(FF.markdown, 3)]))) {
                                  const FF = `${EF.id}#${(0,nF.p)(VF)}`;
                                  this.partPaths.has(FF) || this.partPaths.set(FF, yF)
                                }
                              }));
                              this.pages = yF.map((FF => {
                                let {
                                  page: LF,
                                  groups: yF
                                } = FF;
                                return {
                                  page: LF,
                                  path: (0, RV.q)(LF.slug),
                                  markdown: `# ${PV(LF)}\n\n${this.resolveLinks(LF,kV(LF))}\n`,
                                  parts: yF.map(((FF, EF) => this.renderPart(LF, FF, EF, yF.length)))
                                }
                              }))
                            }
                            url(FF) {
                              return `${this.origin}${FF}`
                            }
                            getPage(FF) {
                              return this.pages.find((LF => LF.page.id === FF))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((FF => (FF.parts.length > 0 ? FF.parts : [{
                                path: FF.path,
                                label: "",
                                markdown: FF.markdown
                              }]).filter((FF => FF.markdown.length > RV.b))))
                            }
                            markdownUrl(FF, LF) {
                              const yF = LF && this.partPaths.get(`${FF.id}#${LF}`) || (0, RV.q)(FF.slug);
                              return this.url(LF ? `${yF}#${LF}` : yF)
                            }
                            resolveLinks(FF, LF) {
                              return LF.replace(/\]\((#[^)]+|\/[^)\s]*)\)/g, ((LF, yF) => {
                                var EF;
                                if (yF.startsWith("/")) return `](${this.url(yF)})`;
                                const VF = null !== (EF = kL(yF)) && void 0 !== EF ? EF : this.samePageTarget(FF, yF);
                                return VF ? `](${this.markdownUrl(VF.page,VF.anchor)})` : LF
                              }))
                            }
                            samePageTarget(FF, LF) {
                              const yF = (0, nF.p)(LF.slice(1));
                              return XL(FF, yF) ? {
                                page: FF,
                                anchor: yF
                              } : null
                            }
                            renderPart(FF, LF, yF, EF) {
                              const VF = function(FF) {
                                  const LF = FF.map((FF => FF.section)).filter(Boolean);
                                  if (0 === LF.length) return "";
                                  const yF = LF[0],
                                    EF = LF.at(-1);
                                  return yF === EF ? yF : `${yF} to ${EF}`
                                }(LF),
                                UF = LF.map((FF => FF.markdown)).join("\n\n"),
                                ZF = VF ? `It covers ${VF}. ` : "",
                                pF = `Part ${yF+1} of ${EF} of [${PV(FF)}](${this.url((0,RV.q)(FF.slug))}). ${ZF}[llms.txt](${this.url(RV.e)}) lists every part.`;
                              return {
                                path: (0, RV.s)(FF.slug, yF),
                                label: VF,
                                markdown: `# ${PV(FF)}, part ${yF+1} of ${EF}\n\n${pF}\n\n${this.resolveLinks(FF,UF)}\n`
                              }
                            }
                            llmsTxt(FF) {
                              const LF = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", "The Shaders section is the other kind of code players write for Bloxd: shader packs, WGSL that recolours, relights or moves blocks, items, players and mobs, and recolours the sky.", "", `Each link is a page of the docs as Markdown. A page longer than about ${IV(RV.b)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const yF of qL) {
                                LF.push("", `## ${yF.title}`, "");
                                for (const FF of yF.pageIds) {
                                  const yF = this.getPage(FF),
                                    {
                                      page: EF,
                                      parts: VF
                                    } = yF,
                                    UF = `About ${IV(yF.markdown.length)} tokens${VF.length>0?`, in ${VF.length} parts:`:"."}`;
                                  LF.push(`- [${PV(EF)}](${this.url(yF.path)}): ${EF.summary} ${UF}`), VF.forEach(((FF, yF) => {
                                    LF.push(`  - [Part ${yF+1}${FF.label?`: ${FF.label}`:""}](${this.url(FF.path)})`)
                                  }))
                                }
                              }
                              return LF.push("", "## Optional", "", `- [Every page in one file](${this.url(RV.d)}): About ${IV(FF.length)} tokens, for a model with a large context window.`, ""), LF.join("\n")
                            }
                            llmsFullTxt() {
                              return qL.flatMap((FF => FF.pageIds.map((FF => this.getPage(FF).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const FF = this.llmsFullTxt(),
                                LF = this.llmsTxt(FF),
                                yF = new Map([
                                  [RV.k, LF],
                                  [RV.e, LF],
                                  [RV.d, FF]
                                ]);
                              for (const EF of this.pages) {
                                yF.set(EF.path, EF.markdown);
                                for (const FF of EF.parts) yF.set(FF.path, FF.markdown)
                              }
                              return yF
                            }
                          }

                          function IV(FF) {
                            return `${Math.max(1,Math.round(FF/4e3))}K`
                          }
                          let DV = null;

                          function WV() {
                            return DV ??= new nV(RL, qV.c), DV
                          }
                          var KV = yF(7783);
                          const cV = {
                            codeApi: {
                              name: "Code API",
                              searchPlaceholder: "Search methods, callbacks, settings and guides\u2026",
                              landingPageId: "welcome",
                              groupTitle: "Code API",
                              linkTitle: "Code API Docs",
                              inStudio: !0,
                              promptOwner: "the Bloxd Code API's",
                              promptIndex: KV.i
                            },
                            shaders: {
                              name: "Shader Packs",
                              searchPlaceholder: "Search hooks, functions, types, textures and guides\u2026",
                              landingPageId: ZL,
                              groupTitle: "Shaders",
                              linkTitle: "Shader Packs",
                              inStudio: !1,
                              promptOwner: "Bloxd's shader pack docs'",
                              promptIndex: `${RV.g} lists every page of Bloxd's shader pack docs, under Shaders.`
                            }
                          };

                          function mV(FF, LF) {
                            const yF = new Set;
                            return qL.flatMap((EF => {
                              if (EF.section === FF) return [{
                                key: EF.title,
                                title: EF.title,
                                links: EF.pageIds.map((FF => ({
                                  pageId: FF
                                })))
                              }];
                              const VF = cV[EF.section];
                              return yF.has(EF.section) || LF && !VF.inStudio ? [] : (yF.add(EF.section), [{
                                key: EF.section,
                                title: VF.groupTitle,
                                links: [{
                                  pageId: VF.landingPageId,
                                  label: VF.linkTitle
                                }]
                              }])
                            }))
                          }
                          const hV = [KV.e, KV.m];

                          function zV(FF) {
                            return WV().getPage(FF.id).parts.length > 0 ? `Read ${RV.g}, then the parts of ${cV[FF.section].promptOwner} ${FF.title} page it lists, so I can ask questions about it.` : `Read ${qV.c}${(0,RV.q)(FF.slug)} so I can ask questions about it. ${cV[FF.section].promptIndex}`
                          }

                          function BV(FF) {
                            let {
                              page: LF
                            } = FF;
                            const [yF, EF] = vF();
                            return (0, JF.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, JF.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  EF(WV().getPage(LF.id).markdown)
                                },
                                children: [(0, JF.jsx)(eF, {
                                  name: !1 === (null === yF || void 0 === yF ? void 0 : yF.failed) ? "check" : "copy"
                                }), (0, JF.jsx)("span", {
                                  children: yF ? yF.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), hV.map((FF => (0, JF.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, KV.c)(FF, zV(LF)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, JF.jsx)(eF, {
                                  name: "external-link"
                                }), (0, JF.jsxs)("span", {
                                  children: ["Open in ", FF.name]
                                })]
                              }, FF.name)))]
                            })
                          }
                          var oV = yF(7791);

                          function sV(FF) {
                            let {
                              label: LF,
                              min: yF,
                              max: EF,
                              step: VF,
                              low: UF,
                              high: ZF,
                              onChange: pF
                            } = FF;
                            return (0, JF.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, JF.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, JF.jsx)("span", {
                                  children: LF
                                }), (0, JF.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: UF === ZF ? UF : `${UF}\u2013${ZF}`
                                })]
                              }), (0, JF.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, JF.jsx)("input", {
                                  type: "range",
                                  min: yF,
                                  max: EF,
                                  step: VF,
                                  value: Math.min(EF, UF),
                                  "aria-label": `Minimum ${LF.toLowerCase()}`,
                                  onChange: FF => {
                                    const LF = Number(FF.target.value);
                                    pF(LF, Math.max(LF, ZF))
                                  }
                                }), (0, JF.jsx)("input", {
                                  type: "range",
                                  min: yF,
                                  max: EF,
                                  step: VF,
                                  value: Math.min(EF, ZF),
                                  "aria-label": `Maximum ${LF.toLowerCase()}`,
                                  onChange: FF => {
                                    const LF = Number(FF.target.value);
                                    pF(Math.min(LF, UF), LF)
                                  }
                                })]
                              })]
                            })
                          }

                          function SV(FF) {
                            let {
                              label: LF,
                              min: yF,
                              max: EF,
                              step: VF,
                              value: UF,
                              onChange: ZF,
                              format: pF = String
                            } = FF;
                            return (0, JF.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, JF.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, JF.jsx)("span", {
                                  children: LF
                                }), (0, JF.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: pF(UF)
                                })]
                              }), (0, JF.jsx)("input", {
                                type: "range",
                                min: yF,
                                max: EF,
                                step: VF,
                                value: Math.min(EF, Math.max(yF, UF)),
                                "aria-label": LF,
                                onChange: FF => {
                                  ZF(Number(FF.target.value))
                                }
                              })]
                            })
                          }

                          function lV(FF) {
                            let {
                              opts: LF,
                              onChange: yF
                            } = FF;
                            const EF = LF.colorGradients;
                            if (!IE(EF)) return (0, JF.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, JF.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, JF.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, JF.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: EF.map(((FF, LF) => (0, JF.jsx)("input", {
                                  type: "color",
                                  value: (0, oV.g)(FF.color),
                                  "aria-label": `Colour ${LF+1}`,
                                  onChange: FF => {
                                    const VF = [...EF];
                                    VF[LF] = {
                                      color: (0, oV.c)(FF.target.value)
                                    }, yF(VF)
                                  }
                                }, LF)))
                              })]
                            });
                            const VF = (FF, LF) => {
                              const VF = [...EF];
                              VF[FF] = LF, yF(VF)
                            };
                            return (0, JF.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, JF.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, JF.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, JF.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), EF.map(((FF, LF) => {
                                var yF;
                                const EF = null !== (yF = FF.maxColor) && void 0 !== yF ? yF : FF.minColor;
                                return (0, JF.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, JF.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * FF.timeFraction), "%"]
                                  }), (0, JF.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${(0,oV.g)(FF.minColor)}, ${(0,oV.g)(EF)})`
                                    }
                                  }), (0, JF.jsx)("input", {
                                    type: "color",
                                    value: (0, oV.g)(FF.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*FF.timeFraction)}%`,
                                    onChange: yF => {
                                      VF(LF, {
                                        ...FF,
                                        minColor: [...(0, oV.c)(yF.target.value), FF.minColor[3]]
                                      })
                                    }
                                  }), (0, JF.jsx)("input", {
                                    type: "color",
                                    value: (0, oV.g)(EF),
                                    "aria-label": `Maximum colour at ${Math.round(100*FF.timeFraction)}%`,
                                    onChange: yF => {
                                      VF(LF, {
                                        ...FF,
                                        maxColor: [...(0, oV.c)(yF.target.value), EF[3]]
                                      })
                                    }
                                  })]
                                }, LF)
                              }))]
                            })
                          }
                          const OV = [-.5, -.5, -.5],
                            jV = [.5, .5, .5],
                            YV = [0, 1, 2, 3, 4, 5, 6, 7].map((FF => [1 & FF ? jV[0] : OV[0], 2 & FF ? jV[1] : OV[1], 4 & FF ? jV[2] : OV[2]]));class xV {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(FF, LF, yF, EF) {
                              const VF = Math.round(31 * LF),
                                UF = Math.round(31 * yF),
                                ZF = Math.round(31 * EF),
                                pF = `${VF}|${UF}|${ZF}`;
                              let uF = this.tints.get(FF);
                              (!uF || uF.size > 2e3) && (uF = new Map, this.tints.set(FF, uF));
                              let HF = uF.get(pF);
                              if (HF) return HF;
                              HF = document.createElement("canvas"), HF.width = FF.naturalWidth || 16, HF.height = FF.naturalHeight || 16;
                              const NF = HF.getContext("2d");
                              return NF ? (NF.imageSmoothingEnabled = !1, NF.drawImage(FF, 0, 0, HF.width, HF.height), NF.globalCompositeOperation = "multiply", NF.fillStyle = `rgb(${VF/31*255}, ${UF/31*255}, ${ZF/31*255})`, NF.fillRect(0, 0, HF.width, HF.height), NF.globalCompositeOperation = "destination-in", NF.drawImage(FF, 0, 0, HF.width, HF.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), uF.set(pF, HF), HF
                            }
                          }

                          function TV(FF) {
                            let {
                              opts: LF,
                              textureUrl: yF,
                              burst: VF,
                              paused: UF
                            } = FF;
                            const ZF = (0, EF.useRef)(null),
                              pF = (0, EF.useRef)(LF);
                            pF.current = LF;
                            const uF = (0, EF.useRef)(UF);
                            uF.current = UF;
                            const HF = (0, EF.useRef)(null),
                              NF = (0, EF.useRef)(null),
                              rF = (0, EF.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(FF) {
                                let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const yF = [-.5, -.5, -.5],
                                  EF = [.5, .5, .5];
                                let VF = .5;
                                for (let UF = 0; UF < 40; UF++) {
                                  const UF = WE(FF, yF, EF, LF),
                                    ZF = Math.max(UF.life / 30, .001);
                                  for (; mE(UF, FF.gravity, ZF);) VF = Math.max(VF, Math.hypot(UF.pos[0], UF.pos[1], UF.pos[2]) + UF.size / 2)
                                }
                                return VF
                              }(LF)))), [LF]),
                              AF = (0, EF.useRef)(rF);
                            return AF.current = rF, (0, EF.useEffect)((() => {
                              if (HF.current = null, !yF) return;
                              const FF = new Image;
                              let LF = !1;
                              return FF.onload = () => {
                                LF || (HF.current = FF)
                              }, FF.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${yF}`)
                              }, FF.src = yF, () => {
                                LF = !0
                              }
                            }), [yF]), (0, EF.useEffect)((() => {
                              var FF;
                              null === (FF = NF.current) || void 0 === FF || FF.call(NF)
                            }), [LF, VF]), (0, EF.useEffect)((() => {
                              const FF = ZF.current,
                                LF = null === FF || void 0 === FF ? void 0 : FF.getContext("2d");
                              if (!FF || !LF) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const yF = new xV;
                              let EF = [],
                                VF = 0,
                                UF = -.7,
                                rF = AF.current,
                                CF = performance.now(),
                                JF = 0,
                                GF = !0,
                                eF = null;
                              const bF = () => {
                                const FF = pF.current,
                                  LF = Math.min(400, Math.max(0, Math.ceil(FF.manualEmitCount)));
                                EF = [];
                                for (let yF = 0; yF < LF; yF++) EF.push(WE(FF, OV, jV, Math.random));
                                VF = 0
                              };
                              NF.current = bF, bF();
                              const vF = ZF => {
                                JF = requestAnimationFrame(vF);
                                const NF = Math.min(.05, (ZF - CF) / 1e3);
                                if (CF = ZF, !GF) return;
                                const QF = window.devicePixelRatio || 1,
                                  MF = Math.round(FF.clientWidth * QF),
                                  wF = Math.round(FF.clientHeight * QF);
                                if (0 === MF || 0 === wF) return;
                                FF.width === MF && FF.height === wF || (FF.width = MF, FF.height = wF);
                                const aF = pF.current;
                                null === eF && (UF += .18 * NF), rF += (AF.current - rF) * Math.min(1, 4 * NF);
                                const RF = .6 * NF;
                                EF = EF.filter((FF => mE(FF, aF.gravity, RF))), 0 !== EF.length || uF.current || (VF += NF, VF > .6 && bF());
                                const qF = function(FF, LF, yF, EF) {
                                  const VF = 3.2 * EF,
                                    UF = .44 * Math.min(FF, LF) * VF / EF,
                                    ZF = Math.cos(yF),
                                    pF = Math.sin(yF),
                                    uF = Math.cos(.42),
                                    HF = Math.sin(.42);
                                  return (yF, EF, NF) => {
                                    const rF = yF * pF + NF * ZF,
                                      AF = VF - (EF * HF + rF * uF);
                                    if (AF < .05) return null;
                                    const CF = UF / AF;
                                    return {
                                      x: FF / 2 + (yF * ZF - NF * pF) * CF,
                                      y: LF / 2 - (EF * uF - rF * HF) * CF,
                                      scale: CF,
                                      depth: AF
                                    }
                                  }
                                }(MF, wF, UF, rF);
                                ! function(FF, LF, yF, EF, VF) {
                                  const UF = FF.createLinearGradient(0, 0, 0, yF);
                                  UF.addColorStop(0, "#23262d"), UF.addColorStop(1, "#16181c"), FF.globalCompositeOperation = "source-over", FF.globalAlpha = 1, FF.fillStyle = UF, FF.fillRect(0, 0, LF, yF);
                                  const ZF = (LF, yF) => {
                                      const VF = EF(LF[0], LF[1], LF[2]),
                                        UF = EF(yF[0], yF[1], yF[2]);
                                      VF && UF && (FF.beginPath(), FF.moveTo(VF.x, VF.y), FF.lineTo(UF.x, UF.y), FF.stroke())
                                    },
                                    pF = Math.ceil(VF) + 1,
                                    uF = OV[1];
                                  FF.lineWidth = 1, FF.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let HF = -pF; HF <= pF; HF++) ZF([HF + .5, uF, .5 - pF], [HF + .5, uF, pF + .5]), ZF([.5 - pF, uF, HF + .5], [pF + .5, uF, HF + .5]);
                                  FF.strokeStyle = "rgba(255, 255, 255, 0.28)", FF.setLineDash([4, 4]);
                                  for (const HF of YV)
                                    for (const FF of YV) {
                                      const LF = [0, 1, 2].filter((LF => HF[LF] !== FF[LF]));
                                      1 === LF.length && HF[LF[0]] < FF[LF[0]] && ZF(HF, FF)
                                    }
                                  FF.setLineDash([])
                                }(LF, MF, wF, qF, rF);
                                const gF = HF.current,
                                  fF = EF.map((FF => ({
                                    particle: FF,
                                    at: qF(FF.pos[0], FF.pos[1], FF.pos[2])
                                  }))).filter((FF => null !== FF.at)).sort(((FF, LF) => LF.at.depth - FF.at.depth));
                                LF.imageSmoothingEnabled = !1;
                                for (const FF of function(FF) {
                                    switch (FF) {
                                      case tE.c.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case tE.c.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case tE.c.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case tE.c.MultiplyAdd:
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
                                  }(aF.blendMode)) {
                                  LF.globalCompositeOperation = FF.operation;
                                  for (const {
                                      particle: EF,
                                      at: VF
                                    }
                                    of fF) {
                                    const [UF, ZF, pF, uF] = cE(EF), HF = Math.max(1, EF.size * VF.scale);
                                    LF.globalAlpha = FF.usesAlpha ? Math.min(1, Math.max(0, uF)) : 1, gF ? LF.drawImage(yF.get(gF, UF, ZF, pF), VF.x - HF / 2, VF.y - HF / 2, HF, HF) : (LF.fillStyle = `rgb(${255*UF}, ${255*ZF}, ${255*pF})`, LF.fillRect(VF.x - HF / 2, VF.y - HF / 2, HF, HF))
                                  }
                                }
                                LF.globalCompositeOperation = "source-over", LF.globalAlpha = 1
                              };
                              JF = requestAnimationFrame(vF);
                              const QF = new IntersectionObserver((FF => {
                                let [LF] = FF;
                                GF = LF.isIntersecting
                              }));
                              QF.observe(FF);
                              const MF = LF => {
                                  eF = LF.clientX, FF.setPointerCapture(LF.pointerId)
                                },
                                wF = FF => {
                                  null !== eF && (UF += .01 * (FF.clientX - eF), eF = FF.clientX)
                                },
                                aF = () => {
                                  eF = null
                                };
                              return FF.addEventListener("pointerdown", MF), FF.addEventListener("pointermove", wF), FF.addEventListener("pointerup", aF), FF.addEventListener("pointercancel", aF), () => {
                                cancelAnimationFrame(JF), QF.disconnect(), NF.current = null, FF.removeEventListener("pointerdown", MF), FF.removeEventListener("pointermove", wF), FF.removeEventListener("pointerup", aF), FF.removeEventListener("pointercancel", aF)
                              }
                            }), []), (0, JF.jsx)("canvas", {
                              ref: ZF,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${LF.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const iV = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            dV = [{
                              mode: tE.c.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: tE.c.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: tE.c.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: tE.c.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: tE.c.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            FU = (0, EF.forwardRef)((function(FF, LF) {
                              var yF, VF;
                              let {
                                textures: ZF
                              } = FF;
                              const pF = (0, pV.d)(),
                                uF = (0, EF.useRef)(null),
                                [HF, NF] = (0, EF.useState)(kE),
                                [rF, AF] = (0, EF.useState)("example"),
                                [CF, GF] = (0, EF.useState)(0),
                                [bF, vF] = (0, EF.useState)(!1),
                                MF = FF => {
                                  const LF = "example" === FF ? kE : XE(FF);
                                  LF && (NF(LF), AF(FF))
                                };
                              (0, EF.useImperativeHandle)(LF, (() => ({
                                preview: FF => {
                                  var LF;
                                  MF(FF), null === (LF = uF.current) || void 0 === LF || LF.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const wF = FF => {
                                  NF({
                                    ...HF,
                                    ...FF
                                  }), AF(null)
                                },
                                aF = function(FF, LF) {
                                  if (null !== LF) return `${oE}    presetId: "${LF}",\n${sE}\n})`;
                                  const yF = FF.velocityGradients.map((FF => `        {\n            timeFraction: ${hE(FF.timeFraction)},\n            factor: ${hE(FF.factor)},\n            factor2: ${hE(FF.factor2)},\n        },`)),
                                    EF = [`    dir1: ${zE(FF.dir1)},`, `    dir2: ${zE(FF.dir2)},`, sE, `    texture: "${FF.texture}",`, `    minLifeTime: ${hE(FF.minLifeTime)},`, `    maxLifeTime: ${hE(FF.maxLifeTime)},`, `    minEmitPower: ${hE(FF.minEmitPower)},`, `    maxEmitPower: ${hE(FF.maxEmitPower)},`, `    minSize: ${hE(FF.minSize)},`, `    maxSize: ${hE(FF.maxSize)},`, `    manualEmitCount: ${hE(FF.manualEmitCount)},`, `    gravity: ${zE(FF.gravity)},`, `    colorGradients: ${BE(FF.colorGradients,"    ")},`, `    velocityGradients: ${yF.length>0?`[\n${yF.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${hE(FF.blendMode)},`];
                                  return void 0 !== FF.hideDist && EF.push(`    hideDist: ${hE(FF.hideDist)},`), `${oE}${EF.join("\n")}\n})`
                                }(HF, null === rF || "example" === rF ? null : rF),
                                RF = ZF.includes(HF.texture) ? ZF : [...ZF, HF.texture];
                              return (0, JF.jsxs)("section", {
                                ref: uF,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, JF.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, JF.jsxs)("div", {
                                    children: [(0, JF.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, JF.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, JF.jsx)(QF, {
                                    text: aF,
                                    label: "Copy code"
                                  })]
                                }), (0, JF.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, JF.jsx)("button", {
                                    type: "button",
                                    className: UF()("DocsVariantChip", {
                                      Active: "example" === rF
                                    }),
                                    onClick: () => {
                                      MF("example")
                                    },
                                    children: "Example"
                                  }), iV.filter((FF => null !== XE(FF))).map((FF => (0, JF.jsx)("button", {
                                    type: "button",
                                    className: UF()("DocsVariantChip", {
                                      Active: rF === FF
                                    }),
                                    onClick: () => {
                                      MF(FF)
                                    },
                                    children: FF
                                  }, FF))), (0, JF.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== rF && void 0 !== rF ? rF : "custom",
                                    "aria-label": "Preset",
                                    onChange: FF => {
                                      MF(FF.target.value)
                                    },
                                    children: [(0, JF.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === rF && (0, JF.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), fE.b.map((FF => (0, JF.jsx)("option", {
                                      value: FF,
                                      children: FF
                                    }, FF)))]
                                  })]
                                }), (0, JF.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, JF.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, JF.jsx)(TV, {
                                      opts: HF,
                                      textureUrl: null !== (yF = null === pF || void 0 === pF ? void 0 : pF.getParticleTextureUrl(HF.texture)) && void 0 !== yF ? yF : null,
                                      burst: CF,
                                      paused: bF
                                    }), (0, JF.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, JF.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          GF(CF + 1)
                                        },
                                        children: [(0, JF.jsx)(eF, {
                                          name: "replay"
                                        }), (0, JF.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, JF.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": bF,
                                        onClick: () => {
                                          vF(!bF)
                                        },
                                        children: [(0, JF.jsx)(eF, {
                                          name: bF ? "play" : "pause"
                                        }), (0, JF.jsx)("span", {
                                          children: bF ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, JF.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, JF.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, JF.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, JF.jsx)("span", {
                                          children: "Texture"
                                        }), (0, JF.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: HF.texture
                                        })]
                                      }), (0, JF.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: RF.map((FF => {
                                          var LF;
                                          const yF = null !== (LF = null === pF || void 0 === pF ? void 0 : pF.getParticleTextureUrl(FF)) && void 0 !== LF ? LF : null;
                                          return (0, JF.jsx)("button", {
                                            type: "button",
                                            className: UF()("DocsParticleTexture", {
                                              Active: HF.texture === FF
                                            }),
                                            title: FF,
                                            "aria-label": FF,
                                            "aria-pressed": HF.texture === FF,
                                            onClick: () => {
                                              wF({
                                                texture: FF
                                              })
                                            },
                                            children: yF ? (0, JF.jsx)("img", {
                                              src: yF,
                                              alt: ""
                                            }) : (0, JF.jsx)(eF, {
                                              name: "image"
                                            })
                                          }, FF)
                                        }))
                                      })]
                                    }), (0, JF.jsx)(SV, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: HF.manualEmitCount,
                                      onChange: FF => {
                                        wF({
                                          manualEmitCount: FF
                                        })
                                      }
                                    }), (0, JF.jsx)(sV, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: HF.minLifeTime,
                                      high: HF.maxLifeTime,
                                      onChange: (FF, LF) => {
                                        wF({
                                          minLifeTime: FF,
                                          maxLifeTime: LF
                                        })
                                      }
                                    }), (0, JF.jsx)(sV, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: HF.minEmitPower,
                                      high: HF.maxEmitPower,
                                      onChange: (FF, LF) => {
                                        wF({
                                          minEmitPower: FF,
                                          maxEmitPower: LF
                                        })
                                      }
                                    }), (0, JF.jsx)(sV, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: HF.minSize,
                                      high: HF.maxSize,
                                      onChange: (FF, LF) => {
                                        wF({
                                          minSize: FF,
                                          maxSize: LF
                                        })
                                      }
                                    }), (0, JF.jsx)(SV, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (VF = HF.gravity[1]) && void 0 !== VF ? VF : 0,
                                      onChange: FF => {
                                        var LF, yF;
                                        wF({
                                          gravity: [null !== (LF = HF.gravity[0]) && void 0 !== LF ? LF : 0, FF, null !== (yF = HF.gravity[2]) && void 0 !== yF ? yF : 0]
                                        })
                                      }
                                    }), (0, JF.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, JF.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, JF.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, JF.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: HF.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: FF => {
                                          wF({
                                            blendMode: Number(FF.target.value)
                                          })
                                        },
                                        children: dV.map((FF => {
                                          let {
                                            mode: LF,
                                            label: yF
                                          } = FF;
                                          return (0, JF.jsx)("option", {
                                            value: LF,
                                            children: yF
                                          }, LF)
                                        }))
                                      })]
                                    }), (0, JF.jsx)(lV, {
                                      opts: HF,
                                      onChange: FF => {
                                        wF({
                                          colorGradients: FF
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, JF.jsx)(PF, {
                                  code: aF,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var LU = yF(7795),
                            yU = yF(2597);

                          function EU(FF, LF) {
                            return FF ? LU.d.includes(LF) ? FF.getIngameIconUrl(LF) : FF.getItemIconUrl(LF) : null
                          }

                          function VU(FF) {
                            var LF, yF, EF;
                            let {
                              part: VF,
                              assets: ZF
                            } = FF;
                            const pF = EU(ZF, VF.icon),
                              uF = null !== (LF = null === (yF = VF.style) || void 0 === yF ? void 0 : yF.fontSize) && void 0 !== LF ? LF : "1.8em",
                              HF = (0, fy.uc)(VF.style);
                            return (0, JF.jsxs)("span", {
                              className: UF()("DocsBloxdTextIcon", {
                                Missing: !pF
                              }),
                              style: {
                                width: uF,
                                height: uF,
                                opacity: null === (EF = VF.style) || void 0 === EF ? void 0 : EF.opacity
                              },
                              title: pF ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [pF && HF && (0, JF.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: HF,
                                  maskImage: `url("${pF}")`,
                                  WebkitMaskImage: `url("${pF}")`
                                }
                              }), pF ? (0, JF.jsx)("img", {
                                src: pF,
                                alt: "",
                                className: UF()({
                                  Tinted: HF
                                })
                              }) : (0, JF.jsx)(eF, {
                                name: "image"
                              })]
                            })
                          }

                          function UU(FF) {
                            let {
                              parts: LF,
                              className: yF
                            } = FF;
                            const EF = (0, pV.d)(),
                              VF = [];
                            let ZF = [];
                            const pF = FF => {
                              ZF.length > 0 && (VF.push((0, JF.jsx)(yU.b, {
                                text: ZF
                              }, `run-${FF}`)), ZF = [])
                            };
                            return LF.forEach(((FF, LF) => {
                              "icon" !== ny(FF) || Xy(FF.icon) ? ZF.push(FF) : (pF(LF), VF.push((0, JF.jsx)(VU, {
                                part: FF,
                                assets: EF
                              }, `icon-${LF}`)))
                            })), pF(LF.length), (0, JF.jsx)("div", {
                              className: UF()("DocsStyledTextPreview", yF),
                              children: VF
                            })
                          }
                          const ZU = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let pU = null;

                          function uU(FF) {
                            if (pU ??= document.createElement("canvas").getContext("2d"), !pU) return "#000000";
                            pU.fillStyle = "#000000", pU.fillStyle = FF;
                            const LF = pU.fillStyle;
                            return LF.startsWith("#") ? LF : "#000000"
                          }

                          function HU(FF) {
                            let {
                              value: LF,
                              label: yF,
                              onChange: EF
                            } = FF;
                            return (0, JF.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, JF.jsx)("input", {
                                type: "color",
                                value: uU(LF),
                                "aria-label": `${yF} picker`,
                                onChange: FF => {
                                  EF(FF.target.value)
                                }
                              }), (0, JF.jsx)("input", {
                                type: "text",
                                value: LF,
                                placeholder: "#ffb914 or gold",
                                "aria-label": yF,
                                spellCheck: !1,
                                onChange: FF => {
                                  EF(FF.target.value)
                                }
                              })]
                            })
                          }

                          function NU(FF) {
                            let {
                              value: LF,
                              fontAwesomeIcons: yF,
                              onChange: VF
                            } = FF;
                            const ZF = (0, pV.d)(),
                              [pF, uF] = (0, EF.useState)(Xy(LF) ? "fontAwesome" : "bloxd"),
                              [HF, NF] = (0, EF.useState)(""),
                              rF = HF.trim().toLowerCase(),
                              AF = "bloxd" === pF ? LU.d : yF,
                              CF = rF ? AF.filter((FF => FF.toLowerCase().includes(rF))) : AF;
                            return (0, JF.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, JF.jsx)("input", {
                                type: "text",
                                value: LF,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: FF => {
                                  VF(FF.target.value)
                                }
                              }), (0, JF.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, JF.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((FF => (0, JF.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": pF === FF,
                                    className: UF()("DocsVariantChip", {
                                      Active: pF === FF
                                    }),
                                    onClick: () => {
                                      uF(FF)
                                    },
                                    children: "bloxd" === FF ? `Bloxd icons (${LU.d.length})` : `Font Awesome (${yF.length})`
                                  }, FF))), (0, JF.jsx)("input", {
                                    type: "search",
                                    value: HF,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: FF => {
                                      NF(FF.target.value)
                                    }
                                  })
                                ]
                              }), (0, JF.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [CF.map((FF => {
                                  const yF = "bloxd" === pF ? EU(ZF, FF) : null;
                                  return (0, JF.jsx)("button", {
                                    type: "button",
                                    title: FF,
                                    "aria-label": FF,
                                    "aria-pressed": FF === LF,
                                    className: UF()("DocsIconPickerOption", {
                                      Active: FF === LF
                                    }),
                                    onClick: () => {
                                      VF(FF)
                                    },
                                    children: "fontAwesome" === pF ? (0, JF.jsx)(NE.b, {
                                      name: FF
                                    }) : yF ? (0, JF.jsx)("img", {
                                      src: yF,
                                      alt: ""
                                    }) : (0, JF.jsx)(eF, {
                                      name: "image"
                                    })
                                  }, FF)
                                })), 0 === CF.length && (0, JF.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", HF, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function rU(FF) {
                            let {
                              property: LF,
                              value: yF,
                              fontAwesomeIcons: EF,
                              onChange: VF
                            } = FF;
                            const {
                              field: UF,
                              label: ZF
                            } = LF, pF = FF => "" !== FF || LF.isRequired ? FF : void 0;
                            switch (UF.kind) {
                              case "text":
                                return UF.multiline ? (0, JF.jsx)("textarea", {
                                  value: String(null !== yF && void 0 !== yF ? yF : ""),
                                  rows: 2,
                                  "aria-label": ZF,
                                  onChange: FF => {
                                    VF(FF.target.value)
                                  }
                                }) : (0, JF.jsx)("input", {
                                  type: "text",
                                  value: String(null !== yF && void 0 !== yF ? yF : ""),
                                  "aria-label": ZF,
                                  onChange: FF => {
                                    VF(pF(FF.target.value))
                                  }
                                });
                              case "size":
                                return (0, JF.jsx)("input", {
                                  type: "text",
                                  value: String(null !== yF && void 0 !== yF ? yF : ""),
                                  placeholder: LF.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": ZF,
                                  spellCheck: !1,
                                  onChange: FF => {
                                    VF(pF(FF.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, JF.jsx)(HU, {
                                  value: String(null !== yF && void 0 !== yF ? yF : ""),
                                  label: ZF,
                                  onChange: FF => {
                                    VF(pF(FF))
                                  }
                                });
                              case "colours": {
                                const FF = Array.isArray(yF) ? yF : [],
                                  LF = FF => {
                                    VF(FF.length > 0 ? FF : void 0)
                                  };
                                return (0, JF.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [FF.map(((yF, EF) => (0, JF.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, JF.jsx)(HU, {
                                      value: yF,
                                      label: `${ZF} ${EF+1}`,
                                      onChange: yF => {
                                        LF(FF.map(((FF, LF) => LF === EF ? yF : FF)))
                                      }
                                    }), (0, JF.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${EF+1}`,
                                      onClick: () => {
                                        LF(FF.filter(((FF, LF) => LF !== EF)))
                                      },
                                      children: (0, JF.jsx)(eF, {
                                        name: "cross"
                                      })
                                    })]
                                  }, EF))), (0, JF.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var yF;
                                      LF([...FF, null !== (yF = FF.at(-1)) && void 0 !== yF ? yF : "#ffffff"])
                                    },
                                    children: [(0, JF.jsx)(eF, {
                                      name: "plus"
                                    }), 0 === FF.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var uF;
                                const FF = "number" === typeof yF ? yF : Number(null !== (uF = LF.defaultText) && void 0 !== uF ? uF : 0);
                                return (0, JF.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, JF.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: FF,
                                    "aria-label": ZF,
                                    onChange: FF => {
                                      VF(Number(FF.target.value))
                                    }
                                  }), (0, JF.jsx)("output", {
                                    children: FF.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, JF.jsxs)("select", {
                                  value: String(null !== yF && void 0 !== yF ? yF : ""),
                                  "aria-label": ZF,
                                  onChange: FF => {
                                    VF(pF(FF.target.value))
                                  },
                                  children: [!LF.isRequired && (0, JF.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", LF.defaultText, ")"]
                                  }), UF.options.map((FF => (0, JF.jsx)("option", {
                                    value: FF,
                                    children: FF
                                  }, FF)))]
                                });
                              case "icon":
                                return (0, JF.jsx)(NU, {
                                  value: String(null !== yF && void 0 !== yF ? yF : ""),
                                  fontAwesomeIcons: EF,
                                  onChange: VF
                                })
                            }
                          }

                          function AU(FF) {
                            let LF;
                            try {
                              LF = JSON.parse(FF)
                            } catch (yF) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${yF.message}`
                              }
                            }
                            return ly(LF) ? {
                              part: LF,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function CU(FF) {
                            let {
                              parts: LF,
                              index: yF,
                              fontAwesomeIcons: VF,
                              onChange: UF,
                              cW: ZF,
                              onClose: pF
                            } = FF;
                            const uF = (0, EF.useContext)(Vy),
                              NF = (0, EF.useRef)(null),
                              rF = LF[yF],
                              AF = ny(rF),
                              [CF, GF] = (0, EF.useState)((() => JSON.stringify(rF, null, 2))),
                              bF = (0, EF.useMemo)((() => "other" === AF ? AU(CF).error : null), [AF, CF]);
                            (0, EF.useEffect)((() => {
                              var FF;
                              null === (FF = NF.current) || void 0 === FF || FF.focus()
                            }), []);
                            const vF = (0, JF.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: FF => {
                                FF.target === FF.currentTarget && pF()
                              },
                              children: (0, JF.jsxs)("div", {
                                ref: NF,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${yF+1}: ${ky[AF]}`,
                                tabIndex: -1,
                                onKeyDown: FF => {
                                  "Escape" === FF.key ? (FF.stopPropagation(), pF()) : "Tab" === FF.key && NF.current && function(FF, LF) {
                                    const yF = Array.from(FF.querySelectorAll(Ly.b)),
                                      EF = yF[0],
                                      VF = yF.at(-1);
                                    if (!EF || !VF) return;
                                    const UF = document.activeElement;
                                    !LF.shiftKey || UF !== EF && UF !== FF ? LF.shiftKey || UF !== VF || (LF.preventDefault(), EF.focus()) : (LF.preventDefault(), VF.focus())
                                  }(NF.current, FF)
                                },
                                children: [(0, JF.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, JF.jsxs)("div", {
                                    children: [(0, JF.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", yF + 1]
                                    }), (0, JF.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: ky[AF]
                                    })]
                                  }), (0, JF.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: pF,
                                    children: (0, JF.jsx)(eF, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, JF.jsx)(UU, {
                                  parts: LF,
                                  className: "DocsTextDialogPreview"
                                }), (0, JF.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === AF ? (0, JF.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, JF.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, JF.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: CF,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: FF => {
                                        GF(FF.target.value);
                                        const LF = AU(FF.target.value);
                                        null !== LF.part && UF(LF.part)
                                      }
                                    }), bF && (0, JF.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: bF
                                    })]
                                  }) : Dy[AF].map((FF => {
                                    const LF = Ky(rF, FF.path),
                                      yF = FF.isRequired ? JSON.stringify(my(rF, FF.path)) === JSON.stringify(rF) : void 0 === LF;
                                    return (0, JF.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, JF.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, JF.jsx)("span", {
                                          children: FF.label
                                        }), (0, JF.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: yF,
                                          "aria-label": `Reset ${FF.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            UF(my(rF, FF.path))
                                          },
                                          children: [(0, JF.jsx)(eF, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, JF.jsx)(rU, {
                                        property: FF,
                                        value: LF,
                                        fontAwesomeIcons: VF,
                                        onChange: LF => {
                                          UF(cy(rF, FF.path, LF))
                                        }
                                      }), !FF.isRequired && (0, JF.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", FF.defaultText]
                                      })]
                                    }, FF.path.join("."))
                                  }))
                                }), (0, JF.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, JF.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: ZF,
                                    children: [(0, JF.jsx)(eF, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, JF.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: pF,
                                    children: "Done"
                                  })]
                                }), (0, JF.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: ZU.map((FF => (0, JF.jsx)("option", {
                                    value: FF
                                  }, FF)))
                                })]
                              })
                            });
                            return uF ? (0, HF.createPortal)(vF, uF) : vF
                          }
                          const JU = [{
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
                            GU = Object.keys(Py);

                          function eU(FF) {
                            let {
                              fontAwesomeIcons: LF
                            } = FF;
                            const [yF, VF] = (0, EF.useState)(JU[0].parts), [ZF, pF] = (0, EF.useState)((() => oy(JU[0].parts))), [uF, HF] = (0, EF.useState)(null), [NF, rF] = (0, EF.useState)(!1), [AF, CF] = (0, EF.useState)(null), [GF, bF] = (0, EF.useState)(!1), [vF, QF] = (0, EF.useState)(null), MF = (0, EF.useRef)(null), wF = oy(yF);
                            (0, EF.useLayoutEffect)((() => {
                              var FF;
                              if (!vF) return;
                              const LF = FF => {
                                  var LF;
                                  return null === (LF = MF.current) || void 0 === LF ? void 0 : LF.querySelector(`[data-focus-key="${FF}"]`)
                                },
                                yF = LF(vF.key);
                              null === (FF = yF && !yF.disabled ? yF : LF(vF.fallback)) || void 0 === FF || FF.focus(), QF(null)
                            }), [vF]);
                            const aF = FF => {
                                VF(FF), pF(oy(FF)), HF(null)
                              },
                              RF = FF => {
                                aF(yF.filter(((LF, yF) => yF !== FF))), QF({
                                  key: `edit-${Math.min(FF,yF.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              qF = (FF, LF) => {
                                const EF = [...yF],
                                  [VF] = EF.splice(FF, 1);
                                EF.splice(FF + LF, 0, VF), aF(EF);
                                QF({
                                  key: `${LF<0?"up":"down"}-${FF+LF}`,
                                  fallback: `edit-${FF+LF}`
                                })
                              };
                            return (0, JF.jsxs)("section", {
                              ref: MF,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, JF.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, JF.jsxs)("div", {
                                  children: [(0, JF.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, JF.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, JF.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: JU.map((FF => (0, JF.jsx)("button", {
                                  type: "button",
                                  className: UF()("DocsVariantChip", {
                                    Active: wF === oy(FF.parts)
                                  }),
                                  onClick: () => {
                                    aF(FF.parts)
                                  },
                                  children: FF.label
                                }, FF.label)))
                              }), (0, JF.jsx)(UU, {
                                parts: yF,
                                className: "DocsTextEditorPreview"
                              }), (0, JF.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, JF.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, JF.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, JF.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [yF.map(((FF, LF) => {
                                      const EF = ny(FF);
                                      return (0, JF.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, JF.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${LF}`,
                                          "aria-label": `Edit part ${LF+1}, ${ky[EF]}`,
                                          onClick: () => {
                                            CF(LF)
                                          },
                                          children: [(0, JF.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: ky[EF]
                                          }), (0, JF.jsx)(UU, {
                                            parts: [FF],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== EF && (0, JF.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: hy(FF)
                                          })]
                                        }), (0, JF.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, JF.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${LF+1} up`,
                                            "data-focus-key": `up-${LF}`,
                                            disabled: 0 === LF,
                                            onClick: () => {
                                              qF(LF, -1)
                                            },
                                            children: (0, JF.jsx)(eF, {
                                              name: "chevron-up"
                                            })
                                          }), (0, JF.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${LF+1} down`,
                                            "data-focus-key": `down-${LF}`,
                                            disabled: LF === yF.length - 1,
                                            onClick: () => {
                                              qF(LF, 1)
                                            },
                                            children: (0, JF.jsx)(eF, {
                                              name: "chevron-down"
                                            })
                                          }), (0, JF.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${LF+1}`,
                                            onClick: () => {
                                              RF(LF)
                                            },
                                            children: (0, JF.jsx)(eF, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, LF)
                                    })), 0 === yF.length && (0, JF.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, JF.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: FF => {
                                      "Escape" === FF.key && GF && (FF.stopPropagation(), bF(!1), QF({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, JF.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": GF,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        bF(!GF)
                                      },
                                      children: [(0, JF.jsx)(eF, {
                                        name: "plus"
                                      }), "Add a part", (0, JF.jsx)(eF, {
                                        name: GF ? "chevron-up" : "chevron-down"
                                      })]
                                    }), GF && (0, JF.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: GU.map((FF => (0, JF.jsx)("li", {
                                        children: (0, JF.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (FF => {
                                              aF([...yF, Py[FF]]), bF(!1), CF(yF.length)
                                            })(FF)
                                          },
                                          children: ky[FF]
                                        })
                                      }, FF)))
                                    })]
                                  })]
                                }), (0, JF.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, JF.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, JF.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": NF,
                                      onClick: () => {
                                        rF(!NF)
                                      },
                                      children: [(0, JF.jsx)(eF, {
                                        name: NF ? "check" : "pencil"
                                      }), NF ? "Done" : "Edit"]
                                    })]
                                  }), NF ? (0, JF.jsxs)(JF.Fragment, {
                                    children: [(0, JF.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: ZF,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: FF => {
                                        pF(FF.target.value);
                                        const LF = Oy(FF.target.value);
                                        HF(LF.error), LF.parts && VF(LF.parts)
                                      }
                                    }), uF && (0, JF.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: uF
                                    })]
                                  }) : (0, JF.jsx)(PF, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${wF})`
                                  })]
                                })]
                              }), null !== AF && AF < yF.length && (0, JF.jsx)(CU, {
                                parts: yF,
                                index: AF,
                                fontAwesomeIcons: LF,
                                onChange: FF => {
                                  ((FF, LF) => {
                                    aF(yF.map(((yF, EF) => EF === FF ? LF : yF)))
                                  })(AF, FF)
                                },
                                cW: () => {
                                  RF(AF), CF(null)
                                },
                                onClose: () => {
                                  CF(null), QF({
                                    key: `edit-${AF}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var bU = yF(7823),
                            vU = yF(7802),
                            QU = yF(7816),
                            MU = yF(7832),
                            wU = yF(6751);
                          const aU = 40,
                            RU = 800,
                            qU = 150,
                            gU = 8e3,
                            fU = 2e3;

                          function tU(FF, LF) {
                            return 12 * Math.log2(LF / FF)
                          }

                          function XU(FF, LF) {
                            return Math.round(FF * 2 ** (LF / 12) * 10) / 10
                          }

                          function kU(FF) {
                            return `${FF} ms`
                          }

                          function PU(FF) {
                            return `${FF} st`
                          }
                          const nU = [{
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

                          function IU(FF) {
                            let {
                              synth: LF,
                              onChange: yF
                            } = FF;
                            const EF = (0, bU.i)(LF);
                            return (0, JF.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, JF.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, JF.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, JF.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, JF.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, JF.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, JF.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: bU.d.map((FF => (0, JF.jsx)("button", {
                                      type: "button",
                                      className: UF()("DocsVariantChip", {
                                        Active: LF.waveform === FF
                                      }),
                                      "aria-pressed": LF.waveform === FF,
                                      onClick: () => {
                                        yF({
                                          waveform: FF
                                        })
                                      },
                                      children: FF
                                    }, FF)))
                                  })]
                                }), (0, JF.jsx)(SV, {
                                  label: "Pitch",
                                  min: 0,
                                  max: tU(aU, RU),
                                  step: .1,
                                  value: tU(aU, LF.pitchHz),
                                  format: () => `${LF.pitchHz} Hz`,
                                  onChange: FF => {
                                    yF({
                                      pitchHz: XU(aU, FF)
                                    })
                                  }
                                }), (0, JF.jsx)(SV, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: LF.syllableMs,
                                  format: kU,
                                  onChange: FF => {
                                    yF({
                                      syllableMs: FF
                                    })
                                  }
                                }), (0, JF.jsx)(SV, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: LF.volume,
                                  onChange: FF => {
                                    yF({
                                      volume: FF
                                    })
                                  }
                                })]
                              }), (0, JF.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, JF.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, JF.jsx)(SV, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: LF.durationMs,
                                  format: kU,
                                  onChange: FF => {
                                    yF({
                                      durationMs: FF
                                    })
                                  }
                                }), (0, JF.jsx)(SV, {
                                  label: "Fade in",
                                  min: 0,
                                  max: EF.durationMs,
                                  step: 1,
                                  value: EF.attackMs,
                                  format: kU,
                                  onChange: FF => {
                                    yF({
                                      attackMs: FF
                                    })
                                  }
                                }), (0, JF.jsx)(SV, {
                                  label: "Fade out",
                                  min: 0,
                                  max: EF.durationMs - EF.attackMs,
                                  step: 1,
                                  value: EF.releaseMs,
                                  format: kU,
                                  onChange: FF => {
                                    yF({
                                      releaseMs: FF
                                    })
                                  }
                                }), (0, JF.jsx)(SV, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: LF.glideSemitones,
                                  format: PU,
                                  onChange: FF => {
                                    yF({
                                      glideSemitones: FF
                                    })
                                  }
                                }), (0, JF.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, JF.jsx)(wU.e, {
                                    checked: null !== LF.lowpassHz,
                                    onChange: FF => {
                                      yF({
                                        lowpassHz: FF.target.checked ? fU : null
                                      })
                                    }
                                  }), (0, JF.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== LF.lowpassHz && (0, JF.jsx)(SV, {
                                  label: "Filter",
                                  min: 0,
                                  max: tU(qU, gU),
                                  step: .1,
                                  value: tU(qU, LF.lowpassHz),
                                  format: () => `${LF.lowpassHz} Hz`,
                                  onChange: FF => {
                                    yF({
                                      lowpassHz: XU(qU, FF)
                                    })
                                  }
                                })]
                              }), (0, JF.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, JF.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), nU.map((FF => {
                                  let {
                                    key: EF,
                                    label: VF,
                                    max: UF
                                  } = FF;
                                  return (0, JF.jsx)(SV, {
                                    label: VF,
                                    min: 0,
                                    max: UF,
                                    step: .1,
                                    value: LF.intonation[EF],
                                    format: PU,
                                    onChange: FF => {
                                      yF({
                                        intonation: {
                                          ...LF.intonation,
                                          [EF]: FF
                                        }
                                      })
                                    }
                                  }, EF)
                                }))]
                              })]
                            })
                          }
                          const DU = Object.keys(bU.h),
                            WU = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function KU(FF) {
                            var LF;
                            const yF = JSON.stringify((0, bU.i)(FF));
                            return null !== (LF = DU.find((FF => JSON.stringify((0, bU.i)(bU.h[FF])) === yF))) && void 0 !== LF ? LF : null
                          }

                          function cU(FF) {
                            let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof FF || null === FF) return JSON.stringify(FF);
                            return `{\n${Object.entries(FF).map((FF=>{let[yF,EF]=FF;return`${LF}    ${yF}: ${cU(EF,`${LF}    `)},`})).join("\n")}\n${LF}}`
                          }

                          function mU(FF, LF, yF) {
                            const EF = KU(FF),
                              VF = [`    line: ${JSON.stringify(LF)},`];
                            return yF && VF.push(`    speakerName: ${JSON.stringify(yF)},`), VF.push("    voice,"), `const voice = ${EF?JSON.stringify(EF):cU((0,bU.i)(FF))}\n\napi.setClientOption(playerId, "dialogue", {\n${VF.join("\n")}\n})`
                          }
                          const hU = 400,
                            zU = 90;
                          let BU = null;

                          function oU(FF, LF, yF) {
                            return BU ??= new AudioContext, BU.resume(), (0, MU.c)(BU, BU.destination, FF, LF, yF, (() => {}))
                          }

                          function sU() {
                            const [FF, LF] = (0, EF.useState)(bU.h.regular), [yF, VF] = (0, EF.useState)(WU[0]), [ZF, pF] = (0, EF.useState)("Innkeeper"), [uF, HF] = (0, EF.useState)(0), NF = FV((FF => FF.volume)), rF = (0, EF.useRef)(null), AF = (0, EF.useRef)(0), CF = (0, EF.useRef)(0), GF = () => {
                              var FF;
                              null === (FF = rF.current) || void 0 === FF || FF.call(rF), rF.current = null
                            };
                            (0, EF.useEffect)((() => () => {
                              var FF;
                              null === (FF = rF.current) || void 0 === FF || FF.call(rF), window.clearTimeout(AF.current)
                            }), []);
                            const bF = (0, EF.useMemo)((() => ({
                                line: yF,
                                speakerName: ZF || void 0,
                                voice: FF
                              })), [yF, ZF, FF]),
                              vF = (0, EF.useRef)(bF);
                            vF.current = bF;
                            const MF = KU(FF),
                              wF = FF => {
                                window.clearTimeout(AF.current), GF();
                                const {
                                  plan: LF,
                                  synth: yF
                                } = (0, QU.f)(FF);
                                yF && (rF.current = oU(yF, LF.blips, NF)), HF((FF => FF + 1))
                              },
                              aF = mU(FF, yF, ZF);
                            return (0, JF.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, JF.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, JF.jsxs)("div", {
                                  children: [(0, JF.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, JF.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, JF.jsx)(QF, {
                                  text: aF,
                                  label: "Copy code"
                                })]
                              }), (0, JF.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [DU.map((FF => (0, JF.jsx)("button", {
                                  type: "button",
                                  className: UF()("DocsVariantChip", {
                                    Active: MF === FF
                                  }),
                                  "aria-pressed": MF === FF,
                                  onClick: () => {
                                    (FF => {
                                      const yF = bU.h[FF];
                                      LF(yF), wF({
                                        ...bF,
                                        voice: yF
                                      })
                                    })(FF)
                                  },
                                  children: FF
                                }, FF))), !MF && (0, JF.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, JF.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, JF.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, JF.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, JF.jsx)(vU.d, {
                                      display: bF
                                    }, uF)
                                  }), (0, JF.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: FF => {
                                      FF.preventDefault(), wF(bF)
                                    },
                                    children: [(0, JF.jsx)("input", {
                                      value: yF,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: FF => {
                                        VF(FF.target.value)
                                      }
                                    }), (0, JF.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, JF.jsx)(eF, {
                                        name: "play"
                                      }), (0, JF.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, JF.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: WU.map((FF => (0, JF.jsx)("button", {
                                      type: "button",
                                      className: UF()("DocsVariantChip", {
                                        Active: yF === FF
                                      }),
                                      onClick: () => {
                                        var LF;
                                        VF(LF = FF), wF({
                                          ...bF,
                                          line: LF
                                        })
                                      },
                                      children: FF
                                    }, FF)))
                                  }), (0, JF.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, JF.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, JF.jsx)("input", {
                                      value: ZF,
                                      placeholder: "No name",
                                      onChange: FF => {
                                        pF(FF.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, JF.jsx)(IU, {
                                  synth: FF,
                                  onChange: yF => {
                                    const EF = {
                                      ...FF,
                                      ...yF
                                    };
                                    LF(EF);
                                    const VF = {
                                        ...bF,
                                        voice: EF
                                      },
                                      UF = performance.now();
                                    if (UF - CF.current >= zU) {
                                      CF.current = UF, GF();
                                      const FF = (0, QU.f)(VF).plan.blips[0];
                                      FF && (rF.current = oU((0, bU.i)(EF), [{
                                        ...FF,
                                        atMs: 0
                                      }], NF))
                                    }
                                    window.clearTimeout(AF.current), AF.current = window.setTimeout((() => {
                                      wF(vF.current)
                                    }), hU)
                                  }
                                })]
                              }), (0, JF.jsx)(PF, {
                                code: aF,
                                lang: "ts"
                              })]
                            })
                          }
                          var SU = yF(7844);
                          const lU = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            OU = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            jU = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${OU}`, "g"), SU.q],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, SU.q]
                            ];

                          function YU(FF) {
                            return `${FF.pageId}#${FF.anchor}`
                          }
                          let xU, TU, iU;

                          function dU(FF) {
                            const LF = (0, nF.h)(FF),
                              yF = new Set;
                            for (const [, , EF] of LF.matchAll(nF.c)) {
                              const FF = EF.startsWith("#") ? kL(EF) : null,
                                LF = FF ? YU({
                                  pageId: FF.page.id,
                                  anchor: FF.anchor
                                }) : null;
                              null !== LF && (xU || (xU = new Set(RL.flatMap((FF => GL(FF.layout) ? tL(FF).sections.map((LF => YU({
                                pageId: FF.id,
                                anchor: LF.heading.anchor
                              }))) : [])))), xU).has(LF) && yF.add(LF)
                            }
                            for (const [, , EF] of LF.matchAll(lU)) {
                              const FF = Fy(EF);
                              FF && yF.add(YU(FF))
                            }
                            return yF
                          }

                          function FZ(FF, LF) {
                            const yF = new Set,
                              EF = function(FF) {
                                return FF.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(FF);
                            for (const [, VF] of EF.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) yF.add(VF);
                            for (const [VF, UF] of jU)
                              for (const [, FF] of(0, SU.f)(EF, VF, UF)) LF.has(FF) && yF.add(FF);
                            return yF
                          }

                          function LZ(FF, LF, yF, EF) {
                            const VF = FF.get(LF);
                            VF ? !EF && VF.some((FF => FF.pageId === yF.pageId)) || VF.push(yF) : FF.set(LF, [yF])
                          }
                          const yZ = /^[A-Za-z_$][\w$]*$/;

                          function EZ(FF) {
                            return yZ.test(FF.name) ? FF.name : "options"
                          }

                          function VZ(FF, LF) {
                            const yF = FF.params.map(EZ).join(", ");
                            return LF ? `${FF.name} = (${yF}) => {\n\t\n}` : `api.${FF.name}(${yF})`
                          }

                          function UZ(FF) {
                            let {
                              method: LF,
                              isCallback: yF
                            } = FF;
                            return (0, JF.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, JF.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [yF ? (0, JF.jsxs)(JF.Fragment, {
                                  children: [(0, JF.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: LF.name
                                  }), (0, JF.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, JF.jsxs)(JF.Fragment, {
                                  children: [(0, JF.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, JF.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: LF.name
                                  }), (0, JF.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), LF.params.map(((FF, yF) => (0, JF.jsxs)(EF.Fragment, {
                                  children: [yF > 0 && (0, JF.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, JF.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${LF.name}-${EZ(FF)}`,
                                    children: FF.name
                                  })]
                                }, FF.name))), (0, JF.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: yF ? ") => " : ")"
                                }), yF && !LF.returns && (0, JF.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), LF.returns && LF.returns.type && (0, JF.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!yF && (0, JF.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, JF.jsx)(Gy, {
                                  type: LF.returns.type
                                })]
                              })]
                            })
                          }

                          function ZZ(FF) {
                            let {
                              title: LF,
                              references: yF
                            } = FF;
                            const VF = (0, EF.useContext)(yy);
                            return (0, JF.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, JF.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: LF
                              }), yF.map((FF => (0, JF.jsx)(ZF.d, {
                                to: nL(VF, gL(FF.pageId), FF.anchor),
                                children: FF.label
                              }, `${FF.pageId}#${FF.anchor}`)))]
                            })
                          }

                          function pZ(FF) {
                            var LF, yF;
                            let {
                              pageId: EF,
                              anchor: VF
                            } = FF;
                            const UF = YU({
                                pageId: EF,
                                anchor: VF
                              }),
                              ZF = null !== (LF = function() {
                                if (!iU) {
                                  iU = new Map;
                                  const EF = new Set(RL.filter((FF => "callbacks" === FF.layout)).flatMap((FF => tL(FF).sections.map((FF => FF.heading.text)))));
                                  for (const VF of RL)
                                    if (("article" === VF.layout || "snippets" === VF.layout) && "codeApi" === VF.section)
                                      for (const UF of (0, nF.t)(tL(VF)))
                                        for (const {
                                            code: ZF
                                          }
                                          of(0, nF.i)(UF.blocks))
                                          for (const pF of FZ(ZF, EF)) {
                                            const EF = dL().get(pF);
                                            if (EF) {
                                              var FF, LF, yF;
                                              const ZF = {
                                                pageId: VF.id,
                                                anchor: null !== (FF = null === (LF = UF.heading) || void 0 === LF ? void 0 : LF.anchor) && void 0 !== FF ? FF : "",
                                                label: null !== (yF = VF.navTitle) && void 0 !== yF ? yF : VF.title
                                              };
                                              LZ(iU, YU(EF), ZF, !1)
                                            }
                                          }
                                }
                                return iU
                              }().get(UF)) && void 0 !== LF ? LF : [],
                              pF = null !== (yF = function() {
                                if (!TU) {
                                  TU = new Map;
                                  const FF = gL("changelog");
                                  for (const LF of tL(FF).sections) {
                                    const yF = new Set(LF.blocks.flatMap((FF => [...dU(FF)])));
                                    for (const EF of yF) {
                                      const yF = {
                                        pageId: FF.id,
                                        anchor: LF.heading.anchor,
                                        label: LF.heading.text
                                      };
                                      LZ(TU, EF, yF, !0)
                                    }
                                  }
                                }
                                return TU
                              }().get(UF)) && void 0 !== yF ? yF : [];
                            return 0 === ZF.length && 0 === pF.length ? null : (0, JF.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [ZF.length > 0 && (0, JF.jsx)(ZZ, {
                                title: "Used in",
                                references: ZF
                              }), pF.length > 0 && (0, JF.jsx)(ZZ, {
                                title: "Changelog",
                                references: pF
                              })]
                            })
                          }

                          function uZ(FF) {
                            let {
                              method: LF,
                              pageId: yF,
                              anchor: EF,
                              isCallback: VF
                            } = FF;
                            const UF = VF ? void 0 : YL().get(LF.name),
                              ZF = LF.description.length > 0 || null === UF || void 0 === UF || !UF.description ? LF.description : (0, nF.y)(UF.description);
                            return (0, JF.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, JF.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, JF.jsx)(dy, {
                                  level: 2,
                                  text: LF.name,
                                  anchor: EF,
                                  className: "DocsCardTitle"
                                }), (0, JF.jsx)(QF, {
                                  text: VZ(LF, VF),
                                  label: VF ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, JF.jsx)(UZ, {
                                method: LF,
                                isCallback: VF
                              }), UF && null !== UF.deprecation && (0, JF.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, JF.jsx)("strong", {
                                  children: "Deprecated"
                                }), UF.deprecation && (0, JF.jsxs)(JF.Fragment, {
                                  children: [": ", (0, JF.jsx)(Ay, {
                                    text: (pF = UF.deprecation, (0, SU.A)(pF, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, SU.m)("`\\w"), (FF => {
                                      let [LF] = FF;
                                      return dL().has(LF) ? `\`${LF}\`` : LF
                                    })))
                                  })]
                                })]
                              }), ZF.length > 0 && (0, JF.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, JF.jsx)(EE, {
                                  blocks: ZF
                                })
                              }), LF.params.length > 0 && (0, JF.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, JF.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, JF.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: LF.params.map((FF => (0, JF.jsxs)("div", {
                                    id: `${LF.name}-${EZ(FF)}`,
                                    className: "DocsParam",
                                    children: [(0, JF.jsxs)("dt", {
                                      children: [(0, JF.jsx)("code", {
                                        className: "DocsParamName",
                                        children: FF.name
                                      }), (0, JF.jsx)(Gy, {
                                        type: FF.type
                                      })]
                                    }), FF.description && (0, JF.jsx)("dd", {
                                      children: (0, JF.jsx)(Ay, {
                                        text: FF.description
                                      })
                                    })]
                                  }, FF.name)))
                                })]
                              }), LF.returns && (LF.returns.type || LF.returns.description.length > 0) && (0, JF.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, JF.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, JF.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [LF.returns.type && (0, JF.jsx)(Gy, {
                                    type: LF.returns.type
                                  }), LF.returns.description.length > 0 && (0, JF.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, JF.jsx)(EE, {
                                      blocks: LF.returns.description
                                    })
                                  })]
                                })]
                              }), (0, JF.jsx)(pZ, {
                                pageId: yF,
                                anchor: EF
                              })]
                            });
                            var pF
                          }

                          function HZ(FF) {
                            var LF;
                            return null !== FF.defaultValue && "undefined" !== FF.defaultValue ? FF.defaultValue : null !== (LF = FF.example) && void 0 !== LF ? LF : "value"
                          }

                          function NZ(FF) {
                            let {
                              setting: LF,
                              pageId: yF,
                              anchor: EF,
                              setterSnippet: VF
                            } = FF;
                            const UF = null === LF.defaultValue ? null : py(LF.defaultValue);
                            return (0, JF.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, JF.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, JF.jsx)(dy, {
                                  level: 2,
                                  text: LF.name,
                                  anchor: EF,
                                  className: "DocsCardTitle"
                                }), (0, JF.jsx)(QF, {
                                  text: VF(LF.name, HZ(LF)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, JF.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, JF.jsxs)("div", {
                                  children: [(0, JF.jsx)("dt", {
                                    children: "Type"
                                  }), (0, JF.jsx)("dd", {
                                    children: (0, JF.jsx)(Gy, {
                                      type: LF.type
                                    })
                                  })]
                                }), null !== LF.defaultValue && (0, JF.jsxs)("div", {
                                  children: [(0, JF.jsx)("dt", {
                                    children: "Default"
                                  }), (0, JF.jsx)("dd", {
                                    children: (0, JF.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [UF && (0, JF.jsx)(uy, {
                                        colour: UF
                                      }), LF.defaultValue]
                                    })
                                  })]
                                }), null !== LF.example && (0, JF.jsxs)("div", {
                                  children: [(0, JF.jsx)("dt", {
                                    children: "Example"
                                  }), (0, JF.jsx)("dd", {
                                    children: (0, JF.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: LF.example
                                    })
                                  })]
                                })]
                              }), LF.description.length > 0 && (0, JF.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, JF.jsx)(EE, {
                                  blocks: LF.description
                                })
                              }), (0, JF.jsx)(pZ, {
                                pageId: yF,
                                anchor: EF
                              })]
                            })
                          }

                          function rZ(FF) {
                            let {
                              section: LF
                            } = FF;
                            return (0, JF.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, JF.jsx)(dy, {
                                level: 2,
                                text: LF.heading.text,
                                anchor: LF.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, JF.jsx)("div", {
                                className: "DocsProse",
                                children: (0, JF.jsx)(EE, {
                                  blocks: LF.blocks
                                })
                              })]
                            })
                          }

                          function AZ(FF) {
                            let {
                              section: LF
                            } = FF;
                            return (0, JF.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, JF.jsx)(dy, {
                                level: LF.heading.level,
                                text: LF.heading.text,
                                anchor: LF.heading.anchor
                              }), (0, JF.jsx)(EE, {
                                blocks: LF.blocks
                              })]
                            })
                          }
                          var CZ = yF(2389);

                          function JZ(FF) {
                            let {
                              action: LF,
                              detail: yF
                            } = FF;
                            return (0, JF.jsxs)("div", {
                              className: "DocsActionRow",
                              children: [LF, (0, JF.jsx)("span", {
                                className: "DocsActionDetail",
                                children: yF
                              })]
                            })
                          }

                          function GZ(FF) {
                            let {
                              label: LF,
                              fileName: yF,
                              detail: EF,
                              blob: VF
                            } = FF;
                            return (0, JF.jsx)(JZ, {
                              action: (0, JF.jsxs)("button", {
                                type: "button",
                                className: "DocsActionButton",
                                onClick: () => {
                                  (0, CZ.b)(VF(), yF)
                                },
                                "aria-label": `Download ${yF}`,
                                children: [(0, JF.jsx)(eF, {
                                  name: "layers"
                                }), (0, JF.jsx)("span", {
                                  children: LF
                                })]
                              }),
                              detail: (0, JF.jsxs)(JF.Fragment, {
                                children: [(0, JF.jsx)("code", {
                                  className: "DocsInlineCode",
                                  children: yF
                                }), EF && (0, JF.jsx)("span", {
                                  children: EF
                                })]
                              })
                            })
                          }

                          function eZ(FF) {
                            let {
                              title: LF,
                              downloads: yF
                            } = FF;
                            return (0, JF.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, JF.jsx)(dy, {
                                level: 2,
                                text: LF,
                                anchor: (0, nF.p)(LF)
                              }), yF.map((FF => (0, JF.jsx)(GZ, {
                                label: FF.name,
                                fileName: FF.fileName,
                                detail: FF.detail,
                                blob: FF.blob
                              }, FF.fileName)))]
                            })
                          }

                          function bZ() {
                            const [FF, LF] = (0, EF.useState)(null), [VF, UF] = (0, EF.useState)(!1);
                            return (0, EF.useEffect)((() => {
                              let FF = !1;
                              return yF.e(169).then((() => yF(43131))).then((yF => {
                                const EF = yF.getShaderKitDownloads();
                                FF || LF(EF)
                              })).catch((LF => {
                                console.error("Could not load the shader pack downloads", LF), FF || UF(!0)
                              })), () => {
                                FF = !0
                              }
                            }), []), VF ? (0, JF.jsx)("p", {
                              className: "DocsEmpty",
                              children: "The downloads couldn't load. Reload the page to try again."
                            }) : FF ? (0, JF.jsxs)("div", {
                              className: "DocsSections Layout-article",
                              children: [(0, JF.jsx)(eZ, {
                                title: "Packs",
                                downloads: FF.packs
                              }), (0, JF.jsx)(eZ, {
                                title: "Presets",
                                downloads: FF.presets
                              }), (0, JF.jsx)(eZ, {
                                title: "API files",
                                downloads: FF.apiFiles
                              })]
                            }) : (0, JF.jsx)("p", {
                              className: "DocsEmpty",
                              children: "Loading the downloads\u2026"
                            })
                          }
                          var vZ = yF(7848);

                          function QZ() {
                            return (0, JF.jsx)(JZ, {
                              action: (0, JF.jsxs)(ZF.d, {
                                className: "DocsActionButton",
                                to: vZ._,
                                children: [(0, JF.jsx)(eF, {
                                  name: "sparkle"
                                }), (0, JF.jsx)("span", {
                                  children: "Browse Shader Packs"
                                })]
                              }),
                              detail: "Try the packs other players have made."
                            })
                          }

                          function MZ() {
                            const FF = SF(),
                              LF = (0, pV.d)(),
                              [yF, VF] = (0, EF.useState)(QV),
                              ZF = (0, EF.useMemo)((() => FF.map((FF => FF.name))), [FF]),
                              {
                                filter: pF,
                                setFilter: uF,
                                targetName: HF
                              } = vV(ZF, lF),
                              NF = pF.trim().toLowerCase(),
                              rF = (0, EF.useMemo)((() => NF ? FF.filter((FF => [FF.name, FF.file, FF.blocks].some((FF => FF.toLowerCase().includes(NF))))) : FF), [FF, NF]);
                            return (0, JF.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [(0, JF.jsx)(GZ, {
                                label: "Texture list",
                                fileName: "BLOCK_TEXTURES.md",
                                detail: "Every name below, its file and its blocks, as a table",
                                blob: () => new Blob([hF], {
                                  type: "text/markdown"
                                })
                              }), (0, JF.jsx)(HE, {
                                className: "DocsFilterBar",
                                value: pF,
                                placeholder: `Search ${FF.length} textures or the blocks using them\u2026`,
                                label: "Search textures",
                                onChange: FF => {
                                  uF(FF), VF(QV)
                                },
                                count: NF ? {
                                  visible: rF.length,
                                  total: FF.length
                                } : null
                              }), (0, JF.jsx)("div", {
                                className: "DocsCatalogueGrid DocsTextureGrid",
                                children: rF.slice(0, yF).map((FF => {
                                  var yF;
                                  const EF = null !== (yF = null === LF || void 0 === LF ? void 0 : LF.getBlockTextureUrl(FF.file)) && void 0 !== yF ? yF : null;
                                  return (0, JF.jsxs)("div", {
                                    id: lF(FF.name),
                                    className: UF()("DocsCatalogueTile", {
                                      Linked: FF.name === HF
                                    }),
                                    children: [(0, JF.jsx)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: EF && (0, JF.jsx)(wV, {
                                        src: EF
                                      })
                                    }), (0, JF.jsxs)("span", {
                                      className: "DocsCatalogueName",
                                      title: FF.name,
                                      children: [(0, JF.jsx)("span", {
                                        className: "DocsTexturePrefix",
                                        children: zF
                                      }), FF.name.slice(zF.length)]
                                    }), (0, JF.jsxs)("span", {
                                      className: "DocsTextureFile",
                                      children: [FF.file, FF.frames && ` (${FF.frames})`]
                                    }), FF.blocks && (0, JF.jsx)("span", {
                                      className: "DocsTextureBlocks",
                                      children: FF.blocks
                                    }), (0, JF.jsx)(QF, {
                                      text: FF.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, FF.name)
                                }))
                              }), rF.length > yF && (0, JF.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  VF(rF.length)
                                },
                                children: ["Show all ", rF.length]
                              }), 0 === rF.length && (0, JF.jsx)("p", {
                                className: "DocsEmpty",
                                children: "No textures match."
                              })]
                            })
                          }

                          function wZ(FF) {
                            let {
                              section: LF,
                              query: yF
                            } = FF;
                            const {
                              intro: EF
                            } = EL(LF);
                            return (0, JF.jsxs)("section", {
                              className: "DocsWgslGroup",
                              children: [(0, JF.jsxs)("div", {
                                className: "DocsProse DocsArticleSection",
                                children: [(0, JF.jsx)(dy, {
                                  level: LF.heading.level,
                                  text: LF.heading.text,
                                  anchor: LF.heading.anchor
                                }), (!yF || VL("", EF, yF)) && (0, JF.jsx)(EE, {
                                  blocks: EF
                                })]
                              }), UL(LF, yF).map((FF => (0, JF.jsxs)("article", {
                                className: "DocsCard DocsWgslCard",
                                children: [(0, JF.jsx)(dy, {
                                  level: 3,
                                  text: FF.heading.text,
                                  anchor: FF.heading.anchor,
                                  className: "DocsCardTitle"
                                }), (0, JF.jsx)("div", {
                                  className: "DocsProse DocsCardBody",
                                  children: (0, JF.jsx)(EE, {
                                    blocks: FF.blocks
                                  })
                                })]
                              }, FF.heading.anchor)))]
                            })
                          }
                          const aZ = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections",
                            wgsl: "entries"
                          };

                          function RZ(FF) {
                            var LF, yF;
                            return null !== (LF = null === (yF = FF.cardKind) || void 0 === yF ? void 0 : yF.many) && void 0 !== LF ? LF : aZ[FF.layout]
                          }

                          function qZ(FF, LF, yF) {
                            return "wgsl" !== FF.layout ? LF.length : LF.reduce(((FF, LF) => FF + UL(LF, yF).length), 0)
                          }

                          function gZ(FF) {
                            let {
                              page: LF,
                              section: yF,
                              query: EF
                            } = FF;
                            if ("wgsl" === LF.layout) return (0, JF.jsx)(wZ, {
                              section: yF,
                              query: EF
                            });
                            if ("methods" === LF.layout || "callbacks" === LF.layout) return (0, JF.jsx)(uZ, {
                              method: CE(yF),
                              pageId: LF.id,
                              anchor: yF.heading.anchor,
                              isCallback: "callbacks" === LF.layout
                            });
                            if ("settings" === LF.layout) {
                              const FF = function(FF) {
                                const LF = {
                                  name: FF.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const EF of FF.blocks) {
                                  var yF;
                                  if (AE(EF)) continue;
                                  const FF = "paragraph" === EF.kind ? EF.text.match(JE) : null;
                                  if (!FF) {
                                    LF.description.push(EF);
                                    continue
                                  }
                                  const VF = null !== (yF = rE(FF[2])) && void 0 !== yF ? yF : FF[2];
                                  "Type" === FF[1] ? LF.type = VF : "Default" === FF[1] ? LF.defaultValue = VF : "" !== VF && (LF.example = VF)
                                }
                                return LF.type ? LF : null
                              }(yF);
                              if (FF) return (0, JF.jsx)(NZ, {
                                setting: FF,
                                pageId: LF.id,
                                anchor: yF.heading.anchor,
                                setterSnippet: LF.setterSnippet
                              })
                            }
                            return "snippets" === LF.layout ? (0, JF.jsx)(rZ, {
                              section: yF
                            }) : "changelog" === LF.layout ? (0, JF.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, JF.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, JF.jsx)(dy, {
                                  level: 2,
                                  text: yF.heading.text,
                                  anchor: yF.heading.anchor
                                })
                              }), (0, JF.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, JF.jsx)(EE, {
                                  blocks: GE(yF.blocks)
                                })
                              })]
                            }) : LF.gallery ? (0, JF.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, JF.jsx)(dy, {
                                level: yF.heading.level,
                                text: yF.heading.text,
                                anchor: yF.heading.anchor
                              }), (0, JF.jsx)(GV, {
                                kind: LF.gallery,
                                content: tL(LF),
                                blocks: yF.blocks
                              })]
                            }) : (0, JF.jsx)(AZ, {
                              section: yF
                            })
                          }

                          function fZ(FF) {
                            var LF, yF, VF;
                            let {
                              page: UF,
                              onTocChange: ZF
                            } = FF;
                            const pF = tL(UF),
                              [uF, HF] = (0, EF.useState)(""),
                              NF = "article" !== UF.layout,
                              rF = ZE(UF.gallery) ? UF.gallery : null,
                              AF = null !== rF,
                              CF = uF.trim().toLowerCase(),
                              GF = (0, EF.useRef)(null),
                              eF = (0, EF.useCallback)((FF => {
                                var LF;
                                null === (LF = GF.current) || void 0 === LF || LF.preview(FF)
                              }), []),
                              bF = (0, EF.useMemo)((() => {
                                if (!UF.hasParticlePlayground) return [];
                                const FF = QE(pF.intro).find((FF => "names" === FF.kind && !FF.names.some((FF => null !== XE(FF.name)))));
                                return "names" === (null === FF || void 0 === FF ? void 0 : FF.kind) ? FF.names.map((FF => FF.name)) : []
                              }), [UF, pF]),
                              vF = (0, EF.useMemo)((() => {
                                if (!UF.hasTextPlayground) return [];
                                const FF = pF.sections.flatMap((FF => FF.blocks.flatMap((FF => {
                                  var LF;
                                  return (null !== (LF = vE(FF)) && void 0 !== LF ? LF : []).flatMap((FF => Xy(FF.name) ? [FF.name] : []))
                                }))));
                                return [...new Set(FF)]
                              }), [UF, pF]),
                              QF = (0, EF.useMemo)((() => CF ? pF.sections.filter((FF => VL(FF.heading.text, FF.blocks, CF))) : pF.sections), [pF, CF]),
                              MF = (0, EF.useMemo)((() => function(FF, LF) {
                                let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
                                return FF.hasTextureCatalogue ? [] : "wgsl" === FF.layout ? LF.flatMap((FF => {
                                  const LF = UL(FF, yF).map((FF => ({
                                    anchor: FF.heading.anchor,
                                    text: FF.heading.text,
                                    level: 3
                                  })));
                                  return [{
                                    anchor: FF.heading.anchor,
                                    text: FF.heading.text,
                                    level: 2
                                  }, ...LF]
                                })) : "article" !== FF.layout ? LF.map((FF => ({
                                  anchor: FF.heading.anchor,
                                  text: FF.heading.text,
                                  level: 2
                                }))) : LF.flatMap((FF => {
                                  const LF = FF.blocks.flatMap((FF => "heading" === FF.kind && 3 === FF.level ? [{
                                    anchor: FF.anchor,
                                    text: FF.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: FF.heading.anchor,
                                    text: FF.heading.text,
                                    level: 2
                                  }, ...LF]
                                }))
                              }(UF, QF, CF)), [UF, QF, CF]),
                              wF = qZ(UF, pF.sections, ""),
                              aF = null !== (LF = UF.childPageIds) && void 0 !== LF ? LF : UF.cardPageIds;
                            return (0, EF.useEffect)((() => {
                              ZF(MF)
                            }), [MF, ZF]), (0, JF.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, JF.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, JF.jsxs)("h1", {
                                  className: "DocsPageTitle",
                                  children: [pF.title || UF.title, UF.badge && (0, JF.jsx)(My, {
                                    label: UF.badge.label,
                                    isTitle: !0
                                  })]
                                }), (0, JF.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: null !== (yF = null === (VF = UF.badge) || void 0 === VF ? void 0 : VF.note) && void 0 !== yF ? yF : UF.summary
                                }), (0, JF.jsx)(BV, {
                                  page: UF
                                }), NF && (0, JF.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, JF.jsxs)("span", {
                                    children: [(0, JF.jsx)("strong", {
                                      children: wF
                                    }), " ", RZ(UF)]
                                  })
                                })]
                              }), "" === UF.slug && (0, JF.jsx)(bV, {}), rF && (0, JF.jsx)(aV, {
                                kind: rF
                              }, rF), UF.hasParticlePlayground && (0, JF.jsx)(FU, {
                                ref: GF,
                                textures: bF
                              }), !AF && pF.intro.length > 0 && (0, JF.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: UF.gallery ? (0, JF.jsx)(uV.Provider, {
                                  value: UF.hasParticlePlayground ? eF : null,
                                  children: (0, JF.jsx)(GV, {
                                    kind: UF.gallery,
                                    content: pF,
                                    blocks: pF.intro
                                  })
                                }) : (0, JF.jsx)(EE, {
                                  blocks: GE(pF.intro)
                                })
                              }), UF.hasShaderPackBrowse && (0, JF.jsx)(QZ, {}), UF.hasTextPlayground && (0, JF.jsx)(eU, {
                                fontAwesomeIcons: vF
                              }), UF.hasVoicePlayground && (0, JF.jsx)(sU, {}), aF && (0, JF.jsx)(bV, {
                                cards: aF.map((FF => ({
                                  pageId: FF
                                }))),
                                label: UF.title
                              }), UF.hasTextureCatalogue && (0, JF.jsx)(MZ, {}), UF.hasShaderDownloads && (0, JF.jsx)(bZ, {}), NF && (0, JF.jsx)(HE, {
                                className: "DocsFilterBar",
                                value: uF,
                                placeholder: `Filter ${wF} ${RZ(UF)}\u2026`,
                                label: `Filter ${RZ(UF)}`,
                                onChange: HF,
                                count: CF ? {
                                  visible: qZ(UF, QF, CF),
                                  total: wF
                                } : null
                              }), !AF && !UF.hasTextureCatalogue && (0, JF.jsxs)("div", {
                                className: `DocsSections Layout-${UF.layout}`,
                                children: [QF.map((FF => (0, JF.jsx)(gZ, {
                                  page: UF,
                                  section: FF,
                                  query: CF
                                }, FF.heading.anchor))), CF && 0 === QF.length && (0, JF.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", RZ(UF), " match \u201c", uF, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const tZ = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function XZ(FF) {
                            let {
                              entry: LF,
                              isActive: yF,
                              onNavigate: EF,
                              label: VF,
                              children: ZF
                            } = FF;
                            return (0, JF.jsx)("a", {
                              href: `#${LF.anchor}`,
                              "aria-label": VF,
                              className: UF()(`Level${LF.level}`, {
                                Active: yF
                              }),
                              "aria-current": yF ? "location" : void 0,
                              onClick: FF => {
                                FF.preventDefault(), EF(LF.anchor)
                              },
                              children: ZF
                            })
                          }

                          function kZ(FF) {
                            let {
                              toc: LF,
                              activeAnchor: yF,
                              onNavigate: VF
                            } = FF;
                            const ZF = Math.max(0, LF.findIndex((FF => FF.anchor === yF))),
                              pF = (0, EF.useRef)(null),
                              uF = (0, EF.useRef)(!1);
                            (0, EF.useEffect)((() => {
                              var FF, yF;
                              const EF = null === (FF = pF.current) || void 0 === FF ? void 0 : FF.closest(".DocsToc"),
                                VF = null === (yF = pF.current) || void 0 === yF ? void 0 : yF.querySelector(".DocsTimelineNotch.Active");
                              if (!EF || !VF) return;
                              let UF = 0;
                              if (ZF === LF.length - 1) UF = EF.scrollHeight;
                              else if (ZF > 0) {
                                const FF = EF.getBoundingClientRect(),
                                  LF = VF.getBoundingClientRect();
                                UF = EF.scrollTop + LF.top + LF.height / 2 - (FF.top + EF.clientHeight / 2)
                              }
                              EF.scrollTo({
                                top: UF,
                                behavior: uF.current ? "smooth" : "auto"
                              }), uF.current = !0
                            }), [ZF, LF.length]);
                            const HF = [];
                            return LF.forEach(((FF, LF) => {
                              var yF, EF, VF;
                              const UF = function(FF) {
                                  const LF = FF.trim().match(tZ);
                                  return LF ? {
                                    day: LF[1],
                                    month: `${LF[2]} ${LF[3]}`
                                  } : null
                                }(FF.text),
                                ZF = null !== (yF = null === UF || void 0 === UF ? void 0 : UF.month) && void 0 !== yF ? yF : null;
                              null !== ZF && (null === (EF = HF.at(-1)) || void 0 === EF ? void 0 : EF.month) === ZF || HF.push({
                                month: ZF,
                                entries: []
                              }), HF.at(-1).entries.push({
                                entry: FF,
                                day: null !== (VF = null === UF || void 0 === UF ? void 0 : UF.day) && void 0 !== VF ? VF : null,
                                index: LF
                              })
                            })), (0, JF.jsx)("ol", {
                              ref: pF,
                              className: "DocsTimeline",
                              children: HF.map((FF => {
                                let {
                                  month: LF,
                                  entries: yF
                                } = FF;
                                return (0, JF.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [LF && (0, JF.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: LF
                                  }), (0, JF.jsx)("ol", {
                                    children: yF.map((FF => {
                                      let {
                                        entry: LF,
                                        day: yF,
                                        index: EF
                                      } = FF;
                                      return (0, JF.jsx)("li", {
                                        className: UF()("DocsTimelineNotch", {
                                          Passed: EF < ZF,
                                          Active: EF === ZF
                                        }),
                                        children: (0, JF.jsx)(XZ, {
                                          entry: LF,
                                          isActive: EF === ZF,
                                          onNavigate: VF,
                                          label: LF.text,
                                          children: (0, JF.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== yF && void 0 !== yF ? yF : LF.text
                                          })
                                        })
                                      }, LF.anchor)
                                    }))
                                  })]
                                }, yF[0].entry.anchor)
                              }))
                            })
                          }

                          function PZ(FF) {
                            let {
                              isChangelog: LF,
                              toc: yF,
                              activeAnchor: EF,
                              onNavigate: VF
                            } = FF;
                            return 0 === yF.length ? null : (0, JF.jsxs)(JF.Fragment, {
                              children: [(0, JF.jsx)("div", {
                                className: "DocsTocTitle",
                                children: LF ? "Updates" : "On this page"
                              }), LF ? (0, JF.jsx)(kZ, {
                                toc: yF,
                                activeAnchor: EF,
                                onNavigate: VF
                              }) : (0, JF.jsx)("ul", {
                                children: yF.map((FF => (0, JF.jsx)("li", {
                                  children: (0, JF.jsx)(XZ, {
                                    entry: FF,
                                    isActive: FF.anchor === EF,
                                    onNavigate: VF,
                                    children: FF.text.replace(/`/g, "")
                                  })
                                }, FF.anchor)))
                              })]
                            })
                          }
                          const nZ = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section",
                              wgsl: "Section"
                            },
                            IZ = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            DZ = 20,
                            WZ = 10,
                            KZ = 40,
                            cZ = 120,
                            mZ = new Map;

                          function hZ(FF) {
                            if (FF.hasTextureCatalogue) return SF().map((LF => ({
                              page: FF,
                              anchor: lF(LF.name),
                              title: LF.name,
                              kind: "Texture",
                              text: LF.blocks,
                              listedUnder: FF.title
                            })));
                            const LF = FF.gallery;
                            if (!LF) return [];
                            if (ZE(LF)) return function(FF) {
                              return uE(FF).entries.map((FF => FF.name))
                            }(LF).map((yF => ({
                              page: FF,
                              anchor: wE(LF, yF),
                              title: yF,
                              kind: IZ[LF],
                              text: "",
                              listedUnder: FF.title
                            })));
                            const yF = tL(FF);
                            return (0, nF.t)(yF).flatMap((EF => {
                              const VF = EF.heading ? `${FF.title} \u203a ${EF.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : FF.title;
                              return RE(LF, yF, EF.blocks).flatMap((yF => "names" !== yF.kind ? [] : yF.names.map((EF => {
                                const UF = yF.isSongs ? "Song" : IZ[LF];
                                return {
                                  page: FF,
                                  anchor: EF.anchor,
                                  title: EF.name,
                                  kind: UF,
                                  text: "",
                                  listedUnder: VF
                                }
                              }))))
                            }))
                          }

                          function zZ(FF) {
                            return FF.filter((FF => "paragraph" === FF.kind)).map(nF.h).join(" ").replace(/[`*]/g, "")
                          }

                          function BZ(FF) {
                            return tL(FF).sections.flatMap((LF => EL(LF).cards.map((LF => {
                              var yF, EF;
                              return {
                                page: FF,
                                anchor: LF.heading.anchor,
                                title: LF.heading.text,
                                kind: null !== (yF = null === (EF = FF.cardKind) || void 0 === EF ? void 0 : EF.one) && void 0 !== yF ? yF : "Section",
                                text: zZ(LF.blocks)
                              }
                            }))))
                          }

                          function oZ(FF, LF, yF) {
                            const EF = FF.title.toLowerCase();
                            let VF = 0;
                            if (EF === LF) VF = 100;
                            else if (EF.startsWith(LF)) VF = 80;
                            else if (EF.includes(LF)) VF = 60;
                            else if (yF.every((FF => EF.includes(FF)))) VF = 45;
                            else {
                              if (!FF.text.toLowerCase().includes(LF)) return 0;
                              VF = 20
                            }
                            return VF - Math.min(EF.length / 10, 9) + ("Page" === FF.kind ? 8 : "Method" === FF.kind ? 3 : 0) - (FF.listedUnder ? DZ : 0)
                          }

                          function sZ(FF, LF) {
                            const yF = FF.toLowerCase().indexOf(LF),
                              EF = Math.max(0, yF - cZ / 3);
                            return `${EF>0?"\u2026":""}${FF.slice(EF,EF+cZ)}${EF+cZ<FF.length?"\u2026":""}`
                          }

                          function SZ(FF) {
                            let {
                              text: LF,
                              query: yF
                            } = FF;
                            const EF = yF ? LF.toLowerCase().indexOf(yF) : -1;
                            return -1 === EF ? (0, JF.jsx)(JF.Fragment, {
                              children: LF
                            }) : (0, JF.jsxs)(JF.Fragment, {
                              children: [LF.slice(0, EF), (0, JF.jsx)("mark", {
                                children: LF.slice(EF, EF + yF.length)
                              }), LF.slice(EF + yF.length)]
                            })
                          }

                          function lZ(FF) {
                            let {
                              basePath: LF,
                              section: yF,
                              onClose: VF
                            } = FF;
                            const ZF = (0, pF.m)(),
                              [uF, HF] = (0, EF.useState)(""),
                              [NF, rF] = (0, EF.useState)(0),
                              AF = (0, EF.useRef)(null),
                              CF = (0, EF.useRef)(null),
                              GF = uF.trim().toLowerCase(),
                              bF = (0, EF.useMemo)((() => {
                                const FF = function(FF) {
                                  let LF = mZ.get(FF);
                                  LF || (LF = RL.filter((LF => LF.section === FF)).flatMap((FF => {
                                    const LF = tL(FF),
                                      yF = {
                                        page: FF,
                                        anchor: "",
                                        title: FF.title,
                                        kind: "Page",
                                        text: FF.summary
                                      };
                                    if (FF.hasTextureCatalogue) return [yF, ...hZ(FF)];
                                    if ("wgsl" === FF.layout) return [yF, ...LF.sections.map((LF => ({
                                      page: FF,
                                      anchor: LF.heading.anchor,
                                      title: LF.heading.text,
                                      kind: "Section",
                                      text: ""
                                    }))), ...BZ(FF)];
                                    const EF = LF.sections.flatMap((LF => {
                                      const yF = {
                                          page: FF,
                                          anchor: LF.heading.anchor,
                                          title: LF.heading.text.replace(/`/g, ""),
                                          kind: nZ[FF.layout],
                                          text: zZ(LF.blocks)
                                        },
                                        EF = LF.blocks.flatMap((LF => "article" === FF.layout && "heading" === LF.kind && 3 === LF.level ? [{
                                          page: FF,
                                          anchor: LF.anchor,
                                          title: LF.text.replace(/`/g, ""),
                                          kind: "Section",
                                          text: yF.title
                                        }] : []));
                                      return [yF, ...EF]
                                    }));
                                    return [yF, ...EF, ...hZ(FF)]
                                  })), mZ.set(FF, LF));
                                  return LF
                                }(yF);
                                if (!GF) return FF.filter((FF => "Page" === FF.kind));
                                const LF = GF.split(/\s+/);
                                let EF = 0;
                                return FF.map((FF => ({
                                  entry: FF,
                                  score: oZ(FF, GF, LF)
                                }))).filter((FF => FF.score > 0)).sort(((FF, LF) => LF.score - FF.score)).filter((FF => !FF.entry.listedUnder || (EF++, EF <= WZ))).slice(0, KZ).map((FF => FF.entry))
                              }), [GF, yF]);
                            (0, EF.useEffect)((() => {
                              rF(0)
                            }), [GF]), (0, EF.useEffect)((() => {
                              const FF = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === FF || void 0 === FF || FF.focus()
                              }
                            }), []), (0, EF.useEffect)((() => {
                              var FF, LF;
                              null === (FF = AF.current) || void 0 === FF || null === (LF = FF.querySelector(".Active")) || void 0 === LF || LF.scrollIntoView({
                                block: "nearest"
                              })
                            }), [NF]);
                            const vF = FF => {
                              ZF(nL(LF, FF.page, FF.anchor)), VF()
                            };
                            return (0, JF.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: FF => {
                                FF.target === FF.currentTarget && VF()
                              },
                              children: (0, JF.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: FF => {
                                  FF.target !== CF.current && FF.preventDefault()
                                },
                                onKeyDown: FF => {
                                  if ("Escape" === FF.key) VF();
                                  else if ("Tab" === FF.key) {
                                    var LF;
                                    FF.preventDefault(), null === (LF = CF.current) || void 0 === LF || LF.focus()
                                  }
                                },
                                children: [(0, JF.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, JF.jsx)(eF, {
                                    name: "magnifying-glass"
                                  }), (0, JF.jsx)("input", {
                                    ref: CF,
                                    autoFocus: !0,
                                    value: uF,
                                    placeholder: cV[yF].searchPlaceholder,
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": bF.length > 0 ? `DocsSearchResult-${NF}` : void 0,
                                    onChange: FF => {
                                      HF(FF.target.value)
                                    },
                                    onKeyDown: FF => {
                                      if ("ArrowDown" === FF.key || "ArrowUp" === FF.key) {
                                        FF.preventDefault();
                                        const LF = "ArrowDown" === FF.key ? 1 : -1;
                                        rF((NF + LF + bF.length) % Math.max(bF.length, 1))
                                      } else "Enter" === FF.key && bF[NF] && vF(bF[NF])
                                    }
                                  }), (0, JF.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, JF.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: AF,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!GF && (0, JF.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), bF.map(((FF, LF) => {
                                    var yF;
                                    return (0, JF.jsxs)("li", {
                                      id: `DocsSearchResult-${LF}`,
                                      role: "option",
                                      "aria-selected": LF === NF,
                                      className: UF()("DocsSearchResult", {
                                        Active: LF === NF
                                      }),
                                      onMouseMove: () => {
                                        rF(LF)
                                      },
                                      onClick: () => {
                                        vF(FF)
                                      },
                                      children: [(0, JF.jsx)(eF, {
                                        name: FF.page.icon
                                      }), (0, JF.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, JF.jsxs)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: [(0, JF.jsx)(SZ, {
                                            text: FF.title,
                                            query: GF
                                          }), "Page" === FF.kind && FF.page.badge && (0, JF.jsx)(My, {
                                            label: FF.page.badge.label
                                          })]
                                        }), FF.text && (0, JF.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, JF.jsx)(SZ, {
                                            text: sZ(FF.text, GF),
                                            query: GF
                                          })
                                        })]
                                      }), (0, JF.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === FF.kind ? "Page" : null !== (yF = FF.listedUnder) && void 0 !== yF ? yF : `${FF.kind} \xb7 ${FF.page.title}`
                                      })]
                                    }, `${FF.page.id}#${FF.anchor}`)
                                  })), GF && 0 === bF.length && (0, JF.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", uF, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function OZ(FF, LF) {
                            if (LF < 10) return `${FF.toFixed(1)}s`;
                            const yF = Math.floor(FF);
                            return `${Math.floor(yF/60)}:${String(yF%60).padStart(2,"0")}`
                          }

                          function jZ() {
                            const FF = FV((FF => FF.track)),
                              LF = FV((FF => FF.volume)),
                              [yF, VF] = (0, EF.useState)(0),
                              ZF = (0, EF.useRef)(SE);
                            if ((0, EF.useEffect)((() => {
                                if (!FF) return;
                                if (VF(VV()), "playing" !== FF.status) return;
                                let LF = 0;
                                const yF = () => {
                                  VF(VV()), LF = requestAnimationFrame(yF)
                                };
                                return LF = requestAnimationFrame(yF), () => {
                                  cancelAnimationFrame(LF)
                                }
                              }), [FF]), !FF) return null;
                            const pF = "paused" !== FF.status,
                              uF = Math.min(yF, FF.duration);
                            return (0, JF.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, JF.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, JF.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": pF ? `Pause ${FF.name}` : `Play ${FF.name}`,
                                  onClick: EV,
                                  children: (0, JF.jsx)(eF, {
                                    name: pF ? "pause" : "play"
                                  })
                                }), (0, JF.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, JF.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, JF.jsx)("code", {
                                      children: FF.name
                                    }), (0, JF.jsx)("span", {
                                      children: FF.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, JF.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, JF.jsx)("span", {
                                      children: OZ(uF, FF.duration)
                                    }), (0, JF.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: FF.duration || 1,
                                      step: .01,
                                      value: uF,
                                      disabled: 0 === FF.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${OZ(uF,FF.duration)} of ${OZ(FF.duration,FF.duration)}`,
                                      onChange: FF => {
                                        const LF = Number(FF.target.value);
                                        ! function(FF) {
                                          var LF;
                                          xE = FF, null === (LF = jE) || void 0 === LF || LF.seek(FF)
                                        }(LF), VF(LF)
                                      }
                                    }), (0, JF.jsx)("span", {
                                      children: FF.duration > 0 ? OZ(FF.duration, FF.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, JF.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, JF.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === LF ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === LF ? UV(ZF.current) : (ZF.current = LF, UV(0))
                                    },
                                    children: (0, JF.jsx)(eF, {
                                      name: "volume",
                                      className: UF()({
                                        Muted: 0 === LF
                                      })
                                    })
                                  }), (0, JF.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: LF,
                                    "aria-label": "Volume",
                                    onChange: FF => {
                                      UV(Number(FF.target.value))
                                    }
                                  })]
                                }), (0, JF.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var LF;
                                    null === (LF = document.querySelector(`[data-docs-track="${CSS.escape(lE(FF.name,FF.isSong))}"]`)) || void 0 === LF || LF.focus(), ZV()
                                  },
                                  children: (0, JF.jsx)(eF, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var YZ = yF(36);
                          const xZ = "docsTheme",
                            TZ = window.matchMedia("(prefers-color-scheme: light)");

                          function iZ(FF) {
                            let {
                              theme: LF,
                              onChange: yF
                            } = FF;
                            const EF = "dark" === LF ? "light" : "dark";
                            return (0, JF.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${EF} theme`,
                              title: `Switch to ${EF} theme`,
                              onClick: () => {
                                yF(EF)
                              },
                              children: (0, JF.jsx)(eF, {
                                name: "dark" === LF ? "moon" : "sun"
                              })
                            })
                          }
                          const dZ = "https://github.com/Bloxdy/code-api",
                            Fp = "https://discord.gg/playbloxd",
                            Lp = 180,
                            yp = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function Ep(FF) {
                            let {
                              basePath: LF,
                              activePage: yF,
                              embedded: EF,
                              onNavigate: VF
                            } = FF;
                            return (0, JF.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: mV(yF.section, EF).map((FF => (0, JF.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, JF.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: FF.title
                                }), FF.links.map((FF => {
                                  var EF;
                                  let {
                                    pageId: pF,
                                    label: uF
                                  } = FF;
                                  const HF = gL(pF);
                                  return (0, JF.jsxs)(ZF.d, {
                                    to: nL(LF, HF),
                                    className: UF()("DocsNavLink", {
                                      Active: HF.id === yF.id
                                    }),
                                    "aria-current": HF.id === yF.id ? "page" : void 0,
                                    onClick: VF,
                                    children: [(0, JF.jsx)(eF, {
                                      name: HF.icon
                                    }), (0, JF.jsxs)("span", {
                                      children: [null !== (EF = null !== uF && void 0 !== uF ? uF : HF.navTitle) && void 0 !== EF ? EF : HF.title, HF.badge && (0, JF.jsx)(My, {
                                        label: HF.badge.label
                                      })]
                                    })]
                                  }, HF.id)
                                }))]
                              }, FF.key)))
                            })
                          }

                          function Vp(FF) {
                            let {
                              basePath: LF,
                              page: yF
                            } = FF;
                            const EF = (VF = yF.section, qL.filter((FF => FF.section === VF)).flatMap((FF => FF.pageIds)));
                            var VF;
                            const UF = EF.indexOf(yF.id),
                              pF = UF > 0 ? gL(EF[UF - 1]) : null,
                              uF = UF < EF.length - 1 ? gL(EF[UF + 1]) : null;
                            return (0, JF.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [pF ? (0, JF.jsxs)(ZF.d, {
                                className: "DocsPagerLink Previous",
                                to: nL(LF, pF),
                                children: [(0, JF.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, JF.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: pF.title
                                })]
                              }) : (0, JF.jsx)("span", {}), uF && (0, JF.jsxs)(ZF.d, {
                                className: "DocsPagerLink Next",
                                to: nL(LF, uF),
                                children: [(0, JF.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, JF.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: uF.title
                                })]
                              })]
                            })
                          }

                          function Up(FF) {
                            let {
                              basePath: LF,
                              embedded: yF = !1
                            } = FF;
                            const {
                              pageSlug: VF = "",
                              subPageSlug: HF
                            } = (0, pF.s)(), NF = (0, pF.l)(), rF = (0, pF.m)(), AF = (CF = HF ? `${VF}/${HF}` : VF, RL.find((FF => FF.slug === CF)));
                            var CF;
                            const [GF, bF] = function() {
                              const [FF, LF] = (0, EF.useState)((() => {
                                const FF = YZ.g.getItem(xZ);
                                return "dark" === FF || "light" === FF ? FF : null
                              })), [yF, VF] = (0, EF.useState)(TZ.matches ? "light" : "dark");
                              return (0, EF.useEffect)((() => {
                                const FF = () => {
                                  VF(TZ.matches ? "light" : "dark")
                                };
                                return TZ.addEventListener("change", FF), () => {
                                  TZ.removeEventListener("change", FF)
                                }
                              }), []), [null !== FF && void 0 !== FF ? FF : yF, FF => {
                                YZ.g.setItem(xZ, FF), LF(FF)
                              }]
                            }(), [vF, QF] = (0, EF.useState)(null), [MF, wF] = (0, EF.useState)(!1), [aF, RF] = (0, EF.useState)(!1), [qF, gF] = (0, EF.useState)([]), fF = function(FF, LF) {
                              const [yF, VF] = (0, EF.useState)("");
                              return (0, EF.useEffect)((() => {
                                if (!LF) return;
                                let yF = 0;
                                const EF = () => {
                                    var EF, UF;
                                    yF = 0;
                                    const ZF = LF.getBoundingClientRect().top + Lp;
                                    let pF = null !== (EF = null === (UF = FF[0]) || void 0 === UF ? void 0 : UF.anchor) && void 0 !== EF ? EF : "";
                                    for (const LF of FF) {
                                      const FF = document.getElementById(LF.anchor);
                                      FF && FF.getBoundingClientRect().top <= ZF && (pF = LF.anchor)
                                    }
                                    LF.scrollTop + LF.clientHeight >= LF.scrollHeight - 2 && LF.scrollTop > 0 && FF.length > 0 && (pF = FF[FF.length - 1].anchor), VF(pF)
                                  },
                                  UF = () => {
                                    yF || (yF = requestAnimationFrame(EF))
                                  };
                                return EF(), LF.addEventListener("scroll", UF, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(yF), LF.removeEventListener("scroll", UF)
                                }
                              }), [FF, LF]), yF
                            }(qF, vF), tF = "" === VF && NF.hash ? function(FF) {
                              const LF = (0, nF.n)(FF);
                              if (XL(gL("welcome"), LF)) return null;
                              const yF = Object.hasOwn(PL, LF) ? PL[LF] : null;
                              if (yF) return {
                                page: gL(yF.pageId),
                                anchor: yF.anchor
                              };
                              const EF = gL("readme");
                              return XL(EF, LF) ? {
                                page: EF,
                                anchor: LF
                              } : kL(`#${LF}`)
                            }(NF.hash) : null;
                            (0, EF.useEffect)((() => (uF.b.set({
                              musicOnFromPage: !1
                            }), () => {
                              uF.b.set({
                                musicOnFromPage: !0
                              }), ZV()
                            })), []), (0, EF.useEffect)((() => {
                              const FF = FF => {
                                const LF = FF.target;
                                if (LF.closest(".DocsTextDialog")) return;
                                const yF = LF.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(LF.tagName);
                                "k" === FF.key && (FF.metaKey || FF.ctrlKey) || "/" === FF.key && !yF ? (FF.preventDefault(), RF(!0)) : "Escape" === FF.key && wF(!1)
                              };
                              return window.addEventListener("keydown", FF), () => {
                                window.removeEventListener("keydown", FF)
                              }
                            }), []);
                            const XF = (0, EF.useRef)(null);
                            (0, EF.useLayoutEffect)((() => {
                              var FF, LF;
                              if (!vF) return;
                              const yF = XF.current === NF.pathname;
                              XF.current = NF.pathname;
                              const EF = (0, nF.n)(NF.hash),
                                VF = EF ? document.getElementById(EF) : null;
                              if (null === (FF = vF.querySelector(".DocsTargeted")) || void 0 === FF || FF.classList.remove("DocsTargeted"), null === VF || void 0 === VF || null === (LF = VF.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === LF || LF.classList.add("DocsTargeted"), VF) {
                                var UF;
                                const FF = VF.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (UF = VF.closest(".DocsChangelogEntry")) && void 0 !== UF ? UF : VF).scrollIntoView({
                                  block: FF ? "center" : "start",
                                  behavior: yF ? "smooth" : "auto"
                                })
                              } else yF || vF.scrollTo({
                                top: 0
                              })
                            }), [vF, NF.pathname, NF.hash, NF.key]);
                            const kF = (0, EF.useCallback)((() => {
                                wF(!1)
                              }), []),
                              PF = (0, EF.useCallback)((FF => {
                                rF({
                                  hash: FF
                                })
                              }), [rF]);
                            if (tF) return (0, JF.jsx)(pF.b, {
                              replace: !0,
                              to: nL(LF, tF.page, tF.anchor)
                            });
                            if (!AF) return (0, JF.jsx)(pF.b, {
                              replace: !0,
                              to: LF
                            });
                            const IF = yF ? "div" : "main",
                              DF = cV[AF.section];
                            return (0, JF.jsx)(yy.Provider, {
                              value: LF,
                              children: (0, JF.jsx)(Vy.Provider, {
                                value: vF,
                                children: (0, JF.jsxs)("div", {
                                  ref: QF,
                                  className: UF()("DocsSite", {
                                    Embedded: yF,
                                    NavOpen: MF
                                  }),
                                  "data-theme": GF,
                                  children: [(0, JF.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, JF.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": MF ? "Close menu" : "Open menu",
                                      "aria-expanded": MF,
                                      onClick: () => {
                                        wF(!MF)
                                      },
                                      children: (0, JF.jsx)(eF, {
                                        name: MF ? "cross" : "menu"
                                      })
                                    }), (0, JF.jsxs)(ZF.d, {
                                      to: nL(LF, gL(DF.landingPageId)),
                                      className: "DocsBrand",
                                      children: [(0, JF.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, JF.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, JF.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: DF.name
                                      })]
                                    }), (0, JF.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        RF(!0)
                                      },
                                      children: [(0, JF.jsx)(eF, {
                                        name: "magnifying-glass"
                                      }), (0, JF.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, JF.jsxs)("kbd", {
                                        children: [yp ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, JF.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, JF.jsxs)("a", {
                                        href: Fp,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, JF.jsx)(eF, {
                                          name: "discord"
                                        }), (0, JF.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), "codeApi" === AF.section && (0, JF.jsxs)("a", {
                                        href: dZ,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, JF.jsx)(eF, {
                                          name: "external-link"
                                        }), (0, JF.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !yF && (0, JF.jsxs)(ZF.d, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, JF.jsx)(eF, {
                                          name: "play"
                                        }), (0, JF.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, JF.jsx)(iZ, {
                                        theme: GF,
                                        onChange: bF
                                      })]
                                    })]
                                  }), (0, JF.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, JF.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, JF.jsx)(Ep, {
                                        basePath: LF,
                                        activePage: AF,
                                        embedded: yF,
                                        onNavigate: kF
                                      })
                                    }), (0, JF.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: kF
                                    }), (0, JF.jsxs)(IF, {
                                      className: "DocsMain",
                                      children: [(0, JF.jsx)(Ey.Provider, {
                                        value: AF.section,
                                        children: (0, JF.jsx)(fZ, {
                                          page: AF,
                                          onTocChange: gF
                                        }, AF.id)
                                      }), (0, JF.jsx)(Vp, {
                                        basePath: LF,
                                        page: AF
                                      })]
                                    }), (0, JF.jsx)("aside", {
                                      className: UF()("DocsToc", {
                                        Timeline: "changelog" === AF.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, JF.jsx)(PZ, {
                                        isChangelog: "changelog" === AF.layout,
                                        toc: qF,
                                        activeAnchor: fF,
                                        onNavigate: PF
                                      })
                                    })]
                                  }), (0, JF.jsx)(jZ, {}), aF && (0, JF.jsx)(lZ, {
                                    basePath: LF,
                                    section: AF.section,
                                    onClose: () => {
                                      RF(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 7848: (FF, LF, yF) => {
                          yF.d(LF, {
                            $: () => mF,
                            B: () => zF,
                            E: () => GF,
                            I: () => vF,
                            J: () => XF,
                            K: () => rF,
                            M: () => PF,
                            Q: () => eF,
                            U: () => hF,
                            Y: () => cF,
                            _: () => ZF,
                            c: () => uF,
                            db: () => HF,
                            g: () => QF,
                            gb: () => pF,
                            h: () => fF,
                            ib: () => WF,
                            kb: () => KF,
                            l: () => bF,
                            lb: () => MF,
                            o: () => CF,
                            ob: () => kF,
                            p: () => AF,
                            s: () => nF,
                            u: () => JF,
                            x: () => IF
                          });
                          var EF = yF(7857),
                            VF = yF(683),
                            UF = yF(7029);
                          const ZF = "/shader-packs",
                            pF = `${ZF}/publish`,
                            uF = "/docs/shaders";

                          function HF(FF) {
                            return `${ZF}/${encodeURIComponent(FF)}`
                          }
                          let NF = null;

                          function rF(FF) {
                            NF = {
                              path: FF,
                              onPauseMenu: arguments.length > 1 && void 0 !== arguments[1] && arguments[1]
                            }
                          }

                          function AF() {
                            return NF
                          }

                          function CF() {
                            NF = null
                          }

                          function JF(FF) {
                            return FF.playerHasRank("developer") || FF.playerHasRank("admin")
                          }
                          const GF = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
                            eF = {
                              terrain: "shaderPackListing:filterTerrain",
                              water: "shaderPackListing:filterWater",
                              models: "shaderPackListing:filterModels",
                              sky: "shaderPackListing:filterSky",
                              sunShadows: "shaderPackListing:filterShadows",
                              strict: "shaderPackListing:filterAllGames"
                            };

                          function bF(FF, LF) {
                            return FF.withFeatures.includes(LF) ? "with" : FF.withoutFeatures.includes(LF) ? "without" : null
                          }

                          function vF(FF) {
                            return null === FF ? "with" : "with" === FF ? "without" : null
                          }

                          function QF(FF) {
                            return "with" === FF ? "only" : null === FF ? "include" : void 0
                          }

                          function MF(FF, LF) {
                            const yF = bF(FF, LF),
                              EF = FF => FF.filter((FF => FF !== LF));
                            return {
                              withFeatures: null === yF ? [...FF.withFeatures, LF] : EF(FF.withFeatures),
                              withoutFeatures: "with" === yF ? [...FF.withoutFeatures, LF] : EF(FF.withoutFeatures)
                            }
                          }
                          const wF = "section",
                            aF = "sort",
                            RF = "filters",
                            qF = "q",
                            gF = "banned",
                            fF = "popular",
                            tF = "strict";

                          function XF(FF) {
                            var LF, yF, VF;
                            const ZF = FF.get(wF),
                              pF = (null !== (LF = FF.get(RF)) && void 0 !== LF ? LF : tF).split(","),
                              uF = FF.get(gF);
                            return {
                              section: "favourites" === ZF || "mine" === ZF ? ZF : "explore",
                              sort: null !== (yF = EF.F.find((LF => LF === FF.get(aF)))) && void 0 !== yF ? yF : fF,
                              withFeatures: GF.filter((FF => pF.includes(FF) && !pF.includes(`-${FF}`))),
                              withoutFeatures: GF.filter((FF => pF.includes(`-${FF}`))),
                              searchQuery: (null === (VF = FF.get(qF)) || void 0 === VF ? void 0 : VF.slice(0, EF.R)) || null,
                              pageNumber: (0, UF.f)(FF.get(UF.c)),
                              banned: "only" === uF ? "with" : "include" === uF ? null : "without"
                            }
                          }

                          function kF(FF, LF) {
                            var yF;
                            const EF = DF(LF);
                            (0, UF.g)(FF, wF, "explore" === LF.section ? null : LF.section), (0, UF.g)(FF, aF, LF.sort === fF ? null : LF.sort), (0, UF.g)(FF, RF, EF === tF ? null : EF), (0, UF.g)(FF, qF, LF.searchQuery), (0, UF.g)(FF, gF, null !== (yF = QF(LF.banned)) && void 0 !== yF ? yF : null), (0, UF.j)(FF, LF.pageNumber)
                          }

                          function PF(FF) {
                            const LF = new URLSearchParams;
                            return kF(LF, {
                              section: "explore",
                              sort: fF,
                              withFeatures: "strict" === FF ? [FF] : [FF, "strict"],
                              withoutFeatures: [],
                              searchQuery: null,
                              pageNumber: 1,
                              banned: "without"
                            }), `${ZF}?${LF.toString()}`
                          }

                          function nF(FF) {
                            return DF(FF) === tF
                          }

                          function IF(FF) {
                            return null !== FF.searchQuery || "with" === FF.banned || DF(FF) !== tF
                          }

                          function DF(FF) {
                            return GF.flatMap((LF => {
                              const yF = bF(FF, LF);
                              return "with" === yF ? [LF] : "without" === yF ? [`-${LF}`] : []
                            })).join(",")
                          }
                          const WF = {
                              popular: "shaderPackListing:sortPopular",
                              updated: "shaderPackListing:sortUpdated",
                              newest: "shaderPackListing:sortNewest"
                            },
                            KF = {
                              forest: "shaderPackListing:viewForest",
                              desert: "shaderPackListing:viewDesert",
                              water: "shaderPackListing:viewWater",
                              night: "shaderPackListing:viewNight",
                              cave: "shaderPackListing:viewCave"
                            };

                          function cF(FF) {
                            return Math.round(100 * Math.max(0, 1 - 1 / FF))
                          }

                          function mF(FF, LF, yF, VF) {
                            const UF = [];
                            FF.isBanned && UF.push({
                              tone: "warning",
                              text: VF("shaderPackListing:ownerBanned"),
                              detail: null
                            });
                            const {
                              pending: ZF
                            } = FF;
                            if (null === FF.brokenError || ZF && !ZF.error || UF.push({
                                tone: "warning",
                                text: VF("shaderPackListing:ownerBroken"),
                                detail: FF.brokenError
                              }), null !== ZF && void 0 !== ZF && ZF.error) UF.push({
                              tone: "warning",
                              text: VF(LF ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
                              detail: (0, EF.m)(ZF.error) ? null : ZF.error
                            });
                            else if (ZF) {
                              const FF = null === ZF.renderNotBefore ? 0 : ZF.renderNotBefore - yF,
                                EF = String(Math.ceil(FF / 6e4)),
                                pF = VF(LF ? FF > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : FF > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
                                  minutes: EF
                                });
                              UF.push({
                                tone: "info",
                                text: pF,
                                detail: null
                              })
                            }
                            return FF.listed || UF.push({
                              tone: "info",
                              text: VF("shaderPackListing:ownerUnlisted"),
                              detail: null
                            }), UF
                          }

                          function hF(FF) {
                            return Math.max(1, Math.round(FF / 1024))
                          }

                          function zF(FF, LF, yF) {
                            return FF instanceof VF.d && FF.errorMessageForUser ? FF.errorMessageForUser : LF(yF)
                          }
                        }, 7780: (FF, LF, yF) => {
                          yF.d(LF, {
                            d: () => UF
                          });
                          var EF = yF(70);
                          let VF = null;

                          function UF() {
                            const [FF, LF] = (0, EF.useState)(null);
                            return (0, EF.useEffect)((() => {
                              let FF = !1;
                              return VF ??= Promise.all([yF.e(100), yF.e(102), yF.e(101), yF.e(103), yF.e(99), yF.e(39), yF.e(176)]).then((() => yF(43122))), VF.then((yF => {
                                FF || LF(yF)
                              }), (FF => {
                                console.error("Could not load the default textures", FF), VF = null
                              })), () => {
                                FF = !0
                              }
                            }), []), FF
                          }
                        }, 7832: (FF, LF, yF) => {
                          yF.d(LF, {
                            c: () => NF,
                            d: () => rF
                          });
                          var EF = yF(7838),
                            VF = yF(15);
                          const UF = .25,
                            ZF = .85,
                            pF = .02,
                            uF = .01;

                          function HF(FF, LF, yF, EF, VF, UF, pF) {
                            const {
                              waveform: uF,
                              pitchHz: HF,
                              attackMs: NF,
                              releaseMs: rF,
                              lowpassHz: AF
                            } = yF, CF = VF + EF.durationMs / 1e3, JF = HF * 2 ** (EF.semitones / 12), GF = FF.createOscillator();
                            GF.type = uF, GF.frequency.setValueAtTime(JF, VF), GF.frequency.exponentialRampToValueAtTime(JF * 2 ** (EF.glideSemitones / 12), CF);
                            const eF = VF + Math.min(NF, EF.durationMs) / 1e3,
                              bF = FF.createGain();
                            bF.gain.setValueAtTime(0, VF), bF.gain.linearRampToValueAtTime(UF, eF), bF.gain.linearRampToValueAtTime(UF * ZF, Math.max(eF, CF - rF / 1e3)), bF.gain.linearRampToValueAtTime(0, CF);
                            const vF = [GF];
                            if (null !== AF) {
                              const LF = FF.createBiquadFilter();
                              LF.type = "lowpass", LF.frequency.value = AF, vF.push(LF)
                            }
                            vF.push(bF, LF);
                            for (let ZF = 1; ZF < vF.length; ZF++) vF[ZF - 1].connect(vF[ZF]);
                            return GF.onended = () => {
                              for (const FF of vF.slice(0, -1)) FF.disconnect();
                              pF()
                            }, GF.start(VF), GF.stop(CF), GF
                          }

                          function NF(FF, LF, yF, EF, VF, ZF) {
                            if (0 === EF.length) return ZF(), () => {};
                            const NF = UF * yF.volume * VF,
                              rF = FF.createGain();
                            rF.connect(LF);
                            const AF = FF.currentTime + pF,
                              CF = new Set;
                            for (const UF of EF) {
                              const LF = HF(FF, rF, yF, UF, AF + UF.atMs / 1e3, NF * UF.level, (() => {
                                CF.delete(LF), 0 === CF.size && (rF.disconnect(), ZF())
                              }));
                              CF.add(LF)
                            }
                            return () => {
                              const LF = FF.currentTime;
                              rF.gain.setTargetAtTime(0, LF, uF);
                              for (const FF of CF) try {
                                FF.stop(LF + 5 * uF)
                              } catch {}
                            }
                          }

                          function rF(FF, LF) {
                            var yF;
                            const UF = EF.Howler.ctx,
                              ZF = EF.Howler.masterGain;
                            if (!UF || !ZF || !VF.b.get("soundOnFromAd")) return () => {};
                            const pF = EF.Howler;
                            return null === (yF = pF._autoResume) || void 0 === yF || yF.call(pF), NF(UF, ZF, FF, LF, VF.b.get("soundVolume"), (() => {
                              var FF;
                              null === (FF = pF._autoSuspend) || void 0 === FF || FF.call(pF)
                            }))
                          }
                        }, 7783: (FF, LF, yF) => {
                          yF.d(LF, {
                            c: () => pF,
                            e: () => VF,
                            f: () => uF,
                            i: () => ZF,
                            m: () => UF
                          });
                          var EF = yF(2094);
                          const VF = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            UF = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            ZF = `${EF.g} lists every page of the Bloxd Code API docs.`;

                          function pF(FF, LF) {
                            return `${FF.url}${encodeURIComponent(LF.toWellFormed())}`
                          }

                          function uF(FF) {
                            const LF = pF(VF, FF);
                            return LF.length <= 3e4 ? {
                              url: LF,
                              sendsPrompt: !0
                            } : {
                              url: new URL(VF.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 7791: (FF, LF, yF) => {
                          function EF(FF) {
                            return `#${[0,1,2].map((LF=>Math.round(Math.min(255,Math.max(0,FF[LF]))).toString(16).padStart(2,"0"))).join("")}`
                          }

                          function VF(FF) {
                            return [parseInt(FF.slice(1, 3), 16), parseInt(FF.slice(3, 5), 16), parseInt(FF.slice(5, 7), 16)]
                          }
                          yF.d(LF, {
                            c: () => VF,
                            g: () => EF
                          })
                        }, 7838: (FF, LF, yF) => {
                          yF.r(LF), yF.d(LF, {
                            Howl: () => VF.Howl,
                            Howler: () => VF.Howler,
                            howlerOutput: () => uF,
                            howlerResumed: () => RF,
                            musicOutput: () => MF,
                            readyAudioContext: () => gF,
                            resumeHowler: () => aF,
                            whenAudioOutput: () => eF
                          });
                          var EF, VF = yF(7840),
                            UF = yF(1084),
                            ZF = yF(7188);
                          const pF = VF.Howler,
                            uF = pF;

                          function HF() {
                            var FF, LF;
                            if (pF.ctx || !pF.usingWebAudio || "undefined" === typeof AudioContext || !(0, ZF.j)()) return;
                            const yF = navigator.audioSession;
                            let EF;
                            "auto" === (null === yF || void 0 === yF ? void 0 : yF.type) && (yF.type = "ambient");
                            try {
                              EF = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const VF = EF.createGain();
                            VF.gain.setValueAtTime(pF._muted ? 0 : null !== (FF = pF._volume) && void 0 !== FF ? FF : 1, EF.currentTime), VF.connect(EF.destination), pF.ctx = EF, pF.masterGain = VF, null === (LF = pF._setup) || void 0 === LF || LF.call(pF)
                          }
                          pF._mobileUnloaded = !0;
                          const NF = pF.volume.bind(VF.Howler);
                          pF.volume = function() {
                            return HF(), NF(...arguments)
                          };
                          const rF = pF.mute.bind(VF.Howler);
                          pF.mute = FF => (HF(), rF(FF));
                          const AF = VF.Howl.prototype,
                            CF = AF.init;
                          AF.init = function(FF) {
                            return HF(), CF.call(this, FF)
                          };
                          let JF = [];
                          const GF = pF._setup;

                          function eF(FF) {
                            pF.ctx && pF.masterGain ? FF() : JF.push(FF)
                          }

                          function bF() {
                            for (; pF._html5AudioPool.length < pF.html5PoolSize;) {
                              const FF = new Audio;
                              FF._unlocked = !0, pF._releaseHtml5Audio(FF)
                            }
                            for (const LF of pF._howls)
                              if (!LF._webAudio)
                                for (const yF of LF._getSoundIds()) {
                                  var FF;
                                  const EF = null === (FF = LF._soundById(yF)) || void 0 === FF ? void 0 : FF._node;
                                  EF && !EF._unlocked && (EF._unlocked = !0, EF.load())
                                }
                          }
                          pF._setup = function() {
                            if (null === GF || void 0 === GF || GF.call(this), pF.ctx && pF.masterGain && JF.length > 0) {
                              const LF = JF;
                              JF = [];
                              for (const yF of LF) try {
                                yF()
                              } catch (FF) {
                                console.error("Audio output waiter failed", FF)
                              }
                            }
                          }, (0, ZF.j)() && (pF._unlockAudio = () => {
                            const FF = pF.ctx;
                            if (pF._audioUnlocked || !FF) return;
                            pF.autoUnlock = !1;
                            const LF = FF.createBuffer(1, 1, 22050);
                            pF._scratchBuffer = LF;
                            const yF = new AbortController;
                            let EF = "afterPaint";
                            const VF = () => {
                                var EF;
                                if (pF._audioUnlocked) return;
                                null === (EF = pF._autoResume) || void 0 === EF || EF.call(pF);
                                const VF = FF.createBufferSource();
                                VF.buffer = LF, VF.connect(FF.destination), VF.start(0), FF.resume().catch((() => {})), VF.onended = () => {
                                  VF.disconnect(0), pF._audioUnlocked = !0, yF.abort();
                                  for (const FF of pF._howls) FF._emit("unlock")
                                }
                              },
                              uF = () => {
                                bF(), VF()
                              },
                              HF = LF => {
                                if (bF(), "inTap" === EF) {
                                  if ("running" === FF.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), VF()
                                } else "afterPaint" === EF && (EF = "queued", (0, UF.e)(LF.timeStamp, (() => {
                                  EF = "inTap", VF()
                                })))
                              };
                            for (const UF of ["touchstart", "touchend"]) document.addEventListener(UF, uF, {
                              capture: !0,
                              signal: yF.signal
                            });
                            for (const UF of ZF.c) document.addEventListener(UF, HF, {
                              capture: !0,
                              signal: yF.signal
                            })
                          });
                          let vF = 0;
                          const QF = null === (EF = pF._autoSuspend) || void 0 === EF ? void 0 : EF.bind(VF.Howler);

                          function MF() {
                            gF();
                            const {
                              ctx: FF,
                              masterGain: LF
                            } = pF;
                            return FF && LF ? {
                              ctx: FF,
                              destination: LF,
                              holdAwake: FF => {
                                var LF, yF;
                                (vF += FF ? 1 : -1, FF) ? null === (LF = pF._autoResume) || void 0 === LF || LF.call(pF): null === (yF = pF._autoSuspend) || void 0 === yF || yF.call(pF)
                              },
                              sleep: () => {
                                var LF;
                                if (vF > 0 || "suspending" === pF.state || "running" !== FF.state) return;
                                wF(), null === (LF = pF._autoSuspend) || void 0 === LF || LF.call(pF);
                                const yF = pF._suspendTimer;
                                if (null === yF || void 0 === yF) return;
                                clearTimeout(yF), pF._suspendTimer = null, pF.state = "suspending";
                                const EF = () => {
                                  var FF, LF;
                                  (pF.state = "suspended", pF._resumeAfterSuspend) && (delete pF._resumeAfterSuspend, null === (FF = pF._autoResume) || void 0 === FF || FF.call(pF), null === (LF = pF._autoSuspend) || void 0 === LF || LF.call(pF))
                                };
                                FF.suspend().then(EF, EF)
                              },
                              wake: aF
                            } : null
                          }

                          function wF() {
                            pF._suspendTimer && (clearTimeout(pF._suspendTimer), pF._suspendTimer = null)
                          }

                          function aF() {
                            const FF = pF.ctx;
                            if (FF && "running" !== FF.state) {
                              if ("suspending" === pF.state) return pF._resumeAfterSuspend = !0, void FF.resume().catch((() => {}));
                              wF(), FF.resume().then(qF, (() => {}))
                            }
                          }

                          function RF() {
                            "suspending" !== pF.state ? qF() : pF._resumeAfterSuspend = !0
                          }

                          function qF() {
                            var FF;
                            pF.state = "running";
                            for (const LF of pF._howls) LF._emit("resume");
                            null === (FF = pF._autoSuspend) || void 0 === FF || FF.call(pF)
                          }

                          function gF() {
                            var FF;
                            (pF.volume(), pF.ctx && pF.autoUnlock) && (null === (FF = pF._unlockAudio) || void 0 === FF || FF.call(pF))
                          }
                          QF && (pF._autoSuspend = () => vF > 0 ? VF.Howler : QF()), Promise.all([yF.e(259), yF.e(258)]).then((() => yF(13448))).catch((FF => {
                            console.error("Button click sound failed to load", FF)
                          }))
                        }, 7739: (FF, LF, yF) => {
                          yF.d(LF, {
                            C: () => fF,
                            G: () => tF,
                            H: () => XF,
                            J: () => vF,
                            K: () => ZF,
                            N: () => pF,
                            O: () => gF,
                            e: () => qF,
                            g: () => MF,
                            h: () => PF,
                            k: () => kF,
                            o: () => bF,
                            r: () => aF,
                            u: () => QF,
                            y: () => wF
                          });
                          var EF = yF(7747);
                          const VF = {
                            lockPointer: () => !1,
                            unlockPointer: () => {},
                            leaveGame: () => {}
                          };
                          let UF = VF;

                          function ZF(FF) {
                            UF = null !== FF && void 0 !== FF ? FF : VF
                          }

                          function pF() {
                            return UF
                          }
                          const uF = new Set,
                            HF = new Set;
                          let NF = -1;
                          const rF = new Set,
                            AF = new Set;
                          let CF = 0,
                            JF = 0;
                          const GF = new Set,
                            eF = new Set;

                          function bF(FF) {
                            return uF.add(FF), () => {
                              uF.delete(FF)
                            }
                          }

                          function vF(FF, LF) {
                            for (const EF of uF) try {
                              EF(FF)
                            } catch (yF) {
                              LF(yF)
                            }
                          }

                          function QF(FF) {
                            return HF.add(FF), () => {
                              HF.delete(FF)
                            }
                          }

                          function MF(FF, LF) {
                            const yF = NF < 0 ? 0 : FF - NF;
                            NF = FF;
                            for (const VF of HF) try {
                              VF(yF)
                            } catch (EF) {
                              LF(EF)
                            }
                          }

                          function wF(FF) {
                            return rF.add(FF), () => {
                              rF.delete(FF)
                            }
                          }

                          function aF(FF) {
                            return AF.add(FF), () => {
                              AF.delete(FF)
                            }
                          }
                          let RF = 0;

                          function qF(FF) {
                            RF += FF
                          }

                          function gF() {
                            const FF = RF;
                            return RF = 0, FF
                          }

                          function fF(FF) {
                            return GF.add(FF), () => {
                              GF.delete(FF)
                            }
                          }

                          function tF(FF) {
                            return eF.add(FF), () => {
                              eF.delete(FF)
                            }
                          }

                          function XF() {
                            CF = 0, JF = 0, NF = -1
                          }

                          function kF(FF, LF) {
                            if ("paced" === FF) return JF += LF, null;
                            if ("drawn" !== FF && "skipped" !== FF) return null;
                            const yF = LF + JF;
                            return JF = 0, yF
                          }

                          function PF(FF, LF, yF, VF) {
                            const UF = (0, EF.i)(LF),
                              ZF = FF > 0 ? performance.now() : 0;
                            for (let EF = 0; EF < FF; EF++)
                              for (const FF of GF) try {
                                FF()
                              } catch (pF) {
                                VF(pF)
                              }
                            if (FF > 0 && qF(performance.now() - ZF), null !== yF) {
                              for (const FF of rF) try {
                                FF(yF)
                              } catch (pF) {
                                VF(pF)
                              }
                              CF += yF
                            }
                            if ("drawn" === LF) {
                              const FF = CF;
                              CF = 0;
                              for (const LF of AF) try {
                                LF(FF)
                              } catch (pF) {
                                VF(pF)
                              }
                            }
                            for (const EF of eF) try {
                              EF(FF, UF)
                            } catch (pF) {
                              VF(pF)
                            }
                          }
                        }, 7766: (FF, LF, yF) => {
                          yF.d(LF, {
                            d: () => uF,
                            g: () => UF,
                            k: () => pF
                          });
                          var EF = yF(4195),
                            VF = yF(7774);

                          function UF(FF) {
                            let {
                              action: LF,
                              flags: yF
                            } = FF;
                            return "mid-fire" === LF && 0 !== (yF & EF.c.AltLeftClick)
                          }
                          const ZF = new Set;

                          function pF(FF) {
                            return ZF.add(FF), () => {
                              ZF.delete(FF)
                            }
                          }

                          function uF(FF) {
                            const LF = VF.c[255 & FF];
                            if (void 0 === LF) return;
                            const yF = FF >>> 8 & 255,
                              UF = {
                                action: LF,
                                down: 0 !== (yF & EF.c.Down),
                                flags: yF,
                                press: FF >>> 16
                              };
                            for (const EF of ZF) EF(UF)
                          }
                        }, 7774: (FF, LF, yF) => {
                          yF.d(LF, {
                            c: () => VF,
                            f: () => UF,
                            g: () => ZF,
                            j: () => EF,
                            m: () => pF
                          });
                          const EF = {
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
                            VF = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
                            UF = {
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
                            ZF = {
                              jump: [188],
                              crouch: [189],
                              SwapCameraZoom: [190],
                              Zoom: [191],
                              "primary-fire": [195],
                              "alt-fire": [196]
                            },
                            pF = [16]
                        }, 7639: (FF, LF, yF) => {
                          yF.d(LF, {
                            b: () => pF,
                            c: () => ZF,
                            e: () => HF
                          });
                          var EF = yF(4195),
                            VF = yF(4200);
                          const UF = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

                          function ZF(FF) {
                            return FF instanceof HTMLElement && (!!(FF.isContentEditable || FF instanceof HTMLTextAreaElement || FF instanceof HTMLSelectElement) || FF instanceof HTMLInputElement && !UF.has(FF.type))
                          }

                          function pF(FF) {
                            let LF = null;
                            const yF = yF => {
                                const VF = ZF(yF);
                                VF !== LF && (LF = VF, FF(EF.g.UiCapture, EF.s.Keyboard, 0, 0, VF ? EF.s.Keyboard : 0))
                              },
                              VF = FF => {
                                yF(FF.target)
                              },
                              UF = FF => {
                                yF(FF.relatedTarget)
                              },
                              pF = () => {
                                yF(document.activeElement)
                              },
                              uF = {
                                capture: !0,
                                passive: !0
                              };
                            return document.addEventListener("focusin", VF, uF), document.addEventListener("focusout", UF, uF), document.addEventListener("keydown", pF, uF), yF(document.activeElement), () => {
                              document.removeEventListener("focusin", VF, uF), document.removeEventListener("focusout", UF, uF), document.removeEventListener("keydown", pF, uF)
                            }
                          }
                          const uF = new Map;

                          function HF(FF, LF) {
                            var yF;
                            let EF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
                            uF.set(EF, (null !== (yF = uF.get(EF)) && void 0 !== yF ? yF : 0) & ~FF | LF & FF);
                            let UF = 0;
                            for (const VF of uF.values()) UF |= VF;
                            return (0, VF.z)(FF, UF & FF)
                          }
                        }, 7844: (FF, LF, yF) => {
                          function EF(FF) {
                            return {
                              notAfter: FF
                            }
                          }
                          yF.d(LF, {
                            A: () => NF,
                            B: () => rF,
                            b: () => uF,
                            f: () => HF,
                            i: () => pF,
                            m: () => EF,
                            q: () => VF,
                            u: () => UF,
                            y: () => ZF
                          });
                          const VF = EF("\\w$."),
                            UF = EF("\\w.,");

                          function ZF(FF) {
                            return LF => uF(LF, FF)
                          }

                          function pF(FF) {
                            return LF => !FF.test(LF.input.slice(0, LF.index))
                          }

                          function uF(FF, LF) {
                            return FF.index > 0 && new RegExp(`[${LF}]`).test(FF.input[FF.index - 1])
                          }

                          function HF(FF, LF, yF) {
                            return function(FF) {
                              return void 0 !== FF && "function" !== typeof FF
                            }(yF) ? function(FF, LF, yF) {
                              const EF = LF.flags.replace(/[gy]/g, ""),
                                VF = new RegExp(`[^${yF}](?:${LF.source})`, `${EF}g`),
                                UF = [],
                                ZF = yF => {
                                  const EF = yF.index + yF[0].length;
                                  return ("" === yF[0] ? AF(FF, LF, EF) : EF) - 1
                                },
                                pF = new RegExp(`(?:${LF.source})`, `${EF}y`).exec(FF);
                              if (pF) {
                                if (UF.push(pF), !LF.global) return UF;
                                VF.lastIndex = ZF(pF)
                              }
                              for (let uF = VF.exec(FF); uF; uF = VF.exec(FF)) {
                                const yF = AF(FF, LF, uF.index) - uF.index;
                                if (uF[0] = uF[0].slice(yF), uF.index += yF, UF.push(uF), !LF.global) break;
                                VF.lastIndex = ZF(uF)
                              }
                              return UF
                            }(FF, LF, yF.notAfter) : function(FF, LF, yF) {
                              const EF = new RegExp(LF.source, `${LF.flags.replace(/[gy]/g,"")}g`),
                                VF = [];
                              for (let UF = EF.exec(FF); UF; UF = EF.exec(FF))
                                if (!yF || yF(UF)) {
                                  if (VF.push(UF), !LF.global) break;
                                  "" === UF[0] && (EF.lastIndex = AF(FF, LF, EF.lastIndex))
                                } else EF.lastIndex = AF(FF, LF, UF.index);
                              return VF
                            }(FF, LF, yF)
                          }

                          function NF(FF, LF, yF, EF) {
                            let VF = "",
                              UF = 0;
                            for (const ZF of HF(FF, LF, yF)) VF += FF.slice(UF, ZF.index) + EF(ZF), UF = ZF.index + ZF[0].length;
                            return VF + FF.slice(UF)
                          }

                          function rF(FF, LF, yF) {
                            const EF = [];
                            let VF = 0;
                            for (const UF of HF(FF, LF, yF)) EF.push(FF.slice(VF, UF.index)), VF = UF.index + UF[0].length;
                            return [...EF, FF.slice(VF)]
                          }

                          function AF(FF, LF, yF) {
                            var EF;
                            return yF + (LF.unicode && (null !== (EF = FF.codePointAt(yF)) && void 0 !== EF ? EF : 0) > 65535 ? 2 : 1)
                          }
                        }, 7857: (FF, LF, yF) => {
                          yF.d(LF, {
                            D: () => aF,
                            F: () => UF,
                            I: () => pF,
                            K: () => ZF,
                            L: () => EF,
                            P: () => AF,
                            R: () => NF,
                            T: () => wF,
                            V: () => rF,
                            X: () => HF,
                            e: () => GF,
                            f: () => bF,
                            h: () => eF,
                            l: () => CF,
                            m: () => MF,
                            q: () => JF,
                            u: () => RF,
                            v: () => uF,
                            z: () => VF
                          });
                          const EF = ["forest", "desert", "water", "night", "cave"];
                          const VF = {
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
                            UF = ["popular", "updated", "newest"],
                            ZF = 3,
                            pF = 32,
                            uF = 300;

                          function HF(FF, LF) {
                            return FF.slice(0, LF).replace(/[\uD800-\uDBFF]$/, "")
                          }
                          const NF = 64,
                            rF = 512,
                            AF = 18e5;

                          function CF(FF) {
                            const LF = FF,
                              yF = null === LF || void 0 === LF ? void 0 : LF.files;
                            return "number" === typeof(null === LF || void 0 === LF ? void 0 : LF.apiVersion) && "string" === typeof LF.name && (null === LF.author || "string" === typeof LF.author) && (void 0 === LF.keepCircleShadows || "boolean" === typeof LF.keepCircleShadows) && "object" === typeof yF && null !== yF && Object.values(yF).every((FF => "string" === typeof FF))
                          }

                          function JF(FF, LF) {
                            return {
                              apiVersion: LF.apiVersion,
                              name: FF.name,
                              author: FF.ownerName,
                              description: FF.description || null,
                              keepCircleShadows: !0 === LF.keepCircleShadows
                            }
                          }
                          const GF = "Bloxdhub",
                            eF = "https://bloxdhub.com/shaders";

                          function bF(FF) {
                            return `https://bloxdhub.com/workshop/${encodeURIComponent(FF)}`
                          }
                          const vF = "Screenshot generation failed.",
                            QF = "Its screenshots couldn't be generated:";

                          function MF(FF) {
                            var LF;
                            return FF === vF || null !== (LF = null === FF || void 0 === FF ? void 0 : FF.startsWith(QF)) && void 0 !== LF && LF
                          }

                          function wF(FF, LF) {
                            return `shaderPacks/${FF}/${LF}.json`
                          }

                          function aF(FF, LF, yF, EF) {
                            return null === LF.renderId ? RF(FF, LF.baselineVersion, yF, EF) : `${FF}/${function(FF,LF,yF,EF){return`shaderPacks/${FF}/${LF}/${yF}-${EF}.webp`}(LF.packId,LF.renderId,yF,EF)}`
                          }

                          function RF(FF, LF, yF, EF) {
                            return `${FF}/${function(FF,LF,yF){return`shaderPacks/baseline/${FF}/${LF}-${yF}.webp`}(LF,yF,EF)}`
                          }
                        }, 7795: (FF, LF, yF) => {
                          yF.d(LF, {
                            d: () => EF
                          });
                          const EF = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
                        }, 7701: FF => {
                          FF.exports = "// The Bloxd shader pack API, apiVersion 5. Read-only, prepended to all packs.\n\n// Engine-defined only. Can be checked with #ifdef/#ifndef BLOXD_* ... #endif.\n#define BLOXD_STRICT      // Defined in strict games, which enforce visibility.\n#define BLOXD_ALPHA       // Defined for liquids and non-strict games.\n#define BLOXD_SCENE_DEPTH // Defined for liquids, enabling bloxdOpaqueBehind().\n\nconst bloxdPi: f32 = 3.1415926535898;\nconst bloxdTau: f32 = 6.2831853071796;\n\n// Blocks along each side of a chunk.\nconst bloxdChunkSize: i32 = 32;\n\n// These functions return the same value for the entire frame.\n\n// The camera's render position.\nfn bloxdEyePosition() -> vec3f { ... }\n\n// Integer distance, in blocks: render position + this offset = world position.\n// Changes as the player travels, so render positions stay close to 0,0,0.\n// See bloxdWorldPosition for one way to use it.\nfn bloxdRenderOffset() -> vec3i { ... }\n\n// The unit vector towards the sun, in world orientation; 0 when there's no sun.\n// It's below the horizon (y < 0) at night. The moon is always opposite it.\nfn bloxdSunDirection() -> vec3f { ... }\n\n// The unit vector pointing away from bloxdShadow's light, in world orientation.\n// From the sun by day (or skybox), and the moon by night. Never points upwards.\nfn bloxdShadowDirection() -> vec3f { ... }\n\n// Seconds since the page loaded. As an f32, it has sub-millisecond precision\n// for the first 4.5 hours. Get a recurring timer using bloxdSeconds() % period.\nfn bloxdSeconds() -> f32 { ... }\n\n// Whether block and sky lighting is on. When it's off, BloxdLightIn's\n// blockLight and heldLight are 0, and its skyLight and light colours are 1.\nfn bloxdLit() -> bool { ... }\n\n// What kind of block, item or lifeform a face is. Any number of flags may be\n// set, possibly even none. For example, sandstone is sand and rock.\nstruct BloxdFlags {\n    opaque: bool,     // Opaque blocks, i.e. full cubes with no gaps or holes.\n    emissive: bool,   // Blocks that emit light, e.g. lava and glowing ores.\n    vegetation: bool, // Leaves, grass blocks and leafy plants, e.g. tall grass.\n    dirt: bool,       // Soil, grass blocks included. Rocky Dirt is rock too.\n    sand: bool,       // Sand, Red Sand and every sandstone, which is rock too.\n    rock: bool,       // Stone variants, and more, e.g. gravel, ores and magma.\n\n    // Drawn as block models, so never part of terrain or flagged as opaque.\n    slab: bool,       // Half blocks.\n    stairs: bool,     // Stairs and corner stairs.\n    flat: bool,       // Planes, e.g. tall grass, flowers, crops and cobwebs.\n\n    placed: bool,     // Blocks placed as part of chunks. Not items or vehicles.\n    held: bool,       // Items in a hand, in first or third person.\n    dropped: bool,    // Dropped items, on the ground, on a belt or in a pipe.\n    thrown: bool,     // Items in flight, e.g. snowballs, arrows and rockets.\n\n    lifeform: bool,   // Players, mobs and NPCs. Includes armour and cosmetics.\n\n    flowing: bool,    // Flowing or falling water and lava.\n}\n\n// Convert a render position to a world position, with possible f32 inaccuracy.\nfn bloxdWorldPosition(position: vec3f) -> vec3f {\n    return position + vec3f(bloxdRenderOffset());\n}\n\n// Smooth value noise: 4 independent channels, each 0-1, equal to\n// bloxdValueNoise2dLattice at integer coordinates. Repeats every 256 in x and\n// y. It blends in 1/256 steps, so stretching a small range of it shows bands.\nfn bloxdValueNoise2d(p: vec2f) -> vec4f { ... }\n\n// Random values at integer coordinates, the same in every frame and program:\n// 4 independent channels, each 0-1 in 256 levels. Repeats every 256 in x and\n// y. A cheap hash, e.g. a random value per block.\nfn bloxdValueNoise2dLattice(point: vec2i) -> vec4f { ... }\n\n// Smooth value noise in 3D: 4 independent channels, each 0-1. Repeats every\n// 256 along x, y and z, though slanted cuts and volumes wider than about 43\n// can show shifted copies, as can a 2D picture with time as z.\nfn bloxdValueNoise3d(p: vec3f) -> vec4f {\n    let z = floor(p.z);\n    let t = p.z - z;\n    let shift = vec2f(37.0, 81.0);\n    // Integer shifts wrapped to 0-255, exact for |z| < 65536.\n    let low = fract(z * shift / 256.0) * 256.0;\n    let high = fract((z + 1.0) * shift / 256.0) * 256.0;\n    let blend = t * t * (3.0 - 2.0 * t);\n    let lower = bloxdValueNoise2d(p.xy + low);\n    let upper = bloxdValueNoise2d(p.xy + high);\n    return mix(lower, upper, blend);\n}\n\n// bloxdValueNoise2d(p).x and its slope, as (value, d/dx, d/dy), in one read,\n// e.g. for a surface's tilt. Its value is within 2/255 of bloxdValueNoise2d's,\n// without its 1/256 steps. d/dx is 0 at integer x, and d/dy at integer y.\nfn bloxdValueNoise2dSlope(p: vec2f) -> vec3f { ... }\n\n// Smooth gradient noise (simplex): one channel, 0-1, centred on 0.5 and\n// mostly within 0.2-0.8. Repeats every 209 along three slanted directions.\nfn bloxdGradientNoise2d(p: vec2f) -> f32 {\n    let s = floor(p + dot(p, vec2f(0.366025403784439)));\n    let x0 = p - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    let g0 = bloxdValueNoise2dLattice(c).xy * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(c + vec2i(i1)).xy * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(c + 1).xy * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let n = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 2D that tiles every period (both > 0): 2\n// independent channels, each 0-1, centred on 0.5, with features about 0.7\n// across, stretched to fit whole grid cells into each period. Periods up to\n// 100 each way don't repeat within. For periods 1-64, seeds at least twice\n// the larger period apart (mod 256) give unrelated noise; closer ones can\n// give shifted copies.\nfn bloxdGradientNoise2dPeriodic(p: vec2f, period: vec2f, seed: vec2i) -> vec2f {\n    let steps = max(round(period * vec2f(1.2247449, 0.70710678)), vec2f(1.0));\n    // Wrapped to one period first, so far out only this division rounds.\n    let r = p / period;\n    let ab = (r - floor(r)) * steps * vec2f(0.577350269189626, 1.0);\n    let q = vec2f(ab.x + ab.y, ab.x - ab.y);\n    let s = floor(q + dot(q, vec2f(0.366025403784439)));\n    let x0 = q - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    // Corners wrap to the period as i + j and i - j do: the first by its\n    // remainder, the others 0-2 steps on along i + j and -1-1 along i - j.\n    let wrap = vec2i(steps);\n    let span = 2 * wrap;\n    let m = (vec2i(c.x + c.y, c.x - c.y) + wrap) % span;\n    let first = select(m, m + span, m < vec2i(0)) - wrap;\n    var u = first.x + vec3i(0, 1, 2);\n    var v = first.y + vec3i(0, i32(i1.x) - i32(i1.y), 0);\n    u = select(u, u - span.x, u >= vec3i(wrap.x));\n    v = select(v, v - span.y, v >= vec3i(wrap.y));\n    v = select(v, v + span.y, v < vec3i(-wrap.y));\n    // u + v is even, so the shifts halve exactly.\n    let tx = ((u + v) >> vec3u(1u)) + seed.x;\n    let ty = ((u - v) >> vec3u(1u)) + seed.y;\n    let g0 = bloxdValueNoise2dLattice(vec2i(tx.x, ty.x)) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(vec2i(tx.y, ty.y)) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(vec2i(tx.z, ty.z)) * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let nx = vec3f(dot(g0.xy, x0), dot(g1.xy, x1), dot(g2.xy, x2));\n    let ny = vec3f(dot(g0.zw, x0), dot(g1.zw, x1), dot(g2.zw, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * vec2f(dot(w * w, nx), dot(w * w, ny)));\n}\n\n// Smooth gradient noise (simplex) in 3D: one channel, 0-1, centred on 0.5\n// and mostly within 0.25-0.75; 0.5 at its grid's corners, e.g. at integer\n// coordinates that sum to a multiple of 3. Repeats along slanted directions,\n// the shortest about 34; a plane of constant z only every 362.\nfn bloxdGradientNoise3d(p: vec3f) -> f32 {\n    let s = floor(p + dot(p, vec3f(1.0 / 3.0)));\n    let x0 = p - s + dot(s, vec3f(1.0 / 6.0));\n    // One strict test, so ties (as at every integer p) step along x, then y.\n    let e = vec3f(step(x0.yz, x0.xy), select(0.0, 1.0, x0.z > x0.x));\n    let i1 = e * (1.0 - e.zxy);\n    let i2 = 1.0 - e.zxy * (1.0 - e);\n    let x1 = x0 - i1 + 1.0 / 6.0;\n    let x2 = x0 - i2 + 1.0 / 3.0;\n    let x3 = x0 - 0.5;\n    let k = vec2i(15, 109);\n    let c = vec3i(s);\n    let a = c.xy + c.z * k;\n    let o1 = vec3i(i1);\n    let o2 = vec3i(i2);\n    let g0 = bloxdValueNoise2dLattice(a).xyz * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1.xy + o1.z * k).xyz * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2.xy + o2.z * k).xyz * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + 1 + k).xyz * 2.0 - 1.0;\n    let d = vec4f(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3));\n    let n = vec4f(dot(g0, x0), dot(g1, x1), dot(g2, x2), dot(g3, x3));\n    var w = max(0.5 - d, vec4f(0.0));\n    w = w * w;\n    return saturate(0.5 + 33.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 4D: one channel, 0-1, centred on 0.5\n// and mostly within 0.3-0.7. Repeats along slanted directions, the shortest\n// about 14; a 3D cut of constant w only every 362. E.g. for seamless 2D loops,\n// with time on a circle in z and w.\nfn bloxdGradientNoise4d(p: vec4f) -> f32 {\n    let s = floor(p + dot(p, vec4f(0.309016994374947)));\n    let x0 = p - s + dot(s, vec4f(0.138196601125011));\n    // Each axis's rank by offset: corners step along the largest first.\n    let isX = step(x0.yzw, x0.xxx);\n    let isYZ = step(x0.zww, x0.yyz);\n    let rank = vec4f(isX.x + isX.y + isX.z, 1.0 - isX.x + isYZ.x + isYZ.y,\n        2.0 - isX.y - isYZ.x + isYZ.z, 3.0 - isX.z - isYZ.y - isYZ.z);\n    let i1 = saturate(rank - 2.0);\n    let i2 = saturate(rank - 1.0);\n    let i3 = saturate(rank);\n    let x1 = x0 - i1 + 0.138196601125011;\n    let x2 = x0 - i2 + 0.276393202250021;\n    let x3 = x0 - i3 + 0.414589803375032;\n    let x4 = x0 - 0.447213595499958;\n    let kz = vec2i(15, 109);\n    let kw = vec2i(195, 223);\n    let c = vec4i(s);\n    let a = c.xy + c.z * kz + c.w * kw;\n    let j1 = vec4i(i1);\n    let j2 = vec4i(i2);\n    let j3 = vec4i(i3);\n    let o1 = j1.xy + j1.z * kz + j1.w * kw;\n    let o2 = j2.xy + j2.z * kz + j2.w * kw;\n    let o3 = j3.xy + j3.z * kz + j3.w * kw;\n    let g0 = bloxdValueNoise2dLattice(a) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2) * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + o3) * 2.0 - 1.0;\n    let g4 = bloxdValueNoise2dLattice(a + 1 + kz + kw) * 2.0 - 1.0;\n    let d0 = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let d1 = vec2f(dot(x3, x3), dot(x4, x4));\n    let n0 = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    let n1 = vec2f(dot(g3, x3), dot(g4, x4));\n    var w0 = max(0.5 - d0, vec3f(0.0));\n    var w1 = max(0.5 - d1, vec2f(0.0));\n    w0 = w0 * w0;\n    w1 = w1 * w1;\n    return saturate(0.5 + 32.0 * (dot(w0 * w0, n0) + dot(w1 * w1, n1)));\n}\n\n// Texels along each side of the cloud texture.\nconst bloxdCloudTextureSize: i32 = 512;\n\n// The value the pack's bloxdCloudTexture hook gave this texel of the cloud\n// texture, which wraps. It's baked once: to move a pattern, offset the texels\n// you read. For no seam, the hook must repeat every bloxdCloudTextureSize too.\nfn bloxdCloudTexel(texel: vec2i) -> f32 { ... }\n\n// The signed distance, in texels, from a texel to the nearest of the other\n// kind (bloxdCloudTexture's values above 0 are one kind, the rest the other;\n// NaN may count as either), as the larger of |dx| and |dy|: negative from a\n// texel above 0, -1 or 1 beside an edge, capped at 16 either way. 0 where the\n// engine couldn't work it out.\nfn bloxdCloudSignedDistance(texel: vec2i) -> f32 { ... }\n\n// bloxdCloudSignedDistance counting only the texels ahead: those in the\n// quadrant the signs of direction point into, its edges along x and y included\n// (a 0 in direction counts as negative). From a texel where it's r, a march\n// that way, one texel along x or y at a time, can skip its next |r| - 1 steps.\nfn bloxdCloudSignedDistanceAhead(texel: vec2i, direction: vec2f) -> f32 { ... }\n\n// Using a fragment's position and normal, identify the block's world position.\n// Terrain looks half a block behind the face, and models 1/64 behind. Where\n// that point is inside a placed block model's own block, it gives that block.\nfn bloxdFragmentBlockPosition(position: vec3f, normal: vec3f) -> vec3i { ... }\n\nstruct BloxdVertexIn {\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n}\n\nstruct BloxdVertex {\n    position: vec3f,      // The render position output. Normals don't change.\n}\n\nstruct BloxdSurfaceIn {\n    colour: vec3f,        // RGB colour = texture * tint * ambient occlusion.\n    alpha: f32,           // Opacity.\n\n    // Enchanted items and armour only, all 0 for anything else.\n    enchantTier: u32,     // 1-5 for Tier 1-5.\n    enchantColour: vec4f, // RGB enchant colour, and its animated alpha.\n    enchantSpeed: f32,    // How fast the pattern moves, faster at higher tiers.\n\n    // Players and mobs only, 0 for anything else: RGB overlay colour, e.g. the\n    // red flash when hurt, and its alpha. bloxdLitColour mixes it into colour.\n    overlayColour: vec4f,\n\n    // These mean the same as in BloxdVertexIn, after the vertex hook.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n\n    // These are all 0 if the face has no texture. Most models use textureId 0.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\n// Each textureId has a name: bloxdTextureId followed by its texture pack file\n// name, e.g. bloxdTextureIdGrassTop for grass_top.png. For animated textures,\n// skip the frame number, e.g. bloxdTextureIdLava for lava0.png to lava7.png.\n// After bloxdTextureId, case and underscores don't matter.\n// See BLOCK_TEXTURES.md for a list of textureId names.\n\n// Raw RGBA colour of textureId at the given uv coordinates and round(mipLevel).\n// For animated textures, it takes the current animation frame into account.\n// Before tint and ambient occlusion. White if the face has no texture.\n// Faces with a texture of their own rather than an atlas one (players, mobs,\n// plants and other models) read it with textureId 0; other IDs read white.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexel(textureId: u32, uv: vec2f, mipLevel: f32) -> vec4f { ... }\n\n// Texel width and height of the textures bloxdTexel reads for round(mipLevel):\n// atlas textures, which all share the same size, or a face's own texture, e.g.\n// one player's skin. 1 by 1 for faces without any texture.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTextureSize(mipLevel: f32) -> vec2u { ... }\n\n// The 3x3 texels around uv, as bloxdTexel reads them at round(mipLevel): entry\n// (dy + 1) * 3 + dx + 1 is dx texels along u and dy along v, so [4] is uv's.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexelNeighbourhood(textureId: u32, uv: vec2f, mipLevel: f32) -> array<vec4f, 9> { ... }\n\nstruct BloxdSurface {\n    colour: vec3f,        // RGB colour output.\n#ifdef BLOXD_ALPHA\n    alpha: f32,           // Opacity output.\n#endif\n    emission: vec3f,      // Emissive RGB, added after lighting, before fog.\n    enchantColour: vec4f, // Enchant output, mixed in by bloxdLitColour.\n    overlayColour: vec4f, // Overlay output, mixed in by bloxdLitColour.\n}\n\n// blockLight, skyLight and heldLight are 0-1, from the 0-15 light levels on an\n// ease-out curve, e.g. 6->0.45, 12->0.92. They all exclude ambientLightColour.\n// bloxdLitColour lights a surface from these as the engine does.\nstruct BloxdLightIn {\n    litColour: vec3f,  // Lit and enchanted RGB colour, before emission and fog.\n    directional: f32,  // Summed Lambert from directional lights; 0 if none.\n    diffuse: vec3f,    // The material's RGB response to directional light.\n    emissive: vec3f,   // The material's RGB glow, added to directional light.\n    ambient: vec3f,    // RGB ambient colour, added to directional light.\n    blockLight: vec3f, // RGB block light; 0 when !bloxdLit().\n    skyLight: f32,     // Sky light; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n    skyLightColour: vec3f, // RGB colour of skyLight; 1 when !bloxdLit().\n    heldLight: vec3f,  // RGB held light; 0 when !bloxdLit() or no light held.\n    fogColour: vec3f,  // The game's RGB fog colour; 0 when the game has no fog.\n    fogAlpha: f32,     // 0 = no fog, 1 = only fogColour.\n\n    // These are the same as in BloxdSurfaceIn.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\nstruct BloxdLight {\n    colour: vec3f, // Final RGB colour, emission and fog included.\n}\n\n// Sunlight or moonlight reaching this fragment, along bloxdShadowDirection():\n// 0 in shadow, 1 lit. Falls as the sun or moon sets, and as faces turn away.\n// 1 on flags.emissive faces.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdShadow() -> f32 { ... }\n\n// Like bloxdShadow, but at a point between the camera (t = 0) and the fragment\n// (t = 1), t clamped. Blurred to whole blocks; players, mobs, items cast none.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadow(t: f32) -> f32 { ... }\n\n// The mean of bloxdAirShadow((i + offset) / count) for i = 0 to count - 1, in\n// one call. offset is clamped to 0-1, and count to 1 to 2^24.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadowSteps(offset: f32, count: u32) -> f32 { ... }\n\n#ifdef BLOXD_SCENE_DEPTH\n// The nearest opaque surface behind this fragment.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind { ... }\n#endif\n\nstruct BloxdOpaqueBehind {\n    hit: bool,       // False where nothing opaque is behind (sky).\n    position: vec3f, // The render position; 0 when !hit.\n    distance: f32,   // From the camera; 0 when !hit.\n}\n\n// The sky's colour in a direction, e.g. for reflections: what bloxdSkyLight\n// returns, or the skybox's in games with one. It has the Earth sky's small sun\n// disc, but not the fog or the day/night cycle's stars, sun and moon drawn over\n// the sky; in UI previews, one daytime colour. Where bloxdSkyLight discards,\n// so does the caller. Only valid in surface and light hooks other than\n// bloxdSkyLight, and in functions those hooks call.\nfn bloxdSky(direction: vec3f) -> vec3f { ... }\n\n// The Earth sky's colour at sky.position, as the engine draws it from sky's\n// luminance, turbidity, rayleigh, yCameraOffset and tint. For a sky of your\n// own, start from it and overwrite the colour.\nfn bloxdDefaultSkyLight(sky: BloxdSkyIn) -> BloxdSky { ... }\n\n// Sets how much of this sky pixel is covered, from 0 (clear, the default) to\n// 1; the last call counts. The stars, sun and moon show only through the share\n// left clear. Only the sky hook can use it; through bloxdSky it does nothing.\nfn bloxdSetCloudCover(cover: f32) { ... }\n\nstruct BloxdSkyIn {\n    position: vec3f,       // A render position on the Earth sky, far away.\n    direction: vec3f,      // Unit vector from the camera towards position.\n    screenPosition: vec2f, // This pixel, in pixels from the top left.\n\n    // The game's settings for the Earth sky, which bloxdDefaultSkyLight reads.\n    luminance: f32,        // Exposure, above 0: lower is brighter.\n    turbidity: f32,        // Haze: higher is hazier.\n    rayleigh: f32,         // Air scattering: higher is more saturated.\n    yCameraOffset: f32,    // Blocks below the camera the sky is seen from.\n    tint: vec3f,           // RGB colour the sky is multiplied by.\n\n    // Drawn over the sky after this hook, in order: fog, then the day/night\n    // cycle's stars, then its sun and moon. Opacities are 0 when hidden.\n    fogColour: vec3f,      // The game's RGB fog colour; 0 when it has no fog.\n    fogAlpha: f32,         // 0 = no fog, 1 = only fogColour.\n    sunOpacity: f32,\n    moonOpacity: f32,\n    starOpacity: f32,\n\n    // The game's light colours, as BloxdLightIn has them on lit blocks.\n    skyLightColour: vec3f,     // RGB colour of skyLight; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n}\n\nstruct BloxdSky {\n    colour: vec3f, // RGB colour output, before fog and dithering.\n}\n\nfn bloxdDefaultVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return BloxdVertex(vertex.position);\n}\n\nfn bloxdDefaultSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return BloxdSurface(\n        surface.colour,\n#ifdef BLOXD_ALPHA\n        surface.alpha,\n#endif\n        vec3f(0.0),\n        surface.enchantColour,\n        surface.overlayColour,\n    );\n}\n\n// Apply this fragment's fog to colour, as the engine does.\nfn bloxdApplyFog(colour: vec3f, light: BloxdLightIn) -> vec3f {\n    return mix(colour, light.fogColour, light.fogAlpha);\n}\n\n// How the face's material and angle light it: directional light on its\n// diffuse colour, plus its emissive and ambient terms, clamped to 0-1.\nfn bloxdShading(light: BloxdLightIn) -> vec3f {\n    let diffuse = light.directional * light.diffuse;\n    return saturate(diffuse + light.emissive + light.ambient);\n}\n\n// The world's light at this fragment: the brightest of block, sky and held\n// light, none below ambientLightColour.\nfn bloxdWorldLight(light: BloxdLightIn) -> vec3f {\n    let ambientLight = light.ambientLightColour;\n    let blockLight = ambientLight + light.blockLight * (1.0 - ambientLight);\n    let skyLight = mix(ambientLight, light.skyLightColour, light.skyLight);\n    let heldLight = ambientLight + light.heldLight * (1.0 - ambientLight);\n    return max(max(blockLight, skyLight), heldLight);\n}\n\n// The surface's colour lit as the engine does, before emission and fog:\n// mixed with overlayColour, then bloxdShading, then mixed with\n// enchantColour, then bloxdWorldLight.\nfn bloxdLitColour(surface: BloxdSurface, light: BloxdLightIn) -> vec3f {\n    let overlay = surface.overlayColour;\n    let overlaid = mix(surface.colour, overlay.rgb, overlay.a);\n    let shaded = bloxdShading(light) * overlaid;\n    let enchant = surface.enchantColour;\n    let enchanted = mix(shaded, enchant.rgb, enchant.a);\n    return max(enchanted * bloxdWorldLight(light), vec3f(0.0));\n}\n\nfn bloxdDefaultLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    let lit = bloxdLitColour(surface, light);\n    return BloxdLight(bloxdApplyFog(lit + surface.emission, light));\n}\n\n// If you want to override the default hooks, define some in your pack.\n// Each program only runs its own hooks: liquids use bloxdLiquid*; models,\n// such as block models, items, players and mobs, use bloxdModel*; terrain\n// uses bloxdTerrain*; and the Earth sky uses bloxdSkyLight. Skyboxes and\n// the sun, moon and stars don't use hooks.\n// To run the same code in more than one, call one function from each.\n// bloxdCloudTexel, bloxdCloudSignedDistance and bloxdCloudSignedDistanceAhead\n// need bloxdCloudTexture, which runs once per texel outside any draw: it can\n// call the noise functions, but no other function above, derivative or discard.\n\n// fn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky\n// fn bloxdCloudTexture(texel: vec2i) -> f32\n"
                        }, 7709: FF => {
                          FF.exports = "// Every hook here returns its engine default. Modify the return values to start\n// building a shader pack. If you delete a hook, the default is used instead.\n\n// All blocks but water and block models use terrain hooks.\n#ifndef BLOXD_STRICT\n// Strict games keep terrain where it is. Without the #ifndef, this hook would\n// turn the whole shader pack off there.\nfn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Water uses liquid hooks. To share code with another hook, define a function\n// and call it from both places.\n#ifndef BLOXD_STRICT\nfn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Models: block models such as slabs and plants, items, players and mobs.\n#ifndef BLOXD_STRICT\nfn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// The Earth sky, which most games show, uses the sky hook. Skyboxes and the\n// sun, moon and stars don't use hooks.\nfn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky {\n    return bloxdDefaultSkyLight(sky);\n}\n"
                        }, 7706: FF => {
                          FF.exports = "// WGSL's functions and types, as packs can use them. For reference only. Every\n// detail is in the WGSL spec (https://www.w3.org/TR/WGSL/#builtin-functions).\n\n// Not WGSL: these names say which types or sizes functions take and return.\n// Each is the same throughout a call: max(v, vec3f(0.0)), not max(v, 0.0).\n// ANY:     any scalar or vector, bool included.\n// NUMERIC: any non-bool scalar or vector.\n// FLOAT:   floating point NUMERIC types: f32, vec2f, vec3f or vec4f.\n// INT:     integer NUMERIC types: i32 or u32, or a vector of these.\n// SCALAR:  scalar NUMERIC types: i32, u32 or f32.\n// N/C/R:   any vector or matrix size: 2, 3 or 4.\n\n// Types:\n// Scalars: bool, i32, u32, f32.\n// Vectors: vecN<scalar>, or vecNf, vecNi and vecNu for f32, i32, u32.\n// Matrices: matCxR<f32>, C columns of R rows, or matCxRf for f32.\n// Arrays: array<type, length>, where length is a constant.\n// Pointers: ptr<function, type> and ptr<private, type>.\n// Constructors convert: f32(i), vec3f(0.5), vec4f(colour, 1.0), vec3i(normal).\n\n// With vectors, a function returning NUMERIC, FLOAT or INT works per component.\n// Outside its domain, such as sqrt(x) with x < 0, a function's result is\n// indeterminate, and can differ between GPUs. If constant arguments yield an\n// indeterminate result, as in sqrt(-1.0), the pack won't compile.\n\n// Firefox won't allow consts to call the following: mix, smoothstep, reflect,\n// refract, faceForward, transpose, determinant, quantizeToF16, modf, frexp,\n// ldexp, extractBits, insertBits, bitcast, pack* or unpack*. The same goes for\n// a var's starting value outside a function, and a switch case: use a let in a\n// function, or a literal or an if. In a let, give mix, smoothstep, transpose\n// or determinant one typed argument if all are plain numbers or consts made of\n// them, as in smoothstep(0.2f, 0.8, 0.5).\n\n// Absolute value, i.e. the value with positive sign and equal magnitude.\n// The most negative i32, -2147483648, is returned unchanged.\nfn abs(e: NUMERIC) -> NUMERIC { ... }\n\n// Keep e between low and high. Expects low to be no greater than high.\nfn clamp(e: NUMERIC, low: NUMERIC, high: NUMERIC) -> NUMERIC {\n    return min(max(e, low), high);\n}\n\n// The larger of e1 and e2.\nfn max(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e1 < e2);\n}\n\n// The smaller of e1 and e2.\nfn min(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e2 < e1);\n}\n\n// -1 for negative e. 1 for positive e. 0 otherwise. Rejects unsigned e (u32).\nfn sign(e: NUMERIC) -> NUMERIC {\n    return NUMERIC(e > NUMERIC(0)) - NUMERIC(e < NUMERIC(0));\n}\n\n// Inverse cosine (cos() -> e), in radians from 0 to bloxdPi.\n// Expects abs(e) <= 1.\nfn acos(e: FLOAT) -> FLOAT {\n    return atan2(sqrt(1.0 - e * e), e);\n}\n\n// Inverse hyperbolic cosine (cosh() -> e), at least 0. Expects e >= 1.\nfn acosh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e - 1.0));\n}\n\n// Inverse sine (sin() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\n// Expects abs(e) <= 1.\nfn asin(e: FLOAT) -> FLOAT {\n    return atan2(e, sqrt(1.0 - e * e));\n}\n\n// Inverse hyperbolic sine (sinh() -> e).\nfn asinh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e + 1.0));\n}\n\n// Inverse tangent (tan() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\nfn atan(e: FLOAT) -> FLOAT { ... }\n\n// Inverse tangent (tan() -> y/x), in radians from -bloxdPi to bloxdPi.\n// The signs of y and x determine the correct quadrant.\nfn atan2(y: FLOAT, x: FLOAT) -> FLOAT { ... }\n\n// Inverse hyperbolic tangent (tanh() -> e). Expects abs(e) < 1.\nfn atanh(e: FLOAT) -> FLOAT {\n    return log((1.0 + e) / (1.0 - e)) * 0.5;\n}\n\n// Round e up to a whole number: ceil(-1.5) gives -1.0.\nfn ceil(e: FLOAT) -> FLOAT { ... }\n\n// Cosine of e, an angle in radians.\nfn cos(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic cosine of e.\nfn cosh(e: FLOAT) -> FLOAT {\n    return (exp(e) + exp(-e)) * 0.5;\n}\n\n// Radians to degrees.\nfn degrees(e: FLOAT) -> FLOAT {\n    return e * 57.295779513082322865;\n}\n\n// 2.71828 to the power of e (log() -> e).\nfn exp(e: FLOAT) -> FLOAT { ... }\n\n// 2 to the power of e (log2() -> e).\nfn exp2(e: FLOAT) -> FLOAT { ... }\n\n// Round e down to a whole number: floor(-1.5) gives -2.0.\nfn floor(e: FLOAT) -> FLOAT { ... }\n\n// Multiply e1 by e2, then add e3. Offers better numeric precision on some GPUs.\nfn fma(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * e2 + e3;\n}\n\n// How far e is above floor(e), from 0 to 1: fract(-1.25) gives 0.75.\nfn fract(e: FLOAT) -> FLOAT {\n    return e - floor(e);\n}\n\n// 1 divided by sqrt(e). Expects e > 0.\nfn inverseSqrt(e: FLOAT) -> FLOAT {\n    return 1.0 / sqrt(e);\n}\n\n// Reverse frexp: e1 times the e2-th power of 2, e.g. ldexp(0.75, 1) gives 1.5.\nfn ldexp(e1: f32, e2: i32) -> f32 {\n    return e1 * exp2(f32(e2));\n}\n\nfn ldexp(e1: vecNf, e2: vecNi) -> vecNf {\n    return e1 * exp2(vecNf(e2));\n}\n\n// Natural logarithm (exp() -> e). Expects e > 0.\nfn log(e: FLOAT) -> FLOAT { ... }\n\n// Base 2 logarithm (exp2() -> e). Expects e > 0.\nfn log2(e: FLOAT) -> FLOAT { ... }\n\n// Linear interpolation (lerp) between e1 and e2 using interpolation factor e3,\n// which can be an f32 even when FLOAT is a vector.\nfn mix(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * (1.0 - e3) + e2 * e3;\n}\n\n// Raise e1 to the power of e2. Expects e1 >= 0.\nfn pow(e1: FLOAT, e2: FLOAT) -> FLOAT {\n    return exp2(e2 * log2(e1));\n}\n\n// Round e to f16 precision, keeping it an f32. Expects abs(e) <= 65504.\nfn quantizeToF16(e: FLOAT) -> FLOAT { ... }\n\n// Degrees to radians.\nfn radians(e: FLOAT) -> FLOAT {\n    return e * 0.017453292519943295474;\n}\n\n// Round e to the nearest whole number. Halves go to even: 2.5 gives 2.0.\nfn round(e: FLOAT) -> FLOAT { ... }\n\n// Keep e between 0 and 1.\nfn saturate(e: FLOAT) -> FLOAT {\n    return clamp(e, FLOAT(0.0), FLOAT(1.0));\n}\n\n// Sine of e, an angle in radians.\nfn sin(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic sine of e.\nfn sinh(e: FLOAT) -> FLOAT {\n    return (exp(e) - exp(-e)) * 0.5;\n}\n\n// A smooth step(): 0 at edge0, 1 at edge1, flat beyond and curved between.\nfn smoothstep(edge0: FLOAT, edge1: FLOAT, x: FLOAT) -> FLOAT {\n    let t = saturate((x - edge0) / (edge1 - edge0));\n    return t * t * (3.0 - 2.0 * t);\n}\n\n// Square root. Expects e >= 0.\nfn sqrt(e: FLOAT) -> FLOAT { ... }\n\n// 1 when x >= edge, else 0.\nfn step(edge: FLOAT, x: FLOAT) -> FLOAT {\n    return select(FLOAT(0.0), FLOAT(1.0), edge <= x);\n}\n\n// Tangent of e, an angle in radians.\nfn tan(e: FLOAT) -> FLOAT {\n    return sin(e) / cos(e);\n}\n\n// Hyperbolic tangent of e.\nfn tanh(e: FLOAT) -> FLOAT {\n    return sinh(e) / cosh(e);\n}\n\n// Round e towards 0: trunc(-1.5) gives -1.0.\nfn trunc(e: FLOAT) -> FLOAT { ... }\n\n// There's no mod(): x % y truncates, keeping x's sign.\n// For GLSL's mod(x, y), use x - y * floor(x / y).\n\n// For each float, separate the fractional part from the whole-number part.\n// Shaders can't name the return types, so use let result = modf(e).\n// Then result.whole is trunc(e), and result.fract is e - result.whole.\nfn modf(e: FLOAT) -> struct { fract: FLOAT, whole: FLOAT } { ... }\n\n// For each float, separate the fraction (mantissa) from the integer exponent.\n// .fract * exp2(.exp) = e, with abs(.fract) at least 0.5, but less than 1.0, so\n// frexp(1.5) gives .fract 0.75 and .exp 1. For 0.0, .fract is 0.0, .exp is 0.\n// Shaders can't name the return types, so use let result = frexp(e).\n// Then result.fract is the mantissa and result.exp is the integer exponent.\nfn frexp(e: f32) -> struct { fract: f32, exp: i32 } { ... }\nfn frexp(e: vecNf) -> struct { fract: vecNf, exp: vecNi } { ... }\n\n// Cross product: a vector at right angles to both e1 and e2, or 0 when they're\n// parallel.\nfn cross(e1: vec3f, e2: vec3f) -> vec3f {\n    return vec3f(\n        e1.y * e2.z - e1.z * e2.y,\n        e1.z * e2.x - e1.x * e2.z,\n        e1.x * e2.y - e1.y * e2.x,\n    );\n}\n\n// The distance between points e1 and e2.\nfn distance(e1: FLOAT, e2: FLOAT) -> f32 {\n    return length(e1 - e2);\n}\n\n// Dot product: the sum of e1[i] * e2[i]. With unit vectors, it's the cosine\n// of the angle between them.\nfn dot(e1: vecN<SCALAR>, e2: vecN<SCALAR>) -> SCALAR {\n    var sum = SCALAR(0);\n    for (var i = 0; i < N; i++) {\n        sum += e1[i] * e2[i];\n    }\n    return sum;\n}\n\n// e1 if dot(e2, e3) < 0, else -e1. faceForward(n, d, n) turns a normal n to\n// face against a direction d.\nfn faceForward(e1: vecNf, e2: vecNf, e3: vecNf) -> vecNf {\n    return select(-e1, e1, dot(e2, e3) < 0.0);\n}\n\n// The length of e, its distance from 0.\nfn length(e: vecNf) -> f32 {\n    return sqrt(dot(e, e));\n}\n\nfn length(e: f32) -> f32 {\n    return abs(e);\n}\n\n// Scale e to length 1, keeping its direction. Expects length(e) > 0.\nfn normalize(e: vecNf) -> vecNf {\n    return e / length(e);\n}\n\n// Direction e1 reflected off a surface with normal e2. Expects e2 to have\n// length 1.\nfn reflect(e1: vecNf, e2: vecNf) -> vecNf {\n    return e1 - 2.0 * dot(e2, e1) * e2;\n}\n\n// Direction e1 bent through a surface with normal e2, where e3 is the ratio\n// of refractive indices, e.g. 1.0/1.33 from air into water. 0 where it\n// reflects instead. Expects e1 and e2 to have length 1.\nfn refract(e1: vecNf, e2: vecNf, e3: f32) -> vecNf {\n    let k = 1.0 - e3 * e3 * (1.0 - dot(e2, e1) * dot(e2, e1));\n    if (k < 0.0) {\n        return vecNf(0.0);\n    }\n    return e3 * e1 - (e3 * dot(e2, e1) + sqrt(k)) * e2;\n}\n\n// How much e scales area or volume, negative if it flips. There's no inverse().\nfn determinant(e: matNxN<f32>) -> f32 { ... }\n\n// e with its rows and columns swapped.\nfn transpose(e: matCxR<f32>) -> matRxC<f32> {\n    var t: matRxC<f32>;\n    for (var col = 0; col < C; col++) {\n        for (var row = 0; row < R; row++) {\n            t[row][col] = e[col][row];\n        }\n    }\n    return t;\n}\n\n// Bit 0 is the lowest.\n\n// The number of 0 bits above the highest 1 bit: 32 when e is 0.\nfn countLeadingZeros(e: INT) -> INT { ... }\n\n// The number of 1 bits.\nfn countOneBits(e: INT) -> INT { ... }\n\n// The number of 0 bits below the lowest 1 bit: 32 when e is 0.\nfn countTrailingZeros(e: INT) -> INT { ... }\n\n// e's bits in reverse order: bit 0 swaps with bit 31, bit 1 with 30, etc.\nfn reverseBits(e: INT) -> INT { ... }\n\n// The count bits of e starting at bit offset, moved down to bit 0. For i32,\n// the highest of them also fills every bit above. Expects offset + count <= 32.\nfn extractBits(e: INT, offset: u32, count: u32) -> INT { ... }\n\n// e with count bits starting at bit offset replaced by the lowest count bits\n// of newbits. Expects offset + count <= 32.\nfn insertBits(e: INT, newbits: INT, offset: u32, count: u32) -> INT { ... }\n\n// The index of the highest 1 bit, or for a negative i32 the highest 0 bit.\n// All bits set (-1 as i32) when there's no such bit.\nfn firstLeadingBit(e: INT) -> INT { ... }\n\n// The index of the lowest 1 bit. All bits set (-1 as i32) when e is 0.\nfn firstTrailingBit(e: INT) -> INT { ... }\n\n// Whether every component of e is true.\nfn all(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (!e[i]) {\n            return false;\n        }\n    }\n    return true;\n}\n\n// Whether any component of e is true.\nfn any(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (e[i]) {\n            return true;\n        }\n    }\n    return false;\n}\n\n// Choose between f and t based on cond. The argument order may surprise you.\n// WGSL has no ternary operator (cond ? t : f). All arguments are evaluated.\n// When ANY is a vector, cond can be a vecN<bool>.\nfn select(f: ANY, t: ANY, cond: bool) -> ANY {\n    if (cond) {\n        return t;\n    }\n    return f;\n}\n\n// Read the bits of e as type TO, e.g. bitcast<u32>(x) for hashing.\n// TO and FROM are NUMERIC types of the same size.\nfn bitcast<TO>(e: FROM) -> TO { ... }\n\n// Floats packed into a u32's bits, and unpacked. The spec rounds halves up;\n// some GPUs round them to even.\n\n// Pack four floats, clamped to -1 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8snorm(e: vec4f) -> u32 {\n    let v = vec4i(floor(0.5 + 127.0 * clamp(e, vec4f(-1.0), vec4f(1.0))));\n    let bytes = bitcast<vec4u>(v) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack four floats, clamped to 0 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8unorm(e: vec4f) -> u32 {\n    let bytes = vec4u(floor(0.5 + 255.0 * saturate(e)));\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack two floats, clamped to -1 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16snorm(e: vec2f) -> u32 {\n    let v = vec2i(floor(0.5 + 32767.0 * clamp(e, vec2f(-1.0), vec2f(1.0))));\n    let halves = bitcast<vec2u>(v) & vec2u(0xffff);\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats, clamped to 0 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16unorm(e: vec2f) -> u32 {\n    let halves = vec2u(floor(0.5 + 65535.0 * saturate(e)));\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats into a u32 as f16s: e.x in bits 0-15, e.y above.\n// Expects abs(e) <= 65504.\nfn pack2x16float(e: vec2f) -> u32 { ... }\n\n// Reverse pack4x8snorm: four floats from -1 to 1.\nfn unpack4x8snorm(e: u32) -> vec4f {\n    let v = bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n    return max(vec4f(v) / 127.0, vec4f(-1.0));\n}\n\n// Reverse pack4x8unorm: four floats from 0 to 1.\nfn unpack4x8unorm(e: u32) -> vec4f {\n    let v = (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n    return vec4f(v) / 255.0;\n}\n\n// Reverse pack2x16snorm: two floats from -1 to 1.\nfn unpack2x16snorm(e: u32) -> vec2f {\n    let v = bitcast<vec2i>(vec2u(e) << vec2u(16, 0)) >> vec2u(16);\n    return max(vec2f(v) / 32767.0, vec2f(-1.0));\n}\n\n// Reverse pack2x16unorm: two floats from 0 to 1.\nfn unpack2x16unorm(e: u32) -> vec2f {\n    let v = (vec2u(e) >> vec2u(0, 16)) & vec2u(0xffff);\n    return vec2f(v) / 65535.0;\n}\n\n// Reverse pack2x16float.\nfn unpack2x16float(e: u32) -> vec2f { ... }\n\n// Four 8-bit integers in a u32. These come from a WGSL language extension that\n// Chrome and Edge have had since version 123, and Firefox and Safari since\n// their first WebGPU release; a pack calling one won't compile in an older\n// browser.\n\n// Pack the lowest 8 bits of each of e's i32s into a u32: e.x in bits 0-7, etc.\nfn pack4xI8(e: vec4i) -> u32 {\n    let bytes = bitcast<vec4u>(e) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Like pack4xI8, for u32s.\nfn pack4xU8(e: vec4u) -> u32 {\n    let bytes = e & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// pack4xI8, with e clamped to -128 to 127 first.\nfn pack4xI8Clamp(e: vec4i) -> u32 {\n    return pack4xI8(clamp(e, vec4i(-128), vec4i(127)));\n}\n\n// pack4xU8, with e clamped to 0 to 255 first.\nfn pack4xU8Clamp(e: vec4u) -> u32 {\n    return pack4xU8(clamp(e, vec4u(0), vec4u(255)));\n}\n\n// Reverse pack4xI8: four i32s from -128 to 127.\nfn unpack4xI8(e: u32) -> vec4i {\n    return bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n}\n\n// Reverse pack4xU8: four u32s from 0 to 255.\nfn unpack4xU8(e: u32) -> vec4u {\n    return (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n}\n\n// dot() of the 4 i32s in e1 and e2, as unpack4xI8 reads them.\nfn dot4I8Packed(e1: u32, e2: u32) -> i32 {\n    return dot(unpack4xI8(e1), unpack4xI8(e2));\n}\n\n// dot() of the 4 u32s in e1 and e2, as unpack4xU8 reads them.\nfn dot4U8Packed(e1: u32, e2: u32) -> u32 {\n    return dot(unpack4xU8(e1), unpack4xU8(e2));\n}\n\n// Derivatives: how much e changes from one pixel to the next. Only in code a\n// surface or light hook reaches, and not where a per-fragment value, such as\n// a hook input, decides whether the call runs:\n// - inside an if, loop or switch that tests one\n// - after an early return under such a test\n// - right of a && or || that starts with one\n// Coarse versions can share one value across each 2x2 block of pixels; Fine\n// versions can't. The plain names might be either, chosen by the GPU.\n\n// The change in e from this pixel to the one on its right.\nfn dpdx(e: FLOAT) -> FLOAT { ... }\nfn dpdxCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdxFine(e: FLOAT) -> FLOAT { ... }\n\n// The change in e from this pixel to the one above it, same behaviour as GLSL.\n// Normally in WGSL, dpdy looks at the one below, so the engine negates it.\nfn dpdy(e: FLOAT) -> FLOAT { ... }\nfn dpdyCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdyFine(e: FLOAT) -> FLOAT { ... }\n\n// The total magnitude of changes in e to the right and above.\nfn fwidth(e: FLOAT) -> FLOAT {\n    return abs(dpdx(e)) + abs(dpdy(e));\n}\n\n// fwidth, from the Coarse derivatives.\nfn fwidthCoarse(e: FLOAT) -> FLOAT {\n    return abs(dpdxCoarse(e)) + abs(dpdyCoarse(e));\n}\n\n// fwidth, from the Fine derivatives.\nfn fwidthFine(e: FLOAT) -> FLOAT {\n    return abs(dpdxFine(e)) + abs(dpdyFine(e));\n}\n\n// Not available in packs, and what to use instead:\n// - f16: use f32. quantizeToF16 rounds to f16 precision, and pack2x16float\n//   stores two f16s in a u32.\n// - Textures, samplers and texture*: surface and light hooks can read atlas\n//   textures with bloxdTexel, bloxdTexelNeighbourhood and bloxdTextureSize,\n//   and any hook can read a built-in noise texture through the noise\n//   functions (bloxdValueNoise* and bloxdGradientNoise*).\n// - Buffers, buffer* and arrayLength: put data in a const array<type, length>.\n// - Atomics, atomic*, storageBarrier, textureBarrier, workgroupBarrier and\n//   workgroupUniformLoad: use a var. Each vertex and pixel gets its own.\n// - subgroup* and quad*: dpdx and dpdy give changes from one pixel to the next.\n"
                        }
                      }; Object.freeze(modules);
                      for (const FF in modules) Object.freeze(modules[FF]);