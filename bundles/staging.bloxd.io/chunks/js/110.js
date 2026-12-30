export const id = 110;
export const ids = [110, 134];
export const modules = {
    8405: (ww, dw, xw) => {
        xw.r(dw), xw.d(dw, {
          default: () => DO
        });
        var sw = xw(66),
          Kw = xw(1412),
          ow = xw.n(Kw),
          vw = xw(2132),
          Ow = xw(2138),
          Ww = xw(14),
          Sw = xw(77),
          Cw = xw(8413),
          Hw = xw(8427),
          bw = xw(8433),
          mw = xw(6096),
          Dw = xw(1446);
        const Yw = "/textures/docs/icons";

        function tw(ww) {
          let {
            name: dw,
            isTinted: xw,
            className: sw,
            style: Kw
          } = ww;
          const vw = `${Yw}/${dw}.png`;
          return xw ? (0, Dw.jsxs)("span", {
            className: ow()("DocsPixelIcon", "Tinted", sw),
            "aria-hidden": "true",
            style: Kw,
            children: [(0, Dw.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${vw}")`,
                WebkitMaskImage: `url("${vw}")`
              }
            }), (0, Dw.jsx)("img", {
              src: vw,
              alt: ""
            })]
          }) : (0, Dw.jsx)("img", {
            className: ow()("DocsPixelIcon", sw),
            src: vw,
            alt: "",
            "aria-hidden": "true",
            style: Kw
          })
        }
        const Mw = 1500;

        function nw() {
          const [ww, dw] = (0, sw.useState)(null);
          (0, sw.useEffect)((() => {
            if (null === ww) return;
            const xw = setTimeout((() => {
              dw(null)
            }), Mw);
            return () => {
              clearTimeout(xw)
            }
          }), [ww]);
          return [ww, ww => {
            (0, mw.g)(ww).then((() => {
              dw({
                text: ww,
                failed: !1
              })
            }), (xw => {
              console.error("Could not copy to the clipboard", xw), dw({
                text: ww,
                failed: !0
              })
            }))
          }]
        }

        function Vw(ww) {
          let {
            text: dw,
            label: xw,
            className: sw
          } = ww;
          const [Kw, vw] = nw(), Ow = !1 === (null === Kw || void 0 === Kw ? void 0 : Kw.failed);
          return (0, Dw.jsxs)("button", {
            type: "button",
            className: ow()("DocsCopyButton", sw, {
              Copied: Ow
            }),
            title: "Copy to clipboard",
            "aria-label": xw ? void 0 : `Copy ${dw}`,
            onClick: ww => {
              ww.stopPropagation(), vw(dw)
            },
            children: [(0, Dw.jsx)(tw, {
              name: Ow ? "check" : "copy"
            }), xw && (0, Dw.jsx)("span", {
              children: Ow ? "Copied" : null !== Kw && void 0 !== Kw && Kw.failed ? "Copy failed" : xw
            })]
          })
        }
        const Iw = "vec[234N][fiuh]?|mat[234CRN]x[234CRN][fh]?",
          Nw = new RegExp(`(?:${Iw}|array|ptr)<[^<>]*(?:<[^<>]*>[^<>]*)?>|(?:vec[234N][fiuh]|mat[234CRN]x[234CRN][fh]|f32|f16|i32|u32)\\b`, "y");

        function Pw(ww, dw) {
          let xw = "",
            sw = 0;
          for (; sw < ww.length;) {
            var Kw;
            const ow = null !== (Kw = ww[sw - 1]) && void 0 !== Kw ? Kw : " ",
              vw = !/[\w`#.]/.test(ow) ? yw(ww, sw, dw) : 0;
            vw > 0 ? (xw += `\`${ww.slice(sw,sw+vw)}\``, sw += vw) : (xw += ww[sw], sw++)
          }
          return xw
        }

        function yw(ww, dw, xw) {
          var sw;
          const Kw = ww.slice(dw),
            ow = /^#(?:ifdef|ifndef|else|endif|define)\b/.exec(Kw);
          if (ow) return ow[0].length;
          const vw = /^[\w-]+\.(?:png|md|wgsl|json|zip)\b/.exec(Kw);
          if (vw) return vw[0].length;
          Nw.lastIndex = 0;
          const Ow = Nw.exec(Kw);
          if (Ow) return Ow[0].length + fw(Kw, Ow[0].length);
          const Ww = /^!?([A-Za-z_]\w*)/.exec(Kw);
          if (!Ww) return 0;
          const Sw = Ww[1],
            Cw = /^(?:bloxd[A-Z0-9]|Bloxd[A-Z]|BLOXD_)/.test(Sw);
          let Hw = Ww[0].length;
          if ((Cw || /^[a-z]/.test(Sw)) && "*" === Kw[Hw] && !/\w/.test(null !== (sw = Kw[Hw + 1]) && void 0 !== sw ? sw : "")) return Hw + 1;
          const bw = /^<[\w<>, ]*>/.exec(Kw.slice(Hw)),
            mw = Hw + (bw && xw.has(Sw) ? bw[0].length : 0),
            Dw = fw(Kw, mw);
          if (Dw > 0 && (Cw || xw.has(Sw))) Hw = mw + Dw;
          else if (!Cw && ! function(ww, dw) {
              return dw.has(ww) && !Ew.has(ww) || /^[a-z][a-z0-9]*[A-Z0-9]\w*$/.test(ww)
            }(Sw, xw)) return 0;
          const Yw = /^(?:\.[A-Za-z_]\w*)+/.exec(Kw.slice(Hw));
          return Hw + (Yw ? Yw[0].length : 0)
        }
        const Ew = new Set("abs all any ceil clamp cross degrees distance dot exp floor length log max min pow radians round select sign step".split(" "));

        function fw(ww, dw) {
          if ("(" !== ww[dw]) return 0;
          let xw = 0;
          for (let sw = dw; sw < ww.length; sw++)
            if ("(" === ww[sw]) xw++;
            else if (")" === ww[sw] && (xw--, 0 === xw)) return sw - dw + 1;
          return 0
        }

        function Jw(ww, dw) {
          const xw = [];
          let sw = [],
            Kw = [],
            ow = !1;
          const vw = () => {
              sw.length > 0 && (xw.push(Pw(sw.join(" "), dw)), sw = [])
            },
            Ow = () => {
              Kw.length > 0 && (xw.push(Kw.map((ww => `- ${Pw(ww,dw)}`)).join("\n")), Kw = []), ow = !1
            };
          for (const Ww of ww) {
            const ww = /^([A-Z][A-Z/]+):\s+(.*)$/.exec(Ww);
            "" === Ww.trim() ? (vw(), Ow()) : Ww.startsWith("- ") ? (vw(), Kw.push(Ww.slice(2))) : ww ? (vw(), Kw.push(`**${ww[1]}**: ${ww[2]}`)) : /^\s/.test(Ww) && Kw.length > 0 ? Kw[Kw.length - 1] += ` ${Ww.trim()}` : ow ? Kw.push(Ww) : /^\w+:$/.test(Ww) && 0 === sw.length ? (Ow(), sw.push(Ww), vw(), ow = !0) : (Ow(), sw.push(Ww))
          }
          return vw(), Ow(), xw.join("\n\n")
        }
        Cw.b.registerLanguage("javascript", Hw.e), Cw.b.registerLanguage("typescript", bw.d), Cw.b.registerLanguage("wgsl", (function(ww) {
          return {
            name: "WGSL",
            keywords: {
              keyword: "alias break case const const_assert continue continuing default discard else fn for if let loop override return struct switch var while private function",
              type: "bool f16 f32 i32 u32 array atomic ptr",
              literal: ["true", "false"]
            },
            contains: [ww.C_LINE_COMMENT_MODE, ww.C_BLOCK_COMMENT_MODE, {
              scope: "meta",
              match: /^\s*#(?:ifdef|ifndef|else|endif|define)\b.*$/
            }, {
              scope: "type",
              match: new RegExp(`\\b(?:${Iw}|Bloxd\\w*)\\b`)
            }, {
              scope: "number",
              match: /\b(?:0[xX][0-9a-fA-F]+|\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)[fhiu]?\b/
            }, {
              scope: "title.function",
              match: /\b(?!(?:if|for|while|switch|return|loop)\b)[A-Za-z_]\w*(?=\s*(?:<[\w<>, ]*>)?\()/
            }]
          }
        }));
        const pw = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript",
            wgsl: "wgsl"
          },
          Tw = {
            javascript: "JavaScript",
            typescript: "TypeScript",
            wgsl: "WGSL"
          },
          Uw = 24;

        function iw(ww) {
          let {
            code: dw,
            lang: xw,
            compact: Kw = !1
          } = ww;
          const vw = (0, sw.useMemo)((() => function(ww, dw) {
              const xw = pw[dw];
              return xw ? Cw.b.highlight(ww, {
                language: xw
              }).value : ww.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(dw, xw)), [dw, xw]),
            Ow = dw.split("\n").length,
            Ww = !Kw && Ow > Uw + 6,
            [Sw, Hw] = (0, sw.useState)(!1),
            bw = pw[xw];
          return (0, Dw.jsxs)("div", {
            className: ow()("DocsCodeBlock", {
              Compact: Kw,
              Collapsed: Ww && !Sw
            }),
            children: [!Kw && (0, Dw.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, Dw.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: bw ? Tw[bw] : "Text"
              }), (0, Dw.jsx)(Vw, {
                text: dw,
                label: "Copy"
              })]
            }), (0, Dw.jsx)("pre", {
              children: (0, Dw.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: vw
                }
              })
            }), Ww && (0, Dw.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": Sw,
              onClick: () => {
                Hw(!Sw)
              },
              children: [(0, Dw.jsx)(tw, {
                name: Sw ? "chevron-up" : "chevron-down"
              }), Sw ? "Show less" : `Show all ${Ow} lines`]
            })]
          })
        }
        var aw = xw(8478);
        var Aw = xw(8441);
        const jw = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function hw(ww) {
          const dw = new Map;
          let xw, sw = [],
            Kw = !1;
          const ow = () => {
            xw && dw.set(xw.name, xw.lines.join("\n").trimEnd())
          };
          for (const vw of ww.split("\n")) {
            const ww = vw.match(jw);
            Kw || vw.startsWith("/*") ? (Kw || (ow(), xw = void 0), sw.push(vw), Kw = !vw.includes("*/")) : ww ? (ow(), xw = {
              name: ww[1],
              lines: [...sw, vw]
            }, sw = []) : xw && (vw.startsWith(" ") || vw.startsWith("\t") || /^[}\])|]/.test(vw)) ? xw.lines.push(vw) : xw && "" !== vw.trim() && (ow(), xw = void 0)
          }
          return ow(), dw
        }
        var qw = xw(8456),
          uw = xw(8462),
          rw = xw(8471);
        const lw = "# Block Textures\n\nThe 1034 block textures a shader pack can name, the texture pack files and the\nblocks that use them. After `bloxdTextureId`, case and underscores don't matter,\nso `bloxdTextureIdGrassTop` and `bloxdTextureId_grass_top` are the same texture.\nAnimated textures are named without their frame number.\nSee `bloxdTexel` in `bloxd-api.wgsl` for how to read them.\n\n| Name                                           | File                                          | Blocks |\n| ---------------------------------------------- | --------------------------------------------- | --- |\n| `bloxdTextureIdAlloyKilnBack`                  | `alloy_kiln_back.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnFront`                 | `alloy_kiln_front.png`                        | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSide`                  | `alloy_kiln_side.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSideRunning`           | `alloy_kiln_side_running0.png` (0-3)          | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnTop`                   | `alloy_kiln_top.png`                          | Alloy Kiln |\n| `bloxdTextureIdAndesiteBrick`                  | `andesite_brick.png`                          | Andesite Bricks, Andesite Bricks Slab, Andesite Bricks Stairs |\n| `bloxdTextureIdAppleBlockBottom`               | `apple_block_bottom.png`                      | Apple Block |\n| `bloxdTextureIdAppleBlockSide`                 | `apple_block_side.png`                        | Apple Block |\n| `bloxdTextureIdAppleBlockTop`                  | `apple_block_top.png`                         | Apple Block |\n| `bloxdTextureIdArmourLuckyBlock`               | `armour_lucky_block.png`                      | Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockRare`           | `armour_lucky_block_rare.png`                 | Rare Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockSuper`          | `armour_lucky_block_super.png`                | Super Armour Lucky Block |\n| `bloxdTextureIdAsh`                            | `ash.png`                                     | Ash |\n| `bloxdTextureIdAtomicBenchSide`                | `atomic_bench_side.png`                       | Atomic Bench |\n| `bloxdTextureIdAtomicBenchTop`                 | `atomic_bench_top.png`                        | Atomic Bench |\n| `bloxdTextureIdAtomicBombSide`                 | `atomic_bomb_side.png`                        | Atomic Bomb |\n| `bloxdTextureIdAtomicBombTop`                  | `atomic_bomb_top.png`                         | Atomic Bomb |\n| `bloxdTextureIdAtomicSpire`                    | `atomic_spire.png`                            | _Atomic Spire |\n| `bloxdTextureIdAutoBenchBack`                  | `auto_bench_back.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchFront`                 | `auto_bench_front.png`                        | Assembler |\n| `bloxdTextureIdAutoBenchSide`                  | `auto_bench_side.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchSideRunning`           | `auto_bench_side_running0.png` (0-3)          | Assembler |\n| `bloxdTextureIdAutoBenchTop`                   | `auto_bench_top.png`                          | Assembler |\n| `bloxdTextureIdAutocrafterBottom`              | `autocrafter_bottom.png`                      | Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteBottom`        | `autocrafter_lunite_bottom.png`               | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteSide`          | `autocrafter_lunite_side.png`                 | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterSide`                | `autocrafter_side.png`                        | Auto Crafter |\n| `bloxdTextureIdBananaBlockSide`                | `banana_block_side.png`                       | Banana Block |\n| `bloxdTextureIdBananaBlockTop`                 | `banana_block_top.png`                        | Banana Block |\n| `bloxdTextureIdBatteryCasing`                  | `battery_casing.png`                          | Battery Casing, Battery Controller |\n| `bloxdTextureIdBatteryCell`                    | `battery_cell.png`                            | Battery Cell |\n| `bloxdTextureIdBatteryCellBottom`              | `battery_cell_bottom.png`                     | Battery Cell |\n| `bloxdTextureIdBatteryCellRunning`             | `battery_cell_running0.png` (0-3)             | Battery Cell |\n| `bloxdTextureIdBatteryCellTop`                 | `battery_cell_top.png`                        | Battery Cell |\n| `bloxdTextureIdBatteryControllerFront`         | `battery_controller_front.png`                | Battery Controller |\n| `bloxdTextureIdBatteryControllerFrontRunning`  | `battery_controller_front_running0.png` (0-3) | Battery Controller |\n| `bloxdTextureIdBeacon`                         | `beacon.png`                                  | Beacon |\n| `bloxdTextureIdBedrock`                        | `bedrock.png`                                 | Bedrock |\n| `bloxdTextureIdBeetrootBlockBottom`            | `beetroot_block_bottom.png`                   | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockSide`              | `beetroot_block_side.png`                     | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockTop`               | `beetroot_block_top.png`                      | Beetroot Block |\n| `bloxdTextureIdBeltDropSide`                   | `belt_drop_side.png`                          | Belt Drop |\n| `bloxdTextureIdBeltDropTop`                    | `belt_drop_top.png`                           | Belt Drop |\n| `bloxdTextureIdBeltLiftSide`                   | `belt_lift_side.png`                          | Belt Lift |\n| `bloxdTextureIdBeltLiftTop`                    | `belt_lift_top.png`                           | Belt Lift |\n| `bloxdTextureIdBeltLoaderSlabFront`            | `belt_loader_slab_front.png`                  | Belt Loader |\n| `bloxdTextureIdBeltLoaderTop`                  | `belt_loader_top.png`                         | Belt Loader |\n| `bloxdTextureIdBeltTunnelBack`                 | `belt_tunnel_back.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelExitTop`              | `belt_tunnel_exit_top.png`                    | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelMouth`                | `belt_tunnel_mouth.png`                       | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelSide`                 | `belt_tunnel_side.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelTop`                  | `belt_tunnel_top.png`                         | Belt Tunnel |\n| `bloxdTextureIdBlackConcrete`                  | `black_concrete.png`                          | Black Concrete, Black Concrete Slab, Black Concrete Stairs |\n| `bloxdTextureIdBlackGlazedTerracotta`          | `black_glazed_terracotta.png`                 | Black Ceramic |\n| `bloxdTextureIdBlackPlanks`                    | `black_planks.png`                            | Black Planks |\n| `bloxdTextureIdBlackPortal`                    | `black_portal0.png` (0-3)                     | Black Portal |\n| `bloxdTextureIdBlackSpawnBlockSide`            | `black_spawn_block_side.png`                  | Spawn Block (Black) |\n| `bloxdTextureIdBlackSpawnBlockTop`             | `black_spawn_block_top.png`                   | Spawn Block (Black) |\n| `bloxdTextureIdBlockDestroyerTntSide`          | `block_destroyer_tnt_side.png`                | Block Destroyer TNT |\n| `bloxdTextureIdBlockDestroyerTntTop`           | `block_destroyer_tnt_top.png`                 | Block Destroyer TNT |\n| `bloxdTextureIdBlueConcrete`                   | `blue_concrete.png`                           | Blue Concrete, Blue Concrete Slab, Blue Concrete Stairs |\n| `bloxdTextureIdBlueGenSpawnCoal`               | `blue_gen_spawn_coal.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnIron`               | `blue_gen_spawn_iron.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnTop`                | `blue_gen_spawn_top.png`                      | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGlazedTerracotta`           | `blue_glazed_terracotta.png`                  | Blue Ceramic |\n| `bloxdTextureIdBlueLuckyBlock`                 | `blue_lucky_block.png`                        | Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockRare`             | `blue_lucky_block_rare.png`                   | Rare Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockSuper`            | `blue_lucky_block_super.png`                  | Super Armour Lucky Block |\n| `bloxdTextureIdBluePlanks`                     | `blue_planks.png`                             | Blue Planks |\n| `bloxdTextureIdBluePortal`                     | `blue_portal0.png` (0-3)                      | Blue Portal |\n| `bloxdTextureIdBlueSpawnBlockSide`             | `blue_spawn_block_side.png`                   | Spawn Block (Blue) |\n| `bloxdTextureIdBlueSpawnBlockTop`              | `blue_spawn_block_top.png`                    | Goal Block (Blue), Spawn Block (Blue) |\n| `bloxdTextureIdBoneBlockSide`                  | `bone_block_side.png`                         | Bone Block |\n| `bloxdTextureIdBoneBlockTop`                   | `bone_block_top.png`                          | Bone Block |\n| `bloxdTextureIdBookshelf`                      | `bookshelf.png`                               | Bookshelf |\n| `bloxdTextureIdBookshelf1`                     | `bookshelf_1.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf2`                     | `bookshelf_2.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf3`                     | `bookshelf_3.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf4`                     | `bookshelf_4.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf5`                     | `bookshelf_5.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelfEmpty`                 | `bookshelf_empty.png`                         | Empty Bookshelf |\n| `bloxdTextureIdBouncyBombBlock`                | `bouncy_bomb_block.png`                       | Bouncy Bomb Block |\n| `bloxdTextureIdBowlingAlleyFloor`              | `bowling_alley_floor.png`                     | Bowling Alley Floor |\n| `bloxdTextureIdBreadBlockBack`                 | `bread_block_back.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockFront`                | `bread_block_front.png`                       | Bread Block |\n| `bloxdTextureIdBreadBlockSide`                 | `bread_block_side.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockTop`                  | `bread_block_top.png`                         | Bread Block |\n| `bloxdTextureIdBrick`                          | `brick.png`                                   | Bricks, Bricks Slab, Bricks Stairs |\n| `bloxdTextureIdBrownConcrete`                  | `brown_concrete.png`                          | Brown Concrete, Brown Concrete Slab, Brown Concrete Stairs |\n| `bloxdTextureIdBrownGlazedTerracotta`          | `brown_glazed_terracotta.png`                 | Brown Ceramic |\n| `bloxdTextureIdBrownMushroomBlock`             | `brown_mushroom_block.png`                    | Brown Mushroom Block |\n| `bloxdTextureIdBrownPlanks`                    | `brown_planks.png`                            | Brown Planks |\n| `bloxdTextureIdBrownPortal`                    | `brown_portal0.png` (0-3)                     | Brown Portal |\n| `bloxdTextureIdBrownSpawnBlockSide`            | `brown_spawn_block_side.png`                  | Spawn Block (Brown) |\n| `bloxdTextureIdBrownSpawnBlockTop`             | `brown_spawn_block_top.png`                   | Spawn Block (Brown) |\n| `bloxdTextureIdBuildingLuckyBlock`             | `building_lucky_block.png`                    | Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockRare`         | `building_lucky_block_rare.png`               | Rare Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockSuper`        | `building_lucky_block_super.png`              | Super Building Lucky Block |\n| `bloxdTextureIdBurnerDrillBack`                | `burner_drill_back.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillBottom`              | `burner_drill_bottom.png`                     | Burner Drill |\n| `bloxdTextureIdBurnerDrillFront`               | `burner_drill_front.png`                      | Burner Drill |\n| `bloxdTextureIdBurnerDrillSide`                | `burner_drill_side.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillSideRunning`         | `burner_drill_side_running0.png` (0-3)        | Burner Drill |\n| `bloxdTextureIdBurnerDrillTop`                 | `burner_drill_top.png`                        | Burner Drill |\n| `bloxdTextureIdCactusDry`                      | `cactus_dry.png`                              | Dry Fat Cactus |\n| `bloxdTextureIdCactusTop`                      | `cactus_top.png`                              | Fat Cactus |\n| `bloxdTextureIdCarrotBlockBottom`              | `carrot_block_bottom.png`                     | Carrot Block |\n| `bloxdTextureIdCarrotBlockSide`                | `carrot_block_side.png`                       | Carrot Block |\n| `bloxdTextureIdCarrotBlockTop`                 | `carrot_block_top.png`                        | Carrot Block, Carrot Helper |\n| `bloxdTextureIdCarvedMessyStone`               | `carved_messy_stone.png`                      | Carved Messy Stone |\n| `bloxdTextureIdCarvedPumpkin`                  | `carved_pumpkin.png`                          | Carved Pumpkin |\n| `bloxdTextureIdCentrifugeBack`                 | `centrifuge_back.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeBackRunning`          | `centrifuge_back_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeBottom`               | `centrifuge_bottom.png`                       | Centrifuge |\n| `bloxdTextureIdCentrifugeSide`                 | `centrifuge_side.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlip`             | `centrifuge_side_flip.png`                    | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlipRunning`      | `centrifuge_side_flip_running0.png` (0-3)     | Centrifuge |\n| `bloxdTextureIdCentrifugeSideRunning`          | `centrifuge_side_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeTop`                  | `centrifuge_top.png`                          | Centrifuge |\n| `bloxdTextureIdChalk`                          | `chalk.png`                                   | Chalk |\n| `bloxdTextureIdChalkBlack`                     | `chalk_black.png`                             | Black Chalk, Black Chalk Slab, Black Chalk Stairs |\n| `bloxdTextureIdChalkBlue`                      | `chalk_blue.png`                              | Blue Chalk, Blue Chalk Slab, Blue Chalk Stairs |\n| `bloxdTextureIdChalkBricksBlack`               | `chalk_bricks_black.png`                      | Black Chalk Bricks, Black Chalk Bricks Slab, Black Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBlue`                | `chalk_bricks_blue.png`                       | Blue Chalk Bricks, Blue Chalk Bricks Slab, Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBrown`               | `chalk_bricks_brown.png`                      | Brown Chalk Bricks, Brown Chalk Bricks Slab, Brown Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksCyan`                | `chalk_bricks_cyan.png`                       | Cyan Chalk Bricks, Cyan Chalk Bricks Slab, Cyan Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGray`                | `chalk_bricks_gray.png`                       | Gray Chalk Bricks, Gray Chalk Bricks Slab, Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGreen`               | `chalk_bricks_green.png`                      | Green Chalk Bricks, Green Chalk Bricks Slab, Green Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightBlue`           | `chalk_bricks_light_blue.png`                 | Light Blue Chalk Bricks, Light Blue Chalk Bricks Slab, Light Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightGray`           | `chalk_bricks_light_gray.png`                 | Light Gray Chalk Bricks, Light Gray Chalk Bricks Slab, Light Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLime`                | `chalk_bricks_lime.png`                       | Lime Chalk Bricks, Lime Chalk Bricks Slab, Lime Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksMagenta`             | `chalk_bricks_magenta.png`                    | Magenta Chalk Bricks, Magenta Chalk Bricks Slab, Magenta Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksOrange`              | `chalk_bricks_orange.png`                     | Orange Chalk Bricks, Orange Chalk Bricks Slab, Orange Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPink`                | `chalk_bricks_pink.png`                       | Pink Chalk Bricks, Pink Chalk Bricks Slab, Pink Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPurple`              | `chalk_bricks_purple.png`                     | Purple Chalk Bricks, Purple Chalk Bricks Slab, Purple Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksRed`                 | `chalk_bricks_red.png`                        | Red Chalk Bricks, Red Chalk Bricks Slab, Red Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksSlabSideBlack`       | `chalk_bricks_slab_side_black.png`            | Black Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBlue`        | `chalk_bricks_slab_side_blue.png`             | Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBrown`       | `chalk_bricks_slab_side_brown.png`            | Brown Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideCyan`        | `chalk_bricks_slab_side_cyan.png`             | Cyan Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGray`        | `chalk_bricks_slab_side_gray.png`             | Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGreen`       | `chalk_bricks_slab_side_green.png`            | Green Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightBlue`   | `chalk_bricks_slab_side_light_blue.png`       | Light Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightGray`   | `chalk_bricks_slab_side_light_gray.png`       | Light Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLime`        | `chalk_bricks_slab_side_lime.png`             | Lime Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideMagenta`     | `chalk_bricks_slab_side_magenta.png`          | Magenta Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideOrange`      | `chalk_bricks_slab_side_orange.png`           | Orange Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePink`        | `chalk_bricks_slab_side_pink.png`             | Pink Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePurple`      | `chalk_bricks_slab_side_purple.png`           | Purple Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideRed`         | `chalk_bricks_slab_side_red.png`              | Red Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideWhite`       | `chalk_bricks_slab_side_white.png`            | White Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideYellow`      | `chalk_bricks_slab_side_yellow.png`           | Yellow Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksWhite`               | `chalk_bricks_white.png`                      | White Chalk Bricks, White Chalk Bricks Slab, White Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksYellow`              | `chalk_bricks_yellow.png`                     | Yellow Chalk Bricks, Yellow Chalk Bricks Slab, Yellow Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBrown`                     | `chalk_brown.png`                             | Brown Chalk, Brown Chalk Slab, Brown Chalk Stairs |\n| `bloxdTextureIdChalkCyan`                      | `chalk_cyan.png`                              | Cyan Chalk, Cyan Chalk Slab, Cyan Chalk Stairs |\n| `bloxdTextureIdChalkGray`                      | `chalk_gray.png`                              | Gray Chalk, Gray Chalk Slab, Gray Chalk Stairs |\n| `bloxdTextureIdChalkGreen`                     | `chalk_green.png`                             | Green Chalk, Green Chalk Slab, Green Chalk Stairs |\n| `bloxdTextureIdChalkLightBlue`                 | `chalk_light_blue.png`                        | Light Blue Chalk, Light Blue Chalk Slab, Light Blue Chalk Stairs |\n| `bloxdTextureIdChalkLightGray`                 | `chalk_light_gray.png`                        | Light Gray Chalk, Light Gray Chalk Slab, Light Gray Chalk Stairs |\n| `bloxdTextureIdChalkLime`                      | `chalk_lime.png`                              | Lime Chalk, Lime Chalk Slab, Lime Chalk Stairs |\n| `bloxdTextureIdChalkMagenta`                   | `chalk_magenta.png`                           | Magenta Chalk, Magenta Chalk Slab, Magenta Chalk Stairs |\n| `bloxdTextureIdChalkOrange`                    | `chalk_orange.png`                            | Orange Chalk, Orange Chalk Slab, Orange Chalk Stairs |\n| `bloxdTextureIdChalkPink`                      | `chalk_pink.png`                              | Pink Chalk, Pink Chalk Slab, Pink Chalk Stairs |\n| `bloxdTextureIdChalkPurple`                    | `chalk_purple.png`                            | Purple Chalk, Purple Chalk Slab, Purple Chalk Stairs |\n| `bloxdTextureIdChalkRed`                       | `chalk_red.png`                               | Red Chalk, Red Chalk Slab, Red Chalk Stairs |\n| `bloxdTextureIdChalkWhite`                     | `chalk_white.png`                             | White Chalk, White Chalk Slab, White Chalk Stairs |\n| `bloxdTextureIdChalkYellow`                    | `chalk_yellow.png`                            | Yellow Chalk, Yellow Chalk Slab, Yellow Chalk Stairs |\n| `bloxdTextureIdChargeVaultSide`                | `charge_vault_side.png`                       | Charge Vault |\n| `bloxdTextureIdChargeVaultTop`                 | `charge_vault_top.png`                        | Charge Vault |\n| `bloxdTextureIdChargingPadSide`                | `charging_pad_side.png`                       | Charging Pad |\n| `bloxdTextureIdChargingPadTop`                 | `charging_pad_top.png`                        | Charging Pad |\n| `bloxdTextureIdCheckpointBlock`                | `checkpoint_block.png`                        | Checkpoint Block |\n| `bloxdTextureIdCherryBlockBottom`              | `cherry_block_bottom.png`                     | Cherry Block |\n| `bloxdTextureIdCherryBlockSide`                | `cherry_block_side.png`                       | Cherry Block |\n| `bloxdTextureIdCherryBlockTop`                 | `cherry_block_top.png`                        | Cherry Block |\n| `bloxdTextureIdChestBack`                      | `chest_back.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestDoubleBackHi`              | `chest_double_back_hi.png`                    | Chest |\n| `bloxdTextureIdChestDoubleBackLo`              | `chest_double_back_lo.png`                    | Chest |\n| `bloxdTextureIdChestDoubleFrontHi`             | `chest_double_front_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleFrontLo`             | `chest_double_front_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Hi`              | `chest_double_top_1_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Lo`              | `chest_double_top_1_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Hi`              | `chest_double_top_2_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Lo`              | `chest_double_top_2_lo.png`                   | Chest |\n| `bloxdTextureIdChestFront`                     | `chest_front.png`                             | Chest, Loot Chest |\n| `bloxdTextureIdChestSide`                      | `chest_side.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestTop`                       | `chest_top.png`                               | Chest, Loot Chest |\n| `bloxdTextureIdChiliPepperBlockBottom`         | `chili_pepper_block_bottom.png`               | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockSide`           | `chili_pepper_block_side.png`                 | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockTop`            | `chili_pepper_block_top.png`                  | Chili Pepper Block |\n| `bloxdTextureIdChiseledRedSandstone`           | `chiseled_red_sandstone.png`                  | Engraved Red Sandstone, Engraved Red Sandstone Slab, Engraved Red Sandstone Stairs |\n| `bloxdTextureIdChiseledSandstone`              | `chiseled_sandstone.png`                      | Engraved Sandstone, Engraved Sandstone Slab, Engraved Sandstone Stairs |\n| `bloxdTextureIdClay`                           | `clay.png`                                    | Clay |\n| `bloxdTextureIdCoalBlock`                      | `coal_block.png`                              | Block of Coal |\n| `bloxdTextureIdCoalDeposit`                    | `coal_deposit.png`                            | Coal Deposit |\n| `bloxdTextureIdCoalOre`                        | `coal_ore.png`                                | Coal Ore |\n| `bloxdTextureIdCoarseDirt`                     | `coarse_dirt.png`                             | Messy Dirt |\n| `bloxdTextureIdCoconutBlockBottom`             | `coconut_block_bottom.png`                    | Coconut Block |\n| `bloxdTextureIdCoconutBlockSide`               | `coconut_block_side.png`                      | Coconut Block |\n| `bloxdTextureIdCoconutBlockTop`                | `coconut_block_top.png`                       | Coconut Block |\n| `bloxdTextureIdCodeBlock`                      | `code_block.png`                              | Code Block |\n| `bloxdTextureIdColliderBottom`                 | `collider_bottom.png`                         | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideOff`                | `collider_side_off.png`                       | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideRunning`            | `collider_side_running0.png` (0-15)           | Collider, _Collider Focus |\n| `bloxdTextureIdColliderTop`                    | `collider_top.png`                            | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdCometHeart`                     | `comet_heart.png`                             | Comet Heart |\n| `bloxdTextureIdCometOre`                       | `comet_ore.png`                               | Comet Ore |\n| `bloxdTextureIdCompressedMessyStone`           | `compressed_messy_stone.png`                  | Compressed Messy Stone |\n| `bloxdTextureIdCondenserBack`                  | `condenser_back.png`                          | Condenser |\n| `bloxdTextureIdCondenserBackRunning`           | `condenser_back_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserBottom`                | `condenser_bottom.png`                        | Condenser |\n| `bloxdTextureIdCondenserSide`                  | `condenser_side.png`                          | Condenser |\n| `bloxdTextureIdCondenserSideFlip`              | `condenser_side_flip.png`                     | Condenser |\n| `bloxdTextureIdCondenserSideFlipRunning`       | `condenser_side_flip_running0.png` (0-3)      | Condenser |\n| `bloxdTextureIdCondenserSideRunning`           | `condenser_side_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserTop`                   | `condenser_top.png`                           | Condenser |\n| `bloxdTextureIdConveyorBeltBottom`             | `conveyor_belt_bottom.png`                    | Belt Drop, Belt Lift, Belt Loader, Belt Tunnel, Conveyor Belt, Express Belt, Fast Belt, Fast Loader, Sorting Gate, Splitter |\n| `bloxdTextureIdConveyorBeltSlabSide`           | `conveyor_belt_slab_side.png`                 | Belt Loader, Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTop`                | `conveyor_belt_top.png`                       | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnLeft`           | `conveyor_belt_turn_left.png`                 | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnRight`          | `conveyor_belt_turn_right.png`                | Conveyor Belt |\n| `bloxdTextureIdCoolantChannel`                 | `coolant_channel0.png` (0-3)                  | Coolant Channel |\n| `bloxdTextureIdCoolantMixerBack`               | `coolant_mixer_back.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBackRunning`        | `coolant_mixer_back_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBottom`             | `coolant_mixer_bottom.png`                    | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSide`               | `coolant_mixer_side.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlip`           | `coolant_mixer_side_flip.png`                 | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlipRunning`    | `coolant_mixer_side_flip_running0.png` (0-3)  | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideRunning`        | `coolant_mixer_side_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerTop`                | `coolant_mixer_top.png`                       | Coolant Mixer |\n| `bloxdTextureIdCopperBlock`                    | `copper_block.png`                            | Copper Block |\n| `bloxdTextureIdCopperDeposit`                  | `copper_deposit.png`                          | Copper Deposit |\n| `bloxdTextureIdCopperOre`                      | `copper_ore.png`                              | Copper Ore |\n| `bloxdTextureIdCornBlockBottom`                | `corn_block_bottom.png`                       | Corn Block |\n| `bloxdTextureIdCornBlockSide`                  | `corn_block_side.png`                         | Corn Block |\n| `bloxdTextureIdCornBlockTop`                   | `corn_block_top.png`                          | Corn Block |\n| `bloxdTextureIdCraftingTableTop`               | `crafting_table_top.png`                      | Auto Crafter, Lunite Auto Crafter |\n| `bloxdTextureIdCrate`                          | `crate.png`                                   | Carrot Helper, Crate, Hollow Crate, Melon Helper, Wheat Helper |\n| `bloxdTextureIdCropHarvesterBack`              | `crop_harvester_back.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterBackRunning`       | `crop_harvester_back_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterFront`             | `crop_harvester_front.png`                    | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSide`              | `crop_harvester_side.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSideRunning`       | `crop_harvester_side_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterTop`               | `crop_harvester_top.png`                      | Crop Harvester |\n| `bloxdTextureIdCrusherBack`                    | `crusher_back.png`                            | Crusher |\n| `bloxdTextureIdCrusherFront`                   | `crusher_front.png`                           | Crusher |\n| `bloxdTextureIdCrusherSide`                    | `crusher_side.png`                            | Crusher |\n| `bloxdTextureIdCrusherSideRunning`             | `crusher_side_running0.png` (0-3)             | Crusher |\n| `bloxdTextureIdCrusherTop`                     | `crusher_top.png`                             | Crusher |\n| `bloxdTextureIdCrystalBlock`                   | `crystal_block.png`                           | Crystal Block |\n| `bloxdTextureIdCrystalVatBack`                 | `crystal_vat_back.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatFront`                | `crystal_vat_front.png`                       | Crystal Vat |\n| `bloxdTextureIdCrystalVatSide`                 | `crystal_vat_side.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatSideRunning`          | `crystal_vat_side_running0.png` (0-3)         | Crystal Vat |\n| `bloxdTextureIdCrystalVatTop`                  | `crystal_vat_top.png`                         | Crystal Vat |\n| `bloxdTextureIdCustomLobbyBlockSide`           | `custom_lobby_block_side.png`                 | Custom Lobby Block |\n| `bloxdTextureIdCustomLobbyBlockTop`            | `custom_lobby_block_top.png`                  | Custom Lobby Block |\n| `bloxdTextureIdCutRedSandstone`                | `cut_red_sandstone.png`                       | Marked Red Sandstone, Marked Red Sandstone Slab, Marked Red Sandstone Stairs |\n| `bloxdTextureIdCutSandstone`                   | `cut_sandstone.png`                           | Marked Sandstone, Marked Sandstone Slab, Marked Sandstone Stairs |\n| `bloxdTextureIdCyanConcrete`                   | `cyan_concrete.png`                           | Cyan Concrete, Cyan Concrete Slab, Cyan Concrete Stairs |\n| `bloxdTextureIdCyanGenSpawnCoal`               | `cyan_gen_spawn_coal.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnIron`               | `cyan_gen_spawn_iron.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnTop`                | `cyan_gen_spawn_top.png`                      | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGlazedTerracotta`           | `cyan_glazed_terracotta.png`                  | Cyan Ceramic |\n| `bloxdTextureIdCyanPlanks`                     | `cyan_planks.png`                             | Cyan Planks |\n| `bloxdTextureIdCyanPortal`                     | `cyan_portal0.png` (0-3)                      | Cyan Portal |\n| `bloxdTextureIdCyanSpawnBlockSide`             | `cyan_spawn_block_side.png`                   | Spawn Block (Cyan) |\n| `bloxdTextureIdCyanSpawnBlockTop`              | `cyan_spawn_block_top.png`                    | Spawn Block (Cyan) |\n| `bloxdTextureIdDarkGreenBricks`                | `dark_green_bricks.png`                       | Dark Green Bricks |\n| `bloxdTextureIdDarkstone`                      | `darkstone.png`                               | Darkstone |\n| `bloxdTextureIdDarkstoneBricks`                | `darkstone_bricks.png`                        | Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksCracked`         | `darkstone_bricks_cracked.png`                | Cracked Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksLava`            | `darkstone_bricks_lava.png`                   | Molten Darkstone Bricks |\n| `bloxdTextureIdDarkstoneEngraved`              | `darkstone_engraved.png`                      | Engraved Darkstone |\n| `bloxdTextureIdDarkstoneSmooth`                | `darkstone_smooth.png`                        | Smooth Darkstone |\n| `bloxdTextureIdDeepDrillBack`                  | `deep_drill_back.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillBottom`                | `deep_drill_bottom.png`                       | Deep Drill |\n| `bloxdTextureIdDeepDrillFront`                 | `deep_drill_front.png`                        | Deep Drill |\n| `bloxdTextureIdDeepDrillSide`                  | `deep_drill_side.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillSideRunning`           | `deep_drill_side_running0.png` (0-3)          | Deep Drill |\n| `bloxdTextureIdDeepDrillTop`                   | `deep_drill_top.png`                          | Deep Drill |\n| `bloxdTextureIdDenseSiloSide`                  | `dense_silo_side.png`                         | Dense Silo |\n| `bloxdTextureIdDenseSiloTop`                   | `dense_silo_top.png`                          | Dense Silo |\n| `bloxdTextureIdDiamondBlock`                   | `diamond_block.png`                           | Block of Diamond |\n| `bloxdTextureIdDiamondGenSpawnSide`            | `diamond_gen_spawn_side.png`                  | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondGenSpawnTop`             | `diamond_gen_spawn_top.png`                   | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondOre`                     | `diamond_ore.png`                             | Diamond Ore |\n| `bloxdTextureIdDioriteBrick`                   | `diorite_brick.png`                           | Diorite Bricks, Diorite Bricks Slab, Diorite Bricks Stairs |\n| `bloxdTextureIdDirt`                           | `dirt.png`                                    | Dirt, Dirt Slab, Dry Grass Block, Grass Block, Jungle Grass Block, Pine Grass Block |\n| `bloxdTextureIdDropLocationBlockSide`          | `drop_location_block_side.png`                | Drop Location Block |\n| `bloxdTextureIdDropLocationBlockTop`           | `drop_location_block_top.png`                 | Drop Location Block |\n| `bloxdTextureIdDropPad`                        | `drop_pad.png`                                | Drop Pad |\n| `bloxdTextureIdDryGrassBlock`                  | `dry_grass_block.png`                         | Dry Grass Block, Dry Grass Slab, Overgrown Dry Grass Block |\n| `bloxdTextureIdDryGrassBlockSide`              | `dry_grass_block_side.png`                    | Dry Grass Block |\n| `bloxdTextureIdElectricDrillBack`              | `electric_drill_back.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillBottom`            | `electric_drill_bottom.png`                   | Electric Drill |\n| `bloxdTextureIdElectricDrillFront`             | `electric_drill_front.png`                    | Electric Drill |\n| `bloxdTextureIdElectricDrillSide`              | `electric_drill_side.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillSideRunning`       | `electric_drill_side_running0.png` (0-3)      | Electric Drill |\n| `bloxdTextureIdElectricDrillTop`               | `electric_drill_top.png`                      | Electric Drill |\n| `bloxdTextureIdEmeraldBlock`                   | `emerald_block.png`                           | Block of Emerald |\n| `bloxdTextureIdEmeraldOre`                     | `emerald_ore.png`                             | Emerald Ore |\n| `bloxdTextureIdEndStone`                       | `end_stone.png`                               | Yellowstone |\n| `bloxdTextureIdEngravedAndesite`               | `engraved_andesite.png`                       | Engraved Andesite, Engraved Andesite Slab, Engraved Andesite Stairs |\n| `bloxdTextureIdEngravedDiorite`                | `engraved_diorite.png`                        | Engraved Diorite, Engraved Diorite Slab, Engraved Diorite Stairs |\n| `bloxdTextureIdEngravedGranite`                | `engraved_granite.png`                        | Engraved Granite, Engraved Granite Slab, Engraved Granite Stairs |\n| `bloxdTextureIdEvilLuckyBlock`                 | `evil_lucky_block.png`                        | Evil Lucky Block |\n| `bloxdTextureIdEvilLuckyBlockFace`             | `evil_lucky_block_face.png`                   | Evil Lucky Block |\n| `bloxdTextureIdExplosivePaintBlackSide`        | `explosive_paint_black_side.png`              | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlackTop`         | `explosive_paint_black_top.png`               | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueSide`         | `explosive_paint_blue_side.png`               | Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueTop`          | `explosive_paint_blue_top.png`                | Blue Paintball Explosive, Goal Block (Blue) |\n| `bloxdTextureIdExplosivePaintBrownSide`        | `explosive_paint_brown_side.png`              | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBrownTop`         | `explosive_paint_brown_top.png`               | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanSide`         | `explosive_paint_cyan_side.png`               | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanTop`          | `explosive_paint_cyan_top.png`                | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGraySide`         | `explosive_paint_gray_side.png`               | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGrayTop`          | `explosive_paint_gray_top.png`                | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenSide`        | `explosive_paint_green_side.png`              | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenTop`         | `explosive_paint_green_top.png`               | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueSide`    | `explosive_paint_light_blue_side.png`         | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueTop`     | `explosive_paint_light_blue_top.png`          | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGraySide`    | `explosive_paint_light_gray_side.png`         | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGrayTop`     | `explosive_paint_light_gray_top.png`          | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeSide`         | `explosive_paint_lime_side.png`               | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeTop`          | `explosive_paint_lime_top.png`                | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaSide`      | `explosive_paint_magenta_side.png`            | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaTop`       | `explosive_paint_magenta_top.png`             | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeSide`       | `explosive_paint_orange_side.png`             | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeTop`        | `explosive_paint_orange_top.png`              | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkSide`         | `explosive_paint_pink_side.png`               | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkTop`          | `explosive_paint_pink_top.png`                | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleSide`       | `explosive_paint_purple_side.png`             | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleTop`        | `explosive_paint_purple_top.png`              | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlack`       | `explosive_paint_quick_black.png`             | Black Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlue`        | `explosive_paint_quick_blue.png`              | Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBrown`       | `explosive_paint_quick_brown.png`             | Brown Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickCyan`        | `explosive_paint_quick_cyan.png`              | Cyan Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGray`        | `explosive_paint_quick_gray.png`              | Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGreen`       | `explosive_paint_quick_green.png`             | Green Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightBlue`   | `explosive_paint_quick_light_blue.png`        | Light Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightGray`   | `explosive_paint_quick_light_gray.png`        | Light Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLime`        | `explosive_paint_quick_lime.png`              | Lime Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickMagenta`     | `explosive_paint_quick_magenta.png`           | Magenta Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickOrange`      | `explosive_paint_quick_orange.png`            | Orange Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPink`        | `explosive_paint_quick_pink.png`              | Pink Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPurple`      | `explosive_paint_quick_purple.png`            | Purple Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickRed`         | `explosive_paint_quick_red.png`               | Red Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickWhite`       | `explosive_paint_quick_white.png`             | White Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickYellow`      | `explosive_paint_quick_yellow.png`            | Yellow Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedSide`          | `explosive_paint_red_side.png`                | Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedTop`           | `explosive_paint_red_top.png`                 | Goal Block (Red), Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlack`     | `explosive_paint_seeking_black.png`           | Black Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlue`      | `explosive_paint_seeking_blue.png`            | Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBrown`     | `explosive_paint_seeking_brown.png`           | Brown Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingCyan`      | `explosive_paint_seeking_cyan.png`            | Cyan Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGray`      | `explosive_paint_seeking_gray.png`            | Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGreen`     | `explosive_paint_seeking_green.png`           | Green Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightBlue` | `explosive_paint_seeking_light_blue.png`      | Light Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightGray` | `explosive_paint_seeking_light_gray.png`      | Light Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLime`      | `explosive_paint_seeking_lime.png`            | Lime Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingMagenta`   | `explosive_paint_seeking_magenta.png`         | Magenta Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingOrange`    | `explosive_paint_seeking_orange.png`          | Orange Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPink`      | `explosive_paint_seeking_pink.png`            | Pink Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPurple`    | `explosive_paint_seeking_purple.png`          | Purple Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingRed`       | `explosive_paint_seeking_red.png`             | Red Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingWhite`     | `explosive_paint_seeking_white.png`           | White Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingYellow`    | `explosive_paint_seeking_yellow.png`          | Yellow Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlack`      | `explosive_paint_sticky_black.png`            | Black Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlue`       | `explosive_paint_sticky_blue.png`             | Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBrown`      | `explosive_paint_sticky_brown.png`            | Brown Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyCyan`       | `explosive_paint_sticky_cyan.png`             | Cyan Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGray`       | `explosive_paint_sticky_gray.png`             | Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGreen`      | `explosive_paint_sticky_green.png`            | Green Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightBlue`  | `explosive_paint_sticky_light_blue.png`       | Light Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightGray`  | `explosive_paint_sticky_light_gray.png`       | Light Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLime`       | `explosive_paint_sticky_lime.png`             | Lime Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyMagenta`    | `explosive_paint_sticky_magenta.png`          | Magenta Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyOrange`     | `explosive_paint_sticky_orange.png`           | Orange Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPink`       | `explosive_paint_sticky_pink.png`             | Pink Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPurple`     | `explosive_paint_sticky_purple.png`           | Purple Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyRed`        | `explosive_paint_sticky_red.png`              | Red Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyWhite`      | `explosive_paint_sticky_white.png`            | White Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyYellow`     | `explosive_paint_sticky_yellow.png`           | Yellow Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteSide`        | `explosive_paint_white_side.png`              | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteTop`         | `explosive_paint_white_top.png`               | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowSide`       | `explosive_paint_yellow_side.png`             | Yellow Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowTop`        | `explosive_paint_yellow_top.png`              | Yellow Paintball Explosive |\n| `bloxdTextureIdExpressBeltSlabSide`            | `express_belt_slab_side.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTop`                 | `express_belt_top.png`                        | Express Belt |\n| `bloxdTextureIdExpressBeltTurnLeft`            | `express_belt_turn_left.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTurnRight`           | `express_belt_turn_right.png`                 | Express Belt |\n| `bloxdTextureIdExtraCompressedMessyStone`      | `extra_compressed_messy_stone.png`            | Extra Compressed Messy Stone |\n| `bloxdTextureIdFallenCherryLeavesSide`         | `fallen_cherry_leaves_side.png`               | Fallen Cherry Leaves |\n| `bloxdTextureIdFallenMapleLeavesSide`          | `fallen_maple_leaves_side.png`                | Fallen Maple Leaves |\n| `bloxdTextureIdFarmland`                       | `farmland.png`                                | Tilled Soil |\n| `bloxdTextureIdFastBeltSlabSide`               | `fast_belt_slab_side.png`                     | Fast Belt, Fast Loader |\n| `bloxdTextureIdFastBeltTop`                    | `fast_belt_top.png`                           | Fast Belt |\n| `bloxdTextureIdFastBeltTurnLeft`               | `fast_belt_turn_left.png`                     | Fast Belt |\n| `bloxdTextureIdFastBeltTurnRight`              | `fast_belt_turn_right.png`                    | Fast Belt |\n| `bloxdTextureIdFastLoaderSlabFront`            | `fast_loader_slab_front.png`                  | Fast Loader |\n| `bloxdTextureIdFastLoaderTop`                  | `fast_loader_top.png`                         | Fast Loader |\n| `bloxdTextureIdFertilisedSoil`                 | `fertilised_soil.png`                         | Fertilised Soil |\n| `bloxdTextureIdFinishBlock`                    | `finish_block.png`                            | Finish Block |\n| `bloxdTextureIdFireballBlock`                  | `fireball_block.png`                          | Fireball Block |\n| `bloxdTextureIdFluidTank`                      | `fluid_tank.png`                              | Fluid Tank |\n| `bloxdTextureIdFluidTankFill1`                 | `fluid_tank_fill1_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill2`                 | `fluid_tank_fill2_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill3`                 | `fluid_tank_fill3_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill4`                 | `fluid_tank_fill4_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFoodLuckyBlock`                 | `food_lucky_block.png`                        | Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockRare`             | `food_lucky_block_rare.png`                   | Rare Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockSuper`            | `food_lucky_block_super.png`                  | Super Food Lucky Block |\n| `bloxdTextureIdForgeHopperTop`                 | `forge_hopper_top.png`                        | Forge Hopper |\n| `bloxdTextureIdFuelPort`                       | `fuel_port.png`                               | Reactor Port |\n| `bloxdTextureIdFuelRod`                        | `fuel_rod0.png` (0-3)                         | Fuel Rod |\n| `bloxdTextureIdGeneratorSide`                  | `generator_side.png`                          | Generator |\n| `bloxdTextureIdGeneratorSideRunning`           | `generator_side_running0.png` (0-3)           | Generator |\n| `bloxdTextureIdGeneratorTop`                   | `generator_top.png`                           | Generator |\n| `bloxdTextureIdGhostChestBack`                 | `ghost_chest_back.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestFront`                | `ghost_chest_front.png`                       | Ghost Chest |\n| `bloxdTextureIdGhostChestSide`                 | `ghost_chest_side.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestTop`                  | `ghost_chest_top.png`                         | Ghost Chest |\n| `bloxdTextureIdGhostLuckyBlock`                | `ghost_lucky_block.png`                       | Ghost Lucky Block |\n| `bloxdTextureIdGhostMysteryBlock`              | `ghost_mystery_block.png`                     | Ghost Mystery Block |\n| `bloxdTextureIdGlass`                          | `glass.png`                                   | Glass, Glass Pane |\n| `bloxdTextureIdGlassBlack`                     | `glass_black.png`                             | Black Glass, Black Glass Pane, Black One Way Glass |\n| `bloxdTextureIdGlassBlue`                      | `glass_blue.png`                              | Blue Glass, Blue Glass Pane, Blue One Way Glass |\n| `bloxdTextureIdGlassBrown`                     | `glass_brown.png`                             | Brown Glass, Brown Glass Pane, Brown One Way Glass |\n| `bloxdTextureIdGlassCyan`                      | `glass_cyan.png`                              | Cyan Glass, Cyan Glass Pane, Cyan One Way Glass |\n| `bloxdTextureIdGlassGray`                      | `glass_gray.png`                              | Gray Glass, Gray Glass Pane, Gray One Way Glass |\n| `bloxdTextureIdGlassGreen`                     | `glass_green.png`                             | Green Glass, Green Glass Pane, Green One Way Glass |\n| `bloxdTextureIdGlassLightBlue`                 | `glass_light_blue.png`                        | Light Blue Glass, Light Blue Glass Pane, Light Blue One Way Glass |\n| `bloxdTextureIdGlassLightGray`                 | `glass_light_gray.png`                        | Light Gray Glass, Light Gray Glass Pane, Light Gray One Way Glass |\n| `bloxdTextureIdGlassLime`                      | `glass_lime.png`                              | Lime Glass, Lime Glass Pane, Lime One Way Glass |\n| `bloxdTextureIdGlassMagenta`                   | `glass_magenta.png`                           | Magenta Glass, Magenta Glass Pane, Magenta One Way Glass |\n| `bloxdTextureIdGlassOrange`                    | `glass_orange.png`                            | Orange Glass, Orange Glass Pane, Orange One Way Glass |\n| `bloxdTextureIdGlassPink`                      | `glass_pink.png`                              | Pink Glass, Pink Glass Pane, Pink One Way Glass |\n| `bloxdTextureIdGlassPurple`                    | `glass_purple.png`                            | Purple Glass, Purple Glass Pane, Purple One Way Glass |\n| `bloxdTextureIdGlassRed`                       | `glass_red.png`                               | Red Glass, Red Glass Pane, Red One Way Glass |\n| `bloxdTextureIdGlassSilver`                    | `glass_silver.png`                            |  |\n| `bloxdTextureIdGlassWhite`                     | `glass_white.png`                             | White Glass, White Glass Pane, White One Way Glass |\n| `bloxdTextureIdGlassYellow`                    | `glass_yellow.png`                            | Yellow Glass, Yellow Glass Pane, Yellow One Way Glass |\n| `bloxdTextureIdGlowLamp`                       | `glow_lamp.png`                               | Glow Lamp |\n| `bloxdTextureIdGlowstone`                      | `glowstone.png`                               | Golden Decoration |\n| `bloxdTextureIdGoldBlock`                      | `gold_block.png`                              | Block of Gold |\n| `bloxdTextureIdGoldDeposit`                    | `gold_deposit.png`                            | Gold Deposit |\n| `bloxdTextureIdGoldOre`                        | `gold_ore.png`                                | Gold Ore |\n| `bloxdTextureIdGraniteBrick`                   | `granite_brick.png`                           | Granite Bricks, Granite Bricks Slab, Granite Bricks Stairs |\n| `bloxdTextureIdGraphiteBlock`                  | `graphite_block.png`                          | Graphite Block |\n| `bloxdTextureIdGrassBlockSide`                 | `grass_block_side.png`                        | Grass Block |\n| `bloxdTextureIdGrassTop`                       | `grass_top.png`                               | Grass Block, Grass Slab, Overgrown Grass Block |\n| `bloxdTextureIdGravel`                         | `gravel.png`                                  | Gravel |\n| `bloxdTextureIdGrayConcrete`                   | `gray_concrete.png`                           | Dash Road 12, Dash Road 14, Dash Road 16, Dash Road 18, Dash Road 20, Dash Road 22, Dash Road 24, Dash Road 26, Dash Road 28, Dash Road 30, Dash Road 32, Dash Road 34, Dash Road 36, Dash Road 38, Dash Road 40, Dash Road 42, Dash Road 44, Gray Concrete, Gray Concrete Slab, Gray Concrete Stairs |\n| `bloxdTextureIdGrayGenSpawnCoal`               | `gray_gen_spawn_coal.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnIron`               | `gray_gen_spawn_iron.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnTop`                | `gray_gen_spawn_top.png`                      | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGlazedTerracotta`           | `gray_glazed_terracotta.png`                  | Gray Ceramic |\n| `bloxdTextureIdGrayPlanks`                     | `gray_planks.png`                             | Gray Planks |\n| `bloxdTextureIdGrayPortal`                     | `gray_portal0.png` (0-3)                      | Gray Portal |\n| `bloxdTextureIdGraySpawnBlockSide`             | `gray_spawn_block_side.png`                   | Spawn Block (Gray) |\n| `bloxdTextureIdGraySpawnBlockTop`              | `gray_spawn_block_top.png`                    | Spawn Block (Gray) |\n| `bloxdTextureIdGreenBricks`                    | `green_bricks.png`                            | Green Bricks |\n| `bloxdTextureIdGreenConcrete`                  | `green_concrete.png`                          | Green Concrete, Green Concrete Slab, Green Concrete Stairs |\n| `bloxdTextureIdGreenGlazedTerracotta`          | `green_glazed_terracotta.png`                 | Green Ceramic |\n| `bloxdTextureIdGreenLuckyBlock`                | `green_lucky_block.png`                       | Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockRare`            | `green_lucky_block_rare.png`                  | Rare Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockSuper`           | `green_lucky_block_super.png`                 | Super Food Lucky Block |\n| `bloxdTextureIdGreenPlanks`                    | `green_planks.png`                            | Green Planks |\n| `bloxdTextureIdGreenPortal`                    | `green_portal0.png` (0-3)                     | Green Portal |\n| `bloxdTextureIdGreenSpawnBlockSide`            | `green_spawn_block_side.png`                  | Spawn Block (Green) |\n| `bloxdTextureIdGreenSpawnBlockTop`             | `green_spawn_block_top.png`                   | Spawn Block (Green) |\n| `bloxdTextureIdGreenStone`                     | `green_stone.png`                             | Green Stone |\n| `bloxdTextureIdGrenadeBlock`                   | `grenade_block.png`                           | Grenade |\n| `bloxdTextureIdGreyPortal`                     | `grey_portal0.png` (0-3)                      | Grey Portal |\n| `bloxdTextureIdGunLuckyBlock`                  | `gun_lucky_block.png`                         | Gun Lucky Block |\n| `bloxdTextureIdHardenedClay`                   | `hardened_clay.png`                           | Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlack`       | `hardened_clay_stained_black.png`             | Black Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlue`        | `hardened_clay_stained_blue.png`              | Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBrown`       | `hardened_clay_stained_brown.png`             | Brown Baked Clay |\n| `bloxdTextureIdHardenedClayStainedCyan`        | `hardened_clay_stained_cyan.png`              | Cyan Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGray`        | `hardened_clay_stained_gray.png`              | Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGreen`       | `hardened_clay_stained_green.png`             | Green Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLightBlue`   | `hardened_clay_stained_light_blue.png`        | Light Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLime`        | `hardened_clay_stained_lime.png`              | Lime Baked Clay |\n| `bloxdTextureIdHardenedClayStainedMagenta`     | `hardened_clay_stained_magenta.png`           | Magenta Baked Clay |\n| `bloxdTextureIdHardenedClayStainedOrange`      | `hardened_clay_stained_orange.png`            | Orange Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPink`        | `hardened_clay_stained_pink.png`              | Pink Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPurple`      | `hardened_clay_stained_purple.png`            | Purple Baked Clay |\n| `bloxdTextureIdHardenedClayStainedRed`         | `hardened_clay_stained_red.png`               | Red Baked Clay |\n| `bloxdTextureIdHardenedClayStainedSilver`      | `hardened_clay_stained_silver.png`            | Light Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedWhite`       | `hardened_clay_stained_white.png`             | White Baked Clay |\n| `bloxdTextureIdHardenedClayStainedYellow`      | `hardened_clay_stained_yellow.png`            | Yellow Baked Clay |\n| `bloxdTextureIdHarvesterBottom`                | `harvester_bottom.png`                        | Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteBottom`          | `harvester_lunite_bottom.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide0`           | `harvester_lunite_side_0.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide1`           | `harvester_lunite_side_1.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteTop`             | `harvester_lunite_top.png`                    | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterSide0`                 | `harvester_side0.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterSide1`                 | `harvester_side1.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterTop`                   | `harvester_top.png`                           | Auto Harvester |\n| `bloxdTextureIdHayBlockSide`                   | `hay_block_side.png`                          | Hay Bale |\n| `bloxdTextureIdHayBlockTop`                    | `hay_block_top.png`                           | Wheat Helper |\n| `bloxdTextureIdHomesteadCore`                  | `homestead_core.png`                          | Homestead Core |\n| `bloxdTextureIdHomesteadCoreCap`               | `homestead_core_cap.png`                      | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreCrown`             | `homestead_core_crown.png`                    | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreMid`               | `homestead_core_mid0.png` (0-3)               | _Homestead Core Mid |\n| `bloxdTextureIdHyperCompressedMessyStone`      | `hyper_compressed_messy_stone.png`            | Hyper Compressed Messy Stone |\n| `bloxdTextureIdIce`                            | `ice.png`                                     | Ice, Melting Ice |\n| `bloxdTextureIdIceBrick`                       | `ice_brick.png`                               | Ice Bricks, Ice Bricks Slab, Ice Bricks Stairs |\n| `bloxdTextureIdIceballBlock`                   | `iceball_block.png`                           | Iceball Block |\n| `bloxdTextureIdInvisibleSolid`                 | `invisible_solid.png`                         | Invisible Black Light, Invisible Blue Light, Invisible Brown Light, Invisible Cyan Light, Invisible Gray Light, Invisible Green Light, Invisible Light Blue Light, Invisible Light Gray Light, Invisible Lime Light, Invisible Magenta Light, Invisible Orange Light, Invisible Pink Light, Invisible Purple Light, Invisible Red Light, Invisible Sky Light, Invisible Solid, Invisible White Light, Invisible Yellow Light |\n| `bloxdTextureIdIronBlock`                      | `iron_block.png`                              | Block of Iron |\n| `bloxdTextureIdIronChestBack`                  | `iron_chest_back.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestFront`                 | `iron_chest_front.png`                        | Iron Chest |\n| `bloxdTextureIdIronChestSide`                  | `iron_chest_side.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestTop`                   | `iron_chest_top.png`                          | Iron Chest |\n| `bloxdTextureIdIronDeposit`                    | `iron_deposit.png`                            | Iron Deposit |\n| `bloxdTextureIdIronOre`                        | `iron_ore.png`                                | Iron Ore |\n| `bloxdTextureIdIronWatermelonSide`             | `iron_watermelon_side.png`                    | Iron Watermelon |\n| `bloxdTextureIdIronWatermelonTop`              | `iron_watermelon_top.png`                     | Iron Watermelon |\n| `bloxdTextureIdIsotopeCometHeart`              | `isotope_comet_heart.png`                     | Isotope Comet Heart |\n| `bloxdTextureIdIsotopeCometOre`                | `isotope_comet_ore.png`                       | Isotope Comet Ore |\n| `bloxdTextureIdJetpackBack`                    | `jetpack_back.png`                            | _Jetpack Back |\n| `bloxdTextureIdJungleGrassBlock`               | `jungle_grass_block.png`                      | Jungle Grass Block, Jungle Grass Slab, Overgrown Jungle Grass Block |\n| `bloxdTextureIdJungleGrassBlockSide`           | `jungle_grass_block_side.png`                 | Jungle Grass Block |\n| `bloxdTextureIdLapisBlock`                     | `lapis_block.png`                             | Block of Lapis Lazuli |\n| `bloxdTextureIdLapisOre`                       | `lapis_ore.png`                               | Lapis Lazuli Ore |\n| `bloxdTextureIdLaserBack`                      | `laser_back.png`                              | Laser |\n| `bloxdTextureIdLaserFront`                     | `laser_front.png`                             | Laser |\n| `bloxdTextureIdLaserSide`                      | `laser_side.png`                              | Laser |\n| `bloxdTextureIdLava`                           | `lava0.png` (0-7)                             | Lava, Placed Lava |\n| `bloxdTextureIdLeatherBlockSide`               | `leather_block_side.png`                      | Leather Block |\n| `bloxdTextureIdLeatherBlockTop`                | `leather_block_top.png`                       | Leather Block |\n| `bloxdTextureIdLeavesAspen`                    | `leaves_aspen.png`                            | Aspen Leaves |\n| `bloxdTextureIdLeavesAspenAutumn`              | `leaves_aspen_autumn.png`                     | Autumn Aspen Leaves |\n| `bloxdTextureIdLeavesCedar`                    | `leaves_cedar.png`                            | Cedar Leaves |\n| `bloxdTextureIdLeavesCherry`                   | `leaves_cherry.png`                           | Cherry Leaves, Fallen Cherry Leaves |\n| `bloxdTextureIdLeavesCherryFruity`             | `leaves_cherry_fruity.png`                    | Fruity Cherry Leaves |\n| `bloxdTextureIdLeavesJungle`                   | `leaves_jungle.png`                           | Jungle Leaves |\n| `bloxdTextureIdLeavesMango`                    | `leaves_mango.png`                            | Mango Leaves |\n| `bloxdTextureIdLeavesMangoFruity`              | `leaves_mango_fruity.png`                     | Fruity Mango Leaves |\n| `bloxdTextureIdLeavesMaple`                    | `leaves_maple.png`                            | Maple Leaves |\n| `bloxdTextureIdLeavesMapleAutumn`              | `leaves_maple_autumn.png`                     | Autumn Maple Leaves, Fallen Maple Leaves |\n| `bloxdTextureIdLeavesMapleFruity`              | `leaves_maple_fruity.png`                     | Fruity Maple Leaves |\n| `bloxdTextureIdLeavesPalm`                     | `leaves_palm.png`                             | Palm Leaves |\n| `bloxdTextureIdLeavesPalmFruity`               | `leaves_palm_fruity.png`                      | Fruity Palm Leaves |\n| `bloxdTextureIdLeavesPear`                     | `leaves_pear.png`                             | Pear Leaves |\n| `bloxdTextureIdLeavesPearFruity`               | `leaves_pear_fruity.png`                      | Fruity Pear Leaves |\n| `bloxdTextureIdLeavesPine`                     | `leaves_pine.png`                             | Pine Leaves |\n| `bloxdTextureIdLeavesPineCone`                 | `leaves_pine_cone.png`                        | Pine Cone Leaves |\n| `bloxdTextureIdLeavesPlum`                     | `leaves_plum.png`                             | Plum Leaves |\n| `bloxdTextureIdLeavesPlumFruity`               | `leaves_plum_fruity.png`                      | Fruity Plum Leaves |\n| `bloxdTextureIdLeavesSpectral`                 | `leaves_spectral.png`                         | Spectral Leaves |\n| `bloxdTextureIdLightBlueConcrete`              | `light_blue_concrete.png`                     | Light Blue Concrete, Light Blue Concrete Slab, Light Blue Concrete Stairs |\n| `bloxdTextureIdLightBlueGlazedTerracotta`      | `light_blue_glazed_terracotta.png`            | Light Blue Ceramic |\n| `bloxdTextureIdLightBlueLuckyBlock`            | `light_blue_lucky_block.png`                  | Ultra Lucky Block |\n| `bloxdTextureIdLightBluePlanks`                | `light_blue_planks.png`                       | Light Blue Planks |\n| `bloxdTextureIdLightBlueSpawnBlockSide`        | `light_blue_spawn_block_side.png`             | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightBlueSpawnBlockTop`         | `light_blue_spawn_block_top.png`              | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightGrayConcrete`              | `light_gray_concrete.png`                     | Light Gray Concrete, Light Gray Concrete Slab, Light Gray Concrete Stairs |\n| `bloxdTextureIdLightGrayGlazedTerracotta`      | `light_gray_glazed_terracotta.png`            | Light Gray Ceramic |\n| `bloxdTextureIdLightGrayPlanks`                | `light_gray_planks.png`                       | Light Gray Planks |\n| `bloxdTextureIdLightGraySpawnBlockSide`        | `light_gray_spawn_block_side.png`             | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightGraySpawnBlockTop`         | `light_gray_spawn_block_top.png`              | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightbluePortal`                | `lightblue_portal0.png` (0-3)                 | Light Blue Portal |\n| `bloxdTextureIdLightgrayPortal`                | `lightgray_portal0.png` (0-3)                 | Light Gray Portal |\n| `bloxdTextureIdLimeConcrete`                   | `lime_concrete.png`                           | Lime Concrete, Lime Concrete Slab, Lime Concrete Stairs |\n| `bloxdTextureIdLimeGenSpawnCoal`               | `lime_gen_spawn_coal.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnIron`               | `lime_gen_spawn_iron.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnTop`                | `lime_gen_spawn_top.png`                      | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGlazedTerracotta`           | `lime_glazed_terracotta.png`                  | Lime Ceramic |\n| `bloxdTextureIdLimePlanks`                     | `lime_planks.png`                             | Lime Planks |\n| `bloxdTextureIdLimePortal`                     | `lime_portal0.png` (0-3)                      | Lime Portal |\n| `bloxdTextureIdLimeSpawnBlockSide`             | `lime_spawn_block_side.png`                   | Spawn Block (Lime) |\n| `bloxdTextureIdLimeSpawnBlockTop`              | `lime_spawn_block_top.png`                    | Spawn Block (Lime) |\n| `bloxdTextureIdLogAncientMaple`                | `log_ancient_maple.png`                       | Ancient Maple Log |\n| `bloxdTextureIdLogAspen`                       | `log_aspen.png`                               | Aspen Log |\n| `bloxdTextureIdLogCedar`                       | `log_cedar.png`                               | Cedar Log |\n| `bloxdTextureIdLogCherry`                      | `log_cherry.png`                              | Cherry Log |\n| `bloxdTextureIdLogJungle`                      | `log_jungle.png`                              | Jungle Log |\n| `bloxdTextureIdLogMango`                       | `log_mango.png`                               | Mango Log |\n| `bloxdTextureIdLogMaple`                       | `log_maple.png`                               | Maple Log |\n| `bloxdTextureIdLogPalm`                        | `log_palm.png`                                | Palm Log |\n| `bloxdTextureIdLogPear`                        | `log_pear.png`                                | Pear Log |\n| `bloxdTextureIdLogPine`                        | `log_pine.png`                                | Pine Log |\n| `bloxdTextureIdLogPlum`                        | `log_plum.png`                                | Plum Log |\n| `bloxdTextureIdLogSpectral`                    | `log_spectral.png`                            | Spectral Log |\n| `bloxdTextureIdLuckyBlockPinkQuestion`         | `lucky_block_pink_question.png`               | Pet Lucky Block, Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionRare`     | `lucky_block_pink_question_rare.png`          | Rare Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionSuper`    | `lucky_block_pink_question_super.png`         | Super Potion Lucky Block |\n| `bloxdTextureIdLuniteBlock`                    | `lunite_block.png`                            | Block of Lunite |\n| `bloxdTextureIdLuniteOre`                      | `lunite_ore.png`                              | Lunite Ore |\n| `bloxdTextureIdMachineBenchSide`               | `machine_bench_side.png`                      | Machine Bench |\n| `bloxdTextureIdMachineBenchTop`                | `machine_bench_top.png`                       | Machine Bench |\n| `bloxdTextureIdMachineSide`                    | `machine_side.png`                            | Alloy Kiln, Assembler, Crop Harvester, Crusher, Crystal Vat, Drop Pad, Forge Hopper, Generator, Mob Farm, Press, Recycler, Shatter Mill, Smelter, Tree Cutter, Volt Engine, Wire Mill |\n| `bloxdTextureIdMagentaConcrete`                | `magenta_concrete.png`                        | Magenta Concrete, Magenta Concrete Slab, Magenta Concrete Stairs |\n| `bloxdTextureIdMagentaGlazedTerracotta`        | `magenta_glazed_terracotta.png`               | Magenta Ceramic |\n| `bloxdTextureIdMagentaPlanks`                  | `magenta_planks.png`                          | Magenta Planks |\n| `bloxdTextureIdMagentaPortal`                  | `magenta_portal0.png` (0-3)                   | Magenta Portal |\n| `bloxdTextureIdMagentaSpawnBlockSide`          | `magenta_spawn_block_side.png`                | Spawn Block (Magenta) |\n| `bloxdTextureIdMagentaSpawnBlockTop`           | `magenta_spawn_block_top.png`                 | Spawn Block (Magenta) |\n| `bloxdTextureIdMagma`                          | `magma.png`                                   | Magma |\n| `bloxdTextureIdMailboxFront`                   | `mailbox_front.png`                           | Mailbox |\n| `bloxdTextureIdMailboxFrontFull`               | `mailbox_front_full.png`                      | Mailbox |\n| `bloxdTextureIdMailboxSide`                    | `mailbox_side.png`                            | Mailbox |\n| `bloxdTextureIdMangoBlockBottom`               | `mango_block_bottom.png`                      | Mango Block |\n| `bloxdTextureIdMangoBlockSide`                 | `mango_block_side.png`                        | Mango Block |\n| `bloxdTextureIdMangoBlockTop`                  | `mango_block_top.png`                         | Mango Block |\n| `bloxdTextureIdMegaCompressedMessyStone`       | `mega_compressed_messy_stone.png`             | Mega Compressed Messy Stone |\n| `bloxdTextureIdMelonSide`                      | `melon_side.png`                              | Melon |\n| `bloxdTextureIdMelonTop`                       | `melon_top.png`                               | Melon, Melon Helper |\n| `bloxdTextureIdMeltingIce`                     | `melting_ice.png`                             | Melting Ice |\n| `bloxdTextureIdMessyStone`                     | `messy_stone.png`                             | Messy Stone, Messy Stone Slab, Messy Stone Stairs, Stone Generator |\n| `bloxdTextureIdMobFarmBack`                    | `mob_farm_back.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmFront`                   | `mob_farm_front.png`                          | Mob Farm |\n| `bloxdTextureIdMobFarmSide`                    | `mob_farm_side.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmSideRunning`             | `mob_farm_side_running0.png` (0-3)            | Mob Farm |\n| `bloxdTextureIdMobFarmTop`                     | `mob_farm_top.png`                            | Mob Farm |\n| `bloxdTextureIdMobSpawnerBlockEmptySide`       | `mob_spawner_block_empty_side.png`            | Empty Spawner Block |\n| `bloxdTextureIdMobSpawnerBlockTop`             | `mob_spawner_block_top.png`                   | Bear Spawner Block, Camel Spawner Block, Cave Golem Spawner Block, Cow Spawner Block, Crone Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Empty Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Goofy Golem Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Moonstone Guardian Spawner Block, Pig Spawner Block, Sheep Spawner Block, Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerHostileBlockSide`     | `mob_spawner_hostile_block_side.png`          | Bear Spawner Block, Cave Golem Spawner Block, Crone Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Guardian Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block |\n| `bloxdTextureIdMobSpawnerNeutralBlockSide`     | `mob_spawner_neutral_block_side.png`          | Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerPassiveBlockSide`     | `mob_spawner_passive_block_side.png`          | Camel Spawner Block, Cow Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Gold Goofy Golem Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Pig Spawner Block, Sheep Spawner Block |\n| `bloxdTextureIdMoonstoneBlock`                 | `moonstone_block.png`                         | Block of Moonstone |\n| `bloxdTextureIdMoonstoneChestBack`             | `moonstone_chest_back.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestFront`            | `moonstone_chest_front.png`                   | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestSide`             | `moonstone_chest_side.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestTop`              | `moonstone_chest_top.png`                     | Moonstone Chest |\n| `bloxdTextureIdMoonstoneExplosiveSide`         | `moonstone_explosive_side.png`                | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneExplosiveTop`          | `moonstone_explosive_top.png`                 | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneGenSpawnSide`          | `moonstone_gen_spawn_side.png`                | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneGenSpawnTop`           | `moonstone_gen_spawn_top.png`                 | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneOre`                   | `moonstone_ore.png`                           | Moonstone Ore |\n| `bloxdTextureIdMossyCobblestone`               | `mossy_cobblestone.png`                       | Mossy Messy Stone, Mossy Stone Slab, Mossy Stone Stairs |\n| `bloxdTextureIdMushroomStem`                   | `mushroom_stem.png`                           | Mushroom Stem |\n| `bloxdTextureIdMysteryBlock`                   | `mystery_block.png`                           | Mystery Block |\n| `bloxdTextureIdNeonBlack`                      | `neon_black.png`                              | Black Neon |\n| `bloxdTextureIdNeonBlue`                       | `neon_blue.png`                               | Blue Neon |\n| `bloxdTextureIdNeonBrown`                      | `neon_brown.png`                              | Brown Neon |\n| `bloxdTextureIdNeonCyan`                       | `neon_cyan.png`                               | Cyan Neon |\n| `bloxdTextureIdNeonGray`                       | `neon_gray.png`                               | Gray Neon |\n| `bloxdTextureIdNeonGreen`                      | `neon_green.png`                              | Green Neon |\n| `bloxdTextureIdNeonLightBlue`                  | `neon_light_blue.png`                         | Light Blue Neon |\n| `bloxdTextureIdNeonLightGray`                  | `neon_light_gray.png`                         | Light Gray Neon |\n| `bloxdTextureIdNeonLime`                       | `neon_lime.png`                               | Lime Neon |\n| `bloxdTextureIdNeonMagenta`                    | `neon_magenta.png`                            | Magenta Neon |\n| `bloxdTextureIdNeonOrange`                     | `neon_orange.png`                             | Orange Neon |\n| `bloxdTextureIdNeonPink`                       | `neon_pink.png`                               | Pink Neon |\n| `bloxdTextureIdNeonPurple`                     | `neon_purple.png`                             | Purple Neon |\n| `bloxdTextureIdNeonRed`                        | `neon_red.png`                                | Red Neon |\n| `bloxdTextureIdNeonWhite`                      | `neon_white.png`                              | White Neon |\n| `bloxdTextureIdNeonYellow`                     | `neon_yellow.png`                             | Yellow Neon |\n| `bloxdTextureIdNetherBrick`                    | `nether_brick.png`                            | Dark Red Brick |\n| `bloxdTextureIdNetherrack`                     | `netherrack.png`                              | Dark Red Stone |\n| `bloxdTextureIdNovaBombSide`                   | `nova_bomb_side.png`                          | Nova Bomb |\n| `bloxdTextureIdNovaBombTop`                    | `nova_bomb_top.png`                           | Nova Bomb |\n| `bloxdTextureIdObbyAbsorbBlock`                | `obby_absorb_block.png`                       | Obby Absorb Block |\n| `bloxdTextureIdObbyAbsorbDeathBlock`           | `obby_absorb_death_block.png`                 | Obby Absorb Death Block |\n| `bloxdTextureIdObbyDeathBlock`                 | `obby_death_block.png`                        | Obby Death Block |\n| `bloxdTextureIdObsidian`                       | `obsidian.png`                                | Obsidian |\n| `bloxdTextureIdOneWayGlass`                    | `one_way_glass.png`                           | One Way Glass |\n| `bloxdTextureIdOneWayGlassBlack`               | `one_way_glass_black.png`                     | Black One Way Glass |\n| `bloxdTextureIdOneWayGlassBlue`                | `one_way_glass_blue.png`                      | Blue One Way Glass |\n| `bloxdTextureIdOneWayGlassBrown`               | `one_way_glass_brown.png`                     | Brown One Way Glass |\n| `bloxdTextureIdOneWayGlassClear`               | `one_way_glass_clear.png`                     | One Way Glass |\n| `bloxdTextureIdOneWayGlassCyan`                | `one_way_glass_cyan.png`                      | Cyan One Way Glass |\n| `bloxdTextureIdOneWayGlassGray`                | `one_way_glass_gray.png`                      | Gray One Way Glass |\n| `bloxdTextureIdOneWayGlassGreen`               | `one_way_glass_green.png`                     | Green One Way Glass |\n| `bloxdTextureIdOneWayGlassLightBlue`           | `one_way_glass_light_blue.png`                | Light Blue One Way Glass |\n| `bloxdTextureIdOneWayGlassLightGray`           | `one_way_glass_light_gray.png`                | Light Gray One Way Glass |\n| `bloxdTextureIdOneWayGlassLime`                | `one_way_glass_lime.png`                      | Lime One Way Glass |\n| `bloxdTextureIdOneWayGlassMagenta`             | `one_way_glass_magenta.png`                   | Magenta One Way Glass |\n| `bloxdTextureIdOneWayGlassOrange`              | `one_way_glass_orange.png`                    | Orange One Way Glass |\n| `bloxdTextureIdOneWayGlassPink`                | `one_way_glass_pink.png`                      | Pink One Way Glass |\n| `bloxdTextureIdOneWayGlassPurple`              | `one_way_glass_purple.png`                    | Purple One Way Glass |\n| `bloxdTextureIdOneWayGlassRed`                 | `one_way_glass_red.png`                       | Red One Way Glass |\n| `bloxdTextureIdOneWayGlassWhite`               | `one_way_glass_white.png`                     | White One Way Glass |\n| `bloxdTextureIdOneWayGlassYellow`              | `one_way_glass_yellow.png`                    | Yellow One Way Glass |\n| `bloxdTextureIdOrangeConcrete`                 | `orange_concrete.png`                         | Orange Concrete, Orange Concrete Slab, Orange Concrete Stairs |\n| `bloxdTextureIdOrangeGlazedTerracotta`         | `orange_glazed_terracotta.png`                | Orange Ceramic |\n| `bloxdTextureIdOrangeLuckyBlock`               | `orange_lucky_block.png`                      | Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockRare`           | `orange_lucky_block_rare.png`                 | Rare Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockSuper`          | `orange_lucky_block_super.png`                | Super Tools Lucky Block |\n| `bloxdTextureIdOrangePlanks`                   | `orange_planks.png`                           | Orange Planks |\n| `bloxdTextureIdOrangePortal`                   | `orange_portal0.png` (0-3)                    | Orange Portal |\n| `bloxdTextureIdOrangeSpawnBlockSide`           | `orange_spawn_block_side.png`                 | Spawn Block (Orange) |\n| `bloxdTextureIdOrangeSpawnBlockTop`            | `orange_spawn_block_top.png`                  | Spawn Block (Orange) |\n| `bloxdTextureIdOreGenSpawnSide`                | `ore_gen_spawn_side.png`                      | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOreGenSpawnTop`                 | `ore_gen_spawn_top.png`                       | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOutput`                         | `output.png`                                  | Centrifuge, Collider, Condenser, Coolant Mixer, Reactor Port, Synthesizer |\n| `bloxdTextureIdPackedSnow`                     | `packed_snow.png`                             | Packed Snow |\n| `bloxdTextureIdPartsBenchSide`                 | `parts_bench_side.png`                        | Parts Bench |\n| `bloxdTextureIdPartsBenchTop`                  | `parts_bench_top.png`                         | Parts Bench |\n| `bloxdTextureIdPatternedGlassBlack`            | `patterned_glass_black.png`                   | Patterned Black Glass, Patterned Black Glass Pane |\n| `bloxdTextureIdPatternedGlassBlue`             | `patterned_glass_blue.png`                    | Patterned Blue Glass, Patterned Blue Glass Pane |\n| `bloxdTextureIdPatternedGlassBrown`            | `patterned_glass_brown.png`                   | Patterned Brown Glass, Patterned Brown Glass Pane |\n| `bloxdTextureIdPatternedGlassCyan`             | `patterned_glass_cyan.png`                    | Patterned Cyan Glass, Patterned Cyan Glass Pane |\n| `bloxdTextureIdPatternedGlassGray`             | `patterned_glass_gray.png`                    | Patterned Gray Glass, Patterned Gray Glass Pane |\n| `bloxdTextureIdPatternedGlassGreen`            | `patterned_glass_green.png`                   | Patterned Green Glass, Patterned Green Glass Pane |\n| `bloxdTextureIdPatternedGlassLightBlue`        | `patterned_glass_light_blue.png`              | Patterned Light Blue Glass, Patterned Light Blue Glass Pane |\n| `bloxdTextureIdPatternedGlassLightGray`        | `patterned_glass_light_gray.png`              | Patterned Light Gray Glass, Patterned Light Gray Glass Pane |\n| `bloxdTextureIdPatternedGlassLime`             | `patterned_glass_lime.png`                    | Patterned Lime Glass, Patterned Lime Glass Pane |\n| `bloxdTextureIdPatternedGlassMagenta`          | `patterned_glass_magenta.png`                 | Patterned Magenta Glass, Patterned Magenta Glass Pane |\n| `bloxdTextureIdPatternedGlassOrange`           | `patterned_glass_orange.png`                  | Patterned Orange Glass, Patterned Orange Glass Pane |\n| `bloxdTextureIdPatternedGlassPink`             | `patterned_glass_pink.png`                    | Patterned Pink Glass, Patterned Pink Glass Pane |\n| `bloxdTextureIdPatternedGlassPurple`           | `patterned_glass_purple.png`                  | Patterned Purple Glass, Patterned Purple Glass Pane |\n| `bloxdTextureIdPatternedGlassRed`              | `patterned_glass_red.png`                     | Patterned Red Glass, Patterned Red Glass Pane |\n| `bloxdTextureIdPatternedGlassWhite`            | `patterned_glass_white.png`                   | Patterned White Glass, Patterned White Glass Pane |\n| `bloxdTextureIdPatternedGlassYellow`           | `patterned_glass_yellow.png`                  | Patterned Yellow Glass, Patterned Yellow Glass Pane |\n| `bloxdTextureIdPearBlockBottom`                | `pear_block_bottom.png`                       | Pear Block |\n| `bloxdTextureIdPearBlockSide`                  | `pear_block_side.png`                         | Pear Block |\n| `bloxdTextureIdPearBlockTop`                   | `pear_block_top.png`                          | Pear Block |\n| `bloxdTextureIdPetLuckyBlock`                  | `pet_lucky_block.png`                         | Pet Lucky Block |\n| `bloxdTextureIdPineConeBlockSide`              | `pine_cone_block_side.png`                    | Pine Cone Block |\n| `bloxdTextureIdPineConeBlockTop`               | `pine_cone_block_top.png`                     | Pine Cone Block |\n| `bloxdTextureIdPineGrassBlock`                 | `pine_grass_block.png`                        | Overgrown Pine Grass Block, Pine Grass Block, Pine Grass Slab |\n| `bloxdTextureIdPineGrassBlockSide`             | `pine_grass_block_side.png`                   | Pine Grass Block |\n| `bloxdTextureIdPinkConcrete`                   | `pink_concrete.png`                           | Pink Concrete, Pink Concrete Slab, Pink Concrete Stairs |\n| `bloxdTextureIdPinkGenSpawnCoal`               | `pink_gen_spawn_coal.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnIron`               | `pink_gen_spawn_iron.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnTop`                | `pink_gen_spawn_top.png`                      | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGlazedTerracotta`           | `pink_glazed_terracotta.png`                  | Pink Ceramic |\n| `bloxdTextureIdPinkPlanks`                     | `pink_planks.png`                             | Pink Planks |\n| `bloxdTextureIdPinkPortal`                     | `pink_portal0.png` (0-3)                      | Pink Portal |\n| `bloxdTextureIdPinkSpawnBlockSide`             | `pink_spawn_block_side.png`                   | Spawn Block (Pink) |\n| `bloxdTextureIdPinkSpawnBlockTop`              | `pink_spawn_block_top.png`                    | Spawn Block (Pink) |\n| `bloxdTextureIdPlanksAspen`                    | `planks_aspen.png`                            | Aspen Fence, Aspen Fence Gate, Aspen Slab, Aspen Stairs, Aspen Wood Planks, _Aspen Fence Gate Top, _Aspen Fence Top |\n| `bloxdTextureIdPlanksCedar`                    | `planks_cedar.png`                            | Cedar Fence, Cedar Fence Gate, Cedar Slab, Cedar Stairs, Cedar Wood Planks, _Cedar Fence Gate Top, _Cedar Fence Top |\n| `bloxdTextureIdPlanksCherry`                   | `planks_cherry.png`                           | Cherry Fence, Cherry Fence Gate, Cherry Slab, Cherry Stairs, Cherry Wood Planks, _Cherry Fence Gate Top, _Cherry Fence Top |\n| `bloxdTextureIdPlanksJungle`                   | `planks_jungle.png`                           | Jungle Fence, Jungle Fence Gate, Jungle Slab, Jungle Stairs, Jungle Wood Planks, _Jungle Fence Gate Top, _Jungle Fence Top |\n| `bloxdTextureIdPlanksMango`                    | `planks_mango.png`                            | Mango Fence, Mango Fence Gate, Mango Slab, Mango Stairs, Mango Wood Planks, _Mango Fence Gate Top, _Mango Fence Top |\n| `bloxdTextureIdPlanksMaple`                    | `planks_maple.png`                            | Bookshelf, Empty Bookshelf, Maple Fence, Maple Fence Gate, Maple Slab, Maple Stairs, Maple Wood Planks, _Maple Fence Gate Top, _Maple Fence Top |\n| `bloxdTextureIdPlanksPalm`                     | `planks_palm.png`                             | Palm Fence, Palm Fence Gate, Palm Slab, Palm Stairs, Palm Wood Planks, _Palm Fence Gate Top, _Palm Fence Top |\n| `bloxdTextureIdPlanksPear`                     | `planks_pear.png`                             | Pear Fence, Pear Fence Gate, Pear Slab, Pear Stairs, Pear Wood Planks, _Pear Fence Gate Top, _Pear Fence Top |\n| `bloxdTextureIdPlanksPine`                     | `planks_pine.png`                             | Pine Fence, Pine Fence Gate, Pine Slab, Pine Stairs, Pine Wood Planks, _Pine Fence Gate Top, _Pine Fence Top |\n| `bloxdTextureIdPlanksPlum`                     | `planks_plum.png`                             | Plum Fence, Plum Fence Gate, Plum Slab, Plum Stairs, Plum Wood Planks, _Plum Fence Gate Top, _Plum Fence Top |\n| `bloxdTextureIdPlanksSpectral`                 | `planks_spectral.png`                         | Spectral Fence, Spectral Fence Gate, Spectral Slab, Spectral Stairs, Spectral Wood Planks, _Spectral Fence Gate Top, _Spectral Fence Top |\n| `bloxdTextureIdPlumBlockBottom`                | `plum_block_bottom.png`                       | Plum Block |\n| `bloxdTextureIdPlumBlockSide`                  | `plum_block_side.png`                         | Plum Block |\n| `bloxdTextureIdPlumBlockTop`                   | `plum_block_top.png`                          | Plum Block |\n| `bloxdTextureIdPodzolTop`                      | `podzol_top.png`                              | Useless Soil |\n| `bloxdTextureIdPotatoBlock`                    | `potato_block.png`                            | Potato Block |\n| `bloxdTextureIdPotionLuckyBlock`               | `potion_lucky_block.png`                      | Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockRare`           | `potion_lucky_block_rare.png`                 | Rare Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockSuper`          | `potion_lucky_block_super.png`                | Super Potion Lucky Block |\n| `bloxdTextureIdPressBack`                      | `press_back.png`                              | Press |\n| `bloxdTextureIdPressFront`                     | `press_front.png`                             | Press |\n| `bloxdTextureIdPressSide`                      | `press_side.png`                              | Press |\n| `bloxdTextureIdPressSideRunning`               | `press_side_running0.png` (0-3)               | Press |\n| `bloxdTextureIdPressTop`                       | `press_top.png`                               | Press |\n| `bloxdTextureIdProtector`                      | `protector.png`                               | Protector |\n| `bloxdTextureIdProtectorFaction`               | `protector_faction.png`                       | Faction Protector |\n| `bloxdTextureIdProtectorTribe`                 | `protector_tribe.png`                         | Tribe Protector |\n| `bloxdTextureIdPumpBottom`                     | `pump_bottom.png`                             | Pump |\n| `bloxdTextureIdPumpSide`                       | `pump_side.png`                               | Pump |\n| `bloxdTextureIdPumpSideRunning`                | `pump_side_running0.png` (0-3)                | Pump |\n| `bloxdTextureIdPumpTop`                        | `pump_top.png`                                | Pump |\n| `bloxdTextureIdPumpkinFaceOn`                  | `pumpkin_face_on.png`                         | Jack o'Lantern |\n| `bloxdTextureIdPumpkinSide`                    | `pumpkin_side.png`                            | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPumpkinTop`                     | `pumpkin_top.png`                             | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPureCoalOre`                    | `pure_coal_ore.png`                           | Pure Coal Ore |\n| `bloxdTextureIdPureCopperOre`                  | `pure_copper_ore.png`                         | Pure Copper Ore |\n| `bloxdTextureIdPureDiamondOre`                 | `pure_diamond_ore.png`                        | Pure Diamond Ore |\n| `bloxdTextureIdPureGoldOre`                    | `pure_gold_ore.png`                           | Pure Gold Ore |\n| `bloxdTextureIdPureIronOre`                    | `pure_iron_ore.png`                           | Pure Iron Ore |\n| `bloxdTextureIdPureMoonstoneOre`               | `pure_moonstone_ore.png`                      | Pure Moonstone Ore |\n| `bloxdTextureIdPureUraniumOre`                 | `pure_uranium_ore.png`                        | Pure Uranium Ore |\n| `bloxdTextureIdPureVoltiteOre`                 | `pure_voltite_ore.png`                        | Pure Voltite Ore |\n| `bloxdTextureIdPurpleConcrete`                 | `purple_concrete.png`                         | Purple Concrete, Purple Concrete Slab, Purple Concrete Stairs |\n| `bloxdTextureIdPurpleGlazedTerracotta`         | `purple_glazed_terracotta.png`                | Purple Ceramic |\n| `bloxdTextureIdPurpleLuckyBlock`               | `purple_lucky_block.png`                      | Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockRare`           | `purple_lucky_block_rare.png`                 | Rare Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockSuper`          | `purple_lucky_block_super.png`                | Super Building Lucky Block |\n| `bloxdTextureIdPurplePlanks`                   | `purple_planks.png`                           | Purple Planks |\n| `bloxdTextureIdPurplePortal`                   | `purple_portal0.png` (0-3)                    | Purple Portal |\n| `bloxdTextureIdPurpleSpawnBlockSide`           | `purple_spawn_block_side.png`                 | Spawn Block (Purple) |\n| `bloxdTextureIdPurpleSpawnBlockTop`            | `purple_spawn_block_top.png`                  | Spawn Block (Purple) |\n| `bloxdTextureIdQuartzBlockChiseled`            | `quartz_block_chiseled.png`                   | Chiseled Block of Quartz |\n| `bloxdTextureIdQuartzBlockSide`                | `quartz_block_side.png`                       | Block of Quartz |\n| `bloxdTextureIdRadarBottom`                    | `radar_bottom.png`                            | Active Radar, Inactive Radar, Radar, _Active Radar Back, _Inactive Radar Back, _Radar Back |\n| `bloxdTextureIdRadarScreen`                    | `radar_screen0.png` (0-3)                     | Active Radar |\n| `bloxdTextureIdRadarSideActive`                | `radar_side_active.png`                       | Active Radar, Radar, _Active Radar Back, _Radar Back |\n| `bloxdTextureIdRadarSideInactive`              | `radar_side_inactive.png`                     | Inactive Radar, _Inactive Radar Back |\n| `bloxdTextureIdRadarTopActive`                 | `radar_top_active.png`                        | Radar |\n| `bloxdTextureIdRadarTopInactive`               | `radar_top_inactive.png`                      | Inactive Radar |\n| `bloxdTextureIdReactorBase`                    | `reactor_base.png`                            | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorBaseTop`                 | `reactor_base_top.png`                        | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorCasing`                  | `reactor_casing.png`                          | Reactor Casing |\n| `bloxdTextureIdReactorControllerGreen`         | `reactor_controller_green0.png` (0-1)         | Reactor Controller |\n| `bloxdTextureIdReactorControllerOrange`        | `reactor_controller_orange0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorControllerRed`           | `reactor_controller_red0.png` (0-1)           | Reactor Controller |\n| `bloxdTextureIdReactorControllerYellow`        | `reactor_controller_yellow0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorFrame`                   | `reactor_frame.png`                           | Reactor Controller, Reactor Frame |\n| `bloxdTextureIdReactorGlass`                   | `reactor_glass.png`                           | Reactor Glass |\n| `bloxdTextureIdReactorSlag`                    | `reactor_slag.png`                            | Reactor Slag |\n| `bloxdTextureIdRecyclerBack`                   | `recycler_back.png`                           | Recycler |\n| `bloxdTextureIdRecyclerFront`                  | `recycler_front.png`                          | Recycler |\n| `bloxdTextureIdRecyclerSide`                   | `recycler_side.png`                           | Recycler |\n| `bloxdTextureIdRecyclerSideRunning`            | `recycler_side_running0.png` (0-3)            | Recycler |\n| `bloxdTextureIdRecyclerTop`                    | `recycler_top.png`                            | Recycler |\n| `bloxdTextureIdRedConcrete`                    | `red_concrete.png`                            | Red Concrete, Red Concrete Slab, Red Concrete Stairs |\n| `bloxdTextureIdRedGenSpawnCoal`                | `red_gen_spawn_coal.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnIron`                | `red_gen_spawn_iron.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnTop`                 | `red_gen_spawn_top.png`                       | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGlazedTerracotta`            | `red_glazed_terracotta.png`                   | Red Ceramic |\n| `bloxdTextureIdRedLuckyBlock`                  | `red_lucky_block.png`                         | Gun Lucky Block, Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockRare`              | `red_lucky_block_rare.png`                    | Rare Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockSuper`             | `red_lucky_block_super.png`                   | Super Weapon Lucky Block |\n| `bloxdTextureIdRedMushroomBlock`               | `red_mushroom_block.png`                      | Red Mushroom Block |\n| `bloxdTextureIdRedPlanks`                      | `red_planks.png`                              | Red Planks |\n| `bloxdTextureIdRedPortal`                      | `red_portal0.png` (0-3)                       | Red Portal |\n| `bloxdTextureIdRedSand`                        | `red_sand.png`                                | Red Sand |\n| `bloxdTextureIdRedSandstone`                   | `red_sandstone.png`                           | Red Sandstone, Red Sandstone Slab, Red Sandstone Stairs |\n| `bloxdTextureIdRedSandstoneBrick`              | `red_sandstone_brick.png`                     | Red Sandstone Bricks, Red Sandstone Bricks Slab, Red Sandstone Bricks Stairs |\n| `bloxdTextureIdRedSandstoneTop`                | `red_sandstone_top.png`                       | Smooth Red Sandstone, Smooth Red Sandstone Slab, Smooth Red Sandstone Stairs |\n| `bloxdTextureIdRedSpawnBlockSide`              | `red_spawn_block_side.png`                    | Spawn Block (Red) |\n| `bloxdTextureIdRedSpawnBlockTop`               | `red_spawn_block_top.png`                     | Goal Block (Red), Spawn Block (Red) |\n| `bloxdTextureIdRedstoneLampOff`                | `redstone_lamp_off.png`                       | Dim Lamp Off |\n| `bloxdTextureIdRedstoneLampOn`                 | `redstone_lamp_on.png`                        | Dim Lamp On |\n| `bloxdTextureIdRocketBlock`                    | `rocket_block.png`                            | Obby Rocket, Rocket |\n| `bloxdTextureIdRockyDirt`                      | `rocky_dirt.png`                              | Rocky Dirt |\n| `bloxdTextureIdRopeBlock`                      | `rope_block.png`                              | Rope Block |\n| `bloxdTextureIdSand`                           | `sand.png`                                    | Sand |\n| `bloxdTextureIdSandstoneBrick`                 | `sandstone_brick.png`                         | Sandstone Bricks, Sandstone Bricks Slab, Sandstone Bricks Stairs |\n| `bloxdTextureIdSandstoneNormal`                | `sandstone_normal.png`                        | Sandstone, Sandstone Slab, Sandstone Stairs |\n| `bloxdTextureIdSandstoneTop`                   | `sandstone_top.png`                           | Smooth Sandstone, Smooth Sandstone Slab, Smooth Sandstone Stairs |\n| `bloxdTextureIdScaffolding`                    | `scaffolding.png`                             | Scaffolding |\n| `bloxdTextureIdScorpionEggs`                   | `scorpion_eggs.png`                           | Scorpion Eggs Block |\n| `bloxdTextureIdShatterMillBack`                | `shatter_mill_back.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillFront`               | `shatter_mill_front.png`                      | Shatter Mill |\n| `bloxdTextureIdShatterMillSide`                | `shatter_mill_side.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillSideRunning`         | `shatter_mill_side_running0.png` (0-3)        | Shatter Mill |\n| `bloxdTextureIdShatterMillTop`                 | `shatter_mill_top.png`                        | Shatter Mill |\n| `bloxdTextureIdShopTraderSpawnFace`            | `shop_trader_spawn_face.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnSide`            | `shop_trader_spawn_side.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnTop`             | `shop_trader_spawn_top.png`                   | Trader Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnFace`            | `shop_wizard_spawn_face.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnSide`            | `shop_wizard_spawn_side.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnTop`             | `shop_wizard_spawn_top.png`                   | Wizard Shop Spawn Block |\n| `bloxdTextureIdSkySpring`                      | `sky_spring0.png` (0-3)                       | Sky Spring |\n| `bloxdTextureIdSkyTapBack`                     | `sky_tap_back.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapBottom`                   | `sky_tap_bottom.png`                          | Sky Tap |\n| `bloxdTextureIdSkyTapFront`                    | `sky_tap_front.png`                           | Sky Tap |\n| `bloxdTextureIdSkyTapSide`                     | `sky_tap_side.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapSideRunning`              | `sky_tap_side_running0.png` (0-3)             | Sky Tap |\n| `bloxdTextureIdSkyTapTop`                      | `sky_tap_top.png`                             | Sky Tap |\n| `bloxdTextureIdSlabAndesiteBrickSide`          | `slab_andesite_brick_side.png`                | Andesite Bricks Slab |\n| `bloxdTextureIdSlabAspenSide`                  | `slab_aspen_side.png`                         | Aspen Slab |\n| `bloxdTextureIdSlabBrickSide`                  | `slab_brick_side.png`                         | Bricks Slab |\n| `bloxdTextureIdSlabCedarSide`                  | `slab_cedar_side.png`                         | Cedar Slab |\n| `bloxdTextureIdSlabCherrySide`                 | `slab_cherry_side.png`                        | Cherry Slab |\n| `bloxdTextureIdSlabChiseledRedSandstoneSide`   | `slab_chiseled_red_sandstone_side.png`        | Engraved Red Sandstone Slab |\n| `bloxdTextureIdSlabChiseledSandstoneSide`      | `slab_chiseled_sandstone_side.png`            | Engraved Sandstone Slab |\n| `bloxdTextureIdSlabCobblestoneSide`            | `slab_cobblestone_side.png`                   | Messy Stone Slab |\n| `bloxdTextureIdSlabCutRedSandstoneSide`        | `slab_cut_red_sandstone_side.png`             | Marked Red Sandstone Slab |\n| `bloxdTextureIdSlabCutSandstoneSide`           | `slab_cut_sandstone_side.png`                 | Marked Sandstone Slab |\n| `bloxdTextureIdSlabDioriteBrickSide`           | `slab_diorite_brick_side.png`                 | Diorite Bricks Slab |\n| `bloxdTextureIdSlabDirtSide`                   | `slab_dirt_side.png`                          | Dirt Slab |\n| `bloxdTextureIdSlabDryGrassTopSide`            | `slab_dry_grass_top_side.png`                 | Dry Grass Slab |\n| `bloxdTextureIdSlabEngravedAndesiteSide`       | `slab_engraved_andesite_side.png`             | Engraved Andesite Slab |\n| `bloxdTextureIdSlabEngravedDioriteSide`        | `slab_engraved_diorite_side.png`              | Engraved Diorite Slab |\n| `bloxdTextureIdSlabEngravedGraniteSide`        | `slab_engraved_granite_side.png`              | Engraved Granite Slab |\n| `bloxdTextureIdSlabGraniteBrickSide`           | `slab_granite_brick_side.png`                 | Granite Bricks Slab |\n| `bloxdTextureIdSlabGrassTopSide`               | `slab_grass_top_side.png`                     | Grass Slab |\n| `bloxdTextureIdSlabIceBrickSide`               | `slab_ice_brick_side.png`                     | Ice Bricks Slab |\n| `bloxdTextureIdSlabJungleGrassTopSide`         | `slab_jungle_grass_top_side.png`              | Jungle Grass Slab |\n| `bloxdTextureIdSlabJungleSide`                 | `slab_jungle_side.png`                        | Jungle Slab |\n| `bloxdTextureIdSlabMangoSide`                  | `slab_mango_side.png`                         | Mango Slab |\n| `bloxdTextureIdSlabMapleSide`                  | `slab_maple_side.png`                         | Maple Slab |\n| `bloxdTextureIdSlabMossyCobblestoneSide`       | `slab_mossy_cobblestone_side.png`             | Mossy Stone Slab |\n| `bloxdTextureIdSlabPalmSide`                   | `slab_palm_side.png`                          | Palm Slab |\n| `bloxdTextureIdSlabPearSide`                   | `slab_pear_side.png`                          | Pear Slab |\n| `bloxdTextureIdSlabPineGrassTopSide`           | `slab_pine_grass_top_side.png`                | Pine Grass Slab |\n| `bloxdTextureIdSlabPineSide`                   | `slab_pine_side.png`                          | Pine Slab |\n| `bloxdTextureIdSlabPlumSide`                   | `slab_plum_side.png`                          | Plum Slab |\n| `bloxdTextureIdSlabRedSandstoneBrickSide`      | `slab_red_sandstone_brick_side.png`           | Red Sandstone Bricks Slab |\n| `bloxdTextureIdSlabRedSandstoneSide`           | `slab_red_sandstone_side.png`                 | Red Sandstone Slab |\n| `bloxdTextureIdSlabSandstoneBrickSide`         | `slab_sandstone_brick_side.png`               | Sandstone Bricks Slab |\n| `bloxdTextureIdSlabSandstoneNormalSide`        | `slab_sandstone_normal_side.png`              | Sandstone Slab |\n| `bloxdTextureIdSlabSmoothStoneSide`            | `slab_smooth_stone_side.png`                  | Smooth Stone Slab |\n| `bloxdTextureIdSlabSpectralSide`               | `slab_spectral_side.png`                      | Spectral Slab |\n| `bloxdTextureIdSlabStoneAndesiteSide`          | `slab_stone_andesite_side.png`                | Andesite Slab |\n| `bloxdTextureIdSlabStoneAndesiteSmoothSide`    | `slab_stone_andesite_smooth_side.png`         | Smooth Andesite Slab |\n| `bloxdTextureIdSlabStoneDioriteSide`           | `slab_stone_diorite_side.png`                 | Diorite Slab |\n| `bloxdTextureIdSlabStoneDioriteSmoothSide`     | `slab_stone_diorite_smooth_side.png`          | Smooth Diorite Slab |\n| `bloxdTextureIdSlabStoneGraniteSide`           | `slab_stone_granite_side.png`                 | Granite Slab |\n| `bloxdTextureIdSlabStoneGraniteSmoothSide`     | `slab_stone_granite_smooth_side.png`          | Smooth Granite Slab |\n| `bloxdTextureIdSlabStoneSide`                  | `slab_stone_side.png`                         | Stone Slab |\n| `bloxdTextureIdSlabStonebrickCarvedSide`       | `slab_stonebrick_carved_side.png`             | Engraved Stone Slab |\n| `bloxdTextureIdSlabStonebrickMossySide`        | `slab_stonebrick_mossy_side.png`              | Mossy Stone Bricks Slab |\n| `bloxdTextureIdSlabStonebrickSide`             | `slab_stonebrick_side.png`                    | Stone Bricks Slab |\n| `bloxdTextureIdSmelterBack`                    | `smelter_back.png`                            | Smelter |\n| `bloxdTextureIdSmelterFront`                   | `smelter_front.png`                           | Smelter |\n| `bloxdTextureIdSmelterSide`                    | `smelter_side.png`                            | Smelter |\n| `bloxdTextureIdSmelterSideRunning`             | `smelter_side_running0.png` (0-3)             | Smelter |\n| `bloxdTextureIdSmelterTop`                     | `smelter_top.png`                             | Smelter |\n| `bloxdTextureIdSmoke`                          | `smoke0.png` (0-3)                            | Smoke Block |\n| `bloxdTextureIdSmoothStone`                    | `smooth_stone.png`                            | Smooth Double Stone Slab, Smooth Stone, Smooth Stone Slab, Smooth Stone Stairs |\n| `bloxdTextureIdSnow`                           | `snow.png`                                    | Snow |\n| `bloxdTextureIdSnowyMessyStone`                | `snowy_messy_stone.png`                       | Snowy Messy Stone, Snowy Stone Slab |\n| `bloxdTextureIdSnowyMessyStoneSide`            | `snowy_messy_stone_side.png`                  | Snowy Stone Slab |\n| `bloxdTextureIdSolarPanelBottom`               | `solar_panel_bottom.png`                      | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelSide`                 | `solar_panel_side.png`                        | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelTop`                  | `solar_panel_top.png`                         | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSortingGateSlabSide`            | `sorting_gate_slab_side.png`                  | Sorting Gate |\n| `bloxdTextureIdSortingGateTop`                 | `sorting_gate_top.png`                        | Sorting Gate |\n| `bloxdTextureIdSortingGateTopRight`            | `sorting_gate_top_right.png`                  | Sorting Gate |\n| `bloxdTextureIdSplitterSlabSide`               | `splitter_slab_side.png`                      | Splitter |\n| `bloxdTextureIdSplitterTop`                    | `splitter_top.png`                            | Splitter |\n| `bloxdTextureIdSplitterTopFrontRight`          | `splitter_top_front_right.png`                | Splitter |\n| `bloxdTextureIdSplitterTopLeftFront`           | `splitter_top_left_front.png`                 | Splitter |\n| `bloxdTextureIdSponge`                         | `sponge.png`                                  | Sponge |\n| `bloxdTextureIdStarframe`                      | `starframe.png`                               | Starframe, _Starframe Spire |\n| `bloxdTextureIdStone`                          | `stone.png`                                   | Sky Spring, Stone, Stone Slab, Stone Stairs |\n| `bloxdTextureIdStoneAndesite`                  | `stone_andesite.png`                          | Andesite, Andesite Slab, Andesite Stairs |\n| `bloxdTextureIdStoneAndesiteSmooth`            | `stone_andesite_smooth.png`                   | Smooth Andesite, Smooth Andesite Slab, Smooth Andesite Stairs |\n| `bloxdTextureIdStoneDeposit`                   | `stone_deposit.png`                           | Stone Deposit |\n| `bloxdTextureIdStoneDiorite`                   | `stone_diorite.png`                           | Diorite, Diorite Slab, Diorite Stairs |\n| `bloxdTextureIdStoneDioriteSmooth`             | `stone_diorite_smooth.png`                    | Smooth Diorite, Smooth Diorite Slab, Smooth Diorite Stairs |\n| `bloxdTextureIdStoneGeneratorSide`             | `stone_generator_side.png`                    | Stone Generator |\n| `bloxdTextureIdStoneGeneratorTop`              | `stone_generator_top.png`                     | Stone Generator |\n| `bloxdTextureIdStoneGranite`                   | `stone_granite.png`                           | Granite, Granite Slab, Granite Stairs |\n| `bloxdTextureIdStoneGraniteSmooth`             | `stone_granite_smooth.png`                    | Smooth Granite, Smooth Granite Slab, Smooth Granite Stairs |\n| `bloxdTextureIdStonebrick`                     | `stonebrick.png`                              | Stone Bricks, Stone Bricks Slab, Stone Bricks Stairs |\n| `bloxdTextureIdStonebrickCarved`               | `stonebrick_carved.png`                       | Engraved Stone, Engraved Stone Slab, Engraved Stone Stairs |\n| `bloxdTextureIdStonebrickCracked`              | `stonebrick_cracked.png`                      | Cracked Stone Bricks |\n| `bloxdTextureIdStonebrickMossy`                | `stonebrick_mossy.png`                        | Mossy Stone Bricks, Mossy Stone Bricks Slab, Mossy Stone Bricks Stairs |\n| `bloxdTextureIdStorageSiloSide`                | `storage_silo_side.png`                       | Storage Silo |\n| `bloxdTextureIdStorageSiloTop`                 | `storage_silo_top.png`                        | Storage Silo |\n| `bloxdTextureIdStrippedAspenLog`               | `stripped_aspen_log.png`                      | Barkless Aspen Log |\n| `bloxdTextureIdStrippedCedarLog`               | `stripped_cedar_log.png`                      | Barkless Cedar Log |\n| `bloxdTextureIdStrippedCherryLog`              | `stripped_cherry_log.png`                     | Barkless Cherry Log |\n| `bloxdTextureIdStrippedJungleLog`              | `stripped_jungle_log.png`                     | Barkless Jungle Log |\n| `bloxdTextureIdStrippedMangoLog`               | `stripped_mango_log.png`                      | Barkless Mango Log |\n| `bloxdTextureIdStrippedMapleLog`               | `stripped_maple_log.png`                      | Barkless Maple Log |\n| `bloxdTextureIdStrippedPalmLog`                | `stripped_palm_log.png`                       | Barkless Palm Log |\n| `bloxdTextureIdStrippedPearLog`                | `stripped_pear_log.png`                       | Barkless Pear Log |\n| `bloxdTextureIdStrippedPineLog`                | `stripped_pine_log.png`                       | Barkless Pine Log |\n| `bloxdTextureIdStrippedPlumLog`                | `stripped_plum_log.png`                       | Barkless Plum Log |\n| `bloxdTextureIdStrippedSpectralLog`            | `stripped_spectral_log.png`                   | Barkless Spectral Log |\n| `bloxdTextureIdSuperCompressedMessyStone`      | `super_compressed_messy_stone.png`            | Super Compressed Messy Stone |\n| `bloxdTextureIdSuperRocketBlock`               | `super_rocket_block.png`                      | Super Rocket |\n| `bloxdTextureIdSynthesizerBack`                | `synthesizer_back.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerBackRunning`         | `synthesizer_back_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerBottom`              | `synthesizer_bottom.png`                      | Synthesizer |\n| `bloxdTextureIdSynthesizerSide`                | `synthesizer_side.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlip`            | `synthesizer_side_flip.png`                   | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlipRunning`     | `synthesizer_side_flip_running0.png` (0-3)    | Synthesizer |\n| `bloxdTextureIdSynthesizerSideRunning`         | `synthesizer_side_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerTop`                 | `synthesizer_top.png`                         | Synthesizer |\n| `bloxdTextureIdToolBenchSide`                  | `tool_bench_side.png`                         | Tool Bench |\n| `bloxdTextureIdToolBenchTop`                   | `tool_bench_top.png`                          | Tool Bench |\n| `bloxdTextureIdToolsLuckyBlock`                | `tools_lucky_block.png`                       | Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockRare`            | `tools_lucky_block_rare.png`                  | Rare Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockSuper`           | `tools_lucky_block_super.png`                 | Super Tools Lucky Block |\n| `bloxdTextureIdToxicWaste`                     | `toxic_waste0.png` (0-7)                      | Toxic Waste |\n| `bloxdTextureIdToxicWasteBarrelBottom`         | `toxic_waste_barrel_bottom.png`               | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelSide`           | `toxic_waste_barrel_side.png`                 | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelTop`            | `toxic_waste_barrel_top0.png` (0-3)           | Toxic Waste Barrel |\n| `bloxdTextureIdToxinBallBlock`                 | `toxin_ball_block.png`                        | Toxin Ball Block |\n| `bloxdTextureIdTradingTerminalFront`           | `trading_terminal_front0.png` (0-7)           | Trading Terminal |\n| `bloxdTextureIdTradingTerminalSide`            | `trading_terminal_side.png`                   | Trading Terminal |\n| `bloxdTextureIdTradingTerminalTop`             | `trading_terminal_top.png`                    | Trading Terminal |\n| `bloxdTextureIdTreeCutterBack`                 | `tree_cutter_back.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterBackRunning`          | `tree_cutter_back_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterFront`                | `tree_cutter_front.png`                       | Tree Cutter |\n| `bloxdTextureIdTreeCutterSide`                 | `tree_cutter_side.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterSideRunning`          | `tree_cutter_side_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterTop`                  | `tree_cutter_top.png`                         | Tree Cutter |\n| `bloxdTextureIdUltraCompressedMessyStone`      | `ultra_compressed_messy_stone.png`            | Ultra Compressed Messy Stone |\n| `bloxdTextureIdUnloaded`                       | `unloaded.png`                                | Unloaded |\n| `bloxdTextureIdUraniumBlock`                   | `uranium_block.png`                           | Uranium Block |\n| `bloxdTextureIdUraniumDeposit`                 | `uranium_deposit.png`                         | Uranium Deposit |\n| `bloxdTextureIdUraniumGlass`                   | `uranium_glass.png`                           | Uranium Glass |\n| `bloxdTextureIdUraniumOre`                     | `uranium_ore.png`                             | Uranium Ore |\n| `bloxdTextureIdVoltEngineSide`                 | `volt_engine_side.png`                        | Volt Engine |\n| `bloxdTextureIdVoltEngineSideRunning`          | `volt_engine_side_running0.png` (0-3)         | Volt Engine |\n| `bloxdTextureIdVoltEngineTop`                  | `volt_engine_top.png`                         | Volt Engine |\n| `bloxdTextureIdVoltiteBlock`                   | `voltite_block.png`                           | Voltite Block |\n| `bloxdTextureIdVoltiteDeposit`                 | `voltite_deposit.png`                         | Voltite Deposit |\n| `bloxdTextureIdVoltiteOre`                     | `voltite_ore.png`                             | Voltite Ore |\n| `bloxdTextureIdWaterPort`                      | `water_port.png`                              | Reactor Port |\n| `bloxdTextureIdWatermelonSide`                 | `watermelon_side.png`                         | Watermelon |\n| `bloxdTextureIdWatermelonTop`                  | `watermelon_top.png`                          | Watermelon |\n| `bloxdTextureIdWeaponLuckyBlock`               | `weapon_lucky_block.png`                      | Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockRare`           | `weapon_lucky_block_rare.png`                 | Rare Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockSuper`          | `weapon_lucky_block_super.png`                | Super Weapon Lucky Block |\n| `bloxdTextureIdWhiteConcrete`                  | `white_concrete.png`                          | Dash Lane Line 12, Dash Lane Line 14, Dash Lane Line 16, Dash Lane Line 18, Dash Lane Line 20, Dash Lane Line 22, Dash Lane Line 24, Dash Lane Line 26, Dash Lane Line 28, Dash Lane Line 30, Dash Lane Line 32, Dash Lane Line 34, Dash Lane Line 36, Dash Lane Line 38, Dash Lane Line 40, Dash Lane Line 42, Dash Lane Line 44, White Concrete, White Concrete Slab, White Concrete Stairs |\n| `bloxdTextureIdWhiteGenSpawnCoal`              | `white_gen_spawn_coal.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnIron`              | `white_gen_spawn_iron.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnTop`               | `white_gen_spawn_top.png`                     | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGlazedTerracotta`          | `white_glazed_terracotta.png`                 | White Ceramic |\n| `bloxdTextureIdWhitePlanks`                    | `white_planks.png`                            | White Planks |\n| `bloxdTextureIdWhitePortal`                    | `white_portal0.png` (0-3)                     | White Portal |\n| `bloxdTextureIdWhiteSpawnBlockSide`            | `white_spawn_block_side.png`                  | Spawn Block (White) |\n| `bloxdTextureIdWhiteSpawnBlockTop`             | `white_spawn_block_top.png`                   | Spawn Block (White) |\n| `bloxdTextureIdWireMillBack`                   | `wire_mill_back.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillFront`                  | `wire_mill_front.png`                         | Wire Mill |\n| `bloxdTextureIdWireMillSide`                   | `wire_mill_side.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillSideRunning`            | `wire_mill_side_running0.png` (0-3)           | Wire Mill |\n| `bloxdTextureIdWireMillTop`                    | `wire_mill_top.png`                           | Wire Mill |\n| `bloxdTextureIdWirelessTerminalBottom`         | `wireless_terminal_bottom.png`                | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalFront`          | `wireless_terminal_front.png`                 | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalTop`            | `wireless_terminal_top.png`                   | Wireless Terminal |\n| `bloxdTextureIdWoolColoredBlack`               | `wool_colored_black.png`                      | Black Wool |\n| `bloxdTextureIdWoolColoredBlue`                | `wool_colored_blue.png`                       | Blue Wool |\n| `bloxdTextureIdWoolColoredBrown`               | `wool_colored_brown.png`                      | Brown Wool |\n| `bloxdTextureIdWoolColoredCyan`                | `wool_colored_cyan.png`                       | Cyan Wool |\n| `bloxdTextureIdWoolColoredGray`                | `wool_colored_gray.png`                       | Gray Wool |\n| `bloxdTextureIdWoolColoredGreen`               | `wool_colored_green.png`                      | Green Wool |\n| `bloxdTextureIdWoolColoredLightBlue`           | `wool_colored_light_blue.png`                 | Light Blue Wool |\n| `bloxdTextureIdWoolColoredLightGrey`           | `wool_colored_light_grey.png`                 | Light Gray Wool |\n| `bloxdTextureIdWoolColoredLime`                | `wool_colored_lime.png`                       | Lime Wool |\n| `bloxdTextureIdWoolColoredMagenta`             | `wool_colored_magenta.png`                    | Magenta Wool |\n| `bloxdTextureIdWoolColoredOrange`              | `wool_colored_orange.png`                     | Orange Wool |\n| `bloxdTextureIdWoolColoredPink`                | `wool_colored_pink.png`                       | Pink Wool |\n| `bloxdTextureIdWoolColoredPurple`              | `wool_colored_purple.png`                     | Purple Wool |\n| `bloxdTextureIdWoolColoredRed`                 | `wool_colored_red.png`                        | Red Wool |\n| `bloxdTextureIdWoolColoredWhite`               | `wool_colored_white.png`                      | White Wool |\n| `bloxdTextureIdWoolColoredYellow`              | `wool_colored_yellow.png`                     | Yellow Wool |\n| `bloxdTextureIdYellowConcrete`                 | `yellow_concrete.png`                         | Dash Centre Line 12, Dash Centre Line 14, Dash Centre Line 16, Dash Centre Line 18, Dash Centre Line 20, Dash Centre Line 22, Dash Centre Line 24, Dash Centre Line 26, Dash Centre Line 28, Dash Centre Line 30, Dash Centre Line 32, Dash Centre Line 34, Dash Centre Line 36, Dash Centre Line 38, Dash Centre Line 40, Dash Centre Line 42, Dash Centre Line 44, Yellow Concrete, Yellow Concrete Slab, Yellow Concrete Stairs |\n| `bloxdTextureIdYellowGenSpawnCoal`             | `yellow_gen_spawn_coal.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnIron`             | `yellow_gen_spawn_iron.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnTop`              | `yellow_gen_spawn_top.png`                    | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGlazedTerracotta`         | `yellow_glazed_terracotta.png`                | Yellow Ceramic |\n| `bloxdTextureIdYellowLuckyBlock`               | `yellow_lucky_block.png`                      | Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockRare`           | `yellow_lucky_block_rare.png`                 | Rare Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockSuper`          | `yellow_lucky_block_super.png`                | Super Lucky Block |\n| `bloxdTextureIdYellowPlanks`                   | `yellow_planks.png`                           | Yellow Planks |\n| `bloxdTextureIdYellowPortal`                   | `yellow_portal0.png` (0-3)                    | Yellow Portal |\n| `bloxdTextureIdYellowSpawnBlockSide`           | `yellow_spawn_block_side.png`                 | Spawn Block (Yellow) |\n| `bloxdTextureIdYellowSpawnBlockTop`            | `yellow_spawn_block_top.png`                  | Spawn Block (Yellow) |\n",
          kw = "bloxdTextureId",
          Qw = /^\|\s*`(bloxdTextureId\w+)`\s*\|\s*`([^`]+)`(?:\s*\(([^)]+)\)|\s+to\s+`([^`]+)`)?\s*\|\s*(.*?)\s*\|$/;
        let Rw = null;

        function zw() {
          return Rw ??= function(ww) {
            var dw, xw;
            const sw = ww.replace(/\r\n/g, "\n").split("\n"),
              Kw = sw.findIndex((ww => ww.startsWith("|")));
            if (-1 === Kw) throw new Error("BLOCK_TEXTURES.md has no table");
            const ow = sw.slice(0, Kw),
              vw = null === (dw = /^# (.+)$/.exec(null !== (xw = ow[0]) && void 0 !== xw ? xw : "")) || void 0 === dw ? void 0 : dw[1];
            if (!vw) throw new Error("BLOCK_TEXTURES.md has no title");
            const Ow = sw.slice(Kw + 2).filter((ww => ww.startsWith("|"))).map((ww => {
              var dw;
              const xw = Qw.exec(ww);
              if (!xw) throw new Error(`Unexpected BLOCK_TEXTURES.md row: ${ww}`);
              return {
                name: xw[1],
                file: xw[2],
                frames: null !== (dw = xw[3]) && void 0 !== dw ? dw : xw[4] ? `to ${xw[4]}` : null,
                blocks: xw[5]
              }
            }));
            return {
              title: vw,
              intro: ow.slice(1).join("\n").trim(),
              textures: Ow
            }
          }(lw), Rw
        }

        function ew() {
          return zw().textures
        }

        function Gw(ww) {
          return `texture-${ww.slice(kw.length)}`
        }
        const Fw = /^(?:fn|struct|const)\s+([A-Za-z_]\w*)/;

        function Zw(ww) {
          return /^fn\b/.test(ww) ? "fn" : /^struct\b/.test(ww) ? "struct" : "const"
        }
        const Xw = /^fn (bloxd\w+)\(/;

        function Bw(ww) {
          return ww.replace(/^\/\/ ?/, "")
        }

        function Lw(ww) {
          const dw = ww.replace(/\r\n/g, "\n").split("\n"),
            xw = {
              intro: [],
              declarations: [],
              endNotes: []
            };
          let sw = [],
            Kw = null,
            ow = null,
            vw = -2,
            Ow = 0;
          const Ww = (ww, dw, Ow, Ww, Sw) => {
            const Cw = xw.declarations.at(-1);
            var Hw;
            "fn" !== ww || null !== Kw || 0 !== sw.length || "fn" !== (null === Cw || void 0 === Cw ? void 0 : Cw.kind) || !Cw.names.includes(dw) && vw !== Ww - 1 || Cw.condition !== ow ? (xw.declarations.push({
              kind: ww,
              names: [dw],
              doc: null !== (Hw = Kw) && void 0 !== Hw ? Hw : [],
              notes: sw,
              code: Ow,
              condition: ow
            }), sw = []) : (Cw.code.push(...vw === Ww - 1 ? [] : [""], ...Ow), Cw.names.includes(dw) || Cw.names.push(dw));
            Kw = null, vw = Sw
          };
          for (; Ow < dw.length;) {
            const ww = dw[Ow];
            if (ww.startsWith("//")) {
              var Sw;
              const ww = Ow,
                ow = [];
              for (; Ow < dw.length && dw[Ow].startsWith("//");) ow.push(Bw(dw[Ow])), Ow++;
              if (ow.every((ww => Xw.test(ww)))) {
                ow.forEach(((dw, xw) => {
                  Ww("hook", Xw.exec(dw)[1], [dw], ww + xw, ww + xw)
                }));
                continue
              }
              const vw = null !== (Sw = dw[Ow]) && void 0 !== Sw ? Sw : "";
              "" === vw.trim() || vw.startsWith("#") ? 0 === xw.declarations.length && 0 === sw.length && "" === vw.trim() ? xw.intro.push(ow) : sw.push(ow) : Kw = ow;
              continue
            }
            if ("" === ww.trim()) {
              Ow++;
              continue
            }
            if (/^#(ifdef|ifndef)\b/.test(ww)) {
              ow = ww.trim(), Ow++;
              continue
            }
            if ("#endif" === ww.trim()) {
              ow = null, Ow++;
              continue
            }
            const vw = /^#define\s+(\w+)\s*(?:\/\/\s*(.*))?$/.exec(ww);
            if (vw) {
              var Cw;
              Kw = vw[2] ? [vw[2]] : null !== (Cw = Kw) && void 0 !== Cw ? Cw : [], Ww("define", vw[1], [`#define ${vw[1]}`], Ow, Ow), Ow++;
              continue
            }
            const Hw = Fw.exec(ww);
            if (!Hw) throw new Error(`Unexpected line ${Ow+1} of a kit .wgsl file: ${ww}`);
            const bw = Ow,
              mw = [ww],
              Dw = !ww.endsWith("{");
            if (!Dw)
              do {
                if (Ow++, Ow >= dw.length) throw new Error(`${Hw[1]}, from line ${bw+1}, never closes`);
                mw.push(dw[Ow])
              } while ("}" !== dw[Ow]);
            const Yw = Dw ? [ww.replace(/\s*\{ \.\.\. \}$/, "")] : mw;
            Ww(Zw(ww), Hw[1], Yw, bw, Ow), Ow++
          }
          return xw.endNotes = sw, xw
        }

        function gw(ww) {
          const dw = [...arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? ww.doc.map((ww => `// ${ww}`)) : [], ...ww.code];
          return (ww.condition ? [ww.condition, ...dw, "#endif"] : dw).join("\n")
        }

        function wd(ww) {
          var dw, xw, sw;
          const [Kw, ...ow] = ww.split(/^(?=## )/m);
          return {
            title: null !== (dw = null === (xw = /^# (.+)$/m.exec(Kw)) || void 0 === xw || null === (sw = xw[1]) || void 0 === sw ? void 0 : sw.trim()) && void 0 !== dw ? dw : "",
            intro: Kw.replace(/^# .+\n/m, "").trim(),
            groups: ow.map((ww => {
              var dw;
              const xw = ww.indexOf("\n"),
                sw = ww.slice(3, -1 === xw ? void 0 : xw).trim();
              let Kw = -1 === xw ? "" : ww.slice(xw + 1);
              const ow = /^\s*<!-- (?:from (\S+)|(end)) -->\n?/.exec(Kw);
              return ow && (Kw = Kw.slice(ow[0].length)), {
                heading: sw,
                from: ow ? null !== (dw = ow[1]) && void 0 !== dw ? dw : "end" : null,
                prose: Kw.trim()
              }
            }))
          }
        }

        function dd(ww) {
          var dw;
          const {
            guide: xw,
            declarations: sw,
            functionNames: Kw
          } = ww, ow = ww => ww.map((ww => Jw(ww, Kw))), vw = new Map;
          let Ow = -1;
          for (const bw of xw.groups) {
            if (null === bw.from || "end" === bw.from) continue;
            const ww = sw.findIndex((ww => ww.names.includes(bw.from)));
            if (-1 === ww) throw new Error(`"${xw.title}" starts its group "${bw.heading}" at ${bw.from}, which it doesn't show`);
            if (ww <= Ow) throw new Error(`"${xw.title}"'s group "${bw.heading}" starts before the group above it`);
            vw.set(bw.heading, ww), Ow = ww
          }
          if (sw.length > 0 && (0 === vw.size || 0 !== Math.min(...vw.values()))) throw new Error(`"${xw.title}" has no group for ${sw[0].names[0]}`);
          const Ww = [...vw.values()].sort(((ww, dw) => ww - dw)),
            Sw = [];
          for (const bw of xw.groups) {
            const dw = [`## ${bw.heading}`];
            var Cw;
            if ("end" === bw.from) dw.push(...ow(null !== (Cw = ww.endNotes) && void 0 !== Cw ? Cw : []));
            const xw = vw.get(bw.heading),
              Kw = [];
            if (void 0 !== xw) {
              const vw = Ww.find((ww => ww > xw));
              sw.slice(xw, vw).forEach(((xw, sw) => {
                var vw, Ow;
                0 === sw && dw.push(...ow(xw.notes), ...ow(null !== (vw = null === (Ow = ww.groupNotes) || void 0 === Ow ? void 0 : Ow.call(ww, xw)) && void 0 !== vw ? vw : []));
                Kw.push(xd(xw, 0 === sw ? [] : xw.notes, ww))
              }))
            }
            dw.push(bw.prose, ...Kw), Sw.push(dw.filter(Boolean).join("\n\n"))
          }
          const Hw = [xw.intro, ...ow(null !== (dw = ww.intro) && void 0 !== dw ? dw : [])];
          return [`# ${xw.title}`, Hw.filter(Boolean).join("\n\n"), ...Sw].join("\n\n") + "\n"
        }

        function xd(ww, dw, xw) {
          var sw, Kw;
          const ow = null !== (sw = null === (Kw = xw.source) || void 0 === Kw ? void 0 : Kw.call(xw, ww)) && void 0 !== sw ? sw : gw(ww),
            vw = [ww.doc, ...dw].filter((ww => ww.length > 0)).map((ww => Jw(ww, xw.functionNames)));
          return [`### ${ww.names.join(", ")}`, `\`\`\`wgsl\n${ow}\n\`\`\``, ...vw].join("\n\n")
        }
        const sd = new WeakMap;

        function Kd(ww) {
          let dw = sd.get(ww);
          if (!dw) {
            dw = {
              intro: [],
              cards: []
            };
            for (const xw of ww.blocks) "heading" === xw.kind && 3 === xw.level ? dw.cards.push({
              heading: xw,
              blocks: []
            }) : dw.cards.length > 0 ? dw.cards[dw.cards.length - 1].blocks.push(xw) : dw.intro.push(xw);
            sd.set(ww, dw)
          }
          return dw
        }

        function od(ww, dw, xw) {
          return ww.toLowerCase().includes(xw) || dw.some((ww => (0, aw.j)(ww).toLowerCase().includes(xw)))
        }

        function vd(ww, dw) {
          const {
            cards: xw
          } = Kd(ww);
          return !dw || ww.heading.text.toLowerCase().includes(dw) ? xw : xw.filter((ww => od(ww.heading.text, ww.blocks, dw)))
        }
        const Od = "shaders",
          Wd = "shaders";
        let Sd = null;

        function Cd() {
          return Sd ??= {
            api: Lw(qw),
            wgsl: Lw(uw),
            defaultPack: Lw(rw)
          }, Sd
        }

        function Hd() {
          const {
            api: ww,
            wgsl: dw
          } = Cd();
          return new Set([...ww.declarations, ...dw.declarations].filter((ww => "fn" === ww.kind || "hook" === ww.kind)).flatMap((ww => ww.names)))
        }
        const bd = {
            define: 0,
            const: 1,
            struct: 2
          },
          md = [{
            id: Od,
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
            build: ww => {
              const {
                api: dw,
                defaultPack: xw
              } = Cd(), [sw, ...Kw] = dw.declarations.filter((ww => "hook" === ww.kind)), ow = new Map(xw.declarations.map((ww => [ww.names[0], ww])));
              return dd({
                guide: wd(ww),
                intro: sw.notes,
                declarations: [{
                  ...sw,
                  notes: []
                }, ...Kw],
                functionNames: Hd(),
                source: ww => {
                  const dw = ow.get(ww.names[0]);
                  return dw ? gw(dw, !0) : gw(ww)
                },
                groupNotes: ww => {
                  const dw = ow.get(ww.names[0]);
                  return dw && dw.notes.length > 0 ? [dw.notes[dw.notes.length - 1]] : []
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
            build: ww => {
              const {
                api: dw
              } = Cd();
              return dd({
                guide: wd(ww),
                declarations: dw.declarations.filter((ww => "fn" === ww.kind)),
                intro: dw.intro,
                functionNames: Hd()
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
            build: ww => {
              const {
                api: dw
              } = Cd(), xw = dw.declarations.filter((ww => void 0 !== bd[ww.kind])).sort(((ww, dw) => bd[ww.kind] - bd[dw.kind]));
              return dd({
                guide: wd(ww),
                declarations: xw,
                functionNames: Hd()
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
            build: ww => {
              const {
                wgsl: dw
              } = Cd();
              return dd({
                guide: wd(ww),
                declarations: dw.declarations,
                intro: dw.intro,
                endNotes: dw.endNotes,
                functionNames: Hd()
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
                title: ww,
                intro: dw,
                textures: xw
              } = zw(), sw = new Map;
              for (const ow of xw) {
                var Kw;
                const ww = ow.name.charAt(kw.length).toUpperCase();
                sw.set(ww, [...null !== (Kw = sw.get(ww)) && void 0 !== Kw ? Kw : [], ow])
              }
              return [`# ${ww}`, dw, ...[...sw].map((ww => {
                let [dw, xw] = ww;
                return [`## ${dw}`, "| Name | File | Blocks |\n|---|---|---|\n" + xw.map((ww => {
                  const dw = ww.frames ? ` (${ww.frames})` : "";
                  return `| \`${ww.name}\` | \`${ww.file}\`${dw} | ${ww.blocks} |`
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
          Dd = Object.fromEntries(md.flatMap((ww => ww.file ? [
            [ww.file, ww.id]
          ] : []))),
          Yd = {
            "bloxd-api.wgsl": "shaderApi",
            "wgsl-api.wgsl": "shaderWgsl"
          };

        function td(ww) {
          return "methods" === ww || "callbacks" === ww || "settings" === ww
        }
        const cd = {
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
              setterSnippet: (ww, dw) => `api.setClientOption(playerId, "${ww}", ${dw})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (ww, dw) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${ww}", ${dw})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (ww, dw) => `api.setMobSetting(mobId, "${ww}", ${dw})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (ww, dw) => `api.setVehicleSetting(vehicleId, "${ww}", ${dw})`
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
          Md = {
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

        function nd(ww) {
          return ww.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function Vd(ww) {
          let dw = !1;
          return ww.split("\n").map((ww => (ww.startsWith("```") && (dw = !dw), !dw && /^#{3,} /.test(ww) ? ww.slice(1) : ww))).join("\n")
        }

        function Id(ww, dw, xw) {
          const sw = xw.trimStart(),
            Kw = sw.search(/\n\s*\n/);
          if (-1 === Kw) throw new Error(`The "${ww}" How-To has a ${dw} badge, so it opens with a paragraph saying what that means`);
          return [{
            label: dw,
            note: sw.slice(0, Kw).replace(/\s*\n\s*/g, " ")
          }, sw.slice(Kw).trimStart()]
        }

        function Nd(ww) {
          return "readme" === ww ? "getting-started" : nd(ww)
        }
        const Pd = "## Glossary of Referenced Types";
        const yd = [{
            id: "welcome",
            slug: "",
            section: "codeApi",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...Aw.c.flatMap((ww => {
            const dw = {
              id: ww.id,
              slug: Nd(ww.id),
              section: "codeApi",
              title: ww.title,
              markdown: ww.content,
              ...cd[ww.id]
            };
            if ("readme" === ww.id) return function(ww) {
              const dw = ww.markdown.indexOf(Pd),
                xw = ww.markdown.indexOf("\n```", dw),
                sw = ww.markdown.indexOf("\n```", xw + 1);
              if (-1 === dw || -1 === xw || -1 === sw) throw new Error(`Getting started has no "${Pd}" section with a code block`);
              const Kw = ww.markdown.slice(dw + 31, xw).trim(),
                ow = [...hw(ww.markdown.slice(ww.markdown.indexOf("\n", xw + 1) + 1, sw))].map((ww => {
                  let [dw, xw] = ww;
                  return `## ${dw}\n\n\`\`\`ts\n${xw}\n\`\`\`\n`
                })),
                vw = ww.markdown.slice(ww.markdown.indexOf("\n", sw + 1) + 1);
              return [{
                ...ww,
                markdown: `${ww.markdown.slice(0,dw)}${vw}`
              }, {
                id: "types",
                slug: "types",
                section: "codeApi",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${Kw}\n\n${ow.join("\n")}`
              }]
            }(dw);
            if ("howTo" === ww.id) {
              const {
                parent: ww,
                guides: xw
              } = function(ww) {
                const [dw, ...xw] = ww.markdown.split(/^(?=## )/m), sw = [dw], Kw = [];
                for (const vw of xw) {
                  var ow;
                  const dw = vw.indexOf("\n"),
                    xw = vw.slice(3, dw).trim(),
                    Ow = vw.slice(dw + 1);
                  if (!Ow.includes("```")) {
                    sw.push(vw);
                    continue
                  }
                  const {
                    badge: Ww,
                    ...Sw
                  } = null !== (ow = Md[xw]) && void 0 !== ow ? ow : {
                    icon: "lightbulb",
                    summary: `How to use ${xw.toLowerCase()} in World Code.`
                  }, [Cw, Hw] = Ww ? Id(xw, Ww, Ow) : [void 0, Ow];
                  Kw.push({
                    section: ww.section,
                    id: `${ww.id}${xw.split(/[^A-Za-z0-9]+/).map((ww=>ww.charAt(0).toUpperCase()+ww.slice(1))).join("")}`,
                    slug: `${ww.slug}-${nd(xw)}`,
                    title: xw,
                    layout: "article",
                    sourceAnchor: (0, aw.w)(xw),
                    markdown: `# ${xw}\n\n${Vd(Hw)}`,
                    badge: Cw,
                    ...Sw
                  })
                }
                return {
                  parent: {
                    ...ww,
                    markdown: sw.join(""),
                    childPageIds: Kw.map((ww => ww.id))
                  },
                  guides: Kw
                }
              }(dw);
              return [ww, ...xw]
            }
            return [dw]
          })), ... function() {
            const ww = md.map((ww => {
              var dw, xw;
              let {
                id: sw,
                file: Kw,
                path: ow,
                source: vw,
                build: Ow,
                ...Ww
              } = ww;
              const Sw = function(ww) {
                  return ww.replace(/\r\n/g, "\n").replace(/\]\(([A-Z_]+\.md|[\w/-]+\.wgsl)(?:#([^)]+))?\)/g, ((ww, dw, xw) => {
                    var sw;
                    const Kw = null !== (sw = Dd[dw]) && void 0 !== sw ? sw : Yd[dw];
                    if (!Kw) throw new Error(`A link to ${dw}, which isn't a docs page`);
                    return `](#${Kw}${xw?`-${xw}`:""})`
                  }))
                }(null !== vw && void 0 !== vw ? vw : ""),
                Cw = function(ww) {
                  return ww.replace(/`BLOCK_TEXTURES\.md`/g, `[BLOCK_TEXTURES.md](#${Dd["BLOCK_TEXTURES.md"]})`)
                }(Ow ? Ow(Sw) : Sw),
                Hw = null === (dw = /^# (.+)$/m.exec(Cw)) || void 0 === dw || null === (xw = dw[1]) || void 0 === xw ? void 0 : xw.trim();
              if (!Hw) throw new Error(`The shader docs page ${sw} has no # title`);
              return {
                id: sw,
                slug: ow ? `${Wd}/${ow}` : Wd,
                title: Hw,
                markdown: Cw,
                section: "shaders",
                ...Ww
              }
            }));
            return ww[0].cardPageIds = ww.slice(1).map((ww => ww.id)), ww
          }()],
          Ed = [{
            title: "Get started",
            section: "codeApi",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            section: "codeApi",
            pageIds: ["howTo", ...yd.filter((ww => void 0 !== ww.sourceAnchor)).map((ww => ww.id))]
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
            pageIds: yd.filter((ww => "shaders" === ww.section)).map((ww => ww.id))
          }];

        function fd(ww) {
          return yd.find((dw => dw.id === ww))
        }
        const Jd = new Map;

        function pd(ww) {
          let dw = Jd.get(ww.id);
          return dw || (dw = (0, aw.B)(ww.markdown, "changelog" === ww.layout ? 3 : 2), Jd.set(ww.id, dw)), dw
        }

        function Td(ww, dw) {
          return pd(ww).sections.some((ww => ww.heading.anchor === dw || ww.blocks.some((ww => "heading" === ww.kind && ww.anchor === dw))))
        }

        function Ud(ww) {
          const [dw, ...xw] = ww.replace(/^#/, "").split("-"), sw = yd.find((ww => ww.id === dw));
          if (!sw) return null;
          const Kw = xw.length > 0 ? (0, aw.w)(xw.join("-")) : "";
          for (const vw of null !== (ow = sw.childPageIds) && void 0 !== ow ? ow : []) {
            var ow;
            const ww = fd(vw);
            if (ww.sourceAnchor === Kw) return {
              page: ww,
              anchor: ""
            };
            if (Td(ww, Kw)) return {
              page: ww,
              anchor: Kw
            }
          }
          return {
            page: sw,
            anchor: Kw
          }
        }
        const Ad = {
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

        function jd(ww, dw) {
          let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const sw = dw.slug ? `${ww}/${dw.slug}` : ww;
          return xw ? `${sw}#${xw}` : sw
        }
        var hd = xw(8482);
        const qd = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          ud = new Set(["GameApi", "Console", "_TypeOf"]),
          rd = 4;

        function ld(ww) {
          let dw = ww.length;
          for (; dw > 0 && "" === ww[dw - 1].trim();) dw--;
          return ww.slice(0, dw)
        }

        function kd(ww) {
          var dw;
          const xw = ld(ww);
          if (null === (dw = xw.at(-1)) || void 0 === dw || !dw.trimEnd().endsWith("*/")) return {
            lines: xw,
            doc: ""
          };
          const sw = xw.findLastIndex((ww => ww.startsWith("/**")));
          return -1 === sw ? {
            lines: xw,
            doc: ""
          } : {
            lines: ld(xw.slice(0, sw)),
            doc: xw.slice(sw).join("\n")
          }
        }

        function Qd(ww) {
          var dw;
          const xw = ww.split("\n"),
            sw = xw.flatMap(((ww, dw) => qd.test(ww) ? [dw] : []));
          let Kw = kd(xw.slice(0, null !== (dw = sw[0]) && void 0 !== dw ? dw : xw.length)).doc;
          return sw.map(((ww, dw) => {
            var ow;
            const vw = kd(xw.slice(ww, null !== (ow = sw[dw + 1]) && void 0 !== ow ? ow : xw.length)),
              Ow = {
                name: xw[ww].match(qd)[1],
                doc: Kw,
                lines: vw.lines
              };
            return Kw = vw.doc, Ow
          }))
        }

        function Rd(ww) {
          var dw;
          const xw = ww.match(/^readonly \[([\s\S]*)\]$/);
          return xw ? null !== (dw = xw[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== dw ? dw : [] : null
        }

        function zd(ww) {
          if (!ww.startsWith("{") || !ww.endsWith("}")) return null;
          const dw = {
              keys: [],
              values: []
            },
            xw = ww => {
              const xw = ww.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              xw && (dw.keys.push(xw[1].startsWith('"') ? xw[1] : `"${xw[1]}"`), dw.values.push(xw[2].trim()))
            };
          let sw = 0,
            Kw = "";
          for (const ow of ww.slice(1, -1)) "{[(".includes(ow) ? sw++ : "}])".includes(ow) && sw--, ";" === ow && 0 === sw ? (xw(Kw), Kw = "") : Kw += ow;
          return xw(Kw), dw
        }

        function ed(ww) {
          return ww.length > rd ? `\n\t| ${ww.join("\n\t| ")}` : ww.join(" | ")
        }

        function Gd(ww, dw) {
          const xw = function(ww, dw) {
            return ww.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((ww, xw) => {
              var sw;
              const Kw = null === (sw = dw.get(xw)) || void 0 === sw ? void 0 : sw.object;
              return Kw ? ed(Kw.values) : ww
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((ww, xw) => {
              var sw, Kw;
              const ow = null === (sw = dw.get(xw)) || void 0 === sw || null === (Kw = sw.object) || void 0 === Kw ? void 0 : Kw.values.map(Rd);
              return null !== ow && void 0 !== ow && ow.every((ww => null !== ww)) ? ed([...new Set(ow.flat())]) : ww
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((ww, xw) => {
              var sw;
              const Kw = null === (sw = dw.get(xw)) || void 0 === sw ? void 0 : sw.members;
              return Kw ? ed(Kw) : ww
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((ww, xw) => {
              var sw;
              const Kw = null === (sw = dw.get(xw)) || void 0 === sw ? void 0 : sw.object;
              return Kw ? ed(Kw.keys) : ww
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((ww, xw) => {
              var sw, Kw;
              return null !== (sw = null === (Kw = dw.get(xw)) || void 0 === Kw ? void 0 : Kw.text) && void 0 !== sw ? sw : ww
            }))
          }(ww.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), dw);
          return [ww.doc, xw].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function Fd(ww) {
          const dw = Qd(ww),
            xw = function(ww) {
              const dw = new Map,
                xw = ww.find((ww => "_TypeOf" === ww.name));
              let sw = null;
              const Kw = () => {
                if (sw) {
                  const ww = sw.lines.join("\n");
                  dw.set(sw.name, {
                    text: ww,
                    members: Rd(ww),
                    object: zd(ww)
                  })
                }
              };
              for (const ow of xw.lines.slice(1, -1)) {
                const ww = ow.match(/^\t([\w$]+): (.+)$/);
                ww ? (Kw(), sw = {
                  name: ww[1],
                  lines: [ww[2]]
                }) : sw && sw.lines.push(ow.replace(/^\t/, ""))
              }
              return Kw(), dw
            }(dw),
            sw = new Map;
          for (const Kw of dw) ud.has(Kw.name) || sw.has(Kw.name) || sw.set(Kw.name, Gd(Kw, xw));
          return sw
        }
        let Zd, Xd, Bd;

        function Ld() {
          return Xd ??= function(ww) {
            const dw = Qd(ww).find((ww => "GameApi" === ww.name)),
              xw = new Map,
              sw = dw.lines;
            for (let ow = 0; ow < sw.length; ow++) {
              var Kw;
              if (!sw[ow].trimStart().startsWith("/**")) continue;
              const ww = ow;
              for (; ow < sw.length && !sw[ow].includes("*/");) ow++;
              const dw = null === (Kw = sw[ow + 1]) || void 0 === Kw ? void 0 : Kw.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!dw) continue;
              let vw = null;
              const Ow = [];
              let Ww = "description",
                Sw = !1;
              for (const xw of sw.slice(ww, ow + 1).join("\n").split("\n").map((ww => ww.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const ww = xw.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                ww ? (vw = ww[1].trim(), Ww = "deprecation") : xw.startsWith("@") ? (Ww = "otherTag", Sw = !0) : "" === xw.trim() ? Sw || (Ww = "description", Ow.push(xw)) : "deprecation" !== Ww || /^[A-Z]/.test(xw.trim()) ? "otherTag" !== Ww && (Ww = "description", Ow.push(xw)) : vw = `${vw} ${xw.trim()}`.trim()
              }
              xw.set(dw[1], {
                deprecation: vw,
                description: Ow.join("\n").trim()
              })
            }
            return xw
          }(hd.default), Xd
        }

        function gd() {
          if (!Bd) {
            Bd = new Map;
            for (const ww of yd) {
              const dw = (0, aw.z)(pd(ww)).flatMap((ww => ww.blocks));
              for (const ww of (0, aw.n)(dw))
                if ("ts" === ww.lang || "typescript" === ww.lang)
                  for (const [dw, xw] of hw(ww.code)) Bd.set(dw, xw)
            }
            for (const [ww, dw] of(Zd ??= Fd(hd.default), Zd)) Bd.has(ww) || Bd.set(ww, dw)
          }
          return Bd
        }
        const wx = {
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
          dx = new Map;

        function xx() {
          let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "codeApi",
            dw = dx.get(ww);
          if (!dw) {
            dw = new Map;
            const xw = (ww, xw) => {
              dw.has(ww) || dw.set(ww, xw)
            };
            for (const dw of yd)
              if (dw.section === ww)
                for (const ww of pd(dw).sections)
                  if (td(dw.layout)) xw(ww.heading.text, {
                    pageId: dw.id,
                    anchor: ww.heading.anchor
                  });
                  else if ("wgsl" === dw.layout)
              for (const sw of Kd(ww).cards)
                for (const ww of sw.heading.text.split(", ")) xw(ww, {
                  pageId: dw.id,
                  anchor: sw.heading.anchor
                });
            dx.set(ww, dw)
          }
          return dw
        }

        function sx(ww) {
          let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "codeApi";
          const xw = "shaders" === dw ? /^!?([A-Za-z_]\w*)(?:<[^>]*>)?(?:\(.*\))?(?:\.\w+)*$/ : /^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/,
            sw = ww.trim().match(xw);
          return sw ? xx(dw).get(sw[1]) : void 0
        }
        var Kx = xw(1670),
          ox = xw(2044);
        const vx = (0, sw.createContext)("/docs"),
          Ox = (0, sw.createContext)("codeApi"),
          Wx = (0, sw.createContext)(null),
          Sx = (0, sw.createContext)(!1),
          Cx = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function Hx(ww) {
          const dw = ww.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return dw ? dw[1] : null
        }

        function bx(ww) {
          let {
            colour: dw
          } = ww;
          return (0, Dw.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: dw
            },
            "aria-hidden": "true"
          })
        }

        function mx(ww) {
          const dw = [];
          let xw = 0;
          for (const sw of ww.matchAll(Cx)) dw.push(ww.slice(xw, sw.index), (0, Dw.jsx)(bx, {
            colour: sw[0]
          }), sw[0]), xw = sw.index + sw[0].length;
          return dw.push(ww.slice(xw)), dw
        }

        function Dx(ww) {
          let {
            href: dw,
            children: xw
          } = ww;
          const Kw = (0, sw.useContext)(vx);
          if (dw.startsWith("#")) {
            const ww = Ud(dw);
            if (ww) return (0, Dw.jsx)(vw.c, {
              to: jd(Kw, ww.page, ww.anchor),
              children: (0, Dw.jsx)(Sx.Provider, {
                value: !0,
                children: xw
              })
            })
          }
          return (0, Dw.jsx)("a", {
            href: dw,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, Dw.jsx)(Sx.Provider, {
              value: !0,
              children: xw
            })
          })
        }

        function Yx(ww) {
          let {
            code: dw
          } = ww;
          const xw = (0, sw.useContext)(vx),
            Kw = (0, sw.useContext)(Ox);
          if ((0, sw.useContext)(Sx)) return (0, Dw.jsx)("code", {
            className: "DocsInlineCode",
            children: dw
          });
          if ("codeApi" === Kw && gd().has(dw)) return (0, Dw.jsx)(nx, {
            type: dw
          });
          const ow = sx(dw, Kw);
          if (ow) return (0, Dw.jsx)(vw.c, {
            className: "DocsInlineCode DocsSymbolLink",
            to: jd(xw, fd(ow.pageId), ow.anchor),
            children: dw
          });
          const Ow = Hx(dw);
          return (0, Dw.jsxs)("code", {
            className: "DocsInlineCode",
            children: [Ow && (0, Dw.jsx)(bx, {
              colour: Ow
            }), dw]
          })
        }

        function tx(ww) {
          let {
            text: dw
          } = ww;
          const xw = [];
          let Kw = 0;
          for (const sw of dw.matchAll(aw.i)) {
            sw.index > Kw && xw.push(...mx(dw.slice(Kw, sw.index)));
            const [, ww, ow, vw, Ow, Ww] = sw;
            ww ? xw.push((0, Dw.jsx)(Yx, {
              code: (0, aw.r)(ww, ow)
            })) : vw ? xw.push((0, Dw.jsx)("strong", {
              children: (0, Dw.jsx)(tx, {
                text: vw
              })
            })) : xw.push((0, Dw.jsx)(Dx, {
              href: Ww,
              children: (0, Dw.jsx)(tx, {
                text: Ow
              })
            })), Kw = sw.index + sw[0].length
          }
          return Kw < dw.length && xw.push(...mx(dw.slice(Kw))), (0, Dw.jsx)(Dw.Fragment, {
            children: xw.map(((ww, dw) => (0, Dw.jsx)(sw.Fragment, {
              children: ww
            }, dw)))
          })
        }
        const cx = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          Mx = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function nx(ww) {
          let {
            type: dw
          } = ww;
          const xw = gd(),
            Kw = [];
          for (const sw of dw.trim().matchAll(cx)) {
            const [ww, dw, ow, vw, Ow] = sw;
            dw ? Kw.push((0, Dw.jsx)("span", {
              className: "DocsTypeString",
              children: ww
            })) : ow && xw.has(ow) ? Kw.push((0, Dw.jsx)(Px, {
              name: ow,
              definition: xw.get(ow)
            })) : ow ? Kw.push((0, Dw.jsx)("span", {
              className: Mx.has(ow) ? "DocsTypeKeyword" : "DocsTypeName",
              children: ww
            })) : vw ? Kw.push((0, Dw.jsx)("span", {
              className: "DocsTypeNumber",
              children: ww
            })) : Ow ? Kw.push(" ") : Kw.push((0, Dw.jsx)("span", {
              className: "DocsTypePunctuation",
              children: ww
            }))
          }
          return (0, Dw.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: Kw.map(((ww, dw) => (0, Dw.jsx)(sw.Fragment, {
              children: ww
            }, dw)))
          })
        }
        const Vx = 480,
          Ix = 6;
        let Nx = 0;

        function Px(ww) {
          let {
            name: dw,
            definition: xw
          } = ww;
          const Kw = (0, sw.useContext)(vx),
            ow = wx[dw],
            Ow = (0, sw.useRef)(null),
            Ww = (0, sw.useRef)(null),
            Cw = (0, sw.useRef)(null),
            [Hw, bw] = (0, sw.useState)(!1),
            [mw, Yw] = (0, sw.useState)(null),
            Mw = (0, sw.useRef)(),
            nw = (0, sw.useContext)(Wx),
            [Vw] = (0, sw.useState)((() => "DocsTypePopover-" + Nx++)),
            Iw = () => {
              clearTimeout(Mw.current), bw(!0)
            },
            Nw = () => {
              clearTimeout(Mw.current), Mw.current = setTimeout((() => {
                bw(!1)
              }), 120)
            };
          return (0, sw.useEffect)((() => {
            if (!Hw) return;
            const ww = ww => {
              if ("Escape" === ww.key) {
                var dw, xw;
                if (null !== (dw = Ww.current) && void 0 !== dw && dw.contains(document.activeElement)) null === (xw = Ow.current) || void 0 === xw || xw.focus();
                bw(!1)
              }
            };
            return document.addEventListener("keydown", ww), () => {
              document.removeEventListener("keydown", ww)
            }
          }), [Hw]), (0, sw.useEffect)((() => () => {
            clearTimeout(Mw.current)
          }), []), (0, sw.useLayoutEffect)((() => {
            if (!Hw || !Ow.current || !Ww.current) return void Yw(null);
            const ww = Ow.current.getBoundingClientRect(),
              dw = Ww.current.offsetHeight,
              xw = Math.min(Vx, window.innerWidth - 32),
              sw = Math.min(Math.max(16, ww.left), window.innerWidth - xw - 16),
              Kw = ww.bottom + Ix + dw < window.innerHeight;
            Yw({
              left: sw,
              top: Kw ? ww.bottom + Ix : Math.max(16, ww.top - Ix - dw)
            })
          }), [Hw]), (0, Dw.jsxs)(Dw.Fragment, {
            children: [(0, Dw.jsx)("button", {
              type: "button",
              ref: Ow,
              className: "DocsTypeLink",
              "aria-expanded": Hw,
              "aria-describedby": Hw ? Vw : void 0,
              onMouseEnter: Iw,
              onMouseLeave: Nw,
              onFocus: Iw,
              onBlur: Nw,
              onKeyDown: ww => {
                "Tab" === ww.key && !ww.shiftKey && Cw.current && (ww.preventDefault(), Cw.current.focus())
              },
              onClick: Iw,
              children: dw
            }), Hw && (0, Sw.createPortal)((0, Dw.jsxs)("span", {
              ref: Ww,
              id: Vw,
              className: "DocsTypePopover",
              role: "tooltip",
              style: mw ? {
                left: mw.left,
                top: mw.top,
                maxWidth: Vx
              } : {
                visibility: "hidden"
              },
              onMouseEnter: Iw,
              onMouseLeave: Nw,
              onFocus: Iw,
              onBlur: Nw,
              children: [(0, Dw.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, Dw.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: dw
                }), ow && (0, Dw.jsxs)(vw.c, {
                  ref: Cw,
                  className: "DocsTypePopoverLink",
                  to: jd(Kw, fd(ow)),
                  onClick: () => {
                    bw(!1)
                  },
                  onKeyDown: ww => {
                    if ("Tab" === ww.key) {
                      var dw;
                      if (ww.preventDefault(), ww.shiftKey || !Ow.current || ! function(ww, dw) {
                          const xw = [...document.querySelectorAll(Kx.c)],
                            sw = xw.slice(xw.indexOf(ww) + 1).find((ww => ww.getClientRects().length > 0 && !(null !== dw && void 0 !== dw && dw.contains(ww))));
                          return null === sw || void 0 === sw || sw.focus(), void 0 !== sw
                        }(Ow.current, Ww.current)) null === (dw = Ow.current) || void 0 === dw || dw.focus();
                      ww.shiftKey || bw(!1)
                    }
                  },
                  children: [fd(ow).title, (0, Dw.jsx)(tw, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, Dw.jsx)(iw, {
                lang: "ts",
                code: xw,
                compact: !0
              })]
            }), null !== nw && void 0 !== nw ? nw : (0, ox.d)())]
          })
        }

        function yx(ww) {
          let {
            label: dw,
            isTitle: xw = !1
          } = ww;
          return (0, Dw.jsx)("span", {
            className: ow()("DocsBadge", {
              Title: xw
            }),
            children: dw
          })
        }
        var Ex = xw(952),
          fx = xw(8490),
          Jx = xw(8496),
          px = xw(8500);
        const Tx = {
          progressBar: {
            lK: 30,
            kK: .075,
            QK: 5,
            RK: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            zK: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            GK: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            FK: !0,
            scale: 3,
            rotation: 15,
            ZK: !1
          },
          gravityBar: {
            lK: 30,
            BK: .25,
            LK: 3,
            gK: .8,
            gravity: 1,
            wo: 1.5,
            xo: 8,
            Ko: 4,
            RK: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            vo: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            Wo: 5,
            Co: 1200,
            Ho: .15,
            bo: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var Ux = xw(486),
          ix = xw(2807);

        function ax(ww) {
          return ww.startsWith("fa-")
        }
        const Ax = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          jx = {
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

        function hx(ww) {
          return "string" === typeof ww ? "text" : "entityName" in ww || "translationKey" in ww ? "other" : (0, Ux.bc)(ww) ? "progressBar" : (0, Ux.ac)(ww) ? "keyBinding" : "icon" in ww ? "icon" : "str" in ww && "string" === typeof ww.str ? "text" : "other"
        }
        const qx = [{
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
          ux = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...qx],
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
                options: ix.n
              },
              isRequired: !0
            }, ...qx],
            other: []
          };

        function rx(ww) {
          return "string" === typeof ww ? {
            str: ww
          } : ww
        }

        function lx(ww, dw) {
          let xw = rx(ww);
          for (const sw of dw) xw = xw && "object" === typeof xw ? xw[sw] : void 0;
          return xw
        }

        function kx(ww, dw, xw) {
          const sw = (ww, Kw) => {
            var ow;
            const vw = dw[Kw],
              Ow = {
                ...ww
              };
            if (Kw === dw.length - 1) return void 0 === xw ? delete Ow[vw] : Ow[vw] = xw, Ow;
            const Ww = sw(null !== (ow = ww[vw]) && void 0 !== ow ? ow : {}, Kw + 1);
            return 0 === Object.keys(Ww).length ? delete Ow[vw] : Ow[vw] = Ww, Ow
          };
          return function(ww) {
            const dw = Object.keys(ww);
            return "string" === typeof ww.str && 1 === dw.length ? ww.str : ww
          }(sw(rx(ww), 0))
        }

        function Qx(ww, dw) {
          const xw = hx(ww),
            sw = ux[xw].find((ww => ww.path.join(".") === dw.join("."))),
            Kw = null !== sw && void 0 !== sw && sw.isRequired && "other" !== xw ? lx(jx[xw], dw) : void 0;
          return kx(ww, dw, Kw)
        }

        function Rx(ww) {
          switch (hx(ww)) {
            case "text":
              return String(lx(ww, ["str"]));
            case "icon":
              return String(lx(ww, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(lx(ww,["progress"])))}%`;
            case "keyBinding":
              return String(lx(ww, ["action"]));
            case "other":
              return JSON.stringify(ww)
          }
        }
        const zx = /^[A-Za-z_$][\w$]*$/;

        function ex(ww) {
          if (Array.isArray(ww)) return `[${ww.map(ex).join(", ")}]`;
          if (ww && "object" === typeof ww) {
            const dw = Object.entries(ww).map((ww => {
              let [dw, xw] = ww;
              return `${zx.test(dw)?dw:JSON.stringify(dw)}: ${ex(xw)}`
            }));
            return 0 === dw.length ? "{}" : `{ ${dw.join(", ")} }`
          }
          return JSON.stringify(ww)
        }

        function Gx(ww) {
          const dw = ww.map(ex),
            xw = `[${dw.join(", ")}]`;
          return xw.length <= 60 ? xw : `[\n${dw.map((ww=>`    ${ww},`)).join("\n")}\n]`
        }
        const Fx = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function Zx(ww) {
          let dw = "";
          for (let Kw = 0; Kw < ww.length; Kw++) {
            const ow = ww[Kw];
            if ("\\" === ow) {
              var xw;
              const sw = null !== (xw = ww[Kw + 1]) && void 0 !== xw ? xw : "";
              dw += "'" === sw ? "'" : ow + sw, Kw++
            } else if ('"' === ow) dw += '\\"';
            else {
              var sw;
              dw += null !== (sw = Fx[ow]) && void 0 !== sw ? sw : ow
            }
          }
          return `"${dw}"`
        }

        function Xx(ww) {
          if ("string" === typeof ww) return !0;
          if (!ww || "object" !== typeof ww || Array.isArray(ww)) return !1;
          const dw = ww;
          return "ProgressBar" === dw.type ? "number" === typeof dw.progress : "StyledKeyBinding" === dw.type ? ix.n.includes(dw.action) : "string" === typeof dw.icon || "string" === typeof dw.str || "string" === typeof dw.entityName || "string" === typeof dw.translationKey
        }

        function Bx(ww) {
          let dw;
          try {
            dw = function(ww) {
              let dw = "",
                xw = "",
                sw = 0;
              const Kw = () => {
                dw += xw.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), xw = ""
              };
              for (; sw < ww.length;) {
                const ow = ww.slice(sw).search(/["'`]|\/\//);
                if (-1 === ow) {
                  xw += ww.slice(sw);
                  break
                }
                xw += ww.slice(sw, sw + ow);
                const vw = sw + ow,
                  Ow = ww[vw];
                if ("/" === Ow) {
                  const dw = ww.indexOf("\n", vw);
                  sw = -1 === dw ? ww.length : dw;
                  continue
                }
                if (Kw(), "`" === Ow) throw new Error("Use quotes rather than template strings.");
                let Ww = vw + 1;
                for (; Ww < ww.length && ww[Ww] !== Ow;) Ww += "\\" === ww[Ww] ? 2 : 1;
                if (Ww >= ww.length) throw new Error("A string is missing its closing quote.");
                const Sw = ww.slice(vw + 1, Ww);
                dw += Zx(Sw), sw = Ww + 1
              }
              return Kw(), JSON.parse(dw)
            }(ww.trim())
          } catch (sw) {
            return {
              parts: null,
              error: sw instanceof SyntaxError ? "This isn't a valid array yet." : sw.message
            }
          }
          if (!Array.isArray(dw)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const xw = dw.findIndex((ww => !Xx(ww)));
          return -1 !== xw ? {
            parts: null,
            error: `Part ${xw+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: dw,
            error: null
          }
        }
        const Lx = 1 / Ex.f.clientTicksPerSecond,
          gx = 700,
          ws = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          ds = {
            progressBar: Tx.progressBar.zK,
            timedClick: Tx.timedClick.icon,
            gravityBar: Tx.gravityBar.icon,
            precisionBar: Tx.precisionBar.icon,
            rhythmClick: Tx.rhythmClick.icon
          };

        function xs(ww) {
          let {
            type: dw
          } = ww;
          const [xw, Kw] = (0, sw.useState)("ready"), [vw, Ow] = (0, sw.useState)(1), [Ww, Sw] = (0, sw.useState)(!0), Cw = (0, sw.useRef)(null), Hw = (0, sw.useRef)(null), bw = (0, sw.useRef)(null), mw = (0, sw.useRef)(new Set), Yw = (0, sw.useRef)(!1), Mw = ds[dw], nw = (0, sw.useMemo)((() => ({
            getState: () => {
              var ww, dw;
              return null !== (ww = null === (dw = bw.current) || void 0 === dw ? void 0 : dw.getState()) && void 0 !== ww ? ww : ws
            },
            onFrame: ww => (mw.current.add(ww), () => {
              mw.current.delete(ww)
            })
          })), []);
          (0, sw.useEffect)((() => {
            const ww = Cw.current,
              dw = Hw.current;
            if (!ww || !dw) return;
            const xw = new ResizeObserver((() => {
              Ow(ww.clientWidth / Math.max(1, dw.offsetWidth))
            }));
            return xw.observe(ww), () => {
              xw.disconnect()
            }
          }), []), (0, sw.useEffect)((() => {
            var ww;
            if ("playing" !== xw) return;
            let sw = !1;
            const ow = new px.f[dw](Tx[dw], (ww => {
              sw = !0, Sw(!1), Kw(ww ? "succeeded" : "failed")
            }), (() => {}));
            bw.current = ow;
            let vw = 0,
              Ow = performance.now(),
              Ww = requestAnimationFrame((function ww(dw) {
                for (vw += Math.min(.25, (dw - Ow) / 1e3), Ow = dw; vw >= Lx && !sw;) vw -= Lx, ow.handleTick(Lx);
                for (const xw of mw.current) xw();
                sw || (Ww = requestAnimationFrame(ww))
              }));
            return null === (ww = Cw.current) || void 0 === ww || ww.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(Ww), ow.tearDown(), bw.current = null, Yw.current = !1
            }
          }), [xw, dw]), (0, sw.useEffect)((() => {
            if (Ww) return;
            const ww = setTimeout((() => {
              Sw(!0)
            }), gx);
            return () => {
              clearTimeout(ww)
            }
          }), [Ww]);
          const Vw = ww => {
            var dw;
            "playing" === xw && Yw.current !== ww && (Yw.current = ww, null === (dw = bw.current) || void 0 === dw || dw.handleMouseInput(ww))
          };
          return (0, Dw.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, Dw.jsxs)("div", {
              ref: Cw,
              className: ow()("DocsQteStage", {
                Playing: "playing" === xw
              }),
              "data-click-sound": "off",
              tabIndex: "playing" === xw ? 0 : -1,
              role: "playing" === xw ? "button" : void 0,
              "aria-label": "playing" === xw ? `${dw} quick time event: click or press Space` : void 0,
              onPointerDown: ww => {
                0 === ww.button && Vw(!0)
              },
              onPointerUp: () => {
                Vw(!1)
              },
              onPointerLeave: () => {
                Vw(!1)
              },
              onPointerCancel: () => {
                Vw(!1)
              },
              onKeyDown: ww => {
                "playing" !== xw || " " !== ww.key && "Enter" !== ww.key || (ww.preventDefault(), Vw(!0))
              },
              onKeyUp: ww => {
                "playing" !== xw || " " !== ww.key && "Enter" !== ww.key || Vw(!1)
              },
              children: [(0, Dw.jsx)("div", {
                ref: Hw,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${vw})`
                },
                children: "playing" === xw && (0, Dw.jsx)(Jx.c.Provider, {
                  value: nw,
                  children: (0, Dw.jsx)(fx.c, {
                    qte: {
                      type: dw,
                      parameters: Tx[dw]
                    }
                  })
                })
              }), "playing" !== xw && (0, Dw.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== xw && (0, Dw.jsxs)("div", {
                  className: ow()("DocsQteResult", "succeeded" === xw ? "Succeeded" : "Failed"),
                  children: [(0, Dw.jsx)(tw, {
                    name: "succeeded" === xw ? "check" : "cross",
                    isTinted: !0
                  }), (0, Dw.jsx)("span", {
                    children: "succeeded" === xw ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, Dw.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !Ww,
                  onClick: () => {
                    Kw("playing")
                  },
                  children: [(0, Dw.jsx)(tw, {
                    name: "ready" === xw ? "play" : "replay"
                  }), (0, Dw.jsx)("span", {
                    children: "ready" === xw ? `Try ${dw}` : "Play again"
                  })]
                })]
              })]
            }), Mw && !ax(Mw) && (0, Dw.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, Dw.jsx)("code", {
                children: Mw
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function ss(ww) {
          let {
            level: dw,
            text: xw,
            anchor: sw,
            className: Kw
          } = ww;
          const vw = `h${Math.min(dw,6)}`;
          return (0, Dw.jsxs)(vw, {
                id: sw,
                className: ow()("DocsHeading", Kw),
                children: [(0, Dw.jsx)(tx, {
                      text: xw
                    }), (0, Dw.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${sw}`,
                        "aria-label": `Link to ${xw.replace(/`/g,"")}`,children:"#"})]})}function Ks(ww){let{items:dw,ordered:xw}=ww;const sw=xw?"ol":"ul";return(0,Dw.jsx)(sw,{className:"DocsList",children:dw.map(((ww,dw)=>(0,Dw.jsxs)("li",{children:[(0,Dw.jsx)(tx,{text:ww.text}),ww.children.length>0&&(0,Dw.jsx)(Ks,{items:ww.children,ordered:xw})]},dw)))})}function os(ww){const dw=ww[0],xw="paragraph"===(null===dw||void 0===dw?void 0:dw.kind)?dw.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(xw)?"warning":/^\*\*(tip|prefer)/.test(xw)?"tip":"note"}function vs(ww){let{block:dw}=ww;switch(dw.kind){case"heading":return(0,Dw.jsx)(ss,{level:dw.level,text:dw.text,anchor:dw.anchor});case"paragraph":return(0,Dw.jsx)("p",{children:(0,Dw.jsx)(tx,{text:dw.text})});case"code":{const ww="ts"===dw.lang?function(ww){const dw=ww.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return dw&&Object.hasOwn(Tx,dw[1])?dw[1]:null}(dw.code):null;return(0,Dw.jsxs)(Dw.Fragment,{children:[(0,Dw.jsx)(iw,{code:dw.code,lang:dw.lang}),ww&&(0,Dw.jsx)(xs,{type:ww})]})}case"table":return(0,Dw.jsx)("div",{className:"DocsTableScroll",children:(0,Dw.jsxs)("table",{className:"DocsTable",children:[(0,Dw.jsx)("thead",{children:(0,Dw.jsx)("tr",{children:dw.header.map(((ww,dw)=>(0,Dw.jsx)("th",{children:(0,Dw.jsx)(tx,{text:ww})},dw)))})}),(0,Dw.jsx)("tbody",{children:dw.rows.map(((ww,dw)=>(0,Dw.jsx)("tr",{children:ww.map(((ww,dw)=>(0,Dw.jsx)("td",{children:(0,Dw.jsx)(tx,{text:ww})},dw)))},dw)))})]})});case"list":return(0,Dw.jsx)(Ks,{items:dw.items,ordered:dw.ordered});case"quote":return(0,Dw.jsx)("aside",{className:ow()("DocsCallout",os(dw.blocks)),children:(0,Dw.jsx)(Os,{blocks:dw.blocks})});case"image":return(0,Dw.jsx)("img",{className:"DocsImage",src:dw.src,alt:dw.alt,loading:"lazy"});case"rule":return(0,Dw.jsx)("hr",{className:"DocsRule"})}}function Os(ww){let{blocks:dw}=ww;return(0,Dw.jsx)(Dw.Fragment,{children:dw.map(((ww,dw)=>(0,Dw.jsx)(vs,{block:ww},dw)))})}var Ws=xw(8444),Ss=xw(8448);function Cs(ww){return"blocks"===ww||"items"===ww}const Hs=new Map;function bs(ww){let dw=Hs.get(ww);return dw||(dw=function(ww){const dw={entries:[],legend:[],notes:[],examples:[]};let xw=!1;for(const ow of ww.split(/\r?\n/).slice(1)){if(ow.startsWith("#")){const ww=ow.replace(/^# ?/,""),sw=ww.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);sw?dw.legend.push({code:sw[1],meaning:sw[2],usage:sw[3].trim()}):/^Examples:/.test(ww.trim())?xw=!0:xw&&ww.trim()?dw.examples.push(ww.trim()):ww.trim()&&!/^\s/.test(ww)&&dw.notes.push(ww.trim());continue}const ww=ow.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var sw,Kw;ww&&dw.entries.push({name:ww[1],variants:null!==(sw=null===(Kw=ww[2])||void 0===Kw?void 0:Kw.split(","))&&void 0!==sw?sw:[]})}return dw}("blocks"===ww?Ws:Ss),Hs.set(ww,dw)),dw}function ms(ww){let{className:dw,value:xw,placeholder:sw,label:Kw,onChange:ow,count:vw,children:Ow}=ww;return(0,Dw.jsxs)("div",{className:dw,children:[(0,Dw.jsx)(tw,{name:"magnifying-glass"}),(0,Dw.jsx)("input",{type:"search",value:xw,placeholder:sw,"aria-label":Kw,onChange:ww=>{ow(ww.target.value)}}),Ow,vw&&(0,Dw.jsxs)("span",{className:"DocsFilterCount",children:[vw.visible," of ",vw.total]})]})}var Ds=xw(1943);function Ys(ww){const dw=ww.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return dw?dw[2]:null}function ts(ww){return"paragraph"===ww.kind&&""===ww.text.trim()}function cs(ww){const dw={name:ww.heading.text,description:[],params:[],returns:null};let xw="description";for(const Kw of ww.blocks)if(!ts(Kw))if("heading"===Kw.kind&&/^Parameters:?$/.test(Kw.text))xw="params";else if("heading"===Kw.kind&&/^Returns:?$/.test(Kw.text))xw="returns",dw.returns={type:"",description:[]};else if("params"!==xw||"table"!==Kw.kind){if("returns"===xw&&"paragraph"===Kw.kind&&""===dw.returns.type){const ww=Ys(Kw.text);if(null!==ww){dw.returns.type=ww.replaceAll("\\|","|");continue}}"returns"===xw?dw.returns.description.push(Kw):dw.description.push(Kw)}else for(const[ww,xw,ow]of Kw.rows){var sw;dw.params.push({name:ww,type:null!==(sw=Ys(xw))&&void 0!==sw?sw:xw,description:null!==ow&&void 0!==ow?ow:""})}return dw}const Ms=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function ns(ww){return ww.filter((ww=>!ts(ww)))}const Vs=/^[\w][\w .'&!:()-]*$/,Is=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function Ns(ww){var dw;if("code"===ww.kind&&"text"===ww.lang){const dw=ww.code.split("\n").map((ww=>ww.trim())).filter(Boolean);return dw.length>0&&dw.every((ww=>Vs.test(ww)))?dw.map((ww=>({name:ww}))):null}return"paragraph"===ww.kind&&Is.test(ww.text.trim())?[...ww.text.matchAll(/`([ ^ `]+)` / g)].flatMap((ww => ww[1].split(/,\s*/).map((ww => ({
                              name: ww.trim()
                            }))))): "table" === ww.kind && null !== (dw = ww.header[0]) && void 0 !== dw && dw.startsWith("Song") ? ww.rows.map((ww => {
                              let [dw, xw] = ww;
                              return {
                                name: dw.replace(/`/g, ""),
                                caption: xw
                              }
                            })) : null
                          }

                          function Ps(ww) {
                            const dw = [];
                            for (const xw of ww) {
                              const ww = Ns(xw),
                                sw = dw.at(-1),
                                Kw = "table" === xw.kind;
                              ww ? "names" === (null === sw || void 0 === sw ? void 0 : sw.kind) && sw.isSongs === Kw ? sw.names.push(...ww) : dw.push({
                                kind: "names",
                                names: ww,
                                isSongs: Kw
                              }) : dw.push({
                                kind: "block",
                                block: xw
                              })
                            }
                            return dw
                          }
                          const ys = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function Es(ww, dw) {
                            return `${ys[ww]}-${(0,aw.w)(dw)}`
                          }
                          const fs = new WeakMap;

                          function ps(ww, dw, xw) {
                            let sw = fs.get(dw);
                            if (!sw) {
                              sw = new Map;
                              const xw = new Set;
                              for (const Kw of (0, aw.z)(dw)) {
                                const dw = Ps(ns(Kw.blocks)).map((dw => {
                                  if ("block" === dw.kind) return dw;
                                  return {
                                    kind: "names",
                                    names: dw.names.map((dw => {
                                      var sw, ow;
                                      const vw = Es(ww, dw.name);
                                      let Ow = vw;
                                      for (let ww = 2; xw.has(Ow); ww++) Ow = `${vw}-${ww}`;
                                      return xw.add(Ow), {
                                        ...dw,
                                        anchor: Ow,
                                        heading: null !== (sw = null === (ow = Kw.heading) || void 0 === ow ? void 0 : ow.text) && void 0 !== sw ? sw : ""
                                      }
                                    })),
                                    isSongs: dw.isSongs
                                  }
                                }));
                                sw.set(Kw.blocks, dw)
                              }
                              fs.set(dw, sw)
                            }
                            const Kw = sw.get(xw);
                            if (!Kw) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return Kw
                          }
                          const Ts = "/textures/docs/skinPreviews",
                            Us = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var as = xw(4751),
                            As = xw(4770);

                          function hs(ww) {
                            return Object.hasOwn(as.i, ww) ? as.i[ww] : null
                          }
                          const qs = {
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
                            blendMode: As.b.Standard
                          };

                          function us(ww, dw, xw) {
                            return dw + (xw - dw) * ww()
                          }

                          function rs(ww, dw, xw) {
                            return ww + (dw - ww) * xw
                          }

                          function ls(ww) {
                            return ww.length > 0 && "timeFraction" in ww[0]
                          }

                          function ks(ww, dw) {
                            if (0 === ww.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!ls(ww.colorGradients)) {
                              const xw = ww.colorGradients,
                                {
                                  color: sw
                                } = xw[Math.floor(dw() * xw.length) % xw.length];
                              return [{
                                at: 0,
                                colour: [sw[0] / 255, sw[1] / 255, sw[2] / 255, 1]
                              }]
                            }
                            return [...ww.colorGradients].sort(((ww, dw) => ww.timeFraction - dw.timeFraction)).map((ww => {
                              var xw, sw, Kw;
                              const ow = ww.minColor,
                                vw = null !== (xw = ww.maxColor) && void 0 !== xw ? xw : ow,
                                Ow = dw(),
                                Ww = [rs(ow[0], vw[0], Ow) / 255, rs(ow[1], vw[1], Ow) / 255, rs(ow[2], vw[2], Ow) / 255, rs(null !== (sw = ow[3]) && void 0 !== sw ? sw : 1, null !== (Kw = vw[3]) && void 0 !== Kw ? Kw : 1, Ow)];
                              return {
                                at: ww.timeFraction,
                                colour: Ww
                              }
                            }))
                          }

                          function Qs(ww, dw, xw, sw) {
                            const Kw = us(sw, ww.minEmitPower, ww.maxEmitPower),
                              ow = dw => us(sw, Math.min(ww.dir1[dw], ww.dir2[dw]), Math.max(ww.dir1[dw], ww.dir2[dw])) * Kw,
                              vw = [...ww.velocityGradients].sort(((ww, dw) => ww.timeFraction - dw.timeFraction)).map((ww => ({
                                at: ww.timeFraction,
                                factor: us(sw, ww.factor, ww.factor2)
                              })));
                            return {
                              pos: [us(sw, dw[0], xw[0]), us(sw, dw[1], xw[1]), us(sw, dw[2], xw[2])],
                              dir: [ow(0), ow(1), ow(2)],
                              age: 0,
                              life: us(sw, ww.minLifeTime, ww.maxLifeTime),
                              size: us(sw, ww.minSize, ww.maxSize),
                              colours: ks(ww, sw),
                              velocityFactors: vw
                            }
                          }

                          function Rs(ww, dw, xw, sw) {
                            if (dw < ww[0].at) return xw(Math.min(1, ww.length - 1));
                            for (let Kw = 0; Kw < ww.length - 1; Kw++)
                              if (dw <= ww[Kw + 1].at) {
                                const ow = ww[Kw + 1].at - ww[Kw].at;
                                return sw(xw(Kw), xw(Kw + 1), ow > 0 ? (dw - ww[Kw].at) / ow : 1)
                              } return xw(ww.length - 1)
                          }

                          function zs(ww) {
                            return Rs(ww.colours, ww.age / ww.life, (dw => ww.colours[dw].colour), ((ww, dw, xw) => [rs(ww[0], dw[0], xw), rs(ww[1], dw[1], xw), rs(ww[2], dw[2], xw), rs(ww[3], dw[3], xw)]))
                          }

                          function es(ww, dw, xw) {
                            if (ww.age += xw, ww.age >= ww.life) return !1;
                            const sw = function(ww) {
                              return 0 === ww.velocityFactors.length ? 1 : Rs(ww.velocityFactors, ww.age / ww.life, (dw => ww.velocityFactors[dw].factor), rs)
                            }(ww) * xw;
                            for (let ow = 0; ow < 3; ow++) {
                              var Kw;
                              ww.pos[ow] += ww.dir[ow] * sw, ww.dir[ow] += (null !== (Kw = dw[ow]) && void 0 !== Kw ? Kw : 0) * xw
                            }
                            return !0
                          }

                          function Gs(ww) {
                            return String(Math.round(1e6 * ww) / 1e6)
                          }

                          function Fs(ww) {
                            return `[${ww.map(Gs).join(", ")}]`
                          }

                          function Zs(ww, dw) {
                            const xw = `${dw}    `;
                            return `[\n${(ls(ww)?ww.map((ww=>{const dw=[`${xw}    timeFraction: ${Gs(ww.timeFraction)},`,`${xw}    minColor: ${Fs(ww.minColor)},`];return ww.maxColor&&dw.push(`${xw}    maxColor: ${Fs(ww.maxColor)},`),`${xw}{\n${dw.join("\n")}\n${xw}},`})):ww.map((ww=>`
                            $ {
                              xw
                            } {
                              color: $ {
                                Fs(ww.color)
                              }
                            }, `))).join("\n")}\n${dw}]`
                          }
                          const Xs = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            Bs = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const Ls = .6;

                          function gs(ww, dw) {
                            return `${dw?"song":"sound"}:${ww}`
                          }
                          let wK = {
                              track: null,
                              volume: Ls
                            },
                            dK = null,
                            xK = 0,
                            sK = 0;
                          const KK = new Set;

                          function oK(ww) {
                            wK = {
                              ...wK,
                              ...ww
                            }, KK.forEach((ww => {
                              ww()
                            }))
                          }

                          function vK(ww) {
                            wK.track && oK({
                              track: {
                                ...wK.track,
                                ...ww
                              }
                            })
                          }

                          function OK(ww) {
                            const [dw, xw] = (0, sw.useState)((() => ww(wK))), Kw = (0, sw.useRef)(ww);
                            return Kw.current = ww, (0, sw.useEffect)((() => {
                              const ww = () => {
                                xw((() => Kw.current(wK)))
                              };
                              return KK.add(ww), ww(), () => {
                                KK.delete(ww)
                              }
                            }), []), dw
                          }

                          function WK() {
                            xK++;
                            const ww = dK;
                            dK = null, null === ww || void 0 === ww || ww.stop()
                          }

                          function SK(ww, dw) {
                            let sw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            WK();
                            const Kw = xK,
                              {
                                track: ow
                              } = wK,
                              vw = ow && ow.name === ww && ow.isSong === dw ? ow.duration : 0;
                            sK = sw, oK({
                              track: {
                                name: ww,
                                isSong: dw,
                                status: "loading",
                                duration: vw
                              }
                            }), Promise.all([xw.e(265), xw.e(337)]).then((() => xw(43491))).then((xw => {
                              let {
                                playDocsSound: ow
                              } = xw;
                              Kw === xK && (dK = ow(ww, dw, wK.volume, sw, {
                                onPlay: ww => {
                                  Kw === xK && vK({
                                    status: "playing",
                                    duration: ww
                                  })
                                },
                                onEnd: ww => {
                                  var dw, xw;
                                  Kw === xK && (dK = null, ww ? oK({
                                    track: null
                                  }) : (sK = null !== (dw = null === (xw = wK.track) || void 0 === xw ? void 0 : xw.duration) && void 0 !== dw ? dw : 0, vK({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((dw => {
                              console.error(`Could not play docs sound ${ww}`, dw), Kw === xK && oK({
                                track: null
                              })
                            }))
                          }

                          function CK() {
                            const {
                              track: ww
                            } = wK;
                            if (!ww) return;
                            if ("playing" === ww.status && dK) return sK = dK.yI(), dK.pause(), void vK({
                              status: "paused"
                            });
                            if ("loading" === ww.status) return WK(), void vK({
                              status: "paused"
                            });
                            if (dK) return void dK.resume();
                            const dw = ww.duration > 0 && sK >= ww.duration - .05;
                            SK(ww.name, ww.isSong, dw ? 0 : sK)
                          }

                          function HK() {
                            var ww;
                            return dK && "playing" === (null === (ww = wK.track) || void 0 === ww ? void 0 : ww.status) ? dK.yI() : sK
                          }

                          function bK(ww) {
                            var dw;
                            null === (dw = dK) || void 0 === dw || dw.setVolume(ww), oK({
                              volume: ww
                            })
                          }

                          function mK() {
                            WK(), sK = 0, oK({
                              track: null
                            })
                          }
                          var DK = xw(8539);
                          const YK = (0, sw.createContext)(null),
                            tK = 24,
                            cK = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function MK(ww, dw) {
                            const xw = "skins" === ww ? function(ww, dw) {
                              const xw = Us.find((dw => ww.startsWith(dw.heading)));
                              return xw ? function(ww, dw) {
                                return `${ww}-${dw}`
                              }(xw.prefix, dw) : null
                            }(dw.heading, dw.name) : null;
                            return null === xw ? null : `${Ts}/${xw}.webp`
                          }

                          function nK(ww) {
                            let {
                              kind: dw,
                              entry: xw,
                              assets: Kw,
                              renderedUrl: vw
                            } = ww;
                            const {
                              name: Ow
                            } = xw, [Ww, Sw] = (0, sw.useState)(!1);
                            if ("icons" === dw && ax(Ow)) return (0, Dw.jsx)(Ds.b, {
                              className: "DocsTileIcon",
                              name: Ow
                            });
                            let Cw = null;
                            var Hw;
                            if ("icons" === dw) Cw = null !== (Hw = null === Kw || void 0 === Kw ? void 0 : Kw.getIngameIconUrl(Ow)) && void 0 !== Hw ? Hw : null;
                            else if ("particles" === dw) {
                              var bw, mw, Yw;
                              Cw = null !== (bw = null === Kw || void 0 === Kw ? void 0 : Kw.getParticleTextureUrl(null !== (mw = null === (Yw = hs(Ow)) || void 0 === Yw ? void 0 : Yw.texture) && void 0 !== mw ? mw : Ow)) && void 0 !== bw ? bw : null
                            } else "skins" === dw && (Cw = null !== vw && void 0 !== vw ? vw : cK.test(Ow) ? `/textures/charSkins/previews/${Ow}_preview.png` : null);
                            return !Cw || Ww ? (0, Dw.jsx)(tw, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === dw ? "person" : "image"
                            }) : (0, Dw.jsx)("img", {
                              className: ow()("DocsTileImage", {
                                Pixelated: "skins" !== dw
                              }),
                              src: Cw,
                              srcSet: Cw === vw ? `${Cw} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${Cw}`), Sw(!0)
                              }
                            })
                          }

                          function VK(ww) {
                            let {
                              entry: dw,
                              isSong: xw
                            } = ww;
                            const sw = OK((ww => {
                                let {
                                  track: sw
                                } = ww;
                                return (null === sw || void 0 === sw ? void 0 : sw.name) === dw.name && sw.isSong === xw ? sw.status : null
                              })),
                              Kw = null !== sw && "paused" !== sw;
                            return (0, Dw.jsxs)("button", {
                              type: "button",
                              id: dw.anchor,
                              className: ow()("DocsSoundTile", {
                                Playing: Kw
                              }),
                              "data-docs-track": gs(dw.name, xw),
                              "aria-label": Kw ? `Pause ${dw.name}` : `Play ${dw.name}`,
                              onClick: () => {
                                null !== sw ? CK() : SK(dw.name, xw)
                              },
                              children: [(0, Dw.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, Dw.jsx)(tw, {
                                  name: Kw ? "pause" : "play"
                                })
                              }), (0, Dw.jsx)("code", {
                                className: "DocsSoundName",
                                children: dw.name
                              }), dw.caption && (0, Dw.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: dw.caption
                              })]
                            })
                          }

                          function IK(ww) {
                            let {
                              kind: dw,
                              names: xw,
                              isSongs: Kw
                            } = ww;
                            const vw = (0, DK.c)(),
                              [Ow, Ww] = nw(),
                              Sw = !1 === (null === Ow || void 0 === Ow ? void 0 : Ow.failed) ? Ow.text : null,
                              Cw = (0, sw.useContext)(YK),
                              [Hw, bw] = (0, sw.useState)(""),
                              mw = Hw.trim().toLowerCase(),
                              Yw = mw ? xw.filter((ww => ww.name.toLowerCase().includes(mw))) : xw;
                            return (0, Dw.jsxs)("div", {
                              className: "DocsGallery",
                              children: [xw.length > tK && (0, Dw.jsx)(ms, {
                                className: "DocsGalleryFilter",
                                value: Hw,
                                placeholder: `Filter ${xw.length} names\u2026`,
                                label: "Filter names",
                                onChange: bw,
                                count: mw ? {
                                  visible: Yw.length,
                                  total: xw.length
                                } : null
                              }), (0, Dw.jsx)("div", {
                                className: ow()("DocsGalleryGrid", `Kind-${dw}`, {
                                  Songs: Kw
                                }),
                                children: Yw.map((ww => {
                                  if ("sounds" === dw) return (0, Dw.jsx)(VK, {
                                    entry: ww,
                                    isSong: Kw
                                  }, ww.anchor);
                                  if (Cw && "particles" === dw && hs(ww.name)) return (0, Dw.jsxs)("button", {
                                    type: "button",
                                    id: ww.anchor,
                                    className: ow()("DocsTile Previewable", {
                                      Copied: Sw === ww.name
                                    }),
                                    title: `Play "${ww.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      Cw(ww.name), Ww(ww.name)
                                    },
                                    children: [(0, Dw.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, Dw.jsx)(nK, {
                                        kind: dw,
                                        entry: ww,
                                        assets: vw,
                                        renderedUrl: null
                                      }), (0, Dw.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, Dw.jsx)(tw, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, Dw.jsx)("span", {
                                      className: "DocsTileName",
                                      children: Sw === ww.name ? "Copied!" : ww.name
                                    })]
                                  }, ww.anchor);
                                  const xw = MK(dw, ww);
                                  return (0, Dw.jsxs)("button", {
                                    type: "button",
                                    id: ww.anchor,
                                    className: ow()("DocsTile", {
                                      Copied: Sw === ww.name
                                    }),
                                    title: `Copy "${ww.name}"`,
                                    onClick: () => {
                                      Ww(ww.name)
                                    },
                                    children: [(0, Dw.jsx)("span", {
                                      className: ow()("DocsTilePreview", {
                                        Rendered: null !== xw
                                      }),
                                      children: (0, Dw.jsx)(nK, {
                                        kind: dw,
                                        entry: ww,
                                        assets: vw,
                                        renderedUrl: xw
                                      })
                                    }), (0, Dw.jsx)("span", {
                                      className: "DocsTileName",
                                      children: Sw === ww.name ? "Copied!" : ww.name
                                    })]
                                  }, ww.anchor)
                                }))
                              })]
                            })
                          }

                          function NK(ww) {
                            let {
                              kind: dw,
                              content: xw,
                              blocks: sw
                            } = ww;
                            return (0, Dw.jsx)(Dw.Fragment, {
                              children: ps(dw, xw, sw).map(((ww, xw) => "block" === ww.kind ? (0, Dw.jsx)(vs, {
                                block: ww.block
                              }, xw) : (0, Dw.jsx)(IK, {
                                kind: dw,
                                names: ww.names,
                                isSongs: ww.isSongs
                              }, xw)))
                            })
                          }
                          const PK = [{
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

                          function yK(ww) {
                            let {
                              cards: dw = PK,
                              label: xw = "Start here"
                            } = ww;
                            const Kw = (0, sw.useContext)(vx);
                            return (0, Dw.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": xw,
                              children: dw.map((ww => {
                                let {
                                  pageId: dw,
                                  countNoun: xw
                                } = ww;
                                const sw = fd(dw);
                                return (0, Dw.jsxs)(vw.c, {
                                  to: jd(Kw, sw),
                                  className: "DocsLandingCard",
                                  children: [(0, Dw.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, Dw.jsx)(tw, {
                                      name: sw.icon
                                    })
                                  }), (0, Dw.jsxs)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: [sw.title, sw.badge && (0, Dw.jsx)(yx, {
                                      label: sw.badge.label
                                    })]
                                  }), (0, Dw.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: sw.summary
                                  }), xw && (0, Dw.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [pd(sw).sections.length, " ", xw]
                                  })]
                                }, dw)
                              }))
                            })
                          }

                          function EK(ww, dw, xw) {
                            const Kw = (0, Ow.s)(),
                              [ow, vw] = (0, sw.useState)(""),
                              [Ww, Sw] = (0, sw.useState)(null),
                              Cw = (0, sw.useRef)(null);
                            return (0, sw.useEffect)((() => {
                              const sw = (0, aw.u)(Kw.hash),
                                ow = ww.find((ww => dw(ww) === sw));
                              if (void 0 !== ow) Cw.current = ow, vw(ow), null === xw || void 0 === xw || xw(), Sw(ow);
                              else if (null !== Cw.current) {
                                const ww = Cw.current;
                                Cw.current = null, vw((dw => dw === ww ? "" : dw)), Sw(null)
                              }
                            }), [ww, dw, xw, Kw.hash, Kw.key]), (0, sw.useEffect)((() => {
                              var ww;
                              null !== Ww && (null === (ww = document.getElementById(dw(Ww))) || void 0 === ww || ww.scrollIntoView({
                                block: "center"
                              }))
                            }), [dw, Ww]), {
                              filter: ow,
                              setFilter: vw,
                              targetName: Ww
                            }
                          }
                          const fK = 240;

                          function JK(ww) {
                            let {
                              faces: dw
                            } = ww;
                            return (0, Dw.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, Dw.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${dw.top}")`
                                }
                              }), (0, Dw.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${dw.left}")`
                                }
                              }), (0, Dw.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${dw.right}")`
                                }
                              })]
                            })
                          }

                          function pK(ww) {
                            let {
                              src: dw
                            } = ww;
                            const [xw, Kw] = (0, sw.useState)(!1);
                            return xw ? null : (0, Dw.jsx)("img", {
                              src: dw,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${dw}`), Kw(!0)
                              }
                            })
                          }

                          function TK(ww) {
                            let {
                              kind: dw
                            } = ww;
                            const xw = bs(dw),
                              Kw = (0, DK.c)(),
                              [vw, Ow] = (0, sw.useState)(null),
                              [Ww, Sw] = (0, sw.useState)(fK),
                              Cw = (0, sw.useMemo)((() => xw.entries.map((ww => ww.name))), [xw]),
                              Hw = (0, sw.useCallback)((ww => Es(dw, ww)), [dw]),
                              bw = (0, sw.useCallback)((() => {
                                Ow(null)
                              }), []),
                              {
                                filter: mw,
                                setFilter: Yw,
                                targetName: Mw
                              } = EK(Cw, Hw, bw),
                              nw = mw.trim().toLowerCase(),
                              Iw = xw.entries.filter((ww => (!nw || ww.name.toLowerCase().includes(nw)) && (!vw || ww.variants.includes(vw))));
                            return (0, Dw.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [xw.notes.length > 0 && (0, Dw.jsx)("div", {
                                className: "DocsProse",
                                children: xw.notes.map((ww => (0, Dw.jsx)("p", {
                                  children: ww
                                }, ww)))
                              }), xw.legend.length > 0 && (0, Dw.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, Dw.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, Dw.jsx)("thead", {
                                    children: (0, Dw.jsxs)("tr", {
                                      children: [(0, Dw.jsx)("th", {
                                        children: "Code"
                                      }), (0, Dw.jsx)("th", {
                                        children: "Variant"
                                      }), (0, Dw.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, Dw.jsx)("tbody", {
                                    children: xw.legend.map((ww => (0, Dw.jsxs)("tr", {
                                      children: [(0, Dw.jsx)("td", {
                                        children: (0, Dw.jsx)("button", {
                                          type: "button",
                                          className: ow()("DocsVariantChip", {
                                            Active: vw === ww.code
                                          }),
                                          "aria-pressed": vw === ww.code,
                                          title: `Show only ${dw} with ${ww.meaning} variants`,
                                          onClick: () => {
                                            Ow(vw === ww.code ? null : ww.code)
                                          },
                                          children: ww.code
                                        })
                                      }), (0, Dw.jsx)("td", {
                                        children: ww.meaning
                                      }), (0, Dw.jsx)("td", {
                                        children: (0, Dw.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: ww.usage
                                        })
                                      })]
                                    }, ww.code)))
                                  })]
                                })
                              }), xw.examples.length > 0 && (0, Dw.jsx)(iw, {
                                lang: "text",
                                code: xw.examples.join("\n")
                              }), (0, Dw.jsx)(ms, {
                                className: "DocsFilterBar",
                                value: mw,
                                placeholder: `Search ${xw.entries.length} ${dw}\u2026`,
                                label: `Search ${dw}`,
                                onChange: ww => {
                                  Yw(ww), Sw(fK)
                                },
                                count: nw || vw ? {
                                  visible: Iw.length,
                                  total: xw.entries.length
                                } : null,
                                children: vw && (0, Dw.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    Ow(null)
                                  },
                                  children: [vw, " ", (0, Dw.jsx)(tw, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, Dw.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: Iw.slice(0, Ww).map((ww => {
                                  const xw = "blocks" === dw ? null === Kw || void 0 === Kw ? void 0 : Kw.getBlockFaces(ww.name) : null,
                                    sw = Kw && !xw ? Kw.getItemTextureUrl(ww.name) : null;
                                  return (0, Dw.jsxs)("div", {
                                    id: Es(dw, ww.name),
                                    className: ow()("DocsCatalogueTile", {
                                      Linked: ww.name === Mw
                                    }),
                                    children: [(0, Dw.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [xw && (0, Dw.jsx)(JK, {
                                        faces: xw
                                      }), sw && (0, Dw.jsx)(pK, {
                                        src: sw
                                      })]
                                    }), (0, Dw.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: ww.name
                                    }), ww.variants.length > 0 && (0, Dw.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: ww.variants.map((ww => (0, Dw.jsx)("span", {
                                        children: ww
                                      }, ww)))
                                    }), (0, Dw.jsx)(Vw, {
                                      text: ww.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, ww.name)
                                }))
                              }), Iw.length > Ww && (0, Dw.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  Sw(Iw.length)
                                },
                                children: ["Show all ", Iw.length]
                              }), 0 === Iw.length && (0, Dw.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", dw, " match."]
                              })]
                            })
                          }
                          var UK = xw(2228),
                            iK = xw(827);
                          const aK = .95 * UK.e;

                          function AK(ww) {
                            return /^\s*```/.test(ww)
                          }

                          function jK(ww, dw) {
                            const xw = [
                              []
                            ];
                            let sw = !1;
                            for (const Kw of ww.split("\n")) !sw && dw(Kw) && xw.at(-1).length > 0 && xw.push([]), AK(Kw) && (sw = !sw), xw.at(-1).push(Kw);
                            return xw.map((ww => ww.join("\n").trim())).filter(Boolean)
                          }

                          function hK(ww, dw) {
                            const xw = `${"#".repeat(dw)} `,
                              sw = [];
                            let Kw = !1;
                            for (const ow of ww.split("\n")) AK(ow) ? Kw = !Kw : !Kw && ow.startsWith(xw) && sw.push(ow.slice(xw.length).trim());
                            return sw
                          }

                          function qK(ww) {
                            const dw = ww.markdown.replace(/^\s*# .*\n/, "").trim();
                            return ww.badge ? `${ww.badge.note}\n\n${dw}` : dw
                          }

                          function uK(ww) {
                            return ww.badge ? `${ww.title} (${ww.badge.label})` : ww.title
                          }
                          class rK {
                            constructor(ww, dw) {
                              this.origin = dw, this.pages = void 0, this.partPaths = new Map;
                              const xw = ww.map((ww => {
                                const dw = dw => this.resolveLinks(ww, dw).length,
                                  xw = function(ww, dw) {
                                    const xw = ww.map((ww => dw(ww.markdown) + 2)),
                                      sw = xw.reduce(((ww, dw) => ww + dw), 0),
                                      Kw = sw / Math.ceil(sw / aK),
                                      ow = [];
                                    let vw = 0;
                                    return ww.forEach(((ww, dw) => {
                                      const sw = xw[dw];
                                      (0 === ow.length || vw + sw > aK || vw + sw / 2 > Kw) && (ow.push([]), vw = 0), ow.at(-1).push(ww), vw += sw
                                    })), ow
                                  }(function(ww, dw) {
                                    return jK(ww, (ww => ww.startsWith("## "))).flatMap((ww => {
                                      var xw;
                                      const sw = null !== (xw = hK(ww, 2)[0]) && void 0 !== xw ? xw : "";
                                      if (dw(ww) <= aK) return [{
                                        markdown: ww,
                                        section: sw
                                      }];
                                      let Kw = !1,
                                        ow = "";
                                      return jK(ww, (ww => {
                                        const dw = Kw && "" !== ww.trim();
                                        return Kw = "" === ww.trim(), dw
                                      })).map((ww => {
                                        var dw;
                                        const xw = hK(ww, 3),
                                          Kw = ww.startsWith("### ") ? xw[0] : ow;
                                        return ow = null !== (dw = xw.at(-1)) && void 0 !== dw ? dw : ow, {
                                          markdown: ww,
                                          section: sw || Kw
                                        }
                                      }))
                                    }))
                                  }(qK(ww), dw), dw);
                                return {
                                  page: ww,
                                  groups: xw.length > 1 ? xw : []
                                }
                              }));
                              for (const {
                                  page: sw,
                                  groups: Kw
                                }
                                of xw) Kw.forEach(((ww, dw) => {
                                const xw = (0, UK.y)(sw.slug, dw);
                                for (const Kw of ww.flatMap((ww => [...hK(ww.markdown, 2), ...hK(ww.markdown, 3)]))) {
                                  const ww = `${sw.id}#${(0,aw.w)(Kw)}`;
                                  this.partPaths.has(ww) || this.partPaths.set(ww, xw)
                                }
                              }));
                              this.pages = xw.map((ww => {
                                let {
                                  page: dw,
                                  groups: xw
                                } = ww;
                                return {
                                  page: dw,
                                  path: (0, UK.x)(dw.slug),
                                  markdown: `# ${uK(dw)}\n\n${this.resolveLinks(dw,qK(dw))}\n`,
                                  parts: xw.map(((ww, sw) => this.renderPart(dw, ww, sw, xw.length)))
                                }
                              }))
                            }
                            url(ww) {
                              return `${this.origin}${ww}`
                            }
                            getPage(ww) {
                              return this.pages.find((dw => dw.page.id === ww))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((ww => (ww.parts.length > 0 ? ww.parts : [{
                                path: ww.path,
                                label: "",
                                markdown: ww.markdown
                              }]).filter((ww => ww.markdown.length > UK.e))))
                            }
                            markdownUrl(ww, dw) {
                              const xw = dw && this.partPaths.get(`${ww.id}#${dw}`) || (0, UK.x)(ww.slug);
                              return this.url(dw ? `${xw}#${dw}` : xw)
                            }
                            resolveLinks(ww, dw) {
                              return dw.replace(/\]\((#[^)]+|\/[^)\s]*)\)/g, ((dw, xw) => {
                                var sw;
                                if (xw.startsWith("/")) return `](${this.url(xw)})`;
                                const Kw = null !== (sw = Ud(xw)) && void 0 !== sw ? sw : this.samePageTarget(ww, xw);
                                return Kw ? `](${this.markdownUrl(Kw.page,Kw.anchor)})` : dw
                              }))
                            }
                            samePageTarget(ww, dw) {
                              const xw = (0, aw.w)(dw.slice(1));
                              return Td(ww, xw) ? {
                                page: ww,
                                anchor: xw
                              } : null
                            }
                            renderPart(ww, dw, xw, sw) {
                              const Kw = function(ww) {
                                  const dw = ww.map((ww => ww.section)).filter(Boolean);
                                  if (0 === dw.length) return "";
                                  const xw = dw[0],
                                    sw = dw.at(-1);
                                  return xw === sw ? xw : `${xw} to ${sw}`
                                }(dw),
                                ow = dw.map((ww => ww.markdown)).join("\n\n"),
                                vw = Kw ? `It covers ${Kw}. ` : "",
                                Ow = `Part ${xw+1} of ${sw} of [${uK(ww)}](${this.url((0,UK.x)(ww.slug))}). ${vw}[llms.txt](${this.url(UK.j)}) lists every part.`;
                              return {
                                path: (0, UK.y)(ww.slug, xw),
                                label: Kw,
                                markdown: `# ${uK(ww)}, part ${xw+1} of ${sw}\n\n${Ow}\n\n${this.resolveLinks(ww,ow)}\n`
                              }
                            }
                            llmsTxt(ww) {
                              const dw = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", "The Shaders section is the other kind of code players write for Bloxd: shader packs, WGSL that recolours, relights or moves blocks, items, players and mobs, and recolours the sky.", "", `Each link is a page of the docs as Markdown. A page longer than about ${lK(UK.e)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const xw of Ed) {
                                dw.push("", `## ${xw.title}`, "");
                                for (const ww of xw.pageIds) {
                                  const xw = this.getPage(ww),
                                    {
                                      page: sw,
                                      parts: Kw
                                    } = xw,
                                    ow = `About ${lK(xw.markdown.length)} tokens${Kw.length>0?`, in ${Kw.length} parts:`:"."}`;
                                  dw.push(`- [${uK(sw)}](${this.url(xw.path)}): ${sw.summary} ${ow}`), Kw.forEach(((ww, xw) => {
                                    dw.push(`  - [Part ${xw+1}${ww.label?`: ${ww.label}`:""}](${this.url(ww.path)})`)
                                  }))
                                }
                              }
                              return dw.push("", "## Optional", "", `- [Every page in one file](${this.url(UK.g)}): About ${lK(ww.length)} tokens, for a model with a large context window.`, ""), dw.join("\n")
                            }
                            llmsFullTxt() {
                              return Ed.flatMap((ww => ww.pageIds.map((ww => this.getPage(ww).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const ww = this.llmsFullTxt(),
                                dw = this.llmsTxt(ww),
                                xw = new Map([
                                  [UK.p, dw],
                                  [UK.j, dw],
                                  [UK.g, ww]
                                ]);
                              for (const sw of this.pages) {
                                xw.set(sw.path, sw.markdown);
                                for (const ww of sw.parts) xw.set(ww.path, ww.markdown)
                              }
                              return xw
                            }
                          }

                          function lK(ww) {
                            return `${Math.max(1,Math.round(ww/4e3))}K`
                          }
                          let kK = null;

                          function QK() {
                            return kK ??= new rK(yd, iK.b), kK
                          }
                          var RK = xw(8545);
                          const zK = {
                            codeApi: {
                              name: "Code API",
                              searchPlaceholder: "Search methods, callbacks, settings and guides\u2026",
                              landingPageId: "welcome",
                              groupTitle: "Code API",
                              linkTitle: "Code API Docs",
                              inStudio: !0,
                              promptOwner: "the Bloxd Code API's",
                              promptIndex: RK.k
                            },
                            shaders: {
                              name: "Shader Packs",
                              searchPlaceholder: "Search hooks, functions, types, textures and guides\u2026",
                              landingPageId: Od,
                              groupTitle: "Shaders",
                              linkTitle: "Shader Packs",
                              inStudio: !1,
                              promptOwner: "Bloxd's shader pack docs'",
                              promptIndex: `${UK.n} lists every page of Bloxd's shader pack docs, under Shaders.`
                            }
                          };

                          function eK(ww, dw) {
                            const xw = new Set;
                            return Ed.flatMap((sw => {
                              if (sw.section === ww) return [{
                                key: sw.title,
                                title: sw.title,
                                links: sw.pageIds.map((ww => ({
                                  pageId: ww
                                })))
                              }];
                              const Kw = zK[sw.section];
                              return xw.has(sw.section) || dw && !Kw.inStudio ? [] : (xw.add(sw.section), [{
                                key: sw.section,
                                title: Kw.groupTitle,
                                links: [{
                                  pageId: Kw.landingPageId,
                                  label: Kw.linkTitle
                                }]
                              }])
                            }))
                          }
                          const GK = [RK.e, RK.m];

                          function FK(ww) {
                            return QK().getPage(ww.id).parts.length > 0 ? `Read ${UK.n}, then the parts of ${zK[ww.section].promptOwner} ${ww.title} page it lists, so I can ask questions about it.` : `Read ${iK.b}${(0,UK.x)(ww.slug)} so I can ask questions about it. ${zK[ww.section].promptIndex}`
                          }

                          function ZK(ww) {
                            let {
                              page: dw
                            } = ww;
                            const [xw, sw] = nw();
                            return (0, Dw.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, Dw.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  sw(QK().getPage(dw.id).markdown)
                                },
                                children: [(0, Dw.jsx)(tw, {
                                  name: !1 === (null === xw || void 0 === xw ? void 0 : xw.failed) ? "check" : "copy"
                                }), (0, Dw.jsx)("span", {
                                  children: xw ? xw.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), GK.map((ww => (0, Dw.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, RK.d)(ww, FK(dw)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, Dw.jsx)(tw, {
                                  name: "external-link"
                                }), (0, Dw.jsxs)("span", {
                                  children: ["Open in ", ww.name]
                                })]
                              }, ww.name)))]
                            })
                          }
                          var XK = xw(8553);

                          function BK(ww) {
                            let {
                              label: dw,
                              min: xw,
                              max: sw,
                              step: Kw,
                              low: ow,
                              high: vw,
                              onChange: Ow
                            } = ww;
                            return (0, Dw.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Dw.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Dw.jsx)("span", {
                                  children: dw
                                }), (0, Dw.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: ow === vw ? ow : `${ow}\u2013${vw}`
                                })]
                              }), (0, Dw.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, Dw.jsx)("input", {
                                  type: "range",
                                  min: xw,
                                  max: sw,
                                  step: Kw,
                                  value: Math.min(sw, ow),
                                  "aria-label": `Minimum ${dw.toLowerCase()}`,
                                  onChange: ww => {
                                    const dw = Number(ww.target.value);
                                    Ow(dw, Math.max(dw, vw))
                                  }
                                }), (0, Dw.jsx)("input", {
                                  type: "range",
                                  min: xw,
                                  max: sw,
                                  step: Kw,
                                  value: Math.min(sw, vw),
                                  "aria-label": `Maximum ${dw.toLowerCase()}`,
                                  onChange: ww => {
                                    const dw = Number(ww.target.value);
                                    Ow(Math.min(dw, ow), dw)
                                  }
                                })]
                              })]
                            })
                          }

                          function LK(ww) {
                            let {
                              label: dw,
                              min: xw,
                              max: sw,
                              step: Kw,
                              value: ow,
                              onChange: vw,
                              format: Ow = String
                            } = ww;
                            return (0, Dw.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Dw.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Dw.jsx)("span", {
                                  children: dw
                                }), (0, Dw.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: Ow(ow)
                                })]
                              }), (0, Dw.jsx)("input", {
                                type: "range",
                                min: xw,
                                max: sw,
                                step: Kw,
                                value: Math.min(sw, Math.max(xw, ow)),
                                "aria-label": dw,
                                onChange: ww => {
                                  vw(Number(ww.target.value))
                                }
                              })]
                            })
                          }

                          function gK(ww) {
                            let {
                              opts: dw,
                              onChange: xw
                            } = ww;
                            const sw = dw.colorGradients;
                            if (!ls(sw)) return (0, Dw.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Dw.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, Dw.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, Dw.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: sw.map(((ww, dw) => (0, Dw.jsx)("input", {
                                  type: "color",
                                  value: (0, XK.i)(ww.color),
                                  "aria-label": `Colour ${dw+1}`,
                                  onChange: ww => {
                                    const Kw = [...sw];
                                    Kw[dw] = {
                                      color: (0, XK.e)(ww.target.value)
                                    }, xw(Kw)
                                  }
                                }, dw)))
                              })]
                            });
                            const Kw = (ww, dw) => {
                              const Kw = [...sw];
                              Kw[ww] = dw, xw(Kw)
                            };
                            return (0, Dw.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Dw.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Dw.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, Dw.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), sw.map(((ww, dw) => {
                                var xw;
                                const sw = null !== (xw = ww.maxColor) && void 0 !== xw ? xw : ww.minColor;
                                return (0, Dw.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, Dw.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * ww.timeFraction), "%"]
                                  }), (0, Dw.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${(0,XK.i)(ww.minColor)}, ${(0,XK.i)(sw)})`
                                    }
                                  }), (0, Dw.jsx)("input", {
                                    type: "color",
                                    value: (0, XK.i)(ww.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*ww.timeFraction)}%`,
                                    onChange: xw => {
                                      Kw(dw, {
                                        ...ww,
                                        minColor: [...(0, XK.e)(xw.target.value), ww.minColor[3]]
                                      })
                                    }
                                  }), (0, Dw.jsx)("input", {
                                    type: "color",
                                    value: (0, XK.i)(sw),
                                    "aria-label": `Maximum colour at ${Math.round(100*ww.timeFraction)}%`,
                                    onChange: xw => {
                                      Kw(dw, {
                                        ...ww,
                                        maxColor: [...(0, XK.e)(xw.target.value), sw[3]]
                                      })
                                    }
                                  })]
                                }, dw)
                              }))]
                            })
                          }
                          const wo = [-.5, -.5, -.5],
                            xo = [.5, .5, .5],
                            so = [0, 1, 2, 3, 4, 5, 6, 7].map((ww => [1 & ww ? xo[0] : wo[0], 2 & ww ? xo[1] : wo[1], 4 & ww ? xo[2] : wo[2]]));class Ko {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(ww, dw, xw, sw) {
                              const Kw = Math.round(31 * dw),
                                ow = Math.round(31 * xw),
                                vw = Math.round(31 * sw),
                                Ow = `${Kw}|${ow}|${vw}`;
                              let Ww = this.tints.get(ww);
                              (!Ww || Ww.size > 2e3) && (Ww = new Map, this.tints.set(ww, Ww));
                              let Sw = Ww.get(Ow);
                              if (Sw) return Sw;
                              Sw = document.createElement("canvas"), Sw.width = ww.naturalWidth || 16, Sw.height = ww.naturalHeight || 16;
                              const Cw = Sw.getContext("2d");
                              return Cw ? (Cw.imageSmoothingEnabled = !1, Cw.drawImage(ww, 0, 0, Sw.width, Sw.height), Cw.globalCompositeOperation = "multiply", Cw.fillStyle = `rgb(${Kw/31*255}, ${ow/31*255}, ${vw/31*255})`, Cw.fillRect(0, 0, Sw.width, Sw.height), Cw.globalCompositeOperation = "destination-in", Cw.drawImage(ww, 0, 0, Sw.width, Sw.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), Ww.set(Ow, Sw), Sw
                            }
                          }

                          function oo(ww) {
                            let {
                              opts: dw,
                              textureUrl: xw,
                              burst: Kw,
                              paused: ow
                            } = ww;
                            const vw = (0, sw.useRef)(null),
                              Ow = (0, sw.useRef)(dw);
                            Ow.current = dw;
                            const Ww = (0, sw.useRef)(ow);
                            Ww.current = ow;
                            const Sw = (0, sw.useRef)(null),
                              Cw = (0, sw.useRef)(null),
                              Hw = (0, sw.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(ww) {
                                let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const xw = [-.5, -.5, -.5],
                                  sw = [.5, .5, .5];
                                let Kw = .5;
                                for (let ow = 0; ow < 40; ow++) {
                                  const ow = Qs(ww, xw, sw, dw),
                                    vw = Math.max(ow.life / 30, .001);
                                  for (; es(ow, ww.gravity, vw);) Kw = Math.max(Kw, Math.hypot(ow.pos[0], ow.pos[1], ow.pos[2]) + ow.size / 2)
                                }
                                return Kw
                              }(dw)))), [dw]),
                              bw = (0, sw.useRef)(Hw);
                            return bw.current = Hw, (0, sw.useEffect)((() => {
                              if (Sw.current = null, !xw) return;
                              const ww = new Image;
                              let dw = !1;
                              return ww.onload = () => {
                                dw || (Sw.current = ww)
                              }, ww.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${xw}`)
                              }, ww.src = xw, () => {
                                dw = !0
                              }
                            }), [xw]), (0, sw.useEffect)((() => {
                              var ww;
                              null === (ww = Cw.current) || void 0 === ww || ww.call(Cw)
                            }), [dw, Kw]), (0, sw.useEffect)((() => {
                              const ww = vw.current,
                                dw = null === ww || void 0 === ww ? void 0 : ww.getContext("2d");
                              if (!ww || !dw) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const xw = new Ko;
                              let sw = [],
                                Kw = 0,
                                ow = -.7,
                                Hw = bw.current,
                                mw = performance.now(),
                                Dw = 0,
                                Yw = !0,
                                tw = null;
                              const Mw = () => {
                                const ww = Ow.current,
                                  dw = Math.min(400, Math.max(0, Math.ceil(ww.manualEmitCount)));
                                sw = [];
                                for (let xw = 0; xw < dw; xw++) sw.push(Qs(ww, wo, xo, Math.random));
                                Kw = 0
                              };
                              Cw.current = Mw, Mw();
                              const nw = vw => {
                                Dw = requestAnimationFrame(nw);
                                const Cw = Math.min(.05, (vw - mw) / 1e3);
                                if (mw = vw, !Yw) return;
                                const Vw = window.devicePixelRatio || 1,
                                  Iw = Math.round(ww.clientWidth * Vw),
                                  Nw = Math.round(ww.clientHeight * Vw);
                                if (0 === Iw || 0 === Nw) return;
                                ww.width === Iw && ww.height === Nw || (ww.width = Iw, ww.height = Nw);
                                const Pw = Ow.current;
                                null === tw && (ow += .18 * Cw), Hw += (bw.current - Hw) * Math.min(1, 4 * Cw);
                                const yw = .6 * Cw;
                                sw = sw.filter((ww => es(ww, Pw.gravity, yw))), 0 !== sw.length || Ww.current || (Kw += Cw, Kw > .6 && Mw());
                                const Ew = function(ww, dw, xw, sw) {
                                  const Kw = 3.2 * sw,
                                    ow = .44 * Math.min(ww, dw) * Kw / sw,
                                    vw = Math.cos(xw),
                                    Ow = Math.sin(xw),
                                    Ww = Math.cos(.42),
                                    Sw = Math.sin(.42);
                                  return (xw, sw, Cw) => {
                                    const Hw = xw * Ow + Cw * vw,
                                      bw = Kw - (sw * Sw + Hw * Ww);
                                    if (bw < .05) return null;
                                    const mw = ow / bw;
                                    return {
                                      x: ww / 2 + (xw * vw - Cw * Ow) * mw,
                                      y: dw / 2 - (sw * Ww - Hw * Sw) * mw,
                                      scale: mw,
                                      depth: bw
                                    }
                                  }
                                }(Iw, Nw, ow, Hw);
                                ! function(ww, dw, xw, sw, Kw) {
                                  const ow = ww.createLinearGradient(0, 0, 0, xw);
                                  ow.addColorStop(0, "#23262d"), ow.addColorStop(1, "#16181c"), ww.globalCompositeOperation = "source-over", ww.globalAlpha = 1, ww.fillStyle = ow, ww.fillRect(0, 0, dw, xw);
                                  const vw = (dw, xw) => {
                                      const Kw = sw(dw[0], dw[1], dw[2]),
                                        ow = sw(xw[0], xw[1], xw[2]);
                                      Kw && ow && (ww.beginPath(), ww.moveTo(Kw.x, Kw.y), ww.lineTo(ow.x, ow.y), ww.stroke())
                                    },
                                    Ow = Math.ceil(Kw) + 1,
                                    Ww = wo[1];
                                  ww.lineWidth = 1, ww.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let Sw = -Ow; Sw <= Ow; Sw++) vw([Sw + .5, Ww, .5 - Ow], [Sw + .5, Ww, Ow + .5]), vw([.5 - Ow, Ww, Sw + .5], [Ow + .5, Ww, Sw + .5]);
                                  ww.strokeStyle = "rgba(255, 255, 255, 0.28)", ww.setLineDash([4, 4]);
                                  for (const Sw of so)
                                    for (const ww of so) {
                                      const dw = [0, 1, 2].filter((dw => Sw[dw] !== ww[dw]));
                                      1 === dw.length && Sw[dw[0]] < ww[dw[0]] && vw(Sw, ww)
                                    }
                                  ww.setLineDash([])
                                }(dw, Iw, Nw, Ew, Hw);
                                const fw = Sw.current,
                                  Jw = sw.map((ww => ({
                                    particle: ww,
                                    at: Ew(ww.pos[0], ww.pos[1], ww.pos[2])
                                  }))).filter((ww => null !== ww.at)).sort(((ww, dw) => dw.at.depth - ww.at.depth));
                                dw.imageSmoothingEnabled = !1;
                                for (const ww of function(ww) {
                                    switch (ww) {
                                      case As.b.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case As.b.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case As.b.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case As.b.MultiplyAdd:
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
                                  }(Pw.blendMode)) {
                                  dw.globalCompositeOperation = ww.operation;
                                  for (const {
                                      particle: sw,
                                      at: Kw
                                    }
                                    of Jw) {
                                    const [ow, vw, Ow, Ww] = zs(sw), Sw = Math.max(1, sw.size * Kw.scale);
                                    dw.globalAlpha = ww.usesAlpha ? Math.min(1, Math.max(0, Ww)) : 1, fw ? dw.drawImage(xw.get(fw, ow, vw, Ow), Kw.x - Sw / 2, Kw.y - Sw / 2, Sw, Sw) : (dw.fillStyle = `rgb(${255*ow}, ${255*vw}, ${255*Ow})`, dw.fillRect(Kw.x - Sw / 2, Kw.y - Sw / 2, Sw, Sw))
                                  }
                                }
                                dw.globalCompositeOperation = "source-over", dw.globalAlpha = 1
                              };
                              Dw = requestAnimationFrame(nw);
                              const Vw = new IntersectionObserver((ww => {
                                let [dw] = ww;
                                Yw = dw.isIntersecting
                              }));
                              Vw.observe(ww);
                              const Iw = dw => {
                                  tw = dw.clientX, ww.setPointerCapture(dw.pointerId)
                                },
                                Nw = ww => {
                                  null !== tw && (ow += .01 * (ww.clientX - tw), tw = ww.clientX)
                                },
                                Pw = () => {
                                  tw = null
                                };
                              return ww.addEventListener("pointerdown", Iw), ww.addEventListener("pointermove", Nw), ww.addEventListener("pointerup", Pw), ww.addEventListener("pointercancel", Pw), () => {
                                cancelAnimationFrame(Dw), Vw.disconnect(), Cw.current = null, ww.removeEventListener("pointerdown", Iw), ww.removeEventListener("pointermove", Nw), ww.removeEventListener("pointerup", Pw), ww.removeEventListener("pointercancel", Pw)
                              }
                            }), []), (0, Dw.jsx)("canvas", {
                              ref: vw,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${dw.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const vo = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            Oo = [{
                              mode: As.b.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: As.b.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: As.b.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: As.b.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: As.b.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            Wo = (0, sw.forwardRef)((function(ww, dw) {
                              var xw, Kw;
                              let {
                                textures: vw
                              } = ww;
                              const Ow = (0, DK.c)(),
                                Ww = (0, sw.useRef)(null),
                                [Sw, Cw] = (0, sw.useState)(qs),
                                [Hw, bw] = (0, sw.useState)("example"),
                                [mw, Yw] = (0, sw.useState)(0),
                                [Mw, nw] = (0, sw.useState)(!1),
                                Iw = ww => {
                                  const dw = "example" === ww ? qs : hs(ww);
                                  dw && (Cw(dw), bw(ww))
                                };
                              (0, sw.useImperativeHandle)(dw, (() => ({
                                preview: ww => {
                                  var dw;
                                  Iw(ww), null === (dw = Ww.current) || void 0 === dw || dw.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const Nw = ww => {
                                  Cw({
                                    ...Sw,
                                    ...ww
                                  }), bw(null)
                                },
                                Pw = function(ww, dw) {
                                  if (null !== dw) return `${Xs}    presetId: "${dw}",\n${Bs}\n})`;
                                  const xw = ww.velocityGradients.map((ww => `        {\n            timeFraction: ${Gs(ww.timeFraction)},\n            factor: ${Gs(ww.factor)},\n            factor2: ${Gs(ww.factor2)},\n        },`)),
                                    sw = [`    dir1: ${Fs(ww.dir1)},`, `    dir2: ${Fs(ww.dir2)},`, Bs, `    texture: "${ww.texture}",`, `    minLifeTime: ${Gs(ww.minLifeTime)},`, `    maxLifeTime: ${Gs(ww.maxLifeTime)},`, `    minEmitPower: ${Gs(ww.minEmitPower)},`, `    maxEmitPower: ${Gs(ww.maxEmitPower)},`, `    minSize: ${Gs(ww.minSize)},`, `    maxSize: ${Gs(ww.maxSize)},`, `    manualEmitCount: ${Gs(ww.manualEmitCount)},`, `    gravity: ${Fs(ww.gravity)},`, `    colorGradients: ${Zs(ww.colorGradients,"    ")},`, `    velocityGradients: ${xw.length>0?`[\n${xw.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${Gs(ww.blendMode)},`];
                                  return void 0 !== ww.hideDist && sw.push(`    hideDist: ${Gs(ww.hideDist)},`), `${Xs}${sw.join("\n")}\n})`
                                }(Sw, null === Hw || "example" === Hw ? null : Hw),
                                yw = vw.includes(Sw.texture) ? vw : [...vw, Sw.texture];
                              return (0, Dw.jsxs)("section", {
                                ref: Ww,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, Dw.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, Dw.jsxs)("div", {
                                    children: [(0, Dw.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, Dw.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, Dw.jsx)(Vw, {
                                    text: Pw,
                                    label: "Copy code"
                                  })]
                                }), (0, Dw.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, Dw.jsx)("button", {
                                    type: "button",
                                    className: ow()("DocsVariantChip", {
                                      Active: "example" === Hw
                                    }),
                                    onClick: () => {
                                      Iw("example")
                                    },
                                    children: "Example"
                                  }), vo.filter((ww => null !== hs(ww))).map((ww => (0, Dw.jsx)("button", {
                                    type: "button",
                                    className: ow()("DocsVariantChip", {
                                      Active: Hw === ww
                                    }),
                                    onClick: () => {
                                      Iw(ww)
                                    },
                                    children: ww
                                  }, ww))), (0, Dw.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== Hw && void 0 !== Hw ? Hw : "custom",
                                    "aria-label": "Preset",
                                    onChange: ww => {
                                      Iw(ww.target.value)
                                    },
                                    children: [(0, Dw.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === Hw && (0, Dw.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), as.e.map((ww => (0, Dw.jsx)("option", {
                                      value: ww,
                                      children: ww
                                    }, ww)))]
                                  })]
                                }), (0, Dw.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, Dw.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, Dw.jsx)(oo, {
                                      opts: Sw,
                                      textureUrl: null !== (xw = null === Ow || void 0 === Ow ? void 0 : Ow.getParticleTextureUrl(Sw.texture)) && void 0 !== xw ? xw : null,
                                      burst: mw,
                                      paused: Mw
                                    }), (0, Dw.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, Dw.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          Yw(mw + 1)
                                        },
                                        children: [(0, Dw.jsx)(tw, {
                                          name: "replay"
                                        }), (0, Dw.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, Dw.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": Mw,
                                        onClick: () => {
                                          nw(!Mw)
                                        },
                                        children: [(0, Dw.jsx)(tw, {
                                          name: Mw ? "play" : "pause"
                                        }), (0, Dw.jsx)("span", {
                                          children: Mw ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, Dw.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, Dw.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, Dw.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, Dw.jsx)("span", {
                                          children: "Texture"
                                        }), (0, Dw.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: Sw.texture
                                        })]
                                      }), (0, Dw.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: yw.map((ww => {
                                          var dw;
                                          const xw = null !== (dw = null === Ow || void 0 === Ow ? void 0 : Ow.getParticleTextureUrl(ww)) && void 0 !== dw ? dw : null;
                                          return (0, Dw.jsx)("button", {
                                            type: "button",
                                            className: ow()("DocsParticleTexture", {
                                              Active: Sw.texture === ww
                                            }),
                                            title: ww,
                                            "aria-label": ww,
                                            "aria-pressed": Sw.texture === ww,
                                            onClick: () => {
                                              Nw({
                                                texture: ww
                                              })
                                            },
                                            children: xw ? (0, Dw.jsx)("img", {
                                              src: xw,
                                              alt: ""
                                            }) : (0, Dw.jsx)(tw, {
                                              name: "image"
                                            })
                                          }, ww)
                                        }))
                                      })]
                                    }), (0, Dw.jsx)(LK, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: Sw.manualEmitCount,
                                      onChange: ww => {
                                        Nw({
                                          manualEmitCount: ww
                                        })
                                      }
                                    }), (0, Dw.jsx)(BK, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: Sw.minLifeTime,
                                      high: Sw.maxLifeTime,
                                      onChange: (ww, dw) => {
                                        Nw({
                                          minLifeTime: ww,
                                          maxLifeTime: dw
                                        })
                                      }
                                    }), (0, Dw.jsx)(BK, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: Sw.minEmitPower,
                                      high: Sw.maxEmitPower,
                                      onChange: (ww, dw) => {
                                        Nw({
                                          minEmitPower: ww,
                                          maxEmitPower: dw
                                        })
                                      }
                                    }), (0, Dw.jsx)(BK, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: Sw.minSize,
                                      high: Sw.maxSize,
                                      onChange: (ww, dw) => {
                                        Nw({
                                          minSize: ww,
                                          maxSize: dw
                                        })
                                      }
                                    }), (0, Dw.jsx)(LK, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (Kw = Sw.gravity[1]) && void 0 !== Kw ? Kw : 0,
                                      onChange: ww => {
                                        var dw, xw;
                                        Nw({
                                          gravity: [null !== (dw = Sw.gravity[0]) && void 0 !== dw ? dw : 0, ww, null !== (xw = Sw.gravity[2]) && void 0 !== xw ? xw : 0]
                                        })
                                      }
                                    }), (0, Dw.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, Dw.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, Dw.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, Dw.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: Sw.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: ww => {
                                          Nw({
                                            blendMode: Number(ww.target.value)
                                          })
                                        },
                                        children: Oo.map((ww => {
                                          let {
                                            mode: dw,
                                            label: xw
                                          } = ww;
                                          return (0, Dw.jsx)("option", {
                                            value: dw,
                                            children: xw
                                          }, dw)
                                        }))
                                      })]
                                    }), (0, Dw.jsx)(gK, {
                                      opts: Sw,
                                      onChange: ww => {
                                        Nw({
                                          colorGradients: ww
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, Dw.jsx)(iw, {
                                  code: Pw,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var So = xw(8562),
                            Co = xw(2797);

                          function Ho(ww, dw) {
                            return ww ? So.b.includes(dw) ? ww.getIngameIconUrl(dw) : ww.getItemIconUrl(dw) : null
                          }

                          function bo(ww) {
                            var dw, xw, sw;
                            let {
                              part: Kw,
                              assets: vw
                            } = ww;
                            const Ow = Ho(vw, Kw.icon),
                              Ww = null !== (dw = null === (xw = Kw.style) || void 0 === xw ? void 0 : xw.fontSize) && void 0 !== dw ? dw : "1.8em",
                              Sw = (0, Ux.Oc)(Kw.style);
                            return (0, Dw.jsxs)("span", {
                              className: ow()("DocsBloxdTextIcon", {
                                Missing: !Ow
                              }),
                              style: {
                                width: Ww,
                                height: Ww,
                                opacity: null === (sw = Kw.style) || void 0 === sw ? void 0 : sw.opacity
                              },
                              title: Ow ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [Ow && Sw && (0, Dw.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: Sw,
                                  maskImage: `url("${Ow}")`,
                                  WebkitMaskImage: `url("${Ow}")`
                                }
                              }), Ow ? (0, Dw.jsx)("img", {
                                src: Ow,
                                alt: "",
                                className: ow()({
                                  Tinted: Sw
                                })
                              }) : (0, Dw.jsx)(tw, {
                                name: "image"
                              })]
                            })
                          }

                          function mo(ww) {
                            let {
                              parts: dw,
                              className: xw
                            } = ww;
                            const sw = (0, DK.c)(),
                              Kw = [];
                            let vw = [];
                            const Ow = ww => {
                              vw.length > 0 && (Kw.push((0, Dw.jsx)(Co.c, {
                                text: vw
                              }, `run-${ww}`)), vw = [])
                            };
                            return dw.forEach(((ww, dw) => {
                              "icon" !== hx(ww) || ax(ww.icon) ? vw.push(ww) : (Ow(dw), Kw.push((0, Dw.jsx)(bo, {
                                part: ww,
                                assets: sw
                              }, `icon-${dw}`)))
                            })), Ow(dw.length), (0, Dw.jsx)("div", {
                              className: ow()("DocsStyledTextPreview", xw),
                              children: Kw
                            })
                          }
                          const Do = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let Yo = null;

                          function to(ww) {
                            if (Yo ??= document.createElement("canvas").getContext("2d"), !Yo) return "#000000";
                            Yo.fillStyle = "#000000", Yo.fillStyle = ww;
                            const dw = Yo.fillStyle;
                            return dw.startsWith("#") ? dw : "#000000"
                          }

                          function co(ww) {
                            let {
                              value: dw,
                              label: xw,
                              onChange: sw
                            } = ww;
                            return (0, Dw.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, Dw.jsx)("input", {
                                type: "color",
                                value: to(dw),
                                "aria-label": `${xw} picker`,
                                onChange: ww => {
                                  sw(ww.target.value)
                                }
                              }), (0, Dw.jsx)("input", {
                                type: "text",
                                value: dw,
                                placeholder: "#ffb914 or gold",
                                "aria-label": xw,
                                spellCheck: !1,
                                onChange: ww => {
                                  sw(ww.target.value)
                                }
                              })]
                            })
                          }

                          function Mo(ww) {
                            let {
                              value: dw,
                              fontAwesomeIcons: xw,
                              onChange: Kw
                            } = ww;
                            const vw = (0, DK.c)(),
                              [Ow, Ww] = (0, sw.useState)(ax(dw) ? "fontAwesome" : "bloxd"),
                              [Sw, Cw] = (0, sw.useState)(""),
                              Hw = Sw.trim().toLowerCase(),
                              bw = "bloxd" === Ow ? So.b : xw,
                              mw = Hw ? bw.filter((ww => ww.toLowerCase().includes(Hw))) : bw;
                            return (0, Dw.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, Dw.jsx)("input", {
                                type: "text",
                                value: dw,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: ww => {
                                  Kw(ww.target.value)
                                }
                              }), (0, Dw.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, Dw.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((ww => (0, Dw.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": Ow === ww,
                                    className: ow()("DocsVariantChip", {
                                      Active: Ow === ww
                                    }),
                                    onClick: () => {
                                      Ww(ww)
                                    },
                                    children: "bloxd" === ww ? `Bloxd icons (${So.b.length})` : `Font Awesome (${xw.length})`
                                  }, ww))), (0, Dw.jsx)("input", {
                                    type: "search",
                                    value: Sw,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: ww => {
                                      Cw(ww.target.value)
                                    }
                                  })
                                ]
                              }), (0, Dw.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [mw.map((ww => {
                                  const xw = "bloxd" === Ow ? Ho(vw, ww) : null;
                                  return (0, Dw.jsx)("button", {
                                    type: "button",
                                    title: ww,
                                    "aria-label": ww,
                                    "aria-pressed": ww === dw,
                                    className: ow()("DocsIconPickerOption", {
                                      Active: ww === dw
                                    }),
                                    onClick: () => {
                                      Kw(ww)
                                    },
                                    children: "fontAwesome" === Ow ? (0, Dw.jsx)(Ds.b, {
                                      name: ww
                                    }) : xw ? (0, Dw.jsx)("img", {
                                      src: xw,
                                      alt: ""
                                    }) : (0, Dw.jsx)(tw, {
                                      name: "image"
                                    })
                                  }, ww)
                                })), 0 === mw.length && (0, Dw.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", Sw, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function no(ww) {
                            let {
                              property: dw,
                              value: xw,
                              fontAwesomeIcons: sw,
                              onChange: Kw
                            } = ww;
                            const {
                              field: ow,
                              label: vw
                            } = dw, Ow = ww => "" !== ww || dw.isRequired ? ww : void 0;
                            switch (ow.kind) {
                              case "text":
                                return ow.multiline ? (0, Dw.jsx)("textarea", {
                                  value: String(null !== xw && void 0 !== xw ? xw : ""),
                                  rows: 2,
                                  "aria-label": vw,
                                  onChange: ww => {
                                    Kw(ww.target.value)
                                  }
                                }) : (0, Dw.jsx)("input", {
                                  type: "text",
                                  value: String(null !== xw && void 0 !== xw ? xw : ""),
                                  "aria-label": vw,
                                  onChange: ww => {
                                    Kw(Ow(ww.target.value))
                                  }
                                });
                              case "size":
                                return (0, Dw.jsx)("input", {
                                  type: "text",
                                  value: String(null !== xw && void 0 !== xw ? xw : ""),
                                  placeholder: dw.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": vw,
                                  spellCheck: !1,
                                  onChange: ww => {
                                    Kw(Ow(ww.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, Dw.jsx)(co, {
                                  value: String(null !== xw && void 0 !== xw ? xw : ""),
                                  label: vw,
                                  onChange: ww => {
                                    Kw(Ow(ww))
                                  }
                                });
                              case "colours": {
                                const ww = Array.isArray(xw) ? xw : [],
                                  dw = ww => {
                                    Kw(ww.length > 0 ? ww : void 0)
                                  };
                                return (0, Dw.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [ww.map(((xw, sw) => (0, Dw.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, Dw.jsx)(co, {
                                      value: xw,
                                      label: `${vw} ${sw+1}`,
                                      onChange: xw => {
                                        dw(ww.map(((ww, dw) => dw === sw ? xw : ww)))
                                      }
                                    }), (0, Dw.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${sw+1}`,
                                      onClick: () => {
                                        dw(ww.filter(((ww, dw) => dw !== sw)))
                                      },
                                      children: (0, Dw.jsx)(tw, {
                                        name: "cross"
                                      })
                                    })]
                                  }, sw))), (0, Dw.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var xw;
                                      dw([...ww, null !== (xw = ww.at(-1)) && void 0 !== xw ? xw : "#ffffff"])
                                    },
                                    children: [(0, Dw.jsx)(tw, {
                                      name: "plus"
                                    }), 0 === ww.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var Ww;
                                const ww = "number" === typeof xw ? xw : Number(null !== (Ww = dw.defaultText) && void 0 !== Ww ? Ww : 0);
                                return (0, Dw.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, Dw.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: ww,
                                    "aria-label": vw,
                                    onChange: ww => {
                                      Kw(Number(ww.target.value))
                                    }
                                  }), (0, Dw.jsx)("output", {
                                    children: ww.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, Dw.jsxs)("select", {
                                  value: String(null !== xw && void 0 !== xw ? xw : ""),
                                  "aria-label": vw,
                                  onChange: ww => {
                                    Kw(Ow(ww.target.value))
                                  },
                                  children: [!dw.isRequired && (0, Dw.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", dw.defaultText, ")"]
                                  }), ow.options.map((ww => (0, Dw.jsx)("option", {
                                    value: ww,
                                    children: ww
                                  }, ww)))]
                                });
                              case "icon":
                                return (0, Dw.jsx)(Mo, {
                                  value: String(null !== xw && void 0 !== xw ? xw : ""),
                                  fontAwesomeIcons: sw,
                                  onChange: Kw
                                })
                            }
                          }

                          function Vo(ww) {
                            let dw;
                            try {
                              dw = JSON.parse(ww)
                            } catch (xw) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${xw.message}`
                              }
                            }
                            return Xx(dw) ? {
                              part: dw,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function Io(ww) {
                            let {
                              parts: dw,
                              index: xw,
                              fontAwesomeIcons: Kw,
                              onChange: ow,
                              eT: vw,
                              onClose: Ow
                            } = ww;
                            const Ww = (0, sw.useContext)(Wx),
                              Cw = (0, sw.useRef)(null),
                              Hw = dw[xw],
                              bw = hx(Hw),
                              [mw, Yw] = (0, sw.useState)((() => JSON.stringify(Hw, null, 2))),
                              Mw = (0, sw.useMemo)((() => "other" === bw ? Vo(mw).error : null), [bw, mw]);
                            (0, sw.useEffect)((() => {
                              var ww;
                              null === (ww = Cw.current) || void 0 === ww || ww.focus()
                            }), []);
                            const nw = (0, Dw.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: ww => {
                                ww.target === ww.currentTarget && Ow()
                              },
                              children: (0, Dw.jsxs)("div", {
                                ref: Cw,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${xw+1}: ${Ax[bw]}`,
                                tabIndex: -1,
                                onKeyDown: ww => {
                                  "Escape" === ww.key ? (ww.stopPropagation(), Ow()) : "Tab" === ww.key && Cw.current && function(ww, dw) {
                                    const xw = Array.from(ww.querySelectorAll(Kx.c)),
                                      sw = xw[0],
                                      Kw = xw.at(-1);
                                    if (!sw || !Kw) return;
                                    const ow = document.activeElement;
                                    !dw.shiftKey || ow !== sw && ow !== ww ? dw.shiftKey || ow !== Kw || (dw.preventDefault(), sw.focus()) : (dw.preventDefault(), Kw.focus())
                                  }(Cw.current, ww)
                                },
                                children: [(0, Dw.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, Dw.jsxs)("div", {
                                    children: [(0, Dw.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", xw + 1]
                                    }), (0, Dw.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: Ax[bw]
                                    })]
                                  }), (0, Dw.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: Ow,
                                    children: (0, Dw.jsx)(tw, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, Dw.jsx)(mo, {
                                  parts: dw,
                                  className: "DocsTextDialogPreview"
                                }), (0, Dw.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === bw ? (0, Dw.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, Dw.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, Dw.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: mw,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: ww => {
                                        Yw(ww.target.value);
                                        const dw = Vo(ww.target.value);
                                        null !== dw.part && ow(dw.part)
                                      }
                                    }), Mw && (0, Dw.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: Mw
                                    })]
                                  }) : ux[bw].map((ww => {
                                    const dw = lx(Hw, ww.path),
                                      xw = ww.isRequired ? JSON.stringify(Qx(Hw, ww.path)) === JSON.stringify(Hw) : void 0 === dw;
                                    return (0, Dw.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, Dw.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, Dw.jsx)("span", {
                                          children: ww.label
                                        }), (0, Dw.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: xw,
                                          "aria-label": `Reset ${ww.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            ow(Qx(Hw, ww.path))
                                          },
                                          children: [(0, Dw.jsx)(tw, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, Dw.jsx)(no, {
                                        property: ww,
                                        value: dw,
                                        fontAwesomeIcons: Kw,
                                        onChange: dw => {
                                          ow(kx(Hw, ww.path, dw))
                                        }
                                      }), !ww.isRequired && (0, Dw.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", ww.defaultText]
                                      })]
                                    }, ww.path.join("."))
                                  }))
                                }), (0, Dw.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, Dw.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: vw,
                                    children: [(0, Dw.jsx)(tw, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, Dw.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: Ow,
                                    children: "Done"
                                  })]
                                }), (0, Dw.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: Do.map((ww => (0, Dw.jsx)("option", {
                                    value: ww
                                  }, ww)))
                                })]
                              })
                            });
                            return Ww ? (0, Sw.createPortal)(nw, Ww) : nw
                          }
                          const No = [{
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
                            Po = Object.keys(jx);

                          function yo(ww) {
                            let {
                              fontAwesomeIcons: dw
                            } = ww;
                            const [xw, Kw] = (0, sw.useState)(No[0].parts), [vw, Ow] = (0, sw.useState)((() => Gx(No[0].parts))), [Ww, Sw] = (0, sw.useState)(null), [Cw, Hw] = (0, sw.useState)(!1), [bw, mw] = (0, sw.useState)(null), [Yw, Mw] = (0, sw.useState)(!1), [nw, Vw] = (0, sw.useState)(null), Iw = (0, sw.useRef)(null), Nw = Gx(xw);
                            (0, sw.useLayoutEffect)((() => {
                              var ww;
                              if (!nw) return;
                              const dw = ww => {
                                  var dw;
                                  return null === (dw = Iw.current) || void 0 === dw ? void 0 : dw.querySelector(`[data-focus-key="${ww}"]`)
                                },
                                xw = dw(nw.key);
                              null === (ww = xw && !xw.disabled ? xw : dw(nw.fallback)) || void 0 === ww || ww.focus(), Vw(null)
                            }), [nw]);
                            const Pw = ww => {
                                Kw(ww), Ow(Gx(ww)), Sw(null)
                              },
                              yw = ww => {
                                Pw(xw.filter(((dw, xw) => xw !== ww))), Vw({
                                  key: `edit-${Math.min(ww,xw.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              Ew = (ww, dw) => {
                                const sw = [...xw],
                                  [Kw] = sw.splice(ww, 1);
                                sw.splice(ww + dw, 0, Kw), Pw(sw);
                                Vw({
                                  key: `${dw<0?"up":"down"}-${ww+dw}`,
                                  fallback: `edit-${ww+dw}`
                                })
                              };
                            return (0, Dw.jsxs)("section", {
                              ref: Iw,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, Dw.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, Dw.jsxs)("div", {
                                  children: [(0, Dw.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, Dw.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, Dw.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: No.map((ww => (0, Dw.jsx)("button", {
                                  type: "button",
                                  className: ow()("DocsVariantChip", {
                                    Active: Nw === Gx(ww.parts)
                                  }),
                                  onClick: () => {
                                    Pw(ww.parts)
                                  },
                                  children: ww.label
                                }, ww.label)))
                              }), (0, Dw.jsx)(mo, {
                                parts: xw,
                                className: "DocsTextEditorPreview"
                              }), (0, Dw.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, Dw.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, Dw.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, Dw.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [xw.map(((ww, dw) => {
                                      const sw = hx(ww);
                                      return (0, Dw.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, Dw.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${dw}`,
                                          "aria-label": `Edit part ${dw+1}, ${Ax[sw]}`,
                                          onClick: () => {
                                            mw(dw)
                                          },
                                          children: [(0, Dw.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: Ax[sw]
                                          }), (0, Dw.jsx)(mo, {
                                            parts: [ww],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== sw && (0, Dw.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: Rx(ww)
                                          })]
                                        }), (0, Dw.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, Dw.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${dw+1} up`,
                                            "data-focus-key": `up-${dw}`,
                                            disabled: 0 === dw,
                                            onClick: () => {
                                              Ew(dw, -1)
                                            },
                                            children: (0, Dw.jsx)(tw, {
                                              name: "chevron-up"
                                            })
                                          }), (0, Dw.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${dw+1} down`,
                                            "data-focus-key": `down-${dw}`,
                                            disabled: dw === xw.length - 1,
                                            onClick: () => {
                                              Ew(dw, 1)
                                            },
                                            children: (0, Dw.jsx)(tw, {
                                              name: "chevron-down"
                                            })
                                          }), (0, Dw.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${dw+1}`,
                                            onClick: () => {
                                              yw(dw)
                                            },
                                            children: (0, Dw.jsx)(tw, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, dw)
                                    })), 0 === xw.length && (0, Dw.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, Dw.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: ww => {
                                      "Escape" === ww.key && Yw && (ww.stopPropagation(), Mw(!1), Vw({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, Dw.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": Yw,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        Mw(!Yw)
                                      },
                                      children: [(0, Dw.jsx)(tw, {
                                        name: "plus"
                                      }), "Add a part", (0, Dw.jsx)(tw, {
                                        name: Yw ? "chevron-up" : "chevron-down"
                                      })]
                                    }), Yw && (0, Dw.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: Po.map((ww => (0, Dw.jsx)("li", {
                                        children: (0, Dw.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (ww => {
                                              Pw([...xw, jx[ww]]), Mw(!1), mw(xw.length)
                                            })(ww)
                                          },
                                          children: Ax[ww]
                                        })
                                      }, ww)))
                                    })]
                                  })]
                                }), (0, Dw.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, Dw.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, Dw.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": Cw,
                                      onClick: () => {
                                        Hw(!Cw)
                                      },
                                      children: [(0, Dw.jsx)(tw, {
                                        name: Cw ? "check" : "pencil"
                                      }), Cw ? "Done" : "Edit"]
                                    })]
                                  }), Cw ? (0, Dw.jsxs)(Dw.Fragment, {
                                    children: [(0, Dw.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: vw,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: ww => {
                                        Ow(ww.target.value);
                                        const dw = Bx(ww.target.value);
                                        Sw(dw.error), dw.parts && Kw(dw.parts)
                                      }
                                    }), Ww && (0, Dw.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: Ww
                                    })]
                                  }) : (0, Dw.jsx)(iw, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${Nw})`
                                  })]
                                })]
                              }), null !== bw && bw < xw.length && (0, Dw.jsx)(Io, {
                                parts: xw,
                                index: bw,
                                fontAwesomeIcons: dw,
                                onChange: ww => {
                                  ((ww, dw) => {
                                    Pw(xw.map(((xw, sw) => sw === ww ? dw : xw)))
                                  })(bw, ww)
                                },
                                eT: () => {
                                  yw(bw), mw(null)
                                },
                                onClose: () => {
                                  mw(null), Vw({
                                    key: `edit-${bw}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var Eo = xw(8585),
                            fo = xw(8565),
                            Jo = xw(8580),
                            po = xw(8587),
                            To = xw(7419);
                          const Uo = 40,
                            io = 800,
                            ao = 150,
                            Ao = 8e3,
                            jo = 2e3;

                          function ho(ww, dw) {
                            return 12 * Math.log2(dw / ww)
                          }

                          function qo(ww, dw) {
                            return Math.round(ww * 2 ** (dw / 12) * 10) / 10
                          }

                          function uo(ww) {
                            return `${ww} ms`
                          }

                          function ro(ww) {
                            return `${ww} st`
                          }
                          const ko = [{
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

                          function Qo(ww) {
                            let {
                              synth: dw,
                              onChange: xw
                            } = ww;
                            const sw = (0, Eo.k)(dw);
                            return (0, Dw.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, Dw.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Dw.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, Dw.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, Dw.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, Dw.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, Dw.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: Eo.e.map((ww => (0, Dw.jsx)("button", {
                                      type: "button",
                                      className: ow()("DocsVariantChip", {
                                        Active: dw.waveform === ww
                                      }),
                                      "aria-pressed": dw.waveform === ww,
                                      onClick: () => {
                                        xw({
                                          waveform: ww
                                        })
                                      },
                                      children: ww
                                    }, ww)))
                                  })]
                                }), (0, Dw.jsx)(LK, {
                                  label: "Pitch",
                                  min: 0,
                                  max: ho(Uo, io),
                                  step: .1,
                                  value: ho(Uo, dw.pitchHz),
                                  format: () => `${dw.pitchHz} Hz`,
                                  onChange: ww => {
                                    xw({
                                      pitchHz: qo(Uo, ww)
                                    })
                                  }
                                }), (0, Dw.jsx)(LK, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: dw.syllableMs,
                                  format: uo,
                                  onChange: ww => {
                                    xw({
                                      syllableMs: ww
                                    })
                                  }
                                }), (0, Dw.jsx)(LK, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: dw.volume,
                                  onChange: ww => {
                                    xw({
                                      volume: ww
                                    })
                                  }
                                })]
                              }), (0, Dw.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Dw.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, Dw.jsx)(LK, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: dw.durationMs,
                                  format: uo,
                                  onChange: ww => {
                                    xw({
                                      durationMs: ww
                                    })
                                  }
                                }), (0, Dw.jsx)(LK, {
                                  label: "Fade in",
                                  min: 0,
                                  max: sw.durationMs,
                                  step: 1,
                                  value: sw.attackMs,
                                  format: uo,
                                  onChange: ww => {
                                    xw({
                                      attackMs: ww
                                    })
                                  }
                                }), (0, Dw.jsx)(LK, {
                                  label: "Fade out",
                                  min: 0,
                                  max: sw.durationMs - sw.attackMs,
                                  step: 1,
                                  value: sw.releaseMs,
                                  format: uo,
                                  onChange: ww => {
                                    xw({
                                      releaseMs: ww
                                    })
                                  }
                                }), (0, Dw.jsx)(LK, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: dw.glideSemitones,
                                  format: ro,
                                  onChange: ww => {
                                    xw({
                                      glideSemitones: ww
                                    })
                                  }
                                }), (0, Dw.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, Dw.jsx)(To.e, {
                                    checked: null !== dw.lowpassHz,
                                    onChange: ww => {
                                      xw({
                                        lowpassHz: ww.target.checked ? jo : null
                                      })
                                    }
                                  }), (0, Dw.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== dw.lowpassHz && (0, Dw.jsx)(LK, {
                                  label: "Filter",
                                  min: 0,
                                  max: ho(ao, Ao),
                                  step: .1,
                                  value: ho(ao, dw.lowpassHz),
                                  format: () => `${dw.lowpassHz} Hz`,
                                  onChange: ww => {
                                    xw({
                                      lowpassHz: qo(ao, ww)
                                    })
                                  }
                                })]
                              }), (0, Dw.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Dw.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), ko.map((ww => {
                                  let {
                                    key: sw,
                                    label: Kw,
                                    max: ow
                                  } = ww;
                                  return (0, Dw.jsx)(LK, {
                                    label: Kw,
                                    min: 0,
                                    max: ow,
                                    step: .1,
                                    value: dw.intonation[sw],
                                    format: ro,
                                    onChange: ww => {
                                      xw({
                                        intonation: {
                                          ...dw.intonation,
                                          [sw]: ww
                                        }
                                      })
                                    }
                                  }, sw)
                                }))]
                              })]
                            })
                          }
                          const Ro = Object.keys(Eo.h),
                            zo = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function eo(ww) {
                            var dw;
                            const xw = JSON.stringify((0, Eo.k)(ww));
                            return null !== (dw = Ro.find((ww => JSON.stringify((0, Eo.k)(Eo.h[ww])) === xw))) && void 0 !== dw ? dw : null
                          }

                          function Go(ww) {
                            let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof ww || null === ww) return JSON.stringify(ww);
                            return `{\n${Object.entries(ww).map((ww=>{let[xw,sw]=ww;return`${dw}    ${xw}: ${Go(sw,`${dw}    `)},`})).join("\n")}\n${dw}}`
                          }

                          function Fo(ww, dw, xw) {
                            const sw = eo(ww),
                              Kw = [`    line: ${JSON.stringify(dw)},`];
                            return xw && Kw.push(`    speakerName: ${JSON.stringify(xw)},`), Kw.push("    voice,"), `const voice = ${sw?JSON.stringify(sw):Go((0,Eo.k)(ww))}\n\napi.setClientOption(playerId, "dialogue", {\n${Kw.join("\n")}\n})`
                          }
                          const Zo = 400,
                            Xo = 90;
                          let Bo = null;

                          function Lo(ww, dw, xw) {
                            return Bo ??= new AudioContext, Bo.resume(), (0, po.e)(Bo, Bo.destination, ww, dw, xw, (() => {}))
                          }

                          function go() {
                            const [ww, dw] = (0, sw.useState)(Eo.h.regular), [xw, Kw] = (0, sw.useState)(zo[0]), [vw, Ow] = (0, sw.useState)("Innkeeper"), [Ww, Sw] = (0, sw.useState)(0), Cw = OK((ww => ww.volume)), Hw = (0, sw.useRef)(null), bw = (0, sw.useRef)(0), mw = (0, sw.useRef)(0), Yw = () => {
                              var ww;
                              null === (ww = Hw.current) || void 0 === ww || ww.call(Hw), Hw.current = null
                            };
                            (0, sw.useEffect)((() => () => {
                              var ww;
                              null === (ww = Hw.current) || void 0 === ww || ww.call(Hw), window.clearTimeout(bw.current)
                            }), []);
                            const Mw = (0, sw.useMemo)((() => ({
                                line: xw,
                                speakerName: vw || void 0,
                                voice: ww
                              })), [xw, vw, ww]),
                              nw = (0, sw.useRef)(Mw);
                            nw.current = Mw;
                            const Iw = eo(ww),
                              Nw = ww => {
                                window.clearTimeout(bw.current), Yw();
                                const {
                                  plan: dw,
                                  synth: xw
                                } = (0, Jo.e)(ww);
                                xw && (Hw.current = Lo(xw, dw.blips, Cw)), Sw((ww => ww + 1))
                              },
                              Pw = Fo(ww, xw, vw);
                            return (0, Dw.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, Dw.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, Dw.jsxs)("div", {
                                  children: [(0, Dw.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, Dw.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, Dw.jsx)(Vw, {
                                  text: Pw,
                                  label: "Copy code"
                                })]
                              }), (0, Dw.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [Ro.map((ww => (0, Dw.jsx)("button", {
                                  type: "button",
                                  className: ow()("DocsVariantChip", {
                                    Active: Iw === ww
                                  }),
                                  "aria-pressed": Iw === ww,
                                  onClick: () => {
                                    (ww => {
                                      const xw = Eo.h[ww];
                                      dw(xw), Nw({
                                        ...Mw,
                                        voice: xw
                                      })
                                    })(ww)
                                  },
                                  children: ww
                                }, ww))), !Iw && (0, Dw.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, Dw.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, Dw.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, Dw.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, Dw.jsx)(fo.d, {
                                      display: Mw
                                    }, Ww)
                                  }), (0, Dw.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: ww => {
                                      ww.preventDefault(), Nw(Mw)
                                    },
                                    children: [(0, Dw.jsx)("input", {
                                      value: xw,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: ww => {
                                        Kw(ww.target.value)
                                      }
                                    }), (0, Dw.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, Dw.jsx)(tw, {
                                        name: "play"
                                      }), (0, Dw.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, Dw.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: zo.map((ww => (0, Dw.jsx)("button", {
                                      type: "button",
                                      className: ow()("DocsVariantChip", {
                                        Active: xw === ww
                                      }),
                                      onClick: () => {
                                        var dw;
                                        Kw(dw = ww), Nw({
                                          ...Mw,
                                          line: dw
                                        })
                                      },
                                      children: ww
                                    }, ww)))
                                  }), (0, Dw.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, Dw.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, Dw.jsx)("input", {
                                      value: vw,
                                      placeholder: "No name",
                                      onChange: ww => {
                                        Ow(ww.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, Dw.jsx)(Qo, {
                                  synth: ww,
                                  onChange: xw => {
                                    const sw = {
                                      ...ww,
                                      ...xw
                                    };
                                    dw(sw);
                                    const Kw = {
                                        ...Mw,
                                        voice: sw
                                      },
                                      ow = performance.now();
                                    if (ow - mw.current >= Xo) {
                                      mw.current = ow, Yw();
                                      const ww = (0, Jo.e)(Kw).plan.blips[0];
                                      ww && (Hw.current = Lo((0, Eo.k)(sw), [{
                                        ...ww,
                                        atMs: 0
                                      }], Cw))
                                    }
                                    window.clearTimeout(bw.current), bw.current = window.setTimeout((() => {
                                      Nw(nw.current)
                                    }), Zo)
                                  }
                                })]
                              }), (0, Dw.jsx)(iw, {
                                code: Pw,
                                lang: "ts"
                              })]
                            })
                          }
                          var wv = xw(8600);
                          const dv = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            xv = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            sv = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${xv}`, "g"), wv.r],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, wv.r]
                            ];

                          function Kv(ww) {
                            return `${ww.pageId}#${ww.anchor}`
                          }
                          let ov, vv, Ov;

                          function Wv(ww) {
                            const dw = (0, aw.j)(ww),
                              xw = new Set;
                            for (const [, , sw] of dw.matchAll(aw.f)) {
                              const ww = sw.startsWith("#") ? Ud(sw) : null,
                                dw = ww ? Kv({
                                  pageId: ww.page.id,
                                  anchor: ww.anchor
                                }) : null;
                              null !== dw && (ov || (ov = new Set(yd.flatMap((ww => td(ww.layout) ? pd(ww).sections.map((dw => Kv({
                                pageId: ww.id,
                                anchor: dw.heading.anchor
                              }))) : [])))), ov).has(dw) && xw.add(dw)
                            }
                            for (const [, , sw] of dw.matchAll(dv)) {
                              const ww = sx(sw);
                              ww && xw.add(Kv(ww))
                            }
                            return xw
                          }

                          function Sv(ww, dw) {
                            const xw = new Set,
                              sw = function(ww) {
                                return ww.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(ww);
                            for (const [, Kw] of sw.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) xw.add(Kw);
                            for (const [Kw, ow] of sv)
                              for (const [, ww] of(0, wv.h)(sw, Kw, ow)) dw.has(ww) && xw.add(ww);
                            return xw
                          }

                          function Cv(ww, dw, xw, sw) {
                            const Kw = ww.get(dw);
                            Kw ? !sw && Kw.some((ww => ww.pageId === xw.pageId)) || Kw.push(xw) : ww.set(dw, [xw])
                          }
                          const Hv = /^[A-Za-z_$][\w$]*$/;

                          function bv(ww) {
                            return Hv.test(ww.name) ? ww.name : "options"
                          }

                          function mv(ww, dw) {
                            const xw = ww.params.map(bv).join(", ");
                            return dw ? `${ww.name} = (${xw}) => {\n\t\n}` : `api.${ww.name}(${xw})`
                          }

                          function Dv(ww) {
                            let {
                              method: dw,
                              isCallback: xw
                            } = ww;
                            return (0, Dw.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, Dw.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [xw ? (0, Dw.jsxs)(Dw.Fragment, {
                                  children: [(0, Dw.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: dw.name
                                  }), (0, Dw.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, Dw.jsxs)(Dw.Fragment, {
                                  children: [(0, Dw.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, Dw.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: dw.name
                                  }), (0, Dw.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), dw.params.map(((ww, xw) => (0, Dw.jsxs)(sw.Fragment, {
                                  children: [xw > 0 && (0, Dw.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, Dw.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${dw.name}-${bv(ww)}`,
                                    children: ww.name
                                  })]
                                }, ww.name))), (0, Dw.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: xw ? ") => " : ")"
                                }), xw && !dw.returns && (0, Dw.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), dw.returns && dw.returns.type && (0, Dw.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!xw && (0, Dw.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, Dw.jsx)(nx, {
                                  type: dw.returns.type
                                })]
                              })]
                            })
                          }

                          function Yv(ww) {
                            let {
                              title: dw,
                              references: xw
                            } = ww;
                            const Kw = (0, sw.useContext)(vx);
                            return (0, Dw.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, Dw.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: dw
                              }), xw.map((ww => (0, Dw.jsx)(vw.c, {
                                to: jd(Kw, fd(ww.pageId), ww.anchor),
                                children: ww.label
                              }, `${ww.pageId}#${ww.anchor}`)))]
                            })
                          }

                          function tv(ww) {
                            var dw, xw;
                            let {
                              pageId: sw,
                              anchor: Kw
                            } = ww;
                            const ow = Kv({
                                pageId: sw,
                                anchor: Kw
                              }),
                              vw = null !== (dw = function() {
                                if (!Ov) {
                                  Ov = new Map;
                                  const sw = new Set(yd.filter((ww => "callbacks" === ww.layout)).flatMap((ww => pd(ww).sections.map((ww => ww.heading.text)))));
                                  for (const Kw of yd)
                                    if (("article" === Kw.layout || "snippets" === Kw.layout) && "codeApi" === Kw.section)
                                      for (const ow of (0, aw.z)(pd(Kw)))
                                        for (const {
                                            code: vw
                                          }
                                          of(0, aw.n)(ow.blocks))
                                          for (const Ow of Sv(vw, sw)) {
                                            const sw = xx().get(Ow);
                                            if (sw) {
                                              var ww, dw, xw;
                                              const vw = {
                                                pageId: Kw.id,
                                                anchor: null !== (ww = null === (dw = ow.heading) || void 0 === dw ? void 0 : dw.anchor) && void 0 !== ww ? ww : "",
                                                label: null !== (xw = Kw.navTitle) && void 0 !== xw ? xw : Kw.title
                                              };
                                              Cv(Ov, Kv(sw), vw, !1)
                                            }
                                          }
                                }
                                return Ov
                              }().get(ow)) && void 0 !== dw ? dw : [],
                              Ow = null !== (xw = function() {
                                if (!vv) {
                                  vv = new Map;
                                  const ww = fd("changelog");
                                  for (const dw of pd(ww).sections) {
                                    const xw = new Set(dw.blocks.flatMap((ww => [...Wv(ww)])));
                                    for (const sw of xw) {
                                      const xw = {
                                        pageId: ww.id,
                                        anchor: dw.heading.anchor,
                                        label: dw.heading.text
                                      };
                                      Cv(vv, sw, xw, !0)
                                    }
                                  }
                                }
                                return vv
                              }().get(ow)) && void 0 !== xw ? xw : [];
                            return 0 === vw.length && 0 === Ow.length ? null : (0, Dw.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [vw.length > 0 && (0, Dw.jsx)(Yv, {
                                title: "Used in",
                                references: vw
                              }), Ow.length > 0 && (0, Dw.jsx)(Yv, {
                                title: "Changelog",
                                references: Ow
                              })]
                            })
                          }

                          function cv(ww) {
                            let {
                              method: dw,
                              pageId: xw,
                              anchor: sw,
                              isCallback: Kw
                            } = ww;
                            const ow = Kw ? void 0 : Ld().get(dw.name),
                              vw = dw.description.length > 0 || null === ow || void 0 === ow || !ow.description ? dw.description : (0, aw.F)(ow.description);
                            return (0, Dw.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, Dw.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, Dw.jsx)(ss, {
                                  level: 2,
                                  text: dw.name,
                                  anchor: sw,
                                  className: "DocsCardTitle"
                                }), (0, Dw.jsx)(Vw, {
                                  text: mv(dw, Kw),
                                  label: Kw ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, Dw.jsx)(Dv, {
                                method: dw,
                                isCallback: Kw
                              }), ow && null !== ow.deprecation && (0, Dw.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, Dw.jsx)("strong", {
                                  children: "Deprecated"
                                }), ow.deprecation && (0, Dw.jsxs)(Dw.Fragment, {
                                  children: [": ", (0, Dw.jsx)(tx, {
                                    text: (Ow = ow.deprecation, (0, wv.B)(Ow, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, wv.n)("`\\w"), (ww => {
                                      let [dw] = ww;
                                      return xx().has(dw) ? `\`${dw}\`` : dw
                                    })))
                                  })]
                                })]
                              }), vw.length > 0 && (0, Dw.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, Dw.jsx)(Os, {
                                  blocks: vw
                                })
                              }), dw.params.length > 0 && (0, Dw.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, Dw.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, Dw.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: dw.params.map((ww => (0, Dw.jsxs)("div", {
                                    id: `${dw.name}-${bv(ww)}`,
                                    className: "DocsParam",
                                    children: [(0, Dw.jsxs)("dt", {
                                      children: [(0, Dw.jsx)("code", {
                                        className: "DocsParamName",
                                        children: ww.name
                                      }), (0, Dw.jsx)(nx, {
                                        type: ww.type
                                      })]
                                    }), ww.description && (0, Dw.jsx)("dd", {
                                      children: (0, Dw.jsx)(tx, {
                                        text: ww.description
                                      })
                                    })]
                                  }, ww.name)))
                                })]
                              }), dw.returns && (dw.returns.type || dw.returns.description.length > 0) && (0, Dw.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, Dw.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, Dw.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [dw.returns.type && (0, Dw.jsx)(nx, {
                                    type: dw.returns.type
                                  }), dw.returns.description.length > 0 && (0, Dw.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, Dw.jsx)(Os, {
                                      blocks: dw.returns.description
                                    })
                                  })]
                                })]
                              }), (0, Dw.jsx)(tv, {
                                pageId: xw,
                                anchor: sw
                              })]
                            });
                            var Ow
                          }

                          function Mv(ww) {
                            var dw;
                            return null !== ww.defaultValue && "undefined" !== ww.defaultValue ? ww.defaultValue : null !== (dw = ww.example) && void 0 !== dw ? dw : "value"
                          }

                          function nv(ww) {
                            let {
                              setting: dw,
                              pageId: xw,
                              anchor: sw,
                              setterSnippet: Kw
                            } = ww;
                            const ow = null === dw.defaultValue ? null : Hx(dw.defaultValue);
                            return (0, Dw.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, Dw.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, Dw.jsx)(ss, {
                                  level: 2,
                                  text: dw.name,
                                  anchor: sw,
                                  className: "DocsCardTitle"
                                }), (0, Dw.jsx)(Vw, {
                                  text: Kw(dw.name, Mv(dw)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, Dw.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, Dw.jsxs)("div", {
                                  children: [(0, Dw.jsx)("dt", {
                                    children: "Type"
                                  }), (0, Dw.jsx)("dd", {
                                    children: (0, Dw.jsx)(nx, {
                                      type: dw.type
                                    })
                                  })]
                                }), null !== dw.defaultValue && (0, Dw.jsxs)("div", {
                                  children: [(0, Dw.jsx)("dt", {
                                    children: "Default"
                                  }), (0, Dw.jsx)("dd", {
                                    children: (0, Dw.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [ow && (0, Dw.jsx)(bx, {
                                        colour: ow
                                      }), dw.defaultValue]
                                    })
                                  })]
                                }), null !== dw.example && (0, Dw.jsxs)("div", {
                                  children: [(0, Dw.jsx)("dt", {
                                    children: "Example"
                                  }), (0, Dw.jsx)("dd", {
                                    children: (0, Dw.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: dw.example
                                    })
                                  })]
                                })]
                              }), dw.description.length > 0 && (0, Dw.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, Dw.jsx)(Os, {
                                  blocks: dw.description
                                })
                              }), (0, Dw.jsx)(tv, {
                                pageId: xw,
                                anchor: sw
                              })]
                            })
                          }

                          function Vv(ww) {
                            let {
                              section: dw
                            } = ww;
                            return (0, Dw.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, Dw.jsx)(ss, {
                                level: 2,
                                text: dw.heading.text,
                                anchor: dw.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, Dw.jsx)("div", {
                                className: "DocsProse",
                                children: (0, Dw.jsx)(Os, {
                                  blocks: dw.blocks
                                })
                              })]
                            })
                          }

                          function Iv(ww) {
                            let {
                              section: dw
                            } = ww;
                            return (0, Dw.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, Dw.jsx)(ss, {
                                level: dw.heading.level,
                                text: dw.heading.text,
                                anchor: dw.heading.anchor
                              }), (0, Dw.jsx)(Os, {
                                blocks: dw.blocks
                              })]
                            })
                          }
                          var Nv = xw(2582);

                          function Pv(ww) {
                            let {
                              action: dw,
                              detail: xw
                            } = ww;
                            return (0, Dw.jsxs)("div", {
                              className: "DocsActionRow",
                              children: [dw, (0, Dw.jsx)("span", {
                                className: "DocsActionDetail",
                                children: xw
                              })]
                            })
                          }

                          function yv(ww) {
                            let {
                              label: dw,
                              fileName: xw,
                              detail: sw,
                              blob: Kw
                            } = ww;
                            return (0, Dw.jsx)(Pv, {
                              action: (0, Dw.jsxs)("button", {
                                type: "button",
                                className: "DocsActionButton",
                                onClick: () => {
                                  (0, Nv.e)(Kw(), xw)
                                },
                                "aria-label": `Download ${xw}`,
                                children: [(0, Dw.jsx)(tw, {
                                  name: "layers"
                                }), (0, Dw.jsx)("span", {
                                  children: dw
                                })]
                              }),
                              detail: (0, Dw.jsxs)(Dw.Fragment, {
                                children: [(0, Dw.jsx)("code", {
                                  className: "DocsInlineCode",
                                  children: xw
                                }), sw && (0, Dw.jsx)("span", {
                                  children: sw
                                })]
                              })
                            })
                          }

                          function Ev(ww) {
                            let {
                              title: dw,
                              downloads: xw
                            } = ww;
                            return (0, Dw.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, Dw.jsx)(ss, {
                                level: 2,
                                text: dw,
                                anchor: (0, aw.w)(dw)
                              }), xw.map((ww => (0, Dw.jsx)(yv, {
                                label: ww.name,
                                fileName: ww.fileName,
                                detail: ww.detail,
                                blob: ww.blob
                              }, ww.fileName)))]
                            })
                          }

                          function fv() {
                            const [ww, dw] = (0, sw.useState)(null), [Kw, ow] = (0, sw.useState)(!1);
                            return (0, sw.useEffect)((() => {
                              let ww = !1;
                              return xw.e(173).then((() => xw(43503))).then((xw => {
                                const sw = xw.getShaderKitDownloads();
                                ww || dw(sw)
                              })).catch((dw => {
                                console.error("Could not load the shader pack downloads", dw), ww || ow(!0)
                              })), () => {
                                ww = !0
                              }
                            }), []), Kw ? (0, Dw.jsx)("p", {
                              className: "DocsEmpty",
                              children: "The downloads couldn't load. Reload the page to try again."
                            }) : ww ? (0, Dw.jsxs)("div", {
                              className: "DocsSections Layout-article",
                              children: [(0, Dw.jsx)(Ev, {
                                title: "Packs",
                                downloads: ww.packs
                              }), (0, Dw.jsx)(Ev, {
                                title: "Presets",
                                downloads: ww.presets
                              }), (0, Dw.jsx)(Ev, {
                                title: "API files",
                                downloads: ww.apiFiles
                              })]
                            }) : (0, Dw.jsx)("p", {
                              className: "DocsEmpty",
                              children: "Loading the downloads\u2026"
                            })
                          }
                          var Jv = xw(7937);

                          function pv() {
                            return (0, Dw.jsx)(Pv, {
                              action: (0, Dw.jsxs)(vw.c, {
                                className: "DocsActionButton",
                                to: Jv.h,
                                children: [(0, Dw.jsx)(tw, {
                                  name: "sparkle"
                                }), (0, Dw.jsx)("span", {
                                  children: "Browse Shader Packs"
                                })]
                              }),
                              detail: "Try the packs other players have made."
                            })
                          }

                          function Tv() {
                            const ww = ew(),
                              dw = (0, DK.c)(),
                              [xw, Kw] = (0, sw.useState)(fK),
                              vw = (0, sw.useMemo)((() => ww.map((ww => ww.name))), [ww]),
                              {
                                filter: Ow,
                                setFilter: Ww,
                                targetName: Sw
                              } = EK(vw, Gw),
                              Cw = Ow.trim().toLowerCase(),
                              Hw = (0, sw.useMemo)((() => Cw ? ww.filter((ww => [ww.name, ww.file, ww.blocks].some((ww => ww.toLowerCase().includes(Cw))))) : ww), [ww, Cw]);
                            return (0, Dw.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [(0, Dw.jsx)(yv, {
                                label: "Texture list",
                                fileName: "BLOCK_TEXTURES.md",
                                detail: "Every name below, its file and its blocks, as a table",
                                blob: () => new Blob([lw], {
                                  type: "text/markdown"
                                })
                              }), (0, Dw.jsx)(ms, {
                                className: "DocsFilterBar",
                                value: Ow,
                                placeholder: `Search ${ww.length} textures or the blocks using them\u2026`,
                                label: "Search textures",
                                onChange: ww => {
                                  Ww(ww), Kw(fK)
                                },
                                count: Cw ? {
                                  visible: Hw.length,
                                  total: ww.length
                                } : null
                              }), (0, Dw.jsx)("div", {
                                className: "DocsCatalogueGrid DocsTextureGrid",
                                children: Hw.slice(0, xw).map((ww => {
                                  var xw;
                                  const sw = null !== (xw = null === dw || void 0 === dw ? void 0 : dw.getBlockTextureUrl(ww.file)) && void 0 !== xw ? xw : null;
                                  return (0, Dw.jsxs)("div", {
                                    id: Gw(ww.name),
                                    className: ow()("DocsCatalogueTile", {
                                      Linked: ww.name === Sw
                                    }),
                                    children: [(0, Dw.jsx)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: sw && (0, Dw.jsx)(pK, {
                                        src: sw
                                      })
                                    }), (0, Dw.jsxs)("span", {
                                      className: "DocsCatalogueName",
                                      title: ww.name,
                                      children: [(0, Dw.jsx)("span", {
                                        className: "DocsTexturePrefix",
                                        children: kw
                                      }), ww.name.slice(kw.length)]
                                    }), (0, Dw.jsxs)("span", {
                                      className: "DocsTextureFile",
                                      children: [ww.file, ww.frames && ` (${ww.frames})`]
                                    }), ww.blocks && (0, Dw.jsx)("span", {
                                      className: "DocsTextureBlocks",
                                      children: ww.blocks
                                    }), (0, Dw.jsx)(Vw, {
                                      text: ww.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, ww.name)
                                }))
                              }), Hw.length > xw && (0, Dw.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  Kw(Hw.length)
                                },
                                children: ["Show all ", Hw.length]
                              }), 0 === Hw.length && (0, Dw.jsx)("p", {
                                className: "DocsEmpty",
                                children: "No textures match."
                              })]
                            })
                          }

                          function Uv(ww) {
                            let {
                              section: dw,
                              query: xw
                            } = ww;
                            const {
                              intro: sw
                            } = Kd(dw);
                            return (0, Dw.jsxs)("section", {
                              className: "DocsWgslGroup",
                              children: [(0, Dw.jsxs)("div", {
                                className: "DocsProse DocsArticleSection",
                                children: [(0, Dw.jsx)(ss, {
                                  level: dw.heading.level,
                                  text: dw.heading.text,
                                  anchor: dw.heading.anchor
                                }), (!xw || od("", sw, xw)) && (0, Dw.jsx)(Os, {
                                  blocks: sw
                                })]
                              }), vd(dw, xw).map((ww => (0, Dw.jsxs)("article", {
                                className: "DocsCard DocsWgslCard",
                                children: [(0, Dw.jsx)(ss, {
                                  level: 3,
                                  text: ww.heading.text,
                                  anchor: ww.heading.anchor,
                                  className: "DocsCardTitle"
                                }), (0, Dw.jsx)("div", {
                                  className: "DocsProse DocsCardBody",
                                  children: (0, Dw.jsx)(Os, {
                                    blocks: ww.blocks
                                  })
                                })]
                              }, ww.heading.anchor)))]
                            })
                          }
                          const iv = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections",
                            wgsl: "entries"
                          };

                          function av(ww) {
                            var dw, xw;
                            return null !== (dw = null === (xw = ww.cardKind) || void 0 === xw ? void 0 : xw.many) && void 0 !== dw ? dw : iv[ww.layout]
                          }

                          function Av(ww, dw, xw) {
                            return "wgsl" !== ww.layout ? dw.length : dw.reduce(((ww, dw) => ww + vd(dw, xw).length), 0)
                          }

                          function jv(ww) {
                            let {
                              page: dw,
                              section: xw,
                              query: sw
                            } = ww;
                            if ("wgsl" === dw.layout) return (0, Dw.jsx)(Uv, {
                              section: xw,
                              query: sw
                            });
                            if ("methods" === dw.layout || "callbacks" === dw.layout) return (0, Dw.jsx)(cv, {
                              method: cs(xw),
                              pageId: dw.id,
                              anchor: xw.heading.anchor,
                              isCallback: "callbacks" === dw.layout
                            });
                            if ("settings" === dw.layout) {
                              const ww = function(ww) {
                                const dw = {
                                  name: ww.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const sw of ww.blocks) {
                                  var xw;
                                  if (ts(sw)) continue;
                                  const ww = "paragraph" === sw.kind ? sw.text.match(Ms) : null;
                                  if (!ww) {
                                    dw.description.push(sw);
                                    continue
                                  }
                                  const Kw = null !== (xw = Ys(ww[2])) && void 0 !== xw ? xw : ww[2];
                                  "Type" === ww[1] ? dw.type = Kw : "Default" === ww[1] ? dw.defaultValue = Kw : "" !== Kw && (dw.example = Kw)
                                }
                                return dw.type ? dw : null
                              }(xw);
                              if (ww) return (0, Dw.jsx)(nv, {
                                setting: ww,
                                pageId: dw.id,
                                anchor: xw.heading.anchor,
                                setterSnippet: dw.setterSnippet
                              })
                            }
                            return "snippets" === dw.layout ? (0, Dw.jsx)(Vv, {
                              section: xw
                            }) : "changelog" === dw.layout ? (0, Dw.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, Dw.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, Dw.jsx)(ss, {
                                  level: 2,
                                  text: xw.heading.text,
                                  anchor: xw.heading.anchor
                                })
                              }), (0, Dw.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, Dw.jsx)(Os, {
                                  blocks: ns(xw.blocks)
                                })
                              })]
                            }) : dw.gallery ? (0, Dw.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, Dw.jsx)(ss, {
                                level: xw.heading.level,
                                text: xw.heading.text,
                                anchor: xw.heading.anchor
                              }), (0, Dw.jsx)(NK, {
                                kind: dw.gallery,
                                content: pd(dw),
                                blocks: xw.blocks
                              })]
                            }) : (0, Dw.jsx)(Iv, {
                              section: xw
                            })
                          }

                          function hv(ww) {
                            var dw, xw, Kw;
                            let {
                              page: ow,
                              onTocChange: vw
                            } = ww;
                            const Ow = pd(ow),
                              [Ww, Sw] = (0, sw.useState)(""),
                              Cw = "article" !== ow.layout,
                              Hw = Cs(ow.gallery) ? ow.gallery : null,
                              bw = null !== Hw,
                              mw = Ww.trim().toLowerCase(),
                              Yw = (0, sw.useRef)(null),
                              tw = (0, sw.useCallback)((ww => {
                                var dw;
                                null === (dw = Yw.current) || void 0 === dw || dw.preview(ww)
                              }), []),
                              Mw = (0, sw.useMemo)((() => {
                                if (!ow.hasParticlePlayground) return [];
                                const ww = Ps(Ow.intro).find((ww => "names" === ww.kind && !ww.names.some((ww => null !== hs(ww.name)))));
                                return "names" === (null === ww || void 0 === ww ? void 0 : ww.kind) ? ww.names.map((ww => ww.name)) : []
                              }), [ow, Ow]),
                              nw = (0, sw.useMemo)((() => {
                                if (!ow.hasTextPlayground) return [];
                                const ww = Ow.sections.flatMap((ww => ww.blocks.flatMap((ww => {
                                  var dw;
                                  return (null !== (dw = Ns(ww)) && void 0 !== dw ? dw : []).flatMap((ww => ax(ww.name) ? [ww.name] : []))
                                }))));
                                return [...new Set(ww)]
                              }), [ow, Ow]),
                              Vw = (0, sw.useMemo)((() => mw ? Ow.sections.filter((ww => od(ww.heading.text, ww.blocks, mw))) : Ow.sections), [Ow, mw]),
                              Iw = (0, sw.useMemo)((() => function(ww, dw) {
                                let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
                                return ww.hasTextureCatalogue ? [] : "wgsl" === ww.layout ? dw.flatMap((ww => {
                                  const dw = vd(ww, xw).map((ww => ({
                                    anchor: ww.heading.anchor,
                                    text: ww.heading.text,
                                    level: 3
                                  })));
                                  return [{
                                    anchor: ww.heading.anchor,
                                    text: ww.heading.text,
                                    level: 2
                                  }, ...dw]
                                })) : "article" !== ww.layout ? dw.map((ww => ({
                                  anchor: ww.heading.anchor,
                                  text: ww.heading.text,
                                  level: 2
                                }))) : dw.flatMap((ww => {
                                  const dw = ww.blocks.flatMap((ww => "heading" === ww.kind && 3 === ww.level ? [{
                                    anchor: ww.anchor,
                                    text: ww.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: ww.heading.anchor,
                                    text: ww.heading.text,
                                    level: 2
                                  }, ...dw]
                                }))
                              }(ow, Vw, mw)), [ow, Vw, mw]),
                              Nw = Av(ow, Ow.sections, ""),
                              Pw = null !== (dw = ow.childPageIds) && void 0 !== dw ? dw : ow.cardPageIds;
                            return (0, sw.useEffect)((() => {
                              vw(Iw)
                            }), [Iw, vw]), (0, Dw.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, Dw.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, Dw.jsxs)("h1", {
                                  className: "DocsPageTitle",
                                  children: [Ow.title || ow.title, ow.badge && (0, Dw.jsx)(yx, {
                                    label: ow.badge.label,
                                    isTitle: !0
                                  })]
                                }), (0, Dw.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: null !== (xw = null === (Kw = ow.badge) || void 0 === Kw ? void 0 : Kw.note) && void 0 !== xw ? xw : ow.summary
                                }), (0, Dw.jsx)(ZK, {
                                  page: ow
                                }), Cw && (0, Dw.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, Dw.jsxs)("span", {
                                    children: [(0, Dw.jsx)("strong", {
                                      children: Nw
                                    }), " ", av(ow)]
                                  })
                                })]
                              }), "" === ow.slug && (0, Dw.jsx)(yK, {}), Hw && (0, Dw.jsx)(TK, {
                                kind: Hw
                              }, Hw), ow.hasParticlePlayground && (0, Dw.jsx)(Wo, {
                                ref: Yw,
                                textures: Mw
                              }), !bw && Ow.intro.length > 0 && (0, Dw.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: ow.gallery ? (0, Dw.jsx)(YK.Provider, {
                                  value: ow.hasParticlePlayground ? tw : null,
                                  children: (0, Dw.jsx)(NK, {
                                    kind: ow.gallery,
                                    content: Ow,
                                    blocks: Ow.intro
                                  })
                                }) : (0, Dw.jsx)(Os, {
                                  blocks: ns(Ow.intro)
                                })
                              }), ow.hasShaderPackBrowse && (0, Dw.jsx)(pv, {}), ow.hasTextPlayground && (0, Dw.jsx)(yo, {
                                fontAwesomeIcons: nw
                              }), ow.hasVoicePlayground && (0, Dw.jsx)(go, {}), Pw && (0, Dw.jsx)(yK, {
                                cards: Pw.map((ww => ({
                                  pageId: ww
                                }))),
                                label: ow.title
                              }), ow.hasTextureCatalogue && (0, Dw.jsx)(Tv, {}), ow.hasShaderDownloads && (0, Dw.jsx)(fv, {}), Cw && (0, Dw.jsx)(ms, {
                                className: "DocsFilterBar",
                                value: Ww,
                                placeholder: `Filter ${Nw} ${av(ow)}\u2026`,
                                label: `Filter ${av(ow)}`,
                                onChange: Sw,
                                count: mw ? {
                                  visible: Av(ow, Vw, mw),
                                  total: Nw
                                } : null
                              }), !bw && !ow.hasTextureCatalogue && (0, Dw.jsxs)("div", {
                                className: `DocsSections Layout-${ow.layout}`,
                                children: [Vw.map((ww => (0, Dw.jsx)(jv, {
                                  page: ow,
                                  section: ww,
                                  query: mw
                                }, ww.heading.anchor))), mw && 0 === Vw.length && (0, Dw.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", av(ow), " match \u201c", Ww, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const qv = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function uv(ww) {
                            let {
                              entry: dw,
                              isActive: xw,
                              onNavigate: sw,
                              label: Kw,
                              children: vw
                            } = ww;
                            return (0, Dw.jsx)("a", {
                              href: `#${dw.anchor}`,
                              "aria-label": Kw,
                              className: ow()(`Level${dw.level}`, {
                                Active: xw
                              }),
                              "aria-current": xw ? "location" : void 0,
                              onClick: ww => {
                                ww.preventDefault(), sw(dw.anchor)
                              },
                              children: vw
                            })
                          }

                          function rv(ww) {
                            let {
                              toc: dw,
                              activeAnchor: xw,
                              onNavigate: Kw
                            } = ww;
                            const vw = Math.max(0, dw.findIndex((ww => ww.anchor === xw))),
                              Ow = (0, sw.useRef)(null),
                              Ww = (0, sw.useRef)(!1);
                            (0, sw.useEffect)((() => {
                              var ww, xw;
                              const sw = null === (ww = Ow.current) || void 0 === ww ? void 0 : ww.closest(".DocsToc"),
                                Kw = null === (xw = Ow.current) || void 0 === xw ? void 0 : xw.querySelector(".DocsTimelineNotch.Active");
                              if (!sw || !Kw) return;
                              let ow = 0;
                              if (vw === dw.length - 1) ow = sw.scrollHeight;
                              else if (vw > 0) {
                                const ww = sw.getBoundingClientRect(),
                                  dw = Kw.getBoundingClientRect();
                                ow = sw.scrollTop + dw.top + dw.height / 2 - (ww.top + sw.clientHeight / 2)
                              }
                              sw.scrollTo({
                                top: ow,
                                behavior: Ww.current ? "smooth" : "auto"
                              }), Ww.current = !0
                            }), [vw, dw.length]);
                            const Sw = [];
                            return dw.forEach(((ww, dw) => {
                              var xw, sw, Kw;
                              const ow = function(ww) {
                                  const dw = ww.trim().match(qv);
                                  return dw ? {
                                    day: dw[1],
                                    month: `${dw[2]} ${dw[3]}`
                                  } : null
                                }(ww.text),
                                vw = null !== (xw = null === ow || void 0 === ow ? void 0 : ow.month) && void 0 !== xw ? xw : null;
                              null !== vw && (null === (sw = Sw.at(-1)) || void 0 === sw ? void 0 : sw.month) === vw || Sw.push({
                                month: vw,
                                entries: []
                              }), Sw.at(-1).entries.push({
                                entry: ww,
                                day: null !== (Kw = null === ow || void 0 === ow ? void 0 : ow.day) && void 0 !== Kw ? Kw : null,
                                index: dw
                              })
                            })), (0, Dw.jsx)("ol", {
                              ref: Ow,
                              className: "DocsTimeline",
                              children: Sw.map((ww => {
                                let {
                                  month: dw,
                                  entries: xw
                                } = ww;
                                return (0, Dw.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [dw && (0, Dw.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: dw
                                  }), (0, Dw.jsx)("ol", {
                                    children: xw.map((ww => {
                                      let {
                                        entry: dw,
                                        day: xw,
                                        index: sw
                                      } = ww;
                                      return (0, Dw.jsx)("li", {
                                        className: ow()("DocsTimelineNotch", {
                                          Passed: sw < vw,
                                          Active: sw === vw
                                        }),
                                        children: (0, Dw.jsx)(uv, {
                                          entry: dw,
                                          isActive: sw === vw,
                                          onNavigate: Kw,
                                          label: dw.text,
                                          children: (0, Dw.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== xw && void 0 !== xw ? xw : dw.text
                                          })
                                        })
                                      }, dw.anchor)
                                    }))
                                  })]
                                }, xw[0].entry.anchor)
                              }))
                            })
                          }

                          function lv(ww) {
                            let {
                              isChangelog: dw,
                              toc: xw,
                              activeAnchor: sw,
                              onNavigate: Kw
                            } = ww;
                            return 0 === xw.length ? null : (0, Dw.jsxs)(Dw.Fragment, {
                              children: [(0, Dw.jsx)("div", {
                                className: "DocsTocTitle",
                                children: dw ? "Updates" : "On this page"
                              }), dw ? (0, Dw.jsx)(rv, {
                                toc: xw,
                                activeAnchor: sw,
                                onNavigate: Kw
                              }) : (0, Dw.jsx)("ul", {
                                children: xw.map((ww => (0, Dw.jsx)("li", {
                                  children: (0, Dw.jsx)(uv, {
                                    entry: ww,
                                    isActive: ww.anchor === sw,
                                    onNavigate: Kw,
                                    children: ww.text.replace(/`/g, "")
                                  })
                                }, ww.anchor)))
                              })]
                            })
                          }
                          const kv = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section",
                              wgsl: "Section"
                            },
                            Qv = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            Rv = 20,
                            zv = 10,
                            ev = 40,
                            Gv = 120,
                            Fv = new Map;

                          function Zv(ww) {
                            if (ww.hasTextureCatalogue) return ew().map((dw => ({
                              page: ww,
                              anchor: Gw(dw.name),
                              title: dw.name,
                              kind: "Texture",
                              text: dw.blocks,
                              listedUnder: ww.title
                            })));
                            const dw = ww.gallery;
                            if (!dw) return [];
                            if (Cs(dw)) return function(ww) {
                              return bs(ww).entries.map((ww => ww.name))
                            }(dw).map((xw => ({
                              page: ww,
                              anchor: Es(dw, xw),
                              title: xw,
                              kind: Qv[dw],
                              text: "",
                              listedUnder: ww.title
                            })));
                            const xw = pd(ww);
                            return (0, aw.z)(xw).flatMap((sw => {
                              const Kw = sw.heading ? `${ww.title} \u203a ${sw.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : ww.title;
                              return ps(dw, xw, sw.blocks).flatMap((xw => "names" !== xw.kind ? [] : xw.names.map((sw => {
                                const ow = xw.isSongs ? "Song" : Qv[dw];
                                return {
                                  page: ww,
                                  anchor: sw.anchor,
                                  title: sw.name,
                                  kind: ow,
                                  text: "",
                                  listedUnder: Kw
                                }
                              }))))
                            }))
                          }

                          function Xv(ww) {
                            return ww.filter((ww => "paragraph" === ww.kind)).map(aw.j).join(" ").replace(/[`*]/g, "")
                          }

                          function Bv(ww) {
                            return pd(ww).sections.flatMap((dw => Kd(dw).cards.map((dw => {
                              var xw, sw;
                              return {
                                page: ww,
                                anchor: dw.heading.anchor,
                                title: dw.heading.text,
                                kind: null !== (xw = null === (sw = ww.cardKind) || void 0 === sw ? void 0 : sw.one) && void 0 !== xw ? xw : "Section",
                                text: Xv(dw.blocks)
                              }
                            }))))
                          }

                          function Lv(ww, dw, xw) {
                            const sw = ww.title.toLowerCase();
                            let Kw = 0;
                            if (sw === dw) Kw = 100;
                            else if (sw.startsWith(dw)) Kw = 80;
                            else if (sw.includes(dw)) Kw = 60;
                            else if (xw.every((ww => sw.includes(ww)))) Kw = 45;
                            else {
                              if (!ww.text.toLowerCase().includes(dw)) return 0;
                              Kw = 20
                            }
                            return Kw - Math.min(sw.length / 10, 9) + ("Page" === ww.kind ? 8 : "Method" === ww.kind ? 3 : 0) - (ww.listedUnder ? Rv : 0)
                          }

                          function gv(ww, dw) {
                            const xw = ww.toLowerCase().indexOf(dw),
                              sw = Math.max(0, xw - Gv / 3);
                            return `${sw>0?"\u2026":""}${ww.slice(sw,sw+Gv)}${sw+Gv<ww.length?"\u2026":""}`
                          }

                          function wO(ww) {
                            let {
                              text: dw,
                              query: xw
                            } = ww;
                            const sw = xw ? dw.toLowerCase().indexOf(xw) : -1;
                            return -1 === sw ? (0, Dw.jsx)(Dw.Fragment, {
                              children: dw
                            }) : (0, Dw.jsxs)(Dw.Fragment, {
                              children: [dw.slice(0, sw), (0, Dw.jsx)("mark", {
                                children: dw.slice(sw, sw + xw.length)
                              }), dw.slice(sw + xw.length)]
                            })
                          }

                          function dO(ww) {
                            let {
                              basePath: dw,
                              section: xw,
                              onClose: Kw
                            } = ww;
                            const vw = (0, Ow.v)(),
                              [Ww, Sw] = (0, sw.useState)(""),
                              [Cw, Hw] = (0, sw.useState)(0),
                              bw = (0, sw.useRef)(null),
                              mw = (0, sw.useRef)(null),
                              Yw = Ww.trim().toLowerCase(),
                              Mw = (0, sw.useMemo)((() => {
                                const ww = function(ww) {
                                  let dw = Fv.get(ww);
                                  dw || (dw = yd.filter((dw => dw.section === ww)).flatMap((ww => {
                                    const dw = pd(ww),
                                      xw = {
                                        page: ww,
                                        anchor: "",
                                        title: ww.title,
                                        kind: "Page",
                                        text: ww.summary
                                      };
                                    if (ww.hasTextureCatalogue) return [xw, ...Zv(ww)];
                                    if ("wgsl" === ww.layout) return [xw, ...dw.sections.map((dw => ({
                                      page: ww,
                                      anchor: dw.heading.anchor,
                                      title: dw.heading.text,
                                      kind: "Section",
                                      text: ""
                                    }))), ...Bv(ww)];
                                    const sw = dw.sections.flatMap((dw => {
                                      const xw = {
                                          page: ww,
                                          anchor: dw.heading.anchor,
                                          title: dw.heading.text.replace(/`/g, ""),
                                          kind: kv[ww.layout],
                                          text: Xv(dw.blocks)
                                        },
                                        sw = dw.blocks.flatMap((dw => "article" === ww.layout && "heading" === dw.kind && 3 === dw.level ? [{
                                          page: ww,
                                          anchor: dw.anchor,
                                          title: dw.text.replace(/`/g, ""),
                                          kind: "Section",
                                          text: xw.title
                                        }] : []));
                                      return [xw, ...sw]
                                    }));
                                    return [xw, ...sw, ...Zv(ww)]
                                  })), Fv.set(ww, dw));
                                  return dw
                                }(xw);
                                if (!Yw) return ww.filter((ww => "Page" === ww.kind));
                                const dw = Yw.split(/\s+/);
                                let sw = 0;
                                return ww.map((ww => ({
                                  entry: ww,
                                  score: Lv(ww, Yw, dw)
                                }))).filter((ww => ww.score > 0)).sort(((ww, dw) => dw.score - ww.score)).filter((ww => !ww.entry.listedUnder || (sw++, sw <= zv))).slice(0, ev).map((ww => ww.entry))
                              }), [Yw, xw]);
                            (0, sw.useEffect)((() => {
                              Hw(0)
                            }), [Yw]), (0, sw.useEffect)((() => {
                              const ww = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === ww || void 0 === ww || ww.focus()
                              }
                            }), []), (0, sw.useEffect)((() => {
                              var ww, dw;
                              null === (ww = bw.current) || void 0 === ww || null === (dw = ww.querySelector(".Active")) || void 0 === dw || dw.scrollIntoView({
                                block: "nearest"
                              })
                            }), [Cw]);
                            const nw = ww => {
                              vw(jd(dw, ww.page, ww.anchor)), Kw()
                            };
                            return (0, Dw.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: ww => {
                                ww.target === ww.currentTarget && Kw()
                              },
                              children: (0, Dw.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: ww => {
                                  ww.target !== mw.current && ww.preventDefault()
                                },
                                onKeyDown: ww => {
                                  if ("Escape" === ww.key) Kw();
                                  else if ("Tab" === ww.key) {
                                    var dw;
                                    ww.preventDefault(), null === (dw = mw.current) || void 0 === dw || dw.focus()
                                  }
                                },
                                children: [(0, Dw.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, Dw.jsx)(tw, {
                                    name: "magnifying-glass"
                                  }), (0, Dw.jsx)("input", {
                                    ref: mw,
                                    autoFocus: !0,
                                    value: Ww,
                                    placeholder: zK[xw].searchPlaceholder,
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": Mw.length > 0 ? `DocsSearchResult-${Cw}` : void 0,
                                    onChange: ww => {
                                      Sw(ww.target.value)
                                    },
                                    onKeyDown: ww => {
                                      if ("ArrowDown" === ww.key || "ArrowUp" === ww.key) {
                                        ww.preventDefault();
                                        const dw = "ArrowDown" === ww.key ? 1 : -1;
                                        Hw((Cw + dw + Mw.length) % Math.max(Mw.length, 1))
                                      } else "Enter" === ww.key && Mw[Cw] && nw(Mw[Cw])
                                    }
                                  }), (0, Dw.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, Dw.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: bw,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!Yw && (0, Dw.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), Mw.map(((ww, dw) => {
                                    var xw;
                                    return (0, Dw.jsxs)("li", {
                                      id: `DocsSearchResult-${dw}`,
                                      role: "option",
                                      "aria-selected": dw === Cw,
                                      className: ow()("DocsSearchResult", {
                                        Active: dw === Cw
                                      }),
                                      onMouseMove: () => {
                                        Hw(dw)
                                      },
                                      onClick: () => {
                                        nw(ww)
                                      },
                                      children: [(0, Dw.jsx)(tw, {
                                        name: ww.page.icon
                                      }), (0, Dw.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, Dw.jsxs)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: [(0, Dw.jsx)(wO, {
                                            text: ww.title,
                                            query: Yw
                                          }), "Page" === ww.kind && ww.page.badge && (0, Dw.jsx)(yx, {
                                            label: ww.page.badge.label
                                          })]
                                        }), ww.text && (0, Dw.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, Dw.jsx)(wO, {
                                            text: gv(ww.text, Yw),
                                            query: Yw
                                          })
                                        })]
                                      }), (0, Dw.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === ww.kind ? "Page" : null !== (xw = ww.listedUnder) && void 0 !== xw ? xw : `${ww.kind} \xb7 ${ww.page.title}`
                                      })]
                                    }, `${ww.page.id}#${ww.anchor}`)
                                  })), Yw && 0 === Mw.length && (0, Dw.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", Ww, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function xO(ww, dw) {
                            if (dw < 10) return `${ww.toFixed(1)}s`;
                            const xw = Math.floor(ww);
                            return `${Math.floor(xw/60)}:${String(xw%60).padStart(2,"0")}`
                          }

                          function sO() {
                            const ww = OK((ww => ww.track)),
                              dw = OK((ww => ww.volume)),
                              [xw, Kw] = (0, sw.useState)(0),
                              vw = (0, sw.useRef)(Ls);
                            if ((0, sw.useEffect)((() => {
                                if (!ww) return;
                                if (Kw(HK()), "playing" !== ww.status) return;
                                let dw = 0;
                                const xw = () => {
                                  Kw(HK()), dw = requestAnimationFrame(xw)
                                };
                                return dw = requestAnimationFrame(xw), () => {
                                  cancelAnimationFrame(dw)
                                }
                              }), [ww]), !ww) return null;
                            const Ow = "paused" !== ww.status,
                              Ww = Math.min(xw, ww.duration);
                            return (0, Dw.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, Dw.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, Dw.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": Ow ? `Pause ${ww.name}` : `Play ${ww.name}`,
                                  onClick: CK,
                                  children: (0, Dw.jsx)(tw, {
                                    name: Ow ? "pause" : "play"
                                  })
                                }), (0, Dw.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, Dw.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, Dw.jsx)("code", {
                                      children: ww.name
                                    }), (0, Dw.jsx)("span", {
                                      children: ww.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, Dw.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, Dw.jsx)("span", {
                                      children: xO(Ww, ww.duration)
                                    }), (0, Dw.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: ww.duration || 1,
                                      step: .01,
                                      value: Ww,
                                      disabled: 0 === ww.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${xO(Ww,ww.duration)} of ${xO(ww.duration,ww.duration)}`,
                                      onChange: ww => {
                                        const dw = Number(ww.target.value);
                                        ! function(ww) {
                                          var dw;
                                          sK = ww, null === (dw = dK) || void 0 === dw || dw.seek(ww)
                                        }(dw), Kw(dw)
                                      }
                                    }), (0, Dw.jsx)("span", {
                                      children: ww.duration > 0 ? xO(ww.duration, ww.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, Dw.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, Dw.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === dw ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === dw ? bK(vw.current) : (vw.current = dw, bK(0))
                                    },
                                    children: (0, Dw.jsx)(tw, {
                                      name: "volume",
                                      className: ow()({
                                        Muted: 0 === dw
                                      })
                                    })
                                  }), (0, Dw.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: dw,
                                    "aria-label": "Volume",
                                    onChange: ww => {
                                      bK(Number(ww.target.value))
                                    }
                                  })]
                                }), (0, Dw.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var dw;
                                    null === (dw = document.querySelector(`[data-docs-track="${CSS.escape(gs(ww.name,ww.isSong))}"]`)) || void 0 === dw || dw.focus(), mK()
                                  },
                                  children: (0, Dw.jsx)(tw, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var KO = xw(30);
                          const oO = "docsTheme",
                            vO = window.matchMedia("(prefers-color-scheme: light)");

                          function OO(ww) {
                            let {
                              theme: dw,
                              onChange: xw
                            } = ww;
                            const sw = "dark" === dw ? "light" : "dark";
                            return (0, Dw.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${sw} theme`,
                              title: `Switch to ${sw} theme`,
                              onClick: () => {
                                xw(sw)
                              },
                              children: (0, Dw.jsx)(tw, {
                                name: "dark" === dw ? "moon" : "sun"
                              })
                            })
                          }
                          const WO = "https://github.com/Bloxdy/code-api",
                            SO = "https://discord.gg/playbloxd",
                            CO = 180,
                            HO = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function bO(ww) {
                            let {
                              basePath: dw,
                              activePage: xw,
                              embedded: sw,
                              onNavigate: Kw
                            } = ww;
                            return (0, Dw.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: eK(xw.section, sw).map((ww => (0, Dw.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, Dw.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: ww.title
                                }), ww.links.map((ww => {
                                  var sw;
                                  let {
                                    pageId: Ow,
                                    label: Ww
                                  } = ww;
                                  const Sw = fd(Ow);
                                  return (0, Dw.jsxs)(vw.c, {
                                    to: jd(dw, Sw),
                                    className: ow()("DocsNavLink", {
                                      Active: Sw.id === xw.id
                                    }),
                                    "aria-current": Sw.id === xw.id ? "page" : void 0,
                                    onClick: Kw,
                                    children: [(0, Dw.jsx)(tw, {
                                      name: Sw.icon
                                    }), (0, Dw.jsxs)("span", {
                                      children: [null !== (sw = null !== Ww && void 0 !== Ww ? Ww : Sw.navTitle) && void 0 !== sw ? sw : Sw.title, Sw.badge && (0, Dw.jsx)(yx, {
                                        label: Sw.badge.label
                                      })]
                                    })]
                                  }, Sw.id)
                                }))]
                              }, ww.key)))
                            })
                          }

                          function mO(ww) {
                            let {
                              basePath: dw,
                              page: xw
                            } = ww;
                            const sw = (Kw = xw.section, Ed.filter((ww => ww.section === Kw)).flatMap((ww => ww.pageIds)));
                            var Kw;
                            const ow = sw.indexOf(xw.id),
                              Ow = ow > 0 ? fd(sw[ow - 1]) : null,
                              Ww = ow < sw.length - 1 ? fd(sw[ow + 1]) : null;
                            return (0, Dw.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [Ow ? (0, Dw.jsxs)(vw.c, {
                                className: "DocsPagerLink Previous",
                                to: jd(dw, Ow),
                                children: [(0, Dw.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, Dw.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: Ow.title
                                })]
                              }) : (0, Dw.jsx)("span", {}), Ww && (0, Dw.jsxs)(vw.c, {
                                className: "DocsPagerLink Next",
                                to: jd(dw, Ww),
                                children: [(0, Dw.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, Dw.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: Ww.title
                                })]
                              })]
                            })
                          }

                          function DO(ww) {
                            let {
                              basePath: dw,
                              embedded: xw = !1
                            } = ww;
                            const {
                              pageSlug: Kw = "",
                              subPageSlug: Sw
                            } = (0, Ow.C)(), Cw = (0, Ow.s)(), Hw = (0, Ow.v)(), bw = (mw = Sw ? `${Kw}/${Sw}` : Kw, yd.find((ww => ww.slug === mw)));
                            var mw;
                            const [Yw, Mw] = function() {
                              const [ww, dw] = (0, sw.useState)((() => {
                                const ww = KO.k.getItem(oO);
                                return "dark" === ww || "light" === ww ? ww : null
                              })), [xw, Kw] = (0, sw.useState)(vO.matches ? "light" : "dark");
                              return (0, sw.useEffect)((() => {
                                const ww = () => {
                                  Kw(vO.matches ? "light" : "dark")
                                };
                                return vO.addEventListener("change", ww), () => {
                                  vO.removeEventListener("change", ww)
                                }
                              }), []), [null !== ww && void 0 !== ww ? ww : xw, ww => {
                                KO.k.setItem(oO, ww), dw(ww)
                              }]
                            }(), [nw, Vw] = (0, sw.useState)(null), [Iw, Nw] = (0, sw.useState)(!1), [Pw, yw] = (0, sw.useState)(!1), [Ew, fw] = (0, sw.useState)([]), Jw = function(ww, dw) {
                              const [xw, Kw] = (0, sw.useState)("");
                              return (0, sw.useEffect)((() => {
                                if (!dw) return;
                                let xw = 0;
                                const sw = () => {
                                    var sw, ow;
                                    xw = 0;
                                    const vw = dw.getBoundingClientRect().top + CO;
                                    let Ow = null !== (sw = null === (ow = ww[0]) || void 0 === ow ? void 0 : ow.anchor) && void 0 !== sw ? sw : "";
                                    for (const dw of ww) {
                                      const ww = document.getElementById(dw.anchor);
                                      ww && ww.getBoundingClientRect().top <= vw && (Ow = dw.anchor)
                                    }
                                    dw.scrollTop + dw.clientHeight >= dw.scrollHeight - 2 && dw.scrollTop > 0 && ww.length > 0 && (Ow = ww[ww.length - 1].anchor), Kw(Ow)
                                  },
                                  ow = () => {
                                    xw || (xw = requestAnimationFrame(sw))
                                  };
                                return sw(), dw.addEventListener("scroll", ow, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(xw), dw.removeEventListener("scroll", ow)
                                }
                              }), [ww, dw]), xw
                            }(Ew, nw), pw = "" === Kw && Cw.hash ? function(ww) {
                              const dw = (0, aw.u)(ww);
                              if (Td(fd("welcome"), dw)) return null;
                              const xw = Object.hasOwn(Ad, dw) ? Ad[dw] : null;
                              if (xw) return {
                                page: fd(xw.pageId),
                                anchor: xw.anchor
                              };
                              const sw = fd("readme");
                              return Td(sw, dw) ? {
                                page: sw,
                                anchor: dw
                              } : Ud(`#${dw}`)
                            }(Cw.hash) : null;
                            (0, sw.useEffect)((() => (Ww.c.set({
                              musicOnFromPage: !1
                            }), () => {
                              Ww.c.set({
                                musicOnFromPage: !0
                              }), mK()
                            })), []), (0, sw.useEffect)((() => {
                              const ww = ww => {
                                const dw = ww.target;
                                if (dw.closest(".DocsTextDialog")) return;
                                const xw = dw.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(dw.tagName);
                                "k" === ww.key && (ww.metaKey || ww.ctrlKey) || "/" === ww.key && !xw ? (ww.preventDefault(), yw(!0)) : "Escape" === ww.key && Nw(!1)
                              };
                              return window.addEventListener("keydown", ww), () => {
                                window.removeEventListener("keydown", ww)
                              }
                            }), []);
                            const Tw = (0, sw.useRef)(null);
                            (0, sw.useLayoutEffect)((() => {
                              var ww, dw;
                              if (!nw) return;
                              const xw = Tw.current === Cw.pathname;
                              Tw.current = Cw.pathname;
                              const sw = (0, aw.u)(Cw.hash),
                                Kw = sw ? document.getElementById(sw) : null;
                              if (null === (ww = nw.querySelector(".DocsTargeted")) || void 0 === ww || ww.classList.remove("DocsTargeted"), null === Kw || void 0 === Kw || null === (dw = Kw.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === dw || dw.classList.add("DocsTargeted"), Kw) {
                                var ow;
                                const ww = Kw.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (ow = Kw.closest(".DocsChangelogEntry")) && void 0 !== ow ? ow : Kw).scrollIntoView({
                                  block: ww ? "center" : "start",
                                  behavior: xw ? "smooth" : "auto"
                                })
                              } else xw || nw.scrollTo({
                                top: 0
                              })
                            }), [nw, Cw.pathname, Cw.hash, Cw.key]);
                            const Uw = (0, sw.useCallback)((() => {
                                Nw(!1)
                              }), []),
                              iw = (0, sw.useCallback)((ww => {
                                Hw({
                                  hash: ww
                                })
                              }), [Hw]);
                            if (pw) return (0, Dw.jsx)(Ow.e, {
                              replace: !0,
                              to: jd(dw, pw.page, pw.anchor)
                            });
                            if (!bw) return (0, Dw.jsx)(Ow.e, {
                              replace: !0,
                              to: dw
                            });
                            const Aw = xw ? "div" : "main",
                              jw = zK[bw.section];
                            return (0, Dw.jsx)(vx.Provider, {
                              value: dw,
                              children: (0, Dw.jsx)(Wx.Provider, {
                                value: nw,
                                children: (0, Dw.jsxs)("div", {
                                  ref: Vw,
                                  className: ow()("DocsSite", {
                                    Embedded: xw,
                                    NavOpen: Iw
                                  }),
                                  "data-theme": Yw,
                                  children: [(0, Dw.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, Dw.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": Iw ? "Close menu" : "Open menu",
                                      "aria-expanded": Iw,
                                      onClick: () => {
                                        Nw(!Iw)
                                      },
                                      children: (0, Dw.jsx)(tw, {
                                        name: Iw ? "cross" : "menu"
                                      })
                                    }), (0, Dw.jsxs)(vw.c, {
                                      to: jd(dw, fd(jw.landingPageId)),
                                      className: "DocsBrand",
                                      children: [(0, Dw.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, Dw.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, Dw.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: jw.name
                                      })]
                                    }), (0, Dw.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        yw(!0)
                                      },
                                      children: [(0, Dw.jsx)(tw, {
                                        name: "magnifying-glass"
                                      }), (0, Dw.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, Dw.jsxs)("kbd", {
                                        children: [HO ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, Dw.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, Dw.jsxs)("a", {
                                        href: SO,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, Dw.jsx)(tw, {
                                          name: "discord"
                                        }), (0, Dw.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), "codeApi" === bw.section && (0, Dw.jsxs)("a", {
                                        href: WO,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, Dw.jsx)(tw, {
                                          name: "external-link"
                                        }), (0, Dw.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !xw && (0, Dw.jsxs)(vw.c, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, Dw.jsx)(tw, {
                                          name: "play"
                                        }), (0, Dw.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, Dw.jsx)(OO, {
                                        theme: Yw,
                                        onChange: Mw
                                      })]
                                    })]
                                  }), (0, Dw.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, Dw.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, Dw.jsx)(bO, {
                                        basePath: dw,
                                        activePage: bw,
                                        embedded: xw,
                                        onNavigate: Uw
                                      })
                                    }), (0, Dw.jsx)("div", {
                                      className: "DocsNavScrim",
                                      "data-click-sound": "off",
                                      onClick: Uw
                                    }), (0, Dw.jsxs)(Aw, {
                                      className: "DocsMain",
                                      children: [(0, Dw.jsx)(Ox.Provider, {
                                        value: bw.section,
                                        children: (0, Dw.jsx)(hv, {
                                          page: bw,
                                          onTocChange: fw
                                        }, bw.id)
                                      }), (0, Dw.jsx)(mO, {
                                        basePath: dw,
                                        page: bw
                                      })]
                                    }), (0, Dw.jsx)("aside", {
                                      className: ow()("DocsToc", {
                                        Timeline: "changelog" === bw.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, Dw.jsx)(lv, {
                                        isChangelog: "changelog" === bw.layout,
                                        toc: Ew,
                                        activeAnchor: Jw,
                                        onNavigate: iw
                                      })
                                    })]
                                  }), (0, Dw.jsx)(sO, {}), Pw && (0, Dw.jsx)(dO, {
                                    basePath: dw,
                                    section: bw.section,
                                    onClose: () => {
                                      yw(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 8539: (ww, dw, xw) => {
                          xw.d(dw, {
                            c: () => ow
                          });
                          var sw = xw(66);
                          let Kw = null;

                          function ow() {
                            const [ww, dw] = (0, sw.useState)(null);
                            return (0, sw.useEffect)((() => {
                              let ww = !1;
                              return Kw ??= Promise.all([xw.e(102), xw.e(104), xw.e(103), xw.e(105), xw.e(101), xw.e(39), xw.e(179)]).then((() => xw(43497))), Kw.then((xw => {
                                ww || dw(xw)
                              }), (ww => {
                                console.error("Could not load the default textures", ww), Kw = null
                              })), () => {
                                ww = !0
                              }
                            }), []), ww
                          }
                        }, 8587: (ww, dw, xw) => {
                          xw.d(dw, {
                            e: () => Cw,
                            h: () => Hw
                          });
                          var sw = xw(8592),
                            Kw = xw(14);
                          const ow = .25,
                            vw = .85,
                            Ow = .02,
                            Ww = .01;

                          function Sw(ww, dw, xw, sw, Kw, ow, Ow) {
                            const {
                              waveform: Ww,
                              pitchHz: Sw,
                              attackMs: Cw,
                              releaseMs: Hw,
                              lowpassHz: bw
                            } = xw, mw = Kw + sw.durationMs / 1e3, Dw = Sw * 2 ** (sw.semitones / 12), Yw = ww.createOscillator();
                            Yw.type = Ww, Yw.frequency.setValueAtTime(Dw, Kw), Yw.frequency.exponentialRampToValueAtTime(Dw * 2 ** (sw.glideSemitones / 12), mw);
                            const tw = Kw + Math.min(Cw, sw.durationMs) / 1e3,
                              Mw = ww.createGain();
                            Mw.gain.setValueAtTime(0, Kw), Mw.gain.linearRampToValueAtTime(ow, tw), Mw.gain.linearRampToValueAtTime(ow * vw, Math.max(tw, mw - Hw / 1e3)), Mw.gain.linearRampToValueAtTime(0, mw);
                            const nw = [Yw];
                            if (null !== bw) {
                              const dw = ww.createBiquadFilter();
                              dw.type = "lowpass", dw.frequency.value = bw, nw.push(dw)
                            }
                            nw.push(Mw, dw);
                            for (let vw = 1; vw < nw.length; vw++) nw[vw - 1].connect(nw[vw]);
                            return Yw.onended = () => {
                              for (const ww of nw.slice(0, -1)) ww.disconnect();
                              Ow()
                            }, Yw.start(Kw), Yw.stop(mw), Yw
                          }

                          function Cw(ww, dw, xw, sw, Kw, vw) {
                            if (0 === sw.length) return vw(), () => {};
                            const Cw = ow * xw.volume * Kw,
                              Hw = ww.createGain();
                            Hw.connect(dw);
                            const bw = ww.currentTime + Ow,
                              mw = new Set;
                            for (const ow of sw) {
                              const dw = Sw(ww, Hw, xw, ow, bw + ow.atMs / 1e3, Cw * ow.level, (() => {
                                mw.delete(dw), 0 === mw.size && (Hw.disconnect(), vw())
                              }));
                              mw.add(dw)
                            }
                            return () => {
                              const dw = ww.currentTime;
                              Hw.gain.setTargetAtTime(0, dw, Ww);
                              for (const ww of mw) try {
                                ww.stop(dw + 5 * Ww)
                              } catch {}
                            }
                          }

                          function Hw(ww, dw) {
                            var xw;
                            const ow = sw.Howler.ctx,
                              vw = sw.Howler.masterGain;
                            if (!ow || !vw || !Kw.c.get("soundOnFromAd")) return () => {};
                            const Ow = sw.Howler;
                            return null === (xw = Ow._autoResume) || void 0 === xw || xw.call(Ow), Cw(ow, vw, ww, dw, Kw.c.get("soundVolume"), (() => {
                              var ww;
                              null === (ww = Ow._autoSuspend) || void 0 === ww || ww.call(Ow)
                            }))
                          }
                        }, 8545: (ww, dw, xw) => {
                          xw.d(dw, {
                            d: () => Ow,
                            e: () => Kw,
                            i: () => Ww,
                            k: () => vw,
                            m: () => ow
                          });
                          var sw = xw(2228);
                          const Kw = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            ow = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            vw = `${sw.n} lists every page of the Bloxd Code API docs.`;

                          function Ow(ww, dw) {
                            return `${ww.url}${encodeURIComponent(dw.toWellFormed())}`
                          }

                          function Ww(ww) {
                            const dw = Ow(Kw, ww);
                            return dw.length <= 3e4 ? {
                              url: dw,
                              sendsPrompt: !0
                            } : {
                              url: new URL(Kw.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 8553: (ww, dw, xw) => {
                          function sw(ww) {
                            return `#${[0,1,2].map((dw=>Math.round(Math.min(255,Math.max(0,ww[dw]))).toString(16).padStart(2,"0"))).join("")}`
                          }

                          function Kw(ww) {
                            return [parseInt(ww.slice(1, 3), 16), parseInt(ww.slice(3, 5), 16), parseInt(ww.slice(5, 7), 16)]
                          }
                          xw.d(dw, {
                            e: () => Kw,
                            i: () => sw
                          })
                        }, 8592: (ww, dw, xw) => {
                          xw.r(dw), xw.d(dw, {
                            Howl: () => Kw.Howl,
                            Howler: () => Kw.Howler,
                            howlerOutput: () => Ww,
                            howlerResumed: () => yw,
                            musicOutput: () => Iw,
                            readyAudioContext: () => fw,
                            resumeHowler: () => Pw,
                            whenAudioOutput: () => tw
                          });
                          var sw, Kw = xw(8597),
                            ow = xw(1195),
                            vw = xw(7824);
                          const Ow = Kw.Howler,
                            Ww = Ow;

                          function Sw() {
                            var ww, dw;
                            if (Ow.ctx || !Ow.usingWebAudio || "undefined" === typeof AudioContext || !(0, vw.m)()) return;
                            const xw = navigator.audioSession;
                            let sw;
                            "auto" === (null === xw || void 0 === xw ? void 0 : xw.type) && (xw.type = "ambient");
                            try {
                              sw = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const Kw = sw.createGain();
                            Kw.gain.setValueAtTime(Ow._muted ? 0 : null !== (ww = Ow._volume) && void 0 !== ww ? ww : 1, sw.currentTime), Kw.connect(sw.destination), Ow.ctx = sw, Ow.masterGain = Kw, null === (dw = Ow._setup) || void 0 === dw || dw.call(Ow)
                          }
                          Ow._mobileUnloaded = !0;
                          const Cw = Ow.volume.bind(Kw.Howler);
                          Ow.volume = function() {
                            return Sw(), Cw(...arguments)
                          };
                          const Hw = Ow.mute.bind(Kw.Howler);
                          Ow.mute = ww => (Sw(), Hw(ww));
                          const bw = Kw.Howl.prototype,
                            mw = bw.init;
                          bw.init = function(ww) {
                            return Sw(), mw.call(this, ww)
                          };
                          let Dw = [];
                          const Yw = Ow._setup;

                          function tw(ww) {
                            Ow.ctx && Ow.masterGain ? ww() : Dw.push(ww)
                          }

                          function Mw() {
                            for (; Ow._html5AudioPool.length < Ow.html5PoolSize;) {
                              const ww = new Audio;
                              ww._unlocked = !0, Ow._releaseHtml5Audio(ww)
                            }
                            for (const dw of Ow._howls)
                              if (!dw._webAudio)
                                for (const xw of dw._getSoundIds()) {
                                  var ww;
                                  const sw = null === (ww = dw._soundById(xw)) || void 0 === ww ? void 0 : ww._node;
                                  sw && !sw._unlocked && (sw._unlocked = !0, sw.load())
                                }
                          }
                          Ow._setup = function() {
                            if (null === Yw || void 0 === Yw || Yw.call(this), Ow.ctx && Ow.masterGain && Dw.length > 0) {
                              const dw = Dw;
                              Dw = [];
                              for (const xw of dw) try {
                                xw()
                              } catch (ww) {
                                console.error("Audio output waiter failed", ww)
                              }
                            }
                          }, (0, vw.m)() && (Ow._unlockAudio = () => {
                            const ww = Ow.ctx;
                            if (Ow._audioUnlocked || !ww) return;
                            Ow.autoUnlock = !1;
                            const dw = ww.createBuffer(1, 1, 22050);
                            Ow._scratchBuffer = dw;
                            const xw = new AbortController;
                            let sw = "afterPaint";
                            const Kw = () => {
                                var sw;
                                if (Ow._audioUnlocked) return;
                                null === (sw = Ow._autoResume) || void 0 === sw || sw.call(Ow);
                                const Kw = ww.createBufferSource();
                                Kw.buffer = dw, Kw.connect(ww.destination), Kw.start(0), ww.resume().catch((() => {})), Kw.onended = () => {
                                  Kw.disconnect(0), Ow._audioUnlocked = !0, xw.abort();
                                  for (const ww of Ow._howls) ww._emit("unlock")
                                }
                              },
                              Ww = () => {
                                Mw(), Kw()
                              },
                              Sw = dw => {
                                if (Mw(), "inTap" === sw) {
                                  if ("running" === ww.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Kw()
                                } else "afterPaint" === sw && (sw = "queued", (0, ow.d)(dw.timeStamp, (() => {
                                  sw = "inTap", Kw()
                                })))
                              };
                            for (const ow of ["touchstart", "touchend"]) document.addEventListener(ow, Ww, {
                              capture: !0,
                              signal: xw.signal
                            });
                            for (const ow of vw.c) document.addEventListener(ow, Sw, {
                              capture: !0,
                              signal: xw.signal
                            })
                          });
                          let nw = 0;
                          const Vw = null === (sw = Ow._autoSuspend) || void 0 === sw ? void 0 : sw.bind(Kw.Howler);

                          function Iw() {
                            fw();
                            const {
                              ctx: ww,
                              masterGain: dw
                            } = Ow;
                            return ww && dw ? {
                              ctx: ww,
                              destination: dw,
                              holdAwake: ww => {
                                var dw, xw;
                                (nw += ww ? 1 : -1, ww) ? null === (dw = Ow._autoResume) || void 0 === dw || dw.call(Ow): null === (xw = Ow._autoSuspend) || void 0 === xw || xw.call(Ow)
                              },
                              sleep: () => {
                                var dw;
                                if (nw > 0 || "suspending" === Ow.state || "running" !== ww.state) return;
                                Nw(), null === (dw = Ow._autoSuspend) || void 0 === dw || dw.call(Ow);
                                const xw = Ow._suspendTimer;
                                if (null === xw || void 0 === xw) return;
                                clearTimeout(xw), Ow._suspendTimer = null, Ow.state = "suspending";
                                const sw = () => {
                                  var ww, dw;
                                  (Ow.state = "suspended", Ow._resumeAfterSuspend) && (delete Ow._resumeAfterSuspend, null === (ww = Ow._autoResume) || void 0 === ww || ww.call(Ow), null === (dw = Ow._autoSuspend) || void 0 === dw || dw.call(Ow))
                                };
                                ww.suspend().then(sw, sw)
                              },
                              wake: Pw
                            } : null
                          }

                          function Nw() {
                            Ow._suspendTimer && (clearTimeout(Ow._suspendTimer), Ow._suspendTimer = null)
                          }

                          function Pw() {
                            const ww = Ow.ctx;
                            if (ww && "running" !== ww.state) {
                              if ("suspending" === Ow.state) return Ow._resumeAfterSuspend = !0, void ww.resume().catch((() => {}));
                              Nw(), ww.resume().then(Ew, (() => {}))
                            }
                          }

                          function yw() {
                            "suspending" !== Ow.state ? Ew() : Ow._resumeAfterSuspend = !0
                          }

                          function Ew() {
                            var ww;
                            Ow.state = "running";
                            for (const dw of Ow._howls) dw._emit("resume");
                            null === (ww = Ow._autoSuspend) || void 0 === ww || ww.call(Ow)
                          }

                          function fw() {
                            var ww;
                            (Ow.volume(), Ow.ctx && Ow.autoUnlock) && (null === (ww = Ow._unlockAudio) || void 0 === ww || ww.call(Ow))
                          }
                          Vw && (Ow._autoSuspend = () => nw > 0 ? Kw.Howler : Vw()), Promise.all([xw.e(265), xw.e(264)]).then((() => xw(14099))).catch((ww => {
                            console.error("Button click sound failed to load", ww)
                          }))
                        }, 8527: (ww, dw, xw) => {
                          xw.d(dw, {
                            $: () => hw,
                            A: () => Sd,
                            Ac: () => Kd,
                            Bb: () => Ww,
                            C: () => nw,
                            Db: () => jw,
                            E: () => Mw,
                            Ec: () => gw,
                            F: () => aw,
                            Fb: () => Sw,
                            Gc: () => dd,
                            I: () => Wd,
                            Ib: () => Jw,
                            Ic: () => xd,
                            Jb: () => fw,
                            Kc: () => rw,
                            Lb: () => Rw,
                            M: () => Dw,
                            Nc: () => lw,
                            P: () => uw,
                            Pb: () => ew,
                            Qc: () => vd,
                            Rb: () => Gw,
                            Sb: () => zw,
                            T: () => Od,
                            Tb: () => Fw,
                            Uc: () => Kw,
                            Wc: () => Cd,
                            X: () => tw,
                            Xb: () => od,
                            Y: () => qw,
                            Zb: () => sd,
                            b: () => Ew,
                            bb: () => vw,
                            bc: () => wd,
                            dc: () => Zw,
                            eb: () => Ow,
                            f: () => yw,
                            fc: () => Lw,
                            h: () => Nw,
                            hc: () => Xw,
                            ib: () => sw,
                            jb: () => ow,
                            k: () => Pw,
                            lc: () => pw,
                            mb: () => Aw,
                            n: () => Vw,
                            nb: () => Hd,
                            ob: () => bw,
                            oc: () => Tw,
                            p: () => Iw,
                            qc: () => Qw,
                            r: () => Yw,
                            sb: () => mw,
                            uc: () => kw,
                            v: () => iw,
                            w: () => Uw,
                            wb: () => Hw,
                            xb: () => Cw,
                            xc: () => Bw
                          });
                          const sw = 42,
                            Kw = 33.333333333333336,
                            ow = {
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
                            vw = {
                              NotYet: 0,
                              Drawn: 1,
                              Backstop: 2,
                              HeldBackstop: 3
                            },
                            Ow = {
                              NotDrawn: 0,
                              Drawn: 1,
                              Paced: 2
                            },
                            Ww = {
                              Refused: 0,
                              Drawn: 1,
                              Paced: 2,
                              NotDrawn: 3
                            },
                            Sw = {
                              AheadMask: 15,
                              Defaulted: 128,
                              LagsShift: 8,
                              CountMask: 4095
                            },
                            Cw = {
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
                            Hw = {
                              PlayerBound: 32,
                              JoinPreload: 64,
                              ProgramsAlone: 4096
                            },
                            bw = 22,
                            mw = {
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
                            Dw = {
                              Look: 0,
                              Remesh: 1,
                              CameraSet: 2,
                              Break: 3
                            },
                            Yw = {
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
                            tw = {
                              Default: 0,
                              Cell: 1,
                              Area: 2,
                              Type: 3
                            },
                            Mw = {
                              Length: 1,
                              NotFinite: 2,
                              ZeroDirection: 3,
                              OutOfRange: 4,
                              UnknownKind: 5
                            },
                            nw = {
                              SetCamDir: 1,
                              SetCameraZoom: 2,
                              PlayerZoom: 3,
                              ForcedDirection: 4,
                              ScriptedPose: 449
                            },
                            Vw = {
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
                            Iw = {
                              LabLow: 0,
                              Default: 1,
                              High: 2,
                              LowPack: 3,
                              Phone: 4,
                              PhoneLowPack: 5
                            },
                            Nw = {
                              LowPack: 0,
                              Phone: 0,
                              PhoneLowPack: 0
                            },
                            Pw = 16,
                            yw = 524288,
                            Ew = 1048576,
                            fw = 8,
                            Jw = 1,
                            pw = {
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
                            Tw = {
                              Empty: 1,
                              OldGeneration: 2,
                              Waiting: 4,
                              KeptLast: 8
                            },
                            Uw = 6,
                            iw = 1,
                            aw = {
                              SetCamDir: 0,
                              Forced: 1,
                              ScriptedTake: 2,
                              ScriptedPose: 3,
                              ScriptedRelease: 4
                            },
                            Aw = {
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
                            jw = {
                              Frame: 1,
                              Open: 2,
                              Close: 3
                            },
                            hw = {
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
                            qw = {
                              EntityInfo: 1,
                              EntityTable: 2,
                              CoreErrors: 4,
                              Other: 8,
                              NetSession: 16,
                              ItemsUi: 32,
                              PlayerHud: 64,
                              GameCalls: 128
                            },
                            uw = 4,
                            rw = 4,
                            lw = 65535,
                            kw = {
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
                            Qw = {
                              Busy: 0,
                              Range: 1,
                              OtherBody: 2,
                              TooLarge: 3,
                              Corrupt: 4,
                              Ended: 5
                            },
                            Rw = 88,
                            zw = 0,
                            ew = 24,
                            Gw = 48,
                            Fw = 80,
                            Zw = {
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
                            Xw = {
                              ToggleRecording: 0,
                              SaveClip: 1,
                              ViewerOpened: 2,
                              ViewerClosed: 3
                            },
                            Bw = {
                              Clip: 0,
                              Recording: 1,
                              Edited: 2
                            },
                            Lw = {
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
                            gw = {
                              Cleared: 0,
                              Text: 1,
                              Int: 2,
                              Double: 3
                            },
                            wd = 65535,
                            dd = {
                              FlyingText: 1,
                              PlayerKilled: 2,
                              Killfeed: 3
                            },
                            xd = {
                              None: 0,
                              Paused: 1,
                              Playing: 2,
                              Cropping: 3,
                              Loading: 4
                            },
                            sd = 2,
                            Kd = {
                              UiText: 0,
                              Environment: 6,
                              Hud: 12,
                              Count: 19
                            },
                            od = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
                            vd = {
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
                            Od = {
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
                            Wd = {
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
                            Sd = 8,
                            Cd = {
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
                            Hd = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
                        }, 8507: (ww, dw, xw) => {
                          xw.d(dw, {
                            C: () => pw,
                            F: () => Tw,
                            I: () => nw,
                            L: () => vw,
                            P: () => Ow,
                            R: () => fw,
                            e: () => Ew,
                            h: () => Iw,
                            i: () => iw,
                            j: () => Uw,
                            n: () => Mw,
                            r: () => Pw,
                            s: () => Vw,
                            v: () => Nw,
                            z: () => Jw
                          });
                          var sw = xw(8516);
                          const Kw = {
                            lockPointer: () => !1,
                            unlockPointer: () => {},
                            leaveGame: () => {}
                          };
                          let ow = Kw;

                          function vw(ww) {
                            ow = null !== ww && void 0 !== ww ? ww : Kw
                          }

                          function Ow() {
                            return ow
                          }
                          const Ww = new Set,
                            Sw = new Set;
                          let Cw = -1;
                          const Hw = new Set,
                            bw = new Set;
                          let mw = 0,
                            Dw = 0;
                          const Yw = new Set,
                            tw = new Set;

                          function Mw(ww) {
                            return Ww.add(ww), () => {
                              Ww.delete(ww)
                            }
                          }

                          function nw(ww, dw) {
                            for (const sw of Ww) try {
                              sw(ww)
                            } catch (xw) {
                              dw(xw)
                            }
                          }

                          function Vw(ww) {
                            return Sw.add(ww), () => {
                              Sw.delete(ww)
                            }
                          }

                          function Iw(ww, dw) {
                            const xw = Cw < 0 ? 0 : ww - Cw;
                            Cw = ww;
                            for (const Kw of Sw) try {
                              Kw(xw)
                            } catch (sw) {
                              dw(sw)
                            }
                          }

                          function Nw(ww) {
                            return Hw.add(ww), () => {
                              Hw.delete(ww)
                            }
                          }

                          function Pw(ww) {
                            return bw.add(ww), () => {
                              bw.delete(ww)
                            }
                          }
                          let yw = 0;

                          function Ew(ww) {
                            yw += ww
                          }

                          function fw() {
                            const ww = yw;
                            return yw = 0, ww
                          }

                          function Jw(ww) {
                            return Yw.add(ww), () => {
                              Yw.delete(ww)
                            }
                          }

                          function pw(ww) {
                            return tw.add(ww), () => {
                              tw.delete(ww)
                            }
                          }

                          function Tw() {
                            mw = 0, Dw = 0, Cw = -1
                          }

                          function Uw(ww, dw) {
                            if ("paced" === ww) return Dw += dw, null;
                            if ("drawn" !== ww && "skipped" !== ww) return null;
                            const xw = dw + Dw;
                            return Dw = 0, xw
                          }

                          function iw(ww, dw, xw, Kw) {
                            const ow = (0, sw.i)(dw),
                              vw = ww > 0 ? performance.now() : 0;
                            for (let sw = 0; sw < ww; sw++)
                              for (const ww of Yw) try {
                                ww()
                              } catch (Ow) {
                                Kw(Ow)
                              }
                            if (ww > 0 && Ew(performance.now() - vw), null !== xw) {
                              for (const ww of Hw) try {
                                ww(xw)
                              } catch (Ow) {
                                Kw(Ow)
                              }
                              mw += xw
                            }
                            if ("drawn" === dw) {
                              const ww = mw;
                              mw = 0;
                              for (const dw of bw) try {
                                dw(ww)
                              } catch (Ow) {
                                Kw(Ow)
                              }
                            }
                            for (const sw of tw) try {
                              sw(ww, ow)
                            } catch (Ow) {
                              Kw(Ow)
                            }
                          }
                        }, 8531: (ww, dw, xw) => {
                          xw.d(dw, {
                            c: () => Ww,
                            e: () => ow,
                            i: () => Ow
                          });
                          var sw = xw(4964),
                            Kw = xw(8535);

                          function ow(ww) {
                            let {
                              action: dw,
                              flags: xw
                            } = ww;
                            return "mid-fire" === dw && 0 !== (xw & sw.d.AltLeftClick)
                          }
                          const vw = new Set;

                          function Ow(ww) {
                            return vw.add(ww), () => {
                              vw.delete(ww)
                            }
                          }

                          function Ww(ww) {
                            const dw = Kw.d[255 & ww];
                            if (void 0 === dw) return;
                            const xw = ww >>> 8 & 255,
                              ow = {
                                action: dw,
                                down: 0 !== (xw & sw.d.Down),
                                flags: xw,
                                press: ww >>> 16
                              };
                            for (const sw of vw) sw(ow)
                          }
                        }, 8535: (ww, dw, xw) => {
                          xw.d(dw, {
                            d: () => Kw,
                            g: () => ow,
                            h: () => vw,
                            l: () => sw,
                            m: () => Ow
                          });
                          const sw = {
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
                            Kw = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
                            ow = {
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
                            vw = {
                              jump: [188],
                              crouch: [189],
                              SwapCameraZoom: [190],
                              Zoom: [191],
                              "primary-fire": [195],
                              "alt-fire": [196]
                            },
                            Ow = [16]
                        }, 8301: (ww, dw, xw) => {
                          xw.d(dw, {
                            d: () => Ow,
                            f: () => vw,
                            j: () => Sw
                          });
                          var sw = xw(4964),
                            Kw = xw(4968);
                          const ow = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

                          function vw(ww) {
                            return ww instanceof HTMLElement && (!!(ww.isContentEditable || ww instanceof HTMLTextAreaElement || ww instanceof HTMLSelectElement) || ww instanceof HTMLInputElement && !ow.has(ww.type))
                          }

                          function Ow(ww) {
                            let dw = null;
                            const xw = xw => {
                                const Kw = vw(xw);
                                Kw !== dw && (dw = Kw, ww(sw.i.UiCapture, sw.v.Keyboard, 0, 0, Kw ? sw.v.Keyboard : 0))
                              },
                              Kw = ww => {
                                xw(ww.target)
                              },
                              ow = ww => {
                                xw(ww.relatedTarget)
                              },
                              Ow = () => {
                                xw(document.activeElement)
                              },
                              Ww = {
                                capture: !0,
                                passive: !0
                              };
                            return document.addEventListener("focusin", Kw, Ww), document.addEventListener("focusout", ow, Ww), document.addEventListener("keydown", Ow, Ww), xw(document.activeElement), () => {
                              document.removeEventListener("focusin", Kw, Ww), document.removeEventListener("focusout", ow, Ww), document.removeEventListener("keydown", Ow, Ww)
                            }
                          }
                          const Ww = new Map;

                          function Sw(ww, dw) {
                            var xw;
                            let sw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
                            Ww.set(sw, (null !== (xw = Ww.get(sw)) && void 0 !== xw ? xw : 0) & ~ww | dw & ww);
                            let ow = 0;
                            for (const Kw of Ww.values()) ow |= Kw;
                            return (0, Kw.x)(ww, ow & ww)
                          }
                        }, 8600: (ww, dw, xw) => {
                          function sw(ww) {
                            return {
                              notAfter: ww
                            }
                          }
                          xw.d(dw, {
                            B: () => Cw,
                            F: () => Hw,
                            d: () => Ww,
                            h: () => Sw,
                            j: () => Ow,
                            n: () => sw,
                            r: () => Kw,
                            v: () => ow,
                            z: () => vw
                          });
                          const Kw = sw("\\w$."),
                            ow = sw("\\w.,");

                          function vw(ww) {
                            return dw => Ww(dw, ww)
                          }

                          function Ow(ww) {
                            return dw => !ww.test(dw.input.slice(0, dw.index))
                          }

                          function Ww(ww, dw) {
                            return ww.index > 0 && new RegExp(`[${dw}]`).test(ww.input[ww.index - 1])
                          }

                          function Sw(ww, dw, xw) {
                            return function(ww) {
                              return void 0 !== ww && "function" !== typeof ww
                            }(xw) ? function(ww, dw, xw) {
                              const sw = dw.flags.replace(/[gy]/g, ""),
                                Kw = new RegExp(`[^${xw}](?:${dw.source})`, `${sw}g`),
                                ow = [],
                                vw = xw => {
                                  const sw = xw.index + xw[0].length;
                                  return ("" === xw[0] ? bw(ww, dw, sw) : sw) - 1
                                },
                                Ow = new RegExp(`(?:${dw.source})`, `${sw}y`).exec(ww);
                              if (Ow) {
                                if (ow.push(Ow), !dw.global) return ow;
                                Kw.lastIndex = vw(Ow)
                              }
                              for (let Ww = Kw.exec(ww); Ww; Ww = Kw.exec(ww)) {
                                const xw = bw(ww, dw, Ww.index) - Ww.index;
                                if (Ww[0] = Ww[0].slice(xw), Ww.index += xw, ow.push(Ww), !dw.global) break;
                                Kw.lastIndex = vw(Ww)
                              }
                              return ow
                            }(ww, dw, xw.notAfter) : function(ww, dw, xw) {
                              const sw = new RegExp(dw.source, `${dw.flags.replace(/[gy]/g,"")}g`),
                                Kw = [];
                              for (let ow = sw.exec(ww); ow; ow = sw.exec(ww))
                                if (!xw || xw(ow)) {
                                  if (Kw.push(ow), !dw.global) break;
                                  "" === ow[0] && (sw.lastIndex = bw(ww, dw, sw.lastIndex))
                                } else sw.lastIndex = bw(ww, dw, ow.index);
                              return Kw
                            }(ww, dw, xw)
                          }

                          function Cw(ww, dw, xw, sw) {
                            let Kw = "",
                              ow = 0;
                            for (const vw of Sw(ww, dw, xw)) Kw += ww.slice(ow, vw.index) + sw(vw), ow = vw.index + vw[0].length;
                            return Kw + ww.slice(ow)
                          }

                          function Hw(ww, dw, xw) {
                            const sw = [];
                            let Kw = 0;
                            for (const ow of Sw(ww, dw, xw)) sw.push(ww.slice(Kw, ow.index)), Kw = ow.index + ow[0].length;
                            return [...sw, ww.slice(Kw)]
                          }

                          function bw(ww, dw, xw) {
                            var sw;
                            return xw + (dw.unicode && (null !== (sw = ww.codePointAt(xw)) && void 0 !== sw ? sw : 0) > 65535 ? 2 : 1)
                          }
                        }, 8562: (ww, dw, xw) => {
                          xw.d(dw, {
                            b: () => sw
                          });
                          const sw = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
                        }, 8456: ww => {
                          ww.exports = "// The Bloxd shader pack API, apiVersion 5. Read-only, prepended to all packs.\n\n// Engine-defined only. Can be checked with #ifdef/#ifndef BLOXD_* ... #endif.\n#define BLOXD_STRICT      // Defined in strict games, which enforce visibility.\n#define BLOXD_ALPHA       // Defined for liquids and non-strict games.\n#define BLOXD_SCENE_DEPTH // Defined for liquids, enabling bloxdOpaqueBehind().\n\nconst bloxdPi: f32 = 3.1415926535898;\nconst bloxdTau: f32 = 6.2831853071796;\n\n// Blocks along each side of a chunk.\nconst bloxdChunkSize: i32 = 32;\n\n// These functions return the same value for the entire frame.\n\n// The camera's render position.\nfn bloxdEyePosition() -> vec3f { ... }\n\n// Integer distance, in blocks: render position + this offset = world position.\n// Changes as the player travels, so render positions stay close to 0,0,0.\n// See bloxdWorldPosition for one way to use it.\nfn bloxdRenderOffset() -> vec3i { ... }\n\n// The unit vector towards the sun, in world orientation; 0 when there's no sun.\n// It's below the horizon (y < 0) at night. The moon is always opposite it.\nfn bloxdSunDirection() -> vec3f { ... }\n\n// The unit vector pointing away from bloxdShadow's light, in world orientation.\n// From the sun by day (or skybox), and the moon by night. Never points upwards.\nfn bloxdShadowDirection() -> vec3f { ... }\n\n// Seconds since the page loaded. As an f32, it has sub-millisecond precision\n// for the first 4.5 hours. Get a recurring timer using bloxdSeconds() % period.\nfn bloxdSeconds() -> f32 { ... }\n\n// Whether block and sky lighting is on. When it's off, BloxdLightIn's\n// blockLight and heldLight are 0, and its skyLight and light colours are 1.\nfn bloxdLit() -> bool { ... }\n\n// What kind of block, item or lifeform a face is. Any number of flags may be\n// set, possibly even none. For example, sandstone is sand and rock.\nstruct BloxdFlags {\n    opaque: bool,     // Opaque blocks, i.e. full cubes with no gaps or holes.\n    emissive: bool,   // Blocks that emit light, e.g. lava and glowing ores.\n    vegetation: bool, // Leaves, grass blocks and leafy plants, e.g. tall grass.\n    dirt: bool,       // Soil, grass blocks included. Rocky Dirt is rock too.\n    sand: bool,       // Sand, Red Sand and every sandstone, which is rock too.\n    rock: bool,       // Stone variants, and more, e.g. gravel, ores and magma.\n\n    // Drawn as block models, so never part of terrain or flagged as opaque.\n    slab: bool,       // Half blocks.\n    stairs: bool,     // Stairs and corner stairs.\n    flat: bool,       // Planes, e.g. tall grass, flowers, crops and cobwebs.\n\n    placed: bool,     // Blocks placed as part of chunks. Not items or vehicles.\n    held: bool,       // Items in a hand, in first or third person.\n    dropped: bool,    // Dropped items, on the ground, on a belt or in a pipe.\n    thrown: bool,     // Items in flight, e.g. snowballs, arrows and rockets.\n\n    lifeform: bool,   // Players, mobs and NPCs. Includes armour and cosmetics.\n\n    flowing: bool,    // Flowing or falling water and lava.\n}\n\n// Convert a render position to a world position, with possible f32 inaccuracy.\nfn bloxdWorldPosition(position: vec3f) -> vec3f {\n    return position + vec3f(bloxdRenderOffset());\n}\n\n// Smooth value noise: 4 independent channels, each 0-1, equal to\n// bloxdValueNoise2dLattice at integer coordinates. Repeats every 256 in x and\n// y. It blends in 1/256 steps, so stretching a small range of it shows bands.\nfn bloxdValueNoise2d(p: vec2f) -> vec4f { ... }\n\n// Random values at integer coordinates, the same in every frame and program:\n// 4 independent channels, each 0-1 in 256 levels. Repeats every 256 in x and\n// y. A cheap hash, e.g. a random value per block.\nfn bloxdValueNoise2dLattice(point: vec2i) -> vec4f { ... }\n\n// Smooth value noise in 3D: 4 independent channels, each 0-1. Repeats every\n// 256 along x, y and z, though slanted cuts and volumes wider than about 43\n// can show shifted copies, as can a 2D picture with time as z.\nfn bloxdValueNoise3d(p: vec3f) -> vec4f {\n    let z = floor(p.z);\n    let t = p.z - z;\n    let shift = vec2f(37.0, 81.0);\n    // Integer shifts wrapped to 0-255, exact for |z| < 65536.\n    let low = fract(z * shift / 256.0) * 256.0;\n    let high = fract((z + 1.0) * shift / 256.0) * 256.0;\n    let blend = t * t * (3.0 - 2.0 * t);\n    let lower = bloxdValueNoise2d(p.xy + low);\n    let upper = bloxdValueNoise2d(p.xy + high);\n    return mix(lower, upper, blend);\n}\n\n// bloxdValueNoise2d(p).x and its slope, as (value, d/dx, d/dy), in one read,\n// e.g. for a surface's tilt. Its value is within 2/255 of bloxdValueNoise2d's,\n// without its 1/256 steps. d/dx is 0 at integer x, and d/dy at integer y.\nfn bloxdValueNoise2dSlope(p: vec2f) -> vec3f { ... }\n\n// Smooth gradient noise (simplex): one channel, 0-1, centred on 0.5 and\n// mostly within 0.2-0.8. Repeats every 209 along three slanted directions.\nfn bloxdGradientNoise2d(p: vec2f) -> f32 {\n    let s = floor(p + dot(p, vec2f(0.366025403784439)));\n    let x0 = p - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    let g0 = bloxdValueNoise2dLattice(c).xy * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(c + vec2i(i1)).xy * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(c + 1).xy * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let n = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 2D that tiles every period (both > 0): 2\n// independent channels, each 0-1, centred on 0.5, with features about 0.7\n// across, stretched to fit whole grid cells into each period. Periods up to\n// 100 each way don't repeat within. For periods 1-64, seeds at least twice\n// the larger period apart (mod 256) give unrelated noise; closer ones can\n// give shifted copies.\nfn bloxdGradientNoise2dPeriodic(p: vec2f, period: vec2f, seed: vec2i) -> vec2f {\n    let steps = max(round(period * vec2f(1.2247449, 0.70710678)), vec2f(1.0));\n    // Wrapped to one period first, so far out only this division rounds.\n    let r = p / period;\n    let ab = (r - floor(r)) * steps * vec2f(0.577350269189626, 1.0);\n    let q = vec2f(ab.x + ab.y, ab.x - ab.y);\n    let s = floor(q + dot(q, vec2f(0.366025403784439)));\n    let x0 = q - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    // Corners wrap to the period as i + j and i - j do: the first by its\n    // remainder, the others 0-2 steps on along i + j and -1-1 along i - j.\n    let wrap = vec2i(steps);\n    let span = 2 * wrap;\n    let m = (vec2i(c.x + c.y, c.x - c.y) + wrap) % span;\n    let first = select(m, m + span, m < vec2i(0)) - wrap;\n    var u = first.x + vec3i(0, 1, 2);\n    var v = first.y + vec3i(0, i32(i1.x) - i32(i1.y), 0);\n    u = select(u, u - span.x, u >= vec3i(wrap.x));\n    v = select(v, v - span.y, v >= vec3i(wrap.y));\n    v = select(v, v + span.y, v < vec3i(-wrap.y));\n    // u + v is even, so the shifts halve exactly.\n    let tx = ((u + v) >> vec3u(1u)) + seed.x;\n    let ty = ((u - v) >> vec3u(1u)) + seed.y;\n    let g0 = bloxdValueNoise2dLattice(vec2i(tx.x, ty.x)) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(vec2i(tx.y, ty.y)) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(vec2i(tx.z, ty.z)) * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let nx = vec3f(dot(g0.xy, x0), dot(g1.xy, x1), dot(g2.xy, x2));\n    let ny = vec3f(dot(g0.zw, x0), dot(g1.zw, x1), dot(g2.zw, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * vec2f(dot(w * w, nx), dot(w * w, ny)));\n}\n\n// Smooth gradient noise (simplex) in 3D: one channel, 0-1, centred on 0.5\n// and mostly within 0.25-0.75; 0.5 at its grid's corners, e.g. at integer\n// coordinates that sum to a multiple of 3. Repeats along slanted directions,\n// the shortest about 34; a plane of constant z only every 362.\nfn bloxdGradientNoise3d(p: vec3f) -> f32 {\n    let s = floor(p + dot(p, vec3f(1.0 / 3.0)));\n    let x0 = p - s + dot(s, vec3f(1.0 / 6.0));\n    // One strict test, so ties (as at every integer p) step along x, then y.\n    let e = vec3f(step(x0.yz, x0.xy), select(0.0, 1.0, x0.z > x0.x));\n    let i1 = e * (1.0 - e.zxy);\n    let i2 = 1.0 - e.zxy * (1.0 - e);\n    let x1 = x0 - i1 + 1.0 / 6.0;\n    let x2 = x0 - i2 + 1.0 / 3.0;\n    let x3 = x0 - 0.5;\n    let k = vec2i(15, 109);\n    let c = vec3i(s);\n    let a = c.xy + c.z * k;\n    let o1 = vec3i(i1);\n    let o2 = vec3i(i2);\n    let g0 = bloxdValueNoise2dLattice(a).xyz * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1.xy + o1.z * k).xyz * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2.xy + o2.z * k).xyz * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + 1 + k).xyz * 2.0 - 1.0;\n    let d = vec4f(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3));\n    let n = vec4f(dot(g0, x0), dot(g1, x1), dot(g2, x2), dot(g3, x3));\n    var w = max(0.5 - d, vec4f(0.0));\n    w = w * w;\n    return saturate(0.5 + 33.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 4D: one channel, 0-1, centred on 0.5\n// and mostly within 0.3-0.7. Repeats along slanted directions, the shortest\n// about 14; a 3D cut of constant w only every 362. E.g. for seamless 2D loops,\n// with time on a circle in z and w.\nfn bloxdGradientNoise4d(p: vec4f) -> f32 {\n    let s = floor(p + dot(p, vec4f(0.309016994374947)));\n    let x0 = p - s + dot(s, vec4f(0.138196601125011));\n    // Each axis's rank by offset: corners step along the largest first.\n    let isX = step(x0.yzw, x0.xxx);\n    let isYZ = step(x0.zww, x0.yyz);\n    let rank = vec4f(isX.x + isX.y + isX.z, 1.0 - isX.x + isYZ.x + isYZ.y,\n        2.0 - isX.y - isYZ.x + isYZ.z, 3.0 - isX.z - isYZ.y - isYZ.z);\n    let i1 = saturate(rank - 2.0);\n    let i2 = saturate(rank - 1.0);\n    let i3 = saturate(rank);\n    let x1 = x0 - i1 + 0.138196601125011;\n    let x2 = x0 - i2 + 0.276393202250021;\n    let x3 = x0 - i3 + 0.414589803375032;\n    let x4 = x0 - 0.447213595499958;\n    let kz = vec2i(15, 109);\n    let kw = vec2i(195, 223);\n    let c = vec4i(s);\n    let a = c.xy + c.z * kz + c.w * kw;\n    let j1 = vec4i(i1);\n    let j2 = vec4i(i2);\n    let j3 = vec4i(i3);\n    let o1 = j1.xy + j1.z * kz + j1.w * kw;\n    let o2 = j2.xy + j2.z * kz + j2.w * kw;\n    let o3 = j3.xy + j3.z * kz + j3.w * kw;\n    let g0 = bloxdValueNoise2dLattice(a) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2) * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + o3) * 2.0 - 1.0;\n    let g4 = bloxdValueNoise2dLattice(a + 1 + kz + kw) * 2.0 - 1.0;\n    let d0 = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let d1 = vec2f(dot(x3, x3), dot(x4, x4));\n    let n0 = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    let n1 = vec2f(dot(g3, x3), dot(g4, x4));\n    var w0 = max(0.5 - d0, vec3f(0.0));\n    var w1 = max(0.5 - d1, vec2f(0.0));\n    w0 = w0 * w0;\n    w1 = w1 * w1;\n    return saturate(0.5 + 32.0 * (dot(w0 * w0, n0) + dot(w1 * w1, n1)));\n}\n\n// Texels along each side of the cloud texture.\nconst bloxdCloudTextureSize: i32 = 512;\n\n// The value the pack's bloxdCloudTexture hook gave this texel of the cloud\n// texture, which wraps. It's baked once: to move a pattern, offset the texels\n// you read. For no seam, the hook must repeat every bloxdCloudTextureSize too.\nfn bloxdCloudTexel(texel: vec2i) -> f32 { ... }\n\n// The signed distance, in texels, from a texel to the nearest of the other\n// kind (bloxdCloudTexture's values above 0 are one kind, the rest the other;\n// NaN may count as either), as the larger of |dx| and |dy|: negative from a\n// texel above 0, -1 or 1 beside an edge, capped at 16 either way. 0 where the\n// engine couldn't work it out.\nfn bloxdCloudSignedDistance(texel: vec2i) -> f32 { ... }\n\n// bloxdCloudSignedDistance counting only the texels ahead: those in the\n// quadrant the signs of direction point into, its edges along x and y included\n// (a 0 in direction counts as negative). From a texel where it's r, a march\n// that way, one texel along x or y at a time, can skip its next |r| - 1 steps.\nfn bloxdCloudSignedDistanceAhead(texel: vec2i, direction: vec2f) -> f32 { ... }\n\n// Using a fragment's position and normal, identify the block's world position.\n// Terrain looks half a block behind the face, and models 1/64 behind. Where\n// that point is inside a placed block model's own block, it gives that block.\nfn bloxdFragmentBlockPosition(position: vec3f, normal: vec3f) -> vec3i { ... }\n\nstruct BloxdVertexIn {\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n}\n\nstruct BloxdVertex {\n    position: vec3f,      // The render position output. Normals don't change.\n}\n\nstruct BloxdSurfaceIn {\n    colour: vec3f,        // RGB colour = texture * tint * ambient occlusion.\n    alpha: f32,           // Opacity.\n\n    // Enchanted items and armour only, all 0 for anything else.\n    enchantTier: u32,     // 1-5 for Tier 1-5.\n    enchantColour: vec4f, // RGB enchant colour, and its animated alpha.\n    enchantSpeed: f32,    // How fast the pattern moves, faster at higher tiers.\n\n    // Players and mobs only, 0 for anything else: RGB overlay colour, e.g. the\n    // red flash when hurt, and its alpha. bloxdLitColour mixes it into colour.\n    overlayColour: vec4f,\n\n    // These mean the same as in BloxdVertexIn, after the vertex hook.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n\n    // These are all 0 if the face has no texture. Most models use textureId 0.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\n// Each textureId has a name: bloxdTextureId followed by its texture pack file\n// name, e.g. bloxdTextureIdGrassTop for grass_top.png. For animated textures,\n// skip the frame number, e.g. bloxdTextureIdLava for lava0.png to lava7.png.\n// After bloxdTextureId, case and underscores don't matter.\n// See BLOCK_TEXTURES.md for a list of textureId names.\n\n// Raw RGBA colour of textureId at the given uv coordinates and round(mipLevel).\n// For animated textures, it takes the current animation frame into account.\n// Before tint and ambient occlusion. White if the face has no texture.\n// Faces with a texture of their own rather than an atlas one (players, mobs,\n// plants and other models) read it with textureId 0; other IDs read white.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexel(textureId: u32, uv: vec2f, mipLevel: f32) -> vec4f { ... }\n\n// Texel width and height of the textures bloxdTexel reads for round(mipLevel):\n// atlas textures, which all share the same size, or a face's own texture, e.g.\n// one player's skin. 1 by 1 for faces without any texture.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTextureSize(mipLevel: f32) -> vec2u { ... }\n\n// The 3x3 texels around uv, as bloxdTexel reads them at round(mipLevel): entry\n// (dy + 1) * 3 + dx + 1 is dx texels along u and dy along v, so [4] is uv's.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexelNeighbourhood(textureId: u32, uv: vec2f, mipLevel: f32) -> array<vec4f, 9> { ... }\n\nstruct BloxdSurface {\n    colour: vec3f,        // RGB colour output.\n#ifdef BLOXD_ALPHA\n    alpha: f32,           // Opacity output.\n#endif\n    emission: vec3f,      // Emissive RGB, added after lighting, before fog.\n    enchantColour: vec4f, // Enchant output, mixed in by bloxdLitColour.\n    overlayColour: vec4f, // Overlay output, mixed in by bloxdLitColour.\n}\n\n// blockLight, skyLight and heldLight are 0-1, from the 0-15 light levels on an\n// ease-out curve, e.g. 6->0.45, 12->0.92. They all exclude ambientLightColour.\n// bloxdLitColour lights a surface from these as the engine does.\nstruct BloxdLightIn {\n    litColour: vec3f,  // Lit and enchanted RGB colour, before emission and fog.\n    directional: f32,  // Summed Lambert from directional lights; 0 if none.\n    diffuse: vec3f,    // The material's RGB response to directional light.\n    emissive: vec3f,   // The material's RGB glow, added to directional light.\n    ambient: vec3f,    // RGB ambient colour, added to directional light.\n    blockLight: vec3f, // RGB block light; 0 when !bloxdLit().\n    skyLight: f32,     // Sky light; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n    skyLightColour: vec3f, // RGB colour of skyLight; 1 when !bloxdLit().\n    heldLight: vec3f,  // RGB held light; 0 when !bloxdLit() or no light held.\n    fogColour: vec3f,  // The game's RGB fog colour; 0 when the game has no fog.\n    fogAlpha: f32,     // 0 = no fog, 1 = only fogColour.\n\n    // These are the same as in BloxdSurfaceIn.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\nstruct BloxdLight {\n    colour: vec3f, // Final RGB colour, emission and fog included.\n}\n\n// Sunlight or moonlight reaching this fragment, along bloxdShadowDirection():\n// 0 in shadow, 1 lit. Falls as the sun or moon sets, and as faces turn away.\n// 1 on flags.emissive faces.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdShadow() -> f32 { ... }\n\n// Like bloxdShadow, but at a point between the camera (t = 0) and the fragment\n// (t = 1), t clamped. Blurred to whole blocks; players, mobs, items cast none.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadow(t: f32) -> f32 { ... }\n\n// The mean of bloxdAirShadow((i + offset) / count) for i = 0 to count - 1, in\n// one call. offset is clamped to 0-1, and count to 1 to 2^24.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadowSteps(offset: f32, count: u32) -> f32 { ... }\n\n#ifdef BLOXD_SCENE_DEPTH\n// The nearest opaque surface behind this fragment.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind { ... }\n#endif\n\nstruct BloxdOpaqueBehind {\n    hit: bool,       // False where nothing opaque is behind (sky).\n    position: vec3f, // The render position; 0 when !hit.\n    distance: f32,   // From the camera; 0 when !hit.\n}\n\n// The sky's colour in a direction, e.g. for reflections: what bloxdSkyLight\n// returns, or the skybox's in games with one. It has the Earth sky's small sun\n// disc, but not the fog or the day/night cycle's stars, sun and moon drawn over\n// the sky; in UI previews, one daytime colour. Where bloxdSkyLight discards,\n// so does the caller. Only valid in surface and light hooks other than\n// bloxdSkyLight, and in functions those hooks call.\nfn bloxdSky(direction: vec3f) -> vec3f { ... }\n\n// The Earth sky's colour at sky.position, as the engine draws it from sky's\n// luminance, turbidity, rayleigh, yCameraOffset and tint. For a sky of your\n// own, start from it and overwrite the colour.\nfn bloxdDefaultSkyLight(sky: BloxdSkyIn) -> BloxdSky { ... }\n\n// Sets how much of this sky pixel is covered, from 0 (clear, the default) to\n// 1; the last call counts. The stars, sun and moon show only through the share\n// left clear. Only the sky hook can use it; through bloxdSky it does nothing.\nfn bloxdSetCloudCover(cover: f32) { ... }\n\nstruct BloxdSkyIn {\n    position: vec3f,       // A render position on the Earth sky, far away.\n    direction: vec3f,      // Unit vector from the camera towards position.\n    screenPosition: vec2f, // This pixel, in pixels from the top left.\n\n    // The game's settings for the Earth sky, which bloxdDefaultSkyLight reads.\n    luminance: f32,        // Exposure, above 0: lower is brighter.\n    turbidity: f32,        // Haze: higher is hazier.\n    rayleigh: f32,         // Air scattering: higher is more saturated.\n    yCameraOffset: f32,    // Blocks below the camera the sky is seen from.\n    tint: vec3f,           // RGB colour the sky is multiplied by.\n\n    // Drawn over the sky after this hook, in order: fog, then the day/night\n    // cycle's stars, then its sun and moon. Opacities are 0 when hidden.\n    fogColour: vec3f,      // The game's RGB fog colour; 0 when it has no fog.\n    fogAlpha: f32,         // 0 = no fog, 1 = only fogColour.\n    sunOpacity: f32,\n    moonOpacity: f32,\n    starOpacity: f32,\n\n    // The game's light colours, as BloxdLightIn has them on lit blocks.\n    skyLightColour: vec3f,     // RGB colour of skyLight; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n}\n\nstruct BloxdSky {\n    colour: vec3f, // RGB colour output, before fog and dithering.\n}\n\nfn bloxdDefaultVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return BloxdVertex(vertex.position);\n}\n\nfn bloxdDefaultSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return BloxdSurface(\n        surface.colour,\n#ifdef BLOXD_ALPHA\n        surface.alpha,\n#endif\n        vec3f(0.0),\n        surface.enchantColour,\n        surface.overlayColour,\n    );\n}\n\n// Apply this fragment's fog to colour, as the engine does.\nfn bloxdApplyFog(colour: vec3f, light: BloxdLightIn) -> vec3f {\n    return mix(colour, light.fogColour, light.fogAlpha);\n}\n\n// How the face's material and angle light it: directional light on its\n// diffuse colour, plus its emissive and ambient terms, clamped to 0-1.\nfn bloxdShading(light: BloxdLightIn) -> vec3f {\n    let diffuse = light.directional * light.diffuse;\n    return saturate(diffuse + light.emissive + light.ambient);\n}\n\n// The world's light at this fragment: the brightest of block, sky and held\n// light, none below ambientLightColour.\nfn bloxdWorldLight(light: BloxdLightIn) -> vec3f {\n    let ambientLight = light.ambientLightColour;\n    let blockLight = ambientLight + light.blockLight * (1.0 - ambientLight);\n    let skyLight = mix(ambientLight, light.skyLightColour, light.skyLight);\n    let heldLight = ambientLight + light.heldLight * (1.0 - ambientLight);\n    return max(max(blockLight, skyLight), heldLight);\n}\n\n// The surface's colour lit as the engine does, before emission and fog:\n// mixed with overlayColour, then bloxdShading, then mixed with\n// enchantColour, then bloxdWorldLight.\nfn bloxdLitColour(surface: BloxdSurface, light: BloxdLightIn) -> vec3f {\n    let overlay = surface.overlayColour;\n    let overlaid = mix(surface.colour, overlay.rgb, overlay.a);\n    let shaded = bloxdShading(light) * overlaid;\n    let enchant = surface.enchantColour;\n    let enchanted = mix(shaded, enchant.rgb, enchant.a);\n    return max(enchanted * bloxdWorldLight(light), vec3f(0.0));\n}\n\nfn bloxdDefaultLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    let lit = bloxdLitColour(surface, light);\n    return BloxdLight(bloxdApplyFog(lit + surface.emission, light));\n}\n\n// If you want to override the default hooks, define some in your pack.\n// Each program only runs its own hooks: liquids use bloxdLiquid*; models,\n// such as block models, items, players and mobs, use bloxdModel*; terrain\n// uses bloxdTerrain*; and the Earth sky uses bloxdSkyLight. Skyboxes and\n// the sun, moon and stars don't use hooks.\n// To run the same code in more than one, call one function from each.\n// bloxdCloudTexel, bloxdCloudSignedDistance and bloxdCloudSignedDistanceAhead\n// need bloxdCloudTexture, which runs once per texel outside any draw: it can\n// call the noise functions, but no other function above, derivative or discard.\n\n// fn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky\n// fn bloxdCloudTexture(texel: vec2i) -> f32\n"
                        }, 8471: ww => {
                          ww.exports = "// Every hook here returns its engine default. Modify the return values to start\n// building a shader pack. If you delete a hook, the default is used instead.\n\n// All blocks but water and block models use terrain hooks.\n#ifndef BLOXD_STRICT\n// Strict games keep terrain where it is. Without the #ifndef, this hook would\n// turn the whole shader pack off there.\nfn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Water uses liquid hooks. To share code with another hook, define a function\n// and call it from both places.\n#ifndef BLOXD_STRICT\nfn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Models: block models such as slabs and plants, items, players and mobs.\n#ifndef BLOXD_STRICT\nfn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// The Earth sky, which most games show, uses the sky hook. Skyboxes and the\n// sun, moon and stars don't use hooks.\nfn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky {\n    return bloxdDefaultSkyLight(sky);\n}\n"
                        }, 8462: ww => {
                          ww.exports = "// WGSL's functions and types, as packs can use them. For reference only. Every\n// detail is in the WGSL spec (https://www.w3.org/TR/WGSL/#builtin-functions).\n\n// Not WGSL: these names say which types or sizes functions take and return.\n// Each is the same throughout a call: max(v, vec3f(0.0)), not max(v, 0.0).\n// ANY:     any scalar or vector, bool included.\n// NUMERIC: any non-bool scalar or vector.\n// FLOAT:   floating point NUMERIC types: f32, vec2f, vec3f or vec4f.\n// INT:     integer NUMERIC types: i32 or u32, or a vector of these.\n// SCALAR:  scalar NUMERIC types: i32, u32 or f32.\n// N/C/R:   any vector or matrix size: 2, 3 or 4.\n\n// Types:\n// Scalars: bool, i32, u32, f32.\n// Vectors: vecN<scalar>, or vecNf, vecNi and vecNu for f32, i32, u32.\n// Matrices: matCxR<f32>, C columns of R rows, or matCxRf for f32.\n// Arrays: array<type, length>, where length is a constant.\n// Pointers: ptr<function, type> and ptr<private, type>.\n// Constructors convert: f32(i), vec3f(0.5), vec4f(colour, 1.0), vec3i(normal).\n\n// With vectors, a function returning NUMERIC, FLOAT or INT works per component.\n// Outside its domain, such as sqrt(x) with x < 0, a function's result is\n// indeterminate, and can differ between GPUs. If constant arguments yield an\n// indeterminate result, as in sqrt(-1.0), the pack won't compile.\n\n// Firefox won't allow consts to call the following: mix, smoothstep, reflect,\n// refract, faceForward, transpose, determinant, quantizeToF16, modf, frexp,\n// ldexp, extractBits, insertBits, bitcast, pack* or unpack*. The same goes for\n// a var's starting value outside a function, and a switch case: use a let in a\n// function, or a literal or an if. In a let, give mix, smoothstep, transpose\n// or determinant one typed argument if all are plain numbers or consts made of\n// them, as in smoothstep(0.2f, 0.8, 0.5).\n\n// Absolute value, i.e. the value with positive sign and equal magnitude.\n// The most negative i32, -2147483648, is returned unchanged.\nfn abs(e: NUMERIC) -> NUMERIC { ... }\n\n// Keep e between low and high. Expects low to be no greater than high.\nfn clamp(e: NUMERIC, low: NUMERIC, high: NUMERIC) -> NUMERIC {\n    return min(max(e, low), high);\n}\n\n// The larger of e1 and e2.\nfn max(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e1 < e2);\n}\n\n// The smaller of e1 and e2.\nfn min(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e2 < e1);\n}\n\n// -1 for negative e. 1 for positive e. 0 otherwise. Rejects unsigned e (u32).\nfn sign(e: NUMERIC) -> NUMERIC {\n    return NUMERIC(e > NUMERIC(0)) - NUMERIC(e < NUMERIC(0));\n}\n\n// Inverse cosine (cos() -> e), in radians from 0 to bloxdPi.\n// Expects abs(e) <= 1.\nfn acos(e: FLOAT) -> FLOAT {\n    return atan2(sqrt(1.0 - e * e), e);\n}\n\n// Inverse hyperbolic cosine (cosh() -> e), at least 0. Expects e >= 1.\nfn acosh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e - 1.0));\n}\n\n// Inverse sine (sin() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\n// Expects abs(e) <= 1.\nfn asin(e: FLOAT) -> FLOAT {\n    return atan2(e, sqrt(1.0 - e * e));\n}\n\n// Inverse hyperbolic sine (sinh() -> e).\nfn asinh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e + 1.0));\n}\n\n// Inverse tangent (tan() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\nfn atan(e: FLOAT) -> FLOAT { ... }\n\n// Inverse tangent (tan() -> y/x), in radians from -bloxdPi to bloxdPi.\n// The signs of y and x determine the correct quadrant.\nfn atan2(y: FLOAT, x: FLOAT) -> FLOAT { ... }\n\n// Inverse hyperbolic tangent (tanh() -> e). Expects abs(e) < 1.\nfn atanh(e: FLOAT) -> FLOAT {\n    return log((1.0 + e) / (1.0 - e)) * 0.5;\n}\n\n// Round e up to a whole number: ceil(-1.5) gives -1.0.\nfn ceil(e: FLOAT) -> FLOAT { ... }\n\n// Cosine of e, an angle in radians.\nfn cos(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic cosine of e.\nfn cosh(e: FLOAT) -> FLOAT {\n    return (exp(e) + exp(-e)) * 0.5;\n}\n\n// Radians to degrees.\nfn degrees(e: FLOAT) -> FLOAT {\n    return e * 57.295779513082322865;\n}\n\n// 2.71828 to the power of e (log() -> e).\nfn exp(e: FLOAT) -> FLOAT { ... }\n\n// 2 to the power of e (log2() -> e).\nfn exp2(e: FLOAT) -> FLOAT { ... }\n\n// Round e down to a whole number: floor(-1.5) gives -2.0.\nfn floor(e: FLOAT) -> FLOAT { ... }\n\n// Multiply e1 by e2, then add e3. Offers better numeric precision on some GPUs.\nfn fma(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * e2 + e3;\n}\n\n// How far e is above floor(e), from 0 to 1: fract(-1.25) gives 0.75.\nfn fract(e: FLOAT) -> FLOAT {\n    return e - floor(e);\n}\n\n// 1 divided by sqrt(e). Expects e > 0.\nfn inverseSqrt(e: FLOAT) -> FLOAT {\n    return 1.0 / sqrt(e);\n}\n\n// Reverse frexp: e1 times the e2-th power of 2, e.g. ldexp(0.75, 1) gives 1.5.\nfn ldexp(e1: f32, e2: i32) -> f32 {\n    return e1 * exp2(f32(e2));\n}\n\nfn ldexp(e1: vecNf, e2: vecNi) -> vecNf {\n    return e1 * exp2(vecNf(e2));\n}\n\n// Natural logarithm (exp() -> e). Expects e > 0.\nfn log(e: FLOAT) -> FLOAT { ... }\n\n// Base 2 logarithm (exp2() -> e). Expects e > 0.\nfn log2(e: FLOAT) -> FLOAT { ... }\n\n// Linear interpolation (lerp) between e1 and e2 using interpolation factor e3,\n// which can be an f32 even when FLOAT is a vector.\nfn mix(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * (1.0 - e3) + e2 * e3;\n}\n\n// Raise e1 to the power of e2. Expects e1 >= 0.\nfn pow(e1: FLOAT, e2: FLOAT) -> FLOAT {\n    return exp2(e2 * log2(e1));\n}\n\n// Round e to f16 precision, keeping it an f32. Expects abs(e) <= 65504.\nfn quantizeToF16(e: FLOAT) -> FLOAT { ... }\n\n// Degrees to radians.\nfn radians(e: FLOAT) -> FLOAT {\n    return e * 0.017453292519943295474;\n}\n\n// Round e to the nearest whole number. Halves go to even: 2.5 gives 2.0.\nfn round(e: FLOAT) -> FLOAT { ... }\n\n// Keep e between 0 and 1.\nfn saturate(e: FLOAT) -> FLOAT {\n    return clamp(e, FLOAT(0.0), FLOAT(1.0));\n}\n\n// Sine of e, an angle in radians.\nfn sin(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic sine of e.\nfn sinh(e: FLOAT) -> FLOAT {\n    return (exp(e) - exp(-e)) * 0.5;\n}\n\n// A smooth step(): 0 at edge0, 1 at edge1, flat beyond and curved between.\nfn smoothstep(edge0: FLOAT, edge1: FLOAT, x: FLOAT) -> FLOAT {\n    let t = saturate((x - edge0) / (edge1 - edge0));\n    return t * t * (3.0 - 2.0 * t);\n}\n\n// Square root. Expects e >= 0.\nfn sqrt(e: FLOAT) -> FLOAT { ... }\n\n// 1 when x >= edge, else 0.\nfn step(edge: FLOAT, x: FLOAT) -> FLOAT {\n    return select(FLOAT(0.0), FLOAT(1.0), edge <= x);\n}\n\n// Tangent of e, an angle in radians.\nfn tan(e: FLOAT) -> FLOAT {\n    return sin(e) / cos(e);\n}\n\n// Hyperbolic tangent of e.\nfn tanh(e: FLOAT) -> FLOAT {\n    return sinh(e) / cosh(e);\n}\n\n// Round e towards 0: trunc(-1.5) gives -1.0.\nfn trunc(e: FLOAT) -> FLOAT { ... }\n\n// There's no mod(): x % y truncates, keeping x's sign.\n// For GLSL's mod(x, y), use x - y * floor(x / y).\n\n// For each float, separate the fractional part from the whole-number part.\n// Shaders can't name the return types, so use let result = modf(e).\n// Then result.whole is trunc(e), and result.fract is e - result.whole.\nfn modf(e: FLOAT) -> struct { fract: FLOAT, whole: FLOAT } { ... }\n\n// For each float, separate the fraction (mantissa) from the integer exponent.\n// .fract * exp2(.exp) = e, with abs(.fract) at least 0.5, but less than 1.0, so\n// frexp(1.5) gives .fract 0.75 and .exp 1. For 0.0, .fract is 0.0, .exp is 0.\n// Shaders can't name the return types, so use let result = frexp(e).\n// Then result.fract is the mantissa and result.exp is the integer exponent.\nfn frexp(e: f32) -> struct { fract: f32, exp: i32 } { ... }\nfn frexp(e: vecNf) -> struct { fract: vecNf, exp: vecNi } { ... }\n\n// Cross product: a vector at right angles to both e1 and e2, or 0 when they're\n// parallel.\nfn cross(e1: vec3f, e2: vec3f) -> vec3f {\n    return vec3f(\n        e1.y * e2.z - e1.z * e2.y,\n        e1.z * e2.x - e1.x * e2.z,\n        e1.x * e2.y - e1.y * e2.x,\n    );\n}\n\n// The distance between points e1 and e2.\nfn distance(e1: FLOAT, e2: FLOAT) -> f32 {\n    return length(e1 - e2);\n}\n\n// Dot product: the sum of e1[i] * e2[i]. With unit vectors, it's the cosine\n// of the angle between them.\nfn dot(e1: vecN<SCALAR>, e2: vecN<SCALAR>) -> SCALAR {\n    var sum = SCALAR(0);\n    for (var i = 0; i < N; i++) {\n        sum += e1[i] * e2[i];\n    }\n    return sum;\n}\n\n// e1 if dot(e2, e3) < 0, else -e1. faceForward(n, d, n) turns a normal n to\n// face against a direction d.\nfn faceForward(e1: vecNf, e2: vecNf, e3: vecNf) -> vecNf {\n    return select(-e1, e1, dot(e2, e3) < 0.0);\n}\n\n// The length of e, its distance from 0.\nfn length(e: vecNf) -> f32 {\n    return sqrt(dot(e, e));\n}\n\nfn length(e: f32) -> f32 {\n    return abs(e);\n}\n\n// Scale e to length 1, keeping its direction. Expects length(e) > 0.\nfn normalize(e: vecNf) -> vecNf {\n    return e / length(e);\n}\n\n// Direction e1 reflected off a surface with normal e2. Expects e2 to have\n// length 1.\nfn reflect(e1: vecNf, e2: vecNf) -> vecNf {\n    return e1 - 2.0 * dot(e2, e1) * e2;\n}\n\n// Direction e1 bent through a surface with normal e2, where e3 is the ratio\n// of refractive indices, e.g. 1.0/1.33 from air into water. 0 where it\n// reflects instead. Expects e1 and e2 to have length 1.\nfn refract(e1: vecNf, e2: vecNf, e3: f32) -> vecNf {\n    let k = 1.0 - e3 * e3 * (1.0 - dot(e2, e1) * dot(e2, e1));\n    if (k < 0.0) {\n        return vecNf(0.0);\n    }\n    return e3 * e1 - (e3 * dot(e2, e1) + sqrt(k)) * e2;\n}\n\n// How much e scales area or volume, negative if it flips. There's no inverse().\nfn determinant(e: matNxN<f32>) -> f32 { ... }\n\n// e with its rows and columns swapped.\nfn transpose(e: matCxR<f32>) -> matRxC<f32> {\n    var t: matRxC<f32>;\n    for (var col = 0; col < C; col++) {\n        for (var row = 0; row < R; row++) {\n            t[row][col] = e[col][row];\n        }\n    }\n    return t;\n}\n\n// Bit 0 is the lowest.\n\n// The number of 0 bits above the highest 1 bit: 32 when e is 0.\nfn countLeadingZeros(e: INT) -> INT { ... }\n\n// The number of 1 bits.\nfn countOneBits(e: INT) -> INT { ... }\n\n// The number of 0 bits below the lowest 1 bit: 32 when e is 0.\nfn countTrailingZeros(e: INT) -> INT { ... }\n\n// e's bits in reverse order: bit 0 swaps with bit 31, bit 1 with 30, etc.\nfn reverseBits(e: INT) -> INT { ... }\n\n// The count bits of e starting at bit offset, moved down to bit 0. For i32,\n// the highest of them also fills every bit above. Expects offset + count <= 32.\nfn extractBits(e: INT, offset: u32, count: u32) -> INT { ... }\n\n// e with count bits starting at bit offset replaced by the lowest count bits\n// of newbits. Expects offset + count <= 32.\nfn insertBits(e: INT, newbits: INT, offset: u32, count: u32) -> INT { ... }\n\n// The index of the highest 1 bit, or for a negative i32 the highest 0 bit.\n// All bits set (-1 as i32) when there's no such bit.\nfn firstLeadingBit(e: INT) -> INT { ... }\n\n// The index of the lowest 1 bit. All bits set (-1 as i32) when e is 0.\nfn firstTrailingBit(e: INT) -> INT { ... }\n\n// Whether every component of e is true.\nfn all(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (!e[i]) {\n            return false;\n        }\n    }\n    return true;\n}\n\n// Whether any component of e is true.\nfn any(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (e[i]) {\n            return true;\n        }\n    }\n    return false;\n}\n\n// Choose between f and t based on cond. The argument order may surprise you.\n// WGSL has no ternary operator (cond ? t : f). All arguments are evaluated.\n// When ANY is a vector, cond can be a vecN<bool>.\nfn select(f: ANY, t: ANY, cond: bool) -> ANY {\n    if (cond) {\n        return t;\n    }\n    return f;\n}\n\n// Read the bits of e as type TO, e.g. bitcast<u32>(x) for hashing.\n// TO and FROM are NUMERIC types of the same size.\nfn bitcast<TO>(e: FROM) -> TO { ... }\n\n// Floats packed into a u32's bits, and unpacked. The spec rounds halves up;\n// some GPUs round them to even.\n\n// Pack four floats, clamped to -1 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8snorm(e: vec4f) -> u32 {\n    let v = vec4i(floor(0.5 + 127.0 * clamp(e, vec4f(-1.0), vec4f(1.0))));\n    let bytes = bitcast<vec4u>(v) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack four floats, clamped to 0 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8unorm(e: vec4f) -> u32 {\n    let bytes = vec4u(floor(0.5 + 255.0 * saturate(e)));\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack two floats, clamped to -1 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16snorm(e: vec2f) -> u32 {\n    let v = vec2i(floor(0.5 + 32767.0 * clamp(e, vec2f(-1.0), vec2f(1.0))));\n    let halves = bitcast<vec2u>(v) & vec2u(0xffff);\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats, clamped to 0 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16unorm(e: vec2f) -> u32 {\n    let halves = vec2u(floor(0.5 + 65535.0 * saturate(e)));\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats into a u32 as f16s: e.x in bits 0-15, e.y above.\n// Expects abs(e) <= 65504.\nfn pack2x16float(e: vec2f) -> u32 { ... }\n\n// Reverse pack4x8snorm: four floats from -1 to 1.\nfn unpack4x8snorm(e: u32) -> vec4f {\n    let v = bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n    return max(vec4f(v) / 127.0, vec4f(-1.0));\n}\n\n// Reverse pack4x8unorm: four floats from 0 to 1.\nfn unpack4x8unorm(e: u32) -> vec4f {\n    let v = (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n    return vec4f(v) / 255.0;\n}\n\n// Reverse pack2x16snorm: two floats from -1 to 1.\nfn unpack2x16snorm(e: u32) -> vec2f {\n    let v = bitcast<vec2i>(vec2u(e) << vec2u(16, 0)) >> vec2u(16);\n    return max(vec2f(v) / 32767.0, vec2f(-1.0));\n}\n\n// Reverse pack2x16unorm: two floats from 0 to 1.\nfn unpack2x16unorm(e: u32) -> vec2f {\n    let v = (vec2u(e) >> vec2u(0, 16)) & vec2u(0xffff);\n    return vec2f(v) / 65535.0;\n}\n\n// Reverse pack2x16float.\nfn unpack2x16float(e: u32) -> vec2f { ... }\n\n// Four 8-bit integers in a u32. These come from a WGSL language extension that\n// Chrome and Edge have had since version 123, and Firefox and Safari since\n// their first WebGPU release; a pack calling one won't compile in an older\n// browser.\n\n// Pack the lowest 8 bits of each of e's i32s into a u32: e.x in bits 0-7, etc.\nfn pack4xI8(e: vec4i) -> u32 {\n    let bytes = bitcast<vec4u>(e) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Like pack4xI8, for u32s.\nfn pack4xU8(e: vec4u) -> u32 {\n    let bytes = e & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// pack4xI8, with e clamped to -128 to 127 first.\nfn pack4xI8Clamp(e: vec4i) -> u32 {\n    return pack4xI8(clamp(e, vec4i(-128), vec4i(127)));\n}\n\n// pack4xU8, with e clamped to 0 to 255 first.\nfn pack4xU8Clamp(e: vec4u) -> u32 {\n    return pack4xU8(clamp(e, vec4u(0), vec4u(255)));\n}\n\n// Reverse pack4xI8: four i32s from -128 to 127.\nfn unpack4xI8(e: u32) -> vec4i {\n    return bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n}\n\n// Reverse pack4xU8: four u32s from 0 to 255.\nfn unpack4xU8(e: u32) -> vec4u {\n    return (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n}\n\n// dot() of the 4 i32s in e1 and e2, as unpack4xI8 reads them.\nfn dot4I8Packed(e1: u32, e2: u32) -> i32 {\n    return dot(unpack4xI8(e1), unpack4xI8(e2));\n}\n\n// dot() of the 4 u32s in e1 and e2, as unpack4xU8 reads them.\nfn dot4U8Packed(e1: u32, e2: u32) -> u32 {\n    return dot(unpack4xU8(e1), unpack4xU8(e2));\n}\n\n// Derivatives: how much e changes from one pixel to the next. Only in code a\n// surface or light hook reaches, and not where a per-fragment value, such as\n// a hook input, decides whether the call runs:\n// - inside an if, loop or switch that tests one\n// - after an early return under such a test\n// - right of a && or || that starts with one\n// Coarse versions can share one value across each 2x2 block of pixels; Fine\n// versions can't. The plain names might be either, chosen by the GPU.\n\n// The change in e from this pixel to the one on its right.\nfn dpdx(e: FLOAT) -> FLOAT { ... }\nfn dpdxCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdxFine(e: FLOAT) -> FLOAT { ... }\n\n// The change in e from this pixel to the one above it, same behaviour as GLSL.\n// Normally in WGSL, dpdy looks at the one below, so the engine negates it.\nfn dpdy(e: FLOAT) -> FLOAT { ... }\nfn dpdyCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdyFine(e: FLOAT) -> FLOAT { ... }\n\n// The total magnitude of changes in e to the right and above.\nfn fwidth(e: FLOAT) -> FLOAT {\n    return abs(dpdx(e)) + abs(dpdy(e));\n}\n\n// fwidth, from the Coarse derivatives.\nfn fwidthCoarse(e: FLOAT) -> FLOAT {\n    return abs(dpdxCoarse(e)) + abs(dpdyCoarse(e));\n}\n\n// fwidth, from the Fine derivatives.\nfn fwidthFine(e: FLOAT) -> FLOAT {\n    return abs(dpdxFine(e)) + abs(dpdyFine(e));\n}\n\n// Not available in packs, and what to use instead:\n// - f16: use f32. quantizeToF16 rounds to f16 precision, and pack2x16float\n//   stores two f16s in a u32.\n// - Textures, samplers and texture*: surface and light hooks can read atlas\n//   textures with bloxdTexel, bloxdTexelNeighbourhood and bloxdTextureSize,\n//   and any hook can read a built-in noise texture through the noise\n//   functions (bloxdValueNoise* and bloxdGradientNoise*).\n// - Buffers, buffer* and arrayLength: put data in a const array<type, length>.\n// - Atomics, atomic*, storageBarrier, textureBarrier, workgroupBarrier and\n//   workgroupUniformLoad: use a var. Each vertex and pixel gets its own.\n// - subgroup* and quad*: dpdx and dpdy give changes from one pixel to the next.\n"
                        }
                      }; Object.freeze(modules);
                      for (const ww in modules) Object.freeze(modules[ww]);