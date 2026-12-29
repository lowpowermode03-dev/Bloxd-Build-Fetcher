export const id = 110;
export const ids = [110, 134];
export const modules = {
    8293: (hh, bh, Bh) => {
        Bh.r(bh), Bh.d(bh, {
          default: () => vv
        });
        var xh = Bh(52),
          Vh = Bh(1326),
          kh = Bh.n(Vh),
          Oh = Bh(1981),
          vh = Bh(1986),
          Zh = Bh(19),
          Rh = Bh(66),
          nh = Bh(8299),
          oh = Bh(8310),
          Wh = Bh(8314),
          Th = Bh(5993),
          Hh = Bh(1364);
        const th = "/textures/docs/icons";

        function fh(hh) {
          let {
            name: bh,
            isTinted: Bh,
            className: xh,
            style: Vh
          } = hh;
          const Oh = `${th}/${bh}.png`;
          return Bh ? (0, Hh.jsxs)("span", {
            className: kh()("DocsPixelIcon", "Tinted", xh),
            "aria-hidden": "true",
            style: Vh,
            children: [(0, Hh.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${Oh}")`,
                WebkitMaskImage: `url("${Oh}")`
              }
            }), (0, Hh.jsx)("img", {
              src: Oh,
              alt: ""
            })]
          }) : (0, Hh.jsx)("img", {
            className: kh()("DocsPixelIcon", xh),
            src: Oh,
            alt: "",
            "aria-hidden": "true",
            style: Vh
          })
        }
        const Xh = 1500;

        function Kh() {
          const [hh, bh] = (0, xh.useState)(null);
          (0, xh.useEffect)((() => {
            if (null === hh) return;
            const Bh = setTimeout((() => {
              bh(null)
            }), Xh);
            return () => {
              clearTimeout(Bh)
            }
          }), [hh]);
          return [hh, hh => {
            (0, Th.j)(hh).then((() => {
              bh({
                text: hh,
                failed: !1
              })
            }), (Bh => {
              console.error("Could not copy to the clipboard", Bh), bh({
                text: hh,
                failed: !0
              })
            }))
          }]
        }

        function mh(hh) {
          let {
            text: bh,
            label: Bh,
            className: xh
          } = hh;
          const [Vh, Oh] = Kh(), vh = !1 === (null === Vh || void 0 === Vh ? void 0 : Vh.failed);
          return (0, Hh.jsxs)("button", {
            type: "button",
            className: kh()("DocsCopyButton", xh, {
              Copied: vh
            }),
            title: "Copy to clipboard",
            "aria-label": Bh ? void 0 : `Copy ${bh}`,
            onClick: hh => {
              hh.stopPropagation(), Oh(bh)
            },
            children: [(0, Hh.jsx)(fh, {
              name: vh ? "check" : "copy"
            }), Bh && (0, Hh.jsx)("span", {
              children: vh ? "Copied" : null !== Vh && void 0 !== Vh && Vh.failed ? "Copy failed" : Bh
            })]
          })
        }
        const wh = "vec[234N][fiuh]?|mat[234CRN]x[234CRN][fh]?",
          lh = new RegExp(`(?:${wh}|array|ptr)<[^<>]*(?:<[^<>]*>[^<>]*)?>|(?:vec[234N][fiuh]|mat[234CRN]x[234CRN][fh]|f32|f16|i32|u32)\\b`, "y");

        function Ch(hh, bh) {
          let Bh = "",
            xh = 0;
          for (; xh < hh.length;) {
            var Vh;
            const kh = null !== (Vh = hh[xh - 1]) && void 0 !== Vh ? Vh : " ",
              Oh = !/[\w`#.]/.test(kh) ? ih(hh, xh, bh) : 0;
            Oh > 0 ? (Bh += `\`${hh.slice(xh,xh+Oh)}\``, xh += Oh) : (Bh += hh[xh], xh++)
          }
          return Bh
        }

        function ih(hh, bh, Bh) {
          var xh;
          const Vh = hh.slice(bh),
            kh = /^#(?:ifdef|ifndef|else|endif|define)\b/.exec(Vh);
          if (kh) return kh[0].length;
          const Oh = /^[\w-]+\.(?:png|md|wgsl|json|zip)\b/.exec(Vh);
          if (Oh) return Oh[0].length;
          lh.lastIndex = 0;
          const vh = lh.exec(Vh);
          if (vh) return vh[0].length + Qh(Vh, vh[0].length);
          const Zh = /^!?([A-Za-z_]\w*)/.exec(Vh);
          if (!Zh) return 0;
          const Rh = Zh[1],
            nh = /^(?:bloxd[A-Z0-9]|Bloxd[A-Z]|BLOXD_)/.test(Rh);
          let oh = Zh[0].length;
          if ((nh || /^[a-z]/.test(Rh)) && "*" === Vh[oh] && !/\w/.test(null !== (xh = Vh[oh + 1]) && void 0 !== xh ? xh : "")) return oh + 1;
          const Wh = /^<[\w<>, ]*>/.exec(Vh.slice(oh)),
            Th = oh + (Wh && Bh.has(Rh) ? Wh[0].length : 0),
            Hh = Qh(Vh, Th);
          if (Hh > 0 && (nh || Bh.has(Rh))) oh = Th + Hh;
          else if (!nh && ! function(hh, bh) {
              return bh.has(hh) && !Yh.has(hh) || /^[a-z][a-z0-9]*[A-Z0-9]\w*$/.test(hh)
            }(Rh, Bh)) return 0;
          const th = /^(?:\.[A-Za-z_]\w*)+/.exec(Vh.slice(oh));
          return oh + (th ? th[0].length : 0)
        }
        const Yh = new Set("abs all any ceil clamp cross degrees distance dot exp floor length log max min pow radians round select sign step".split(" "));

        function Qh(hh, bh) {
          if ("(" !== hh[bh]) return 0;
          let Bh = 0;
          for (let xh = bh; xh < hh.length; xh++)
            if ("(" === hh[xh]) Bh++;
            else if (")" === hh[xh] && (Bh--, 0 === Bh)) return xh - bh + 1;
          return 0
        }

        function Lh(hh, bh) {
          const Bh = [];
          let xh = [],
            Vh = [],
            kh = !1;
          const Oh = () => {
              xh.length > 0 && (Bh.push(Ch(xh.join(" "), bh)), xh = [])
            },
            vh = () => {
              Vh.length > 0 && (Bh.push(Vh.map((hh => `- ${Ch(hh,bh)}`)).join("\n")), Vh = []), kh = !1
            };
          for (const Zh of hh) {
            const hh = /^([A-Z][A-Z/]+):\s+(.*)$/.exec(Zh);
            "" === Zh.trim() ? (Oh(), vh()) : Zh.startsWith("- ") ? (Oh(), Vh.push(Zh.slice(2))) : hh ? (Oh(), Vh.push(`**${hh[1]}**: ${hh[2]}`)) : /^\s/.test(Zh) && Vh.length > 0 ? Vh[Vh.length - 1] += ` ${Zh.trim()}` : kh ? Vh.push(Zh) : /^\w+:$/.test(Zh) && 0 === xh.length ? (vh(), xh.push(Zh), Oh(), kh = !0) : (vh(), xh.push(Zh))
          }
          return Oh(), vh(), Bh.join("\n\n")
        }
        nh.b.registerLanguage("javascript", oh.d), nh.b.registerLanguage("typescript", Wh.b), nh.b.registerLanguage("wgsl", (function(hh) {
          return {
            name: "WGSL",
            keywords: {
              keyword: "alias break case const const_assert continue continuing default discard else fn for if let loop override return struct switch var while private function",
              type: "bool f16 f32 i32 u32 array atomic ptr",
              literal: ["true", "false"]
            },
            contains: [hh.C_LINE_COMMENT_MODE, hh.C_BLOCK_COMMENT_MODE, {
              scope: "meta",
              match: /^\s*#(?:ifdef|ifndef|else|endif|define)\b.*$/
            }, {
              scope: "type",
              match: new RegExp(`\\b(?:${wh}|Bloxd\\w*)\\b`)
            }, {
              scope: "number",
              match: /\b(?:0[xX][0-9a-fA-F]+|\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)[fhiu]?\b/
            }, {
              scope: "title.function",
              match: /\b(?!(?:if|for|while|switch|return|loop)\b)[A-Za-z_]\w*(?=\s*(?:<[\w<>, ]*>)?\()/
            }]
          }
        }));
        const ph = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript",
            wgsl: "wgsl"
          },
          dh = {
            javascript: "JavaScript",
            typescript: "TypeScript",
            wgsl: "WGSL"
          },
          Ih = 24;

        function Jh(hh) {
          let {
            code: bh,
            lang: Bh,
            compact: Vh = !1
          } = hh;
          const Oh = (0, xh.useMemo)((() => function(hh, bh) {
              const Bh = ph[bh];
              return Bh ? nh.b.highlight(hh, {
                language: Bh
              }).value : hh.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(bh, Bh)), [bh, Bh]),
            vh = bh.split("\n").length,
            Zh = !Vh && vh > Ih + 6,
            [Rh, oh] = (0, xh.useState)(!1),
            Wh = ph[Bh];
          return (0, Hh.jsxs)("div", {
            className: kh()("DocsCodeBlock", {
              Compact: Vh,
              Collapsed: Zh && !Rh
            }),
            children: [!Vh && (0, Hh.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, Hh.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: Wh ? dh[Wh] : "Text"
              }), (0, Hh.jsx)(mh, {
                text: bh,
                label: "Copy"
              })]
            }), (0, Hh.jsx)("pre", {
              children: (0, Hh.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: Oh
                }
              })
            }), Zh && (0, Hh.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": Rh,
              onClick: () => {
                oh(!Rh)
              },
              children: [(0, Hh.jsx)(fh, {
                name: Rh ? "chevron-up" : "chevron-down"
              }), Rh ? "Show less" : `Show all ${vh} lines`]
            })]
          })
        }
        var Sh = Bh(8343);
        var ah = Bh(8318);
        const Nh = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function gh(hh) {
          const bh = new Map;
          let Bh, xh = [],
            Vh = !1;
          const kh = () => {
            Bh && bh.set(Bh.name, Bh.lines.join("\n").trimEnd())
          };
          for (const Oh of hh.split("\n")) {
            const hh = Oh.match(Nh);
            Vh || Oh.startsWith("/*") ? (Vh || (kh(), Bh = void 0), xh.push(Oh), Vh = !Oh.includes("*/")) : hh ? (kh(), Bh = {
              name: hh[1],
              lines: [...xh, Oh]
            }, xh = []) : Bh && (Oh.startsWith(" ") || Oh.startsWith("\t") || /^[}\])|]/.test(Oh)) ? Bh.lines.push(Oh) : Bh && "" !== Oh.trim() && (kh(), Bh = void 0)
          }
          return kh(), bh
        }
        var Fh = Bh(8333),
          sh = Bh(8336),
          qh = Bh(8340);
        const zh = "# Block Textures\n\nThe 1034 block textures a shader pack can name, the texture pack files and the\nblocks that use them. After `bloxdTextureId`, case and underscores don't matter,\nso `bloxdTextureIdGrassTop` and `bloxdTextureId_grass_top` are the same texture.\nAnimated textures are named without their frame number.\nSee `bloxdTexel` in `bloxd-api.wgsl` for how to read them.\n\n| Name                                           | File                                          | Blocks |\n| ---------------------------------------------- | --------------------------------------------- | --- |\n| `bloxdTextureIdAlloyKilnBack`                  | `alloy_kiln_back.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnFront`                 | `alloy_kiln_front.png`                        | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSide`                  | `alloy_kiln_side.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSideRunning`           | `alloy_kiln_side_running0.png` (0-3)          | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnTop`                   | `alloy_kiln_top.png`                          | Alloy Kiln |\n| `bloxdTextureIdAndesiteBrick`                  | `andesite_brick.png`                          | Andesite Bricks, Andesite Bricks Slab, Andesite Bricks Stairs |\n| `bloxdTextureIdAppleBlockBottom`               | `apple_block_bottom.png`                      | Apple Block |\n| `bloxdTextureIdAppleBlockSide`                 | `apple_block_side.png`                        | Apple Block |\n| `bloxdTextureIdAppleBlockTop`                  | `apple_block_top.png`                         | Apple Block |\n| `bloxdTextureIdArmourLuckyBlock`               | `armour_lucky_block.png`                      | Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockRare`           | `armour_lucky_block_rare.png`                 | Rare Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockSuper`          | `armour_lucky_block_super.png`                | Super Armour Lucky Block |\n| `bloxdTextureIdAsh`                            | `ash.png`                                     | Ash |\n| `bloxdTextureIdAtomicBenchSide`                | `atomic_bench_side.png`                       | Atomic Bench |\n| `bloxdTextureIdAtomicBenchTop`                 | `atomic_bench_top.png`                        | Atomic Bench |\n| `bloxdTextureIdAtomicBombSide`                 | `atomic_bomb_side.png`                        | Atomic Bomb |\n| `bloxdTextureIdAtomicBombTop`                  | `atomic_bomb_top.png`                         | Atomic Bomb |\n| `bloxdTextureIdAtomicSpire`                    | `atomic_spire.png`                            | _Atomic Spire |\n| `bloxdTextureIdAutoBenchBack`                  | `auto_bench_back.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchFront`                 | `auto_bench_front.png`                        | Assembler |\n| `bloxdTextureIdAutoBenchSide`                  | `auto_bench_side.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchSideRunning`           | `auto_bench_side_running0.png` (0-3)          | Assembler |\n| `bloxdTextureIdAutoBenchTop`                   | `auto_bench_top.png`                          | Assembler |\n| `bloxdTextureIdAutocrafterBottom`              | `autocrafter_bottom.png`                      | Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteBottom`        | `autocrafter_lunite_bottom.png`               | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteSide`          | `autocrafter_lunite_side.png`                 | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterSide`                | `autocrafter_side.png`                        | Auto Crafter |\n| `bloxdTextureIdBananaBlockSide`                | `banana_block_side.png`                       | Banana Block |\n| `bloxdTextureIdBananaBlockTop`                 | `banana_block_top.png`                        | Banana Block |\n| `bloxdTextureIdBatteryCasing`                  | `battery_casing.png`                          | Battery Casing, Battery Controller |\n| `bloxdTextureIdBatteryCell`                    | `battery_cell.png`                            | Battery Cell |\n| `bloxdTextureIdBatteryCellBottom`              | `battery_cell_bottom.png`                     | Battery Cell |\n| `bloxdTextureIdBatteryCellRunning`             | `battery_cell_running0.png` (0-3)             | Battery Cell |\n| `bloxdTextureIdBatteryCellTop`                 | `battery_cell_top.png`                        | Battery Cell |\n| `bloxdTextureIdBatteryControllerFront`         | `battery_controller_front.png`                | Battery Controller |\n| `bloxdTextureIdBatteryControllerFrontRunning`  | `battery_controller_front_running0.png` (0-3) | Battery Controller |\n| `bloxdTextureIdBeacon`                         | `beacon.png`                                  | Beacon |\n| `bloxdTextureIdBedrock`                        | `bedrock.png`                                 | Bedrock |\n| `bloxdTextureIdBeetrootBlockBottom`            | `beetroot_block_bottom.png`                   | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockSide`              | `beetroot_block_side.png`                     | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockTop`               | `beetroot_block_top.png`                      | Beetroot Block |\n| `bloxdTextureIdBeltDropSide`                   | `belt_drop_side.png`                          | Belt Drop |\n| `bloxdTextureIdBeltDropTop`                    | `belt_drop_top.png`                           | Belt Drop |\n| `bloxdTextureIdBeltLiftSide`                   | `belt_lift_side.png`                          | Belt Lift |\n| `bloxdTextureIdBeltLiftTop`                    | `belt_lift_top.png`                           | Belt Lift |\n| `bloxdTextureIdBeltLoaderSlabFront`            | `belt_loader_slab_front.png`                  | Belt Loader |\n| `bloxdTextureIdBeltLoaderTop`                  | `belt_loader_top.png`                         | Belt Loader |\n| `bloxdTextureIdBeltTunnelBack`                 | `belt_tunnel_back.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelExitTop`              | `belt_tunnel_exit_top.png`                    | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelMouth`                | `belt_tunnel_mouth.png`                       | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelSide`                 | `belt_tunnel_side.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelTop`                  | `belt_tunnel_top.png`                         | Belt Tunnel |\n| `bloxdTextureIdBlackConcrete`                  | `black_concrete.png`                          | Black Concrete, Black Concrete Slab, Black Concrete Stairs |\n| `bloxdTextureIdBlackGlazedTerracotta`          | `black_glazed_terracotta.png`                 | Black Ceramic |\n| `bloxdTextureIdBlackPlanks`                    | `black_planks.png`                            | Black Planks |\n| `bloxdTextureIdBlackPortal`                    | `black_portal0.png` (0-3)                     | Black Portal |\n| `bloxdTextureIdBlackSpawnBlockSide`            | `black_spawn_block_side.png`                  | Spawn Block (Black) |\n| `bloxdTextureIdBlackSpawnBlockTop`             | `black_spawn_block_top.png`                   | Spawn Block (Black) |\n| `bloxdTextureIdBlockDestroyerTntSide`          | `block_destroyer_tnt_side.png`                | Block Destroyer TNT |\n| `bloxdTextureIdBlockDestroyerTntTop`           | `block_destroyer_tnt_top.png`                 | Block Destroyer TNT |\n| `bloxdTextureIdBlueConcrete`                   | `blue_concrete.png`                           | Blue Concrete, Blue Concrete Slab, Blue Concrete Stairs |\n| `bloxdTextureIdBlueGenSpawnCoal`               | `blue_gen_spawn_coal.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnIron`               | `blue_gen_spawn_iron.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnTop`                | `blue_gen_spawn_top.png`                      | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGlazedTerracotta`           | `blue_glazed_terracotta.png`                  | Blue Ceramic |\n| `bloxdTextureIdBlueLuckyBlock`                 | `blue_lucky_block.png`                        | Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockRare`             | `blue_lucky_block_rare.png`                   | Rare Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockSuper`            | `blue_lucky_block_super.png`                  | Super Armour Lucky Block |\n| `bloxdTextureIdBluePlanks`                     | `blue_planks.png`                             | Blue Planks |\n| `bloxdTextureIdBluePortal`                     | `blue_portal0.png` (0-3)                      | Blue Portal |\n| `bloxdTextureIdBlueSpawnBlockSide`             | `blue_spawn_block_side.png`                   | Spawn Block (Blue) |\n| `bloxdTextureIdBlueSpawnBlockTop`              | `blue_spawn_block_top.png`                    | Goal Block (Blue), Spawn Block (Blue) |\n| `bloxdTextureIdBoneBlockSide`                  | `bone_block_side.png`                         | Bone Block |\n| `bloxdTextureIdBoneBlockTop`                   | `bone_block_top.png`                          | Bone Block |\n| `bloxdTextureIdBookshelf`                      | `bookshelf.png`                               | Bookshelf |\n| `bloxdTextureIdBookshelf1`                     | `bookshelf_1.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf2`                     | `bookshelf_2.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf3`                     | `bookshelf_3.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf4`                     | `bookshelf_4.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf5`                     | `bookshelf_5.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelfEmpty`                 | `bookshelf_empty.png`                         | Empty Bookshelf |\n| `bloxdTextureIdBouncyBombBlock`                | `bouncy_bomb_block.png`                       | Bouncy Bomb Block |\n| `bloxdTextureIdBowlingAlleyFloor`              | `bowling_alley_floor.png`                     | Bowling Alley Floor |\n| `bloxdTextureIdBreadBlockBack`                 | `bread_block_back.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockFront`                | `bread_block_front.png`                       | Bread Block |\n| `bloxdTextureIdBreadBlockSide`                 | `bread_block_side.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockTop`                  | `bread_block_top.png`                         | Bread Block |\n| `bloxdTextureIdBrick`                          | `brick.png`                                   | Bricks, Bricks Slab, Bricks Stairs |\n| `bloxdTextureIdBrownConcrete`                  | `brown_concrete.png`                          | Brown Concrete, Brown Concrete Slab, Brown Concrete Stairs |\n| `bloxdTextureIdBrownGlazedTerracotta`          | `brown_glazed_terracotta.png`                 | Brown Ceramic |\n| `bloxdTextureIdBrownMushroomBlock`             | `brown_mushroom_block.png`                    | Brown Mushroom Block |\n| `bloxdTextureIdBrownPlanks`                    | `brown_planks.png`                            | Brown Planks |\n| `bloxdTextureIdBrownPortal`                    | `brown_portal0.png` (0-3)                     | Brown Portal |\n| `bloxdTextureIdBrownSpawnBlockSide`            | `brown_spawn_block_side.png`                  | Spawn Block (Brown) |\n| `bloxdTextureIdBrownSpawnBlockTop`             | `brown_spawn_block_top.png`                   | Spawn Block (Brown) |\n| `bloxdTextureIdBuildingLuckyBlock`             | `building_lucky_block.png`                    | Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockRare`         | `building_lucky_block_rare.png`               | Rare Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockSuper`        | `building_lucky_block_super.png`              | Super Building Lucky Block |\n| `bloxdTextureIdBurnerDrillBack`                | `burner_drill_back.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillBottom`              | `burner_drill_bottom.png`                     | Burner Drill |\n| `bloxdTextureIdBurnerDrillFront`               | `burner_drill_front.png`                      | Burner Drill |\n| `bloxdTextureIdBurnerDrillSide`                | `burner_drill_side.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillSideRunning`         | `burner_drill_side_running0.png` (0-3)        | Burner Drill |\n| `bloxdTextureIdBurnerDrillTop`                 | `burner_drill_top.png`                        | Burner Drill |\n| `bloxdTextureIdCactusDry`                      | `cactus_dry.png`                              | Dry Fat Cactus |\n| `bloxdTextureIdCactusTop`                      | `cactus_top.png`                              | Fat Cactus |\n| `bloxdTextureIdCarrotBlockBottom`              | `carrot_block_bottom.png`                     | Carrot Block |\n| `bloxdTextureIdCarrotBlockSide`                | `carrot_block_side.png`                       | Carrot Block |\n| `bloxdTextureIdCarrotBlockTop`                 | `carrot_block_top.png`                        | Carrot Block, Carrot Helper |\n| `bloxdTextureIdCarvedMessyStone`               | `carved_messy_stone.png`                      | Carved Messy Stone |\n| `bloxdTextureIdCarvedPumpkin`                  | `carved_pumpkin.png`                          | Carved Pumpkin |\n| `bloxdTextureIdCentrifugeBack`                 | `centrifuge_back.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeBackRunning`          | `centrifuge_back_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeBottom`               | `centrifuge_bottom.png`                       | Centrifuge |\n| `bloxdTextureIdCentrifugeSide`                 | `centrifuge_side.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlip`             | `centrifuge_side_flip.png`                    | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlipRunning`      | `centrifuge_side_flip_running0.png` (0-3)     | Centrifuge |\n| `bloxdTextureIdCentrifugeSideRunning`          | `centrifuge_side_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeTop`                  | `centrifuge_top.png`                          | Centrifuge |\n| `bloxdTextureIdChalk`                          | `chalk.png`                                   | Chalk |\n| `bloxdTextureIdChalkBlack`                     | `chalk_black.png`                             | Black Chalk, Black Chalk Slab, Black Chalk Stairs |\n| `bloxdTextureIdChalkBlue`                      | `chalk_blue.png`                              | Blue Chalk, Blue Chalk Slab, Blue Chalk Stairs |\n| `bloxdTextureIdChalkBricksBlack`               | `chalk_bricks_black.png`                      | Black Chalk Bricks, Black Chalk Bricks Slab, Black Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBlue`                | `chalk_bricks_blue.png`                       | Blue Chalk Bricks, Blue Chalk Bricks Slab, Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBrown`               | `chalk_bricks_brown.png`                      | Brown Chalk Bricks, Brown Chalk Bricks Slab, Brown Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksCyan`                | `chalk_bricks_cyan.png`                       | Cyan Chalk Bricks, Cyan Chalk Bricks Slab, Cyan Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGray`                | `chalk_bricks_gray.png`                       | Gray Chalk Bricks, Gray Chalk Bricks Slab, Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGreen`               | `chalk_bricks_green.png`                      | Green Chalk Bricks, Green Chalk Bricks Slab, Green Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightBlue`           | `chalk_bricks_light_blue.png`                 | Light Blue Chalk Bricks, Light Blue Chalk Bricks Slab, Light Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightGray`           | `chalk_bricks_light_gray.png`                 | Light Gray Chalk Bricks, Light Gray Chalk Bricks Slab, Light Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLime`                | `chalk_bricks_lime.png`                       | Lime Chalk Bricks, Lime Chalk Bricks Slab, Lime Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksMagenta`             | `chalk_bricks_magenta.png`                    | Magenta Chalk Bricks, Magenta Chalk Bricks Slab, Magenta Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksOrange`              | `chalk_bricks_orange.png`                     | Orange Chalk Bricks, Orange Chalk Bricks Slab, Orange Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPink`                | `chalk_bricks_pink.png`                       | Pink Chalk Bricks, Pink Chalk Bricks Slab, Pink Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPurple`              | `chalk_bricks_purple.png`                     | Purple Chalk Bricks, Purple Chalk Bricks Slab, Purple Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksRed`                 | `chalk_bricks_red.png`                        | Red Chalk Bricks, Red Chalk Bricks Slab, Red Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksSlabSideBlack`       | `chalk_bricks_slab_side_black.png`            | Black Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBlue`        | `chalk_bricks_slab_side_blue.png`             | Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBrown`       | `chalk_bricks_slab_side_brown.png`            | Brown Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideCyan`        | `chalk_bricks_slab_side_cyan.png`             | Cyan Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGray`        | `chalk_bricks_slab_side_gray.png`             | Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGreen`       | `chalk_bricks_slab_side_green.png`            | Green Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightBlue`   | `chalk_bricks_slab_side_light_blue.png`       | Light Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightGray`   | `chalk_bricks_slab_side_light_gray.png`       | Light Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLime`        | `chalk_bricks_slab_side_lime.png`             | Lime Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideMagenta`     | `chalk_bricks_slab_side_magenta.png`          | Magenta Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideOrange`      | `chalk_bricks_slab_side_orange.png`           | Orange Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePink`        | `chalk_bricks_slab_side_pink.png`             | Pink Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePurple`      | `chalk_bricks_slab_side_purple.png`           | Purple Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideRed`         | `chalk_bricks_slab_side_red.png`              | Red Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideWhite`       | `chalk_bricks_slab_side_white.png`            | White Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideYellow`      | `chalk_bricks_slab_side_yellow.png`           | Yellow Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksWhite`               | `chalk_bricks_white.png`                      | White Chalk Bricks, White Chalk Bricks Slab, White Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksYellow`              | `chalk_bricks_yellow.png`                     | Yellow Chalk Bricks, Yellow Chalk Bricks Slab, Yellow Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBrown`                     | `chalk_brown.png`                             | Brown Chalk, Brown Chalk Slab, Brown Chalk Stairs |\n| `bloxdTextureIdChalkCyan`                      | `chalk_cyan.png`                              | Cyan Chalk, Cyan Chalk Slab, Cyan Chalk Stairs |\n| `bloxdTextureIdChalkGray`                      | `chalk_gray.png`                              | Gray Chalk, Gray Chalk Slab, Gray Chalk Stairs |\n| `bloxdTextureIdChalkGreen`                     | `chalk_green.png`                             | Green Chalk, Green Chalk Slab, Green Chalk Stairs |\n| `bloxdTextureIdChalkLightBlue`                 | `chalk_light_blue.png`                        | Light Blue Chalk, Light Blue Chalk Slab, Light Blue Chalk Stairs |\n| `bloxdTextureIdChalkLightGray`                 | `chalk_light_gray.png`                        | Light Gray Chalk, Light Gray Chalk Slab, Light Gray Chalk Stairs |\n| `bloxdTextureIdChalkLime`                      | `chalk_lime.png`                              | Lime Chalk, Lime Chalk Slab, Lime Chalk Stairs |\n| `bloxdTextureIdChalkMagenta`                   | `chalk_magenta.png`                           | Magenta Chalk, Magenta Chalk Slab, Magenta Chalk Stairs |\n| `bloxdTextureIdChalkOrange`                    | `chalk_orange.png`                            | Orange Chalk, Orange Chalk Slab, Orange Chalk Stairs |\n| `bloxdTextureIdChalkPink`                      | `chalk_pink.png`                              | Pink Chalk, Pink Chalk Slab, Pink Chalk Stairs |\n| `bloxdTextureIdChalkPurple`                    | `chalk_purple.png`                            | Purple Chalk, Purple Chalk Slab, Purple Chalk Stairs |\n| `bloxdTextureIdChalkRed`                       | `chalk_red.png`                               | Red Chalk, Red Chalk Slab, Red Chalk Stairs |\n| `bloxdTextureIdChalkWhite`                     | `chalk_white.png`                             | White Chalk, White Chalk Slab, White Chalk Stairs |\n| `bloxdTextureIdChalkYellow`                    | `chalk_yellow.png`                            | Yellow Chalk, Yellow Chalk Slab, Yellow Chalk Stairs |\n| `bloxdTextureIdChargeVaultSide`                | `charge_vault_side.png`                       | Charge Vault |\n| `bloxdTextureIdChargeVaultTop`                 | `charge_vault_top.png`                        | Charge Vault |\n| `bloxdTextureIdChargingPadSide`                | `charging_pad_side.png`                       | Charging Pad |\n| `bloxdTextureIdChargingPadTop`                 | `charging_pad_top.png`                        | Charging Pad |\n| `bloxdTextureIdCheckpointBlock`                | `checkpoint_block.png`                        | Checkpoint Block |\n| `bloxdTextureIdCherryBlockBottom`              | `cherry_block_bottom.png`                     | Cherry Block |\n| `bloxdTextureIdCherryBlockSide`                | `cherry_block_side.png`                       | Cherry Block |\n| `bloxdTextureIdCherryBlockTop`                 | `cherry_block_top.png`                        | Cherry Block |\n| `bloxdTextureIdChestBack`                      | `chest_back.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestDoubleBackHi`              | `chest_double_back_hi.png`                    | Chest |\n| `bloxdTextureIdChestDoubleBackLo`              | `chest_double_back_lo.png`                    | Chest |\n| `bloxdTextureIdChestDoubleFrontHi`             | `chest_double_front_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleFrontLo`             | `chest_double_front_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Hi`              | `chest_double_top_1_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Lo`              | `chest_double_top_1_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Hi`              | `chest_double_top_2_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Lo`              | `chest_double_top_2_lo.png`                   | Chest |\n| `bloxdTextureIdChestFront`                     | `chest_front.png`                             | Chest, Loot Chest |\n| `bloxdTextureIdChestSide`                      | `chest_side.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestTop`                       | `chest_top.png`                               | Chest, Loot Chest |\n| `bloxdTextureIdChiliPepperBlockBottom`         | `chili_pepper_block_bottom.png`               | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockSide`           | `chili_pepper_block_side.png`                 | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockTop`            | `chili_pepper_block_top.png`                  | Chili Pepper Block |\n| `bloxdTextureIdChiseledRedSandstone`           | `chiseled_red_sandstone.png`                  | Engraved Red Sandstone, Engraved Red Sandstone Slab, Engraved Red Sandstone Stairs |\n| `bloxdTextureIdChiseledSandstone`              | `chiseled_sandstone.png`                      | Engraved Sandstone, Engraved Sandstone Slab, Engraved Sandstone Stairs |\n| `bloxdTextureIdClay`                           | `clay.png`                                    | Clay |\n| `bloxdTextureIdCoalBlock`                      | `coal_block.png`                              | Block of Coal |\n| `bloxdTextureIdCoalDeposit`                    | `coal_deposit.png`                            | Coal Deposit |\n| `bloxdTextureIdCoalOre`                        | `coal_ore.png`                                | Coal Ore |\n| `bloxdTextureIdCoarseDirt`                     | `coarse_dirt.png`                             | Messy Dirt |\n| `bloxdTextureIdCoconutBlockBottom`             | `coconut_block_bottom.png`                    | Coconut Block |\n| `bloxdTextureIdCoconutBlockSide`               | `coconut_block_side.png`                      | Coconut Block |\n| `bloxdTextureIdCoconutBlockTop`                | `coconut_block_top.png`                       | Coconut Block |\n| `bloxdTextureIdCodeBlock`                      | `code_block.png`                              | Code Block |\n| `bloxdTextureIdColliderBottom`                 | `collider_bottom.png`                         | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideOff`                | `collider_side_off.png`                       | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideRunning`            | `collider_side_running0.png` (0-15)           | Collider, _Collider Focus |\n| `bloxdTextureIdColliderTop`                    | `collider_top.png`                            | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdCometHeart`                     | `comet_heart.png`                             | Comet Heart |\n| `bloxdTextureIdCometOre`                       | `comet_ore.png`                               | Comet Ore |\n| `bloxdTextureIdCompressedMessyStone`           | `compressed_messy_stone.png`                  | Compressed Messy Stone |\n| `bloxdTextureIdCondenserBack`                  | `condenser_back.png`                          | Condenser |\n| `bloxdTextureIdCondenserBackRunning`           | `condenser_back_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserBottom`                | `condenser_bottom.png`                        | Condenser |\n| `bloxdTextureIdCondenserSide`                  | `condenser_side.png`                          | Condenser |\n| `bloxdTextureIdCondenserSideFlip`              | `condenser_side_flip.png`                     | Condenser |\n| `bloxdTextureIdCondenserSideFlipRunning`       | `condenser_side_flip_running0.png` (0-3)      | Condenser |\n| `bloxdTextureIdCondenserSideRunning`           | `condenser_side_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserTop`                   | `condenser_top.png`                           | Condenser |\n| `bloxdTextureIdConveyorBeltBottom`             | `conveyor_belt_bottom.png`                    | Belt Drop, Belt Lift, Belt Loader, Belt Tunnel, Conveyor Belt, Express Belt, Fast Belt, Fast Loader, Sorting Gate, Splitter |\n| `bloxdTextureIdConveyorBeltSlabSide`           | `conveyor_belt_slab_side.png`                 | Belt Loader, Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTop`                | `conveyor_belt_top.png`                       | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnLeft`           | `conveyor_belt_turn_left.png`                 | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnRight`          | `conveyor_belt_turn_right.png`                | Conveyor Belt |\n| `bloxdTextureIdCoolantChannel`                 | `coolant_channel0.png` (0-3)                  | Coolant Channel |\n| `bloxdTextureIdCoolantMixerBack`               | `coolant_mixer_back.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBackRunning`        | `coolant_mixer_back_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBottom`             | `coolant_mixer_bottom.png`                    | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSide`               | `coolant_mixer_side.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlip`           | `coolant_mixer_side_flip.png`                 | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlipRunning`    | `coolant_mixer_side_flip_running0.png` (0-3)  | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideRunning`        | `coolant_mixer_side_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerTop`                | `coolant_mixer_top.png`                       | Coolant Mixer |\n| `bloxdTextureIdCopperBlock`                    | `copper_block.png`                            | Copper Block |\n| `bloxdTextureIdCopperDeposit`                  | `copper_deposit.png`                          | Copper Deposit |\n| `bloxdTextureIdCopperOre`                      | `copper_ore.png`                              | Copper Ore |\n| `bloxdTextureIdCornBlockBottom`                | `corn_block_bottom.png`                       | Corn Block |\n| `bloxdTextureIdCornBlockSide`                  | `corn_block_side.png`                         | Corn Block |\n| `bloxdTextureIdCornBlockTop`                   | `corn_block_top.png`                          | Corn Block |\n| `bloxdTextureIdCraftingTableTop`               | `crafting_table_top.png`                      | Auto Crafter, Lunite Auto Crafter |\n| `bloxdTextureIdCrate`                          | `crate.png`                                   | Carrot Helper, Crate, Hollow Crate, Melon Helper, Wheat Helper |\n| `bloxdTextureIdCropHarvesterBack`              | `crop_harvester_back.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterBackRunning`       | `crop_harvester_back_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterFront`             | `crop_harvester_front.png`                    | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSide`              | `crop_harvester_side.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSideRunning`       | `crop_harvester_side_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterTop`               | `crop_harvester_top.png`                      | Crop Harvester |\n| `bloxdTextureIdCrusherBack`                    | `crusher_back.png`                            | Crusher |\n| `bloxdTextureIdCrusherFront`                   | `crusher_front.png`                           | Crusher |\n| `bloxdTextureIdCrusherSide`                    | `crusher_side.png`                            | Crusher |\n| `bloxdTextureIdCrusherSideRunning`             | `crusher_side_running0.png` (0-3)             | Crusher |\n| `bloxdTextureIdCrusherTop`                     | `crusher_top.png`                             | Crusher |\n| `bloxdTextureIdCrystalBlock`                   | `crystal_block.png`                           | Crystal Block |\n| `bloxdTextureIdCrystalVatBack`                 | `crystal_vat_back.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatFront`                | `crystal_vat_front.png`                       | Crystal Vat |\n| `bloxdTextureIdCrystalVatSide`                 | `crystal_vat_side.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatSideRunning`          | `crystal_vat_side_running0.png` (0-3)         | Crystal Vat |\n| `bloxdTextureIdCrystalVatTop`                  | `crystal_vat_top.png`                         | Crystal Vat |\n| `bloxdTextureIdCustomLobbyBlockSide`           | `custom_lobby_block_side.png`                 | Custom Lobby Block |\n| `bloxdTextureIdCustomLobbyBlockTop`            | `custom_lobby_block_top.png`                  | Custom Lobby Block |\n| `bloxdTextureIdCutRedSandstone`                | `cut_red_sandstone.png`                       | Marked Red Sandstone, Marked Red Sandstone Slab, Marked Red Sandstone Stairs |\n| `bloxdTextureIdCutSandstone`                   | `cut_sandstone.png`                           | Marked Sandstone, Marked Sandstone Slab, Marked Sandstone Stairs |\n| `bloxdTextureIdCyanConcrete`                   | `cyan_concrete.png`                           | Cyan Concrete, Cyan Concrete Slab, Cyan Concrete Stairs |\n| `bloxdTextureIdCyanGenSpawnCoal`               | `cyan_gen_spawn_coal.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnIron`               | `cyan_gen_spawn_iron.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnTop`                | `cyan_gen_spawn_top.png`                      | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGlazedTerracotta`           | `cyan_glazed_terracotta.png`                  | Cyan Ceramic |\n| `bloxdTextureIdCyanPlanks`                     | `cyan_planks.png`                             | Cyan Planks |\n| `bloxdTextureIdCyanPortal`                     | `cyan_portal0.png` (0-3)                      | Cyan Portal |\n| `bloxdTextureIdCyanSpawnBlockSide`             | `cyan_spawn_block_side.png`                   | Spawn Block (Cyan) |\n| `bloxdTextureIdCyanSpawnBlockTop`              | `cyan_spawn_block_top.png`                    | Spawn Block (Cyan) |\n| `bloxdTextureIdDarkGreenBricks`                | `dark_green_bricks.png`                       | Dark Green Bricks |\n| `bloxdTextureIdDarkstone`                      | `darkstone.png`                               | Darkstone |\n| `bloxdTextureIdDarkstoneBricks`                | `darkstone_bricks.png`                        | Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksCracked`         | `darkstone_bricks_cracked.png`                | Cracked Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksLava`            | `darkstone_bricks_lava.png`                   | Molten Darkstone Bricks |\n| `bloxdTextureIdDarkstoneEngraved`              | `darkstone_engraved.png`                      | Engraved Darkstone |\n| `bloxdTextureIdDarkstoneSmooth`                | `darkstone_smooth.png`                        | Smooth Darkstone |\n| `bloxdTextureIdDeepDrillBack`                  | `deep_drill_back.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillBottom`                | `deep_drill_bottom.png`                       | Deep Drill |\n| `bloxdTextureIdDeepDrillFront`                 | `deep_drill_front.png`                        | Deep Drill |\n| `bloxdTextureIdDeepDrillSide`                  | `deep_drill_side.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillSideRunning`           | `deep_drill_side_running0.png` (0-3)          | Deep Drill |\n| `bloxdTextureIdDeepDrillTop`                   | `deep_drill_top.png`                          | Deep Drill |\n| `bloxdTextureIdDenseSiloSide`                  | `dense_silo_side.png`                         | Dense Silo |\n| `bloxdTextureIdDenseSiloTop`                   | `dense_silo_top.png`                          | Dense Silo |\n| `bloxdTextureIdDiamondBlock`                   | `diamond_block.png`                           | Block of Diamond |\n| `bloxdTextureIdDiamondGenSpawnSide`            | `diamond_gen_spawn_side.png`                  | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondGenSpawnTop`             | `diamond_gen_spawn_top.png`                   | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondOre`                     | `diamond_ore.png`                             | Diamond Ore |\n| `bloxdTextureIdDioriteBrick`                   | `diorite_brick.png`                           | Diorite Bricks, Diorite Bricks Slab, Diorite Bricks Stairs |\n| `bloxdTextureIdDirt`                           | `dirt.png`                                    | Dirt, Dirt Slab, Dry Grass Block, Grass Block, Jungle Grass Block, Pine Grass Block |\n| `bloxdTextureIdDropLocationBlockSide`          | `drop_location_block_side.png`                | Drop Location Block |\n| `bloxdTextureIdDropLocationBlockTop`           | `drop_location_block_top.png`                 | Drop Location Block |\n| `bloxdTextureIdDropPad`                        | `drop_pad.png`                                | Drop Pad |\n| `bloxdTextureIdDryGrassBlock`                  | `dry_grass_block.png`                         | Dry Grass Block, Dry Grass Slab, Overgrown Dry Grass Block |\n| `bloxdTextureIdDryGrassBlockSide`              | `dry_grass_block_side.png`                    | Dry Grass Block |\n| `bloxdTextureIdElectricDrillBack`              | `electric_drill_back.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillBottom`            | `electric_drill_bottom.png`                   | Electric Drill |\n| `bloxdTextureIdElectricDrillFront`             | `electric_drill_front.png`                    | Electric Drill |\n| `bloxdTextureIdElectricDrillSide`              | `electric_drill_side.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillSideRunning`       | `electric_drill_side_running0.png` (0-3)      | Electric Drill |\n| `bloxdTextureIdElectricDrillTop`               | `electric_drill_top.png`                      | Electric Drill |\n| `bloxdTextureIdEmeraldBlock`                   | `emerald_block.png`                           | Block of Emerald |\n| `bloxdTextureIdEmeraldOre`                     | `emerald_ore.png`                             | Emerald Ore |\n| `bloxdTextureIdEndStone`                       | `end_stone.png`                               | Yellowstone |\n| `bloxdTextureIdEngravedAndesite`               | `engraved_andesite.png`                       | Engraved Andesite, Engraved Andesite Slab, Engraved Andesite Stairs |\n| `bloxdTextureIdEngravedDiorite`                | `engraved_diorite.png`                        | Engraved Diorite, Engraved Diorite Slab, Engraved Diorite Stairs |\n| `bloxdTextureIdEngravedGranite`                | `engraved_granite.png`                        | Engraved Granite, Engraved Granite Slab, Engraved Granite Stairs |\n| `bloxdTextureIdEvilLuckyBlock`                 | `evil_lucky_block.png`                        | Evil Lucky Block |\n| `bloxdTextureIdEvilLuckyBlockFace`             | `evil_lucky_block_face.png`                   | Evil Lucky Block |\n| `bloxdTextureIdExplosivePaintBlackSide`        | `explosive_paint_black_side.png`              | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlackTop`         | `explosive_paint_black_top.png`               | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueSide`         | `explosive_paint_blue_side.png`               | Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueTop`          | `explosive_paint_blue_top.png`                | Blue Paintball Explosive, Goal Block (Blue) |\n| `bloxdTextureIdExplosivePaintBrownSide`        | `explosive_paint_brown_side.png`              | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBrownTop`         | `explosive_paint_brown_top.png`               | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanSide`         | `explosive_paint_cyan_side.png`               | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanTop`          | `explosive_paint_cyan_top.png`                | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGraySide`         | `explosive_paint_gray_side.png`               | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGrayTop`          | `explosive_paint_gray_top.png`                | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenSide`        | `explosive_paint_green_side.png`              | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenTop`         | `explosive_paint_green_top.png`               | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueSide`    | `explosive_paint_light_blue_side.png`         | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueTop`     | `explosive_paint_light_blue_top.png`          | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGraySide`    | `explosive_paint_light_gray_side.png`         | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGrayTop`     | `explosive_paint_light_gray_top.png`          | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeSide`         | `explosive_paint_lime_side.png`               | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeTop`          | `explosive_paint_lime_top.png`                | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaSide`      | `explosive_paint_magenta_side.png`            | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaTop`       | `explosive_paint_magenta_top.png`             | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeSide`       | `explosive_paint_orange_side.png`             | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeTop`        | `explosive_paint_orange_top.png`              | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkSide`         | `explosive_paint_pink_side.png`               | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkTop`          | `explosive_paint_pink_top.png`                | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleSide`       | `explosive_paint_purple_side.png`             | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleTop`        | `explosive_paint_purple_top.png`              | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlack`       | `explosive_paint_quick_black.png`             | Black Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlue`        | `explosive_paint_quick_blue.png`              | Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBrown`       | `explosive_paint_quick_brown.png`             | Brown Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickCyan`        | `explosive_paint_quick_cyan.png`              | Cyan Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGray`        | `explosive_paint_quick_gray.png`              | Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGreen`       | `explosive_paint_quick_green.png`             | Green Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightBlue`   | `explosive_paint_quick_light_blue.png`        | Light Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightGray`   | `explosive_paint_quick_light_gray.png`        | Light Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLime`        | `explosive_paint_quick_lime.png`              | Lime Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickMagenta`     | `explosive_paint_quick_magenta.png`           | Magenta Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickOrange`      | `explosive_paint_quick_orange.png`            | Orange Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPink`        | `explosive_paint_quick_pink.png`              | Pink Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPurple`      | `explosive_paint_quick_purple.png`            | Purple Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickRed`         | `explosive_paint_quick_red.png`               | Red Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickWhite`       | `explosive_paint_quick_white.png`             | White Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickYellow`      | `explosive_paint_quick_yellow.png`            | Yellow Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedSide`          | `explosive_paint_red_side.png`                | Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedTop`           | `explosive_paint_red_top.png`                 | Goal Block (Red), Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlack`     | `explosive_paint_seeking_black.png`           | Black Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlue`      | `explosive_paint_seeking_blue.png`            | Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBrown`     | `explosive_paint_seeking_brown.png`           | Brown Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingCyan`      | `explosive_paint_seeking_cyan.png`            | Cyan Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGray`      | `explosive_paint_seeking_gray.png`            | Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGreen`     | `explosive_paint_seeking_green.png`           | Green Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightBlue` | `explosive_paint_seeking_light_blue.png`      | Light Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightGray` | `explosive_paint_seeking_light_gray.png`      | Light Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLime`      | `explosive_paint_seeking_lime.png`            | Lime Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingMagenta`   | `explosive_paint_seeking_magenta.png`         | Magenta Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingOrange`    | `explosive_paint_seeking_orange.png`          | Orange Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPink`      | `explosive_paint_seeking_pink.png`            | Pink Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPurple`    | `explosive_paint_seeking_purple.png`          | Purple Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingRed`       | `explosive_paint_seeking_red.png`             | Red Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingWhite`     | `explosive_paint_seeking_white.png`           | White Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingYellow`    | `explosive_paint_seeking_yellow.png`          | Yellow Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlack`      | `explosive_paint_sticky_black.png`            | Black Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlue`       | `explosive_paint_sticky_blue.png`             | Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBrown`      | `explosive_paint_sticky_brown.png`            | Brown Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyCyan`       | `explosive_paint_sticky_cyan.png`             | Cyan Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGray`       | `explosive_paint_sticky_gray.png`             | Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGreen`      | `explosive_paint_sticky_green.png`            | Green Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightBlue`  | `explosive_paint_sticky_light_blue.png`       | Light Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightGray`  | `explosive_paint_sticky_light_gray.png`       | Light Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLime`       | `explosive_paint_sticky_lime.png`             | Lime Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyMagenta`    | `explosive_paint_sticky_magenta.png`          | Magenta Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyOrange`     | `explosive_paint_sticky_orange.png`           | Orange Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPink`       | `explosive_paint_sticky_pink.png`             | Pink Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPurple`     | `explosive_paint_sticky_purple.png`           | Purple Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyRed`        | `explosive_paint_sticky_red.png`              | Red Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyWhite`      | `explosive_paint_sticky_white.png`            | White Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyYellow`     | `explosive_paint_sticky_yellow.png`           | Yellow Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteSide`        | `explosive_paint_white_side.png`              | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteTop`         | `explosive_paint_white_top.png`               | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowSide`       | `explosive_paint_yellow_side.png`             | Yellow Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowTop`        | `explosive_paint_yellow_top.png`              | Yellow Paintball Explosive |\n| `bloxdTextureIdExpressBeltSlabSide`            | `express_belt_slab_side.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTop`                 | `express_belt_top.png`                        | Express Belt |\n| `bloxdTextureIdExpressBeltTurnLeft`            | `express_belt_turn_left.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTurnRight`           | `express_belt_turn_right.png`                 | Express Belt |\n| `bloxdTextureIdExtraCompressedMessyStone`      | `extra_compressed_messy_stone.png`            | Extra Compressed Messy Stone |\n| `bloxdTextureIdFallenCherryLeavesSide`         | `fallen_cherry_leaves_side.png`               | Fallen Cherry Leaves |\n| `bloxdTextureIdFallenMapleLeavesSide`          | `fallen_maple_leaves_side.png`                | Fallen Maple Leaves |\n| `bloxdTextureIdFarmland`                       | `farmland.png`                                | Tilled Soil |\n| `bloxdTextureIdFastBeltSlabSide`               | `fast_belt_slab_side.png`                     | Fast Belt, Fast Loader |\n| `bloxdTextureIdFastBeltTop`                    | `fast_belt_top.png`                           | Fast Belt |\n| `bloxdTextureIdFastBeltTurnLeft`               | `fast_belt_turn_left.png`                     | Fast Belt |\n| `bloxdTextureIdFastBeltTurnRight`              | `fast_belt_turn_right.png`                    | Fast Belt |\n| `bloxdTextureIdFastLoaderSlabFront`            | `fast_loader_slab_front.png`                  | Fast Loader |\n| `bloxdTextureIdFastLoaderTop`                  | `fast_loader_top.png`                         | Fast Loader |\n| `bloxdTextureIdFertilisedSoil`                 | `fertilised_soil.png`                         | Fertilised Soil |\n| `bloxdTextureIdFinishBlock`                    | `finish_block.png`                            | Finish Block |\n| `bloxdTextureIdFireballBlock`                  | `fireball_block.png`                          | Fireball Block |\n| `bloxdTextureIdFluidTank`                      | `fluid_tank.png`                              | Fluid Tank |\n| `bloxdTextureIdFluidTankFill1`                 | `fluid_tank_fill1_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill2`                 | `fluid_tank_fill2_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill3`                 | `fluid_tank_fill3_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill4`                 | `fluid_tank_fill4_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFoodLuckyBlock`                 | `food_lucky_block.png`                        | Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockRare`             | `food_lucky_block_rare.png`                   | Rare Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockSuper`            | `food_lucky_block_super.png`                  | Super Food Lucky Block |\n| `bloxdTextureIdForgeHopperTop`                 | `forge_hopper_top.png`                        | Forge Hopper |\n| `bloxdTextureIdFuelPort`                       | `fuel_port.png`                               | Reactor Port |\n| `bloxdTextureIdFuelRod`                        | `fuel_rod0.png` (0-3)                         | Fuel Rod |\n| `bloxdTextureIdGeneratorSide`                  | `generator_side.png`                          | Generator |\n| `bloxdTextureIdGeneratorSideRunning`           | `generator_side_running0.png` (0-3)           | Generator |\n| `bloxdTextureIdGeneratorTop`                   | `generator_top.png`                           | Generator |\n| `bloxdTextureIdGhostChestBack`                 | `ghost_chest_back.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestFront`                | `ghost_chest_front.png`                       | Ghost Chest |\n| `bloxdTextureIdGhostChestSide`                 | `ghost_chest_side.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestTop`                  | `ghost_chest_top.png`                         | Ghost Chest |\n| `bloxdTextureIdGhostLuckyBlock`                | `ghost_lucky_block.png`                       | Ghost Lucky Block |\n| `bloxdTextureIdGhostMysteryBlock`              | `ghost_mystery_block.png`                     | Ghost Mystery Block |\n| `bloxdTextureIdGlass`                          | `glass.png`                                   | Glass, Glass Pane |\n| `bloxdTextureIdGlassBlack`                     | `glass_black.png`                             | Black Glass, Black Glass Pane, Black One Way Glass |\n| `bloxdTextureIdGlassBlue`                      | `glass_blue.png`                              | Blue Glass, Blue Glass Pane, Blue One Way Glass |\n| `bloxdTextureIdGlassBrown`                     | `glass_brown.png`                             | Brown Glass, Brown Glass Pane, Brown One Way Glass |\n| `bloxdTextureIdGlassCyan`                      | `glass_cyan.png`                              | Cyan Glass, Cyan Glass Pane, Cyan One Way Glass |\n| `bloxdTextureIdGlassGray`                      | `glass_gray.png`                              | Gray Glass, Gray Glass Pane, Gray One Way Glass |\n| `bloxdTextureIdGlassGreen`                     | `glass_green.png`                             | Green Glass, Green Glass Pane, Green One Way Glass |\n| `bloxdTextureIdGlassLightBlue`                 | `glass_light_blue.png`                        | Light Blue Glass, Light Blue Glass Pane, Light Blue One Way Glass |\n| `bloxdTextureIdGlassLightGray`                 | `glass_light_gray.png`                        | Light Gray Glass, Light Gray Glass Pane, Light Gray One Way Glass |\n| `bloxdTextureIdGlassLime`                      | `glass_lime.png`                              | Lime Glass, Lime Glass Pane, Lime One Way Glass |\n| `bloxdTextureIdGlassMagenta`                   | `glass_magenta.png`                           | Magenta Glass, Magenta Glass Pane, Magenta One Way Glass |\n| `bloxdTextureIdGlassOrange`                    | `glass_orange.png`                            | Orange Glass, Orange Glass Pane, Orange One Way Glass |\n| `bloxdTextureIdGlassPink`                      | `glass_pink.png`                              | Pink Glass, Pink Glass Pane, Pink One Way Glass |\n| `bloxdTextureIdGlassPurple`                    | `glass_purple.png`                            | Purple Glass, Purple Glass Pane, Purple One Way Glass |\n| `bloxdTextureIdGlassRed`                       | `glass_red.png`                               | Red Glass, Red Glass Pane, Red One Way Glass |\n| `bloxdTextureIdGlassSilver`                    | `glass_silver.png`                            |  |\n| `bloxdTextureIdGlassWhite`                     | `glass_white.png`                             | White Glass, White Glass Pane, White One Way Glass |\n| `bloxdTextureIdGlassYellow`                    | `glass_yellow.png`                            | Yellow Glass, Yellow Glass Pane, Yellow One Way Glass |\n| `bloxdTextureIdGlowLamp`                       | `glow_lamp.png`                               | Glow Lamp |\n| `bloxdTextureIdGlowstone`                      | `glowstone.png`                               | Golden Decoration |\n| `bloxdTextureIdGoldBlock`                      | `gold_block.png`                              | Block of Gold |\n| `bloxdTextureIdGoldDeposit`                    | `gold_deposit.png`                            | Gold Deposit |\n| `bloxdTextureIdGoldOre`                        | `gold_ore.png`                                | Gold Ore |\n| `bloxdTextureIdGraniteBrick`                   | `granite_brick.png`                           | Granite Bricks, Granite Bricks Slab, Granite Bricks Stairs |\n| `bloxdTextureIdGraphiteBlock`                  | `graphite_block.png`                          | Graphite Block |\n| `bloxdTextureIdGrassBlockSide`                 | `grass_block_side.png`                        | Grass Block |\n| `bloxdTextureIdGrassTop`                       | `grass_top.png`                               | Grass Block, Grass Slab, Overgrown Grass Block |\n| `bloxdTextureIdGravel`                         | `gravel.png`                                  | Gravel |\n| `bloxdTextureIdGrayConcrete`                   | `gray_concrete.png`                           | Dash Road 12, Dash Road 14, Dash Road 16, Dash Road 18, Dash Road 20, Dash Road 22, Dash Road 24, Dash Road 26, Dash Road 28, Dash Road 30, Dash Road 32, Dash Road 34, Dash Road 36, Dash Road 38, Dash Road 40, Dash Road 42, Dash Road 44, Gray Concrete, Gray Concrete Slab, Gray Concrete Stairs |\n| `bloxdTextureIdGrayGenSpawnCoal`               | `gray_gen_spawn_coal.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnIron`               | `gray_gen_spawn_iron.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnTop`                | `gray_gen_spawn_top.png`                      | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGlazedTerracotta`           | `gray_glazed_terracotta.png`                  | Gray Ceramic |\n| `bloxdTextureIdGrayPlanks`                     | `gray_planks.png`                             | Gray Planks |\n| `bloxdTextureIdGrayPortal`                     | `gray_portal0.png` (0-3)                      | Gray Portal |\n| `bloxdTextureIdGraySpawnBlockSide`             | `gray_spawn_block_side.png`                   | Spawn Block (Gray) |\n| `bloxdTextureIdGraySpawnBlockTop`              | `gray_spawn_block_top.png`                    | Spawn Block (Gray) |\n| `bloxdTextureIdGreenBricks`                    | `green_bricks.png`                            | Green Bricks |\n| `bloxdTextureIdGreenConcrete`                  | `green_concrete.png`                          | Green Concrete, Green Concrete Slab, Green Concrete Stairs |\n| `bloxdTextureIdGreenGlazedTerracotta`          | `green_glazed_terracotta.png`                 | Green Ceramic |\n| `bloxdTextureIdGreenLuckyBlock`                | `green_lucky_block.png`                       | Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockRare`            | `green_lucky_block_rare.png`                  | Rare Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockSuper`           | `green_lucky_block_super.png`                 | Super Food Lucky Block |\n| `bloxdTextureIdGreenPlanks`                    | `green_planks.png`                            | Green Planks |\n| `bloxdTextureIdGreenPortal`                    | `green_portal0.png` (0-3)                     | Green Portal |\n| `bloxdTextureIdGreenSpawnBlockSide`            | `green_spawn_block_side.png`                  | Spawn Block (Green) |\n| `bloxdTextureIdGreenSpawnBlockTop`             | `green_spawn_block_top.png`                   | Spawn Block (Green) |\n| `bloxdTextureIdGreenStone`                     | `green_stone.png`                             | Green Stone |\n| `bloxdTextureIdGrenadeBlock`                   | `grenade_block.png`                           | Grenade |\n| `bloxdTextureIdGreyPortal`                     | `grey_portal0.png` (0-3)                      | Grey Portal |\n| `bloxdTextureIdGunLuckyBlock`                  | `gun_lucky_block.png`                         | Gun Lucky Block |\n| `bloxdTextureIdHardenedClay`                   | `hardened_clay.png`                           | Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlack`       | `hardened_clay_stained_black.png`             | Black Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlue`        | `hardened_clay_stained_blue.png`              | Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBrown`       | `hardened_clay_stained_brown.png`             | Brown Baked Clay |\n| `bloxdTextureIdHardenedClayStainedCyan`        | `hardened_clay_stained_cyan.png`              | Cyan Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGray`        | `hardened_clay_stained_gray.png`              | Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGreen`       | `hardened_clay_stained_green.png`             | Green Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLightBlue`   | `hardened_clay_stained_light_blue.png`        | Light Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLime`        | `hardened_clay_stained_lime.png`              | Lime Baked Clay |\n| `bloxdTextureIdHardenedClayStainedMagenta`     | `hardened_clay_stained_magenta.png`           | Magenta Baked Clay |\n| `bloxdTextureIdHardenedClayStainedOrange`      | `hardened_clay_stained_orange.png`            | Orange Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPink`        | `hardened_clay_stained_pink.png`              | Pink Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPurple`      | `hardened_clay_stained_purple.png`            | Purple Baked Clay |\n| `bloxdTextureIdHardenedClayStainedRed`         | `hardened_clay_stained_red.png`               | Red Baked Clay |\n| `bloxdTextureIdHardenedClayStainedSilver`      | `hardened_clay_stained_silver.png`            | Light Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedWhite`       | `hardened_clay_stained_white.png`             | White Baked Clay |\n| `bloxdTextureIdHardenedClayStainedYellow`      | `hardened_clay_stained_yellow.png`            | Yellow Baked Clay |\n| `bloxdTextureIdHarvesterBottom`                | `harvester_bottom.png`                        | Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteBottom`          | `harvester_lunite_bottom.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide0`           | `harvester_lunite_side_0.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide1`           | `harvester_lunite_side_1.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteTop`             | `harvester_lunite_top.png`                    | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterSide0`                 | `harvester_side0.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterSide1`                 | `harvester_side1.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterTop`                   | `harvester_top.png`                           | Auto Harvester |\n| `bloxdTextureIdHayBlockSide`                   | `hay_block_side.png`                          | Hay Bale |\n| `bloxdTextureIdHayBlockTop`                    | `hay_block_top.png`                           | Wheat Helper |\n| `bloxdTextureIdHomesteadCore`                  | `homestead_core.png`                          | Homestead Core |\n| `bloxdTextureIdHomesteadCoreCap`               | `homestead_core_cap.png`                      | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreCrown`             | `homestead_core_crown.png`                    | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreMid`               | `homestead_core_mid0.png` (0-3)               | _Homestead Core Mid |\n| `bloxdTextureIdHyperCompressedMessyStone`      | `hyper_compressed_messy_stone.png`            | Hyper Compressed Messy Stone |\n| `bloxdTextureIdIce`                            | `ice.png`                                     | Ice, Melting Ice |\n| `bloxdTextureIdIceBrick`                       | `ice_brick.png`                               | Ice Bricks, Ice Bricks Slab, Ice Bricks Stairs |\n| `bloxdTextureIdIceballBlock`                   | `iceball_block.png`                           | Iceball Block |\n| `bloxdTextureIdInvisibleSolid`                 | `invisible_solid.png`                         | Invisible Black Light, Invisible Blue Light, Invisible Brown Light, Invisible Cyan Light, Invisible Gray Light, Invisible Green Light, Invisible Light Blue Light, Invisible Light Gray Light, Invisible Lime Light, Invisible Magenta Light, Invisible Orange Light, Invisible Pink Light, Invisible Purple Light, Invisible Red Light, Invisible Sky Light, Invisible Solid, Invisible White Light, Invisible Yellow Light |\n| `bloxdTextureIdIronBlock`                      | `iron_block.png`                              | Block of Iron |\n| `bloxdTextureIdIronChestBack`                  | `iron_chest_back.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestFront`                 | `iron_chest_front.png`                        | Iron Chest |\n| `bloxdTextureIdIronChestSide`                  | `iron_chest_side.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestTop`                   | `iron_chest_top.png`                          | Iron Chest |\n| `bloxdTextureIdIronDeposit`                    | `iron_deposit.png`                            | Iron Deposit |\n| `bloxdTextureIdIronOre`                        | `iron_ore.png`                                | Iron Ore |\n| `bloxdTextureIdIronWatermelonSide`             | `iron_watermelon_side.png`                    | Iron Watermelon |\n| `bloxdTextureIdIronWatermelonTop`              | `iron_watermelon_top.png`                     | Iron Watermelon |\n| `bloxdTextureIdIsotopeCometHeart`              | `isotope_comet_heart.png`                     | Isotope Comet Heart |\n| `bloxdTextureIdIsotopeCometOre`                | `isotope_comet_ore.png`                       | Isotope Comet Ore |\n| `bloxdTextureIdJetpackBack`                    | `jetpack_back.png`                            | _Jetpack Back |\n| `bloxdTextureIdJungleGrassBlock`               | `jungle_grass_block.png`                      | Jungle Grass Block, Jungle Grass Slab, Overgrown Jungle Grass Block |\n| `bloxdTextureIdJungleGrassBlockSide`           | `jungle_grass_block_side.png`                 | Jungle Grass Block |\n| `bloxdTextureIdLapisBlock`                     | `lapis_block.png`                             | Block of Lapis Lazuli |\n| `bloxdTextureIdLapisOre`                       | `lapis_ore.png`                               | Lapis Lazuli Ore |\n| `bloxdTextureIdLaserBack`                      | `laser_back.png`                              | Laser |\n| `bloxdTextureIdLaserFront`                     | `laser_front.png`                             | Laser |\n| `bloxdTextureIdLaserSide`                      | `laser_side.png`                              | Laser |\n| `bloxdTextureIdLava`                           | `lava0.png` (0-7)                             | Lava, Placed Lava |\n| `bloxdTextureIdLeatherBlockSide`               | `leather_block_side.png`                      | Leather Block |\n| `bloxdTextureIdLeatherBlockTop`                | `leather_block_top.png`                       | Leather Block |\n| `bloxdTextureIdLeavesAspen`                    | `leaves_aspen.png`                            | Aspen Leaves |\n| `bloxdTextureIdLeavesAspenAutumn`              | `leaves_aspen_autumn.png`                     | Autumn Aspen Leaves |\n| `bloxdTextureIdLeavesCedar`                    | `leaves_cedar.png`                            | Cedar Leaves |\n| `bloxdTextureIdLeavesCherry`                   | `leaves_cherry.png`                           | Cherry Leaves, Fallen Cherry Leaves |\n| `bloxdTextureIdLeavesCherryFruity`             | `leaves_cherry_fruity.png`                    | Fruity Cherry Leaves |\n| `bloxdTextureIdLeavesJungle`                   | `leaves_jungle.png`                           | Jungle Leaves |\n| `bloxdTextureIdLeavesMango`                    | `leaves_mango.png`                            | Mango Leaves |\n| `bloxdTextureIdLeavesMangoFruity`              | `leaves_mango_fruity.png`                     | Fruity Mango Leaves |\n| `bloxdTextureIdLeavesMaple`                    | `leaves_maple.png`                            | Maple Leaves |\n| `bloxdTextureIdLeavesMapleAutumn`              | `leaves_maple_autumn.png`                     | Autumn Maple Leaves, Fallen Maple Leaves |\n| `bloxdTextureIdLeavesMapleFruity`              | `leaves_maple_fruity.png`                     | Fruity Maple Leaves |\n| `bloxdTextureIdLeavesPalm`                     | `leaves_palm.png`                             | Palm Leaves |\n| `bloxdTextureIdLeavesPalmFruity`               | `leaves_palm_fruity.png`                      | Fruity Palm Leaves |\n| `bloxdTextureIdLeavesPear`                     | `leaves_pear.png`                             | Pear Leaves |\n| `bloxdTextureIdLeavesPearFruity`               | `leaves_pear_fruity.png`                      | Fruity Pear Leaves |\n| `bloxdTextureIdLeavesPine`                     | `leaves_pine.png`                             | Pine Leaves |\n| `bloxdTextureIdLeavesPineCone`                 | `leaves_pine_cone.png`                        | Pine Cone Leaves |\n| `bloxdTextureIdLeavesPlum`                     | `leaves_plum.png`                             | Plum Leaves |\n| `bloxdTextureIdLeavesPlumFruity`               | `leaves_plum_fruity.png`                      | Fruity Plum Leaves |\n| `bloxdTextureIdLeavesSpectral`                 | `leaves_spectral.png`                         | Spectral Leaves |\n| `bloxdTextureIdLightBlueConcrete`              | `light_blue_concrete.png`                     | Light Blue Concrete, Light Blue Concrete Slab, Light Blue Concrete Stairs |\n| `bloxdTextureIdLightBlueGlazedTerracotta`      | `light_blue_glazed_terracotta.png`            | Light Blue Ceramic |\n| `bloxdTextureIdLightBlueLuckyBlock`            | `light_blue_lucky_block.png`                  | Ultra Lucky Block |\n| `bloxdTextureIdLightBluePlanks`                | `light_blue_planks.png`                       | Light Blue Planks |\n| `bloxdTextureIdLightBlueSpawnBlockSide`        | `light_blue_spawn_block_side.png`             | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightBlueSpawnBlockTop`         | `light_blue_spawn_block_top.png`              | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightGrayConcrete`              | `light_gray_concrete.png`                     | Light Gray Concrete, Light Gray Concrete Slab, Light Gray Concrete Stairs |\n| `bloxdTextureIdLightGrayGlazedTerracotta`      | `light_gray_glazed_terracotta.png`            | Light Gray Ceramic |\n| `bloxdTextureIdLightGrayPlanks`                | `light_gray_planks.png`                       | Light Gray Planks |\n| `bloxdTextureIdLightGraySpawnBlockSide`        | `light_gray_spawn_block_side.png`             | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightGraySpawnBlockTop`         | `light_gray_spawn_block_top.png`              | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightbluePortal`                | `lightblue_portal0.png` (0-3)                 | Light Blue Portal |\n| `bloxdTextureIdLightgrayPortal`                | `lightgray_portal0.png` (0-3)                 | Light Gray Portal |\n| `bloxdTextureIdLimeConcrete`                   | `lime_concrete.png`                           | Lime Concrete, Lime Concrete Slab, Lime Concrete Stairs |\n| `bloxdTextureIdLimeGenSpawnCoal`               | `lime_gen_spawn_coal.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnIron`               | `lime_gen_spawn_iron.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnTop`                | `lime_gen_spawn_top.png`                      | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGlazedTerracotta`           | `lime_glazed_terracotta.png`                  | Lime Ceramic |\n| `bloxdTextureIdLimePlanks`                     | `lime_planks.png`                             | Lime Planks |\n| `bloxdTextureIdLimePortal`                     | `lime_portal0.png` (0-3)                      | Lime Portal |\n| `bloxdTextureIdLimeSpawnBlockSide`             | `lime_spawn_block_side.png`                   | Spawn Block (Lime) |\n| `bloxdTextureIdLimeSpawnBlockTop`              | `lime_spawn_block_top.png`                    | Spawn Block (Lime) |\n| `bloxdTextureIdLogAncientMaple`                | `log_ancient_maple.png`                       | Ancient Maple Log |\n| `bloxdTextureIdLogAspen`                       | `log_aspen.png`                               | Aspen Log |\n| `bloxdTextureIdLogCedar`                       | `log_cedar.png`                               | Cedar Log |\n| `bloxdTextureIdLogCherry`                      | `log_cherry.png`                              | Cherry Log |\n| `bloxdTextureIdLogJungle`                      | `log_jungle.png`                              | Jungle Log |\n| `bloxdTextureIdLogMango`                       | `log_mango.png`                               | Mango Log |\n| `bloxdTextureIdLogMaple`                       | `log_maple.png`                               | Maple Log |\n| `bloxdTextureIdLogPalm`                        | `log_palm.png`                                | Palm Log |\n| `bloxdTextureIdLogPear`                        | `log_pear.png`                                | Pear Log |\n| `bloxdTextureIdLogPine`                        | `log_pine.png`                                | Pine Log |\n| `bloxdTextureIdLogPlum`                        | `log_plum.png`                                | Plum Log |\n| `bloxdTextureIdLogSpectral`                    | `log_spectral.png`                            | Spectral Log |\n| `bloxdTextureIdLuckyBlockPinkQuestion`         | `lucky_block_pink_question.png`               | Pet Lucky Block, Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionRare`     | `lucky_block_pink_question_rare.png`          | Rare Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionSuper`    | `lucky_block_pink_question_super.png`         | Super Potion Lucky Block |\n| `bloxdTextureIdLuniteBlock`                    | `lunite_block.png`                            | Block of Lunite |\n| `bloxdTextureIdLuniteOre`                      | `lunite_ore.png`                              | Lunite Ore |\n| `bloxdTextureIdMachineBenchSide`               | `machine_bench_side.png`                      | Machine Bench |\n| `bloxdTextureIdMachineBenchTop`                | `machine_bench_top.png`                       | Machine Bench |\n| `bloxdTextureIdMachineSide`                    | `machine_side.png`                            | Alloy Kiln, Assembler, Crop Harvester, Crusher, Crystal Vat, Drop Pad, Forge Hopper, Generator, Mob Farm, Press, Recycler, Shatter Mill, Smelter, Tree Cutter, Volt Engine, Wire Mill |\n| `bloxdTextureIdMagentaConcrete`                | `magenta_concrete.png`                        | Magenta Concrete, Magenta Concrete Slab, Magenta Concrete Stairs |\n| `bloxdTextureIdMagentaGlazedTerracotta`        | `magenta_glazed_terracotta.png`               | Magenta Ceramic |\n| `bloxdTextureIdMagentaPlanks`                  | `magenta_planks.png`                          | Magenta Planks |\n| `bloxdTextureIdMagentaPortal`                  | `magenta_portal0.png` (0-3)                   | Magenta Portal |\n| `bloxdTextureIdMagentaSpawnBlockSide`          | `magenta_spawn_block_side.png`                | Spawn Block (Magenta) |\n| `bloxdTextureIdMagentaSpawnBlockTop`           | `magenta_spawn_block_top.png`                 | Spawn Block (Magenta) |\n| `bloxdTextureIdMagma`                          | `magma.png`                                   | Magma |\n| `bloxdTextureIdMailboxFront`                   | `mailbox_front.png`                           | Mailbox |\n| `bloxdTextureIdMailboxFrontFull`               | `mailbox_front_full.png`                      | Mailbox |\n| `bloxdTextureIdMailboxSide`                    | `mailbox_side.png`                            | Mailbox |\n| `bloxdTextureIdMangoBlockBottom`               | `mango_block_bottom.png`                      | Mango Block |\n| `bloxdTextureIdMangoBlockSide`                 | `mango_block_side.png`                        | Mango Block |\n| `bloxdTextureIdMangoBlockTop`                  | `mango_block_top.png`                         | Mango Block |\n| `bloxdTextureIdMegaCompressedMessyStone`       | `mega_compressed_messy_stone.png`             | Mega Compressed Messy Stone |\n| `bloxdTextureIdMelonSide`                      | `melon_side.png`                              | Melon |\n| `bloxdTextureIdMelonTop`                       | `melon_top.png`                               | Melon, Melon Helper |\n| `bloxdTextureIdMeltingIce`                     | `melting_ice.png`                             | Melting Ice |\n| `bloxdTextureIdMessyStone`                     | `messy_stone.png`                             | Messy Stone, Messy Stone Slab, Messy Stone Stairs, Stone Generator |\n| `bloxdTextureIdMobFarmBack`                    | `mob_farm_back.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmFront`                   | `mob_farm_front.png`                          | Mob Farm |\n| `bloxdTextureIdMobFarmSide`                    | `mob_farm_side.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmSideRunning`             | `mob_farm_side_running0.png` (0-3)            | Mob Farm |\n| `bloxdTextureIdMobFarmTop`                     | `mob_farm_top.png`                            | Mob Farm |\n| `bloxdTextureIdMobSpawnerBlockEmptySide`       | `mob_spawner_block_empty_side.png`            | Empty Spawner Block |\n| `bloxdTextureIdMobSpawnerBlockTop`             | `mob_spawner_block_top.png`                   | Bear Spawner Block, Camel Spawner Block, Cave Golem Spawner Block, Cow Spawner Block, Crone Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Empty Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Goofy Golem Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Moonstone Guardian Spawner Block, Pig Spawner Block, Sheep Spawner Block, Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerHostileBlockSide`     | `mob_spawner_hostile_block_side.png`          | Bear Spawner Block, Cave Golem Spawner Block, Crone Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Guardian Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block |\n| `bloxdTextureIdMobSpawnerNeutralBlockSide`     | `mob_spawner_neutral_block_side.png`          | Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerPassiveBlockSide`     | `mob_spawner_passive_block_side.png`          | Camel Spawner Block, Cow Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Gold Goofy Golem Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Pig Spawner Block, Sheep Spawner Block |\n| `bloxdTextureIdMoonstoneBlock`                 | `moonstone_block.png`                         | Block of Moonstone |\n| `bloxdTextureIdMoonstoneChestBack`             | `moonstone_chest_back.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestFront`            | `moonstone_chest_front.png`                   | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestSide`             | `moonstone_chest_side.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestTop`              | `moonstone_chest_top.png`                     | Moonstone Chest |\n| `bloxdTextureIdMoonstoneExplosiveSide`         | `moonstone_explosive_side.png`                | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneExplosiveTop`          | `moonstone_explosive_top.png`                 | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneGenSpawnSide`          | `moonstone_gen_spawn_side.png`                | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneGenSpawnTop`           | `moonstone_gen_spawn_top.png`                 | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneOre`                   | `moonstone_ore.png`                           | Moonstone Ore |\n| `bloxdTextureIdMossyCobblestone`               | `mossy_cobblestone.png`                       | Mossy Messy Stone, Mossy Stone Slab, Mossy Stone Stairs |\n| `bloxdTextureIdMushroomStem`                   | `mushroom_stem.png`                           | Mushroom Stem |\n| `bloxdTextureIdMysteryBlock`                   | `mystery_block.png`                           | Mystery Block |\n| `bloxdTextureIdNeonBlack`                      | `neon_black.png`                              | Black Neon |\n| `bloxdTextureIdNeonBlue`                       | `neon_blue.png`                               | Blue Neon |\n| `bloxdTextureIdNeonBrown`                      | `neon_brown.png`                              | Brown Neon |\n| `bloxdTextureIdNeonCyan`                       | `neon_cyan.png`                               | Cyan Neon |\n| `bloxdTextureIdNeonGray`                       | `neon_gray.png`                               | Gray Neon |\n| `bloxdTextureIdNeonGreen`                      | `neon_green.png`                              | Green Neon |\n| `bloxdTextureIdNeonLightBlue`                  | `neon_light_blue.png`                         | Light Blue Neon |\n| `bloxdTextureIdNeonLightGray`                  | `neon_light_gray.png`                         | Light Gray Neon |\n| `bloxdTextureIdNeonLime`                       | `neon_lime.png`                               | Lime Neon |\n| `bloxdTextureIdNeonMagenta`                    | `neon_magenta.png`                            | Magenta Neon |\n| `bloxdTextureIdNeonOrange`                     | `neon_orange.png`                             | Orange Neon |\n| `bloxdTextureIdNeonPink`                       | `neon_pink.png`                               | Pink Neon |\n| `bloxdTextureIdNeonPurple`                     | `neon_purple.png`                             | Purple Neon |\n| `bloxdTextureIdNeonRed`                        | `neon_red.png`                                | Red Neon |\n| `bloxdTextureIdNeonWhite`                      | `neon_white.png`                              | White Neon |\n| `bloxdTextureIdNeonYellow`                     | `neon_yellow.png`                             | Yellow Neon |\n| `bloxdTextureIdNetherBrick`                    | `nether_brick.png`                            | Dark Red Brick |\n| `bloxdTextureIdNetherrack`                     | `netherrack.png`                              | Dark Red Stone |\n| `bloxdTextureIdNovaBombSide`                   | `nova_bomb_side.png`                          | Nova Bomb |\n| `bloxdTextureIdNovaBombTop`                    | `nova_bomb_top.png`                           | Nova Bomb |\n| `bloxdTextureIdObbyAbsorbBlock`                | `obby_absorb_block.png`                       | Obby Absorb Block |\n| `bloxdTextureIdObbyAbsorbDeathBlock`           | `obby_absorb_death_block.png`                 | Obby Absorb Death Block |\n| `bloxdTextureIdObbyDeathBlock`                 | `obby_death_block.png`                        | Obby Death Block |\n| `bloxdTextureIdObsidian`                       | `obsidian.png`                                | Obsidian |\n| `bloxdTextureIdOneWayGlass`                    | `one_way_glass.png`                           | One Way Glass |\n| `bloxdTextureIdOneWayGlassBlack`               | `one_way_glass_black.png`                     | Black One Way Glass |\n| `bloxdTextureIdOneWayGlassBlue`                | `one_way_glass_blue.png`                      | Blue One Way Glass |\n| `bloxdTextureIdOneWayGlassBrown`               | `one_way_glass_brown.png`                     | Brown One Way Glass |\n| `bloxdTextureIdOneWayGlassClear`               | `one_way_glass_clear.png`                     | One Way Glass |\n| `bloxdTextureIdOneWayGlassCyan`                | `one_way_glass_cyan.png`                      | Cyan One Way Glass |\n| `bloxdTextureIdOneWayGlassGray`                | `one_way_glass_gray.png`                      | Gray One Way Glass |\n| `bloxdTextureIdOneWayGlassGreen`               | `one_way_glass_green.png`                     | Green One Way Glass |\n| `bloxdTextureIdOneWayGlassLightBlue`           | `one_way_glass_light_blue.png`                | Light Blue One Way Glass |\n| `bloxdTextureIdOneWayGlassLightGray`           | `one_way_glass_light_gray.png`                | Light Gray One Way Glass |\n| `bloxdTextureIdOneWayGlassLime`                | `one_way_glass_lime.png`                      | Lime One Way Glass |\n| `bloxdTextureIdOneWayGlassMagenta`             | `one_way_glass_magenta.png`                   | Magenta One Way Glass |\n| `bloxdTextureIdOneWayGlassOrange`              | `one_way_glass_orange.png`                    | Orange One Way Glass |\n| `bloxdTextureIdOneWayGlassPink`                | `one_way_glass_pink.png`                      | Pink One Way Glass |\n| `bloxdTextureIdOneWayGlassPurple`              | `one_way_glass_purple.png`                    | Purple One Way Glass |\n| `bloxdTextureIdOneWayGlassRed`                 | `one_way_glass_red.png`                       | Red One Way Glass |\n| `bloxdTextureIdOneWayGlassWhite`               | `one_way_glass_white.png`                     | White One Way Glass |\n| `bloxdTextureIdOneWayGlassYellow`              | `one_way_glass_yellow.png`                    | Yellow One Way Glass |\n| `bloxdTextureIdOrangeConcrete`                 | `orange_concrete.png`                         | Orange Concrete, Orange Concrete Slab, Orange Concrete Stairs |\n| `bloxdTextureIdOrangeGlazedTerracotta`         | `orange_glazed_terracotta.png`                | Orange Ceramic |\n| `bloxdTextureIdOrangeLuckyBlock`               | `orange_lucky_block.png`                      | Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockRare`           | `orange_lucky_block_rare.png`                 | Rare Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockSuper`          | `orange_lucky_block_super.png`                | Super Tools Lucky Block |\n| `bloxdTextureIdOrangePlanks`                   | `orange_planks.png`                           | Orange Planks |\n| `bloxdTextureIdOrangePortal`                   | `orange_portal0.png` (0-3)                    | Orange Portal |\n| `bloxdTextureIdOrangeSpawnBlockSide`           | `orange_spawn_block_side.png`                 | Spawn Block (Orange) |\n| `bloxdTextureIdOrangeSpawnBlockTop`            | `orange_spawn_block_top.png`                  | Spawn Block (Orange) |\n| `bloxdTextureIdOreGenSpawnSide`                | `ore_gen_spawn_side.png`                      | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOreGenSpawnTop`                 | `ore_gen_spawn_top.png`                       | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOutput`                         | `output.png`                                  | Centrifuge, Collider, Condenser, Coolant Mixer, Reactor Port, Synthesizer |\n| `bloxdTextureIdPackedSnow`                     | `packed_snow.png`                             | Packed Snow |\n| `bloxdTextureIdPartsBenchSide`                 | `parts_bench_side.png`                        | Parts Bench |\n| `bloxdTextureIdPartsBenchTop`                  | `parts_bench_top.png`                         | Parts Bench |\n| `bloxdTextureIdPatternedGlassBlack`            | `patterned_glass_black.png`                   | Patterned Black Glass, Patterned Black Glass Pane |\n| `bloxdTextureIdPatternedGlassBlue`             | `patterned_glass_blue.png`                    | Patterned Blue Glass, Patterned Blue Glass Pane |\n| `bloxdTextureIdPatternedGlassBrown`            | `patterned_glass_brown.png`                   | Patterned Brown Glass, Patterned Brown Glass Pane |\n| `bloxdTextureIdPatternedGlassCyan`             | `patterned_glass_cyan.png`                    | Patterned Cyan Glass, Patterned Cyan Glass Pane |\n| `bloxdTextureIdPatternedGlassGray`             | `patterned_glass_gray.png`                    | Patterned Gray Glass, Patterned Gray Glass Pane |\n| `bloxdTextureIdPatternedGlassGreen`            | `patterned_glass_green.png`                   | Patterned Green Glass, Patterned Green Glass Pane |\n| `bloxdTextureIdPatternedGlassLightBlue`        | `patterned_glass_light_blue.png`              | Patterned Light Blue Glass, Patterned Light Blue Glass Pane |\n| `bloxdTextureIdPatternedGlassLightGray`        | `patterned_glass_light_gray.png`              | Patterned Light Gray Glass, Patterned Light Gray Glass Pane |\n| `bloxdTextureIdPatternedGlassLime`             | `patterned_glass_lime.png`                    | Patterned Lime Glass, Patterned Lime Glass Pane |\n| `bloxdTextureIdPatternedGlassMagenta`          | `patterned_glass_magenta.png`                 | Patterned Magenta Glass, Patterned Magenta Glass Pane |\n| `bloxdTextureIdPatternedGlassOrange`           | `patterned_glass_orange.png`                  | Patterned Orange Glass, Patterned Orange Glass Pane |\n| `bloxdTextureIdPatternedGlassPink`             | `patterned_glass_pink.png`                    | Patterned Pink Glass, Patterned Pink Glass Pane |\n| `bloxdTextureIdPatternedGlassPurple`           | `patterned_glass_purple.png`                  | Patterned Purple Glass, Patterned Purple Glass Pane |\n| `bloxdTextureIdPatternedGlassRed`              | `patterned_glass_red.png`                     | Patterned Red Glass, Patterned Red Glass Pane |\n| `bloxdTextureIdPatternedGlassWhite`            | `patterned_glass_white.png`                   | Patterned White Glass, Patterned White Glass Pane |\n| `bloxdTextureIdPatternedGlassYellow`           | `patterned_glass_yellow.png`                  | Patterned Yellow Glass, Patterned Yellow Glass Pane |\n| `bloxdTextureIdPearBlockBottom`                | `pear_block_bottom.png`                       | Pear Block |\n| `bloxdTextureIdPearBlockSide`                  | `pear_block_side.png`                         | Pear Block |\n| `bloxdTextureIdPearBlockTop`                   | `pear_block_top.png`                          | Pear Block |\n| `bloxdTextureIdPetLuckyBlock`                  | `pet_lucky_block.png`                         | Pet Lucky Block |\n| `bloxdTextureIdPineConeBlockSide`              | `pine_cone_block_side.png`                    | Pine Cone Block |\n| `bloxdTextureIdPineConeBlockTop`               | `pine_cone_block_top.png`                     | Pine Cone Block |\n| `bloxdTextureIdPineGrassBlock`                 | `pine_grass_block.png`                        | Overgrown Pine Grass Block, Pine Grass Block, Pine Grass Slab |\n| `bloxdTextureIdPineGrassBlockSide`             | `pine_grass_block_side.png`                   | Pine Grass Block |\n| `bloxdTextureIdPinkConcrete`                   | `pink_concrete.png`                           | Pink Concrete, Pink Concrete Slab, Pink Concrete Stairs |\n| `bloxdTextureIdPinkGenSpawnCoal`               | `pink_gen_spawn_coal.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnIron`               | `pink_gen_spawn_iron.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnTop`                | `pink_gen_spawn_top.png`                      | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGlazedTerracotta`           | `pink_glazed_terracotta.png`                  | Pink Ceramic |\n| `bloxdTextureIdPinkPlanks`                     | `pink_planks.png`                             | Pink Planks |\n| `bloxdTextureIdPinkPortal`                     | `pink_portal0.png` (0-3)                      | Pink Portal |\n| `bloxdTextureIdPinkSpawnBlockSide`             | `pink_spawn_block_side.png`                   | Spawn Block (Pink) |\n| `bloxdTextureIdPinkSpawnBlockTop`              | `pink_spawn_block_top.png`                    | Spawn Block (Pink) |\n| `bloxdTextureIdPlanksAspen`                    | `planks_aspen.png`                            | Aspen Fence, Aspen Fence Gate, Aspen Slab, Aspen Stairs, Aspen Wood Planks, _Aspen Fence Gate Top, _Aspen Fence Top |\n| `bloxdTextureIdPlanksCedar`                    | `planks_cedar.png`                            | Cedar Fence, Cedar Fence Gate, Cedar Slab, Cedar Stairs, Cedar Wood Planks, _Cedar Fence Gate Top, _Cedar Fence Top |\n| `bloxdTextureIdPlanksCherry`                   | `planks_cherry.png`                           | Cherry Fence, Cherry Fence Gate, Cherry Slab, Cherry Stairs, Cherry Wood Planks, _Cherry Fence Gate Top, _Cherry Fence Top |\n| `bloxdTextureIdPlanksJungle`                   | `planks_jungle.png`                           | Jungle Fence, Jungle Fence Gate, Jungle Slab, Jungle Stairs, Jungle Wood Planks, _Jungle Fence Gate Top, _Jungle Fence Top |\n| `bloxdTextureIdPlanksMango`                    | `planks_mango.png`                            | Mango Fence, Mango Fence Gate, Mango Slab, Mango Stairs, Mango Wood Planks, _Mango Fence Gate Top, _Mango Fence Top |\n| `bloxdTextureIdPlanksMaple`                    | `planks_maple.png`                            | Bookshelf, Empty Bookshelf, Maple Fence, Maple Fence Gate, Maple Slab, Maple Stairs, Maple Wood Planks, _Maple Fence Gate Top, _Maple Fence Top |\n| `bloxdTextureIdPlanksPalm`                     | `planks_palm.png`                             | Palm Fence, Palm Fence Gate, Palm Slab, Palm Stairs, Palm Wood Planks, _Palm Fence Gate Top, _Palm Fence Top |\n| `bloxdTextureIdPlanksPear`                     | `planks_pear.png`                             | Pear Fence, Pear Fence Gate, Pear Slab, Pear Stairs, Pear Wood Planks, _Pear Fence Gate Top, _Pear Fence Top |\n| `bloxdTextureIdPlanksPine`                     | `planks_pine.png`                             | Pine Fence, Pine Fence Gate, Pine Slab, Pine Stairs, Pine Wood Planks, _Pine Fence Gate Top, _Pine Fence Top |\n| `bloxdTextureIdPlanksPlum`                     | `planks_plum.png`                             | Plum Fence, Plum Fence Gate, Plum Slab, Plum Stairs, Plum Wood Planks, _Plum Fence Gate Top, _Plum Fence Top |\n| `bloxdTextureIdPlanksSpectral`                 | `planks_spectral.png`                         | Spectral Fence, Spectral Fence Gate, Spectral Slab, Spectral Stairs, Spectral Wood Planks, _Spectral Fence Gate Top, _Spectral Fence Top |\n| `bloxdTextureIdPlumBlockBottom`                | `plum_block_bottom.png`                       | Plum Block |\n| `bloxdTextureIdPlumBlockSide`                  | `plum_block_side.png`                         | Plum Block |\n| `bloxdTextureIdPlumBlockTop`                   | `plum_block_top.png`                          | Plum Block |\n| `bloxdTextureIdPodzolTop`                      | `podzol_top.png`                              | Useless Soil |\n| `bloxdTextureIdPotatoBlock`                    | `potato_block.png`                            | Potato Block |\n| `bloxdTextureIdPotionLuckyBlock`               | `potion_lucky_block.png`                      | Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockRare`           | `potion_lucky_block_rare.png`                 | Rare Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockSuper`          | `potion_lucky_block_super.png`                | Super Potion Lucky Block |\n| `bloxdTextureIdPressBack`                      | `press_back.png`                              | Press |\n| `bloxdTextureIdPressFront`                     | `press_front.png`                             | Press |\n| `bloxdTextureIdPressSide`                      | `press_side.png`                              | Press |\n| `bloxdTextureIdPressSideRunning`               | `press_side_running0.png` (0-3)               | Press |\n| `bloxdTextureIdPressTop`                       | `press_top.png`                               | Press |\n| `bloxdTextureIdProtector`                      | `protector.png`                               | Protector |\n| `bloxdTextureIdProtectorFaction`               | `protector_faction.png`                       | Faction Protector |\n| `bloxdTextureIdProtectorTribe`                 | `protector_tribe.png`                         | Tribe Protector |\n| `bloxdTextureIdPumpBottom`                     | `pump_bottom.png`                             | Pump |\n| `bloxdTextureIdPumpSide`                       | `pump_side.png`                               | Pump |\n| `bloxdTextureIdPumpSideRunning`                | `pump_side_running0.png` (0-3)                | Pump |\n| `bloxdTextureIdPumpTop`                        | `pump_top.png`                                | Pump |\n| `bloxdTextureIdPumpkinFaceOn`                  | `pumpkin_face_on.png`                         | Jack o'Lantern |\n| `bloxdTextureIdPumpkinSide`                    | `pumpkin_side.png`                            | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPumpkinTop`                     | `pumpkin_top.png`                             | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPureCoalOre`                    | `pure_coal_ore.png`                           | Pure Coal Ore |\n| `bloxdTextureIdPureCopperOre`                  | `pure_copper_ore.png`                         | Pure Copper Ore |\n| `bloxdTextureIdPureDiamondOre`                 | `pure_diamond_ore.png`                        | Pure Diamond Ore |\n| `bloxdTextureIdPureGoldOre`                    | `pure_gold_ore.png`                           | Pure Gold Ore |\n| `bloxdTextureIdPureIronOre`                    | `pure_iron_ore.png`                           | Pure Iron Ore |\n| `bloxdTextureIdPureMoonstoneOre`               | `pure_moonstone_ore.png`                      | Pure Moonstone Ore |\n| `bloxdTextureIdPureUraniumOre`                 | `pure_uranium_ore.png`                        | Pure Uranium Ore |\n| `bloxdTextureIdPureVoltiteOre`                 | `pure_voltite_ore.png`                        | Pure Voltite Ore |\n| `bloxdTextureIdPurpleConcrete`                 | `purple_concrete.png`                         | Purple Concrete, Purple Concrete Slab, Purple Concrete Stairs |\n| `bloxdTextureIdPurpleGlazedTerracotta`         | `purple_glazed_terracotta.png`                | Purple Ceramic |\n| `bloxdTextureIdPurpleLuckyBlock`               | `purple_lucky_block.png`                      | Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockRare`           | `purple_lucky_block_rare.png`                 | Rare Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockSuper`          | `purple_lucky_block_super.png`                | Super Building Lucky Block |\n| `bloxdTextureIdPurplePlanks`                   | `purple_planks.png`                           | Purple Planks |\n| `bloxdTextureIdPurplePortal`                   | `purple_portal0.png` (0-3)                    | Purple Portal |\n| `bloxdTextureIdPurpleSpawnBlockSide`           | `purple_spawn_block_side.png`                 | Spawn Block (Purple) |\n| `bloxdTextureIdPurpleSpawnBlockTop`            | `purple_spawn_block_top.png`                  | Spawn Block (Purple) |\n| `bloxdTextureIdQuartzBlockChiseled`            | `quartz_block_chiseled.png`                   | Chiseled Block of Quartz |\n| `bloxdTextureIdQuartzBlockSide`                | `quartz_block_side.png`                       | Block of Quartz |\n| `bloxdTextureIdRadarBottom`                    | `radar_bottom.png`                            | Active Radar, Inactive Radar, Radar, _Active Radar Back, _Inactive Radar Back, _Radar Back |\n| `bloxdTextureIdRadarScreen`                    | `radar_screen0.png` (0-3)                     | Active Radar |\n| `bloxdTextureIdRadarSideActive`                | `radar_side_active.png`                       | Active Radar, Radar, _Active Radar Back, _Radar Back |\n| `bloxdTextureIdRadarSideInactive`              | `radar_side_inactive.png`                     | Inactive Radar, _Inactive Radar Back |\n| `bloxdTextureIdRadarTopActive`                 | `radar_top_active.png`                        | Radar |\n| `bloxdTextureIdRadarTopInactive`               | `radar_top_inactive.png`                      | Inactive Radar |\n| `bloxdTextureIdReactorBase`                    | `reactor_base.png`                            | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorBaseTop`                 | `reactor_base_top.png`                        | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorCasing`                  | `reactor_casing.png`                          | Reactor Casing |\n| `bloxdTextureIdReactorControllerGreen`         | `reactor_controller_green0.png` (0-1)         | Reactor Controller |\n| `bloxdTextureIdReactorControllerOrange`        | `reactor_controller_orange0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorControllerRed`           | `reactor_controller_red0.png` (0-1)           | Reactor Controller |\n| `bloxdTextureIdReactorControllerYellow`        | `reactor_controller_yellow0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorFrame`                   | `reactor_frame.png`                           | Reactor Controller, Reactor Frame |\n| `bloxdTextureIdReactorGlass`                   | `reactor_glass.png`                           | Reactor Glass |\n| `bloxdTextureIdReactorSlag`                    | `reactor_slag.png`                            | Reactor Slag |\n| `bloxdTextureIdRecyclerBack`                   | `recycler_back.png`                           | Recycler |\n| `bloxdTextureIdRecyclerFront`                  | `recycler_front.png`                          | Recycler |\n| `bloxdTextureIdRecyclerSide`                   | `recycler_side.png`                           | Recycler |\n| `bloxdTextureIdRecyclerSideRunning`            | `recycler_side_running0.png` (0-3)            | Recycler |\n| `bloxdTextureIdRecyclerTop`                    | `recycler_top.png`                            | Recycler |\n| `bloxdTextureIdRedConcrete`                    | `red_concrete.png`                            | Red Concrete, Red Concrete Slab, Red Concrete Stairs |\n| `bloxdTextureIdRedGenSpawnCoal`                | `red_gen_spawn_coal.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnIron`                | `red_gen_spawn_iron.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnTop`                 | `red_gen_spawn_top.png`                       | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGlazedTerracotta`            | `red_glazed_terracotta.png`                   | Red Ceramic |\n| `bloxdTextureIdRedLuckyBlock`                  | `red_lucky_block.png`                         | Gun Lucky Block, Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockRare`              | `red_lucky_block_rare.png`                    | Rare Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockSuper`             | `red_lucky_block_super.png`                   | Super Weapon Lucky Block |\n| `bloxdTextureIdRedMushroomBlock`               | `red_mushroom_block.png`                      | Red Mushroom Block |\n| `bloxdTextureIdRedPlanks`                      | `red_planks.png`                              | Red Planks |\n| `bloxdTextureIdRedPortal`                      | `red_portal0.png` (0-3)                       | Red Portal |\n| `bloxdTextureIdRedSand`                        | `red_sand.png`                                | Red Sand |\n| `bloxdTextureIdRedSandstone`                   | `red_sandstone.png`                           | Red Sandstone, Red Sandstone Slab, Red Sandstone Stairs |\n| `bloxdTextureIdRedSandstoneBrick`              | `red_sandstone_brick.png`                     | Red Sandstone Bricks, Red Sandstone Bricks Slab, Red Sandstone Bricks Stairs |\n| `bloxdTextureIdRedSandstoneTop`                | `red_sandstone_top.png`                       | Smooth Red Sandstone, Smooth Red Sandstone Slab, Smooth Red Sandstone Stairs |\n| `bloxdTextureIdRedSpawnBlockSide`              | `red_spawn_block_side.png`                    | Spawn Block (Red) |\n| `bloxdTextureIdRedSpawnBlockTop`               | `red_spawn_block_top.png`                     | Goal Block (Red), Spawn Block (Red) |\n| `bloxdTextureIdRedstoneLampOff`                | `redstone_lamp_off.png`                       | Dim Lamp Off |\n| `bloxdTextureIdRedstoneLampOn`                 | `redstone_lamp_on.png`                        | Dim Lamp On |\n| `bloxdTextureIdRocketBlock`                    | `rocket_block.png`                            | Obby Rocket, Rocket |\n| `bloxdTextureIdRockyDirt`                      | `rocky_dirt.png`                              | Rocky Dirt |\n| `bloxdTextureIdRopeBlock`                      | `rope_block.png`                              | Rope Block |\n| `bloxdTextureIdSand`                           | `sand.png`                                    | Sand |\n| `bloxdTextureIdSandstoneBrick`                 | `sandstone_brick.png`                         | Sandstone Bricks, Sandstone Bricks Slab, Sandstone Bricks Stairs |\n| `bloxdTextureIdSandstoneNormal`                | `sandstone_normal.png`                        | Sandstone, Sandstone Slab, Sandstone Stairs |\n| `bloxdTextureIdSandstoneTop`                   | `sandstone_top.png`                           | Smooth Sandstone, Smooth Sandstone Slab, Smooth Sandstone Stairs |\n| `bloxdTextureIdScaffolding`                    | `scaffolding.png`                             | Scaffolding |\n| `bloxdTextureIdScorpionEggs`                   | `scorpion_eggs.png`                           | Scorpion Eggs Block |\n| `bloxdTextureIdShatterMillBack`                | `shatter_mill_back.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillFront`               | `shatter_mill_front.png`                      | Shatter Mill |\n| `bloxdTextureIdShatterMillSide`                | `shatter_mill_side.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillSideRunning`         | `shatter_mill_side_running0.png` (0-3)        | Shatter Mill |\n| `bloxdTextureIdShatterMillTop`                 | `shatter_mill_top.png`                        | Shatter Mill |\n| `bloxdTextureIdShopTraderSpawnFace`            | `shop_trader_spawn_face.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnSide`            | `shop_trader_spawn_side.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnTop`             | `shop_trader_spawn_top.png`                   | Trader Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnFace`            | `shop_wizard_spawn_face.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnSide`            | `shop_wizard_spawn_side.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnTop`             | `shop_wizard_spawn_top.png`                   | Wizard Shop Spawn Block |\n| `bloxdTextureIdSkySpring`                      | `sky_spring0.png` (0-3)                       | Sky Spring |\n| `bloxdTextureIdSkyTapBack`                     | `sky_tap_back.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapBottom`                   | `sky_tap_bottom.png`                          | Sky Tap |\n| `bloxdTextureIdSkyTapFront`                    | `sky_tap_front.png`                           | Sky Tap |\n| `bloxdTextureIdSkyTapSide`                     | `sky_tap_side.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapSideRunning`              | `sky_tap_side_running0.png` (0-3)             | Sky Tap |\n| `bloxdTextureIdSkyTapTop`                      | `sky_tap_top.png`                             | Sky Tap |\n| `bloxdTextureIdSlabAndesiteBrickSide`          | `slab_andesite_brick_side.png`                | Andesite Bricks Slab |\n| `bloxdTextureIdSlabAspenSide`                  | `slab_aspen_side.png`                         | Aspen Slab |\n| `bloxdTextureIdSlabBrickSide`                  | `slab_brick_side.png`                         | Bricks Slab |\n| `bloxdTextureIdSlabCedarSide`                  | `slab_cedar_side.png`                         | Cedar Slab |\n| `bloxdTextureIdSlabCherrySide`                 | `slab_cherry_side.png`                        | Cherry Slab |\n| `bloxdTextureIdSlabChiseledRedSandstoneSide`   | `slab_chiseled_red_sandstone_side.png`        | Engraved Red Sandstone Slab |\n| `bloxdTextureIdSlabChiseledSandstoneSide`      | `slab_chiseled_sandstone_side.png`            | Engraved Sandstone Slab |\n| `bloxdTextureIdSlabCobblestoneSide`            | `slab_cobblestone_side.png`                   | Messy Stone Slab |\n| `bloxdTextureIdSlabCutRedSandstoneSide`        | `slab_cut_red_sandstone_side.png`             | Marked Red Sandstone Slab |\n| `bloxdTextureIdSlabCutSandstoneSide`           | `slab_cut_sandstone_side.png`                 | Marked Sandstone Slab |\n| `bloxdTextureIdSlabDioriteBrickSide`           | `slab_diorite_brick_side.png`                 | Diorite Bricks Slab |\n| `bloxdTextureIdSlabDirtSide`                   | `slab_dirt_side.png`                          | Dirt Slab |\n| `bloxdTextureIdSlabDryGrassTopSide`            | `slab_dry_grass_top_side.png`                 | Dry Grass Slab |\n| `bloxdTextureIdSlabEngravedAndesiteSide`       | `slab_engraved_andesite_side.png`             | Engraved Andesite Slab |\n| `bloxdTextureIdSlabEngravedDioriteSide`        | `slab_engraved_diorite_side.png`              | Engraved Diorite Slab |\n| `bloxdTextureIdSlabEngravedGraniteSide`        | `slab_engraved_granite_side.png`              | Engraved Granite Slab |\n| `bloxdTextureIdSlabGraniteBrickSide`           | `slab_granite_brick_side.png`                 | Granite Bricks Slab |\n| `bloxdTextureIdSlabGrassTopSide`               | `slab_grass_top_side.png`                     | Grass Slab |\n| `bloxdTextureIdSlabIceBrickSide`               | `slab_ice_brick_side.png`                     | Ice Bricks Slab |\n| `bloxdTextureIdSlabJungleGrassTopSide`         | `slab_jungle_grass_top_side.png`              | Jungle Grass Slab |\n| `bloxdTextureIdSlabJungleSide`                 | `slab_jungle_side.png`                        | Jungle Slab |\n| `bloxdTextureIdSlabMangoSide`                  | `slab_mango_side.png`                         | Mango Slab |\n| `bloxdTextureIdSlabMapleSide`                  | `slab_maple_side.png`                         | Maple Slab |\n| `bloxdTextureIdSlabMossyCobblestoneSide`       | `slab_mossy_cobblestone_side.png`             | Mossy Stone Slab |\n| `bloxdTextureIdSlabPalmSide`                   | `slab_palm_side.png`                          | Palm Slab |\n| `bloxdTextureIdSlabPearSide`                   | `slab_pear_side.png`                          | Pear Slab |\n| `bloxdTextureIdSlabPineGrassTopSide`           | `slab_pine_grass_top_side.png`                | Pine Grass Slab |\n| `bloxdTextureIdSlabPineSide`                   | `slab_pine_side.png`                          | Pine Slab |\n| `bloxdTextureIdSlabPlumSide`                   | `slab_plum_side.png`                          | Plum Slab |\n| `bloxdTextureIdSlabRedSandstoneBrickSide`      | `slab_red_sandstone_brick_side.png`           | Red Sandstone Bricks Slab |\n| `bloxdTextureIdSlabRedSandstoneSide`           | `slab_red_sandstone_side.png`                 | Red Sandstone Slab |\n| `bloxdTextureIdSlabSandstoneBrickSide`         | `slab_sandstone_brick_side.png`               | Sandstone Bricks Slab |\n| `bloxdTextureIdSlabSandstoneNormalSide`        | `slab_sandstone_normal_side.png`              | Sandstone Slab |\n| `bloxdTextureIdSlabSmoothStoneSide`            | `slab_smooth_stone_side.png`                  | Smooth Stone Slab |\n| `bloxdTextureIdSlabSpectralSide`               | `slab_spectral_side.png`                      | Spectral Slab |\n| `bloxdTextureIdSlabStoneAndesiteSide`          | `slab_stone_andesite_side.png`                | Andesite Slab |\n| `bloxdTextureIdSlabStoneAndesiteSmoothSide`    | `slab_stone_andesite_smooth_side.png`         | Smooth Andesite Slab |\n| `bloxdTextureIdSlabStoneDioriteSide`           | `slab_stone_diorite_side.png`                 | Diorite Slab |\n| `bloxdTextureIdSlabStoneDioriteSmoothSide`     | `slab_stone_diorite_smooth_side.png`          | Smooth Diorite Slab |\n| `bloxdTextureIdSlabStoneGraniteSide`           | `slab_stone_granite_side.png`                 | Granite Slab |\n| `bloxdTextureIdSlabStoneGraniteSmoothSide`     | `slab_stone_granite_smooth_side.png`          | Smooth Granite Slab |\n| `bloxdTextureIdSlabStoneSide`                  | `slab_stone_side.png`                         | Stone Slab |\n| `bloxdTextureIdSlabStonebrickCarvedSide`       | `slab_stonebrick_carved_side.png`             | Engraved Stone Slab |\n| `bloxdTextureIdSlabStonebrickMossySide`        | `slab_stonebrick_mossy_side.png`              | Mossy Stone Bricks Slab |\n| `bloxdTextureIdSlabStonebrickSide`             | `slab_stonebrick_side.png`                    | Stone Bricks Slab |\n| `bloxdTextureIdSmelterBack`                    | `smelter_back.png`                            | Smelter |\n| `bloxdTextureIdSmelterFront`                   | `smelter_front.png`                           | Smelter |\n| `bloxdTextureIdSmelterSide`                    | `smelter_side.png`                            | Smelter |\n| `bloxdTextureIdSmelterSideRunning`             | `smelter_side_running0.png` (0-3)             | Smelter |\n| `bloxdTextureIdSmelterTop`                     | `smelter_top.png`                             | Smelter |\n| `bloxdTextureIdSmoke`                          | `smoke0.png` (0-3)                            | Smoke Block |\n| `bloxdTextureIdSmoothStone`                    | `smooth_stone.png`                            | Smooth Double Stone Slab, Smooth Stone, Smooth Stone Slab, Smooth Stone Stairs |\n| `bloxdTextureIdSnow`                           | `snow.png`                                    | Snow |\n| `bloxdTextureIdSnowyMessyStone`                | `snowy_messy_stone.png`                       | Snowy Messy Stone, Snowy Stone Slab |\n| `bloxdTextureIdSnowyMessyStoneSide`            | `snowy_messy_stone_side.png`                  | Snowy Stone Slab |\n| `bloxdTextureIdSolarPanelBottom`               | `solar_panel_bottom.png`                      | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelSide`                 | `solar_panel_side.png`                        | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelTop`                  | `solar_panel_top.png`                         | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSortingGateSlabSide`            | `sorting_gate_slab_side.png`                  | Sorting Gate |\n| `bloxdTextureIdSortingGateTop`                 | `sorting_gate_top.png`                        | Sorting Gate |\n| `bloxdTextureIdSortingGateTopRight`            | `sorting_gate_top_right.png`                  | Sorting Gate |\n| `bloxdTextureIdSplitterSlabSide`               | `splitter_slab_side.png`                      | Splitter |\n| `bloxdTextureIdSplitterTop`                    | `splitter_top.png`                            | Splitter |\n| `bloxdTextureIdSplitterTopFrontRight`          | `splitter_top_front_right.png`                | Splitter |\n| `bloxdTextureIdSplitterTopLeftFront`           | `splitter_top_left_front.png`                 | Splitter |\n| `bloxdTextureIdSponge`                         | `sponge.png`                                  | Sponge |\n| `bloxdTextureIdStarframe`                      | `starframe.png`                               | Starframe, _Starframe Spire |\n| `bloxdTextureIdStone`                          | `stone.png`                                   | Sky Spring, Stone, Stone Slab, Stone Stairs |\n| `bloxdTextureIdStoneAndesite`                  | `stone_andesite.png`                          | Andesite, Andesite Slab, Andesite Stairs |\n| `bloxdTextureIdStoneAndesiteSmooth`            | `stone_andesite_smooth.png`                   | Smooth Andesite, Smooth Andesite Slab, Smooth Andesite Stairs |\n| `bloxdTextureIdStoneDeposit`                   | `stone_deposit.png`                           | Stone Deposit |\n| `bloxdTextureIdStoneDiorite`                   | `stone_diorite.png`                           | Diorite, Diorite Slab, Diorite Stairs |\n| `bloxdTextureIdStoneDioriteSmooth`             | `stone_diorite_smooth.png`                    | Smooth Diorite, Smooth Diorite Slab, Smooth Diorite Stairs |\n| `bloxdTextureIdStoneGeneratorSide`             | `stone_generator_side.png`                    | Stone Generator |\n| `bloxdTextureIdStoneGeneratorTop`              | `stone_generator_top.png`                     | Stone Generator |\n| `bloxdTextureIdStoneGranite`                   | `stone_granite.png`                           | Granite, Granite Slab, Granite Stairs |\n| `bloxdTextureIdStoneGraniteSmooth`             | `stone_granite_smooth.png`                    | Smooth Granite, Smooth Granite Slab, Smooth Granite Stairs |\n| `bloxdTextureIdStonebrick`                     | `stonebrick.png`                              | Stone Bricks, Stone Bricks Slab, Stone Bricks Stairs |\n| `bloxdTextureIdStonebrickCarved`               | `stonebrick_carved.png`                       | Engraved Stone, Engraved Stone Slab, Engraved Stone Stairs |\n| `bloxdTextureIdStonebrickCracked`              | `stonebrick_cracked.png`                      | Cracked Stone Bricks |\n| `bloxdTextureIdStonebrickMossy`                | `stonebrick_mossy.png`                        | Mossy Stone Bricks, Mossy Stone Bricks Slab, Mossy Stone Bricks Stairs |\n| `bloxdTextureIdStorageSiloSide`                | `storage_silo_side.png`                       | Storage Silo |\n| `bloxdTextureIdStorageSiloTop`                 | `storage_silo_top.png`                        | Storage Silo |\n| `bloxdTextureIdStrippedAspenLog`               | `stripped_aspen_log.png`                      | Barkless Aspen Log |\n| `bloxdTextureIdStrippedCedarLog`               | `stripped_cedar_log.png`                      | Barkless Cedar Log |\n| `bloxdTextureIdStrippedCherryLog`              | `stripped_cherry_log.png`                     | Barkless Cherry Log |\n| `bloxdTextureIdStrippedJungleLog`              | `stripped_jungle_log.png`                     | Barkless Jungle Log |\n| `bloxdTextureIdStrippedMangoLog`               | `stripped_mango_log.png`                      | Barkless Mango Log |\n| `bloxdTextureIdStrippedMapleLog`               | `stripped_maple_log.png`                      | Barkless Maple Log |\n| `bloxdTextureIdStrippedPalmLog`                | `stripped_palm_log.png`                       | Barkless Palm Log |\n| `bloxdTextureIdStrippedPearLog`                | `stripped_pear_log.png`                       | Barkless Pear Log |\n| `bloxdTextureIdStrippedPineLog`                | `stripped_pine_log.png`                       | Barkless Pine Log |\n| `bloxdTextureIdStrippedPlumLog`                | `stripped_plum_log.png`                       | Barkless Plum Log |\n| `bloxdTextureIdStrippedSpectralLog`            | `stripped_spectral_log.png`                   | Barkless Spectral Log |\n| `bloxdTextureIdSuperCompressedMessyStone`      | `super_compressed_messy_stone.png`            | Super Compressed Messy Stone |\n| `bloxdTextureIdSuperRocketBlock`               | `super_rocket_block.png`                      | Super Rocket |\n| `bloxdTextureIdSynthesizerBack`                | `synthesizer_back.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerBackRunning`         | `synthesizer_back_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerBottom`              | `synthesizer_bottom.png`                      | Synthesizer |\n| `bloxdTextureIdSynthesizerSide`                | `synthesizer_side.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlip`            | `synthesizer_side_flip.png`                   | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlipRunning`     | `synthesizer_side_flip_running0.png` (0-3)    | Synthesizer |\n| `bloxdTextureIdSynthesizerSideRunning`         | `synthesizer_side_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerTop`                 | `synthesizer_top.png`                         | Synthesizer |\n| `bloxdTextureIdToolBenchSide`                  | `tool_bench_side.png`                         | Tool Bench |\n| `bloxdTextureIdToolBenchTop`                   | `tool_bench_top.png`                          | Tool Bench |\n| `bloxdTextureIdToolsLuckyBlock`                | `tools_lucky_block.png`                       | Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockRare`            | `tools_lucky_block_rare.png`                  | Rare Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockSuper`           | `tools_lucky_block_super.png`                 | Super Tools Lucky Block |\n| `bloxdTextureIdToxicWaste`                     | `toxic_waste0.png` (0-7)                      | Toxic Waste |\n| `bloxdTextureIdToxicWasteBarrelBottom`         | `toxic_waste_barrel_bottom.png`               | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelSide`           | `toxic_waste_barrel_side.png`                 | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelTop`            | `toxic_waste_barrel_top0.png` (0-3)           | Toxic Waste Barrel |\n| `bloxdTextureIdToxinBallBlock`                 | `toxin_ball_block.png`                        | Toxin Ball Block |\n| `bloxdTextureIdTradingTerminalFront`           | `trading_terminal_front0.png` (0-7)           | Trading Terminal |\n| `bloxdTextureIdTradingTerminalSide`            | `trading_terminal_side.png`                   | Trading Terminal |\n| `bloxdTextureIdTradingTerminalTop`             | `trading_terminal_top.png`                    | Trading Terminal |\n| `bloxdTextureIdTreeCutterBack`                 | `tree_cutter_back.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterBackRunning`          | `tree_cutter_back_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterFront`                | `tree_cutter_front.png`                       | Tree Cutter |\n| `bloxdTextureIdTreeCutterSide`                 | `tree_cutter_side.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterSideRunning`          | `tree_cutter_side_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterTop`                  | `tree_cutter_top.png`                         | Tree Cutter |\n| `bloxdTextureIdUltraCompressedMessyStone`      | `ultra_compressed_messy_stone.png`            | Ultra Compressed Messy Stone |\n| `bloxdTextureIdUnloaded`                       | `unloaded.png`                                | Unloaded |\n| `bloxdTextureIdUraniumBlock`                   | `uranium_block.png`                           | Uranium Block |\n| `bloxdTextureIdUraniumDeposit`                 | `uranium_deposit.png`                         | Uranium Deposit |\n| `bloxdTextureIdUraniumGlass`                   | `uranium_glass.png`                           | Uranium Glass |\n| `bloxdTextureIdUraniumOre`                     | `uranium_ore.png`                             | Uranium Ore |\n| `bloxdTextureIdVoltEngineSide`                 | `volt_engine_side.png`                        | Volt Engine |\n| `bloxdTextureIdVoltEngineSideRunning`          | `volt_engine_side_running0.png` (0-3)         | Volt Engine |\n| `bloxdTextureIdVoltEngineTop`                  | `volt_engine_top.png`                         | Volt Engine |\n| `bloxdTextureIdVoltiteBlock`                   | `voltite_block.png`                           | Voltite Block |\n| `bloxdTextureIdVoltiteDeposit`                 | `voltite_deposit.png`                         | Voltite Deposit |\n| `bloxdTextureIdVoltiteOre`                     | `voltite_ore.png`                             | Voltite Ore |\n| `bloxdTextureIdWaterPort`                      | `water_port.png`                              | Reactor Port |\n| `bloxdTextureIdWatermelonSide`                 | `watermelon_side.png`                         | Watermelon |\n| `bloxdTextureIdWatermelonTop`                  | `watermelon_top.png`                          | Watermelon |\n| `bloxdTextureIdWeaponLuckyBlock`               | `weapon_lucky_block.png`                      | Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockRare`           | `weapon_lucky_block_rare.png`                 | Rare Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockSuper`          | `weapon_lucky_block_super.png`                | Super Weapon Lucky Block |\n| `bloxdTextureIdWhiteConcrete`                  | `white_concrete.png`                          | Dash Lane Line 12, Dash Lane Line 14, Dash Lane Line 16, Dash Lane Line 18, Dash Lane Line 20, Dash Lane Line 22, Dash Lane Line 24, Dash Lane Line 26, Dash Lane Line 28, Dash Lane Line 30, Dash Lane Line 32, Dash Lane Line 34, Dash Lane Line 36, Dash Lane Line 38, Dash Lane Line 40, Dash Lane Line 42, Dash Lane Line 44, White Concrete, White Concrete Slab, White Concrete Stairs |\n| `bloxdTextureIdWhiteGenSpawnCoal`              | `white_gen_spawn_coal.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnIron`              | `white_gen_spawn_iron.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnTop`               | `white_gen_spawn_top.png`                     | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGlazedTerracotta`          | `white_glazed_terracotta.png`                 | White Ceramic |\n| `bloxdTextureIdWhitePlanks`                    | `white_planks.png`                            | White Planks |\n| `bloxdTextureIdWhitePortal`                    | `white_portal0.png` (0-3)                     | White Portal |\n| `bloxdTextureIdWhiteSpawnBlockSide`            | `white_spawn_block_side.png`                  | Spawn Block (White) |\n| `bloxdTextureIdWhiteSpawnBlockTop`             | `white_spawn_block_top.png`                   | Spawn Block (White) |\n| `bloxdTextureIdWireMillBack`                   | `wire_mill_back.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillFront`                  | `wire_mill_front.png`                         | Wire Mill |\n| `bloxdTextureIdWireMillSide`                   | `wire_mill_side.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillSideRunning`            | `wire_mill_side_running0.png` (0-3)           | Wire Mill |\n| `bloxdTextureIdWireMillTop`                    | `wire_mill_top.png`                           | Wire Mill |\n| `bloxdTextureIdWirelessTerminalBottom`         | `wireless_terminal_bottom.png`                | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalFront`          | `wireless_terminal_front.png`                 | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalTop`            | `wireless_terminal_top.png`                   | Wireless Terminal |\n| `bloxdTextureIdWoolColoredBlack`               | `wool_colored_black.png`                      | Black Wool |\n| `bloxdTextureIdWoolColoredBlue`                | `wool_colored_blue.png`                       | Blue Wool |\n| `bloxdTextureIdWoolColoredBrown`               | `wool_colored_brown.png`                      | Brown Wool |\n| `bloxdTextureIdWoolColoredCyan`                | `wool_colored_cyan.png`                       | Cyan Wool |\n| `bloxdTextureIdWoolColoredGray`                | `wool_colored_gray.png`                       | Gray Wool |\n| `bloxdTextureIdWoolColoredGreen`               | `wool_colored_green.png`                      | Green Wool |\n| `bloxdTextureIdWoolColoredLightBlue`           | `wool_colored_light_blue.png`                 | Light Blue Wool |\n| `bloxdTextureIdWoolColoredLightGrey`           | `wool_colored_light_grey.png`                 | Light Gray Wool |\n| `bloxdTextureIdWoolColoredLime`                | `wool_colored_lime.png`                       | Lime Wool |\n| `bloxdTextureIdWoolColoredMagenta`             | `wool_colored_magenta.png`                    | Magenta Wool |\n| `bloxdTextureIdWoolColoredOrange`              | `wool_colored_orange.png`                     | Orange Wool |\n| `bloxdTextureIdWoolColoredPink`                | `wool_colored_pink.png`                       | Pink Wool |\n| `bloxdTextureIdWoolColoredPurple`              | `wool_colored_purple.png`                     | Purple Wool |\n| `bloxdTextureIdWoolColoredRed`                 | `wool_colored_red.png`                        | Red Wool |\n| `bloxdTextureIdWoolColoredWhite`               | `wool_colored_white.png`                      | White Wool |\n| `bloxdTextureIdWoolColoredYellow`              | `wool_colored_yellow.png`                     | Yellow Wool |\n| `bloxdTextureIdYellowConcrete`                 | `yellow_concrete.png`                         | Dash Centre Line 12, Dash Centre Line 14, Dash Centre Line 16, Dash Centre Line 18, Dash Centre Line 20, Dash Centre Line 22, Dash Centre Line 24, Dash Centre Line 26, Dash Centre Line 28, Dash Centre Line 30, Dash Centre Line 32, Dash Centre Line 34, Dash Centre Line 36, Dash Centre Line 38, Dash Centre Line 40, Dash Centre Line 42, Dash Centre Line 44, Yellow Concrete, Yellow Concrete Slab, Yellow Concrete Stairs |\n| `bloxdTextureIdYellowGenSpawnCoal`             | `yellow_gen_spawn_coal.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnIron`             | `yellow_gen_spawn_iron.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnTop`              | `yellow_gen_spawn_top.png`                    | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGlazedTerracotta`         | `yellow_glazed_terracotta.png`                | Yellow Ceramic |\n| `bloxdTextureIdYellowLuckyBlock`               | `yellow_lucky_block.png`                      | Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockRare`           | `yellow_lucky_block_rare.png`                 | Rare Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockSuper`          | `yellow_lucky_block_super.png`                | Super Lucky Block |\n| `bloxdTextureIdYellowPlanks`                   | `yellow_planks.png`                           | Yellow Planks |\n| `bloxdTextureIdYellowPortal`                   | `yellow_portal0.png` (0-3)                    | Yellow Portal |\n| `bloxdTextureIdYellowSpawnBlockSide`           | `yellow_spawn_block_side.png`                 | Spawn Block (Yellow) |\n| `bloxdTextureIdYellowSpawnBlockTop`            | `yellow_spawn_block_top.png`                  | Spawn Block (Yellow) |\n",
          ch = "bloxdTextureId",
          Dh = /^\|\s*`(bloxdTextureId\w+)`\s*\|\s*`([^`]+)`(?:\s*\(([^)]+)\)|\s+to\s+`([^`]+)`)?\s*\|\s*(.*?)\s*\|$/;
        let jh = null;

        function eh() {
          return jh ??= function(hh) {
            var bh, Bh;
            const xh = hh.replace(/\r\n/g, "\n").split("\n"),
              Vh = xh.findIndex((hh => hh.startsWith("|")));
            if (-1 === Vh) throw new Error("BLOCK_TEXTURES.md has no table");
            const kh = xh.slice(0, Vh),
              Oh = null === (bh = /^# (.+)$/.exec(null !== (Bh = kh[0]) && void 0 !== Bh ? Bh : "")) || void 0 === bh ? void 0 : bh[1];
            if (!Oh) throw new Error("BLOCK_TEXTURES.md has no title");
            const vh = xh.slice(Vh + 2).filter((hh => hh.startsWith("|"))).map((hh => {
              var bh;
              const Bh = Dh.exec(hh);
              if (!Bh) throw new Error(`Unexpected BLOCK_TEXTURES.md row: ${hh}`);
              return {
                name: Bh[1],
                file: Bh[2],
                frames: null !== (bh = Bh[3]) && void 0 !== bh ? bh : Bh[4] ? `to ${Bh[4]}` : null,
                blocks: Bh[5]
              }
            }));
            return {
              title: Oh,
              intro: kh.slice(1).join("\n").trim(),
              textures: vh
            }
          }(zh), jh
        }

        function Gh() {
          return eh().textures
        }

        function yh(hh) {
          return `texture-${hh.slice(ch.length)}`
        }
        const Ph = /^(?:fn|struct|const)\s+([A-Za-z_]\w*)/;

        function rh(hh) {
          return /^fn\b/.test(hh) ? "fn" : /^struct\b/.test(hh) ? "struct" : "const"
        }
        const Uh = /^fn (bloxd\w+)\(/;

        function Ah(hh) {
          return hh.replace(/^\/\/ ?/, "")
        }

        function Mh(hh) {
          const bh = hh.replace(/\r\n/g, "\n").split("\n"),
            Bh = {
              intro: [],
              declarations: [],
              endNotes: []
            };
          let xh = [],
            Vh = null,
            kh = null,
            Oh = -2,
            vh = 0;
          const Zh = (hh, bh, vh, Zh, Rh) => {
            const nh = Bh.declarations.at(-1);
            var oh;
            "fn" !== hh || null !== Vh || 0 !== xh.length || "fn" !== (null === nh || void 0 === nh ? void 0 : nh.kind) || !nh.names.includes(bh) && Oh !== Zh - 1 || nh.condition !== kh ? (Bh.declarations.push({
              kind: hh,
              names: [bh],
              doc: null !== (oh = Vh) && void 0 !== oh ? oh : [],
              notes: xh,
              code: vh,
              condition: kh
            }), xh = []) : (nh.code.push(...Oh === Zh - 1 ? [] : [""], ...vh), nh.names.includes(bh) || nh.names.push(bh));
            Vh = null, Oh = Rh
          };
          for (; vh < bh.length;) {
            const hh = bh[vh];
            if (hh.startsWith("//")) {
              var Rh;
              const hh = vh,
                kh = [];
              for (; vh < bh.length && bh[vh].startsWith("//");) kh.push(Ah(bh[vh])), vh++;
              if (kh.every((hh => Uh.test(hh)))) {
                kh.forEach(((bh, Bh) => {
                  Zh("hook", Uh.exec(bh)[1], [bh], hh + Bh, hh + Bh)
                }));
                continue
              }
              const Oh = null !== (Rh = bh[vh]) && void 0 !== Rh ? Rh : "";
              "" === Oh.trim() || Oh.startsWith("#") ? 0 === Bh.declarations.length && 0 === xh.length && "" === Oh.trim() ? Bh.intro.push(kh) : xh.push(kh) : Vh = kh;
              continue
            }
            if ("" === hh.trim()) {
              vh++;
              continue
            }
            if (/^#(ifdef|ifndef)\b/.test(hh)) {
              kh = hh.trim(), vh++;
              continue
            }
            if ("#endif" === hh.trim()) {
              kh = null, vh++;
              continue
            }
            const Oh = /^#define\s+(\w+)\s*(?:\/\/\s*(.*))?$/.exec(hh);
            if (Oh) {
              var nh;
              Vh = Oh[2] ? [Oh[2]] : null !== (nh = Vh) && void 0 !== nh ? nh : [], Zh("define", Oh[1], [`#define ${Oh[1]}`], vh, vh), vh++;
              continue
            }
            const oh = Ph.exec(hh);
            if (!oh) throw new Error(`Unexpected line ${vh+1} of a kit .wgsl file: ${hh}`);
            const Wh = vh,
              Th = [hh],
              Hh = !hh.endsWith("{");
            if (!Hh)
              do {
                if (vh++, vh >= bh.length) throw new Error(`${oh[1]}, from line ${Wh+1}, never closes`);
                Th.push(bh[vh])
              } while ("}" !== bh[vh]);
            const th = Hh ? [hh.replace(/\s*\{ \.\.\. \}$/, "")] : Th;
            Zh(rh(hh), oh[1], th, Wh, vh), vh++
          }
          return Bh.endNotes = xh, Bh
        }

        function Eh(hh) {
          const bh = [...arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? hh.doc.map((hh => `// ${hh}`)) : [], ...hh.code];
          return (hh.condition ? [hh.condition, ...bh, "#endif"] : bh).join("\n")
        }

        function uh(hh) {
          var bh, Bh, xh;
          const [Vh, ...kh] = hh.split(/^(?=## )/m);
          return {
            title: null !== (bh = null === (Bh = /^# (.+)$/m.exec(Vh)) || void 0 === Bh || null === (xh = Bh[1]) || void 0 === xh ? void 0 : xh.trim()) && void 0 !== bh ? bh : "",
            intro: Vh.replace(/^# .+\n/m, "").trim(),
            groups: kh.map((hh => {
              var bh;
              const Bh = hh.indexOf("\n"),
                xh = hh.slice(3, -1 === Bh ? void 0 : Bh).trim();
              let Vh = -1 === Bh ? "" : hh.slice(Bh + 1);
              const kh = /^\s*<!-- (?:from (\S+)|(end)) -->\n?/.exec(Vh);
              return kh && (Vh = Vh.slice(kh[0].length)), {
                heading: xh,
                from: kh ? null !== (bh = kh[1]) && void 0 !== bh ? bh : "end" : null,
                prose: Vh.trim()
              }
            }))
          }
        }

        function hb(hh) {
          var bh;
          const {
            guide: Bh,
            declarations: xh,
            functionNames: Vh
          } = hh, kh = hh => hh.map((hh => Lh(hh, Vh))), Oh = new Map;
          let vh = -1;
          for (const Wh of Bh.groups) {
            if (null === Wh.from || "end" === Wh.from) continue;
            const hh = xh.findIndex((hh => hh.names.includes(Wh.from)));
            if (-1 === hh) throw new Error(`"${Bh.title}" starts its group "${Wh.heading}" at ${Wh.from}, which it doesn't show`);
            if (hh <= vh) throw new Error(`"${Bh.title}"'s group "${Wh.heading}" starts before the group above it`);
            Oh.set(Wh.heading, hh), vh = hh
          }
          if (xh.length > 0 && (0 === Oh.size || 0 !== Math.min(...Oh.values()))) throw new Error(`"${Bh.title}" has no group for ${xh[0].names[0]}`);
          const Zh = [...Oh.values()].sort(((hh, bh) => hh - bh)),
            Rh = [];
          for (const Wh of Bh.groups) {
            const bh = [`## ${Wh.heading}`];
            var nh;
            if ("end" === Wh.from) bh.push(...kh(null !== (nh = hh.endNotes) && void 0 !== nh ? nh : []));
            const Bh = Oh.get(Wh.heading),
              Vh = [];
            if (void 0 !== Bh) {
              const Oh = Zh.find((hh => hh > Bh));
              xh.slice(Bh, Oh).forEach(((Bh, xh) => {
                var Oh, vh;
                0 === xh && bh.push(...kh(Bh.notes), ...kh(null !== (Oh = null === (vh = hh.groupNotes) || void 0 === vh ? void 0 : vh.call(hh, Bh)) && void 0 !== Oh ? Oh : []));
                Vh.push(bb(Bh, 0 === xh ? [] : Bh.notes, hh))
              }))
            }
            bh.push(Wh.prose, ...Vh), Rh.push(bh.filter(Boolean).join("\n\n"))
          }
          const oh = [Bh.intro, ...kh(null !== (bh = hh.intro) && void 0 !== bh ? bh : [])];
          return [`# ${Bh.title}`, oh.filter(Boolean).join("\n\n"), ...Rh].join("\n\n") + "\n"
        }

        function bb(hh, bh, Bh) {
          var xh, Vh;
          const kh = null !== (xh = null === (Vh = Bh.source) || void 0 === Vh ? void 0 : Vh.call(Bh, hh)) && void 0 !== xh ? xh : Eh(hh),
            Oh = [hh.doc, ...bh].filter((hh => hh.length > 0)).map((hh => Lh(hh, Bh.functionNames)));
          return [`### ${hh.names.join(", ")}`, `\`\`\`wgsl\n${kh}\n\`\`\``, ...Oh].join("\n\n")
        }
        const Bb = new WeakMap;

        function xb(hh) {
          let bh = Bb.get(hh);
          if (!bh) {
            bh = {
              intro: [],
              cards: []
            };
            for (const Bh of hh.blocks) "heading" === Bh.kind && 3 === Bh.level ? bh.cards.push({
              heading: Bh,
              blocks: []
            }) : bh.cards.length > 0 ? bh.cards[bh.cards.length - 1].blocks.push(Bh) : bh.intro.push(Bh);
            Bb.set(hh, bh)
          }
          return bh
        }

        function Vb(hh, bh, Bh) {
          return hh.toLowerCase().includes(Bh) || bh.some((hh => (0, Sh.l)(hh).toLowerCase().includes(Bh)))
        }

        function kb(hh, bh) {
          const {
            cards: Bh
          } = xb(hh);
          return !bh || hh.heading.text.toLowerCase().includes(bh) ? Bh : Bh.filter((hh => Vb(hh.heading.text, hh.blocks, bh)))
        }
        const Ob = "shaders",
          vb = "shaders";
        let Zb = null;

        function Rb() {
          return Zb ??= {
            api: Mh(Fh),
            wgsl: Mh(sh),
            defaultPack: Mh(qh)
          }, Zb
        }

        function nb() {
          const {
            api: hh,
            wgsl: bh
          } = Rb();
          return new Set([...hh.declarations, ...bh.declarations].filter((hh => "fn" === hh.kind || "hook" === hh.kind)).flatMap((hh => hh.names)))
        }
        const ob = {
            define: 0,
            const: 1,
            struct: 2
          },
          Wb = [{
            id: Ob,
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
            build: hh => {
              const {
                api: bh,
                defaultPack: Bh
              } = Rb(), [xh, ...Vh] = bh.declarations.filter((hh => "hook" === hh.kind)), kh = new Map(Bh.declarations.map((hh => [hh.names[0], hh])));
              return hb({
                guide: uh(hh),
                intro: xh.notes,
                declarations: [{
                  ...xh,
                  notes: []
                }, ...Vh],
                functionNames: nb(),
                source: hh => {
                  const bh = kh.get(hh.names[0]);
                  return bh ? Eh(bh, !0) : Eh(hh)
                },
                groupNotes: hh => {
                  const bh = kh.get(hh.names[0]);
                  return bh && bh.notes.length > 0 ? [bh.notes[bh.notes.length - 1]] : []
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
            build: hh => {
              const {
                api: bh
              } = Rb();
              return hb({
                guide: uh(hh),
                declarations: bh.declarations.filter((hh => "fn" === hh.kind)),
                intro: bh.intro,
                functionNames: nb()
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
            build: hh => {
              const {
                api: bh
              } = Rb(), Bh = bh.declarations.filter((hh => void 0 !== ob[hh.kind])).sort(((hh, bh) => ob[hh.kind] - ob[bh.kind]));
              return hb({
                guide: uh(hh),
                declarations: Bh,
                functionNames: nb()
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
            build: hh => {
              const {
                wgsl: bh
              } = Rb();
              return hb({
                guide: uh(hh),
                declarations: bh.declarations,
                intro: bh.intro,
                endNotes: bh.endNotes,
                functionNames: nb()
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
                title: hh,
                intro: bh,
                textures: Bh
              } = eh(), xh = new Map;
              for (const kh of Bh) {
                var Vh;
                const hh = kh.name.charAt(ch.length).toUpperCase();
                xh.set(hh, [...null !== (Vh = xh.get(hh)) && void 0 !== Vh ? Vh : [], kh])
              }
              return [`# ${hh}`, bh, ...[...xh].map((hh => {
                let [bh, Bh] = hh;
                return [`## ${bh}`, "| Name | File | Blocks |\n|---|---|---|\n" + Bh.map((hh => {
                  const bh = hh.frames ? ` (${hh.frames})` : "";
                  return `| \`${hh.name}\` | \`${hh.file}\`${bh} | ${hh.blocks} |`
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
          Tb = Object.fromEntries(Wb.flatMap((hh => hh.file ? [
            [hh.file, hh.id]
          ] : []))),
          Hb = {
            "bloxd-api.wgsl": "shaderApi",
            "wgsl-api.wgsl": "shaderWgsl"
          };

        function tb(hh) {
          return "methods" === hh || "callbacks" === hh || "settings" === hh
        }
        const fb = {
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
              setterSnippet: (hh, bh) => `api.setClientOption(playerId, "${hh}", ${bh})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (hh, bh) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${hh}", ${bh})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (hh, bh) => `api.setMobSetting(mobId, "${hh}", ${bh})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (hh, bh) => `api.setVehicleSetting(vehicleId, "${hh}", ${bh})`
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
          Xb = {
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

        function Kb(hh) {
          return hh.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function mb(hh) {
          let bh = !1;
          return hh.split("\n").map((hh => (hh.startsWith("```") && (bh = !bh), !bh && /^#{3,} /.test(hh) ? hh.slice(1) : hh))).join("\n")
        }

        function wb(hh, bh, Bh) {
          const xh = Bh.trimStart(),
            Vh = xh.search(/\n\s*\n/);
          if (-1 === Vh) throw new Error(`The "${hh}" How-To has a ${bh} badge, so it opens with a paragraph saying what that means`);
          return [{
            label: bh,
            note: xh.slice(0, Vh).replace(/\s*\n\s*/g, " ")
          }, xh.slice(Vh).trimStart()]
        }

        function lb(hh) {
          return "readme" === hh ? "getting-started" : Kb(hh)
        }
        const Cb = "## Glossary of Referenced Types";
        const ib = [{
            id: "welcome",
            slug: "",
            section: "codeApi",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...ah.b.flatMap((hh => {
            const bh = {
              id: hh.id,
              slug: lb(hh.id),
              section: "codeApi",
              title: hh.title,
              markdown: hh.content,
              ...fb[hh.id]
            };
            if ("readme" === hh.id) return function(hh) {
              const bh = hh.markdown.indexOf(Cb),
                Bh = hh.markdown.indexOf("\n```", bh),
                xh = hh.markdown.indexOf("\n```", Bh + 1);
              if (-1 === bh || -1 === Bh || -1 === xh) throw new Error(`Getting started has no "${Cb}" section with a code block`);
              const Vh = hh.markdown.slice(bh + 31, Bh).trim(),
                kh = [...gh(hh.markdown.slice(hh.markdown.indexOf("\n", Bh + 1) + 1, xh))].map((hh => {
                  let [bh, Bh] = hh;
                  return `## ${bh}\n\n\`\`\`ts\n${Bh}\n\`\`\`\n`
                })),
                Oh = hh.markdown.slice(hh.markdown.indexOf("\n", xh + 1) + 1);
              return [{
                ...hh,
                markdown: `${hh.markdown.slice(0,bh)}${Oh}`
              }, {
                id: "types",
                slug: "types",
                section: "codeApi",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${Vh}\n\n${kh.join("\n")}`
              }]
            }(bh);
            if ("howTo" === hh.id) {
              const {
                parent: hh,
                guides: Bh
              } = function(hh) {
                const [bh, ...Bh] = hh.markdown.split(/^(?=## )/m), xh = [bh], Vh = [];
                for (const Oh of Bh) {
                  var kh;
                  const bh = Oh.indexOf("\n"),
                    Bh = Oh.slice(3, bh).trim(),
                    vh = Oh.slice(bh + 1);
                  if (!vh.includes("```")) {
                    xh.push(Oh);
                    continue
                  }
                  const {
                    badge: Zh,
                    ...Rh
                  } = null !== (kh = Xb[Bh]) && void 0 !== kh ? kh : {
                    icon: "lightbulb",
                    summary: `How to use ${Bh.toLowerCase()} in World Code.`
                  }, [nh, oh] = Zh ? wb(Bh, Zh, vh) : [void 0, vh];
                  Vh.push({
                    section: hh.section,
                    id: `${hh.id}${Bh.split(/[^A-Za-z0-9]+/).map((hh=>hh.charAt(0).toUpperCase()+hh.slice(1))).join("")}`,
                    slug: `${hh.slug}-${Kb(Bh)}`,
                    title: Bh,
                    layout: "article",
                    sourceAnchor: (0, Sh.w)(Bh),
                    markdown: `# ${Bh}\n\n${mb(oh)}`,
                    badge: nh,
                    ...Rh
                  })
                }
                return {
                  parent: {
                    ...hh,
                    markdown: xh.join(""),
                    childPageIds: Vh.map((hh => hh.id))
                  },
                  guides: Vh
                }
              }(bh);
              return [hh, ...Bh]
            }
            return [bh]
          })), ... function() {
            const hh = Wb.map((hh => {
              var bh, Bh;
              let {
                id: xh,
                file: Vh,
                path: kh,
                source: Oh,
                build: vh,
                ...Zh
              } = hh;
              const Rh = function(hh) {
                  return hh.replace(/\r\n/g, "\n").replace(/\]\(([A-Z_]+\.md|[\w/-]+\.wgsl)(?:#([^)]+))?\)/g, ((hh, bh, Bh) => {
                    var xh;
                    const Vh = null !== (xh = Tb[bh]) && void 0 !== xh ? xh : Hb[bh];
                    if (!Vh) throw new Error(`A link to ${bh}, which isn't a docs page`);
                    return `](#${Vh}${Bh?`-${Bh}`:""})`
                  }))
                }(null !== Oh && void 0 !== Oh ? Oh : ""),
                nh = function(hh) {
                  return hh.replace(/`BLOCK_TEXTURES\.md`/g, `[BLOCK_TEXTURES.md](#${Tb["BLOCK_TEXTURES.md"]})`)
                }(vh ? vh(Rh) : Rh),
                oh = null === (bh = /^# (.+)$/m.exec(nh)) || void 0 === bh || null === (Bh = bh[1]) || void 0 === Bh ? void 0 : Bh.trim();
              if (!oh) throw new Error(`The shader docs page ${xh} has no # title`);
              return {
                id: xh,
                slug: kh ? `${vb}/${kh}` : vb,
                title: oh,
                markdown: nh,
                section: "shaders",
                ...Zh
              }
            }));
            return hh[0].cardPageIds = hh.slice(1).map((hh => hh.id)), hh
          }()],
          Yb = [{
            title: "Get started",
            section: "codeApi",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            section: "codeApi",
            pageIds: ["howTo", ...ib.filter((hh => void 0 !== hh.sourceAnchor)).map((hh => hh.id))]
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
            pageIds: ib.filter((hh => "shaders" === hh.section)).map((hh => hh.id))
          }];

        function Qb(hh) {
          return ib.find((bh => bh.id === hh))
        }
        const Lb = new Map;

        function pb(hh) {
          let bh = Lb.get(hh.id);
          return bh || (bh = (0, Sh.z)(hh.markdown, "changelog" === hh.layout ? 3 : 2), Lb.set(hh.id, bh)), bh
        }

        function db(hh, bh) {
          return pb(hh).sections.some((hh => hh.heading.anchor === bh || hh.blocks.some((hh => "heading" === hh.kind && hh.anchor === bh))))
        }

        function Ib(hh) {
          const [bh, ...Bh] = hh.replace(/^#/, "").split("-"), xh = ib.find((hh => hh.id === bh));
          if (!xh) return null;
          const Vh = Bh.length > 0 ? (0, Sh.w)(Bh.join("-")) : "";
          for (const Oh of null !== (kh = xh.childPageIds) && void 0 !== kh ? kh : []) {
            var kh;
            const hh = Qb(Oh);
            if (hh.sourceAnchor === Vh) return {
              page: hh,
              anchor: ""
            };
            if (db(hh, Vh)) return {
              page: hh,
              anchor: Vh
            }
          }
          return {
            page: xh,
            anchor: Vh
          }
        }
        const Jb = {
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

        function Sb(hh, bh) {
          let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const xh = bh.slug ? `${hh}/${bh.slug}` : hh;
          return Bh ? `${xh}#${Bh}` : xh
        }
        var ab = Bh(8351);
        const Nb = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          gb = new Set(["GameApi", "Console", "_TypeOf"]),
          Fb = 4;

        function sb(hh) {
          let bh = hh.length;
          for (; bh > 0 && "" === hh[bh - 1].trim();) bh--;
          return hh.slice(0, bh)
        }

        function qb(hh) {
          var bh;
          const Bh = sb(hh);
          if (null === (bh = Bh.at(-1)) || void 0 === bh || !bh.trimEnd().endsWith("*/")) return {
            lines: Bh,
            doc: ""
          };
          const xh = Bh.findLastIndex((hh => hh.startsWith("/**")));
          return -1 === xh ? {
            lines: Bh,
            doc: ""
          } : {
            lines: sb(Bh.slice(0, xh)),
            doc: Bh.slice(xh).join("\n")
          }
        }

        function zb(hh) {
          var bh;
          const Bh = hh.split("\n"),
            xh = Bh.flatMap(((hh, bh) => Nb.test(hh) ? [bh] : []));
          let Vh = qb(Bh.slice(0, null !== (bh = xh[0]) && void 0 !== bh ? bh : Bh.length)).doc;
          return xh.map(((hh, bh) => {
            var kh;
            const Oh = qb(Bh.slice(hh, null !== (kh = xh[bh + 1]) && void 0 !== kh ? kh : Bh.length)),
              vh = {
                name: Bh[hh].match(Nb)[1],
                doc: Vh,
                lines: Oh.lines
              };
            return Vh = Oh.doc, vh
          }))
        }

        function cb(hh) {
          var bh;
          const Bh = hh.match(/^readonly \[([\s\S]*)\]$/);
          return Bh ? null !== (bh = Bh[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== bh ? bh : [] : null
        }

        function Db(hh) {
          if (!hh.startsWith("{") || !hh.endsWith("}")) return null;
          const bh = {
              keys: [],
              values: []
            },
            Bh = hh => {
              const Bh = hh.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              Bh && (bh.keys.push(Bh[1].startsWith('"') ? Bh[1] : `"${Bh[1]}"`), bh.values.push(Bh[2].trim()))
            };
          let xh = 0,
            Vh = "";
          for (const kh of hh.slice(1, -1)) "{[(".includes(kh) ? xh++ : "}])".includes(kh) && xh--, ";" === kh && 0 === xh ? (Bh(Vh), Vh = "") : Vh += kh;
          return Bh(Vh), bh
        }

        function jb(hh) {
          return hh.length > Fb ? `\n\t| ${hh.join("\n\t| ")}` : hh.join(" | ")
        }

        function eb(hh, bh) {
          const Bh = function(hh, bh) {
            return hh.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((hh, Bh) => {
              var xh;
              const Vh = null === (xh = bh.get(Bh)) || void 0 === xh ? void 0 : xh.object;
              return Vh ? jb(Vh.values) : hh
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((hh, Bh) => {
              var xh, Vh;
              const kh = null === (xh = bh.get(Bh)) || void 0 === xh || null === (Vh = xh.object) || void 0 === Vh ? void 0 : Vh.values.map(cb);
              return null !== kh && void 0 !== kh && kh.every((hh => null !== hh)) ? jb([...new Set(kh.flat())]) : hh
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((hh, Bh) => {
              var xh;
              const Vh = null === (xh = bh.get(Bh)) || void 0 === xh ? void 0 : xh.members;
              return Vh ? jb(Vh) : hh
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((hh, Bh) => {
              var xh;
              const Vh = null === (xh = bh.get(Bh)) || void 0 === xh ? void 0 : xh.object;
              return Vh ? jb(Vh.keys) : hh
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((hh, Bh) => {
              var xh, Vh;
              return null !== (xh = null === (Vh = bh.get(Bh)) || void 0 === Vh ? void 0 : Vh.text) && void 0 !== xh ? xh : hh
            }))
          }(hh.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), bh);
          return [hh.doc, Bh].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function Gb(hh) {
          const bh = zb(hh),
            Bh = function(hh) {
              const bh = new Map,
                Bh = hh.find((hh => "_TypeOf" === hh.name));
              let xh = null;
              const Vh = () => {
                if (xh) {
                  const hh = xh.lines.join("\n");
                  bh.set(xh.name, {
                    text: hh,
                    members: cb(hh),
                    object: Db(hh)
                  })
                }
              };
              for (const kh of Bh.lines.slice(1, -1)) {
                const hh = kh.match(/^\t([\w$]+): (.+)$/);
                hh ? (Vh(), xh = {
                  name: hh[1],
                  lines: [hh[2]]
                }) : xh && xh.lines.push(kh.replace(/^\t/, ""))
              }
              return Vh(), bh
            }(bh),
            xh = new Map;
          for (const Vh of bh) gb.has(Vh.name) || xh.has(Vh.name) || xh.set(Vh.name, eb(Vh, Bh));
          return xh
        }
        let yb, Pb, rb;

        function Ub() {
          return Pb ??= function(hh) {
            const bh = zb(hh).find((hh => "GameApi" === hh.name)),
              Bh = new Map,
              xh = bh.lines;
            for (let kh = 0; kh < xh.length; kh++) {
              var Vh;
              if (!xh[kh].trimStart().startsWith("/**")) continue;
              const hh = kh;
              for (; kh < xh.length && !xh[kh].includes("*/");) kh++;
              const bh = null === (Vh = xh[kh + 1]) || void 0 === Vh ? void 0 : Vh.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!bh) continue;
              let Oh = null;
              const vh = [];
              let Zh = "description",
                Rh = !1;
              for (const Bh of xh.slice(hh, kh + 1).join("\n").split("\n").map((hh => hh.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const hh = Bh.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                hh ? (Oh = hh[1].trim(), Zh = "deprecation") : Bh.startsWith("@") ? (Zh = "otherTag", Rh = !0) : "" === Bh.trim() ? Rh || (Zh = "description", vh.push(Bh)) : "deprecation" !== Zh || /^[A-Z]/.test(Bh.trim()) ? "otherTag" !== Zh && (Zh = "description", vh.push(Bh)) : Oh = `${Oh} ${Bh.trim()}`.trim()
              }
              Bh.set(bh[1], {
                deprecation: Oh,
                description: vh.join("\n").trim()
              })
            }
            return Bh
          }(ab.default), Pb
        }

        function Ab() {
          if (!rb) {
            rb = new Map;
            for (const hh of ib) {
              const bh = (0, Sh.x)(pb(hh)).flatMap((hh => hh.blocks));
              for (const hh of (0, Sh.m)(bh))
                if ("ts" === hh.lang || "typescript" === hh.lang)
                  for (const [bh, Bh] of gh(hh.code)) rb.set(bh, Bh)
            }
            for (const [hh, bh] of(yb ??= Gb(ab.default), yb)) rb.has(hh) || rb.set(hh, bh)
          }
          return rb
        }
        const Mb = {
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
          Eb = new Map;

        function ub() {
          let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "codeApi",
            bh = Eb.get(hh);
          if (!bh) {
            bh = new Map;
            const Bh = (hh, Bh) => {
              bh.has(hh) || bh.set(hh, Bh)
            };
            for (const bh of ib)
              if (bh.section === hh)
                for (const hh of pb(bh).sections)
                  if (tb(bh.layout)) Bh(hh.heading.text, {
                    pageId: bh.id,
                    anchor: hh.heading.anchor
                  });
                  else if ("wgsl" === bh.layout)
              for (const xh of xb(hh).cards)
                for (const hh of xh.heading.text.split(", ")) Bh(hh, {
                  pageId: bh.id,
                  anchor: xh.heading.anchor
                });
            Eb.set(hh, bh)
          }
          return bh
        }

        function hB(hh) {
          let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "codeApi";
          const Bh = "shaders" === bh ? /^!?([A-Za-z_]\w*)(?:<[^>]*>)?(?:\(.*\))?(?:\.\w+)*$/ : /^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/,
            xh = hh.trim().match(Bh);
          return xh ? ub(bh).get(xh[1]) : void 0
        }
        var bB = Bh(1564),
          BB = Bh(1916);
        const xB = (0, xh.createContext)("/docs"),
          VB = (0, xh.createContext)("codeApi"),
          kB = (0, xh.createContext)(null),
          OB = (0, xh.createContext)(!1),
          vB = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function ZB(hh) {
          const bh = hh.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return bh ? bh[1] : null
        }

        function RB(hh) {
          let {
            colour: bh
          } = hh;
          return (0, Hh.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: bh
            },
            "aria-hidden": "true"
          })
        }

        function nB(hh) {
          const bh = [];
          let Bh = 0;
          for (const xh of hh.matchAll(vB)) bh.push(hh.slice(Bh, xh.index), (0, Hh.jsx)(RB, {
            colour: xh[0]
          }), xh[0]), Bh = xh.index + xh[0].length;
          return bh.push(hh.slice(Bh)), bh
        }

        function oB(hh) {
          let {
            href: bh,
            children: Bh
          } = hh;
          const Vh = (0, xh.useContext)(xB);
          if (bh.startsWith("#")) {
            const hh = Ib(bh);
            if (hh) return (0, Hh.jsx)(Oh.c, {
              to: Sb(Vh, hh.page, hh.anchor),
              children: (0, Hh.jsx)(OB.Provider, {
                value: !0,
                children: Bh
              })
            })
          }
          return (0, Hh.jsx)("a", {
            href: bh,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, Hh.jsx)(OB.Provider, {
              value: !0,
              children: Bh
            })
          })
        }

        function WB(hh) {
          let {
            code: bh
          } = hh;
          const Bh = (0, xh.useContext)(xB),
            Vh = (0, xh.useContext)(VB);
          if ((0, xh.useContext)(OB)) return (0, Hh.jsx)("code", {
            className: "DocsInlineCode",
            children: bh
          });
          if ("codeApi" === Vh && Ab().has(bh)) return (0, Hh.jsx)(fB, {
            type: bh
          });
          const kh = hB(bh, Vh);
          if (kh) return (0, Hh.jsx)(Oh.c, {
            className: "DocsInlineCode DocsSymbolLink",
            to: Sb(Bh, Qb(kh.pageId), kh.anchor),
            children: bh
          });
          const vh = ZB(bh);
          return (0, Hh.jsxs)("code", {
            className: "DocsInlineCode",
            children: [vh && (0, Hh.jsx)(RB, {
              colour: vh
            }), bh]
          })
        }

        function TB(hh) {
          let {
            text: bh
          } = hh;
          const Bh = [];
          let Vh = 0;
          for (const xh of bh.matchAll(Sh.j)) {
            xh.index > Vh && Bh.push(...nB(bh.slice(Vh, xh.index)));
            const [, hh, kh, Oh, vh, Zh] = xh;
            hh ? Bh.push((0, Hh.jsx)(WB, {
              code: (0, Sh.q)(hh, kh)
            })) : Oh ? Bh.push((0, Hh.jsx)("strong", {
              children: (0, Hh.jsx)(TB, {
                text: Oh
              })
            })) : Bh.push((0, Hh.jsx)(oB, {
              href: Zh,
              children: (0, Hh.jsx)(TB, {
                text: vh
              })
            })), Vh = xh.index + xh[0].length
          }
          return Vh < bh.length && Bh.push(...nB(bh.slice(Vh))), (0, Hh.jsx)(Hh.Fragment, {
            children: Bh.map(((hh, bh) => (0, Hh.jsx)(xh.Fragment, {
              children: hh
            }, bh)))
          })
        }
        const HB = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          tB = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function fB(hh) {
          let {
            type: bh
          } = hh;
          const Bh = Ab(),
            Vh = [];
          for (const xh of bh.trim().matchAll(HB)) {
            const [hh, bh, kh, Oh, vh] = xh;
            bh ? Vh.push((0, Hh.jsx)("span", {
              className: "DocsTypeString",
              children: hh
            })) : kh && Bh.has(kh) ? Vh.push((0, Hh.jsx)(wB, {
              name: kh,
              definition: Bh.get(kh)
            })) : kh ? Vh.push((0, Hh.jsx)("span", {
              className: tB.has(kh) ? "DocsTypeKeyword" : "DocsTypeName",
              children: hh
            })) : Oh ? Vh.push((0, Hh.jsx)("span", {
              className: "DocsTypeNumber",
              children: hh
            })) : vh ? Vh.push(" ") : Vh.push((0, Hh.jsx)("span", {
              className: "DocsTypePunctuation",
              children: hh
            }))
          }
          return (0, Hh.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: Vh.map(((hh, bh) => (0, Hh.jsx)(xh.Fragment, {
              children: hh
            }, bh)))
          })
        }
        const XB = 480,
          KB = 6;
        let mB = 0;

        function wB(hh) {
          let {
            name: bh,
            definition: Bh
          } = hh;
          const Vh = (0, xh.useContext)(xB),
            kh = Mb[bh],
            vh = (0, xh.useRef)(null),
            Zh = (0, xh.useRef)(null),
            nh = (0, xh.useRef)(null),
            [oh, Wh] = (0, xh.useState)(!1),
            [Th, th] = (0, xh.useState)(null),
            Xh = (0, xh.useRef)(),
            Kh = (0, xh.useContext)(kB),
            [mh] = (0, xh.useState)((() => "DocsTypePopover-" + mB++)),
            wh = () => {
              clearTimeout(Xh.current), Wh(!0)
            },
            lh = () => {
              clearTimeout(Xh.current), Xh.current = setTimeout((() => {
                Wh(!1)
              }), 120)
            };
          return (0, xh.useEffect)((() => {
            if (!oh) return;
            const hh = hh => {
              if ("Escape" === hh.key) {
                var bh, Bh;
                if (null !== (bh = Zh.current) && void 0 !== bh && bh.contains(document.activeElement)) null === (Bh = vh.current) || void 0 === Bh || Bh.focus();
                Wh(!1)
              }
            };
            return document.addEventListener("keydown", hh), () => {
              document.removeEventListener("keydown", hh)
            }
          }), [oh]), (0, xh.useEffect)((() => () => {
            clearTimeout(Xh.current)
          }), []), (0, xh.useLayoutEffect)((() => {
            if (!oh || !vh.current || !Zh.current) return void th(null);
            const hh = vh.current.getBoundingClientRect(),
              bh = Zh.current.offsetHeight,
              Bh = Math.min(XB, window.innerWidth - 32),
              xh = Math.min(Math.max(16, hh.left), window.innerWidth - Bh - 16),
              Vh = hh.bottom + KB + bh < window.innerHeight;
            th({
              left: xh,
              top: Vh ? hh.bottom + KB : Math.max(16, hh.top - KB - bh)
            })
          }), [oh]), (0, Hh.jsxs)(Hh.Fragment, {
            children: [(0, Hh.jsx)("button", {
              type: "button",
              ref: vh,
              className: "DocsTypeLink",
              "aria-expanded": oh,
              "aria-describedby": oh ? mh : void 0,
              onMouseEnter: wh,
              onMouseLeave: lh,
              onFocus: wh,
              onBlur: lh,
              onKeyDown: hh => {
                "Tab" === hh.key && !hh.shiftKey && nh.current && (hh.preventDefault(), nh.current.focus())
              },
              onClick: wh,
              children: bh
            }), oh && (0, Rh.createPortal)((0, Hh.jsxs)("span", {
              ref: Zh,
              id: mh,
              className: "DocsTypePopover",
              role: "tooltip",
              style: Th ? {
                left: Th.left,
                top: Th.top,
                maxWidth: XB
              } : {
                visibility: "hidden"
              },
              onMouseEnter: wh,
              onMouseLeave: lh,
              onFocus: wh,
              onBlur: lh,
              children: [(0, Hh.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, Hh.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: bh
                }), kh && (0, Hh.jsxs)(Oh.c, {
                  ref: nh,
                  className: "DocsTypePopoverLink",
                  to: Sb(Vh, Qb(kh)),
                  onClick: () => {
                    Wh(!1)
                  },
                  onKeyDown: hh => {
                    if ("Tab" === hh.key) {
                      var bh;
                      if (hh.preventDefault(), hh.shiftKey || !vh.current || ! function(hh, bh) {
                          const Bh = [...document.querySelectorAll(bB.d)],
                            xh = Bh.slice(Bh.indexOf(hh) + 1).find((hh => hh.getClientRects().length > 0 && !(null !== bh && void 0 !== bh && bh.contains(hh))));
                          return null === xh || void 0 === xh || xh.focus(), void 0 !== xh
                        }(vh.current, Zh.current)) null === (bh = vh.current) || void 0 === bh || bh.focus();
                      hh.shiftKey || Wh(!1)
                    }
                  },
                  children: [Qb(kh).title, (0, Hh.jsx)(fh, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, Hh.jsx)(Jh, {
                lang: "ts",
                code: Bh,
                compact: !0
              })]
            }), null !== Kh && void 0 !== Kh ? Kh : (0, BB.e)())]
          })
        }

        function lB(hh) {
          let {
            label: bh,
            isTitle: Bh = !1
          } = hh;
          return (0, Hh.jsx)("span", {
            className: kh()("DocsBadge", {
              Title: Bh
            }),
            children: bh
          })
        }
        var CB = Bh(889),
          iB = Bh(8358),
          YB = Bh(8367),
          QB = Bh(8375);
        const LB = {
          progressBar: {
            IV: 30,
            JV: .075,
            SV: 5,
            aV: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            NV: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            FV: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            sV: !0,
            scale: 3,
            rotation: 15,
            qV: !1
          },
          gravityBar: {
            IV: 30,
            cV: .25,
            DV: 3,
            jV: .8,
            gravity: 1,
            eV: 1.5,
            GV: 8,
            yV: 4,
            aV: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            rV: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            MV: 5,
            EV: 1200,
            uV: .15,
            hk: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var pB = Bh(429),
          dB = Bh(2613);

        function IB(hh) {
          return hh.startsWith("fa-")
        }
        const JB = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          SB = {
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

        function aB(hh) {
          return "string" === typeof hh ? "text" : "entityName" in hh || "translationKey" in hh ? "other" : (0, pB.cc)(hh) ? "progressBar" : (0, pB._b)(hh) ? "keyBinding" : "icon" in hh ? "icon" : "str" in hh && "string" === typeof hh.str ? "text" : "other"
        }
        const NB = [{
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
          gB = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...NB],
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
                options: dB.k
              },
              isRequired: !0
            }, ...NB],
            other: []
          };

        function FB(hh) {
          return "string" === typeof hh ? {
            str: hh
          } : hh
        }

        function sB(hh, bh) {
          let Bh = FB(hh);
          for (const xh of bh) Bh = Bh && "object" === typeof Bh ? Bh[xh] : void 0;
          return Bh
        }

        function qB(hh, bh, Bh) {
          const xh = (hh, Vh) => {
            var kh;
            const Oh = bh[Vh],
              vh = {
                ...hh
              };
            if (Vh === bh.length - 1) return void 0 === Bh ? delete vh[Oh] : vh[Oh] = Bh, vh;
            const Zh = xh(null !== (kh = hh[Oh]) && void 0 !== kh ? kh : {}, Vh + 1);
            return 0 === Object.keys(Zh).length ? delete vh[Oh] : vh[Oh] = Zh, vh
          };
          return function(hh) {
            const bh = Object.keys(hh);
            return "string" === typeof hh.str && 1 === bh.length ? hh.str : hh
          }(xh(FB(hh), 0))
        }

        function zB(hh, bh) {
          const Bh = aB(hh),
            xh = gB[Bh].find((hh => hh.path.join(".") === bh.join("."))),
            Vh = null !== xh && void 0 !== xh && xh.isRequired && "other" !== Bh ? sB(SB[Bh], bh) : void 0;
          return qB(hh, bh, Vh)
        }

        function cB(hh) {
          switch (aB(hh)) {
            case "text":
              return String(sB(hh, ["str"]));
            case "icon":
              return String(sB(hh, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(sB(hh,["progress"])))}%`;
            case "keyBinding":
              return String(sB(hh, ["action"]));
            case "other":
              return JSON.stringify(hh)
          }
        }
        const DB = /^[A-Za-z_$][\w$]*$/;

        function jB(hh) {
          if (Array.isArray(hh)) return `[${hh.map(jB).join(", ")}]`;
          if (hh && "object" === typeof hh) {
            const bh = Object.entries(hh).map((hh => {
              let [bh, Bh] = hh;
              return `${DB.test(bh)?bh:JSON.stringify(bh)}: ${jB(Bh)}`
            }));
            return 0 === bh.length ? "{}" : `{ ${bh.join(", ")} }`
          }
          return JSON.stringify(hh)
        }

        function eB(hh) {
          const bh = hh.map(jB),
            Bh = `[${bh.join(", ")}]`;
          return Bh.length <= 60 ? Bh : `[\n${bh.map((hh=>`    ${hh},`)).join("\n")}\n]`
        }
        const GB = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function yB(hh) {
          let bh = "";
          for (let Vh = 0; Vh < hh.length; Vh++) {
            const kh = hh[Vh];
            if ("\\" === kh) {
              var Bh;
              const xh = null !== (Bh = hh[Vh + 1]) && void 0 !== Bh ? Bh : "";
              bh += "'" === xh ? "'" : kh + xh, Vh++
            } else if ('"' === kh) bh += '\\"';
            else {
              var xh;
              bh += null !== (xh = GB[kh]) && void 0 !== xh ? xh : kh
            }
          }
          return `"${bh}"`
        }

        function PB(hh) {
          if ("string" === typeof hh) return !0;
          if (!hh || "object" !== typeof hh || Array.isArray(hh)) return !1;
          const bh = hh;
          return "ProgressBar" === bh.type ? "number" === typeof bh.progress : "StyledKeyBinding" === bh.type ? dB.k.includes(bh.action) : "string" === typeof bh.icon || "string" === typeof bh.str || "string" === typeof bh.entityName || "string" === typeof bh.translationKey
        }

        function rB(hh) {
          let bh;
          try {
            bh = function(hh) {
              let bh = "",
                Bh = "",
                xh = 0;
              const Vh = () => {
                bh += Bh.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), Bh = ""
              };
              for (; xh < hh.length;) {
                const kh = hh.slice(xh).search(/["'`]|\/\//);
                if (-1 === kh) {
                  Bh += hh.slice(xh);
                  break
                }
                Bh += hh.slice(xh, xh + kh);
                const Oh = xh + kh,
                  vh = hh[Oh];
                if ("/" === vh) {
                  const bh = hh.indexOf("\n", Oh);
                  xh = -1 === bh ? hh.length : bh;
                  continue
                }
                if (Vh(), "`" === vh) throw new Error("Use quotes rather than template strings.");
                let Zh = Oh + 1;
                for (; Zh < hh.length && hh[Zh] !== vh;) Zh += "\\" === hh[Zh] ? 2 : 1;
                if (Zh >= hh.length) throw new Error("A string is missing its closing quote.");
                const Rh = hh.slice(Oh + 1, Zh);
                bh += yB(Rh), xh = Zh + 1
              }
              return Vh(), JSON.parse(bh)
            }(hh.trim())
          } catch (xh) {
            return {
              parts: null,
              error: xh instanceof SyntaxError ? "This isn't a valid array yet." : xh.message
            }
          }
          if (!Array.isArray(bh)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const Bh = bh.findIndex((hh => !PB(hh)));
          return -1 !== Bh ? {
            parts: null,
            error: `Part ${Bh+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: bh,
            error: null
          }
        }
        const UB = 1 / CB.l.clientTicksPerSecond,
          AB = 700,
          MB = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          EB = {
            progressBar: LB.progressBar.NV,
            timedClick: LB.timedClick.icon,
            gravityBar: LB.gravityBar.icon,
            precisionBar: LB.precisionBar.icon,
            rhythmClick: LB.rhythmClick.icon
          };

        function uB(hh) {
          let {
            type: bh
          } = hh;
          const [Bh, Vh] = (0, xh.useState)("ready"), [Oh, vh] = (0, xh.useState)(1), [Zh, Rh] = (0, xh.useState)(!0), nh = (0, xh.useRef)(null), oh = (0, xh.useRef)(null), Wh = (0, xh.useRef)(null), Th = (0, xh.useRef)(new Set), th = (0, xh.useRef)(!1), Xh = EB[bh], Kh = (0, xh.useMemo)((() => ({
            getState: () => {
              var hh, bh;
              return null !== (hh = null === (bh = Wh.current) || void 0 === bh ? void 0 : bh.getState()) && void 0 !== hh ? hh : MB
            },
            onFrame: hh => (Th.current.add(hh), () => {
              Th.current.delete(hh)
            })
          })), []);
          (0, xh.useEffect)((() => {
            const hh = nh.current,
              bh = oh.current;
            if (!hh || !bh) return;
            const Bh = new ResizeObserver((() => {
              vh(hh.clientWidth / Math.max(1, bh.offsetWidth))
            }));
            return Bh.observe(hh), () => {
              Bh.disconnect()
            }
          }), []), (0, xh.useEffect)((() => {
            var hh;
            if ("playing" !== Bh) return;
            let xh = !1;
            const kh = new QB.e[bh](LB[bh], (hh => {
              xh = !0, Rh(!1), Vh(hh ? "succeeded" : "failed")
            }), (() => {}));
            Wh.current = kh;
            let Oh = 0,
              vh = performance.now(),
              Zh = requestAnimationFrame((function hh(bh) {
                for (Oh += Math.min(.25, (bh - vh) / 1e3), vh = bh; Oh >= UB && !xh;) Oh -= UB, kh.handleTick(UB);
                for (const Bh of Th.current) Bh();
                xh || (Zh = requestAnimationFrame(hh))
              }));
            return null === (hh = nh.current) || void 0 === hh || hh.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(Zh), kh.tearDown(), Wh.current = null, th.current = !1
            }
          }), [Bh, bh]), (0, xh.useEffect)((() => {
            if (Zh) return;
            const hh = setTimeout((() => {
              Rh(!0)
            }), AB);
            return () => {
              clearTimeout(hh)
            }
          }), [Zh]);
          const mh = hh => {
            var bh;
            "playing" === Bh && th.current !== hh && (th.current = hh, null === (bh = Wh.current) || void 0 === bh || bh.handleMouseInput(hh))
          };
          return (0, Hh.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, Hh.jsxs)("div", {
              ref: nh,
              className: kh()("DocsQteStage", {
                Playing: "playing" === Bh
              }),
              "data-click-sound": "off",
              tabIndex: "playing" === Bh ? 0 : -1,
              role: "playing" === Bh ? "button" : void 0,
              "aria-label": "playing" === Bh ? `${bh} quick time event: click or press Space` : void 0,
              onPointerDown: hh => {
                0 === hh.button && mh(!0)
              },
              onPointerUp: () => {
                mh(!1)
              },
              onPointerLeave: () => {
                mh(!1)
              },
              onPointerCancel: () => {
                mh(!1)
              },
              onKeyDown: hh => {
                "playing" !== Bh || " " !== hh.key && "Enter" !== hh.key || (hh.preventDefault(), mh(!0))
              },
              onKeyUp: hh => {
                "playing" !== Bh || " " !== hh.key && "Enter" !== hh.key || mh(!1)
              },
              children: [(0, Hh.jsx)("div", {
                ref: oh,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${Oh})`
                },
                children: "playing" === Bh && (0, Hh.jsx)(YB.e.Provider, {
                  value: Kh,
                  children: (0, Hh.jsx)(iB.e, {
                    qte: {
                      type: bh,
                      parameters: LB[bh]
                    }
                  })
                })
              }), "playing" !== Bh && (0, Hh.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== Bh && (0, Hh.jsxs)("div", {
                  className: kh()("DocsQteResult", "succeeded" === Bh ? "Succeeded" : "Failed"),
                  children: [(0, Hh.jsx)(fh, {
                    name: "succeeded" === Bh ? "check" : "cross",
                    isTinted: !0
                  }), (0, Hh.jsx)("span", {
                    children: "succeeded" === Bh ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, Hh.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !Zh,
                  onClick: () => {
                    Vh("playing")
                  },
                  children: [(0, Hh.jsx)(fh, {
                    name: "ready" === Bh ? "play" : "replay"
                  }), (0, Hh.jsx)("span", {
                    children: "ready" === Bh ? `Try ${bh}` : "Play again"
                  })]
                })]
              })]
            }), Xh && !IB(Xh) && (0, Hh.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, Hh.jsx)("code", {
                children: Xh
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function hx(hh) {
          let {
            level: bh,
            text: Bh,
            anchor: xh,
            className: Vh
          } = hh;
          const Oh = `h${Math.min(bh,6)}`;
          return (0, Hh.jsxs)(Oh, {
                id: xh,
                className: kh()("DocsHeading", Vh),
                children: [(0, Hh.jsx)(TB, {
                      text: Bh
                    }), (0, Hh.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${xh}`,
                        "aria-label": `Link to ${Bh.replace(/`/g,"")}`,children:"#"})]})}function bx(hh){let{items:bh,ordered:Bh}=hh;const xh=Bh?"ol":"ul";return(0,Hh.jsx)(xh,{className:"DocsList",children:bh.map(((hh,bh)=>(0,Hh.jsxs)("li",{children:[(0,Hh.jsx)(TB,{text:hh.text}),hh.children.length>0&&(0,Hh.jsx)(bx,{items:hh.children,ordered:Bh})]},bh)))})}function Bx(hh){const bh=hh[0],Bh="paragraph"===(null===bh||void 0===bh?void 0:bh.kind)?bh.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(Bh)?"warning":/^\*\*(tip|prefer)/.test(Bh)?"tip":"note"}function xx(hh){let{block:bh}=hh;switch(bh.kind){case"heading":return(0,Hh.jsx)(hx,{level:bh.level,text:bh.text,anchor:bh.anchor});case"paragraph":return(0,Hh.jsx)("p",{children:(0,Hh.jsx)(TB,{text:bh.text})});case"code":{const hh="ts"===bh.lang?function(hh){const bh=hh.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return bh&&Object.hasOwn(LB,bh[1])?bh[1]:null}(bh.code):null;return(0,Hh.jsxs)(Hh.Fragment,{children:[(0,Hh.jsx)(Jh,{code:bh.code,lang:bh.lang}),hh&&(0,Hh.jsx)(uB,{type:hh})]})}case"table":return(0,Hh.jsx)("div",{className:"DocsTableScroll",children:(0,Hh.jsxs)("table",{className:"DocsTable",children:[(0,Hh.jsx)("thead",{children:(0,Hh.jsx)("tr",{children:bh.header.map(((hh,bh)=>(0,Hh.jsx)("th",{children:(0,Hh.jsx)(TB,{text:hh})},bh)))})}),(0,Hh.jsx)("tbody",{children:bh.rows.map(((hh,bh)=>(0,Hh.jsx)("tr",{children:hh.map(((hh,bh)=>(0,Hh.jsx)("td",{children:(0,Hh.jsx)(TB,{text:hh})},bh)))},bh)))})]})});case"list":return(0,Hh.jsx)(bx,{items:bh.items,ordered:bh.ordered});case"quote":return(0,Hh.jsx)("aside",{className:kh()("DocsCallout",Bx(bh.blocks)),children:(0,Hh.jsx)(Vx,{blocks:bh.blocks})});case"image":return(0,Hh.jsx)("img",{className:"DocsImage",src:bh.src,alt:bh.alt,loading:"lazy"});case"rule":return(0,Hh.jsx)("hr",{className:"DocsRule"})}}function Vx(hh){let{blocks:bh}=hh;return(0,Hh.jsx)(Hh.Fragment,{children:bh.map(((hh,bh)=>(0,Hh.jsx)(xx,{block:hh},bh)))})}var kx=Bh(8320),Ox=Bh(8327);function vx(hh){return"blocks"===hh||"items"===hh}const Zx=new Map;function Rx(hh){let bh=Zx.get(hh);return bh||(bh=function(hh){const bh={entries:[],legend:[],notes:[],examples:[]};let Bh=!1;for(const kh of hh.split(/\r?\n/).slice(1)){if(kh.startsWith("#")){const hh=kh.replace(/^# ?/,""),xh=hh.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);xh?bh.legend.push({code:xh[1],meaning:xh[2],usage:xh[3].trim()}):/^Examples:/.test(hh.trim())?Bh=!0:Bh&&hh.trim()?bh.examples.push(hh.trim()):hh.trim()&&!/^\s/.test(hh)&&bh.notes.push(hh.trim());continue}const hh=kh.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var xh,Vh;hh&&bh.entries.push({name:hh[1],variants:null!==(xh=null===(Vh=hh[2])||void 0===Vh?void 0:Vh.split(","))&&void 0!==xh?xh:[]})}return bh}("blocks"===hh?kx:Ox),Zx.set(hh,bh)),bh}function nx(hh){let{className:bh,value:Bh,placeholder:xh,label:Vh,onChange:kh,count:Oh,children:vh}=hh;return(0,Hh.jsxs)("div",{className:bh,children:[(0,Hh.jsx)(fh,{name:"magnifying-glass"}),(0,Hh.jsx)("input",{type:"search",value:Bh,placeholder:xh,"aria-label":Vh,onChange:hh=>{kh(hh.target.value)}}),vh,Oh&&(0,Hh.jsxs)("span",{className:"DocsFilterCount",children:[Oh.visible," of ",Oh.total]})]})}var ox=Bh(1835);function Wx(hh){const bh=hh.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return bh?bh[2]:null}function Tx(hh){return"paragraph"===hh.kind&&""===hh.text.trim()}function Hx(hh){const bh={name:hh.heading.text,description:[],params:[],returns:null};let Bh="description";for(const Vh of hh.blocks)if(!Tx(Vh))if("heading"===Vh.kind&&/^Parameters:?$/.test(Vh.text))Bh="params";else if("heading"===Vh.kind&&/^Returns:?$/.test(Vh.text))Bh="returns",bh.returns={type:"",description:[]};else if("params"!==Bh||"table"!==Vh.kind){if("returns"===Bh&&"paragraph"===Vh.kind&&""===bh.returns.type){const hh=Wx(Vh.text);if(null!==hh){bh.returns.type=hh.replaceAll("\\|","|");continue}}"returns"===Bh?bh.returns.description.push(Vh):bh.description.push(Vh)}else for(const[hh,Bh,kh]of Vh.rows){var xh;bh.params.push({name:hh,type:null!==(xh=Wx(Bh))&&void 0!==xh?xh:Bh,description:null!==kh&&void 0!==kh?kh:""})}return bh}const tx=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function fx(hh){return hh.filter((hh=>!Tx(hh)))}const Xx=/^[\w][\w .'&!:()-]*$/,Kx=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function mx(hh){var bh;if("code"===hh.kind&&"text"===hh.lang){const bh=hh.code.split("\n").map((hh=>hh.trim())).filter(Boolean);return bh.length>0&&bh.every((hh=>Xx.test(hh)))?bh.map((hh=>({name:hh}))):null}return"paragraph"===hh.kind&&Kx.test(hh.text.trim())?[...hh.text.matchAll(/`([ ^ `]+)` / g)].flatMap((hh => hh[1].split(/,\s*/).map((hh => ({
                              name: hh.trim()
                            }))))): "table" === hh.kind && null !== (bh = hh.header[0]) && void 0 !== bh && bh.startsWith("Song") ? hh.rows.map((hh => {
                              let [bh, Bh] = hh;
                              return {
                                name: bh.replace(/`/g, ""),
                                caption: Bh
                              }
                            })) : null
                          }

                          function wx(hh) {
                            const bh = [];
                            for (const Bh of hh) {
                              const hh = mx(Bh),
                                xh = bh.at(-1),
                                Vh = "table" === Bh.kind;
                              hh ? "names" === (null === xh || void 0 === xh ? void 0 : xh.kind) && xh.isSongs === Vh ? xh.names.push(...hh) : bh.push({
                                kind: "names",
                                names: hh,
                                isSongs: Vh
                              }) : bh.push({
                                kind: "block",
                                block: Bh
                              })
                            }
                            return bh
                          }
                          const lx = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function Cx(hh, bh) {
                            return `${lx[hh]}-${(0,Sh.w)(bh)}`
                          }
                          const ix = new WeakMap;

                          function Yx(hh, bh, Bh) {
                            let xh = ix.get(bh);
                            if (!xh) {
                              xh = new Map;
                              const Bh = new Set;
                              for (const Vh of (0, Sh.x)(bh)) {
                                const bh = wx(fx(Vh.blocks)).map((bh => {
                                  if ("block" === bh.kind) return bh;
                                  return {
                                    kind: "names",
                                    names: bh.names.map((bh => {
                                      var xh, kh;
                                      const Oh = Cx(hh, bh.name);
                                      let vh = Oh;
                                      for (let hh = 2; Bh.has(vh); hh++) vh = `${Oh}-${hh}`;
                                      return Bh.add(vh), {
                                        ...bh,
                                        anchor: vh,
                                        heading: null !== (xh = null === (kh = Vh.heading) || void 0 === kh ? void 0 : kh.text) && void 0 !== xh ? xh : ""
                                      }
                                    })),
                                    isSongs: bh.isSongs
                                  }
                                }));
                                xh.set(Vh.blocks, bh)
                              }
                              ix.set(bh, xh)
                            }
                            const Vh = xh.get(Bh);
                            if (!Vh) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return Vh
                          }
                          const Qx = "/textures/docs/skinPreviews",
                            Lx = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var px = Bh(4596),
                            dx = Bh(4609);

                          function Ix(hh) {
                            return Object.hasOwn(px.g, hh) ? px.g[hh] : null
                          }
                          const Jx = {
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
                            blendMode: dx.b.Standard
                          };

                          function Sx(hh, bh, Bh) {
                            return bh + (Bh - bh) * hh()
                          }

                          function ax(hh, bh, Bh) {
                            return hh + (bh - hh) * Bh
                          }

                          function Nx(hh) {
                            return hh.length > 0 && "timeFraction" in hh[0]
                          }

                          function gx(hh, bh) {
                            if (0 === hh.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!Nx(hh.colorGradients)) {
                              const Bh = hh.colorGradients,
                                {
                                  color: xh
                                } = Bh[Math.floor(bh() * Bh.length) % Bh.length];
                              return [{
                                at: 0,
                                colour: [xh[0] / 255, xh[1] / 255, xh[2] / 255, 1]
                              }]
                            }
                            return [...hh.colorGradients].sort(((hh, bh) => hh.timeFraction - bh.timeFraction)).map((hh => {
                              var Bh, xh, Vh;
                              const kh = hh.minColor,
                                Oh = null !== (Bh = hh.maxColor) && void 0 !== Bh ? Bh : kh,
                                vh = bh(),
                                Zh = [ax(kh[0], Oh[0], vh) / 255, ax(kh[1], Oh[1], vh) / 255, ax(kh[2], Oh[2], vh) / 255, ax(null !== (xh = kh[3]) && void 0 !== xh ? xh : 1, null !== (Vh = Oh[3]) && void 0 !== Vh ? Vh : 1, vh)];
                              return {
                                at: hh.timeFraction,
                                colour: Zh
                              }
                            }))
                          }

                          function Fx(hh, bh, Bh, xh) {
                            const Vh = Sx(xh, hh.minEmitPower, hh.maxEmitPower),
                              kh = bh => Sx(xh, Math.min(hh.dir1[bh], hh.dir2[bh]), Math.max(hh.dir1[bh], hh.dir2[bh])) * Vh,
                              Oh = [...hh.velocityGradients].sort(((hh, bh) => hh.timeFraction - bh.timeFraction)).map((hh => ({
                                at: hh.timeFraction,
                                factor: Sx(xh, hh.factor, hh.factor2)
                              })));
                            return {
                              pos: [Sx(xh, bh[0], Bh[0]), Sx(xh, bh[1], Bh[1]), Sx(xh, bh[2], Bh[2])],
                              dir: [kh(0), kh(1), kh(2)],
                              age: 0,
                              life: Sx(xh, hh.minLifeTime, hh.maxLifeTime),
                              size: Sx(xh, hh.minSize, hh.maxSize),
                              colours: gx(hh, xh),
                              velocityFactors: Oh
                            }
                          }

                          function sx(hh, bh, Bh, xh) {
                            if (bh < hh[0].at) return Bh(Math.min(1, hh.length - 1));
                            for (let Vh = 0; Vh < hh.length - 1; Vh++)
                              if (bh <= hh[Vh + 1].at) {
                                const kh = hh[Vh + 1].at - hh[Vh].at;
                                return xh(Bh(Vh), Bh(Vh + 1), kh > 0 ? (bh - hh[Vh].at) / kh : 1)
                              } return Bh(hh.length - 1)
                          }

                          function qx(hh) {
                            return sx(hh.colours, hh.age / hh.life, (bh => hh.colours[bh].colour), ((hh, bh, Bh) => [ax(hh[0], bh[0], Bh), ax(hh[1], bh[1], Bh), ax(hh[2], bh[2], Bh), ax(hh[3], bh[3], Bh)]))
                          }

                          function zx(hh, bh, Bh) {
                            if (hh.age += Bh, hh.age >= hh.life) return !1;
                            const xh = function(hh) {
                              return 0 === hh.velocityFactors.length ? 1 : sx(hh.velocityFactors, hh.age / hh.life, (bh => hh.velocityFactors[bh].factor), ax)
                            }(hh) * Bh;
                            for (let kh = 0; kh < 3; kh++) {
                              var Vh;
                              hh.pos[kh] += hh.dir[kh] * xh, hh.dir[kh] += (null !== (Vh = bh[kh]) && void 0 !== Vh ? Vh : 0) * Bh
                            }
                            return !0
                          }

                          function cx(hh) {
                            return String(Math.round(1e6 * hh) / 1e6)
                          }

                          function Dx(hh) {
                            return `[${hh.map(cx).join(", ")}]`
                          }

                          function jx(hh, bh) {
                            const Bh = `${bh}    `;
                            return `[\n${(Nx(hh)?hh.map((hh=>{const bh=[`${Bh}    timeFraction: ${cx(hh.timeFraction)},`,`${Bh}    minColor: ${Dx(hh.minColor)},`];return hh.maxColor&&bh.push(`${Bh}    maxColor: ${Dx(hh.maxColor)},`),`${Bh}{\n${bh.join("\n")}\n${Bh}},`})):hh.map((hh=>`
                            $ {
                              Bh
                            } {
                              color: $ {
                                Dx(hh.color)
                              }
                            }, `))).join("\n")}\n${bh}]`
                          }
                          const ex = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            Gx = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const yx = .6;

                          function Px(hh, bh) {
                            return `${bh?"song":"sound"}:${hh}`
                          }
                          let rx = {
                              track: null,
                              volume: yx
                            },
                            Ux = null,
                            Ax = 0,
                            Mx = 0;
                          const Ex = new Set;

                          function ux(hh) {
                            rx = {
                              ...rx,
                              ...hh
                            }, Ex.forEach((hh => {
                              hh()
                            }))
                          }

                          function hV(hh) {
                            rx.track && ux({
                              track: {
                                ...rx.track,
                                ...hh
                              }
                            })
                          }

                          function bV(hh) {
                            const [bh, Bh] = (0, xh.useState)((() => hh(rx))), Vh = (0, xh.useRef)(hh);
                            return Vh.current = hh, (0, xh.useEffect)((() => {
                              const hh = () => {
                                Bh((() => Vh.current(rx)))
                              };
                              return Ex.add(hh), hh(), () => {
                                Ex.delete(hh)
                              }
                            }), []), bh
                          }

                          function BV() {
                            Ax++;
                            const hh = Ux;
                            Ux = null, null === hh || void 0 === hh || hh.stop()
                          }

                          function xV(hh, bh) {
                            let xh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            BV();
                            const Vh = Ax,
                              {
                                track: kh
                              } = rx,
                              Oh = kh && kh.name === hh && kh.isSong === bh ? kh.duration : 0;
                            Mx = xh, ux({
                              track: {
                                name: hh,
                                isSong: bh,
                                status: "loading",
                                duration: Oh
                              }
                            }), Promise.all([Bh.e(265), Bh.e(337)]).then((() => Bh(43416))).then((Bh => {
                              let {
                                playDocsSound: kh
                              } = Bh;
                              Vh === Ax && (Ux = kh(hh, bh, rx.volume, xh, {
                                onPlay: hh => {
                                  Vh === Ax && hV({
                                    status: "playing",
                                    duration: hh
                                  })
                                },
                                onEnd: hh => {
                                  var bh, Bh;
                                  Vh === Ax && (Ux = null, hh ? ux({
                                    track: null
                                  }) : (Mx = null !== (bh = null === (Bh = rx.track) || void 0 === Bh ? void 0 : Bh.duration) && void 0 !== bh ? bh : 0, hV({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((bh => {
                              console.error(`Could not play docs sound ${hh}`, bh), Vh === Ax && ux({
                                track: null
                              })
                            }))
                          }

                          function VV() {
                            const {
                              track: hh
                            } = rx;
                            if (!hh) return;
                            if ("playing" === hh.status && Ux) return Mx = Ux.mC(), Ux.pause(), void hV({
                              status: "paused"
                            });
                            if ("loading" === hh.status) return BV(), void hV({
                              status: "paused"
                            });
                            if (Ux) return void Ux.resume();
                            const bh = hh.duration > 0 && Mx >= hh.duration - .05;
                            xV(hh.name, hh.isSong, bh ? 0 : Mx)
                          }

                          function kV() {
                            var hh;
                            return Ux && "playing" === (null === (hh = rx.track) || void 0 === hh ? void 0 : hh.status) ? Ux.mC() : Mx
                          }

                          function OV(hh) {
                            var bh;
                            null === (bh = Ux) || void 0 === bh || bh.setVolume(hh), ux({
                              volume: hh
                            })
                          }

                          function vV() {
                            BV(), Mx = 0, ux({
                              track: null
                            })
                          }
                          var ZV = Bh(8411);
                          const RV = (0, xh.createContext)(null),
                            nV = 24,
                            oV = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function WV(hh, bh) {
                            const Bh = "skins" === hh ? function(hh, bh) {
                              const Bh = Lx.find((bh => hh.startsWith(bh.heading)));
                              return Bh ? function(hh, bh) {
                                return `${hh}-${bh}`
                              }(Bh.prefix, bh) : null
                            }(bh.heading, bh.name) : null;
                            return null === Bh ? null : `${Qx}/${Bh}.webp`
                          }

                          function TV(hh) {
                            let {
                              kind: bh,
                              entry: Bh,
                              assets: Vh,
                              renderedUrl: Oh
                            } = hh;
                            const {
                              name: vh
                            } = Bh, [Zh, Rh] = (0, xh.useState)(!1);
                            if ("icons" === bh && IB(vh)) return (0, Hh.jsx)(ox.b, {
                              className: "DocsTileIcon",
                              name: vh
                            });
                            let nh = null;
                            var oh;
                            if ("icons" === bh) nh = null !== (oh = null === Vh || void 0 === Vh ? void 0 : Vh.getIngameIconUrl(vh)) && void 0 !== oh ? oh : null;
                            else if ("particles" === bh) {
                              var Wh, Th, th;
                              nh = null !== (Wh = null === Vh || void 0 === Vh ? void 0 : Vh.getParticleTextureUrl(null !== (Th = null === (th = Ix(vh)) || void 0 === th ? void 0 : th.texture) && void 0 !== Th ? Th : vh)) && void 0 !== Wh ? Wh : null
                            } else "skins" === bh && (nh = null !== Oh && void 0 !== Oh ? Oh : oV.test(vh) ? `/textures/charSkins/previews/${vh}_preview.png` : null);
                            return !nh || Zh ? (0, Hh.jsx)(fh, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === bh ? "person" : "image"
                            }) : (0, Hh.jsx)("img", {
                              className: kh()("DocsTileImage", {
                                Pixelated: "skins" !== bh
                              }),
                              src: nh,
                              srcSet: nh === Oh ? `${nh} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${nh}`), Rh(!0)
                              }
                            })
                          }

                          function HV(hh) {
                            let {
                              entry: bh,
                              isSong: Bh
                            } = hh;
                            const xh = bV((hh => {
                                let {
                                  track: xh
                                } = hh;
                                return (null === xh || void 0 === xh ? void 0 : xh.name) === bh.name && xh.isSong === Bh ? xh.status : null
                              })),
                              Vh = null !== xh && "paused" !== xh;
                            return (0, Hh.jsxs)("button", {
                              type: "button",
                              id: bh.anchor,
                              className: kh()("DocsSoundTile", {
                                Playing: Vh
                              }),
                              "data-docs-track": Px(bh.name, Bh),
                              "aria-label": Vh ? `Pause ${bh.name}` : `Play ${bh.name}`,
                              onClick: () => {
                                null !== xh ? VV() : xV(bh.name, Bh)
                              },
                              children: [(0, Hh.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, Hh.jsx)(fh, {
                                  name: Vh ? "pause" : "play"
                                })
                              }), (0, Hh.jsx)("code", {
                                className: "DocsSoundName",
                                children: bh.name
                              }), bh.caption && (0, Hh.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: bh.caption
                              })]
                            })
                          }

                          function tV(hh) {
                            let {
                              kind: bh,
                              names: Bh,
                              isSongs: Vh
                            } = hh;
                            const Oh = (0, ZV.c)(),
                              [vh, Zh] = Kh(),
                              Rh = !1 === (null === vh || void 0 === vh ? void 0 : vh.failed) ? vh.text : null,
                              nh = (0, xh.useContext)(RV),
                              [oh, Wh] = (0, xh.useState)(""),
                              Th = oh.trim().toLowerCase(),
                              th = Th ? Bh.filter((hh => hh.name.toLowerCase().includes(Th))) : Bh;
                            return (0, Hh.jsxs)("div", {
                              className: "DocsGallery",
                              children: [Bh.length > nV && (0, Hh.jsx)(nx, {
                                className: "DocsGalleryFilter",
                                value: oh,
                                placeholder: `Filter ${Bh.length} names\u2026`,
                                label: "Filter names",
                                onChange: Wh,
                                count: Th ? {
                                  visible: th.length,
                                  total: Bh.length
                                } : null
                              }), (0, Hh.jsx)("div", {
                                className: kh()("DocsGalleryGrid", `Kind-${bh}`, {
                                  Songs: Vh
                                }),
                                children: th.map((hh => {
                                  if ("sounds" === bh) return (0, Hh.jsx)(HV, {
                                    entry: hh,
                                    isSong: Vh
                                  }, hh.anchor);
                                  if (nh && "particles" === bh && Ix(hh.name)) return (0, Hh.jsxs)("button", {
                                    type: "button",
                                    id: hh.anchor,
                                    className: kh()("DocsTile Previewable", {
                                      Copied: Rh === hh.name
                                    }),
                                    title: `Play "${hh.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      nh(hh.name), Zh(hh.name)
                                    },
                                    children: [(0, Hh.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, Hh.jsx)(TV, {
                                        kind: bh,
                                        entry: hh,
                                        assets: Oh,
                                        renderedUrl: null
                                      }), (0, Hh.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, Hh.jsx)(fh, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, Hh.jsx)("span", {
                                      className: "DocsTileName",
                                      children: Rh === hh.name ? "Copied!" : hh.name
                                    })]
                                  }, hh.anchor);
                                  const Bh = WV(bh, hh);
                                  return (0, Hh.jsxs)("button", {
                                    type: "button",
                                    id: hh.anchor,
                                    className: kh()("DocsTile", {
                                      Copied: Rh === hh.name
                                    }),
                                    title: `Copy "${hh.name}"`,
                                    onClick: () => {
                                      Zh(hh.name)
                                    },
                                    children: [(0, Hh.jsx)("span", {
                                      className: kh()("DocsTilePreview", {
                                        Rendered: null !== Bh
                                      }),
                                      children: (0, Hh.jsx)(TV, {
                                        kind: bh,
                                        entry: hh,
                                        assets: Oh,
                                        renderedUrl: Bh
                                      })
                                    }), (0, Hh.jsx)("span", {
                                      className: "DocsTileName",
                                      children: Rh === hh.name ? "Copied!" : hh.name
                                    })]
                                  }, hh.anchor)
                                }))
                              })]
                            })
                          }

                          function fV(hh) {
                            let {
                              kind: bh,
                              content: Bh,
                              blocks: xh
                            } = hh;
                            return (0, Hh.jsx)(Hh.Fragment, {
                              children: Yx(bh, Bh, xh).map(((hh, Bh) => "block" === hh.kind ? (0, Hh.jsx)(xx, {
                                block: hh.block
                              }, Bh) : (0, Hh.jsx)(tV, {
                                kind: bh,
                                names: hh.names,
                                isSongs: hh.isSongs
                              }, Bh)))
                            })
                          }
                          const XV = [{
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

                          function KV(hh) {
                            let {
                              cards: bh = XV,
                              label: Bh = "Start here"
                            } = hh;
                            const Vh = (0, xh.useContext)(xB);
                            return (0, Hh.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": Bh,
                              children: bh.map((hh => {
                                let {
                                  pageId: bh,
                                  countNoun: Bh
                                } = hh;
                                const xh = Qb(bh);
                                return (0, Hh.jsxs)(Oh.c, {
                                  to: Sb(Vh, xh),
                                  className: "DocsLandingCard",
                                  children: [(0, Hh.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, Hh.jsx)(fh, {
                                      name: xh.icon
                                    })
                                  }), (0, Hh.jsxs)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: [xh.title, xh.badge && (0, Hh.jsx)(lB, {
                                      label: xh.badge.label
                                    })]
                                  }), (0, Hh.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: xh.summary
                                  }), Bh && (0, Hh.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [pb(xh).sections.length, " ", Bh]
                                  })]
                                }, bh)
                              }))
                            })
                          }

                          function mV(hh, bh, Bh) {
                            const Vh = (0, vh.q)(),
                              [kh, Oh] = (0, xh.useState)(""),
                              [Zh, Rh] = (0, xh.useState)(null),
                              nh = (0, xh.useRef)(null);
                            return (0, xh.useEffect)((() => {
                              const xh = (0, Sh.s)(Vh.hash),
                                kh = hh.find((hh => bh(hh) === xh));
                              if (void 0 !== kh) nh.current = kh, Oh(kh), null === Bh || void 0 === Bh || Bh(), Rh(kh);
                              else if (null !== nh.current) {
                                const hh = nh.current;
                                nh.current = null, Oh((bh => bh === hh ? "" : bh)), Rh(null)
                              }
                            }), [hh, bh, Bh, Vh.hash, Vh.key]), (0, xh.useEffect)((() => {
                              var hh;
                              null !== Zh && (null === (hh = document.getElementById(bh(Zh))) || void 0 === hh || hh.scrollIntoView({
                                block: "center"
                              }))
                            }), [bh, Zh]), {
                              filter: kh,
                              setFilter: Oh,
                              targetName: Zh
                            }
                          }
                          const wV = 240;

                          function lV(hh) {
                            let {
                              faces: bh
                            } = hh;
                            return (0, Hh.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, Hh.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${bh.top}")`
                                }
                              }), (0, Hh.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${bh.left}")`
                                }
                              }), (0, Hh.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${bh.right}")`
                                }
                              })]
                            })
                          }

                          function CV(hh) {
                            let {
                              src: bh
                            } = hh;
                            const [Bh, Vh] = (0, xh.useState)(!1);
                            return Bh ? null : (0, Hh.jsx)("img", {
                              src: bh,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${bh}`), Vh(!0)
                              }
                            })
                          }

                          function iV(hh) {
                            let {
                              kind: bh
                            } = hh;
                            const Bh = Rx(bh),
                              Vh = (0, ZV.c)(),
                              [Oh, vh] = (0, xh.useState)(null),
                              [Zh, Rh] = (0, xh.useState)(wV),
                              nh = (0, xh.useMemo)((() => Bh.entries.map((hh => hh.name))), [Bh]),
                              oh = (0, xh.useCallback)((hh => Cx(bh, hh)), [bh]),
                              Wh = (0, xh.useCallback)((() => {
                                vh(null)
                              }), []),
                              {
                                filter: Th,
                                setFilter: th,
                                targetName: Xh
                              } = mV(nh, oh, Wh),
                              Kh = Th.trim().toLowerCase(),
                              wh = Bh.entries.filter((hh => (!Kh || hh.name.toLowerCase().includes(Kh)) && (!Oh || hh.variants.includes(Oh))));
                            return (0, Hh.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [Bh.notes.length > 0 && (0, Hh.jsx)("div", {
                                className: "DocsProse",
                                children: Bh.notes.map((hh => (0, Hh.jsx)("p", {
                                  children: hh
                                }, hh)))
                              }), Bh.legend.length > 0 && (0, Hh.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, Hh.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, Hh.jsx)("thead", {
                                    children: (0, Hh.jsxs)("tr", {
                                      children: [(0, Hh.jsx)("th", {
                                        children: "Code"
                                      }), (0, Hh.jsx)("th", {
                                        children: "Variant"
                                      }), (0, Hh.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, Hh.jsx)("tbody", {
                                    children: Bh.legend.map((hh => (0, Hh.jsxs)("tr", {
                                      children: [(0, Hh.jsx)("td", {
                                        children: (0, Hh.jsx)("button", {
                                          type: "button",
                                          className: kh()("DocsVariantChip", {
                                            Active: Oh === hh.code
                                          }),
                                          "aria-pressed": Oh === hh.code,
                                          title: `Show only ${bh} with ${hh.meaning} variants`,
                                          onClick: () => {
                                            vh(Oh === hh.code ? null : hh.code)
                                          },
                                          children: hh.code
                                        })
                                      }), (0, Hh.jsx)("td", {
                                        children: hh.meaning
                                      }), (0, Hh.jsx)("td", {
                                        children: (0, Hh.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: hh.usage
                                        })
                                      })]
                                    }, hh.code)))
                                  })]
                                })
                              }), Bh.examples.length > 0 && (0, Hh.jsx)(Jh, {
                                lang: "text",
                                code: Bh.examples.join("\n")
                              }), (0, Hh.jsx)(nx, {
                                className: "DocsFilterBar",
                                value: Th,
                                placeholder: `Search ${Bh.entries.length} ${bh}\u2026`,
                                label: `Search ${bh}`,
                                onChange: hh => {
                                  th(hh), Rh(wV)
                                },
                                count: Kh || Oh ? {
                                  visible: wh.length,
                                  total: Bh.entries.length
                                } : null,
                                children: Oh && (0, Hh.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    vh(null)
                                  },
                                  children: [Oh, " ", (0, Hh.jsx)(fh, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, Hh.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: wh.slice(0, Zh).map((hh => {
                                  const Bh = "blocks" === bh ? null === Vh || void 0 === Vh ? void 0 : Vh.getBlockFaces(hh.name) : null,
                                    xh = Vh && !Bh ? Vh.getItemTextureUrl(hh.name) : null;
                                  return (0, Hh.jsxs)("div", {
                                    id: Cx(bh, hh.name),
                                    className: kh()("DocsCatalogueTile", {
                                      Linked: hh.name === Xh
                                    }),
                                    children: [(0, Hh.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [Bh && (0, Hh.jsx)(lV, {
                                        faces: Bh
                                      }), xh && (0, Hh.jsx)(CV, {
                                        src: xh
                                      })]
                                    }), (0, Hh.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: hh.name
                                    }), hh.variants.length > 0 && (0, Hh.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: hh.variants.map((hh => (0, Hh.jsx)("span", {
                                        children: hh
                                      }, hh)))
                                    }), (0, Hh.jsx)(mh, {
                                      text: hh.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, hh.name)
                                }))
                              }), wh.length > Zh && (0, Hh.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  Rh(wh.length)
                                },
                                children: ["Show all ", wh.length]
                              }), 0 === wh.length && (0, Hh.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", bh, " match."]
                              })]
                            })
                          }
                          var YV = Bh(2057),
                            QV = Bh(754);
                          const LV = .95 * YV.d;

                          function pV(hh) {
                            return /^\s*```/.test(hh)
                          }

                          function dV(hh, bh) {
                            const Bh = [
                              []
                            ];
                            let xh = !1;
                            for (const Vh of hh.split("\n")) !xh && bh(Vh) && Bh.at(-1).length > 0 && Bh.push([]), pV(Vh) && (xh = !xh), Bh.at(-1).push(Vh);
                            return Bh.map((hh => hh.join("\n").trim())).filter(Boolean)
                          }

                          function IV(hh, bh) {
                            const Bh = `${"#".repeat(bh)} `,
                              xh = [];
                            let Vh = !1;
                            for (const kh of hh.split("\n")) pV(kh) ? Vh = !Vh : !Vh && kh.startsWith(Bh) && xh.push(kh.slice(Bh.length).trim());
                            return xh
                          }

                          function JV(hh) {
                            const bh = hh.markdown.replace(/^\s*# .*\n/, "").trim();
                            return hh.badge ? `${hh.badge.note}\n\n${bh}` : bh
                          }

                          function SV(hh) {
                            return hh.badge ? `${hh.title} (${hh.badge.label})` : hh.title
                          }
                          class aV {
                            constructor(hh, bh) {
                              this.origin = bh, this.pages = void 0, this.partPaths = new Map;
                              const Bh = hh.map((hh => {
                                const bh = bh => this.resolveLinks(hh, bh).length,
                                  Bh = function(hh, bh) {
                                    const Bh = hh.map((hh => bh(hh.markdown) + 2)),
                                      xh = Bh.reduce(((hh, bh) => hh + bh), 0),
                                      Vh = xh / Math.ceil(xh / LV),
                                      kh = [];
                                    let Oh = 0;
                                    return hh.forEach(((hh, bh) => {
                                      const xh = Bh[bh];
                                      (0 === kh.length || Oh + xh > LV || Oh + xh / 2 > Vh) && (kh.push([]), Oh = 0), kh.at(-1).push(hh), Oh += xh
                                    })), kh
                                  }(function(hh, bh) {
                                    return dV(hh, (hh => hh.startsWith("## "))).flatMap((hh => {
                                      var Bh;
                                      const xh = null !== (Bh = IV(hh, 2)[0]) && void 0 !== Bh ? Bh : "";
                                      if (bh(hh) <= LV) return [{
                                        markdown: hh,
                                        section: xh
                                      }];
                                      let Vh = !1,
                                        kh = "";
                                      return dV(hh, (hh => {
                                        const bh = Vh && "" !== hh.trim();
                                        return Vh = "" === hh.trim(), bh
                                      })).map((hh => {
                                        var bh;
                                        const Bh = IV(hh, 3),
                                          Vh = hh.startsWith("### ") ? Bh[0] : kh;
                                        return kh = null !== (bh = Bh.at(-1)) && void 0 !== bh ? bh : kh, {
                                          markdown: hh,
                                          section: xh || Vh
                                        }
                                      }))
                                    }))
                                  }(JV(hh), bh), bh);
                                return {
                                  page: hh,
                                  groups: Bh.length > 1 ? Bh : []
                                }
                              }));
                              for (const {
                                  page: xh,
                                  groups: Vh
                                }
                                of Bh) Vh.forEach(((hh, bh) => {
                                const Bh = (0, YV.A)(xh.slug, bh);
                                for (const Vh of hh.flatMap((hh => [...IV(hh.markdown, 2), ...IV(hh.markdown, 3)]))) {
                                  const hh = `${xh.id}#${(0,Sh.w)(Vh)}`;
                                  this.partPaths.has(hh) || this.partPaths.set(hh, Bh)
                                }
                              }));
                              this.pages = Bh.map((hh => {
                                let {
                                  page: bh,
                                  groups: Bh
                                } = hh;
                                return {
                                  page: bh,
                                  path: (0, YV.w)(bh.slug),
                                  markdown: `# ${SV(bh)}\n\n${this.resolveLinks(bh,JV(bh))}\n`,
                                  parts: Bh.map(((hh, xh) => this.renderPart(bh, hh, xh, Bh.length)))
                                }
                              }))
                            }
                            url(hh) {
                              return `${this.origin}${hh}`
                            }
                            getPage(hh) {
                              return this.pages.find((bh => bh.page.id === hh))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((hh => (hh.parts.length > 0 ? hh.parts : [{
                                path: hh.path,
                                label: "",
                                markdown: hh.markdown
                              }]).filter((hh => hh.markdown.length > YV.d))))
                            }
                            markdownUrl(hh, bh) {
                              const Bh = bh && this.partPaths.get(`${hh.id}#${bh}`) || (0, YV.w)(hh.slug);
                              return this.url(bh ? `${Bh}#${bh}` : Bh)
                            }
                            resolveLinks(hh, bh) {
                              return bh.replace(/\]\((#[^)]+|\/[^)\s]*)\)/g, ((bh, Bh) => {
                                var xh;
                                if (Bh.startsWith("/")) return `](${this.url(Bh)})`;
                                const Vh = null !== (xh = Ib(Bh)) && void 0 !== xh ? xh : this.samePageTarget(hh, Bh);
                                return Vh ? `](${this.markdownUrl(Vh.page,Vh.anchor)})` : bh
                              }))
                            }
                            samePageTarget(hh, bh) {
                              const Bh = (0, Sh.w)(bh.slice(1));
                              return db(hh, Bh) ? {
                                page: hh,
                                anchor: Bh
                              } : null
                            }
                            renderPart(hh, bh, Bh, xh) {
                              const Vh = function(hh) {
                                  const bh = hh.map((hh => hh.section)).filter(Boolean);
                                  if (0 === bh.length) return "";
                                  const Bh = bh[0],
                                    xh = bh.at(-1);
                                  return Bh === xh ? Bh : `${Bh} to ${xh}`
                                }(bh),
                                kh = bh.map((hh => hh.markdown)).join("\n\n"),
                                Oh = Vh ? `It covers ${Vh}. ` : "",
                                vh = `Part ${Bh+1} of ${xh} of [${SV(hh)}](${this.url((0,YV.w)(hh.slug))}). ${Oh}[llms.txt](${this.url(YV.g)}) lists every part.`;
                              return {
                                path: (0, YV.A)(hh.slug, Bh),
                                label: Vh,
                                markdown: `# ${SV(hh)}, part ${Bh+1} of ${xh}\n\n${vh}\n\n${this.resolveLinks(hh,kh)}\n`
                              }
                            }
                            llmsTxt(hh) {
                              const bh = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", "The Shaders section is the other kind of code players write for Bloxd: shader packs, WGSL that recolours, relights or moves blocks, items, players and mobs, and recolours the sky.", "", `Each link is a page of the docs as Markdown. A page longer than about ${NV(YV.d)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const Bh of Yb) {
                                bh.push("", `## ${Bh.title}`, "");
                                for (const hh of Bh.pageIds) {
                                  const Bh = this.getPage(hh),
                                    {
                                      page: xh,
                                      parts: Vh
                                    } = Bh,
                                    kh = `About ${NV(Bh.markdown.length)} tokens${Vh.length>0?`, in ${Vh.length} parts:`:"."}`;
                                  bh.push(`- [${SV(xh)}](${this.url(Bh.path)}): ${xh.summary} ${kh}`), Vh.forEach(((hh, Bh) => {
                                    bh.push(`  - [Part ${Bh+1}${hh.label?`: ${hh.label}`:""}](${this.url(hh.path)})`)
                                  }))
                                }
                              }
                              return bh.push("", "## Optional", "", `- [Every page in one file](${this.url(YV.f)}): About ${NV(hh.length)} tokens, for a model with a large context window.`, ""), bh.join("\n")
                            }
                            llmsFullTxt() {
                              return Yb.flatMap((hh => hh.pageIds.map((hh => this.getPage(hh).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const hh = this.llmsFullTxt(),
                                bh = this.llmsTxt(hh),
                                Bh = new Map([
                                  [YV.q, bh],
                                  [YV.g, bh],
                                  [YV.f, hh]
                                ]);
                              for (const xh of this.pages) {
                                Bh.set(xh.path, xh.markdown);
                                for (const hh of xh.parts) Bh.set(hh.path, hh.markdown)
                              }
                              return Bh
                            }
                          }

                          function NV(hh) {
                            return `${Math.max(1,Math.round(hh/4e3))}K`
                          }
                          let gV = null;

                          function FV() {
                            return gV ??= new aV(ib, QV.e), gV
                          }
                          var sV = Bh(8420);
                          const qV = {
                            codeApi: {
                              name: "Code API",
                              searchPlaceholder: "Search methods, callbacks, settings and guides\u2026",
                              landingPageId: "welcome",
                              groupTitle: "Code API",
                              linkTitle: "Code API Docs",
                              inStudio: !0,
                              promptOwner: "the Bloxd Code API's",
                              promptIndex: sV.l
                            },
                            shaders: {
                              name: "Shader Packs",
                              searchPlaceholder: "Search hooks, functions, types, textures and guides\u2026",
                              landingPageId: Ob,
                              groupTitle: "Shaders",
                              linkTitle: "Shader Packs",
                              inStudio: !1,
                              promptOwner: "Bloxd's shader pack docs'",
                              promptIndex: `${YV.k} lists every page of Bloxd's shader pack docs, under Shaders.`
                            }
                          };

                          function zV(hh, bh) {
                            const Bh = new Set;
                            return Yb.flatMap((xh => {
                              if (xh.section === hh) return [{
                                key: xh.title,
                                title: xh.title,
                                links: xh.pageIds.map((hh => ({
                                  pageId: hh
                                })))
                              }];
                              const Vh = qV[xh.section];
                              return Bh.has(xh.section) || bh && !Vh.inStudio ? [] : (Bh.add(xh.section), [{
                                key: xh.section,
                                title: Vh.groupTitle,
                                links: [{
                                  pageId: Vh.landingPageId,
                                  label: Vh.linkTitle
                                }]
                              }])
                            }))
                          }
                          const cV = [sV.h, sV.n];

                          function DV(hh) {
                            return FV().getPage(hh.id).parts.length > 0 ? `Read ${YV.k}, then the parts of ${qV[hh.section].promptOwner} ${hh.title} page it lists, so I can ask questions about it.` : `Read ${QV.e}${(0,YV.w)(hh.slug)} so I can ask questions about it. ${qV[hh.section].promptIndex}`
                          }

                          function jV(hh) {
                            let {
                              page: bh
                            } = hh;
                            const [Bh, xh] = Kh();
                            return (0, Hh.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, Hh.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  xh(FV().getPage(bh.id).markdown)
                                },
                                children: [(0, Hh.jsx)(fh, {
                                  name: !1 === (null === Bh || void 0 === Bh ? void 0 : Bh.failed) ? "check" : "copy"
                                }), (0, Hh.jsx)("span", {
                                  children: Bh ? Bh.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), cV.map((hh => (0, Hh.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, sV.e)(hh, DV(bh)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, Hh.jsx)(fh, {
                                  name: "external-link"
                                }), (0, Hh.jsxs)("span", {
                                  children: ["Open in ", hh.name]
                                })]
                              }, hh.name)))]
                            })
                          }
                          var eV = Bh(8428);

                          function GV(hh) {
                            let {
                              label: bh,
                              min: Bh,
                              max: xh,
                              step: Vh,
                              low: kh,
                              high: Oh,
                              onChange: vh
                            } = hh;
                            return (0, Hh.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Hh.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Hh.jsx)("span", {
                                  children: bh
                                }), (0, Hh.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: kh === Oh ? kh : `${kh}\u2013${Oh}`
                                })]
                              }), (0, Hh.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, Hh.jsx)("input", {
                                  type: "range",
                                  min: Bh,
                                  max: xh,
                                  step: Vh,
                                  value: Math.min(xh, kh),
                                  "aria-label": `Minimum ${bh.toLowerCase()}`,
                                  onChange: hh => {
                                    const bh = Number(hh.target.value);
                                    vh(bh, Math.max(bh, Oh))
                                  }
                                }), (0, Hh.jsx)("input", {
                                  type: "range",
                                  min: Bh,
                                  max: xh,
                                  step: Vh,
                                  value: Math.min(xh, Oh),
                                  "aria-label": `Maximum ${bh.toLowerCase()}`,
                                  onChange: hh => {
                                    const bh = Number(hh.target.value);
                                    vh(Math.min(bh, kh), bh)
                                  }
                                })]
                              })]
                            })
                          }

                          function yV(hh) {
                            let {
                              label: bh,
                              min: Bh,
                              max: xh,
                              step: Vh,
                              value: kh,
                              onChange: Oh,
                              format: vh = String
                            } = hh;
                            return (0, Hh.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Hh.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Hh.jsx)("span", {
                                  children: bh
                                }), (0, Hh.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: vh(kh)
                                })]
                              }), (0, Hh.jsx)("input", {
                                type: "range",
                                min: Bh,
                                max: xh,
                                step: Vh,
                                value: Math.min(xh, Math.max(Bh, kh)),
                                "aria-label": bh,
                                onChange: hh => {
                                  Oh(Number(hh.target.value))
                                }
                              })]
                            })
                          }

                          function PV(hh) {
                            let {
                              opts: bh,
                              onChange: Bh
                            } = hh;
                            const xh = bh.colorGradients;
                            if (!Nx(xh)) return (0, Hh.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Hh.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, Hh.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, Hh.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: xh.map(((hh, bh) => (0, Hh.jsx)("input", {
                                  type: "color",
                                  value: (0, eV.f)(hh.color),
                                  "aria-label": `Colour ${bh+1}`,
                                  onChange: hh => {
                                    const Vh = [...xh];
                                    Vh[bh] = {
                                      color: (0, eV.e)(hh.target.value)
                                    }, Bh(Vh)
                                  }
                                }, bh)))
                              })]
                            });
                            const Vh = (hh, bh) => {
                              const Vh = [...xh];
                              Vh[hh] = bh, Bh(Vh)
                            };
                            return (0, Hh.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, Hh.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, Hh.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, Hh.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), xh.map(((hh, bh) => {
                                var Bh;
                                const xh = null !== (Bh = hh.maxColor) && void 0 !== Bh ? Bh : hh.minColor;
                                return (0, Hh.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, Hh.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * hh.timeFraction), "%"]
                                  }), (0, Hh.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${(0,eV.f)(hh.minColor)}, ${(0,eV.f)(xh)})`
                                    }
                                  }), (0, Hh.jsx)("input", {
                                    type: "color",
                                    value: (0, eV.f)(hh.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*hh.timeFraction)}%`,
                                    onChange: Bh => {
                                      Vh(bh, {
                                        ...hh,
                                        minColor: [...(0, eV.e)(Bh.target.value), hh.minColor[3]]
                                      })
                                    }
                                  }), (0, Hh.jsx)("input", {
                                    type: "color",
                                    value: (0, eV.f)(xh),
                                    "aria-label": `Maximum colour at ${Math.round(100*hh.timeFraction)}%`,
                                    onChange: Bh => {
                                      Vh(bh, {
                                        ...hh,
                                        maxColor: [...(0, eV.e)(Bh.target.value), xh[3]]
                                      })
                                    }
                                  })]
                                }, bh)
                              }))]
                            })
                          }
                          const rV = [-.5, -.5, -.5],
                            UV = [.5, .5, .5],
                            AV = [0, 1, 2, 3, 4, 5, 6, 7].map((hh => [1 & hh ? UV[0] : rV[0], 2 & hh ? UV[1] : rV[1], 4 & hh ? UV[2] : rV[2]]));class MV {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(hh, bh, Bh, xh) {
                              const Vh = Math.round(31 * bh),
                                kh = Math.round(31 * Bh),
                                Oh = Math.round(31 * xh),
                                vh = `${Vh}|${kh}|${Oh}`;
                              let Zh = this.tints.get(hh);
                              (!Zh || Zh.size > 2e3) && (Zh = new Map, this.tints.set(hh, Zh));
                              let Rh = Zh.get(vh);
                              if (Rh) return Rh;
                              Rh = document.createElement("canvas"), Rh.width = hh.naturalWidth || 16, Rh.height = hh.naturalHeight || 16;
                              const nh = Rh.getContext("2d");
                              return nh ? (nh.imageSmoothingEnabled = !1, nh.drawImage(hh, 0, 0, Rh.width, Rh.height), nh.globalCompositeOperation = "multiply", nh.fillStyle = `rgb(${Vh/31*255}, ${kh/31*255}, ${Oh/31*255})`, nh.fillRect(0, 0, Rh.width, Rh.height), nh.globalCompositeOperation = "destination-in", nh.drawImage(hh, 0, 0, Rh.width, Rh.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), Zh.set(vh, Rh), Rh
                            }
                          }

                          function EV(hh) {
                            let {
                              opts: bh,
                              textureUrl: Bh,
                              burst: Vh,
                              paused: kh
                            } = hh;
                            const Oh = (0, xh.useRef)(null),
                              vh = (0, xh.useRef)(bh);
                            vh.current = bh;
                            const Zh = (0, xh.useRef)(kh);
                            Zh.current = kh;
                            const Rh = (0, xh.useRef)(null),
                              nh = (0, xh.useRef)(null),
                              oh = (0, xh.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(hh) {
                                let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const Bh = [-.5, -.5, -.5],
                                  xh = [.5, .5, .5];
                                let Vh = .5;
                                for (let kh = 0; kh < 40; kh++) {
                                  const kh = Fx(hh, Bh, xh, bh),
                                    Oh = Math.max(kh.life / 30, .001);
                                  for (; zx(kh, hh.gravity, Oh);) Vh = Math.max(Vh, Math.hypot(kh.pos[0], kh.pos[1], kh.pos[2]) + kh.size / 2)
                                }
                                return Vh
                              }(bh)))), [bh]),
                              Wh = (0, xh.useRef)(oh);
                            return Wh.current = oh, (0, xh.useEffect)((() => {
                              if (Rh.current = null, !Bh) return;
                              const hh = new Image;
                              let bh = !1;
                              return hh.onload = () => {
                                bh || (Rh.current = hh)
                              }, hh.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${Bh}`)
                              }, hh.src = Bh, () => {
                                bh = !0
                              }
                            }), [Bh]), (0, xh.useEffect)((() => {
                              var hh;
                              null === (hh = nh.current) || void 0 === hh || hh.call(nh)
                            }), [bh, Vh]), (0, xh.useEffect)((() => {
                              const hh = Oh.current,
                                bh = null === hh || void 0 === hh ? void 0 : hh.getContext("2d");
                              if (!hh || !bh) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const Bh = new MV;
                              let xh = [],
                                Vh = 0,
                                kh = -.7,
                                oh = Wh.current,
                                Th = performance.now(),
                                Hh = 0,
                                th = !0,
                                fh = null;
                              const Xh = () => {
                                const hh = vh.current,
                                  bh = Math.min(400, Math.max(0, Math.ceil(hh.manualEmitCount)));
                                xh = [];
                                for (let Bh = 0; Bh < bh; Bh++) xh.push(Fx(hh, rV, UV, Math.random));
                                Vh = 0
                              };
                              nh.current = Xh, Xh();
                              const Kh = Oh => {
                                Hh = requestAnimationFrame(Kh);
                                const nh = Math.min(.05, (Oh - Th) / 1e3);
                                if (Th = Oh, !th) return;
                                const mh = window.devicePixelRatio || 1,
                                  wh = Math.round(hh.clientWidth * mh),
                                  lh = Math.round(hh.clientHeight * mh);
                                if (0 === wh || 0 === lh) return;
                                hh.width === wh && hh.height === lh || (hh.width = wh, hh.height = lh);
                                const Ch = vh.current;
                                null === fh && (kh += .18 * nh), oh += (Wh.current - oh) * Math.min(1, 4 * nh);
                                const ih = .6 * nh;
                                xh = xh.filter((hh => zx(hh, Ch.gravity, ih))), 0 !== xh.length || Zh.current || (Vh += nh, Vh > .6 && Xh());
                                const Yh = function(hh, bh, Bh, xh) {
                                  const Vh = 3.2 * xh,
                                    kh = .44 * Math.min(hh, bh) * Vh / xh,
                                    Oh = Math.cos(Bh),
                                    vh = Math.sin(Bh),
                                    Zh = Math.cos(.42),
                                    Rh = Math.sin(.42);
                                  return (Bh, xh, nh) => {
                                    const oh = Bh * vh + nh * Oh,
                                      Wh = Vh - (xh * Rh + oh * Zh);
                                    if (Wh < .05) return null;
                                    const Th = kh / Wh;
                                    return {
                                      x: hh / 2 + (Bh * Oh - nh * vh) * Th,
                                      y: bh / 2 - (xh * Zh - oh * Rh) * Th,
                                      scale: Th,
                                      depth: Wh
                                    }
                                  }
                                }(wh, lh, kh, oh);
                                ! function(hh, bh, Bh, xh, Vh) {
                                  const kh = hh.createLinearGradient(0, 0, 0, Bh);
                                  kh.addColorStop(0, "#23262d"), kh.addColorStop(1, "#16181c"), hh.globalCompositeOperation = "source-over", hh.globalAlpha = 1, hh.fillStyle = kh, hh.fillRect(0, 0, bh, Bh);
                                  const Oh = (bh, Bh) => {
                                      const Vh = xh(bh[0], bh[1], bh[2]),
                                        kh = xh(Bh[0], Bh[1], Bh[2]);
                                      Vh && kh && (hh.beginPath(), hh.moveTo(Vh.x, Vh.y), hh.lineTo(kh.x, kh.y), hh.stroke())
                                    },
                                    vh = Math.ceil(Vh) + 1,
                                    Zh = rV[1];
                                  hh.lineWidth = 1, hh.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let Rh = -vh; Rh <= vh; Rh++) Oh([Rh + .5, Zh, .5 - vh], [Rh + .5, Zh, vh + .5]), Oh([.5 - vh, Zh, Rh + .5], [vh + .5, Zh, Rh + .5]);
                                  hh.strokeStyle = "rgba(255, 255, 255, 0.28)", hh.setLineDash([4, 4]);
                                  for (const Rh of AV)
                                    for (const hh of AV) {
                                      const bh = [0, 1, 2].filter((bh => Rh[bh] !== hh[bh]));
                                      1 === bh.length && Rh[bh[0]] < hh[bh[0]] && Oh(Rh, hh)
                                    }
                                  hh.setLineDash([])
                                }(bh, wh, lh, Yh, oh);
                                const Qh = Rh.current,
                                  Lh = xh.map((hh => ({
                                    particle: hh,
                                    at: Yh(hh.pos[0], hh.pos[1], hh.pos[2])
                                  }))).filter((hh => null !== hh.at)).sort(((hh, bh) => bh.at.depth - hh.at.depth));
                                bh.imageSmoothingEnabled = !1;
                                for (const hh of function(hh) {
                                    switch (hh) {
                                      case dx.b.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case dx.b.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case dx.b.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case dx.b.MultiplyAdd:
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
                                  }(Ch.blendMode)) {
                                  bh.globalCompositeOperation = hh.operation;
                                  for (const {
                                      particle: xh,
                                      at: Vh
                                    }
                                    of Lh) {
                                    const [kh, Oh, vh, Zh] = qx(xh), Rh = Math.max(1, xh.size * Vh.scale);
                                    bh.globalAlpha = hh.usesAlpha ? Math.min(1, Math.max(0, Zh)) : 1, Qh ? bh.drawImage(Bh.get(Qh, kh, Oh, vh), Vh.x - Rh / 2, Vh.y - Rh / 2, Rh, Rh) : (bh.fillStyle = `rgb(${255*kh}, ${255*Oh}, ${255*vh})`, bh.fillRect(Vh.x - Rh / 2, Vh.y - Rh / 2, Rh, Rh))
                                  }
                                }
                                bh.globalCompositeOperation = "source-over", bh.globalAlpha = 1
                              };
                              Hh = requestAnimationFrame(Kh);
                              const mh = new IntersectionObserver((hh => {
                                let [bh] = hh;
                                th = bh.isIntersecting
                              }));
                              mh.observe(hh);
                              const wh = bh => {
                                  fh = bh.clientX, hh.setPointerCapture(bh.pointerId)
                                },
                                lh = hh => {
                                  null !== fh && (kh += .01 * (hh.clientX - fh), fh = hh.clientX)
                                },
                                Ch = () => {
                                  fh = null
                                };
                              return hh.addEventListener("pointerdown", wh), hh.addEventListener("pointermove", lh), hh.addEventListener("pointerup", Ch), hh.addEventListener("pointercancel", Ch), () => {
                                cancelAnimationFrame(Hh), mh.disconnect(), nh.current = null, hh.removeEventListener("pointerdown", wh), hh.removeEventListener("pointermove", lh), hh.removeEventListener("pointerup", Ch), hh.removeEventListener("pointercancel", Ch)
                              }
                            }), []), (0, Hh.jsx)("canvas", {
                              ref: Oh,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${bh.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const uV = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            hk = [{
                              mode: dx.b.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: dx.b.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: dx.b.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: dx.b.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: dx.b.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            bk = (0, xh.forwardRef)((function(hh, bh) {
                              var Bh, Vh;
                              let {
                                textures: Oh
                              } = hh;
                              const vh = (0, ZV.c)(),
                                Zh = (0, xh.useRef)(null),
                                [Rh, nh] = (0, xh.useState)(Jx),
                                [oh, Wh] = (0, xh.useState)("example"),
                                [Th, th] = (0, xh.useState)(0),
                                [Xh, Kh] = (0, xh.useState)(!1),
                                wh = hh => {
                                  const bh = "example" === hh ? Jx : Ix(hh);
                                  bh && (nh(bh), Wh(hh))
                                };
                              (0, xh.useImperativeHandle)(bh, (() => ({
                                preview: hh => {
                                  var bh;
                                  wh(hh), null === (bh = Zh.current) || void 0 === bh || bh.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const lh = hh => {
                                  nh({
                                    ...Rh,
                                    ...hh
                                  }), Wh(null)
                                },
                                Ch = function(hh, bh) {
                                  if (null !== bh) return `${ex}    presetId: "${bh}",\n${Gx}\n})`;
                                  const Bh = hh.velocityGradients.map((hh => `        {\n            timeFraction: ${cx(hh.timeFraction)},\n            factor: ${cx(hh.factor)},\n            factor2: ${cx(hh.factor2)},\n        },`)),
                                    xh = [`    dir1: ${Dx(hh.dir1)},`, `    dir2: ${Dx(hh.dir2)},`, Gx, `    texture: "${hh.texture}",`, `    minLifeTime: ${cx(hh.minLifeTime)},`, `    maxLifeTime: ${cx(hh.maxLifeTime)},`, `    minEmitPower: ${cx(hh.minEmitPower)},`, `    maxEmitPower: ${cx(hh.maxEmitPower)},`, `    minSize: ${cx(hh.minSize)},`, `    maxSize: ${cx(hh.maxSize)},`, `    manualEmitCount: ${cx(hh.manualEmitCount)},`, `    gravity: ${Dx(hh.gravity)},`, `    colorGradients: ${jx(hh.colorGradients,"    ")},`, `    velocityGradients: ${Bh.length>0?`[\n${Bh.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${cx(hh.blendMode)},`];
                                  return void 0 !== hh.hideDist && xh.push(`    hideDist: ${cx(hh.hideDist)},`), `${ex}${xh.join("\n")}\n})`
                                }(Rh, null === oh || "example" === oh ? null : oh),
                                ih = Oh.includes(Rh.texture) ? Oh : [...Oh, Rh.texture];
                              return (0, Hh.jsxs)("section", {
                                ref: Zh,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, Hh.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, Hh.jsxs)("div", {
                                    children: [(0, Hh.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, Hh.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, Hh.jsx)(mh, {
                                    text: Ch,
                                    label: "Copy code"
                                  })]
                                }), (0, Hh.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, Hh.jsx)("button", {
                                    type: "button",
                                    className: kh()("DocsVariantChip", {
                                      Active: "example" === oh
                                    }),
                                    onClick: () => {
                                      wh("example")
                                    },
                                    children: "Example"
                                  }), uV.filter((hh => null !== Ix(hh))).map((hh => (0, Hh.jsx)("button", {
                                    type: "button",
                                    className: kh()("DocsVariantChip", {
                                      Active: oh === hh
                                    }),
                                    onClick: () => {
                                      wh(hh)
                                    },
                                    children: hh
                                  }, hh))), (0, Hh.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== oh && void 0 !== oh ? oh : "custom",
                                    "aria-label": "Preset",
                                    onChange: hh => {
                                      wh(hh.target.value)
                                    },
                                    children: [(0, Hh.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === oh && (0, Hh.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), px.e.map((hh => (0, Hh.jsx)("option", {
                                      value: hh,
                                      children: hh
                                    }, hh)))]
                                  })]
                                }), (0, Hh.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, Hh.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, Hh.jsx)(EV, {
                                      opts: Rh,
                                      textureUrl: null !== (Bh = null === vh || void 0 === vh ? void 0 : vh.getParticleTextureUrl(Rh.texture)) && void 0 !== Bh ? Bh : null,
                                      burst: Th,
                                      paused: Xh
                                    }), (0, Hh.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, Hh.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          th(Th + 1)
                                        },
                                        children: [(0, Hh.jsx)(fh, {
                                          name: "replay"
                                        }), (0, Hh.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, Hh.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": Xh,
                                        onClick: () => {
                                          Kh(!Xh)
                                        },
                                        children: [(0, Hh.jsx)(fh, {
                                          name: Xh ? "play" : "pause"
                                        }), (0, Hh.jsx)("span", {
                                          children: Xh ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, Hh.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, Hh.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, Hh.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, Hh.jsx)("span", {
                                          children: "Texture"
                                        }), (0, Hh.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: Rh.texture
                                        })]
                                      }), (0, Hh.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: ih.map((hh => {
                                          var bh;
                                          const Bh = null !== (bh = null === vh || void 0 === vh ? void 0 : vh.getParticleTextureUrl(hh)) && void 0 !== bh ? bh : null;
                                          return (0, Hh.jsx)("button", {
                                            type: "button",
                                            className: kh()("DocsParticleTexture", {
                                              Active: Rh.texture === hh
                                            }),
                                            title: hh,
                                            "aria-label": hh,
                                            "aria-pressed": Rh.texture === hh,
                                            onClick: () => {
                                              lh({
                                                texture: hh
                                              })
                                            },
                                            children: Bh ? (0, Hh.jsx)("img", {
                                              src: Bh,
                                              alt: ""
                                            }) : (0, Hh.jsx)(fh, {
                                              name: "image"
                                            })
                                          }, hh)
                                        }))
                                      })]
                                    }), (0, Hh.jsx)(yV, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: Rh.manualEmitCount,
                                      onChange: hh => {
                                        lh({
                                          manualEmitCount: hh
                                        })
                                      }
                                    }), (0, Hh.jsx)(GV, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: Rh.minLifeTime,
                                      high: Rh.maxLifeTime,
                                      onChange: (hh, bh) => {
                                        lh({
                                          minLifeTime: hh,
                                          maxLifeTime: bh
                                        })
                                      }
                                    }), (0, Hh.jsx)(GV, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: Rh.minEmitPower,
                                      high: Rh.maxEmitPower,
                                      onChange: (hh, bh) => {
                                        lh({
                                          minEmitPower: hh,
                                          maxEmitPower: bh
                                        })
                                      }
                                    }), (0, Hh.jsx)(GV, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: Rh.minSize,
                                      high: Rh.maxSize,
                                      onChange: (hh, bh) => {
                                        lh({
                                          minSize: hh,
                                          maxSize: bh
                                        })
                                      }
                                    }), (0, Hh.jsx)(yV, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (Vh = Rh.gravity[1]) && void 0 !== Vh ? Vh : 0,
                                      onChange: hh => {
                                        var bh, Bh;
                                        lh({
                                          gravity: [null !== (bh = Rh.gravity[0]) && void 0 !== bh ? bh : 0, hh, null !== (Bh = Rh.gravity[2]) && void 0 !== Bh ? Bh : 0]
                                        })
                                      }
                                    }), (0, Hh.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, Hh.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, Hh.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, Hh.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: Rh.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: hh => {
                                          lh({
                                            blendMode: Number(hh.target.value)
                                          })
                                        },
                                        children: hk.map((hh => {
                                          let {
                                            mode: bh,
                                            label: Bh
                                          } = hh;
                                          return (0, Hh.jsx)("option", {
                                            value: bh,
                                            children: Bh
                                          }, bh)
                                        }))
                                      })]
                                    }), (0, Hh.jsx)(PV, {
                                      opts: Rh,
                                      onChange: hh => {
                                        lh({
                                          colorGradients: hh
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, Hh.jsx)(Jh, {
                                  code: Ch,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var Bk = Bh(8430),
                            xk = Bh(2601);

                          function Vk(hh, bh) {
                            return hh ? Bk.e.includes(bh) ? hh.getIngameIconUrl(bh) : hh.getItemIconUrl(bh) : null
                          }

                          function kk(hh) {
                            var bh, Bh, xh;
                            let {
                              part: Vh,
                              assets: Oh
                            } = hh;
                            const vh = Vk(Oh, Vh.icon),
                              Zh = null !== (bh = null === (Bh = Vh.style) || void 0 === Bh ? void 0 : Bh.fontSize) && void 0 !== bh ? bh : "1.8em",
                              Rh = (0, pB.Dc)(Vh.style);
                            return (0, Hh.jsxs)("span", {
                              className: kh()("DocsBloxdTextIcon", {
                                Missing: !vh
                              }),
                              style: {
                                width: Zh,
                                height: Zh,
                                opacity: null === (xh = Vh.style) || void 0 === xh ? void 0 : xh.opacity
                              },
                              title: vh ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [vh && Rh && (0, Hh.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: Rh,
                                  maskImage: `url("${vh}")`,
                                  WebkitMaskImage: `url("${vh}")`
                                }
                              }), vh ? (0, Hh.jsx)("img", {
                                src: vh,
                                alt: "",
                                className: kh()({
                                  Tinted: Rh
                                })
                              }) : (0, Hh.jsx)(fh, {
                                name: "image"
                              })]
                            })
                          }

                          function Ok(hh) {
                            let {
                              parts: bh,
                              className: Bh
                            } = hh;
                            const xh = (0, ZV.c)(),
                              Vh = [];
                            let Oh = [];
                            const vh = hh => {
                              Oh.length > 0 && (Vh.push((0, Hh.jsx)(xk.c, {
                                text: Oh
                              }, `run-${hh}`)), Oh = [])
                            };
                            return bh.forEach(((hh, bh) => {
                              "icon" !== aB(hh) || IB(hh.icon) ? Oh.push(hh) : (vh(bh), Vh.push((0, Hh.jsx)(kk, {
                                part: hh,
                                assets: xh
                              }, `icon-${bh}`)))
                            })), vh(bh.length), (0, Hh.jsx)("div", {
                              className: kh()("DocsStyledTextPreview", Bh),
                              children: Vh
                            })
                          }
                          const vk = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let Zk = null;

                          function Rk(hh) {
                            if (Zk ??= document.createElement("canvas").getContext("2d"), !Zk) return "#000000";
                            Zk.fillStyle = "#000000", Zk.fillStyle = hh;
                            const bh = Zk.fillStyle;
                            return bh.startsWith("#") ? bh : "#000000"
                          }

                          function nk(hh) {
                            let {
                              value: bh,
                              label: Bh,
                              onChange: xh
                            } = hh;
                            return (0, Hh.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, Hh.jsx)("input", {
                                type: "color",
                                value: Rk(bh),
                                "aria-label": `${Bh} picker`,
                                onChange: hh => {
                                  xh(hh.target.value)
                                }
                              }), (0, Hh.jsx)("input", {
                                type: "text",
                                value: bh,
                                placeholder: "#ffb914 or gold",
                                "aria-label": Bh,
                                spellCheck: !1,
                                onChange: hh => {
                                  xh(hh.target.value)
                                }
                              })]
                            })
                          }

                          function Wk(hh) {
                            let {
                              value: bh,
                              fontAwesomeIcons: Bh,
                              onChange: Vh
                            } = hh;
                            const Oh = (0, ZV.c)(),
                              [vh, Zh] = (0, xh.useState)(IB(bh) ? "fontAwesome" : "bloxd"),
                              [Rh, nh] = (0, xh.useState)(""),
                              oh = Rh.trim().toLowerCase(),
                              Wh = "bloxd" === vh ? Bk.e : Bh,
                              Th = oh ? Wh.filter((hh => hh.toLowerCase().includes(oh))) : Wh;
                            return (0, Hh.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, Hh.jsx)("input", {
                                type: "text",
                                value: bh,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: hh => {
                                  Vh(hh.target.value)
                                }
                              }), (0, Hh.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, Hh.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((hh => (0, Hh.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": vh === hh,
                                    className: kh()("DocsVariantChip", {
                                      Active: vh === hh
                                    }),
                                    onClick: () => {
                                      Zh(hh)
                                    },
                                    children: "bloxd" === hh ? `Bloxd icons (${Bk.e.length})` : `Font Awesome (${Bh.length})`
                                  }, hh))), (0, Hh.jsx)("input", {
                                    type: "search",
                                    value: Rh,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: hh => {
                                      nh(hh.target.value)
                                    }
                                  })
                                ]
                              }), (0, Hh.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [Th.map((hh => {
                                  const Bh = "bloxd" === vh ? Vk(Oh, hh) : null;
                                  return (0, Hh.jsx)("button", {
                                    type: "button",
                                    title: hh,
                                    "aria-label": hh,
                                    "aria-pressed": hh === bh,
                                    className: kh()("DocsIconPickerOption", {
                                      Active: hh === bh
                                    }),
                                    onClick: () => {
                                      Vh(hh)
                                    },
                                    children: "fontAwesome" === vh ? (0, Hh.jsx)(ox.b, {
                                      name: hh
                                    }) : Bh ? (0, Hh.jsx)("img", {
                                      src: Bh,
                                      alt: ""
                                    }) : (0, Hh.jsx)(fh, {
                                      name: "image"
                                    })
                                  }, hh)
                                })), 0 === Th.length && (0, Hh.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", Rh, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function Tk(hh) {
                            let {
                              property: bh,
                              value: Bh,
                              fontAwesomeIcons: xh,
                              onChange: Vh
                            } = hh;
                            const {
                              field: kh,
                              label: Oh
                            } = bh, vh = hh => "" !== hh || bh.isRequired ? hh : void 0;
                            switch (kh.kind) {
                              case "text":
                                return kh.multiline ? (0, Hh.jsx)("textarea", {
                                  value: String(null !== Bh && void 0 !== Bh ? Bh : ""),
                                  rows: 2,
                                  "aria-label": Oh,
                                  onChange: hh => {
                                    Vh(hh.target.value)
                                  }
                                }) : (0, Hh.jsx)("input", {
                                  type: "text",
                                  value: String(null !== Bh && void 0 !== Bh ? Bh : ""),
                                  "aria-label": Oh,
                                  onChange: hh => {
                                    Vh(vh(hh.target.value))
                                  }
                                });
                              case "size":
                                return (0, Hh.jsx)("input", {
                                  type: "text",
                                  value: String(null !== Bh && void 0 !== Bh ? Bh : ""),
                                  placeholder: bh.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": Oh,
                                  spellCheck: !1,
                                  onChange: hh => {
                                    Vh(vh(hh.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, Hh.jsx)(nk, {
                                  value: String(null !== Bh && void 0 !== Bh ? Bh : ""),
                                  label: Oh,
                                  onChange: hh => {
                                    Vh(vh(hh))
                                  }
                                });
                              case "colours": {
                                const hh = Array.isArray(Bh) ? Bh : [],
                                  bh = hh => {
                                    Vh(hh.length > 0 ? hh : void 0)
                                  };
                                return (0, Hh.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [hh.map(((Bh, xh) => (0, Hh.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, Hh.jsx)(nk, {
                                      value: Bh,
                                      label: `${Oh} ${xh+1}`,
                                      onChange: Bh => {
                                        bh(hh.map(((hh, bh) => bh === xh ? Bh : hh)))
                                      }
                                    }), (0, Hh.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${xh+1}`,
                                      onClick: () => {
                                        bh(hh.filter(((hh, bh) => bh !== xh)))
                                      },
                                      children: (0, Hh.jsx)(fh, {
                                        name: "cross"
                                      })
                                    })]
                                  }, xh))), (0, Hh.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var Bh;
                                      bh([...hh, null !== (Bh = hh.at(-1)) && void 0 !== Bh ? Bh : "#ffffff"])
                                    },
                                    children: [(0, Hh.jsx)(fh, {
                                      name: "plus"
                                    }), 0 === hh.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var Zh;
                                const hh = "number" === typeof Bh ? Bh : Number(null !== (Zh = bh.defaultText) && void 0 !== Zh ? Zh : 0);
                                return (0, Hh.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, Hh.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: hh,
                                    "aria-label": Oh,
                                    onChange: hh => {
                                      Vh(Number(hh.target.value))
                                    }
                                  }), (0, Hh.jsx)("output", {
                                    children: hh.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, Hh.jsxs)("select", {
                                  value: String(null !== Bh && void 0 !== Bh ? Bh : ""),
                                  "aria-label": Oh,
                                  onChange: hh => {
                                    Vh(vh(hh.target.value))
                                  },
                                  children: [!bh.isRequired && (0, Hh.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", bh.defaultText, ")"]
                                  }), kh.options.map((hh => (0, Hh.jsx)("option", {
                                    value: hh,
                                    children: hh
                                  }, hh)))]
                                });
                              case "icon":
                                return (0, Hh.jsx)(Wk, {
                                  value: String(null !== Bh && void 0 !== Bh ? Bh : ""),
                                  fontAwesomeIcons: xh,
                                  onChange: Vh
                                })
                            }
                          }

                          function Hk(hh) {
                            let bh;
                            try {
                              bh = JSON.parse(hh)
                            } catch (Bh) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${Bh.message}`
                              }
                            }
                            return PB(bh) ? {
                              part: bh,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function tk(hh) {
                            let {
                              parts: bh,
                              index: Bh,
                              fontAwesomeIcons: Vh,
                              onChange: kh,
                              JN: Oh,
                              onClose: vh
                            } = hh;
                            const Zh = (0, xh.useContext)(kB),
                              nh = (0, xh.useRef)(null),
                              oh = bh[Bh],
                              Wh = aB(oh),
                              [Th, th] = (0, xh.useState)((() => JSON.stringify(oh, null, 2))),
                              Xh = (0, xh.useMemo)((() => "other" === Wh ? Hk(Th).error : null), [Wh, Th]);
                            (0, xh.useEffect)((() => {
                              var hh;
                              null === (hh = nh.current) || void 0 === hh || hh.focus()
                            }), []);
                            const Kh = (0, Hh.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: hh => {
                                hh.target === hh.currentTarget && vh()
                              },
                              children: (0, Hh.jsxs)("div", {
                                ref: nh,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${Bh+1}: ${JB[Wh]}`,
                                tabIndex: -1,
                                onKeyDown: hh => {
                                  "Escape" === hh.key ? (hh.stopPropagation(), vh()) : "Tab" === hh.key && nh.current && function(hh, bh) {
                                    const Bh = Array.from(hh.querySelectorAll(bB.d)),
                                      xh = Bh[0],
                                      Vh = Bh.at(-1);
                                    if (!xh || !Vh) return;
                                    const kh = document.activeElement;
                                    !bh.shiftKey || kh !== xh && kh !== hh ? bh.shiftKey || kh !== Vh || (bh.preventDefault(), xh.focus()) : (bh.preventDefault(), Vh.focus())
                                  }(nh.current, hh)
                                },
                                children: [(0, Hh.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, Hh.jsxs)("div", {
                                    children: [(0, Hh.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", Bh + 1]
                                    }), (0, Hh.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: JB[Wh]
                                    })]
                                  }), (0, Hh.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: vh,
                                    children: (0, Hh.jsx)(fh, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, Hh.jsx)(Ok, {
                                  parts: bh,
                                  className: "DocsTextDialogPreview"
                                }), (0, Hh.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === Wh ? (0, Hh.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, Hh.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, Hh.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: Th,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: hh => {
                                        th(hh.target.value);
                                        const bh = Hk(hh.target.value);
                                        null !== bh.part && kh(bh.part)
                                      }
                                    }), Xh && (0, Hh.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: Xh
                                    })]
                                  }) : gB[Wh].map((hh => {
                                    const bh = sB(oh, hh.path),
                                      Bh = hh.isRequired ? JSON.stringify(zB(oh, hh.path)) === JSON.stringify(oh) : void 0 === bh;
                                    return (0, Hh.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, Hh.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, Hh.jsx)("span", {
                                          children: hh.label
                                        }), (0, Hh.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: Bh,
                                          "aria-label": `Reset ${hh.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            kh(zB(oh, hh.path))
                                          },
                                          children: [(0, Hh.jsx)(fh, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, Hh.jsx)(Tk, {
                                        property: hh,
                                        value: bh,
                                        fontAwesomeIcons: Vh,
                                        onChange: bh => {
                                          kh(qB(oh, hh.path, bh))
                                        }
                                      }), !hh.isRequired && (0, Hh.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", hh.defaultText]
                                      })]
                                    }, hh.path.join("."))
                                  }))
                                }), (0, Hh.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, Hh.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: Oh,
                                    children: [(0, Hh.jsx)(fh, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, Hh.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: vh,
                                    children: "Done"
                                  })]
                                }), (0, Hh.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: vk.map((hh => (0, Hh.jsx)("option", {
                                    value: hh
                                  }, hh)))
                                })]
                              })
                            });
                            return Zh ? (0, Rh.createPortal)(Kh, Zh) : Kh
                          }
                          const fk = [{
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
                            Xk = Object.keys(SB);

                          function Kk(hh) {
                            let {
                              fontAwesomeIcons: bh
                            } = hh;
                            const [Bh, Vh] = (0, xh.useState)(fk[0].parts), [Oh, vh] = (0, xh.useState)((() => eB(fk[0].parts))), [Zh, Rh] = (0, xh.useState)(null), [nh, oh] = (0, xh.useState)(!1), [Wh, Th] = (0, xh.useState)(null), [th, Xh] = (0, xh.useState)(!1), [Kh, mh] = (0, xh.useState)(null), wh = (0, xh.useRef)(null), lh = eB(Bh);
                            (0, xh.useLayoutEffect)((() => {
                              var hh;
                              if (!Kh) return;
                              const bh = hh => {
                                  var bh;
                                  return null === (bh = wh.current) || void 0 === bh ? void 0 : bh.querySelector(`[data-focus-key="${hh}"]`)
                                },
                                Bh = bh(Kh.key);
                              null === (hh = Bh && !Bh.disabled ? Bh : bh(Kh.fallback)) || void 0 === hh || hh.focus(), mh(null)
                            }), [Kh]);
                            const Ch = hh => {
                                Vh(hh), vh(eB(hh)), Rh(null)
                              },
                              ih = hh => {
                                Ch(Bh.filter(((bh, Bh) => Bh !== hh))), mh({
                                  key: `edit-${Math.min(hh,Bh.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              Yh = (hh, bh) => {
                                const xh = [...Bh],
                                  [Vh] = xh.splice(hh, 1);
                                xh.splice(hh + bh, 0, Vh), Ch(xh);
                                mh({
                                  key: `${bh<0?"up":"down"}-${hh+bh}`,
                                  fallback: `edit-${hh+bh}`
                                })
                              };
                            return (0, Hh.jsxs)("section", {
                              ref: wh,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, Hh.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, Hh.jsxs)("div", {
                                  children: [(0, Hh.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, Hh.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, Hh.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: fk.map((hh => (0, Hh.jsx)("button", {
                                  type: "button",
                                  className: kh()("DocsVariantChip", {
                                    Active: lh === eB(hh.parts)
                                  }),
                                  onClick: () => {
                                    Ch(hh.parts)
                                  },
                                  children: hh.label
                                }, hh.label)))
                              }), (0, Hh.jsx)(Ok, {
                                parts: Bh,
                                className: "DocsTextEditorPreview"
                              }), (0, Hh.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, Hh.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, Hh.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, Hh.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [Bh.map(((hh, bh) => {
                                      const xh = aB(hh);
                                      return (0, Hh.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, Hh.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${bh}`,
                                          "aria-label": `Edit part ${bh+1}, ${JB[xh]}`,
                                          onClick: () => {
                                            Th(bh)
                                          },
                                          children: [(0, Hh.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: JB[xh]
                                          }), (0, Hh.jsx)(Ok, {
                                            parts: [hh],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== xh && (0, Hh.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: cB(hh)
                                          })]
                                        }), (0, Hh.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, Hh.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${bh+1} up`,
                                            "data-focus-key": `up-${bh}`,
                                            disabled: 0 === bh,
                                            onClick: () => {
                                              Yh(bh, -1)
                                            },
                                            children: (0, Hh.jsx)(fh, {
                                              name: "chevron-up"
                                            })
                                          }), (0, Hh.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${bh+1} down`,
                                            "data-focus-key": `down-${bh}`,
                                            disabled: bh === Bh.length - 1,
                                            onClick: () => {
                                              Yh(bh, 1)
                                            },
                                            children: (0, Hh.jsx)(fh, {
                                              name: "chevron-down"
                                            })
                                          }), (0, Hh.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${bh+1}`,
                                            onClick: () => {
                                              ih(bh)
                                            },
                                            children: (0, Hh.jsx)(fh, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, bh)
                                    })), 0 === Bh.length && (0, Hh.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, Hh.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: hh => {
                                      "Escape" === hh.key && th && (hh.stopPropagation(), Xh(!1), mh({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, Hh.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": th,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        Xh(!th)
                                      },
                                      children: [(0, Hh.jsx)(fh, {
                                        name: "plus"
                                      }), "Add a part", (0, Hh.jsx)(fh, {
                                        name: th ? "chevron-up" : "chevron-down"
                                      })]
                                    }), th && (0, Hh.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: Xk.map((hh => (0, Hh.jsx)("li", {
                                        children: (0, Hh.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (hh => {
                                              Ch([...Bh, SB[hh]]), Xh(!1), Th(Bh.length)
                                            })(hh)
                                          },
                                          children: JB[hh]
                                        })
                                      }, hh)))
                                    })]
                                  })]
                                }), (0, Hh.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, Hh.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, Hh.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": nh,
                                      onClick: () => {
                                        oh(!nh)
                                      },
                                      children: [(0, Hh.jsx)(fh, {
                                        name: nh ? "check" : "pencil"
                                      }), nh ? "Done" : "Edit"]
                                    })]
                                  }), nh ? (0, Hh.jsxs)(Hh.Fragment, {
                                    children: [(0, Hh.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: Oh,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: hh => {
                                        vh(hh.target.value);
                                        const bh = rB(hh.target.value);
                                        Rh(bh.error), bh.parts && Vh(bh.parts)
                                      }
                                    }), Zh && (0, Hh.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: Zh
                                    })]
                                  }) : (0, Hh.jsx)(Jh, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${lh})`
                                  })]
                                })]
                              }), null !== Wh && Wh < Bh.length && (0, Hh.jsx)(tk, {
                                parts: Bh,
                                index: Wh,
                                fontAwesomeIcons: bh,
                                onChange: hh => {
                                  ((hh, bh) => {
                                    Ch(Bh.map(((Bh, xh) => xh === hh ? bh : Bh)))
                                  })(Wh, hh)
                                },
                                JN: () => {
                                  ih(Wh), Th(null)
                                },
                                onClose: () => {
                                  Th(null), mh({
                                    key: `edit-${Wh}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var mk = Bh(8454),
                            wk = Bh(8437),
                            lk = Bh(8451),
                            Ck = Bh(8463),
                            ik = Bh(7290);
                          const Yk = 40,
                            Qk = 800,
                            Lk = 150,
                            pk = 8e3,
                            dk = 2e3;

                          function Ik(hh, bh) {
                            return 12 * Math.log2(bh / hh)
                          }

                          function Jk(hh, bh) {
                            return Math.round(hh * 2 ** (bh / 12) * 10) / 10
                          }

                          function Sk(hh) {
                            return `${hh} ms`
                          }

                          function ak(hh) {
                            return `${hh} st`
                          }
                          const Nk = [{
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

                          function gk(hh) {
                            let {
                              synth: bh,
                              onChange: Bh
                            } = hh;
                            const xh = (0, mk.j)(bh);
                            return (0, Hh.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, Hh.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Hh.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, Hh.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, Hh.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, Hh.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, Hh.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: mk.h.map((hh => (0, Hh.jsx)("button", {
                                      type: "button",
                                      className: kh()("DocsVariantChip", {
                                        Active: bh.waveform === hh
                                      }),
                                      "aria-pressed": bh.waveform === hh,
                                      onClick: () => {
                                        Bh({
                                          waveform: hh
                                        })
                                      },
                                      children: hh
                                    }, hh)))
                                  })]
                                }), (0, Hh.jsx)(yV, {
                                  label: "Pitch",
                                  min: 0,
                                  max: Ik(Yk, Qk),
                                  step: .1,
                                  value: Ik(Yk, bh.pitchHz),
                                  format: () => `${bh.pitchHz} Hz`,
                                  onChange: hh => {
                                    Bh({
                                      pitchHz: Jk(Yk, hh)
                                    })
                                  }
                                }), (0, Hh.jsx)(yV, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: bh.syllableMs,
                                  format: Sk,
                                  onChange: hh => {
                                    Bh({
                                      syllableMs: hh
                                    })
                                  }
                                }), (0, Hh.jsx)(yV, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: bh.volume,
                                  onChange: hh => {
                                    Bh({
                                      volume: hh
                                    })
                                  }
                                })]
                              }), (0, Hh.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Hh.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, Hh.jsx)(yV, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: bh.durationMs,
                                  format: Sk,
                                  onChange: hh => {
                                    Bh({
                                      durationMs: hh
                                    })
                                  }
                                }), (0, Hh.jsx)(yV, {
                                  label: "Fade in",
                                  min: 0,
                                  max: xh.durationMs,
                                  step: 1,
                                  value: xh.attackMs,
                                  format: Sk,
                                  onChange: hh => {
                                    Bh({
                                      attackMs: hh
                                    })
                                  }
                                }), (0, Hh.jsx)(yV, {
                                  label: "Fade out",
                                  min: 0,
                                  max: xh.durationMs - xh.attackMs,
                                  step: 1,
                                  value: xh.releaseMs,
                                  format: Sk,
                                  onChange: hh => {
                                    Bh({
                                      releaseMs: hh
                                    })
                                  }
                                }), (0, Hh.jsx)(yV, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: bh.glideSemitones,
                                  format: ak,
                                  onChange: hh => {
                                    Bh({
                                      glideSemitones: hh
                                    })
                                  }
                                }), (0, Hh.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, Hh.jsx)(ik.c, {
                                    checked: null !== bh.lowpassHz,
                                    onChange: hh => {
                                      Bh({
                                        lowpassHz: hh.target.checked ? dk : null
                                      })
                                    }
                                  }), (0, Hh.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== bh.lowpassHz && (0, Hh.jsx)(yV, {
                                  label: "Filter",
                                  min: 0,
                                  max: Ik(Lk, pk),
                                  step: .1,
                                  value: Ik(Lk, bh.lowpassHz),
                                  format: () => `${bh.lowpassHz} Hz`,
                                  onChange: hh => {
                                    Bh({
                                      lowpassHz: Jk(Lk, hh)
                                    })
                                  }
                                })]
                              }), (0, Hh.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, Hh.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), Nk.map((hh => {
                                  let {
                                    key: xh,
                                    label: Vh,
                                    max: kh
                                  } = hh;
                                  return (0, Hh.jsx)(yV, {
                                    label: Vh,
                                    min: 0,
                                    max: kh,
                                    step: .1,
                                    value: bh.intonation[xh],
                                    format: ak,
                                    onChange: hh => {
                                      Bh({
                                        intonation: {
                                          ...bh.intonation,
                                          [xh]: hh
                                        }
                                      })
                                    }
                                  }, xh)
                                }))]
                              })]
                            })
                          }
                          const Fk = Object.keys(mk.i),
                            sk = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function qk(hh) {
                            var bh;
                            const Bh = JSON.stringify((0, mk.j)(hh));
                            return null !== (bh = Fk.find((hh => JSON.stringify((0, mk.j)(mk.i[hh])) === Bh))) && void 0 !== bh ? bh : null
                          }

                          function zk(hh) {
                            let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof hh || null === hh) return JSON.stringify(hh);
                            return `{\n${Object.entries(hh).map((hh=>{let[Bh,xh]=hh;return`${bh}    ${Bh}: ${zk(xh,`${bh}    `)},`})).join("\n")}\n${bh}}`
                          }

                          function ck(hh, bh, Bh) {
                            const xh = qk(hh),
                              Vh = [`    line: ${JSON.stringify(bh)},`];
                            return Bh && Vh.push(`    speakerName: ${JSON.stringify(Bh)},`), Vh.push("    voice,"), `const voice = ${xh?JSON.stringify(xh):zk((0,mk.j)(hh))}\n\napi.setClientOption(playerId, "dialogue", {\n${Vh.join("\n")}\n})`
                          }
                          const Dk = 400,
                            jk = 90;
                          let ek = null;

                          function Gk(hh, bh, Bh) {
                            return ek ??= new AudioContext, ek.resume(), (0, Ck.c)(ek, ek.destination, hh, bh, Bh, (() => {}))
                          }

                          function yk() {
                            const [hh, bh] = (0, xh.useState)(mk.i.regular), [Bh, Vh] = (0, xh.useState)(sk[0]), [Oh, vh] = (0, xh.useState)("Innkeeper"), [Zh, Rh] = (0, xh.useState)(0), nh = bV((hh => hh.volume)), oh = (0, xh.useRef)(null), Wh = (0, xh.useRef)(0), Th = (0, xh.useRef)(0), th = () => {
                              var hh;
                              null === (hh = oh.current) || void 0 === hh || hh.call(oh), oh.current = null
                            };
                            (0, xh.useEffect)((() => () => {
                              var hh;
                              null === (hh = oh.current) || void 0 === hh || hh.call(oh), window.clearTimeout(Wh.current)
                            }), []);
                            const Xh = (0, xh.useMemo)((() => ({
                                line: Bh,
                                speakerName: Oh || void 0,
                                voice: hh
                              })), [Bh, Oh, hh]),
                              Kh = (0, xh.useRef)(Xh);
                            Kh.current = Xh;
                            const wh = qk(hh),
                              lh = hh => {
                                window.clearTimeout(Wh.current), th();
                                const {
                                  plan: bh,
                                  synth: Bh
                                } = (0, lk.e)(hh);
                                Bh && (oh.current = Gk(Bh, bh.blips, nh)), Rh((hh => hh + 1))
                              },
                              Ch = ck(hh, Bh, Oh);
                            return (0, Hh.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, Hh.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, Hh.jsxs)("div", {
                                  children: [(0, Hh.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, Hh.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, Hh.jsx)(mh, {
                                  text: Ch,
                                  label: "Copy code"
                                })]
                              }), (0, Hh.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [Fk.map((hh => (0, Hh.jsx)("button", {
                                  type: "button",
                                  className: kh()("DocsVariantChip", {
                                    Active: wh === hh
                                  }),
                                  "aria-pressed": wh === hh,
                                  onClick: () => {
                                    (hh => {
                                      const Bh = mk.i[hh];
                                      bh(Bh), lh({
                                        ...Xh,
                                        voice: Bh
                                      })
                                    })(hh)
                                  },
                                  children: hh
                                }, hh))), !wh && (0, Hh.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, Hh.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, Hh.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, Hh.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, Hh.jsx)(wk.e, {
                                      display: Xh
                                    }, Zh)
                                  }), (0, Hh.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: hh => {
                                      hh.preventDefault(), lh(Xh)
                                    },
                                    children: [(0, Hh.jsx)("input", {
                                      value: Bh,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: hh => {
                                        Vh(hh.target.value)
                                      }
                                    }), (0, Hh.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, Hh.jsx)(fh, {
                                        name: "play"
                                      }), (0, Hh.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, Hh.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: sk.map((hh => (0, Hh.jsx)("button", {
                                      type: "button",
                                      className: kh()("DocsVariantChip", {
                                        Active: Bh === hh
                                      }),
                                      onClick: () => {
                                        var bh;
                                        Vh(bh = hh), lh({
                                          ...Xh,
                                          line: bh
                                        })
                                      },
                                      children: hh
                                    }, hh)))
                                  }), (0, Hh.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, Hh.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, Hh.jsx)("input", {
                                      value: Oh,
                                      placeholder: "No name",
                                      onChange: hh => {
                                        vh(hh.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, Hh.jsx)(gk, {
                                  synth: hh,
                                  onChange: Bh => {
                                    const xh = {
                                      ...hh,
                                      ...Bh
                                    };
                                    bh(xh);
                                    const Vh = {
                                        ...Xh,
                                        voice: xh
                                      },
                                      kh = performance.now();
                                    if (kh - Th.current >= jk) {
                                      Th.current = kh, th();
                                      const hh = (0, lk.e)(Vh).plan.blips[0];
                                      hh && (oh.current = Gk((0, mk.j)(xh), [{
                                        ...hh,
                                        atMs: 0
                                      }], nh))
                                    }
                                    window.clearTimeout(Wh.current), Wh.current = window.setTimeout((() => {
                                      lh(Kh.current)
                                    }), Dk)
                                  }
                                })]
                              }), (0, Hh.jsx)(Jh, {
                                code: Ch,
                                lang: "ts"
                              })]
                            })
                          }
                          var Pk = Bh(8471);
                          const rk = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            Uk = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            Ak = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${Uk}`, "g"), Pk.o],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, Pk.o]
                            ];

                          function Mk(hh) {
                            return `${hh.pageId}#${hh.anchor}`
                          }
                          let Ek, uk, hO;

                          function bO(hh) {
                            const bh = (0, Sh.l)(hh),
                              Bh = new Set;
                            for (const [, , xh] of bh.matchAll(Sh.g)) {
                              const hh = xh.startsWith("#") ? Ib(xh) : null,
                                bh = hh ? Mk({
                                  pageId: hh.page.id,
                                  anchor: hh.anchor
                                }) : null;
                              null !== bh && (Ek || (Ek = new Set(ib.flatMap((hh => tb(hh.layout) ? pb(hh).sections.map((bh => Mk({
                                pageId: hh.id,
                                anchor: bh.heading.anchor
                              }))) : [])))), Ek).has(bh) && Bh.add(bh)
                            }
                            for (const [, , xh] of bh.matchAll(rk)) {
                              const hh = hB(xh);
                              hh && Bh.add(Mk(hh))
                            }
                            return Bh
                          }

                          function BO(hh, bh) {
                            const Bh = new Set,
                              xh = function(hh) {
                                return hh.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(hh);
                            for (const [, Vh] of xh.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) Bh.add(Vh);
                            for (const [Vh, kh] of Ak)
                              for (const [, hh] of(0, Pk.i)(xh, Vh, kh)) bh.has(hh) && Bh.add(hh);
                            return Bh
                          }

                          function xO(hh, bh, Bh, xh) {
                            const Vh = hh.get(bh);
                            Vh ? !xh && Vh.some((hh => hh.pageId === Bh.pageId)) || Vh.push(Bh) : hh.set(bh, [Bh])
                          }
                          const VO = /^[A-Za-z_$][\w$]*$/;

                          function kO(hh) {
                            return VO.test(hh.name) ? hh.name : "options"
                          }

                          function OO(hh, bh) {
                            const Bh = hh.params.map(kO).join(", ");
                            return bh ? `${hh.name} = (${Bh}) => {\n\t\n}` : `api.${hh.name}(${Bh})`
                          }

                          function vO(hh) {
                            let {
                              method: bh,
                              isCallback: Bh
                            } = hh;
                            return (0, Hh.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, Hh.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [Bh ? (0, Hh.jsxs)(Hh.Fragment, {
                                  children: [(0, Hh.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: bh.name
                                  }), (0, Hh.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, Hh.jsxs)(Hh.Fragment, {
                                  children: [(0, Hh.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, Hh.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: bh.name
                                  }), (0, Hh.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), bh.params.map(((hh, Bh) => (0, Hh.jsxs)(xh.Fragment, {
                                  children: [Bh > 0 && (0, Hh.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, Hh.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${bh.name}-${kO(hh)}`,
                                    children: hh.name
                                  })]
                                }, hh.name))), (0, Hh.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: Bh ? ") => " : ")"
                                }), Bh && !bh.returns && (0, Hh.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), bh.returns && bh.returns.type && (0, Hh.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!Bh && (0, Hh.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, Hh.jsx)(fB, {
                                  type: bh.returns.type
                                })]
                              })]
                            })
                          }

                          function ZO(hh) {
                            let {
                              title: bh,
                              references: Bh
                            } = hh;
                            const Vh = (0, xh.useContext)(xB);
                            return (0, Hh.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, Hh.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: bh
                              }), Bh.map((hh => (0, Hh.jsx)(Oh.c, {
                                to: Sb(Vh, Qb(hh.pageId), hh.anchor),
                                children: hh.label
                              }, `${hh.pageId}#${hh.anchor}`)))]
                            })
                          }

                          function RO(hh) {
                            var bh, Bh;
                            let {
                              pageId: xh,
                              anchor: Vh
                            } = hh;
                            const kh = Mk({
                                pageId: xh,
                                anchor: Vh
                              }),
                              Oh = null !== (bh = function() {
                                if (!hO) {
                                  hO = new Map;
                                  const xh = new Set(ib.filter((hh => "callbacks" === hh.layout)).flatMap((hh => pb(hh).sections.map((hh => hh.heading.text)))));
                                  for (const Vh of ib)
                                    if (("article" === Vh.layout || "snippets" === Vh.layout) && "codeApi" === Vh.section)
                                      for (const kh of (0, Sh.x)(pb(Vh)))
                                        for (const {
                                            code: Oh
                                          }
                                          of(0, Sh.m)(kh.blocks))
                                          for (const vh of BO(Oh, xh)) {
                                            const xh = ub().get(vh);
                                            if (xh) {
                                              var hh, bh, Bh;
                                              const Oh = {
                                                pageId: Vh.id,
                                                anchor: null !== (hh = null === (bh = kh.heading) || void 0 === bh ? void 0 : bh.anchor) && void 0 !== hh ? hh : "",
                                                label: null !== (Bh = Vh.navTitle) && void 0 !== Bh ? Bh : Vh.title
                                              };
                                              xO(hO, Mk(xh), Oh, !1)
                                            }
                                          }
                                }
                                return hO
                              }().get(kh)) && void 0 !== bh ? bh : [],
                              vh = null !== (Bh = function() {
                                if (!uk) {
                                  uk = new Map;
                                  const hh = Qb("changelog");
                                  for (const bh of pb(hh).sections) {
                                    const Bh = new Set(bh.blocks.flatMap((hh => [...bO(hh)])));
                                    for (const xh of Bh) {
                                      const Bh = {
                                        pageId: hh.id,
                                        anchor: bh.heading.anchor,
                                        label: bh.heading.text
                                      };
                                      xO(uk, xh, Bh, !0)
                                    }
                                  }
                                }
                                return uk
                              }().get(kh)) && void 0 !== Bh ? Bh : [];
                            return 0 === Oh.length && 0 === vh.length ? null : (0, Hh.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [Oh.length > 0 && (0, Hh.jsx)(ZO, {
                                title: "Used in",
                                references: Oh
                              }), vh.length > 0 && (0, Hh.jsx)(ZO, {
                                title: "Changelog",
                                references: vh
                              })]
                            })
                          }

                          function nO(hh) {
                            let {
                              method: bh,
                              pageId: Bh,
                              anchor: xh,
                              isCallback: Vh
                            } = hh;
                            const kh = Vh ? void 0 : Ub().get(bh.name),
                              Oh = bh.description.length > 0 || null === kh || void 0 === kh || !kh.description ? bh.description : (0, Sh.D)(kh.description);
                            return (0, Hh.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, Hh.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, Hh.jsx)(hx, {
                                  level: 2,
                                  text: bh.name,
                                  anchor: xh,
                                  className: "DocsCardTitle"
                                }), (0, Hh.jsx)(mh, {
                                  text: OO(bh, Vh),
                                  label: Vh ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, Hh.jsx)(vO, {
                                method: bh,
                                isCallback: Vh
                              }), kh && null !== kh.deprecation && (0, Hh.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, Hh.jsx)("strong", {
                                  children: "Deprecated"
                                }), kh.deprecation && (0, Hh.jsxs)(Hh.Fragment, {
                                  children: [": ", (0, Hh.jsx)(TB, {
                                    text: (vh = kh.deprecation, (0, Pk.v)(vh, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, Pk.n)("`\\w"), (hh => {
                                      let [bh] = hh;
                                      return ub().has(bh) ? `\`${bh}\`` : bh
                                    })))
                                  })]
                                })]
                              }), Oh.length > 0 && (0, Hh.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, Hh.jsx)(Vx, {
                                  blocks: Oh
                                })
                              }), bh.params.length > 0 && (0, Hh.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, Hh.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, Hh.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: bh.params.map((hh => (0, Hh.jsxs)("div", {
                                    id: `${bh.name}-${kO(hh)}`,
                                    className: "DocsParam",
                                    children: [(0, Hh.jsxs)("dt", {
                                      children: [(0, Hh.jsx)("code", {
                                        className: "DocsParamName",
                                        children: hh.name
                                      }), (0, Hh.jsx)(fB, {
                                        type: hh.type
                                      })]
                                    }), hh.description && (0, Hh.jsx)("dd", {
                                      children: (0, Hh.jsx)(TB, {
                                        text: hh.description
                                      })
                                    })]
                                  }, hh.name)))
                                })]
                              }), bh.returns && (bh.returns.type || bh.returns.description.length > 0) && (0, Hh.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, Hh.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, Hh.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [bh.returns.type && (0, Hh.jsx)(fB, {
                                    type: bh.returns.type
                                  }), bh.returns.description.length > 0 && (0, Hh.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, Hh.jsx)(Vx, {
                                      blocks: bh.returns.description
                                    })
                                  })]
                                })]
                              }), (0, Hh.jsx)(RO, {
                                pageId: Bh,
                                anchor: xh
                              })]
                            });
                            var vh
                          }

                          function oO(hh) {
                            var bh;
                            return null !== hh.defaultValue && "undefined" !== hh.defaultValue ? hh.defaultValue : null !== (bh = hh.example) && void 0 !== bh ? bh : "value"
                          }

                          function WO(hh) {
                            let {
                              setting: bh,
                              pageId: Bh,
                              anchor: xh,
                              setterSnippet: Vh
                            } = hh;
                            const kh = null === bh.defaultValue ? null : ZB(bh.defaultValue);
                            return (0, Hh.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, Hh.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, Hh.jsx)(hx, {
                                  level: 2,
                                  text: bh.name,
                                  anchor: xh,
                                  className: "DocsCardTitle"
                                }), (0, Hh.jsx)(mh, {
                                  text: Vh(bh.name, oO(bh)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, Hh.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, Hh.jsxs)("div", {
                                  children: [(0, Hh.jsx)("dt", {
                                    children: "Type"
                                  }), (0, Hh.jsx)("dd", {
                                    children: (0, Hh.jsx)(fB, {
                                      type: bh.type
                                    })
                                  })]
                                }), null !== bh.defaultValue && (0, Hh.jsxs)("div", {
                                  children: [(0, Hh.jsx)("dt", {
                                    children: "Default"
                                  }), (0, Hh.jsx)("dd", {
                                    children: (0, Hh.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [kh && (0, Hh.jsx)(RB, {
                                        colour: kh
                                      }), bh.defaultValue]
                                    })
                                  })]
                                }), null !== bh.example && (0, Hh.jsxs)("div", {
                                  children: [(0, Hh.jsx)("dt", {
                                    children: "Example"
                                  }), (0, Hh.jsx)("dd", {
                                    children: (0, Hh.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: bh.example
                                    })
                                  })]
                                })]
                              }), bh.description.length > 0 && (0, Hh.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, Hh.jsx)(Vx, {
                                  blocks: bh.description
                                })
                              }), (0, Hh.jsx)(RO, {
                                pageId: Bh,
                                anchor: xh
                              })]
                            })
                          }

                          function TO(hh) {
                            let {
                              section: bh
                            } = hh;
                            return (0, Hh.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, Hh.jsx)(hx, {
                                level: 2,
                                text: bh.heading.text,
                                anchor: bh.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, Hh.jsx)("div", {
                                className: "DocsProse",
                                children: (0, Hh.jsx)(Vx, {
                                  blocks: bh.blocks
                                })
                              })]
                            })
                          }

                          function HO(hh) {
                            let {
                              section: bh
                            } = hh;
                            return (0, Hh.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, Hh.jsx)(hx, {
                                level: bh.heading.level,
                                text: bh.heading.text,
                                anchor: bh.heading.anchor
                              }), (0, Hh.jsx)(Vx, {
                                blocks: bh.blocks
                              })]
                            })
                          }
                          var tO = Bh(2382);

                          function fO(hh) {
                            let {
                              action: bh,
                              detail: Bh
                            } = hh;
                            return (0, Hh.jsxs)("div", {
                              className: "DocsActionRow",
                              children: [bh, (0, Hh.jsx)("span", {
                                className: "DocsActionDetail",
                                children: Bh
                              })]
                            })
                          }

                          function XO(hh) {
                            let {
                              label: bh,
                              fileName: Bh,
                              detail: xh,
                              blob: Vh
                            } = hh;
                            return (0, Hh.jsx)(fO, {
                              action: (0, Hh.jsxs)("button", {
                                type: "button",
                                className: "DocsActionButton",
                                onClick: () => {
                                  (0, tO.e)(Vh(), Bh)
                                },
                                "aria-label": `Download ${Bh}`,
                                children: [(0, Hh.jsx)(fh, {
                                  name: "layers"
                                }), (0, Hh.jsx)("span", {
                                  children: bh
                                })]
                              }),
                              detail: (0, Hh.jsxs)(Hh.Fragment, {
                                children: [(0, Hh.jsx)("code", {
                                  className: "DocsInlineCode",
                                  children: Bh
                                }), xh && (0, Hh.jsx)("span", {
                                  children: xh
                                })]
                              })
                            })
                          }

                          function KO(hh) {
                            let {
                              title: bh,
                              downloads: Bh
                            } = hh;
                            return (0, Hh.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, Hh.jsx)(hx, {
                                level: 2,
                                text: bh,
                                anchor: (0, Sh.w)(bh)
                              }), Bh.map((hh => (0, Hh.jsx)(XO, {
                                label: hh.name,
                                fileName: hh.fileName,
                                detail: hh.detail,
                                blob: hh.blob
                              }, hh.fileName)))]
                            })
                          }

                          function mO() {
                            const [hh, bh] = (0, xh.useState)(null), [Vh, kh] = (0, xh.useState)(!1);
                            return (0, xh.useEffect)((() => {
                              let hh = !1;
                              return Bh.e(173).then((() => Bh(43426))).then((Bh => {
                                const xh = Bh.getShaderKitDownloads();
                                hh || bh(xh)
                              })).catch((bh => {
                                console.error("Could not load the shader pack downloads", bh), hh || kh(!0)
                              })), () => {
                                hh = !0
                              }
                            }), []), Vh ? (0, Hh.jsx)("p", {
                              className: "DocsEmpty",
                              children: "The downloads couldn't load. Reload the page to try again."
                            }) : hh ? (0, Hh.jsxs)("div", {
                              className: "DocsSections Layout-article",
                              children: [(0, Hh.jsx)(KO, {
                                title: "Packs",
                                downloads: hh.packs
                              }), (0, Hh.jsx)(KO, {
                                title: "Presets",
                                downloads: hh.presets
                              }), (0, Hh.jsx)(KO, {
                                title: "API files",
                                downloads: hh.apiFiles
                              })]
                            }) : (0, Hh.jsx)("p", {
                              className: "DocsEmpty",
                              children: "Loading the downloads\u2026"
                            })
                          }
                          var wO = Bh(7786);

                          function lO() {
                            return (0, Hh.jsx)(fO, {
                              action: (0, Hh.jsxs)(Oh.c, {
                                className: "DocsActionButton",
                                to: wO.g,
                                children: [(0, Hh.jsx)(fh, {
                                  name: "sparkle"
                                }), (0, Hh.jsx)("span", {
                                  children: "Browse Shader Packs"
                                })]
                              }),
                              detail: "Try the packs other players have made."
                            })
                          }

                          function CO() {
                            const hh = Gh(),
                              bh = (0, ZV.c)(),
                              [Bh, Vh] = (0, xh.useState)(wV),
                              Oh = (0, xh.useMemo)((() => hh.map((hh => hh.name))), [hh]),
                              {
                                filter: vh,
                                setFilter: Zh,
                                targetName: Rh
                              } = mV(Oh, yh),
                              nh = vh.trim().toLowerCase(),
                              oh = (0, xh.useMemo)((() => nh ? hh.filter((hh => [hh.name, hh.file, hh.blocks].some((hh => hh.toLowerCase().includes(nh))))) : hh), [hh, nh]);
                            return (0, Hh.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [(0, Hh.jsx)(XO, {
                                label: "Texture list",
                                fileName: "BLOCK_TEXTURES.md",
                                detail: "Every name below, its file and its blocks, as a table",
                                blob: () => new Blob([zh], {
                                  type: "text/markdown"
                                })
                              }), (0, Hh.jsx)(nx, {
                                className: "DocsFilterBar",
                                value: vh,
                                placeholder: `Search ${hh.length} textures or the blocks using them\u2026`,
                                label: "Search textures",
                                onChange: hh => {
                                  Zh(hh), Vh(wV)
                                },
                                count: nh ? {
                                  visible: oh.length,
                                  total: hh.length
                                } : null
                              }), (0, Hh.jsx)("div", {
                                className: "DocsCatalogueGrid DocsTextureGrid",
                                children: oh.slice(0, Bh).map((hh => {
                                  var Bh;
                                  const xh = null !== (Bh = null === bh || void 0 === bh ? void 0 : bh.getBlockTextureUrl(hh.file)) && void 0 !== Bh ? Bh : null;
                                  return (0, Hh.jsxs)("div", {
                                    id: yh(hh.name),
                                    className: kh()("DocsCatalogueTile", {
                                      Linked: hh.name === Rh
                                    }),
                                    children: [(0, Hh.jsx)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: xh && (0, Hh.jsx)(CV, {
                                        src: xh
                                      })
                                    }), (0, Hh.jsxs)("span", {
                                      className: "DocsCatalogueName",
                                      title: hh.name,
                                      children: [(0, Hh.jsx)("span", {
                                        className: "DocsTexturePrefix",
                                        children: ch
                                      }), hh.name.slice(ch.length)]
                                    }), (0, Hh.jsxs)("span", {
                                      className: "DocsTextureFile",
                                      children: [hh.file, hh.frames && ` (${hh.frames})`]
                                    }), hh.blocks && (0, Hh.jsx)("span", {
                                      className: "DocsTextureBlocks",
                                      children: hh.blocks
                                    }), (0, Hh.jsx)(mh, {
                                      text: hh.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, hh.name)
                                }))
                              }), oh.length > Bh && (0, Hh.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  Vh(oh.length)
                                },
                                children: ["Show all ", oh.length]
                              }), 0 === oh.length && (0, Hh.jsx)("p", {
                                className: "DocsEmpty",
                                children: "No textures match."
                              })]
                            })
                          }

                          function iO(hh) {
                            let {
                              section: bh,
                              query: Bh
                            } = hh;
                            const {
                              intro: xh
                            } = xb(bh);
                            return (0, Hh.jsxs)("section", {
                              className: "DocsWgslGroup",
                              children: [(0, Hh.jsxs)("div", {
                                className: "DocsProse DocsArticleSection",
                                children: [(0, Hh.jsx)(hx, {
                                  level: bh.heading.level,
                                  text: bh.heading.text,
                                  anchor: bh.heading.anchor
                                }), (!Bh || Vb("", xh, Bh)) && (0, Hh.jsx)(Vx, {
                                  blocks: xh
                                })]
                              }), kb(bh, Bh).map((hh => (0, Hh.jsxs)("article", {
                                className: "DocsCard DocsWgslCard",
                                children: [(0, Hh.jsx)(hx, {
                                  level: 3,
                                  text: hh.heading.text,
                                  anchor: hh.heading.anchor,
                                  className: "DocsCardTitle"
                                }), (0, Hh.jsx)("div", {
                                  className: "DocsProse DocsCardBody",
                                  children: (0, Hh.jsx)(Vx, {
                                    blocks: hh.blocks
                                  })
                                })]
                              }, hh.heading.anchor)))]
                            })
                          }
                          const YO = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections",
                            wgsl: "entries"
                          };

                          function QO(hh) {
                            var bh, Bh;
                            return null !== (bh = null === (Bh = hh.cardKind) || void 0 === Bh ? void 0 : Bh.many) && void 0 !== bh ? bh : YO[hh.layout]
                          }

                          function LO(hh, bh, Bh) {
                            return "wgsl" !== hh.layout ? bh.length : bh.reduce(((hh, bh) => hh + kb(bh, Bh).length), 0)
                          }

                          function pO(hh) {
                            let {
                              page: bh,
                              section: Bh,
                              query: xh
                            } = hh;
                            if ("wgsl" === bh.layout) return (0, Hh.jsx)(iO, {
                              section: Bh,
                              query: xh
                            });
                            if ("methods" === bh.layout || "callbacks" === bh.layout) return (0, Hh.jsx)(nO, {
                              method: Hx(Bh),
                              pageId: bh.id,
                              anchor: Bh.heading.anchor,
                              isCallback: "callbacks" === bh.layout
                            });
                            if ("settings" === bh.layout) {
                              const hh = function(hh) {
                                const bh = {
                                  name: hh.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const xh of hh.blocks) {
                                  var Bh;
                                  if (Tx(xh)) continue;
                                  const hh = "paragraph" === xh.kind ? xh.text.match(tx) : null;
                                  if (!hh) {
                                    bh.description.push(xh);
                                    continue
                                  }
                                  const Vh = null !== (Bh = Wx(hh[2])) && void 0 !== Bh ? Bh : hh[2];
                                  "Type" === hh[1] ? bh.type = Vh : "Default" === hh[1] ? bh.defaultValue = Vh : "" !== Vh && (bh.example = Vh)
                                }
                                return bh.type ? bh : null
                              }(Bh);
                              if (hh) return (0, Hh.jsx)(WO, {
                                setting: hh,
                                pageId: bh.id,
                                anchor: Bh.heading.anchor,
                                setterSnippet: bh.setterSnippet
                              })
                            }
                            return "snippets" === bh.layout ? (0, Hh.jsx)(TO, {
                              section: Bh
                            }) : "changelog" === bh.layout ? (0, Hh.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, Hh.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, Hh.jsx)(hx, {
                                  level: 2,
                                  text: Bh.heading.text,
                                  anchor: Bh.heading.anchor
                                })
                              }), (0, Hh.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, Hh.jsx)(Vx, {
                                  blocks: fx(Bh.blocks)
                                })
                              })]
                            }) : bh.gallery ? (0, Hh.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, Hh.jsx)(hx, {
                                level: Bh.heading.level,
                                text: Bh.heading.text,
                                anchor: Bh.heading.anchor
                              }), (0, Hh.jsx)(fV, {
                                kind: bh.gallery,
                                content: pb(bh),
                                blocks: Bh.blocks
                              })]
                            }) : (0, Hh.jsx)(HO, {
                              section: Bh
                            })
                          }

                          function dO(hh) {
                            var bh, Bh, Vh;
                            let {
                              page: kh,
                              onTocChange: Oh
                            } = hh;
                            const vh = pb(kh),
                              [Zh, Rh] = (0, xh.useState)(""),
                              nh = "article" !== kh.layout,
                              oh = vx(kh.gallery) ? kh.gallery : null,
                              Wh = null !== oh,
                              Th = Zh.trim().toLowerCase(),
                              th = (0, xh.useRef)(null),
                              fh = (0, xh.useCallback)((hh => {
                                var bh;
                                null === (bh = th.current) || void 0 === bh || bh.preview(hh)
                              }), []),
                              Xh = (0, xh.useMemo)((() => {
                                if (!kh.hasParticlePlayground) return [];
                                const hh = wx(vh.intro).find((hh => "names" === hh.kind && !hh.names.some((hh => null !== Ix(hh.name)))));
                                return "names" === (null === hh || void 0 === hh ? void 0 : hh.kind) ? hh.names.map((hh => hh.name)) : []
                              }), [kh, vh]),
                              Kh = (0, xh.useMemo)((() => {
                                if (!kh.hasTextPlayground) return [];
                                const hh = vh.sections.flatMap((hh => hh.blocks.flatMap((hh => {
                                  var bh;
                                  return (null !== (bh = mx(hh)) && void 0 !== bh ? bh : []).flatMap((hh => IB(hh.name) ? [hh.name] : []))
                                }))));
                                return [...new Set(hh)]
                              }), [kh, vh]),
                              mh = (0, xh.useMemo)((() => Th ? vh.sections.filter((hh => Vb(hh.heading.text, hh.blocks, Th))) : vh.sections), [vh, Th]),
                              wh = (0, xh.useMemo)((() => function(hh, bh) {
                                let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
                                return hh.hasTextureCatalogue ? [] : "wgsl" === hh.layout ? bh.flatMap((hh => {
                                  const bh = kb(hh, Bh).map((hh => ({
                                    anchor: hh.heading.anchor,
                                    text: hh.heading.text,
                                    level: 3
                                  })));
                                  return [{
                                    anchor: hh.heading.anchor,
                                    text: hh.heading.text,
                                    level: 2
                                  }, ...bh]
                                })) : "article" !== hh.layout ? bh.map((hh => ({
                                  anchor: hh.heading.anchor,
                                  text: hh.heading.text,
                                  level: 2
                                }))) : bh.flatMap((hh => {
                                  const bh = hh.blocks.flatMap((hh => "heading" === hh.kind && 3 === hh.level ? [{
                                    anchor: hh.anchor,
                                    text: hh.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: hh.heading.anchor,
                                    text: hh.heading.text,
                                    level: 2
                                  }, ...bh]
                                }))
                              }(kh, mh, Th)), [kh, mh, Th]),
                              lh = LO(kh, vh.sections, ""),
                              Ch = null !== (bh = kh.childPageIds) && void 0 !== bh ? bh : kh.cardPageIds;
                            return (0, xh.useEffect)((() => {
                              Oh(wh)
                            }), [wh, Oh]), (0, Hh.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, Hh.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, Hh.jsxs)("h1", {
                                  className: "DocsPageTitle",
                                  children: [vh.title || kh.title, kh.badge && (0, Hh.jsx)(lB, {
                                    label: kh.badge.label,
                                    isTitle: !0
                                  })]
                                }), (0, Hh.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: null !== (Bh = null === (Vh = kh.badge) || void 0 === Vh ? void 0 : Vh.note) && void 0 !== Bh ? Bh : kh.summary
                                }), (0, Hh.jsx)(jV, {
                                  page: kh
                                }), nh && (0, Hh.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, Hh.jsxs)("span", {
                                    children: [(0, Hh.jsx)("strong", {
                                      children: lh
                                    }), " ", QO(kh)]
                                  })
                                })]
                              }), "" === kh.slug && (0, Hh.jsx)(KV, {}), oh && (0, Hh.jsx)(iV, {
                                kind: oh
                              }, oh), kh.hasParticlePlayground && (0, Hh.jsx)(bk, {
                                ref: th,
                                textures: Xh
                              }), !Wh && vh.intro.length > 0 && (0, Hh.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: kh.gallery ? (0, Hh.jsx)(RV.Provider, {
                                  value: kh.hasParticlePlayground ? fh : null,
                                  children: (0, Hh.jsx)(fV, {
                                    kind: kh.gallery,
                                    content: vh,
                                    blocks: vh.intro
                                  })
                                }) : (0, Hh.jsx)(Vx, {
                                  blocks: fx(vh.intro)
                                })
                              }), kh.hasShaderPackBrowse && (0, Hh.jsx)(lO, {}), kh.hasTextPlayground && (0, Hh.jsx)(Kk, {
                                fontAwesomeIcons: Kh
                              }), kh.hasVoicePlayground && (0, Hh.jsx)(yk, {}), Ch && (0, Hh.jsx)(KV, {
                                cards: Ch.map((hh => ({
                                  pageId: hh
                                }))),
                                label: kh.title
                              }), kh.hasTextureCatalogue && (0, Hh.jsx)(CO, {}), kh.hasShaderDownloads && (0, Hh.jsx)(mO, {}), nh && (0, Hh.jsx)(nx, {
                                className: "DocsFilterBar",
                                value: Zh,
                                placeholder: `Filter ${lh} ${QO(kh)}\u2026`,
                                label: `Filter ${QO(kh)}`,
                                onChange: Rh,
                                count: Th ? {
                                  visible: LO(kh, mh, Th),
                                  total: lh
                                } : null
                              }), !Wh && !kh.hasTextureCatalogue && (0, Hh.jsxs)("div", {
                                className: `DocsSections Layout-${kh.layout}`,
                                children: [mh.map((hh => (0, Hh.jsx)(pO, {
                                  page: kh,
                                  section: hh,
                                  query: Th
                                }, hh.heading.anchor))), Th && 0 === mh.length && (0, Hh.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", QO(kh), " match \u201c", Zh, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const IO = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function JO(hh) {
                            let {
                              entry: bh,
                              isActive: Bh,
                              onNavigate: xh,
                              label: Vh,
                              children: Oh
                            } = hh;
                            return (0, Hh.jsx)("a", {
                              href: `#${bh.anchor}`,
                              "aria-label": Vh,
                              className: kh()(`Level${bh.level}`, {
                                Active: Bh
                              }),
                              "aria-current": Bh ? "location" : void 0,
                              onClick: hh => {
                                hh.preventDefault(), xh(bh.anchor)
                              },
                              children: Oh
                            })
                          }

                          function SO(hh) {
                            let {
                              toc: bh,
                              activeAnchor: Bh,
                              onNavigate: Vh
                            } = hh;
                            const Oh = Math.max(0, bh.findIndex((hh => hh.anchor === Bh))),
                              vh = (0, xh.useRef)(null),
                              Zh = (0, xh.useRef)(!1);
                            (0, xh.useEffect)((() => {
                              var hh, Bh;
                              const xh = null === (hh = vh.current) || void 0 === hh ? void 0 : hh.closest(".DocsToc"),
                                Vh = null === (Bh = vh.current) || void 0 === Bh ? void 0 : Bh.querySelector(".DocsTimelineNotch.Active");
                              if (!xh || !Vh) return;
                              let kh = 0;
                              if (Oh === bh.length - 1) kh = xh.scrollHeight;
                              else if (Oh > 0) {
                                const hh = xh.getBoundingClientRect(),
                                  bh = Vh.getBoundingClientRect();
                                kh = xh.scrollTop + bh.top + bh.height / 2 - (hh.top + xh.clientHeight / 2)
                              }
                              xh.scrollTo({
                                top: kh,
                                behavior: Zh.current ? "smooth" : "auto"
                              }), Zh.current = !0
                            }), [Oh, bh.length]);
                            const Rh = [];
                            return bh.forEach(((hh, bh) => {
                              var Bh, xh, Vh;
                              const kh = function(hh) {
                                  const bh = hh.trim().match(IO);
                                  return bh ? {
                                    day: bh[1],
                                    month: `${bh[2]} ${bh[3]}`
                                  } : null
                                }(hh.text),
                                Oh = null !== (Bh = null === kh || void 0 === kh ? void 0 : kh.month) && void 0 !== Bh ? Bh : null;
                              null !== Oh && (null === (xh = Rh.at(-1)) || void 0 === xh ? void 0 : xh.month) === Oh || Rh.push({
                                month: Oh,
                                entries: []
                              }), Rh.at(-1).entries.push({
                                entry: hh,
                                day: null !== (Vh = null === kh || void 0 === kh ? void 0 : kh.day) && void 0 !== Vh ? Vh : null,
                                index: bh
                              })
                            })), (0, Hh.jsx)("ol", {
                              ref: vh,
                              className: "DocsTimeline",
                              children: Rh.map((hh => {
                                let {
                                  month: bh,
                                  entries: Bh
                                } = hh;
                                return (0, Hh.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [bh && (0, Hh.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: bh
                                  }), (0, Hh.jsx)("ol", {
                                    children: Bh.map((hh => {
                                      let {
                                        entry: bh,
                                        day: Bh,
                                        index: xh
                                      } = hh;
                                      return (0, Hh.jsx)("li", {
                                        className: kh()("DocsTimelineNotch", {
                                          Passed: xh < Oh,
                                          Active: xh === Oh
                                        }),
                                        children: (0, Hh.jsx)(JO, {
                                          entry: bh,
                                          isActive: xh === Oh,
                                          onNavigate: Vh,
                                          label: bh.text,
                                          children: (0, Hh.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== Bh && void 0 !== Bh ? Bh : bh.text
                                          })
                                        })
                                      }, bh.anchor)
                                    }))
                                  })]
                                }, Bh[0].entry.anchor)
                              }))
                            })
                          }

                          function aO(hh) {
                            let {
                              isChangelog: bh,
                              toc: Bh,
                              activeAnchor: xh,
                              onNavigate: Vh
                            } = hh;
                            return 0 === Bh.length ? null : (0, Hh.jsxs)(Hh.Fragment, {
                              children: [(0, Hh.jsx)("div", {
                                className: "DocsTocTitle",
                                children: bh ? "Updates" : "On this page"
                              }), bh ? (0, Hh.jsx)(SO, {
                                toc: Bh,
                                activeAnchor: xh,
                                onNavigate: Vh
                              }) : (0, Hh.jsx)("ul", {
                                children: Bh.map((hh => (0, Hh.jsx)("li", {
                                  children: (0, Hh.jsx)(JO, {
                                    entry: hh,
                                    isActive: hh.anchor === xh,
                                    onNavigate: Vh,
                                    children: hh.text.replace(/`/g, "")
                                  })
                                }, hh.anchor)))
                              })]
                            })
                          }
                          const NO = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section",
                              wgsl: "Section"
                            },
                            gO = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            FO = 20,
                            sO = 10,
                            qO = 40,
                            zO = 120,
                            cO = new Map;

                          function DO(hh) {
                            if (hh.hasTextureCatalogue) return Gh().map((bh => ({
                              page: hh,
                              anchor: yh(bh.name),
                              title: bh.name,
                              kind: "Texture",
                              text: bh.blocks,
                              listedUnder: hh.title
                            })));
                            const bh = hh.gallery;
                            if (!bh) return [];
                            if (vx(bh)) return function(hh) {
                              return Rx(hh).entries.map((hh => hh.name))
                            }(bh).map((Bh => ({
                              page: hh,
                              anchor: Cx(bh, Bh),
                              title: Bh,
                              kind: gO[bh],
                              text: "",
                              listedUnder: hh.title
                            })));
                            const Bh = pb(hh);
                            return (0, Sh.x)(Bh).flatMap((xh => {
                              const Vh = xh.heading ? `${hh.title} \u203a ${xh.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : hh.title;
                              return Yx(bh, Bh, xh.blocks).flatMap((Bh => "names" !== Bh.kind ? [] : Bh.names.map((xh => {
                                const kh = Bh.isSongs ? "Song" : gO[bh];
                                return {
                                  page: hh,
                                  anchor: xh.anchor,
                                  title: xh.name,
                                  kind: kh,
                                  text: "",
                                  listedUnder: Vh
                                }
                              }))))
                            }))
                          }

                          function jO(hh) {
                            return hh.filter((hh => "paragraph" === hh.kind)).map(Sh.l).join(" ").replace(/[`*]/g, "")
                          }

                          function eO(hh) {
                            return pb(hh).sections.flatMap((bh => xb(bh).cards.map((bh => {
                              var Bh, xh;
                              return {
                                page: hh,
                                anchor: bh.heading.anchor,
                                title: bh.heading.text,
                                kind: null !== (Bh = null === (xh = hh.cardKind) || void 0 === xh ? void 0 : xh.one) && void 0 !== Bh ? Bh : "Section",
                                text: jO(bh.blocks)
                              }
                            }))))
                          }

                          function GO(hh, bh, Bh) {
                            const xh = hh.title.toLowerCase();
                            let Vh = 0;
                            if (xh === bh) Vh = 100;
                            else if (xh.startsWith(bh)) Vh = 80;
                            else if (xh.includes(bh)) Vh = 60;
                            else if (Bh.every((hh => xh.includes(hh)))) Vh = 45;
                            else {
                              if (!hh.text.toLowerCase().includes(bh)) return 0;
                              Vh = 20
                            }
                            return Vh - Math.min(xh.length / 10, 9) + ("Page" === hh.kind ? 8 : "Method" === hh.kind ? 3 : 0) - (hh.listedUnder ? FO : 0)
                          }

                          function yO(hh, bh) {
                            const Bh = hh.toLowerCase().indexOf(bh),
                              xh = Math.max(0, Bh - zO / 3);
                            return `${xh>0?"\u2026":""}${hh.slice(xh,xh+zO)}${xh+zO<hh.length?"\u2026":""}`
                          }

                          function PO(hh) {
                            let {
                              text: bh,
                              query: Bh
                            } = hh;
                            const xh = Bh ? bh.toLowerCase().indexOf(Bh) : -1;
                            return -1 === xh ? (0, Hh.jsx)(Hh.Fragment, {
                              children: bh
                            }) : (0, Hh.jsxs)(Hh.Fragment, {
                              children: [bh.slice(0, xh), (0, Hh.jsx)("mark", {
                                children: bh.slice(xh, xh + Bh.length)
                              }), bh.slice(xh + Bh.length)]
                            })
                          }

                          function rO(hh) {
                            let {
                              basePath: bh,
                              section: Bh,
                              onClose: Vh
                            } = hh;
                            const Oh = (0, vh.r)(),
                              [Zh, Rh] = (0, xh.useState)(""),
                              [nh, oh] = (0, xh.useState)(0),
                              Wh = (0, xh.useRef)(null),
                              Th = (0, xh.useRef)(null),
                              th = Zh.trim().toLowerCase(),
                              Xh = (0, xh.useMemo)((() => {
                                const hh = function(hh) {
                                  let bh = cO.get(hh);
                                  bh || (bh = ib.filter((bh => bh.section === hh)).flatMap((hh => {
                                    const bh = pb(hh),
                                      Bh = {
                                        page: hh,
                                        anchor: "",
                                        title: hh.title,
                                        kind: "Page",
                                        text: hh.summary
                                      };
                                    if (hh.hasTextureCatalogue) return [Bh, ...DO(hh)];
                                    if ("wgsl" === hh.layout) return [Bh, ...bh.sections.map((bh => ({
                                      page: hh,
                                      anchor: bh.heading.anchor,
                                      title: bh.heading.text,
                                      kind: "Section",
                                      text: ""
                                    }))), ...eO(hh)];
                                    const xh = bh.sections.flatMap((bh => {
                                      const Bh = {
                                          page: hh,
                                          anchor: bh.heading.anchor,
                                          title: bh.heading.text.replace(/`/g, ""),
                                          kind: NO[hh.layout],
                                          text: jO(bh.blocks)
                                        },
                                        xh = bh.blocks.flatMap((bh => "article" === hh.layout && "heading" === bh.kind && 3 === bh.level ? [{
                                          page: hh,
                                          anchor: bh.anchor,
                                          title: bh.text.replace(/`/g, ""),
                                          kind: "Section",
                                          text: Bh.title
                                        }] : []));
                                      return [Bh, ...xh]
                                    }));
                                    return [Bh, ...xh, ...DO(hh)]
                                  })), cO.set(hh, bh));
                                  return bh
                                }(Bh);
                                if (!th) return hh.filter((hh => "Page" === hh.kind));
                                const bh = th.split(/\s+/);
                                let xh = 0;
                                return hh.map((hh => ({
                                  entry: hh,
                                  score: GO(hh, th, bh)
                                }))).filter((hh => hh.score > 0)).sort(((hh, bh) => bh.score - hh.score)).filter((hh => !hh.entry.listedUnder || (xh++, xh <= sO))).slice(0, qO).map((hh => hh.entry))
                              }), [th, Bh]);
                            (0, xh.useEffect)((() => {
                              oh(0)
                            }), [th]), (0, xh.useEffect)((() => {
                              const hh = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === hh || void 0 === hh || hh.focus()
                              }
                            }), []), (0, xh.useEffect)((() => {
                              var hh, bh;
                              null === (hh = Wh.current) || void 0 === hh || null === (bh = hh.querySelector(".Active")) || void 0 === bh || bh.scrollIntoView({
                                block: "nearest"
                              })
                            }), [nh]);
                            const Kh = hh => {
                              Oh(Sb(bh, hh.page, hh.anchor)), Vh()
                            };
                            return (0, Hh.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: hh => {
                                hh.target === hh.currentTarget && Vh()
                              },
                              children: (0, Hh.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: hh => {
                                  hh.target !== Th.current && hh.preventDefault()
                                },
                                onKeyDown: hh => {
                                  if ("Escape" === hh.key) Vh();
                                  else if ("Tab" === hh.key) {
                                    var bh;
                                    hh.preventDefault(), null === (bh = Th.current) || void 0 === bh || bh.focus()
                                  }
                                },
                                children: [(0, Hh.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, Hh.jsx)(fh, {
                                    name: "magnifying-glass"
                                  }), (0, Hh.jsx)("input", {
                                    ref: Th,
                                    autoFocus: !0,
                                    value: Zh,
                                    placeholder: qV[Bh].searchPlaceholder,
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": Xh.length > 0 ? `DocsSearchResult-${nh}` : void 0,
                                    onChange: hh => {
                                      Rh(hh.target.value)
                                    },
                                    onKeyDown: hh => {
                                      if ("ArrowDown" === hh.key || "ArrowUp" === hh.key) {
                                        hh.preventDefault();
                                        const bh = "ArrowDown" === hh.key ? 1 : -1;
                                        oh((nh + bh + Xh.length) % Math.max(Xh.length, 1))
                                      } else "Enter" === hh.key && Xh[nh] && Kh(Xh[nh])
                                    }
                                  }), (0, Hh.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, Hh.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: Wh,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!th && (0, Hh.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), Xh.map(((hh, bh) => {
                                    var Bh;
                                    return (0, Hh.jsxs)("li", {
                                      id: `DocsSearchResult-${bh}`,
                                      role: "option",
                                      "aria-selected": bh === nh,
                                      className: kh()("DocsSearchResult", {
                                        Active: bh === nh
                                      }),
                                      onMouseMove: () => {
                                        oh(bh)
                                      },
                                      onClick: () => {
                                        Kh(hh)
                                      },
                                      children: [(0, Hh.jsx)(fh, {
                                        name: hh.page.icon
                                      }), (0, Hh.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, Hh.jsxs)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: [(0, Hh.jsx)(PO, {
                                            text: hh.title,
                                            query: th
                                          }), "Page" === hh.kind && hh.page.badge && (0, Hh.jsx)(lB, {
                                            label: hh.page.badge.label
                                          })]
                                        }), hh.text && (0, Hh.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, Hh.jsx)(PO, {
                                            text: yO(hh.text, th),
                                            query: th
                                          })
                                        })]
                                      }), (0, Hh.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === hh.kind ? "Page" : null !== (Bh = hh.listedUnder) && void 0 !== Bh ? Bh : `${hh.kind} \xb7 ${hh.page.title}`
                                      })]
                                    }, `${hh.page.id}#${hh.anchor}`)
                                  })), th && 0 === Xh.length && (0, Hh.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", Zh, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function UO(hh, bh) {
                            if (bh < 10) return `${hh.toFixed(1)}s`;
                            const Bh = Math.floor(hh);
                            return `${Math.floor(Bh/60)}:${String(Bh%60).padStart(2,"0")}`
                          }

                          function AO() {
                            const hh = bV((hh => hh.track)),
                              bh = bV((hh => hh.volume)),
                              [Bh, Vh] = (0, xh.useState)(0),
                              Oh = (0, xh.useRef)(yx);
                            if ((0, xh.useEffect)((() => {
                                if (!hh) return;
                                if (Vh(kV()), "playing" !== hh.status) return;
                                let bh = 0;
                                const Bh = () => {
                                  Vh(kV()), bh = requestAnimationFrame(Bh)
                                };
                                return bh = requestAnimationFrame(Bh), () => {
                                  cancelAnimationFrame(bh)
                                }
                              }), [hh]), !hh) return null;
                            const vh = "paused" !== hh.status,
                              Zh = Math.min(Bh, hh.duration);
                            return (0, Hh.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, Hh.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, Hh.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": vh ? `Pause ${hh.name}` : `Play ${hh.name}`,
                                  onClick: VV,
                                  children: (0, Hh.jsx)(fh, {
                                    name: vh ? "pause" : "play"
                                  })
                                }), (0, Hh.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, Hh.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, Hh.jsx)("code", {
                                      children: hh.name
                                    }), (0, Hh.jsx)("span", {
                                      children: hh.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, Hh.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, Hh.jsx)("span", {
                                      children: UO(Zh, hh.duration)
                                    }), (0, Hh.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: hh.duration || 1,
                                      step: .01,
                                      value: Zh,
                                      disabled: 0 === hh.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${UO(Zh,hh.duration)} of ${UO(hh.duration,hh.duration)}`,
                                      onChange: hh => {
                                        const bh = Number(hh.target.value);
                                        ! function(hh) {
                                          var bh;
                                          Mx = hh, null === (bh = Ux) || void 0 === bh || bh.seek(hh)
                                        }(bh), Vh(bh)
                                      }
                                    }), (0, Hh.jsx)("span", {
                                      children: hh.duration > 0 ? UO(hh.duration, hh.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, Hh.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, Hh.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === bh ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === bh ? OV(Oh.current) : (Oh.current = bh, OV(0))
                                    },
                                    children: (0, Hh.jsx)(fh, {
                                      name: "volume",
                                      className: kh()({
                                        Muted: 0 === bh
                                      })
                                    })
                                  }), (0, Hh.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: bh,
                                    "aria-label": "Volume",
                                    onChange: hh => {
                                      OV(Number(hh.target.value))
                                    }
                                  })]
                                }), (0, Hh.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var bh;
                                    null === (bh = document.querySelector(`[data-docs-track="${CSS.escape(Px(hh.name,hh.isSong))}"]`)) || void 0 === bh || bh.focus(), vV()
                                  },
                                  children: (0, Hh.jsx)(fh, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var MO = Bh(34);
                          const EO = "docsTheme",
                            uO = window.matchMedia("(prefers-color-scheme: light)");

                          function hv(hh) {
                            let {
                              theme: bh,
                              onChange: Bh
                            } = hh;
                            const xh = "dark" === bh ? "light" : "dark";
                            return (0, Hh.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${xh} theme`,
                              title: `Switch to ${xh} theme`,
                              onClick: () => {
                                Bh(xh)
                              },
                              children: (0, Hh.jsx)(fh, {
                                name: "dark" === bh ? "moon" : "sun"
                              })
                            })
                          }
                          const bv = "https://github.com/Bloxdy/code-api",
                            Bv = "https://discord.gg/playbloxd",
                            xv = 180,
                            Vv = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function kv(hh) {
                            let {
                              basePath: bh,
                              activePage: Bh,
                              embedded: xh,
                              onNavigate: Vh
                            } = hh;
                            return (0, Hh.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: zV(Bh.section, xh).map((hh => (0, Hh.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, Hh.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: hh.title
                                }), hh.links.map((hh => {
                                  var xh;
                                  let {
                                    pageId: vh,
                                    label: Zh
                                  } = hh;
                                  const Rh = Qb(vh);
                                  return (0, Hh.jsxs)(Oh.c, {
                                    to: Sb(bh, Rh),
                                    className: kh()("DocsNavLink", {
                                      Active: Rh.id === Bh.id
                                    }),
                                    "aria-current": Rh.id === Bh.id ? "page" : void 0,
                                    onClick: Vh,
                                    children: [(0, Hh.jsx)(fh, {
                                      name: Rh.icon
                                    }), (0, Hh.jsxs)("span", {
                                      children: [null !== (xh = null !== Zh && void 0 !== Zh ? Zh : Rh.navTitle) && void 0 !== xh ? xh : Rh.title, Rh.badge && (0, Hh.jsx)(lB, {
                                        label: Rh.badge.label
                                      })]
                                    })]
                                  }, Rh.id)
                                }))]
                              }, hh.key)))
                            })
                          }

                          function Ov(hh) {
                            let {
                              basePath: bh,
                              page: Bh
                            } = hh;
                            const xh = (Vh = Bh.section, Yb.filter((hh => hh.section === Vh)).flatMap((hh => hh.pageIds)));
                            var Vh;
                            const kh = xh.indexOf(Bh.id),
                              vh = kh > 0 ? Qb(xh[kh - 1]) : null,
                              Zh = kh < xh.length - 1 ? Qb(xh[kh + 1]) : null;
                            return (0, Hh.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [vh ? (0, Hh.jsxs)(Oh.c, {
                                className: "DocsPagerLink Previous",
                                to: Sb(bh, vh),
                                children: [(0, Hh.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, Hh.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: vh.title
                                })]
                              }) : (0, Hh.jsx)("span", {}), Zh && (0, Hh.jsxs)(Oh.c, {
                                className: "DocsPagerLink Next",
                                to: Sb(bh, Zh),
                                children: [(0, Hh.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, Hh.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: Zh.title
                                })]
                              })]
                            })
                          }

                          function vv(hh) {
                            let {
                              basePath: bh,
                              embedded: Bh = !1
                            } = hh;
                            const {
                              pageSlug: Vh = "",
                              subPageSlug: Rh
                            } = (0, vh.t)(), nh = (0, vh.q)(), oh = (0, vh.r)(), Wh = (Th = Rh ? `${Vh}/${Rh}` : Vh, ib.find((hh => hh.slug === Th)));
                            var Th;
                            const [th, Xh] = function() {
                              const [hh, bh] = (0, xh.useState)((() => {
                                const hh = MO.e.getItem(EO);
                                return "dark" === hh || "light" === hh ? hh : null
                              })), [Bh, Vh] = (0, xh.useState)(uO.matches ? "light" : "dark");
                              return (0, xh.useEffect)((() => {
                                const hh = () => {
                                  Vh(uO.matches ? "light" : "dark")
                                };
                                return uO.addEventListener("change", hh), () => {
                                  uO.removeEventListener("change", hh)
                                }
                              }), []), [null !== hh && void 0 !== hh ? hh : Bh, hh => {
                                MO.e.setItem(EO, hh), bh(hh)
                              }]
                            }(), [Kh, mh] = (0, xh.useState)(null), [wh, lh] = (0, xh.useState)(!1), [Ch, ih] = (0, xh.useState)(!1), [Yh, Qh] = (0, xh.useState)([]), Lh = function(hh, bh) {
                              const [Bh, Vh] = (0, xh.useState)("");
                              return (0, xh.useEffect)((() => {
                                if (!bh) return;
                                let Bh = 0;
                                const xh = () => {
                                    var xh, kh;
                                    Bh = 0;
                                    const Oh = bh.getBoundingClientRect().top + xv;
                                    let vh = null !== (xh = null === (kh = hh[0]) || void 0 === kh ? void 0 : kh.anchor) && void 0 !== xh ? xh : "";
                                    for (const bh of hh) {
                                      const hh = document.getElementById(bh.anchor);
                                      hh && hh.getBoundingClientRect().top <= Oh && (vh = bh.anchor)
                                    }
                                    bh.scrollTop + bh.clientHeight >= bh.scrollHeight - 2 && bh.scrollTop > 0 && hh.length > 0 && (vh = hh[hh.length - 1].anchor), Vh(vh)
                                  },
                                  kh = () => {
                                    Bh || (Bh = requestAnimationFrame(xh))
                                  };
                                return xh(), bh.addEventListener("scroll", kh, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(Bh), bh.removeEventListener("scroll", kh)
                                }
                              }), [hh, bh]), Bh
                            }(Yh, Kh), ph = "" === Vh && nh.hash ? function(hh) {
                              const bh = (0, Sh.s)(hh);
                              if (db(Qb("welcome"), bh)) return null;
                              const Bh = Object.hasOwn(Jb, bh) ? Jb[bh] : null;
                              if (Bh) return {
                                page: Qb(Bh.pageId),
                                anchor: Bh.anchor
                              };
                              const xh = Qb("readme");
                              return db(xh, bh) ? {
                                page: xh,
                                anchor: bh
                              } : Ib(`#${bh}`)
                            }(nh.hash) : null;
                            (0, xh.useEffect)((() => (Zh.d.set({
                              musicOnFromPage: !1
                            }), () => {
                              Zh.d.set({
                                musicOnFromPage: !0
                              }), vV()
                            })), []), (0, xh.useEffect)((() => {
                              const hh = hh => {
                                const bh = hh.target;
                                if (bh.closest(".DocsTextDialog")) return;
                                const Bh = bh.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(bh.tagName);
                                "k" === hh.key && (hh.metaKey || hh.ctrlKey) || "/" === hh.key && !Bh ? (hh.preventDefault(), ih(!0)) : "Escape" === hh.key && lh(!1)
                              };
                              return window.addEventListener("keydown", hh), () => {
                                window.removeEventListener("keydown", hh)
                              }
                            }), []);
                            const dh = (0, xh.useRef)(null);
                            (0, xh.useLayoutEffect)((() => {
                              var hh, bh;
                              if (!Kh) return;
                              const Bh = dh.current === nh.pathname;
                              dh.current = nh.pathname;
                              const xh = (0, Sh.s)(nh.hash),
                                Vh = xh ? document.getElementById(xh) : null;
                              if (null === (hh = Kh.querySelector(".DocsTargeted")) || void 0 === hh || hh.classList.remove("DocsTargeted"), null === Vh || void 0 === Vh || null === (bh = Vh.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === bh || bh.classList.add("DocsTargeted"), Vh) {
                                var kh;
                                const hh = Vh.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (kh = Vh.closest(".DocsChangelogEntry")) && void 0 !== kh ? kh : Vh).scrollIntoView({
                                  block: hh ? "center" : "start",
                                  behavior: Bh ? "smooth" : "auto"
                                })
                              } else Bh || Kh.scrollTo({
                                top: 0
                              })
                            }), [Kh, nh.pathname, nh.hash, nh.key]);
                            const Ih = (0, xh.useCallback)((() => {
                                lh(!1)
                              }), []),
                              Jh = (0, xh.useCallback)((hh => {
                                oh({
                                  hash: hh
                                })
                              }), [oh]);
                            if (ph) return (0, Hh.jsx)(vh.d, {
                              replace: !0,
                              to: Sb(bh, ph.page, ph.anchor)
                            });
                            if (!Wh) return (0, Hh.jsx)(vh.d, {
                              replace: !0,
                              to: bh
                            });
                            const ah = Bh ? "div" : "main",
                              Nh = qV[Wh.section];
                            return (0, Hh.jsx)(xB.Provider, {
                              value: bh,
                              children: (0, Hh.jsx)(kB.Provider, {
                                value: Kh,
                                children: (0, Hh.jsxs)("div", {
                                  ref: mh,
                                  className: kh()("DocsSite", {
                                    Embedded: Bh,
                                    NavOpen: wh
                                  }),
                                  "data-theme": th,
                                  children: [(0, Hh.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, Hh.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": wh ? "Close menu" : "Open menu",
                                      "aria-expanded": wh,
                                      onClick: () => {
                                        lh(!wh)
                                      },
                                      children: (0, Hh.jsx)(fh, {
                                        name: wh ? "cross" : "menu"
                                      })
                                    }), (0, Hh.jsxs)(Oh.c, {
                                      to: Sb(bh, Qb(Nh.landingPageId)),
                                      className: "DocsBrand",
                                      children: [(0, Hh.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, Hh.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, Hh.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: Nh.name
                                      })]
                                    }), (0, Hh.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        ih(!0)
                                      },
                                      children: [(0, Hh.jsx)(fh, {
                                        name: "magnifying-glass"
                                      }), (0, Hh.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, Hh.jsxs)("kbd", {
                                        children: [Vv ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, Hh.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, Hh.jsxs)("a", {
                                        href: Bv,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, Hh.jsx)(fh, {
                                          name: "discord"
                                        }), (0, Hh.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), "codeApi" === Wh.section && (0, Hh.jsxs)("a", {
                                        href: bv,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, Hh.jsx)(fh, {
                                          name: "external-link"
                                        }), (0, Hh.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !Bh && (0, Hh.jsxs)(Oh.c, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, Hh.jsx)(fh, {
                                          name: "play"
                                        }), (0, Hh.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, Hh.jsx)(hv, {
                                        theme: th,
                                        onChange: Xh
                                      })]
                                    })]
                                  }), (0, Hh.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, Hh.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, Hh.jsx)(kv, {
                                        basePath: bh,
                                        activePage: Wh,
                                        embedded: Bh,
                                        onNavigate: Ih
                                      })
                                    }), (0, Hh.jsx)("div", {
                                      className: "DocsNavScrim",
                                      "data-click-sound": "off",
                                      onClick: Ih
                                    }), (0, Hh.jsxs)(ah, {
                                      className: "DocsMain",
                                      children: [(0, Hh.jsx)(VB.Provider, {
                                        value: Wh.section,
                                        children: (0, Hh.jsx)(dO, {
                                          page: Wh,
                                          onTocChange: Qh
                                        }, Wh.id)
                                      }), (0, Hh.jsx)(Ov, {
                                        basePath: bh,
                                        page: Wh
                                      })]
                                    }), (0, Hh.jsx)("aside", {
                                      className: kh()("DocsToc", {
                                        Timeline: "changelog" === Wh.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, Hh.jsx)(aO, {
                                        isChangelog: "changelog" === Wh.layout,
                                        toc: Yh,
                                        activeAnchor: Lh,
                                        onNavigate: Jh
                                      })
                                    })]
                                  }), (0, Hh.jsx)(AO, {}), Ch && (0, Hh.jsx)(rO, {
                                    basePath: bh,
                                    section: Wh.section,
                                    onClose: () => {
                                      ih(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 8411: (hh, bh, Bh) => {
                          Bh.d(bh, {
                            c: () => kh
                          });
                          var xh = Bh(52);
                          let Vh = null;

                          function kh() {
                            const [hh, bh] = (0, xh.useState)(null);
                            return (0, xh.useEffect)((() => {
                              let hh = !1;
                              return Vh ??= Promise.all([Bh.e(102), Bh.e(104), Bh.e(103), Bh.e(105), Bh.e(101), Bh.e(39), Bh.e(179)]).then((() => Bh(43419))), Vh.then((Bh => {
                                hh || bh(Bh)
                              }), (hh => {
                                console.error("Could not load the default textures", hh), Vh = null
                              })), () => {
                                hh = !0
                              }
                            }), []), hh
                          }
                        }, 8463: (hh, bh, Bh) => {
                          Bh.d(bh, {
                            c: () => nh,
                            f: () => oh
                          });
                          var xh = Bh(8465),
                            Vh = Bh(19);
                          const kh = .25,
                            Oh = .85,
                            vh = .02,
                            Zh = .01;

                          function Rh(hh, bh, Bh, xh, Vh, kh, vh) {
                            const {
                              waveform: Zh,
                              pitchHz: Rh,
                              attackMs: nh,
                              releaseMs: oh,
                              lowpassHz: Wh
                            } = Bh, Th = Vh + xh.durationMs / 1e3, Hh = Rh * 2 ** (xh.semitones / 12), th = hh.createOscillator();
                            th.type = Zh, th.frequency.setValueAtTime(Hh, Vh), th.frequency.exponentialRampToValueAtTime(Hh * 2 ** (xh.glideSemitones / 12), Th);
                            const fh = Vh + Math.min(nh, xh.durationMs) / 1e3,
                              Xh = hh.createGain();
                            Xh.gain.setValueAtTime(0, Vh), Xh.gain.linearRampToValueAtTime(kh, fh), Xh.gain.linearRampToValueAtTime(kh * Oh, Math.max(fh, Th - oh / 1e3)), Xh.gain.linearRampToValueAtTime(0, Th);
                            const Kh = [th];
                            if (null !== Wh) {
                              const bh = hh.createBiquadFilter();
                              bh.type = "lowpass", bh.frequency.value = Wh, Kh.push(bh)
                            }
                            Kh.push(Xh, bh);
                            for (let Oh = 1; Oh < Kh.length; Oh++) Kh[Oh - 1].connect(Kh[Oh]);
                            return th.onended = () => {
                              for (const hh of Kh.slice(0, -1)) hh.disconnect();
                              vh()
                            }, th.start(Vh), th.stop(Th), th
                          }

                          function nh(hh, bh, Bh, xh, Vh, Oh) {
                            if (0 === xh.length) return Oh(), () => {};
                            const nh = kh * Bh.volume * Vh,
                              oh = hh.createGain();
                            oh.connect(bh);
                            const Wh = hh.currentTime + vh,
                              Th = new Set;
                            for (const kh of xh) {
                              const bh = Rh(hh, oh, Bh, kh, Wh + kh.atMs / 1e3, nh * kh.level, (() => {
                                Th.delete(bh), 0 === Th.size && (oh.disconnect(), Oh())
                              }));
                              Th.add(bh)
                            }
                            return () => {
                              const bh = hh.currentTime;
                              oh.gain.setTargetAtTime(0, bh, Zh);
                              for (const hh of Th) try {
                                hh.stop(bh + 5 * Zh)
                              } catch {}
                            }
                          }

                          function oh(hh, bh) {
                            var Bh;
                            const kh = xh.Howler.ctx,
                              Oh = xh.Howler.masterGain;
                            if (!kh || !Oh || !Vh.d.get("soundOnFromAd")) return () => {};
                            const vh = xh.Howler;
                            return null === (Bh = vh._autoResume) || void 0 === Bh || Bh.call(vh), nh(kh, Oh, hh, bh, Vh.d.get("soundVolume"), (() => {
                              var hh;
                              null === (hh = vh._autoSuspend) || void 0 === hh || hh.call(vh)
                            }))
                          }
                        }, 8420: (hh, bh, Bh) => {
                          Bh.d(bh, {
                            e: () => vh,
                            h: () => Vh,
                            i: () => Zh,
                            l: () => Oh,
                            n: () => kh
                          });
                          var xh = Bh(2057);
                          const Vh = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            kh = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            Oh = `${xh.k} lists every page of the Bloxd Code API docs.`;

                          function vh(hh, bh) {
                            return `${hh.url}${encodeURIComponent(bh.toWellFormed())}`
                          }

                          function Zh(hh) {
                            const bh = vh(Vh, hh);
                            return bh.length <= 3e4 ? {
                              url: bh,
                              sendsPrompt: !0
                            } : {
                              url: new URL(Vh.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 8428: (hh, bh, Bh) => {
                          function xh(hh) {
                            return `#${[0,1,2].map((bh=>Math.round(Math.min(255,Math.max(0,hh[bh]))).toString(16).padStart(2,"0"))).join("")}`
                          }

                          function Vh(hh) {
                            return [parseInt(hh.slice(1, 3), 16), parseInt(hh.slice(3, 5), 16), parseInt(hh.slice(5, 7), 16)]
                          }
                          Bh.d(bh, {
                            e: () => Vh,
                            f: () => xh
                          })
                        }, 8465: (hh, bh, Bh) => {
                          Bh.r(bh), Bh.d(bh, {
                            Howl: () => Vh.Howl,
                            Howler: () => Vh.Howler,
                            howlerOutput: () => Zh,
                            howlerResumed: () => ih,
                            musicOutput: () => wh,
                            readyAudioContext: () => Qh,
                            resumeHowler: () => Ch,
                            whenAudioOutput: () => fh
                          });
                          var xh, Vh = Bh(8467),
                            kh = Bh(1123),
                            Oh = Bh(7675);
                          const vh = Vh.Howler,
                            Zh = vh;

                          function Rh() {
                            var hh, bh;
                            if (vh.ctx || !vh.usingWebAudio || "undefined" === typeof AudioContext || !(0, Oh.g)()) return;
                            const Bh = navigator.audioSession;
                            let xh;
                            "auto" === (null === Bh || void 0 === Bh ? void 0 : Bh.type) && (Bh.type = "ambient");
                            try {
                              xh = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const Vh = xh.createGain();
                            Vh.gain.setValueAtTime(vh._muted ? 0 : null !== (hh = vh._volume) && void 0 !== hh ? hh : 1, xh.currentTime), Vh.connect(xh.destination), vh.ctx = xh, vh.masterGain = Vh, null === (bh = vh._setup) || void 0 === bh || bh.call(vh)
                          }
                          vh._mobileUnloaded = !0;
                          const nh = vh.volume.bind(Vh.Howler);
                          vh.volume = function() {
                            return Rh(), nh(...arguments)
                          };
                          const oh = vh.mute.bind(Vh.Howler);
                          vh.mute = hh => (Rh(), oh(hh));
                          const Wh = Vh.Howl.prototype,
                            Th = Wh.init;
                          Wh.init = function(hh) {
                            return Rh(), Th.call(this, hh)
                          };
                          let Hh = [];
                          const th = vh._setup;

                          function fh(hh) {
                            vh.ctx && vh.masterGain ? hh() : Hh.push(hh)
                          }

                          function Xh() {
                            for (; vh._html5AudioPool.length < vh.html5PoolSize;) {
                              const hh = new Audio;
                              hh._unlocked = !0, vh._releaseHtml5Audio(hh)
                            }
                            for (const bh of vh._howls)
                              if (!bh._webAudio)
                                for (const Bh of bh._getSoundIds()) {
                                  var hh;
                                  const xh = null === (hh = bh._soundById(Bh)) || void 0 === hh ? void 0 : hh._node;
                                  xh && !xh._unlocked && (xh._unlocked = !0, xh.load())
                                }
                          }
                          vh._setup = function() {
                            if (null === th || void 0 === th || th.call(this), vh.ctx && vh.masterGain && Hh.length > 0) {
                              const bh = Hh;
                              Hh = [];
                              for (const Bh of bh) try {
                                Bh()
                              } catch (hh) {
                                console.error("Audio output waiter failed", hh)
                              }
                            }
                          }, (0, Oh.g)() && (vh._unlockAudio = () => {
                            const hh = vh.ctx;
                            if (vh._audioUnlocked || !hh) return;
                            vh.autoUnlock = !1;
                            const bh = hh.createBuffer(1, 1, 22050);
                            vh._scratchBuffer = bh;
                            const Bh = new AbortController;
                            let xh = "afterPaint";
                            const Vh = () => {
                                var xh;
                                if (vh._audioUnlocked) return;
                                null === (xh = vh._autoResume) || void 0 === xh || xh.call(vh);
                                const Vh = hh.createBufferSource();
                                Vh.buffer = bh, Vh.connect(hh.destination), Vh.start(0), hh.resume().catch((() => {})), Vh.onended = () => {
                                  Vh.disconnect(0), vh._audioUnlocked = !0, Bh.abort();
                                  for (const hh of vh._howls) hh._emit("unlock")
                                }
                              },
                              Zh = () => {
                                Xh(), Vh()
                              },
                              Rh = bh => {
                                if (Xh(), "inTap" === xh) {
                                  if ("running" === hh.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Vh()
                                } else "afterPaint" === xh && (xh = "queued", (0, kh.c)(bh.timeStamp, (() => {
                                  xh = "inTap", Vh()
                                })))
                              };
                            for (const kh of ["touchstart", "touchend"]) document.addEventListener(kh, Zh, {
                              capture: !0,
                              signal: Bh.signal
                            });
                            for (const kh of Oh.b) document.addEventListener(kh, Rh, {
                              capture: !0,
                              signal: Bh.signal
                            })
                          });
                          let Kh = 0;
                          const mh = null === (xh = vh._autoSuspend) || void 0 === xh ? void 0 : xh.bind(Vh.Howler);

                          function wh() {
                            Qh();
                            const {
                              ctx: hh,
                              masterGain: bh
                            } = vh;
                            return hh && bh ? {
                              ctx: hh,
                              destination: bh,
                              holdAwake: hh => {
                                var bh, Bh;
                                (Kh += hh ? 1 : -1, hh) ? null === (bh = vh._autoResume) || void 0 === bh || bh.call(vh): null === (Bh = vh._autoSuspend) || void 0 === Bh || Bh.call(vh)
                              },
                              sleep: () => {
                                var bh;
                                if (Kh > 0 || "suspending" === vh.state || "running" !== hh.state) return;
                                lh(), null === (bh = vh._autoSuspend) || void 0 === bh || bh.call(vh);
                                const Bh = vh._suspendTimer;
                                if (null === Bh || void 0 === Bh) return;
                                clearTimeout(Bh), vh._suspendTimer = null, vh.state = "suspending";
                                const xh = () => {
                                  var hh, bh;
                                  (vh.state = "suspended", vh._resumeAfterSuspend) && (delete vh._resumeAfterSuspend, null === (hh = vh._autoResume) || void 0 === hh || hh.call(vh), null === (bh = vh._autoSuspend) || void 0 === bh || bh.call(vh))
                                };
                                hh.suspend().then(xh, xh)
                              },
                              wake: Ch
                            } : null
                          }

                          function lh() {
                            vh._suspendTimer && (clearTimeout(vh._suspendTimer), vh._suspendTimer = null)
                          }

                          function Ch() {
                            const hh = vh.ctx;
                            if (hh && "running" !== hh.state) {
                              if ("suspending" === vh.state) return vh._resumeAfterSuspend = !0, void hh.resume().catch((() => {}));
                              lh(), hh.resume().then(Yh, (() => {}))
                            }
                          }

                          function ih() {
                            "suspending" !== vh.state ? Yh() : vh._resumeAfterSuspend = !0
                          }

                          function Yh() {
                            var hh;
                            vh.state = "running";
                            for (const bh of vh._howls) bh._emit("resume");
                            null === (hh = vh._autoSuspend) || void 0 === hh || hh.call(vh)
                          }

                          function Qh() {
                            var hh;
                            (vh.volume(), vh.ctx && vh.autoUnlock) && (null === (hh = vh._unlockAudio) || void 0 === hh || hh.call(vh))
                          }
                          mh && (vh._autoSuspend = () => Kh > 0 ? Vh.Howler : mh()), Promise.all([Bh.e(265), Bh.e(264)]).then((() => Bh(14119))).catch((hh => {
                            console.error("Button click sound failed to load", hh)
                          }))
                        }, 8393: (hh, bh, Bh) => {
                          Bh.d(bh, {
                            $: () => nb,
                            B: () => Kh,
                            Cb: () => jh,
                            Cc: () => qh,
                            D: () => Xh,
                            Eb: () => Gh,
                            Ec: () => zh,
                            F: () => Sh,
                            G: () => vb,
                            Hc: () => kb,
                            Ib: () => yh,
                            Ic: () => Vh,
                            J: () => Hh,
                            K: () => sh,
                            Kb: () => eh,
                            Lb: () => Ph,
                            M: () => Ob,
                            Mc: () => Rb,
                            N: () => fh,
                            Ob: () => Vb,
                            Q: () => Fh,
                            R: () => gh,
                            Rb: () => Bb,
                            Ub: () => uh,
                            V: () => Oh,
                            W: () => vh,
                            Wb: () => rh,
                            Y: () => xh,
                            Z: () => kh,
                            Zb: () => Mh,
                            _: () => ah,
                            bc: () => Uh,
                            cb: () => Wh,
                            d: () => Yh,
                            eb: () => Th,
                            ec: () => ph,
                            fb: () => oh,
                            g: () => ih,
                            ic: () => dh,
                            jb: () => nh,
                            k: () => lh,
                            l: () => Ch,
                            lb: () => Zh,
                            mc: () => Dh,
                            n: () => mh,
                            nc: () => ch,
                            o: () => wh,
                            pb: () => Nh,
                            pc: () => Ah,
                            q: () => th,
                            t: () => Jh,
                            tb: () => Rh,
                            tc: () => xb,
                            v: () => Ih,
                            vb: () => Lh,
                            wc: () => Eh,
                            xc: () => hb,
                            y: () => Zb,
                            yb: () => Qh,
                            yc: () => bb
                          });
                          const xh = 42,
                            Vh = 33.333333333333336,
                            kh = {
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
                            Oh = {
                              NotYet: 0,
                              Drawn: 1,
                              Backstop: 2,
                              HeldBackstop: 3
                            },
                            vh = {
                              NotDrawn: 0,
                              Drawn: 1,
                              Paced: 2
                            },
                            Zh = {
                              Refused: 0,
                              Drawn: 1,
                              Paced: 2,
                              NotDrawn: 3
                            },
                            Rh = {
                              AheadMask: 15,
                              Defaulted: 128,
                              LagsShift: 8,
                              CountMask: 4095
                            },
                            nh = {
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
                            oh = {
                              PlayerBound: 32,
                              JoinPreload: 64,
                              ProgramsAlone: 4096
                            },
                            Wh = 22,
                            Th = {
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
                            Hh = {
                              Look: 0,
                              Remesh: 1,
                              CameraSet: 2,
                              Break: 3
                            },
                            th = {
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
                            fh = {
                              Default: 0,
                              Cell: 1,
                              Area: 2,
                              Type: 3
                            },
                            Xh = {
                              Length: 1,
                              NotFinite: 2,
                              ZeroDirection: 3,
                              OutOfRange: 4,
                              UnknownKind: 5
                            },
                            Kh = {
                              SetCamDir: 1,
                              SetCameraZoom: 2,
                              PlayerZoom: 3,
                              ForcedDirection: 4,
                              ScriptedPose: 449
                            },
                            mh = {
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
                            wh = {
                              LabLow: 0,
                              Default: 1,
                              High: 2,
                              LowPack: 3,
                              Phone: 4,
                              PhoneLowPack: 5
                            },
                            lh = {
                              LowPack: 0,
                              Phone: 0,
                              PhoneLowPack: 0
                            },
                            Ch = 16,
                            ih = 524288,
                            Yh = 1048576,
                            Qh = 8,
                            Lh = 1,
                            ph = {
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
                            dh = {
                              Empty: 1,
                              OldGeneration: 2,
                              Waiting: 4,
                              KeptLast: 8
                            },
                            Ih = 6,
                            Jh = 1,
                            Sh = {
                              SetCamDir: 0,
                              Forced: 1,
                              ScriptedTake: 2,
                              ScriptedPose: 3,
                              ScriptedRelease: 4
                            },
                            ah = {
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
                            Nh = {
                              Frame: 1,
                              Open: 2,
                              Close: 3
                            },
                            gh = {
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
                            Fh = {
                              EntityInfo: 1,
                              EntityTable: 2,
                              CoreErrors: 4,
                              Other: 8,
                              NetSession: 16,
                              ItemsUi: 32,
                              PlayerHud: 64,
                              GameCalls: 128
                            },
                            sh = 4,
                            qh = 4,
                            zh = 65535,
                            ch = {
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
                            Dh = {
                              Busy: 0,
                              Range: 1,
                              OtherBody: 2,
                              TooLarge: 3,
                              Corrupt: 4,
                              Ended: 5
                            },
                            jh = 88,
                            eh = 0,
                            Gh = 24,
                            yh = 48,
                            Ph = 80,
                            rh = {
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
                            Uh = {
                              ToggleRecording: 0,
                              SaveClip: 1,
                              ViewerOpened: 2,
                              ViewerClosed: 3
                            },
                            Ah = {
                              Clip: 0,
                              Recording: 1,
                              Edited: 2
                            },
                            Mh = {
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
                            Eh = {
                              Cleared: 0,
                              Text: 1,
                              Int: 2,
                              Double: 3
                            },
                            uh = 65535,
                            hb = {
                              FlyingText: 1,
                              PlayerKilled: 2,
                              Killfeed: 3
                            },
                            bb = {
                              None: 0,
                              Paused: 1,
                              Playing: 2,
                              Cropping: 3,
                              Loading: 4
                            },
                            Bb = 2,
                            xb = {
                              UiText: 0,
                              Environment: 6,
                              Hud: 12,
                              Count: 19
                            },
                            Vb = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
                            kb = {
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
                            Ob = {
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
                            vb = {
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
                            Zb = 8,
                            Rb = {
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
                            nb = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
                        }, 8378: (hh, bh, Bh) => {
                          Bh.d(bh, {
                            B: () => vh,
                            C: () => Qh,
                            d: () => Yh,
                            g: () => wh,
                            h: () => Jh,
                            i: () => Ih,
                            l: () => Xh,
                            n: () => Ch,
                            o: () => mh,
                            p: () => lh,
                            r: () => Lh,
                            u: () => ph,
                            v: () => dh,
                            y: () => Kh,
                            z: () => Oh
                          });
                          var xh = Bh(8387);
                          const Vh = {
                            lockPointer: () => !1,
                            unlockPointer: () => {},
                            leaveGame: () => {}
                          };
                          let kh = Vh;

                          function Oh(hh) {
                            kh = null !== hh && void 0 !== hh ? hh : Vh
                          }

                          function vh() {
                            return kh
                          }
                          const Zh = new Set,
                            Rh = new Set;
                          let nh = -1;
                          const oh = new Set,
                            Wh = new Set;
                          let Th = 0,
                            Hh = 0;
                          const th = new Set,
                            fh = new Set;

                          function Xh(hh) {
                            return Zh.add(hh), () => {
                              Zh.delete(hh)
                            }
                          }

                          function Kh(hh, bh) {
                            for (const xh of Zh) try {
                              xh(hh)
                            } catch (Bh) {
                              bh(Bh)
                            }
                          }

                          function mh(hh) {
                            return Rh.add(hh), () => {
                              Rh.delete(hh)
                            }
                          }

                          function wh(hh, bh) {
                            const Bh = nh < 0 ? 0 : hh - nh;
                            nh = hh;
                            for (const Vh of Rh) try {
                              Vh(Bh)
                            } catch (xh) {
                              bh(xh)
                            }
                          }

                          function lh(hh) {
                            return oh.add(hh), () => {
                              oh.delete(hh)
                            }
                          }

                          function Ch(hh) {
                            return Wh.add(hh), () => {
                              Wh.delete(hh)
                            }
                          }
                          let ih = 0;

                          function Yh(hh) {
                            ih += hh
                          }

                          function Qh() {
                            const hh = ih;
                            return ih = 0, hh
                          }

                          function Lh(hh) {
                            return th.add(hh), () => {
                              th.delete(hh)
                            }
                          }

                          function ph(hh) {
                            return fh.add(hh), () => {
                              fh.delete(hh)
                            }
                          }

                          function dh() {
                            Th = 0, Hh = 0, nh = -1
                          }

                          function Ih(hh, bh) {
                            if ("paced" === hh) return Hh += bh, null;
                            if ("drawn" !== hh && "skipped" !== hh) return null;
                            const Bh = bh + Hh;
                            return Hh = 0, Bh
                          }

                          function Jh(hh, bh, Bh, Vh) {
                            const kh = (0, xh.k)(bh),
                              Oh = hh > 0 ? performance.now() : 0;
                            for (let xh = 0; xh < hh; xh++)
                              for (const hh of th) try {
                                hh()
                              } catch (vh) {
                                Vh(vh)
                              }
                            if (hh > 0 && Yh(performance.now() - Oh), null !== Bh) {
                              for (const hh of oh) try {
                                hh(Bh)
                              } catch (vh) {
                                Vh(vh)
                              }
                              Th += Bh
                            }
                            if ("drawn" === bh) {
                              const hh = Th;
                              Th = 0;
                              for (const bh of Wh) try {
                                bh(hh)
                              } catch (vh) {
                                Vh(vh)
                              }
                            }
                            for (const xh of fh) try {
                              xh(hh, kh)
                            } catch (vh) {
                              Vh(vh)
                            }
                          }
                        }, 8399: (hh, bh, Bh) => {
                          Bh.d(bh, {
                            e: () => Zh,
                            f: () => kh,
                            i: () => vh
                          });
                          var xh = Bh(4835),
                            Vh = Bh(8408);

                          function kh(hh) {
                            let {
                              action: bh,
                              flags: Bh
                            } = hh;
                            return "mid-fire" === bh && 0 !== (Bh & xh.b.AltLeftClick)
                          }
                          const Oh = new Set;

                          function vh(hh) {
                            return Oh.add(hh), () => {
                              Oh.delete(hh)
                            }
                          }

                          function Zh(hh) {
                            const bh = Vh.b[255 & hh];
                            if (void 0 === bh) return;
                            const Bh = hh >>> 8 & 255,
                              kh = {
                                action: bh,
                                down: 0 !== (Bh & xh.b.Down),
                                flags: Bh,
                                press: hh >>> 16
                              };
                            for (const xh of Oh) xh(kh)
                          }
                        }, 8408: (hh, bh, Bh) => {
                          Bh.d(bh, {
                            b: () => Vh,
                            e: () => kh,
                            h: () => Oh,
                            k: () => xh,
                            m: () => vh
                          });
                          const xh = {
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
                            Vh = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
                            kh = {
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
                            Oh = {
                              jump: [188],
                              crouch: [189],
                              SwapCameraZoom: [190],
                              Zoom: [191],
                              "primary-fire": [195],
                              "alt-fire": [196]
                            },
                            vh = [16]
                        }, 8185: (hh, bh, Bh) => {
                          Bh.d(bh, {
                            b: () => vh,
                            c: () => Oh,
                            e: () => Rh
                          });
                          var xh = Bh(4835),
                            Vh = Bh(4843);
                          const kh = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

                          function Oh(hh) {
                            return hh instanceof HTMLElement && (!!(hh.isContentEditable || hh instanceof HTMLTextAreaElement || hh instanceof HTMLSelectElement) || hh instanceof HTMLInputElement && !kh.has(hh.type))
                          }

                          function vh(hh) {
                            let bh = null;
                            const Bh = Bh => {
                                const Vh = Oh(Bh);
                                Vh !== bh && (bh = Vh, hh(xh.j.UiCapture, xh.z.Keyboard, 0, 0, Vh ? xh.z.Keyboard : 0))
                              },
                              Vh = hh => {
                                Bh(hh.target)
                              },
                              kh = hh => {
                                Bh(hh.relatedTarget)
                              },
                              vh = () => {
                                Bh(document.activeElement)
                              },
                              Zh = {
                                capture: !0,
                                passive: !0
                              };
                            return document.addEventListener("focusin", Vh, Zh), document.addEventListener("focusout", kh, Zh), document.addEventListener("keydown", vh, Zh), Bh(document.activeElement), () => {
                              document.removeEventListener("focusin", Vh, Zh), document.removeEventListener("focusout", kh, Zh), document.removeEventListener("keydown", vh, Zh)
                            }
                          }
                          const Zh = new Map;

                          function Rh(hh, bh) {
                            var Bh;
                            let xh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
                            Zh.set(xh, (null !== (Bh = Zh.get(xh)) && void 0 !== Bh ? Bh : 0) & ~hh | bh & hh);
                            let kh = 0;
                            for (const Vh of Zh.values()) kh |= Vh;
                            return (0, Vh.E)(hh, kh & hh)
                          }
                        }, 8471: (hh, bh, Bh) => {
                          function xh(hh) {
                            return {
                              notAfter: hh
                            }
                          }
                          Bh.d(bh, {
                            e: () => Zh,
                            i: () => Rh,
                            k: () => vh,
                            n: () => xh,
                            o: () => Vh,
                            q: () => kh,
                            s: () => Oh,
                            v: () => nh,
                            z: () => oh
                          });
                          const Vh = xh("\\w$."),
                            kh = xh("\\w.,");

                          function Oh(hh) {
                            return bh => Zh(bh, hh)
                          }

                          function vh(hh) {
                            return bh => !hh.test(bh.input.slice(0, bh.index))
                          }

                          function Zh(hh, bh) {
                            return hh.index > 0 && new RegExp(`[${bh}]`).test(hh.input[hh.index - 1])
                          }

                          function Rh(hh, bh, Bh) {
                            return function(hh) {
                              return void 0 !== hh && "function" !== typeof hh
                            }(Bh) ? function(hh, bh, Bh) {
                              const xh = bh.flags.replace(/[gy]/g, ""),
                                Vh = new RegExp(`[^${Bh}](?:${bh.source})`, `${xh}g`),
                                kh = [],
                                Oh = Bh => {
                                  const xh = Bh.index + Bh[0].length;
                                  return ("" === Bh[0] ? Wh(hh, bh, xh) : xh) - 1
                                },
                                vh = new RegExp(`(?:${bh.source})`, `${xh}y`).exec(hh);
                              if (vh) {
                                if (kh.push(vh), !bh.global) return kh;
                                Vh.lastIndex = Oh(vh)
                              }
                              for (let Zh = Vh.exec(hh); Zh; Zh = Vh.exec(hh)) {
                                const Bh = Wh(hh, bh, Zh.index) - Zh.index;
                                if (Zh[0] = Zh[0].slice(Bh), Zh.index += Bh, kh.push(Zh), !bh.global) break;
                                Vh.lastIndex = Oh(Zh)
                              }
                              return kh
                            }(hh, bh, Bh.notAfter) : function(hh, bh, Bh) {
                              const xh = new RegExp(bh.source, `${bh.flags.replace(/[gy]/g,"")}g`),
                                Vh = [];
                              for (let kh = xh.exec(hh); kh; kh = xh.exec(hh))
                                if (!Bh || Bh(kh)) {
                                  if (Vh.push(kh), !bh.global) break;
                                  "" === kh[0] && (xh.lastIndex = Wh(hh, bh, xh.lastIndex))
                                } else xh.lastIndex = Wh(hh, bh, kh.index);
                              return Vh
                            }(hh, bh, Bh)
                          }

                          function nh(hh, bh, Bh, xh) {
                            let Vh = "",
                              kh = 0;
                            for (const Oh of Rh(hh, bh, Bh)) Vh += hh.slice(kh, Oh.index) + xh(Oh), kh = Oh.index + Oh[0].length;
                            return Vh + hh.slice(kh)
                          }

                          function oh(hh, bh, Bh) {
                            const xh = [];
                            let Vh = 0;
                            for (const kh of Rh(hh, bh, Bh)) xh.push(hh.slice(Vh, kh.index)), Vh = kh.index + kh[0].length;
                            return [...xh, hh.slice(Vh)]
                          }

                          function Wh(hh, bh, Bh) {
                            var xh;
                            return Bh + (bh.unicode && (null !== (xh = hh.codePointAt(Bh)) && void 0 !== xh ? xh : 0) > 65535 ? 2 : 1)
                          }
                        }, 8430: (hh, bh, Bh) => {
                          Bh.d(bh, {
                            e: () => xh
                          });
                          const xh = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
                        }, 8333: hh => {
                          hh.exports = "// The Bloxd shader pack API, apiVersion 5. Read-only, prepended to all packs.\n\n// Engine-defined only. Can be checked with #ifdef/#ifndef BLOXD_* ... #endif.\n#define BLOXD_STRICT      // Defined in strict games, which enforce visibility.\n#define BLOXD_ALPHA       // Defined for liquids and non-strict games.\n#define BLOXD_SCENE_DEPTH // Defined for liquids, enabling bloxdOpaqueBehind().\n\nconst bloxdPi: f32 = 3.1415926535898;\nconst bloxdTau: f32 = 6.2831853071796;\n\n// Blocks along each side of a chunk.\nconst bloxdChunkSize: i32 = 32;\n\n// These functions return the same value for the entire frame.\n\n// The camera's render position.\nfn bloxdEyePosition() -> vec3f { ... }\n\n// Integer distance, in blocks: render position + this offset = world position.\n// Changes as the player travels, so render positions stay close to 0,0,0.\n// See bloxdWorldPosition for one way to use it.\nfn bloxdRenderOffset() -> vec3i { ... }\n\n// The unit vector towards the sun, in world orientation; 0 when there's no sun.\n// It's below the horizon (y < 0) at night. The moon is always opposite it.\nfn bloxdSunDirection() -> vec3f { ... }\n\n// The unit vector pointing away from bloxdShadow's light, in world orientation.\n// From the sun by day (or skybox), and the moon by night. Never points upwards.\nfn bloxdShadowDirection() -> vec3f { ... }\n\n// Seconds since the page loaded. As an f32, it has sub-millisecond precision\n// for the first 4.5 hours. Get a recurring timer using bloxdSeconds() % period.\nfn bloxdSeconds() -> f32 { ... }\n\n// Whether block and sky lighting is on. When it's off, BloxdLightIn's\n// blockLight and heldLight are 0, and its skyLight and light colours are 1.\nfn bloxdLit() -> bool { ... }\n\n// What kind of block, item or lifeform a face is. Any number of flags may be\n// set, possibly even none. For example, sandstone is sand and rock.\nstruct BloxdFlags {\n    opaque: bool,     // Opaque blocks, i.e. full cubes with no gaps or holes.\n    emissive: bool,   // Blocks that emit light, e.g. lava and glowing ores.\n    vegetation: bool, // Leaves, grass blocks and leafy plants, e.g. tall grass.\n    dirt: bool,       // Soil, grass blocks included. Rocky Dirt is rock too.\n    sand: bool,       // Sand, Red Sand and every sandstone, which is rock too.\n    rock: bool,       // Stone variants, and more, e.g. gravel, ores and magma.\n\n    // Drawn as block models, so never part of terrain or flagged as opaque.\n    slab: bool,       // Half blocks.\n    stairs: bool,     // Stairs and corner stairs.\n    flat: bool,       // Planes, e.g. tall grass, flowers, crops and cobwebs.\n\n    placed: bool,     // Blocks placed as part of chunks. Not items or vehicles.\n    held: bool,       // Items in a hand, in first or third person.\n    dropped: bool,    // Dropped items, on the ground, on a belt or in a pipe.\n    thrown: bool,     // Items in flight, e.g. snowballs, arrows and rockets.\n\n    lifeform: bool,   // Players, mobs and NPCs. Includes armour and cosmetics.\n\n    flowing: bool,    // Flowing or falling water and lava.\n}\n\n// Convert a render position to a world position, with possible f32 inaccuracy.\nfn bloxdWorldPosition(position: vec3f) -> vec3f {\n    return position + vec3f(bloxdRenderOffset());\n}\n\n// Smooth value noise: 4 independent channels, each 0-1, equal to\n// bloxdValueNoise2dLattice at integer coordinates. Repeats every 256 in x and\n// y. It blends in 1/256 steps, so stretching a small range of it shows bands.\nfn bloxdValueNoise2d(p: vec2f) -> vec4f { ... }\n\n// Random values at integer coordinates, the same in every frame and program:\n// 4 independent channels, each 0-1 in 256 levels. Repeats every 256 in x and\n// y. A cheap hash, e.g. a random value per block.\nfn bloxdValueNoise2dLattice(point: vec2i) -> vec4f { ... }\n\n// Smooth value noise in 3D: 4 independent channels, each 0-1. Repeats every\n// 256 along x, y and z, though slanted cuts and volumes wider than about 43\n// can show shifted copies, as can a 2D picture with time as z.\nfn bloxdValueNoise3d(p: vec3f) -> vec4f {\n    let z = floor(p.z);\n    let t = p.z - z;\n    let shift = vec2f(37.0, 81.0);\n    // Integer shifts wrapped to 0-255, exact for |z| < 65536.\n    let low = fract(z * shift / 256.0) * 256.0;\n    let high = fract((z + 1.0) * shift / 256.0) * 256.0;\n    let blend = t * t * (3.0 - 2.0 * t);\n    let lower = bloxdValueNoise2d(p.xy + low);\n    let upper = bloxdValueNoise2d(p.xy + high);\n    return mix(lower, upper, blend);\n}\n\n// bloxdValueNoise2d(p).x and its slope, as (value, d/dx, d/dy), in one read,\n// e.g. for a surface's tilt. Its value is within 2/255 of bloxdValueNoise2d's,\n// without its 1/256 steps. d/dx is 0 at integer x, and d/dy at integer y.\nfn bloxdValueNoise2dSlope(p: vec2f) -> vec3f { ... }\n\n// Smooth gradient noise (simplex): one channel, 0-1, centred on 0.5 and\n// mostly within 0.2-0.8. Repeats every 209 along three slanted directions.\nfn bloxdGradientNoise2d(p: vec2f) -> f32 {\n    let s = floor(p + dot(p, vec2f(0.366025403784439)));\n    let x0 = p - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    let g0 = bloxdValueNoise2dLattice(c).xy * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(c + vec2i(i1)).xy * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(c + 1).xy * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let n = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 2D that tiles every period (both > 0): 2\n// independent channels, each 0-1, centred on 0.5, with features about 0.7\n// across, stretched to fit whole grid cells into each period. Periods up to\n// 100 each way don't repeat within. For periods 1-64, seeds at least twice\n// the larger period apart (mod 256) give unrelated noise; closer ones can\n// give shifted copies.\nfn bloxdGradientNoise2dPeriodic(p: vec2f, period: vec2f, seed: vec2i) -> vec2f {\n    let steps = max(round(period * vec2f(1.2247449, 0.70710678)), vec2f(1.0));\n    // Wrapped to one period first, so far out only this division rounds.\n    let r = p / period;\n    let ab = (r - floor(r)) * steps * vec2f(0.577350269189626, 1.0);\n    let q = vec2f(ab.x + ab.y, ab.x - ab.y);\n    let s = floor(q + dot(q, vec2f(0.366025403784439)));\n    let x0 = q - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    // Corners wrap to the period as i + j and i - j do: the first by its\n    // remainder, the others 0-2 steps on along i + j and -1-1 along i - j.\n    let wrap = vec2i(steps);\n    let span = 2 * wrap;\n    let m = (vec2i(c.x + c.y, c.x - c.y) + wrap) % span;\n    let first = select(m, m + span, m < vec2i(0)) - wrap;\n    var u = first.x + vec3i(0, 1, 2);\n    var v = first.y + vec3i(0, i32(i1.x) - i32(i1.y), 0);\n    u = select(u, u - span.x, u >= vec3i(wrap.x));\n    v = select(v, v - span.y, v >= vec3i(wrap.y));\n    v = select(v, v + span.y, v < vec3i(-wrap.y));\n    // u + v is even, so the shifts halve exactly.\n    let tx = ((u + v) >> vec3u(1u)) + seed.x;\n    let ty = ((u - v) >> vec3u(1u)) + seed.y;\n    let g0 = bloxdValueNoise2dLattice(vec2i(tx.x, ty.x)) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(vec2i(tx.y, ty.y)) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(vec2i(tx.z, ty.z)) * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let nx = vec3f(dot(g0.xy, x0), dot(g1.xy, x1), dot(g2.xy, x2));\n    let ny = vec3f(dot(g0.zw, x0), dot(g1.zw, x1), dot(g2.zw, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * vec2f(dot(w * w, nx), dot(w * w, ny)));\n}\n\n// Smooth gradient noise (simplex) in 3D: one channel, 0-1, centred on 0.5\n// and mostly within 0.25-0.75; 0.5 at its grid's corners, e.g. at integer\n// coordinates that sum to a multiple of 3. Repeats along slanted directions,\n// the shortest about 34; a plane of constant z only every 362.\nfn bloxdGradientNoise3d(p: vec3f) -> f32 {\n    let s = floor(p + dot(p, vec3f(1.0 / 3.0)));\n    let x0 = p - s + dot(s, vec3f(1.0 / 6.0));\n    // One strict test, so ties (as at every integer p) step along x, then y.\n    let e = vec3f(step(x0.yz, x0.xy), select(0.0, 1.0, x0.z > x0.x));\n    let i1 = e * (1.0 - e.zxy);\n    let i2 = 1.0 - e.zxy * (1.0 - e);\n    let x1 = x0 - i1 + 1.0 / 6.0;\n    let x2 = x0 - i2 + 1.0 / 3.0;\n    let x3 = x0 - 0.5;\n    let k = vec2i(15, 109);\n    let c = vec3i(s);\n    let a = c.xy + c.z * k;\n    let o1 = vec3i(i1);\n    let o2 = vec3i(i2);\n    let g0 = bloxdValueNoise2dLattice(a).xyz * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1.xy + o1.z * k).xyz * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2.xy + o2.z * k).xyz * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + 1 + k).xyz * 2.0 - 1.0;\n    let d = vec4f(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3));\n    let n = vec4f(dot(g0, x0), dot(g1, x1), dot(g2, x2), dot(g3, x3));\n    var w = max(0.5 - d, vec4f(0.0));\n    w = w * w;\n    return saturate(0.5 + 33.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 4D: one channel, 0-1, centred on 0.5\n// and mostly within 0.3-0.7. Repeats along slanted directions, the shortest\n// about 14; a 3D cut of constant w only every 362. E.g. for seamless 2D loops,\n// with time on a circle in z and w.\nfn bloxdGradientNoise4d(p: vec4f) -> f32 {\n    let s = floor(p + dot(p, vec4f(0.309016994374947)));\n    let x0 = p - s + dot(s, vec4f(0.138196601125011));\n    // Each axis's rank by offset: corners step along the largest first.\n    let isX = step(x0.yzw, x0.xxx);\n    let isYZ = step(x0.zww, x0.yyz);\n    let rank = vec4f(isX.x + isX.y + isX.z, 1.0 - isX.x + isYZ.x + isYZ.y,\n        2.0 - isX.y - isYZ.x + isYZ.z, 3.0 - isX.z - isYZ.y - isYZ.z);\n    let i1 = saturate(rank - 2.0);\n    let i2 = saturate(rank - 1.0);\n    let i3 = saturate(rank);\n    let x1 = x0 - i1 + 0.138196601125011;\n    let x2 = x0 - i2 + 0.276393202250021;\n    let x3 = x0 - i3 + 0.414589803375032;\n    let x4 = x0 - 0.447213595499958;\n    let kz = vec2i(15, 109);\n    let kw = vec2i(195, 223);\n    let c = vec4i(s);\n    let a = c.xy + c.z * kz + c.w * kw;\n    let j1 = vec4i(i1);\n    let j2 = vec4i(i2);\n    let j3 = vec4i(i3);\n    let o1 = j1.xy + j1.z * kz + j1.w * kw;\n    let o2 = j2.xy + j2.z * kz + j2.w * kw;\n    let o3 = j3.xy + j3.z * kz + j3.w * kw;\n    let g0 = bloxdValueNoise2dLattice(a) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2) * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + o3) * 2.0 - 1.0;\n    let g4 = bloxdValueNoise2dLattice(a + 1 + kz + kw) * 2.0 - 1.0;\n    let d0 = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let d1 = vec2f(dot(x3, x3), dot(x4, x4));\n    let n0 = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    let n1 = vec2f(dot(g3, x3), dot(g4, x4));\n    var w0 = max(0.5 - d0, vec3f(0.0));\n    var w1 = max(0.5 - d1, vec2f(0.0));\n    w0 = w0 * w0;\n    w1 = w1 * w1;\n    return saturate(0.5 + 32.0 * (dot(w0 * w0, n0) + dot(w1 * w1, n1)));\n}\n\n// Texels along each side of the cloud texture.\nconst bloxdCloudTextureSize: i32 = 512;\n\n// The value the pack's bloxdCloudTexture hook gave this texel of the cloud\n// texture, which wraps. It's baked once: to move a pattern, offset the texels\n// you read. For no seam, the hook must repeat every bloxdCloudTextureSize too.\nfn bloxdCloudTexel(texel: vec2i) -> f32 { ... }\n\n// The signed distance, in texels, from a texel to the nearest of the other\n// kind (bloxdCloudTexture's values above 0 are one kind, the rest the other;\n// NaN may count as either), as the larger of |dx| and |dy|: negative from a\n// texel above 0, -1 or 1 beside an edge, capped at 16 either way. 0 where the\n// engine couldn't work it out.\nfn bloxdCloudSignedDistance(texel: vec2i) -> f32 { ... }\n\n// bloxdCloudSignedDistance counting only the texels ahead: those in the\n// quadrant the signs of direction point into, its edges along x and y included\n// (a 0 in direction counts as negative). From a texel where it's r, a march\n// that way, one texel along x or y at a time, can skip its next |r| - 1 steps.\nfn bloxdCloudSignedDistanceAhead(texel: vec2i, direction: vec2f) -> f32 { ... }\n\n// Using a fragment's position and normal, identify the block's world position.\n// Terrain looks half a block behind the face, and models 1/64 behind. Where\n// that point is inside a placed block model's own block, it gives that block.\nfn bloxdFragmentBlockPosition(position: vec3f, normal: vec3f) -> vec3i { ... }\n\nstruct BloxdVertexIn {\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n}\n\nstruct BloxdVertex {\n    position: vec3f,      // The render position output. Normals don't change.\n}\n\nstruct BloxdSurfaceIn {\n    colour: vec3f,        // RGB colour = texture * tint * ambient occlusion.\n    alpha: f32,           // Opacity.\n\n    // Enchanted items and armour only, all 0 for anything else.\n    enchantTier: u32,     // 1-5 for Tier 1-5.\n    enchantColour: vec4f, // RGB enchant colour, and its animated alpha.\n    enchantSpeed: f32,    // How fast the pattern moves, faster at higher tiers.\n\n    // Players and mobs only, 0 for anything else: RGB overlay colour, e.g. the\n    // red flash when hurt, and its alpha. bloxdLitColour mixes it into colour.\n    overlayColour: vec4f,\n\n    // These mean the same as in BloxdVertexIn, after the vertex hook.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n\n    // These are all 0 if the face has no texture. Most models use textureId 0.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\n// Each textureId has a name: bloxdTextureId followed by its texture pack file\n// name, e.g. bloxdTextureIdGrassTop for grass_top.png. For animated textures,\n// skip the frame number, e.g. bloxdTextureIdLava for lava0.png to lava7.png.\n// After bloxdTextureId, case and underscores don't matter.\n// See BLOCK_TEXTURES.md for a list of textureId names.\n\n// Raw RGBA colour of textureId at the given uv coordinates and round(mipLevel).\n// For animated textures, it takes the current animation frame into account.\n// Before tint and ambient occlusion. White if the face has no texture.\n// Faces with a texture of their own rather than an atlas one (players, mobs,\n// plants and other models) read it with textureId 0; other IDs read white.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexel(textureId: u32, uv: vec2f, mipLevel: f32) -> vec4f { ... }\n\n// Texel width and height of the textures bloxdTexel reads for round(mipLevel):\n// atlas textures, which all share the same size, or a face's own texture, e.g.\n// one player's skin. 1 by 1 for faces without any texture.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTextureSize(mipLevel: f32) -> vec2u { ... }\n\n// The 3x3 texels around uv, as bloxdTexel reads them at round(mipLevel): entry\n// (dy + 1) * 3 + dx + 1 is dx texels along u and dy along v, so [4] is uv's.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexelNeighbourhood(textureId: u32, uv: vec2f, mipLevel: f32) -> array<vec4f, 9> { ... }\n\nstruct BloxdSurface {\n    colour: vec3f,        // RGB colour output.\n#ifdef BLOXD_ALPHA\n    alpha: f32,           // Opacity output.\n#endif\n    emission: vec3f,      // Emissive RGB, added after lighting, before fog.\n    enchantColour: vec4f, // Enchant output, mixed in by bloxdLitColour.\n    overlayColour: vec4f, // Overlay output, mixed in by bloxdLitColour.\n}\n\n// blockLight, skyLight and heldLight are 0-1, from the 0-15 light levels on an\n// ease-out curve, e.g. 6->0.45, 12->0.92. They all exclude ambientLightColour.\n// bloxdLitColour lights a surface from these as the engine does.\nstruct BloxdLightIn {\n    litColour: vec3f,  // Lit and enchanted RGB colour, before emission and fog.\n    directional: f32,  // Summed Lambert from directional lights; 0 if none.\n    diffuse: vec3f,    // The material's RGB response to directional light.\n    emissive: vec3f,   // The material's RGB glow, added to directional light.\n    ambient: vec3f,    // RGB ambient colour, added to directional light.\n    blockLight: vec3f, // RGB block light; 0 when !bloxdLit().\n    skyLight: f32,     // Sky light; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n    skyLightColour: vec3f, // RGB colour of skyLight; 1 when !bloxdLit().\n    heldLight: vec3f,  // RGB held light; 0 when !bloxdLit() or no light held.\n    fogColour: vec3f,  // The game's RGB fog colour; 0 when the game has no fog.\n    fogAlpha: f32,     // 0 = no fog, 1 = only fogColour.\n\n    // These are the same as in BloxdSurfaceIn.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\nstruct BloxdLight {\n    colour: vec3f, // Final RGB colour, emission and fog included.\n}\n\n// Sunlight or moonlight reaching this fragment, along bloxdShadowDirection():\n// 0 in shadow, 1 lit. Falls as the sun or moon sets, and as faces turn away.\n// 1 on flags.emissive faces.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdShadow() -> f32 { ... }\n\n// Like bloxdShadow, but at a point between the camera (t = 0) and the fragment\n// (t = 1), t clamped. Blurred to whole blocks; players, mobs, items cast none.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadow(t: f32) -> f32 { ... }\n\n// The mean of bloxdAirShadow((i + offset) / count) for i = 0 to count - 1, in\n// one call. offset is clamped to 0-1, and count to 1 to 2^24.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadowSteps(offset: f32, count: u32) -> f32 { ... }\n\n#ifdef BLOXD_SCENE_DEPTH\n// The nearest opaque surface behind this fragment.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind { ... }\n#endif\n\nstruct BloxdOpaqueBehind {\n    hit: bool,       // False where nothing opaque is behind (sky).\n    position: vec3f, // The render position; 0 when !hit.\n    distance: f32,   // From the camera; 0 when !hit.\n}\n\n// The sky's colour in a direction, e.g. for reflections: what bloxdSkyLight\n// returns, or the skybox's in games with one. It has the Earth sky's small sun\n// disc, but not the fog or the day/night cycle's stars, sun and moon drawn over\n// the sky; in UI previews, one daytime colour. Where bloxdSkyLight discards,\n// so does the caller. Only valid in surface and light hooks other than\n// bloxdSkyLight, and in functions those hooks call.\nfn bloxdSky(direction: vec3f) -> vec3f { ... }\n\n// The Earth sky's colour at sky.position, as the engine draws it from sky's\n// luminance, turbidity, rayleigh, yCameraOffset and tint. For a sky of your\n// own, start from it and overwrite the colour.\nfn bloxdDefaultSkyLight(sky: BloxdSkyIn) -> BloxdSky { ... }\n\n// Sets how much of this sky pixel is covered, from 0 (clear, the default) to\n// 1; the last call counts. The stars, sun and moon show only through the share\n// left clear. Only the sky hook can use it; through bloxdSky it does nothing.\nfn bloxdSetCloudCover(cover: f32) { ... }\n\nstruct BloxdSkyIn {\n    position: vec3f,       // A render position on the Earth sky, far away.\n    direction: vec3f,      // Unit vector from the camera towards position.\n    screenPosition: vec2f, // This pixel, in pixels from the top left.\n\n    // The game's settings for the Earth sky, which bloxdDefaultSkyLight reads.\n    luminance: f32,        // Exposure, above 0: lower is brighter.\n    turbidity: f32,        // Haze: higher is hazier.\n    rayleigh: f32,         // Air scattering: higher is more saturated.\n    yCameraOffset: f32,    // Blocks below the camera the sky is seen from.\n    tint: vec3f,           // RGB colour the sky is multiplied by.\n\n    // Drawn over the sky after this hook, in order: fog, then the day/night\n    // cycle's stars, then its sun and moon. Opacities are 0 when hidden.\n    fogColour: vec3f,      // The game's RGB fog colour; 0 when it has no fog.\n    fogAlpha: f32,         // 0 = no fog, 1 = only fogColour.\n    sunOpacity: f32,\n    moonOpacity: f32,\n    starOpacity: f32,\n\n    // The game's light colours, as BloxdLightIn has them on lit blocks.\n    skyLightColour: vec3f,     // RGB colour of skyLight; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n}\n\nstruct BloxdSky {\n    colour: vec3f, // RGB colour output, before fog and dithering.\n}\n\nfn bloxdDefaultVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return BloxdVertex(vertex.position);\n}\n\nfn bloxdDefaultSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return BloxdSurface(\n        surface.colour,\n#ifdef BLOXD_ALPHA\n        surface.alpha,\n#endif\n        vec3f(0.0),\n        surface.enchantColour,\n        surface.overlayColour,\n    );\n}\n\n// Apply this fragment's fog to colour, as the engine does.\nfn bloxdApplyFog(colour: vec3f, light: BloxdLightIn) -> vec3f {\n    return mix(colour, light.fogColour, light.fogAlpha);\n}\n\n// How the face's material and angle light it: directional light on its\n// diffuse colour, plus its emissive and ambient terms, clamped to 0-1.\nfn bloxdShading(light: BloxdLightIn) -> vec3f {\n    let diffuse = light.directional * light.diffuse;\n    return saturate(diffuse + light.emissive + light.ambient);\n}\n\n// The world's light at this fragment: the brightest of block, sky and held\n// light, none below ambientLightColour.\nfn bloxdWorldLight(light: BloxdLightIn) -> vec3f {\n    let ambientLight = light.ambientLightColour;\n    let blockLight = ambientLight + light.blockLight * (1.0 - ambientLight);\n    let skyLight = mix(ambientLight, light.skyLightColour, light.skyLight);\n    let heldLight = ambientLight + light.heldLight * (1.0 - ambientLight);\n    return max(max(blockLight, skyLight), heldLight);\n}\n\n// The surface's colour lit as the engine does, before emission and fog:\n// mixed with overlayColour, then bloxdShading, then mixed with\n// enchantColour, then bloxdWorldLight.\nfn bloxdLitColour(surface: BloxdSurface, light: BloxdLightIn) -> vec3f {\n    let overlay = surface.overlayColour;\n    let overlaid = mix(surface.colour, overlay.rgb, overlay.a);\n    let shaded = bloxdShading(light) * overlaid;\n    let enchant = surface.enchantColour;\n    let enchanted = mix(shaded, enchant.rgb, enchant.a);\n    return max(enchanted * bloxdWorldLight(light), vec3f(0.0));\n}\n\nfn bloxdDefaultLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    let lit = bloxdLitColour(surface, light);\n    return BloxdLight(bloxdApplyFog(lit + surface.emission, light));\n}\n\n// If you want to override the default hooks, define some in your pack.\n// Each program only runs its own hooks: liquids use bloxdLiquid*; models,\n// such as block models, items, players and mobs, use bloxdModel*; terrain\n// uses bloxdTerrain*; and the Earth sky uses bloxdSkyLight. Skyboxes and\n// the sun, moon and stars don't use hooks.\n// To run the same code in more than one, call one function from each.\n// bloxdCloudTexel, bloxdCloudSignedDistance and bloxdCloudSignedDistanceAhead\n// need bloxdCloudTexture, which runs once per texel outside any draw: it can\n// call the noise functions, but no other function above, derivative or discard.\n\n// fn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky\n// fn bloxdCloudTexture(texel: vec2i) -> f32\n"
                        }, 8340: hh => {
                          hh.exports = "// Every hook here returns its engine default. Modify the return values to start\n// building a shader pack. If you delete a hook, the default is used instead.\n\n// All blocks but water and block models use terrain hooks.\n#ifndef BLOXD_STRICT\n// Strict games keep terrain where it is. Without the #ifndef, this hook would\n// turn the whole shader pack off there.\nfn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Water uses liquid hooks. To share code with another hook, define a function\n// and call it from both places.\n#ifndef BLOXD_STRICT\nfn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Models: block models such as slabs and plants, items, players and mobs.\n#ifndef BLOXD_STRICT\nfn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// The Earth sky, which most games show, uses the sky hook. Skyboxes and the\n// sun, moon and stars don't use hooks.\nfn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky {\n    return bloxdDefaultSkyLight(sky);\n}\n"
                        }, 8336: hh => {
                          hh.exports = "// WGSL's functions and types, as packs can use them. For reference only. Every\n// detail is in the WGSL spec (https://www.w3.org/TR/WGSL/#builtin-functions).\n\n// Not WGSL: these names say which types or sizes functions take and return.\n// Each is the same throughout a call: max(v, vec3f(0.0)), not max(v, 0.0).\n// ANY:     any scalar or vector, bool included.\n// NUMERIC: any non-bool scalar or vector.\n// FLOAT:   floating point NUMERIC types: f32, vec2f, vec3f or vec4f.\n// INT:     integer NUMERIC types: i32 or u32, or a vector of these.\n// SCALAR:  scalar NUMERIC types: i32, u32 or f32.\n// N/C/R:   any vector or matrix size: 2, 3 or 4.\n\n// Types:\n// Scalars: bool, i32, u32, f32.\n// Vectors: vecN<scalar>, or vecNf, vecNi and vecNu for f32, i32, u32.\n// Matrices: matCxR<f32>, C columns of R rows, or matCxRf for f32.\n// Arrays: array<type, length>, where length is a constant.\n// Pointers: ptr<function, type> and ptr<private, type>.\n// Constructors convert: f32(i), vec3f(0.5), vec4f(colour, 1.0), vec3i(normal).\n\n// With vectors, a function returning NUMERIC, FLOAT or INT works per component.\n// Outside its domain, such as sqrt(x) with x < 0, a function's result is\n// indeterminate, and can differ between GPUs. If constant arguments yield an\n// indeterminate result, as in sqrt(-1.0), the pack won't compile.\n\n// Firefox won't allow consts to call the following: mix, smoothstep, reflect,\n// refract, faceForward, transpose, determinant, quantizeToF16, modf, frexp,\n// ldexp, extractBits, insertBits, bitcast, pack* or unpack*. The same goes for\n// a var's starting value outside a function, and a switch case: use a let in a\n// function, or a literal or an if. In a let, give mix, smoothstep, transpose\n// or determinant one typed argument if all are plain numbers or consts made of\n// them, as in smoothstep(0.2f, 0.8, 0.5).\n\n// Absolute value, i.e. the value with positive sign and equal magnitude.\n// The most negative i32, -2147483648, is returned unchanged.\nfn abs(e: NUMERIC) -> NUMERIC { ... }\n\n// Keep e between low and high. Expects low to be no greater than high.\nfn clamp(e: NUMERIC, low: NUMERIC, high: NUMERIC) -> NUMERIC {\n    return min(max(e, low), high);\n}\n\n// The larger of e1 and e2.\nfn max(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e1 < e2);\n}\n\n// The smaller of e1 and e2.\nfn min(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e2 < e1);\n}\n\n// -1 for negative e. 1 for positive e. 0 otherwise. Rejects unsigned e (u32).\nfn sign(e: NUMERIC) -> NUMERIC {\n    return NUMERIC(e > NUMERIC(0)) - NUMERIC(e < NUMERIC(0));\n}\n\n// Inverse cosine (cos() -> e), in radians from 0 to bloxdPi.\n// Expects abs(e) <= 1.\nfn acos(e: FLOAT) -> FLOAT {\n    return atan2(sqrt(1.0 - e * e), e);\n}\n\n// Inverse hyperbolic cosine (cosh() -> e), at least 0. Expects e >= 1.\nfn acosh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e - 1.0));\n}\n\n// Inverse sine (sin() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\n// Expects abs(e) <= 1.\nfn asin(e: FLOAT) -> FLOAT {\n    return atan2(e, sqrt(1.0 - e * e));\n}\n\n// Inverse hyperbolic sine (sinh() -> e).\nfn asinh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e + 1.0));\n}\n\n// Inverse tangent (tan() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\nfn atan(e: FLOAT) -> FLOAT { ... }\n\n// Inverse tangent (tan() -> y/x), in radians from -bloxdPi to bloxdPi.\n// The signs of y and x determine the correct quadrant.\nfn atan2(y: FLOAT, x: FLOAT) -> FLOAT { ... }\n\n// Inverse hyperbolic tangent (tanh() -> e). Expects abs(e) < 1.\nfn atanh(e: FLOAT) -> FLOAT {\n    return log((1.0 + e) / (1.0 - e)) * 0.5;\n}\n\n// Round e up to a whole number: ceil(-1.5) gives -1.0.\nfn ceil(e: FLOAT) -> FLOAT { ... }\n\n// Cosine of e, an angle in radians.\nfn cos(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic cosine of e.\nfn cosh(e: FLOAT) -> FLOAT {\n    return (exp(e) + exp(-e)) * 0.5;\n}\n\n// Radians to degrees.\nfn degrees(e: FLOAT) -> FLOAT {\n    return e * 57.295779513082322865;\n}\n\n// 2.71828 to the power of e (log() -> e).\nfn exp(e: FLOAT) -> FLOAT { ... }\n\n// 2 to the power of e (log2() -> e).\nfn exp2(e: FLOAT) -> FLOAT { ... }\n\n// Round e down to a whole number: floor(-1.5) gives -2.0.\nfn floor(e: FLOAT) -> FLOAT { ... }\n\n// Multiply e1 by e2, then add e3. Offers better numeric precision on some GPUs.\nfn fma(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * e2 + e3;\n}\n\n// How far e is above floor(e), from 0 to 1: fract(-1.25) gives 0.75.\nfn fract(e: FLOAT) -> FLOAT {\n    return e - floor(e);\n}\n\n// 1 divided by sqrt(e). Expects e > 0.\nfn inverseSqrt(e: FLOAT) -> FLOAT {\n    return 1.0 / sqrt(e);\n}\n\n// Reverse frexp: e1 times the e2-th power of 2, e.g. ldexp(0.75, 1) gives 1.5.\nfn ldexp(e1: f32, e2: i32) -> f32 {\n    return e1 * exp2(f32(e2));\n}\n\nfn ldexp(e1: vecNf, e2: vecNi) -> vecNf {\n    return e1 * exp2(vecNf(e2));\n}\n\n// Natural logarithm (exp() -> e). Expects e > 0.\nfn log(e: FLOAT) -> FLOAT { ... }\n\n// Base 2 logarithm (exp2() -> e). Expects e > 0.\nfn log2(e: FLOAT) -> FLOAT { ... }\n\n// Linear interpolation (lerp) between e1 and e2 using interpolation factor e3,\n// which can be an f32 even when FLOAT is a vector.\nfn mix(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * (1.0 - e3) + e2 * e3;\n}\n\n// Raise e1 to the power of e2. Expects e1 >= 0.\nfn pow(e1: FLOAT, e2: FLOAT) -> FLOAT {\n    return exp2(e2 * log2(e1));\n}\n\n// Round e to f16 precision, keeping it an f32. Expects abs(e) <= 65504.\nfn quantizeToF16(e: FLOAT) -> FLOAT { ... }\n\n// Degrees to radians.\nfn radians(e: FLOAT) -> FLOAT {\n    return e * 0.017453292519943295474;\n}\n\n// Round e to the nearest whole number. Halves go to even: 2.5 gives 2.0.\nfn round(e: FLOAT) -> FLOAT { ... }\n\n// Keep e between 0 and 1.\nfn saturate(e: FLOAT) -> FLOAT {\n    return clamp(e, FLOAT(0.0), FLOAT(1.0));\n}\n\n// Sine of e, an angle in radians.\nfn sin(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic sine of e.\nfn sinh(e: FLOAT) -> FLOAT {\n    return (exp(e) - exp(-e)) * 0.5;\n}\n\n// A smooth step(): 0 at edge0, 1 at edge1, flat beyond and curved between.\nfn smoothstep(edge0: FLOAT, edge1: FLOAT, x: FLOAT) -> FLOAT {\n    let t = saturate((x - edge0) / (edge1 - edge0));\n    return t * t * (3.0 - 2.0 * t);\n}\n\n// Square root. Expects e >= 0.\nfn sqrt(e: FLOAT) -> FLOAT { ... }\n\n// 1 when x >= edge, else 0.\nfn step(edge: FLOAT, x: FLOAT) -> FLOAT {\n    return select(FLOAT(0.0), FLOAT(1.0), edge <= x);\n}\n\n// Tangent of e, an angle in radians.\nfn tan(e: FLOAT) -> FLOAT {\n    return sin(e) / cos(e);\n}\n\n// Hyperbolic tangent of e.\nfn tanh(e: FLOAT) -> FLOAT {\n    return sinh(e) / cosh(e);\n}\n\n// Round e towards 0: trunc(-1.5) gives -1.0.\nfn trunc(e: FLOAT) -> FLOAT { ... }\n\n// There's no mod(): x % y truncates, keeping x's sign.\n// For GLSL's mod(x, y), use x - y * floor(x / y).\n\n// For each float, separate the fractional part from the whole-number part.\n// Shaders can't name the return types, so use let result = modf(e).\n// Then result.whole is trunc(e), and result.fract is e - result.whole.\nfn modf(e: FLOAT) -> struct { fract: FLOAT, whole: FLOAT } { ... }\n\n// For each float, separate the fraction (mantissa) from the integer exponent.\n// .fract * exp2(.exp) = e, with abs(.fract) at least 0.5, but less than 1.0, so\n// frexp(1.5) gives .fract 0.75 and .exp 1. For 0.0, .fract is 0.0, .exp is 0.\n// Shaders can't name the return types, so use let result = frexp(e).\n// Then result.fract is the mantissa and result.exp is the integer exponent.\nfn frexp(e: f32) -> struct { fract: f32, exp: i32 } { ... }\nfn frexp(e: vecNf) -> struct { fract: vecNf, exp: vecNi } { ... }\n\n// Cross product: a vector at right angles to both e1 and e2, or 0 when they're\n// parallel.\nfn cross(e1: vec3f, e2: vec3f) -> vec3f {\n    return vec3f(\n        e1.y * e2.z - e1.z * e2.y,\n        e1.z * e2.x - e1.x * e2.z,\n        e1.x * e2.y - e1.y * e2.x,\n    );\n}\n\n// The distance between points e1 and e2.\nfn distance(e1: FLOAT, e2: FLOAT) -> f32 {\n    return length(e1 - e2);\n}\n\n// Dot product: the sum of e1[i] * e2[i]. With unit vectors, it's the cosine\n// of the angle between them.\nfn dot(e1: vecN<SCALAR>, e2: vecN<SCALAR>) -> SCALAR {\n    var sum = SCALAR(0);\n    for (var i = 0; i < N; i++) {\n        sum += e1[i] * e2[i];\n    }\n    return sum;\n}\n\n// e1 if dot(e2, e3) < 0, else -e1. faceForward(n, d, n) turns a normal n to\n// face against a direction d.\nfn faceForward(e1: vecNf, e2: vecNf, e3: vecNf) -> vecNf {\n    return select(-e1, e1, dot(e2, e3) < 0.0);\n}\n\n// The length of e, its distance from 0.\nfn length(e: vecNf) -> f32 {\n    return sqrt(dot(e, e));\n}\n\nfn length(e: f32) -> f32 {\n    return abs(e);\n}\n\n// Scale e to length 1, keeping its direction. Expects length(e) > 0.\nfn normalize(e: vecNf) -> vecNf {\n    return e / length(e);\n}\n\n// Direction e1 reflected off a surface with normal e2. Expects e2 to have\n// length 1.\nfn reflect(e1: vecNf, e2: vecNf) -> vecNf {\n    return e1 - 2.0 * dot(e2, e1) * e2;\n}\n\n// Direction e1 bent through a surface with normal e2, where e3 is the ratio\n// of refractive indices, e.g. 1.0/1.33 from air into water. 0 where it\n// reflects instead. Expects e1 and e2 to have length 1.\nfn refract(e1: vecNf, e2: vecNf, e3: f32) -> vecNf {\n    let k = 1.0 - e3 * e3 * (1.0 - dot(e2, e1) * dot(e2, e1));\n    if (k < 0.0) {\n        return vecNf(0.0);\n    }\n    return e3 * e1 - (e3 * dot(e2, e1) + sqrt(k)) * e2;\n}\n\n// How much e scales area or volume, negative if it flips. There's no inverse().\nfn determinant(e: matNxN<f32>) -> f32 { ... }\n\n// e with its rows and columns swapped.\nfn transpose(e: matCxR<f32>) -> matRxC<f32> {\n    var t: matRxC<f32>;\n    for (var col = 0; col < C; col++) {\n        for (var row = 0; row < R; row++) {\n            t[row][col] = e[col][row];\n        }\n    }\n    return t;\n}\n\n// Bit 0 is the lowest.\n\n// The number of 0 bits above the highest 1 bit: 32 when e is 0.\nfn countLeadingZeros(e: INT) -> INT { ... }\n\n// The number of 1 bits.\nfn countOneBits(e: INT) -> INT { ... }\n\n// The number of 0 bits below the lowest 1 bit: 32 when e is 0.\nfn countTrailingZeros(e: INT) -> INT { ... }\n\n// e's bits in reverse order: bit 0 swaps with bit 31, bit 1 with 30, etc.\nfn reverseBits(e: INT) -> INT { ... }\n\n// The count bits of e starting at bit offset, moved down to bit 0. For i32,\n// the highest of them also fills every bit above. Expects offset + count <= 32.\nfn extractBits(e: INT, offset: u32, count: u32) -> INT { ... }\n\n// e with count bits starting at bit offset replaced by the lowest count bits\n// of newbits. Expects offset + count <= 32.\nfn insertBits(e: INT, newbits: INT, offset: u32, count: u32) -> INT { ... }\n\n// The index of the highest 1 bit, or for a negative i32 the highest 0 bit.\n// All bits set (-1 as i32) when there's no such bit.\nfn firstLeadingBit(e: INT) -> INT { ... }\n\n// The index of the lowest 1 bit. All bits set (-1 as i32) when e is 0.\nfn firstTrailingBit(e: INT) -> INT { ... }\n\n// Whether every component of e is true.\nfn all(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (!e[i]) {\n            return false;\n        }\n    }\n    return true;\n}\n\n// Whether any component of e is true.\nfn any(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (e[i]) {\n            return true;\n        }\n    }\n    return false;\n}\n\n// Choose between f and t based on cond. The argument order may surprise you.\n// WGSL has no ternary operator (cond ? t : f). All arguments are evaluated.\n// When ANY is a vector, cond can be a vecN<bool>.\nfn select(f: ANY, t: ANY, cond: bool) -> ANY {\n    if (cond) {\n        return t;\n    }\n    return f;\n}\n\n// Read the bits of e as type TO, e.g. bitcast<u32>(x) for hashing.\n// TO and FROM are NUMERIC types of the same size.\nfn bitcast<TO>(e: FROM) -> TO { ... }\n\n// Floats packed into a u32's bits, and unpacked. The spec rounds halves up;\n// some GPUs round them to even.\n\n// Pack four floats, clamped to -1 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8snorm(e: vec4f) -> u32 {\n    let v = vec4i(floor(0.5 + 127.0 * clamp(e, vec4f(-1.0), vec4f(1.0))));\n    let bytes = bitcast<vec4u>(v) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack four floats, clamped to 0 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8unorm(e: vec4f) -> u32 {\n    let bytes = vec4u(floor(0.5 + 255.0 * saturate(e)));\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack two floats, clamped to -1 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16snorm(e: vec2f) -> u32 {\n    let v = vec2i(floor(0.5 + 32767.0 * clamp(e, vec2f(-1.0), vec2f(1.0))));\n    let halves = bitcast<vec2u>(v) & vec2u(0xffff);\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats, clamped to 0 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16unorm(e: vec2f) -> u32 {\n    let halves = vec2u(floor(0.5 + 65535.0 * saturate(e)));\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats into a u32 as f16s: e.x in bits 0-15, e.y above.\n// Expects abs(e) <= 65504.\nfn pack2x16float(e: vec2f) -> u32 { ... }\n\n// Reverse pack4x8snorm: four floats from -1 to 1.\nfn unpack4x8snorm(e: u32) -> vec4f {\n    let v = bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n    return max(vec4f(v) / 127.0, vec4f(-1.0));\n}\n\n// Reverse pack4x8unorm: four floats from 0 to 1.\nfn unpack4x8unorm(e: u32) -> vec4f {\n    let v = (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n    return vec4f(v) / 255.0;\n}\n\n// Reverse pack2x16snorm: two floats from -1 to 1.\nfn unpack2x16snorm(e: u32) -> vec2f {\n    let v = bitcast<vec2i>(vec2u(e) << vec2u(16, 0)) >> vec2u(16);\n    return max(vec2f(v) / 32767.0, vec2f(-1.0));\n}\n\n// Reverse pack2x16unorm: two floats from 0 to 1.\nfn unpack2x16unorm(e: u32) -> vec2f {\n    let v = (vec2u(e) >> vec2u(0, 16)) & vec2u(0xffff);\n    return vec2f(v) / 65535.0;\n}\n\n// Reverse pack2x16float.\nfn unpack2x16float(e: u32) -> vec2f { ... }\n\n// Four 8-bit integers in a u32. These come from a WGSL language extension that\n// Chrome and Edge have had since version 123, and Firefox and Safari since\n// their first WebGPU release; a pack calling one won't compile in an older\n// browser.\n\n// Pack the lowest 8 bits of each of e's i32s into a u32: e.x in bits 0-7, etc.\nfn pack4xI8(e: vec4i) -> u32 {\n    let bytes = bitcast<vec4u>(e) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Like pack4xI8, for u32s.\nfn pack4xU8(e: vec4u) -> u32 {\n    let bytes = e & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// pack4xI8, with e clamped to -128 to 127 first.\nfn pack4xI8Clamp(e: vec4i) -> u32 {\n    return pack4xI8(clamp(e, vec4i(-128), vec4i(127)));\n}\n\n// pack4xU8, with e clamped to 0 to 255 first.\nfn pack4xU8Clamp(e: vec4u) -> u32 {\n    return pack4xU8(clamp(e, vec4u(0), vec4u(255)));\n}\n\n// Reverse pack4xI8: four i32s from -128 to 127.\nfn unpack4xI8(e: u32) -> vec4i {\n    return bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n}\n\n// Reverse pack4xU8: four u32s from 0 to 255.\nfn unpack4xU8(e: u32) -> vec4u {\n    return (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n}\n\n// dot() of the 4 i32s in e1 and e2, as unpack4xI8 reads them.\nfn dot4I8Packed(e1: u32, e2: u32) -> i32 {\n    return dot(unpack4xI8(e1), unpack4xI8(e2));\n}\n\n// dot() of the 4 u32s in e1 and e2, as unpack4xU8 reads them.\nfn dot4U8Packed(e1: u32, e2: u32) -> u32 {\n    return dot(unpack4xU8(e1), unpack4xU8(e2));\n}\n\n// Derivatives: how much e changes from one pixel to the next. Only in code a\n// surface or light hook reaches, and not where a per-fragment value, such as\n// a hook input, decides whether the call runs:\n// - inside an if, loop or switch that tests one\n// - after an early return under such a test\n// - right of a && or || that starts with one\n// Coarse versions can share one value across each 2x2 block of pixels; Fine\n// versions can't. The plain names might be either, chosen by the GPU.\n\n// The change in e from this pixel to the one on its right.\nfn dpdx(e: FLOAT) -> FLOAT { ... }\nfn dpdxCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdxFine(e: FLOAT) -> FLOAT { ... }\n\n// The change in e from this pixel to the one above it, same behaviour as GLSL.\n// Normally in WGSL, dpdy looks at the one below, so the engine negates it.\nfn dpdy(e: FLOAT) -> FLOAT { ... }\nfn dpdyCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdyFine(e: FLOAT) -> FLOAT { ... }\n\n// The total magnitude of changes in e to the right and above.\nfn fwidth(e: FLOAT) -> FLOAT {\n    return abs(dpdx(e)) + abs(dpdy(e));\n}\n\n// fwidth, from the Coarse derivatives.\nfn fwidthCoarse(e: FLOAT) -> FLOAT {\n    return abs(dpdxCoarse(e)) + abs(dpdyCoarse(e));\n}\n\n// fwidth, from the Fine derivatives.\nfn fwidthFine(e: FLOAT) -> FLOAT {\n    return abs(dpdxFine(e)) + abs(dpdyFine(e));\n}\n\n// Not available in packs, and what to use instead:\n// - f16: use f32. quantizeToF16 rounds to f16 precision, and pack2x16float\n//   stores two f16s in a u32.\n// - Textures, samplers and texture*: surface and light hooks can read atlas\n//   textures with bloxdTexel, bloxdTexelNeighbourhood and bloxdTextureSize,\n//   and any hook can read a built-in noise texture through the noise\n//   functions (bloxdValueNoise* and bloxdGradientNoise*).\n// - Buffers, buffer* and arrayLength: put data in a const array<type, length>.\n// - Atomics, atomic*, storageBarrier, textureBarrier, workgroupBarrier and\n//   workgroupUniformLoad: use a var. Each vertex and pixel gets its own.\n// - subgroup* and quad*: dpdx and dpdy give changes from one pixel to the next.\n"
                        }
                      }; Object.freeze(modules);
                      for (const hh in modules) Object.freeze(modules[hh]);