export const id = 108;
export const ids = [108, 128];
export const modules = {
    7681: (kk, mk, Gk) => {
        Gk.r(mk), Gk.d(mk, {
          default: () => HH
        });
        var Qk = Gk(68),
          hk = Gk(1291),
          ck = Gk.n(hk),
          xk = Gk(1983),
          Hk = Gk(1991),
          Jk = Gk(19),
          dk = Gk(87),
          Zk = Gk(7690),
          jk = Gk(7702),
          Mk = Gk(7708),
          nk = Gk(5436),
          ek = Gk(1322);
        const Xk = "/textures/docs/icons";

        function Uk(kk) {
          let {
            name: mk,
            isTinted: Gk,
            className: Qk,
            style: hk
          } = kk;
          const xk = `${Xk}/${mk}.png`;
          return Gk ? (0, ek.jsxs)("span", {
            className: ck()("DocsPixelIcon", "Tinted", Qk),
            "aria-hidden": "true",
            style: hk,
            children: [(0, ek.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${xk}")`,
                WebkitMaskImage: `url("${xk}")`
              }
            }), (0, ek.jsx)("img", {
              src: xk,
              alt: ""
            })]
          }) : (0, ek.jsx)("img", {
            className: ck()("DocsPixelIcon", Qk),
            src: xk,
            alt: "",
            "aria-hidden": "true",
            style: hk
          })
        }
        const gk = 1500;

        function lk() {
          const [kk, mk] = (0, Qk.useState)(null);
          (0, Qk.useEffect)((() => {
            if (null === kk) return;
            const Gk = setTimeout((() => {
              mk(null)
            }), gk);
            return () => {
              clearTimeout(Gk)
            }
          }), [kk]);
          return [kk, kk => {
            (0, nk.g)(kk).then((() => {
              mk({
                text: kk,
                failed: !1
              })
            }), (Gk => {
              console.error("Could not copy to the clipboard", Gk), mk({
                text: kk,
                failed: !0
              })
            }))
          }]
        }

        function pk(kk) {
          let {
            text: mk,
            label: Gk,
            className: Qk
          } = kk;
          const [hk, xk] = lk(), Hk = !1 === (null === hk || void 0 === hk ? void 0 : hk.failed);
          return (0, ek.jsxs)("button", {
            type: "button",
            className: ck()("DocsCopyButton", Qk, {
              Copied: Hk
            }),
            title: "Copy to clipboard",
            "aria-label": Gk ? void 0 : `Copy ${mk}`,
            onClick: kk => {
              kk.stopPropagation(), xk(mk)
            },
            children: [(0, ek.jsx)(Uk, {
              name: Hk ? "check" : "copy"
            }), Gk && (0, ek.jsx)("span", {
              children: Hk ? "Copied" : null !== hk && void 0 !== hk && hk.failed ? "Copy failed" : Gk
            })]
          })
        }
        const qk = "vec[234N][fiuh]?|mat[234CRN]x[234CRN][fh]?",
          Ck = new RegExp(`(?:${qk}|array|ptr)<[^<>]*(?:<[^<>]*>[^<>]*)?>|(?:vec[234N][fiuh]|mat[234CRN]x[234CRN][fh]|f32|f16|i32|u32)\\b`, "y");

        function Rk(kk, mk) {
          let Gk = "",
            Qk = 0;
          for (; Qk < kk.length;) {
            var hk;
            const ck = null !== (hk = kk[Qk - 1]) && void 0 !== hk ? hk : " ",
              xk = !/[\w`#.]/.test(ck) ? Pk(kk, Qk, mk) : 0;
            xk > 0 ? (Gk += `\`${kk.slice(Qk,Qk+xk)}\``, Qk += xk) : (Gk += kk[Qk], Qk++)
          }
          return Gk
        }

        function Pk(kk, mk, Gk) {
          var Qk;
          const hk = kk.slice(mk),
            ck = /^#(?:ifdef|ifndef|else|endif|define)\b/.exec(hk);
          if (ck) return ck[0].length;
          const xk = /^[\w-]+\.(?:png|md|wgsl|json|zip)\b/.exec(hk);
          if (xk) return xk[0].length;
          Ck.lastIndex = 0;
          const Hk = Ck.exec(hk);
          if (Hk) return Hk[0].length + ik(hk, Hk[0].length);
          const Jk = /^!?([A-Za-z_]\w*)/.exec(hk);
          if (!Jk) return 0;
          const dk = Jk[1],
            Zk = /^(?:bloxd[A-Z0-9]|Bloxd[A-Z]|BLOXD_)/.test(dk);
          let jk = Jk[0].length;
          if ((Zk || /^[a-z]/.test(dk)) && "*" === hk[jk] && !/\w/.test(null !== (Qk = hk[jk + 1]) && void 0 !== Qk ? Qk : "")) return jk + 1;
          const Mk = /^<[\w<>, ]*>/.exec(hk.slice(jk)),
            nk = jk + (Mk && Gk.has(dk) ? Mk[0].length : 0),
            ek = ik(hk, nk);
          if (ek > 0 && (Zk || Gk.has(dk))) jk = nk + ek;
          else if (!Zk && ! function(kk, mk) {
              return mk.has(kk) && !Lk.has(kk) || /^[a-z][a-z0-9]*[A-Z0-9]\w*$/.test(kk)
            }(dk, Gk)) return 0;
          const Xk = /^(?:\.[A-Za-z_]\w*)+/.exec(hk.slice(jk));
          return jk + (Xk ? Xk[0].length : 0)
        }
        const Lk = new Set("abs all any ceil clamp cross degrees distance dot exp floor length log max min pow radians round select sign step".split(" "));

        function ik(kk, mk) {
          if ("(" !== kk[mk]) return 0;
          let Gk = 0;
          for (let Qk = mk; Qk < kk.length; Qk++)
            if ("(" === kk[Qk]) Gk++;
            else if (")" === kk[Qk] && (Gk--, 0 === Gk)) return Qk - mk + 1;
          return 0
        }

        function Ik(kk, mk) {
          const Gk = [];
          let Qk = [],
            hk = [],
            ck = !1;
          const xk = () => {
              Qk.length > 0 && (Gk.push(Rk(Qk.join(" "), mk)), Qk = [])
            },
            Hk = () => {
              hk.length > 0 && (Gk.push(hk.map((kk => `- ${Rk(kk,mk)}`)).join("\n")), hk = []), ck = !1
            };
          for (const Jk of kk) {
            const kk = /^([A-Z][A-Z/]+):\s+(.*)$/.exec(Jk);
            "" === Jk.trim() ? (xk(), Hk()) : Jk.startsWith("- ") ? (xk(), hk.push(Jk.slice(2))) : kk ? (xk(), hk.push(`**${kk[1]}**: ${kk[2]}`)) : /^\s/.test(Jk) && hk.length > 0 ? hk[hk.length - 1] += ` ${Jk.trim()}` : ck ? hk.push(Jk) : /^\w+:$/.test(Jk) && 0 === Qk.length ? (Hk(), Qk.push(Jk), xk(), ck = !0) : (Hk(), Qk.push(Jk))
          }
          return xk(), Hk(), Gk.join("\n\n")
        }
        Zk.b.registerLanguage("javascript", jk.d), Zk.b.registerLanguage("typescript", Mk.b), Zk.b.registerLanguage("wgsl", (function(kk) {
          return {
            name: "WGSL",
            keywords: {
              keyword: "alias break case const const_assert continue continuing default discard else fn for if let loop override return struct switch var while private function",
              type: "bool f16 f32 i32 u32 array atomic ptr",
              literal: ["true", "false"]
            },
            contains: [kk.C_LINE_COMMENT_MODE, kk.C_BLOCK_COMMENT_MODE, {
              scope: "meta",
              match: /^\s*#(?:ifdef|ifndef|else|endif|define)\b.*$/
            }, {
              scope: "type",
              match: new RegExp(`\\b(?:${qk}|Bloxd\\w*)\\b`)
            }, {
              scope: "number",
              match: /\b(?:0[xX][0-9a-fA-F]+|\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)[fhiu]?\b/
            }, {
              scope: "title.function",
              match: /\b(?!(?:if|for|while|switch|return|loop)\b)[A-Za-z_]\w*(?=\s*(?:<[\w<>, ]*>)?\()/
            }]
          }
        }));
        const Tk = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript",
            wgsl: "wgsl"
          },
          vk = {
            javascript: "JavaScript",
            typescript: "TypeScript",
            wgsl: "WGSL"
          },
          Sk = 24;

        function uk(kk) {
          let {
            code: mk,
            lang: Gk,
            compact: hk = !1
          } = kk;
          const xk = (0, Qk.useMemo)((() => function(kk, mk) {
              const Gk = Tk[mk];
              return Gk ? Zk.b.highlight(kk, {
                language: Gk
              }).value : kk.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(mk, Gk)), [mk, Gk]),
            Hk = mk.split("\n").length,
            Jk = !hk && Hk > Sk + 6,
            [dk, jk] = (0, Qk.useState)(!1),
            Mk = Tk[Gk];
          return (0, ek.jsxs)("div", {
            className: ck()("DocsCodeBlock", {
              Compact: hk,
              Collapsed: Jk && !dk
            }),
            children: [!hk && (0, ek.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, ek.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: Mk ? vk[Mk] : "Text"
              }), (0, ek.jsx)(pk, {
                text: mk,
                label: "Copy"
              })]
            }), (0, ek.jsx)("pre", {
              children: (0, ek.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: xk
                }
              })
            }), Jk && (0, ek.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": dk,
              onClick: () => {
                jk(!dk)
              },
              children: [(0, ek.jsx)(Uk, {
                name: dk ? "chevron-up" : "chevron-down"
              }), dk ? "Show less" : `Show all ${Hk} lines`]
            })]
          })
        }
        var Dk = Gk(7747);
        var ak = Gk(7710);
        const wk = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function Ek(kk) {
          const mk = new Map;
          let Gk, Qk = [],
            hk = !1;
          const ck = () => {
            Gk && mk.set(Gk.name, Gk.lines.join("\n").trimEnd())
          };
          for (const xk of kk.split("\n")) {
            const kk = xk.match(wk);
            hk || xk.startsWith("/*") ? (hk || (ck(), Gk = void 0), Qk.push(xk), hk = !xk.includes("*/")) : kk ? (ck(), Gk = {
              name: kk[1],
              lines: [...Qk, xk]
            }, Qk = []) : Gk && (xk.startsWith(" ") || xk.startsWith("\t") || /^[}\])|]/.test(xk)) ? Gk.lines.push(xk) : Gk && "" !== xk.trim() && (ck(), Gk = void 0)
          }
          return ck(), mk
        }
        var Yk = Gk(7728),
          Ok = Gk(7734),
          Kk = Gk(7743);
        const bk = "# Block Textures\n\nThe 1018 block textures a shader pack can name, the texture pack files and the\nblocks that use them. After `bloxdTextureId`, case and underscores don't matter,\nso `bloxdTextureIdGrassTop` and `bloxdTextureId_grass_top` are the same texture.\nAnimated textures are named without their frame number.\nSee `bloxdTexel` in `bloxd-api.wgsl` for how to read them.\n\n| Name                                           | File                                          | Blocks |\n| ---------------------------------------------- | --------------------------------------------- | --- |\n| `bloxdTextureIdAlloyKilnBack`                  | `alloy_kiln_back.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnFront`                 | `alloy_kiln_front.png`                        | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSide`                  | `alloy_kiln_side.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSideRunning`           | `alloy_kiln_side_running0.png` (0-3)          | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnTop`                   | `alloy_kiln_top.png`                          | Alloy Kiln |\n| `bloxdTextureIdAndesiteBrick`                  | `andesite_brick.png`                          | Andesite Bricks, Andesite Bricks Slab, Andesite Bricks Stairs |\n| `bloxdTextureIdAppleBlockBottom`               | `apple_block_bottom.png`                      | Apple Block |\n| `bloxdTextureIdAppleBlockSide`                 | `apple_block_side.png`                        | Apple Block |\n| `bloxdTextureIdAppleBlockTop`                  | `apple_block_top.png`                         | Apple Block |\n| `bloxdTextureIdArmourLuckyBlock`               | `armour_lucky_block.png`                      | Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockRare`           | `armour_lucky_block_rare.png`                 | Rare Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockSuper`          | `armour_lucky_block_super.png`                | Super Armour Lucky Block |\n| `bloxdTextureIdAsh`                            | `ash.png`                                     | Ash |\n| `bloxdTextureIdAtomicBenchSide`                | `atomic_bench_side.png`                       | Atomic Bench |\n| `bloxdTextureIdAtomicBenchTop`                 | `atomic_bench_top.png`                        | Atomic Bench |\n| `bloxdTextureIdAtomicBombSide`                 | `atomic_bomb_side.png`                        | Atomic Bomb |\n| `bloxdTextureIdAtomicBombTop`                  | `atomic_bomb_top.png`                         | Atomic Bomb |\n| `bloxdTextureIdAtomicSpire`                    | `atomic_spire.png`                            | _Atomic Spire |\n| `bloxdTextureIdAutoBenchBack`                  | `auto_bench_back.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchFront`                 | `auto_bench_front.png`                        | Assembler |\n| `bloxdTextureIdAutoBenchSide`                  | `auto_bench_side.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchSideRunning`           | `auto_bench_side_running0.png` (0-3)          | Assembler |\n| `bloxdTextureIdAutoBenchTop`                   | `auto_bench_top.png`                          | Assembler |\n| `bloxdTextureIdAutocrafterBottom`              | `autocrafter_bottom.png`                      | Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteBottom`        | `autocrafter_lunite_bottom.png`               | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteSide`          | `autocrafter_lunite_side.png`                 | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterSide`                | `autocrafter_side.png`                        | Auto Crafter |\n| `bloxdTextureIdBananaBlockSide`                | `banana_block_side.png`                       | Banana Block |\n| `bloxdTextureIdBananaBlockTop`                 | `banana_block_top.png`                        | Banana Block |\n| `bloxdTextureIdBatteryCasing`                  | `battery_casing.png`                          | Battery Casing, Battery Controller |\n| `bloxdTextureIdBatteryCell`                    | `battery_cell.png`                            | Battery Cell |\n| `bloxdTextureIdBatteryCellBottom`              | `battery_cell_bottom.png`                     | Battery Cell |\n| `bloxdTextureIdBatteryCellRunning`             | `battery_cell_running0.png` (0-3)             | Battery Cell |\n| `bloxdTextureIdBatteryCellTop`                 | `battery_cell_top.png`                        | Battery Cell |\n| `bloxdTextureIdBatteryControllerFront`         | `battery_controller_front.png`                | Battery Controller |\n| `bloxdTextureIdBatteryControllerFrontRunning`  | `battery_controller_front_running0.png` (0-3) | Battery Controller |\n| `bloxdTextureIdBeacon`                         | `beacon.png`                                  | Beacon |\n| `bloxdTextureIdBedrock`                        | `bedrock.png`                                 | Bedrock |\n| `bloxdTextureIdBeetrootBlockBottom`            | `beetroot_block_bottom.png`                   | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockSide`              | `beetroot_block_side.png`                     | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockTop`               | `beetroot_block_top.png`                      | Beetroot Block |\n| `bloxdTextureIdBeltDropSide`                   | `belt_drop_side.png`                          | Belt Drop |\n| `bloxdTextureIdBeltDropTop`                    | `belt_drop_top.png`                           | Belt Drop |\n| `bloxdTextureIdBeltLiftSide`                   | `belt_lift_side.png`                          | Belt Lift |\n| `bloxdTextureIdBeltLiftTop`                    | `belt_lift_top.png`                           | Belt Lift |\n| `bloxdTextureIdBeltLoaderSlabFront`            | `belt_loader_slab_front.png`                  | Belt Loader |\n| `bloxdTextureIdBeltLoaderTop`                  | `belt_loader_top.png`                         | Belt Loader |\n| `bloxdTextureIdBeltTunnelBack`                 | `belt_tunnel_back.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelExitTop`              | `belt_tunnel_exit_top.png`                    | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelMouth`                | `belt_tunnel_mouth.png`                       | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelSide`                 | `belt_tunnel_side.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelTop`                  | `belt_tunnel_top.png`                         | Belt Tunnel |\n| `bloxdTextureIdBlackConcrete`                  | `black_concrete.png`                          | Black Concrete, Black Concrete Slab, Black Concrete Stairs |\n| `bloxdTextureIdBlackGlazedTerracotta`          | `black_glazed_terracotta.png`                 | Black Ceramic |\n| `bloxdTextureIdBlackPlanks`                    | `black_planks.png`                            | Black Planks |\n| `bloxdTextureIdBlackPortal`                    | `black_portal0.png` (0-3)                     | Black Portal |\n| `bloxdTextureIdBlackSpawnBlockSide`            | `black_spawn_block_side.png`                  | Spawn Block (Black) |\n| `bloxdTextureIdBlackSpawnBlockTop`             | `black_spawn_block_top.png`                   | Spawn Block (Black) |\n| `bloxdTextureIdBlockDestroyerTntSide`          | `block_destroyer_tnt_side.png`                | Block Destroyer TNT |\n| `bloxdTextureIdBlockDestroyerTntTop`           | `block_destroyer_tnt_top.png`                 | Block Destroyer TNT |\n| `bloxdTextureIdBlueConcrete`                   | `blue_concrete.png`                           | Blue Concrete, Blue Concrete Slab, Blue Concrete Stairs |\n| `bloxdTextureIdBlueGenSpawnCoal`               | `blue_gen_spawn_coal.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnIron`               | `blue_gen_spawn_iron.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnTop`                | `blue_gen_spawn_top.png`                      | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGlazedTerracotta`           | `blue_glazed_terracotta.png`                  | Blue Ceramic |\n| `bloxdTextureIdBlueLuckyBlock`                 | `blue_lucky_block.png`                        | Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockRare`             | `blue_lucky_block_rare.png`                   | Rare Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockSuper`            | `blue_lucky_block_super.png`                  | Super Armour Lucky Block |\n| `bloxdTextureIdBluePlanks`                     | `blue_planks.png`                             | Blue Planks |\n| `bloxdTextureIdBluePortal`                     | `blue_portal0.png` (0-3)                      | Blue Portal |\n| `bloxdTextureIdBlueSpawnBlockSide`             | `blue_spawn_block_side.png`                   | Spawn Block (Blue) |\n| `bloxdTextureIdBlueSpawnBlockTop`              | `blue_spawn_block_top.png`                    | Goal Block (Blue), Spawn Block (Blue) |\n| `bloxdTextureIdBoneBlockSide`                  | `bone_block_side.png`                         | Bone Block |\n| `bloxdTextureIdBoneBlockTop`                   | `bone_block_top.png`                          | Bone Block |\n| `bloxdTextureIdBookshelf`                      | `bookshelf.png`                               | Bookshelf |\n| `bloxdTextureIdBookshelf1`                     | `bookshelf_1.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf2`                     | `bookshelf_2.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf3`                     | `bookshelf_3.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf4`                     | `bookshelf_4.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf5`                     | `bookshelf_5.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelfEmpty`                 | `bookshelf_empty.png`                         | Empty Bookshelf |\n| `bloxdTextureIdBouncyBombBlock`                | `bouncy_bomb_block.png`                       | Bouncy Bomb Block |\n| `bloxdTextureIdBowlingAlleyFloor`              | `bowling_alley_floor.png`                     | Bowling Alley Floor |\n| `bloxdTextureIdBreadBlockBack`                 | `bread_block_back.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockFront`                | `bread_block_front.png`                       | Bread Block |\n| `bloxdTextureIdBreadBlockSide`                 | `bread_block_side.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockTop`                  | `bread_block_top.png`                         | Bread Block |\n| `bloxdTextureIdBrick`                          | `brick.png`                                   | Bricks, Bricks Slab, Bricks Stairs |\n| `bloxdTextureIdBrownConcrete`                  | `brown_concrete.png`                          | Brown Concrete, Brown Concrete Slab, Brown Concrete Stairs |\n| `bloxdTextureIdBrownGlazedTerracotta`          | `brown_glazed_terracotta.png`                 | Brown Ceramic |\n| `bloxdTextureIdBrownMushroomBlock`             | `brown_mushroom_block.png`                    | Brown Mushroom Block |\n| `bloxdTextureIdBrownPlanks`                    | `brown_planks.png`                            | Brown Planks |\n| `bloxdTextureIdBrownPortal`                    | `brown_portal0.png` (0-3)                     | Brown Portal |\n| `bloxdTextureIdBrownSpawnBlockSide`            | `brown_spawn_block_side.png`                  | Spawn Block (Brown) |\n| `bloxdTextureIdBrownSpawnBlockTop`             | `brown_spawn_block_top.png`                   | Spawn Block (Brown) |\n| `bloxdTextureIdBuildingLuckyBlock`             | `building_lucky_block.png`                    | Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockRare`         | `building_lucky_block_rare.png`               | Rare Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockSuper`        | `building_lucky_block_super.png`              | Super Building Lucky Block |\n| `bloxdTextureIdBurnerDrillBack`                | `burner_drill_back.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillBottom`              | `burner_drill_bottom.png`                     | Burner Drill |\n| `bloxdTextureIdBurnerDrillFront`               | `burner_drill_front.png`                      | Burner Drill |\n| `bloxdTextureIdBurnerDrillSide`                | `burner_drill_side.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillSideRunning`         | `burner_drill_side_running0.png` (0-3)        | Burner Drill |\n| `bloxdTextureIdBurnerDrillTop`                 | `burner_drill_top.png`                        | Burner Drill |\n| `bloxdTextureIdCactusDry`                      | `cactus_dry.png`                              | Dry Fat Cactus |\n| `bloxdTextureIdCactusTop`                      | `cactus_top.png`                              | Fat Cactus |\n| `bloxdTextureIdCarrotBlockBottom`              | `carrot_block_bottom.png`                     | Carrot Block |\n| `bloxdTextureIdCarrotBlockSide`                | `carrot_block_side.png`                       | Carrot Block |\n| `bloxdTextureIdCarrotBlockTop`                 | `carrot_block_top.png`                        | Carrot Block, Carrot Helper |\n| `bloxdTextureIdCarvedMessyStone`               | `carved_messy_stone.png`                      | Carved Messy Stone |\n| `bloxdTextureIdCarvedPumpkin`                  | `carved_pumpkin.png`                          | Carved Pumpkin |\n| `bloxdTextureIdCentrifugeBack`                 | `centrifuge_back.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeBackRunning`          | `centrifuge_back_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeBottom`               | `centrifuge_bottom.png`                       | Centrifuge |\n| `bloxdTextureIdCentrifugeSide`                 | `centrifuge_side.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlip`             | `centrifuge_side_flip.png`                    | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlipRunning`      | `centrifuge_side_flip_running0.png` (0-3)     | Centrifuge |\n| `bloxdTextureIdCentrifugeSideRunning`          | `centrifuge_side_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeTop`                  | `centrifuge_top.png`                          | Centrifuge |\n| `bloxdTextureIdChalk`                          | `chalk.png`                                   | Chalk |\n| `bloxdTextureIdChalkBlack`                     | `chalk_black.png`                             | Black Chalk, Black Chalk Slab, Black Chalk Stairs |\n| `bloxdTextureIdChalkBlue`                      | `chalk_blue.png`                              | Blue Chalk, Blue Chalk Slab, Blue Chalk Stairs |\n| `bloxdTextureIdChalkBricksBlack`               | `chalk_bricks_black.png`                      | Black Chalk Bricks, Black Chalk Bricks Slab, Black Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBlue`                | `chalk_bricks_blue.png`                       | Blue Chalk Bricks, Blue Chalk Bricks Slab, Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBrown`               | `chalk_bricks_brown.png`                      | Brown Chalk Bricks, Brown Chalk Bricks Slab, Brown Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksCyan`                | `chalk_bricks_cyan.png`                       | Cyan Chalk Bricks, Cyan Chalk Bricks Slab, Cyan Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGray`                | `chalk_bricks_gray.png`                       | Gray Chalk Bricks, Gray Chalk Bricks Slab, Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGreen`               | `chalk_bricks_green.png`                      | Green Chalk Bricks, Green Chalk Bricks Slab, Green Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightBlue`           | `chalk_bricks_light_blue.png`                 | Light Blue Chalk Bricks, Light Blue Chalk Bricks Slab, Light Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightGray`           | `chalk_bricks_light_gray.png`                 | Light Gray Chalk Bricks, Light Gray Chalk Bricks Slab, Light Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLime`                | `chalk_bricks_lime.png`                       | Lime Chalk Bricks, Lime Chalk Bricks Slab, Lime Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksMagenta`             | `chalk_bricks_magenta.png`                    | Magenta Chalk Bricks, Magenta Chalk Bricks Slab, Magenta Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksOrange`              | `chalk_bricks_orange.png`                     | Orange Chalk Bricks, Orange Chalk Bricks Slab, Orange Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPink`                | `chalk_bricks_pink.png`                       | Pink Chalk Bricks, Pink Chalk Bricks Slab, Pink Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPurple`              | `chalk_bricks_purple.png`                     | Purple Chalk Bricks, Purple Chalk Bricks Slab, Purple Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksRed`                 | `chalk_bricks_red.png`                        | Red Chalk Bricks, Red Chalk Bricks Slab, Red Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksSlabSideBlack`       | `chalk_bricks_slab_side_black.png`            | Black Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBlue`        | `chalk_bricks_slab_side_blue.png`             | Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBrown`       | `chalk_bricks_slab_side_brown.png`            | Brown Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideCyan`        | `chalk_bricks_slab_side_cyan.png`             | Cyan Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGray`        | `chalk_bricks_slab_side_gray.png`             | Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGreen`       | `chalk_bricks_slab_side_green.png`            | Green Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightBlue`   | `chalk_bricks_slab_side_light_blue.png`       | Light Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightGray`   | `chalk_bricks_slab_side_light_gray.png`       | Light Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLime`        | `chalk_bricks_slab_side_lime.png`             | Lime Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideMagenta`     | `chalk_bricks_slab_side_magenta.png`          | Magenta Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideOrange`      | `chalk_bricks_slab_side_orange.png`           | Orange Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePink`        | `chalk_bricks_slab_side_pink.png`             | Pink Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePurple`      | `chalk_bricks_slab_side_purple.png`           | Purple Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideRed`         | `chalk_bricks_slab_side_red.png`              | Red Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideWhite`       | `chalk_bricks_slab_side_white.png`            | White Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideYellow`      | `chalk_bricks_slab_side_yellow.png`           | Yellow Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksWhite`               | `chalk_bricks_white.png`                      | White Chalk Bricks, White Chalk Bricks Slab, White Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksYellow`              | `chalk_bricks_yellow.png`                     | Yellow Chalk Bricks, Yellow Chalk Bricks Slab, Yellow Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBrown`                     | `chalk_brown.png`                             | Brown Chalk, Brown Chalk Slab, Brown Chalk Stairs |\n| `bloxdTextureIdChalkCyan`                      | `chalk_cyan.png`                              | Cyan Chalk, Cyan Chalk Slab, Cyan Chalk Stairs |\n| `bloxdTextureIdChalkGray`                      | `chalk_gray.png`                              | Gray Chalk, Gray Chalk Slab, Gray Chalk Stairs |\n| `bloxdTextureIdChalkGreen`                     | `chalk_green.png`                             | Green Chalk, Green Chalk Slab, Green Chalk Stairs |\n| `bloxdTextureIdChalkLightBlue`                 | `chalk_light_blue.png`                        | Light Blue Chalk, Light Blue Chalk Slab, Light Blue Chalk Stairs |\n| `bloxdTextureIdChalkLightGray`                 | `chalk_light_gray.png`                        | Light Gray Chalk, Light Gray Chalk Slab, Light Gray Chalk Stairs |\n| `bloxdTextureIdChalkLime`                      | `chalk_lime.png`                              | Lime Chalk, Lime Chalk Slab, Lime Chalk Stairs |\n| `bloxdTextureIdChalkMagenta`                   | `chalk_magenta.png`                           | Magenta Chalk, Magenta Chalk Slab, Magenta Chalk Stairs |\n| `bloxdTextureIdChalkOrange`                    | `chalk_orange.png`                            | Orange Chalk, Orange Chalk Slab, Orange Chalk Stairs |\n| `bloxdTextureIdChalkPink`                      | `chalk_pink.png`                              | Pink Chalk, Pink Chalk Slab, Pink Chalk Stairs |\n| `bloxdTextureIdChalkPurple`                    | `chalk_purple.png`                            | Purple Chalk, Purple Chalk Slab, Purple Chalk Stairs |\n| `bloxdTextureIdChalkRed`                       | `chalk_red.png`                               | Red Chalk, Red Chalk Slab, Red Chalk Stairs |\n| `bloxdTextureIdChalkWhite`                     | `chalk_white.png`                             | White Chalk, White Chalk Slab, White Chalk Stairs |\n| `bloxdTextureIdChalkYellow`                    | `chalk_yellow.png`                            | Yellow Chalk, Yellow Chalk Slab, Yellow Chalk Stairs |\n| `bloxdTextureIdChargeVaultSide`                | `charge_vault_side.png`                       | Charge Vault |\n| `bloxdTextureIdChargeVaultTop`                 | `charge_vault_top.png`                        | Charge Vault |\n| `bloxdTextureIdChargingPadSide`                | `charging_pad_side.png`                       | Charging Pad |\n| `bloxdTextureIdChargingPadTop`                 | `charging_pad_top.png`                        | Charging Pad |\n| `bloxdTextureIdCheckpointBlock`                | `checkpoint_block.png`                        | Checkpoint Block |\n| `bloxdTextureIdCherryBlockBottom`              | `cherry_block_bottom.png`                     | Cherry Block |\n| `bloxdTextureIdCherryBlockSide`                | `cherry_block_side.png`                       | Cherry Block |\n| `bloxdTextureIdCherryBlockTop`                 | `cherry_block_top.png`                        | Cherry Block |\n| `bloxdTextureIdChestBack`                      | `chest_back.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestDoubleBackHi`              | `chest_double_back_hi.png`                    | Chest |\n| `bloxdTextureIdChestDoubleBackLo`              | `chest_double_back_lo.png`                    | Chest |\n| `bloxdTextureIdChestDoubleFrontHi`             | `chest_double_front_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleFrontLo`             | `chest_double_front_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Hi`              | `chest_double_top_1_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Lo`              | `chest_double_top_1_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Hi`              | `chest_double_top_2_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Lo`              | `chest_double_top_2_lo.png`                   | Chest |\n| `bloxdTextureIdChestFront`                     | `chest_front.png`                             | Chest, Loot Chest |\n| `bloxdTextureIdChestSide`                      | `chest_side.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestTop`                       | `chest_top.png`                               | Chest, Loot Chest |\n| `bloxdTextureIdChiliPepperBlockBottom`         | `chili_pepper_block_bottom.png`               | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockSide`           | `chili_pepper_block_side.png`                 | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockTop`            | `chili_pepper_block_top.png`                  | Chili Pepper Block |\n| `bloxdTextureIdChiseledRedSandstone`           | `chiseled_red_sandstone.png`                  | Engraved Red Sandstone, Engraved Red Sandstone Slab, Engraved Red Sandstone Stairs |\n| `bloxdTextureIdChiseledSandstone`              | `chiseled_sandstone.png`                      | Engraved Sandstone, Engraved Sandstone Slab, Engraved Sandstone Stairs |\n| `bloxdTextureIdClay`                           | `clay.png`                                    | Clay |\n| `bloxdTextureIdCoalBlock`                      | `coal_block.png`                              | Block of Coal |\n| `bloxdTextureIdCoalDeposit`                    | `coal_deposit.png`                            | Coal Deposit |\n| `bloxdTextureIdCoalOre`                        | `coal_ore.png`                                | Coal Ore |\n| `bloxdTextureIdCoarseDirt`                     | `coarse_dirt.png`                             | Messy Dirt |\n| `bloxdTextureIdCoconutBlockBottom`             | `coconut_block_bottom.png`                    | Coconut Block |\n| `bloxdTextureIdCoconutBlockSide`               | `coconut_block_side.png`                      | Coconut Block |\n| `bloxdTextureIdCoconutBlockTop`                | `coconut_block_top.png`                       | Coconut Block |\n| `bloxdTextureIdCodeBlock`                      | `code_block.png`                              | Code Block |\n| `bloxdTextureIdColliderBottom`                 | `collider_bottom.png`                         | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideOff`                | `collider_side_off.png`                       | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideRunning`            | `collider_side_running0.png` (0-15)           | Collider, _Collider Focus |\n| `bloxdTextureIdColliderTop`                    | `collider_top.png`                            | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdCometHeart`                     | `comet_heart.png`                             | Comet Heart |\n| `bloxdTextureIdCometOre`                       | `comet_ore.png`                               | Comet Ore |\n| `bloxdTextureIdCompressedMessyStone`           | `compressed_messy_stone.png`                  | Compressed Messy Stone |\n| `bloxdTextureIdCondenserBack`                  | `condenser_back.png`                          | Condenser |\n| `bloxdTextureIdCondenserBackRunning`           | `condenser_back_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserBottom`                | `condenser_bottom.png`                        | Condenser |\n| `bloxdTextureIdCondenserSide`                  | `condenser_side.png`                          | Condenser |\n| `bloxdTextureIdCondenserSideFlip`              | `condenser_side_flip.png`                     | Condenser |\n| `bloxdTextureIdCondenserSideFlipRunning`       | `condenser_side_flip_running0.png` (0-3)      | Condenser |\n| `bloxdTextureIdCondenserSideRunning`           | `condenser_side_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserTop`                   | `condenser_top.png`                           | Condenser |\n| `bloxdTextureIdConveyorBeltBottom`             | `conveyor_belt_bottom.png`                    | Belt Drop, Belt Lift, Belt Loader, Belt Tunnel, Conveyor Belt, Express Belt, Fast Belt, Fast Loader, Sorting Gate, Splitter |\n| `bloxdTextureIdConveyorBeltSlabSide`           | `conveyor_belt_slab_side.png`                 | Belt Loader, Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTop`                | `conveyor_belt_top.png`                       | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnLeft`           | `conveyor_belt_turn_left.png`                 | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnRight`          | `conveyor_belt_turn_right.png`                | Conveyor Belt |\n| `bloxdTextureIdCoolantChannel`                 | `coolant_channel0.png` (0-3)                  | Coolant Channel |\n| `bloxdTextureIdCoolantMixerBack`               | `coolant_mixer_back.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBackRunning`        | `coolant_mixer_back_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBottom`             | `coolant_mixer_bottom.png`                    | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSide`               | `coolant_mixer_side.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlip`           | `coolant_mixer_side_flip.png`                 | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlipRunning`    | `coolant_mixer_side_flip_running0.png` (0-3)  | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideRunning`        | `coolant_mixer_side_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerTop`                | `coolant_mixer_top.png`                       | Coolant Mixer |\n| `bloxdTextureIdCopperBlock`                    | `copper_block.png`                            | Copper Block |\n| `bloxdTextureIdCopperDeposit`                  | `copper_deposit.png`                          | Copper Deposit |\n| `bloxdTextureIdCopperOre`                      | `copper_ore.png`                              | Copper Ore |\n| `bloxdTextureIdCornBlockBottom`                | `corn_block_bottom.png`                       | Corn Block |\n| `bloxdTextureIdCornBlockSide`                  | `corn_block_side.png`                         | Corn Block |\n| `bloxdTextureIdCornBlockTop`                   | `corn_block_top.png`                          | Corn Block |\n| `bloxdTextureIdCraftingTableTop`               | `crafting_table_top.png`                      | Auto Crafter, Lunite Auto Crafter |\n| `bloxdTextureIdCrate`                          | `crate.png`                                   | Carrot Helper, Crate, Hollow Crate, Melon Helper, Wheat Helper |\n| `bloxdTextureIdCropHarvesterBack`              | `crop_harvester_back.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterBackRunning`       | `crop_harvester_back_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterFront`             | `crop_harvester_front.png`                    | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSide`              | `crop_harvester_side.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSideRunning`       | `crop_harvester_side_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterTop`               | `crop_harvester_top.png`                      | Crop Harvester |\n| `bloxdTextureIdCrusherBack`                    | `crusher_back.png`                            | Crusher |\n| `bloxdTextureIdCrusherFront`                   | `crusher_front.png`                           | Crusher |\n| `bloxdTextureIdCrusherSide`                    | `crusher_side.png`                            | Crusher |\n| `bloxdTextureIdCrusherSideRunning`             | `crusher_side_running0.png` (0-3)             | Crusher |\n| `bloxdTextureIdCrusherTop`                     | `crusher_top.png`                             | Crusher |\n| `bloxdTextureIdCrystalBlock`                   | `crystal_block.png`                           | Crystal Block |\n| `bloxdTextureIdCrystalVatBack`                 | `crystal_vat_back.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatFront`                | `crystal_vat_front.png`                       | Crystal Vat |\n| `bloxdTextureIdCrystalVatSide`                 | `crystal_vat_side.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatSideRunning`          | `crystal_vat_side_running0.png` (0-3)         | Crystal Vat |\n| `bloxdTextureIdCrystalVatTop`                  | `crystal_vat_top.png`                         | Crystal Vat |\n| `bloxdTextureIdCustomLobbyBlockSide`           | `custom_lobby_block_side.png`                 | Custom Lobby Block |\n| `bloxdTextureIdCustomLobbyBlockTop`            | `custom_lobby_block_top.png`                  | Custom Lobby Block |\n| `bloxdTextureIdCutRedSandstone`                | `cut_red_sandstone.png`                       | Marked Red Sandstone, Marked Red Sandstone Slab, Marked Red Sandstone Stairs |\n| `bloxdTextureIdCutSandstone`                   | `cut_sandstone.png`                           | Marked Sandstone, Marked Sandstone Slab, Marked Sandstone Stairs |\n| `bloxdTextureIdCyanConcrete`                   | `cyan_concrete.png`                           | Cyan Concrete, Cyan Concrete Slab, Cyan Concrete Stairs |\n| `bloxdTextureIdCyanGenSpawnCoal`               | `cyan_gen_spawn_coal.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnIron`               | `cyan_gen_spawn_iron.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnTop`                | `cyan_gen_spawn_top.png`                      | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGlazedTerracotta`           | `cyan_glazed_terracotta.png`                  | Cyan Ceramic |\n| `bloxdTextureIdCyanPlanks`                     | `cyan_planks.png`                             | Cyan Planks |\n| `bloxdTextureIdCyanPortal`                     | `cyan_portal0.png` (0-3)                      | Cyan Portal |\n| `bloxdTextureIdCyanSpawnBlockSide`             | `cyan_spawn_block_side.png`                   | Spawn Block (Cyan) |\n| `bloxdTextureIdCyanSpawnBlockTop`              | `cyan_spawn_block_top.png`                    | Spawn Block (Cyan) |\n| `bloxdTextureIdDarkGreenBricks`                | `dark_green_bricks.png`                       | Dark Green Bricks |\n| `bloxdTextureIdDarkstone`                      | `darkstone.png`                               | Darkstone |\n| `bloxdTextureIdDarkstoneBricks`                | `darkstone_bricks.png`                        | Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksCracked`         | `darkstone_bricks_cracked.png`                | Cracked Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksLava`            | `darkstone_bricks_lava.png`                   | Molten Darkstone Bricks |\n| `bloxdTextureIdDarkstoneEngraved`              | `darkstone_engraved.png`                      | Engraved Darkstone |\n| `bloxdTextureIdDarkstoneSmooth`                | `darkstone_smooth.png`                        | Smooth Darkstone |\n| `bloxdTextureIdDeepDrillBack`                  | `deep_drill_back.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillBottom`                | `deep_drill_bottom.png`                       | Deep Drill |\n| `bloxdTextureIdDeepDrillFront`                 | `deep_drill_front.png`                        | Deep Drill |\n| `bloxdTextureIdDeepDrillSide`                  | `deep_drill_side.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillSideRunning`           | `deep_drill_side_running0.png` (0-3)          | Deep Drill |\n| `bloxdTextureIdDeepDrillTop`                   | `deep_drill_top.png`                          | Deep Drill |\n| `bloxdTextureIdDenseSiloSide`                  | `dense_silo_side.png`                         | Dense Silo |\n| `bloxdTextureIdDenseSiloTop`                   | `dense_silo_top.png`                          | Dense Silo |\n| `bloxdTextureIdDiamondBlock`                   | `diamond_block.png`                           | Block of Diamond |\n| `bloxdTextureIdDiamondGenSpawnSide`            | `diamond_gen_spawn_side.png`                  | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondGenSpawnTop`             | `diamond_gen_spawn_top.png`                   | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondOre`                     | `diamond_ore.png`                             | Diamond Ore |\n| `bloxdTextureIdDioriteBrick`                   | `diorite_brick.png`                           | Diorite Bricks, Diorite Bricks Slab, Diorite Bricks Stairs |\n| `bloxdTextureIdDirt`                           | `dirt.png`                                    | Dirt, Dirt Slab, Dry Grass Block, Grass Block, Jungle Grass Block, Pine Grass Block |\n| `bloxdTextureIdDropLocationBlockSide`          | `drop_location_block_side.png`                | Drop Location Block |\n| `bloxdTextureIdDropLocationBlockTop`           | `drop_location_block_top.png`                 | Drop Location Block |\n| `bloxdTextureIdDropPad`                        | `drop_pad.png`                                | Drop Pad |\n| `bloxdTextureIdDryGrassBlock`                  | `dry_grass_block.png`                         | Dry Grass Block, Dry Grass Slab, Overgrown Dry Grass Block |\n| `bloxdTextureIdDryGrassBlockSide`              | `dry_grass_block_side.png`                    | Dry Grass Block |\n| `bloxdTextureIdElectricDrillBack`              | `electric_drill_back.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillBottom`            | `electric_drill_bottom.png`                   | Electric Drill |\n| `bloxdTextureIdElectricDrillFront`             | `electric_drill_front.png`                    | Electric Drill |\n| `bloxdTextureIdElectricDrillSide`              | `electric_drill_side.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillSideRunning`       | `electric_drill_side_running0.png` (0-3)      | Electric Drill |\n| `bloxdTextureIdElectricDrillTop`               | `electric_drill_top.png`                      | Electric Drill |\n| `bloxdTextureIdEmeraldBlock`                   | `emerald_block.png`                           | Block of Emerald |\n| `bloxdTextureIdEmeraldOre`                     | `emerald_ore.png`                             | Emerald Ore |\n| `bloxdTextureIdEndStone`                       | `end_stone.png`                               | Yellowstone |\n| `bloxdTextureIdEngravedAndesite`               | `engraved_andesite.png`                       | Engraved Andesite, Engraved Andesite Slab, Engraved Andesite Stairs |\n| `bloxdTextureIdEngravedDiorite`                | `engraved_diorite.png`                        | Engraved Diorite, Engraved Diorite Slab, Engraved Diorite Stairs |\n| `bloxdTextureIdEngravedGranite`                | `engraved_granite.png`                        | Engraved Granite, Engraved Granite Slab, Engraved Granite Stairs |\n| `bloxdTextureIdEvilLuckyBlock`                 | `evil_lucky_block.png`                        | Evil Lucky Block |\n| `bloxdTextureIdEvilLuckyBlockFace`             | `evil_lucky_block_face.png`                   | Evil Lucky Block |\n| `bloxdTextureIdExplosivePaintBlackSide`        | `explosive_paint_black_side.png`              | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlackTop`         | `explosive_paint_black_top.png`               | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueSide`         | `explosive_paint_blue_side.png`               | Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueTop`          | `explosive_paint_blue_top.png`                | Blue Paintball Explosive, Goal Block (Blue) |\n| `bloxdTextureIdExplosivePaintBrownSide`        | `explosive_paint_brown_side.png`              | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBrownTop`         | `explosive_paint_brown_top.png`               | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanSide`         | `explosive_paint_cyan_side.png`               | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanTop`          | `explosive_paint_cyan_top.png`                | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGraySide`         | `explosive_paint_gray_side.png`               | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGrayTop`          | `explosive_paint_gray_top.png`                | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenSide`        | `explosive_paint_green_side.png`              | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenTop`         | `explosive_paint_green_top.png`               | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueSide`    | `explosive_paint_light_blue_side.png`         | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueTop`     | `explosive_paint_light_blue_top.png`          | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGraySide`    | `explosive_paint_light_gray_side.png`         | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGrayTop`     | `explosive_paint_light_gray_top.png`          | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeSide`         | `explosive_paint_lime_side.png`               | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeTop`          | `explosive_paint_lime_top.png`                | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaSide`      | `explosive_paint_magenta_side.png`            | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaTop`       | `explosive_paint_magenta_top.png`             | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeSide`       | `explosive_paint_orange_side.png`             | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeTop`        | `explosive_paint_orange_top.png`              | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkSide`         | `explosive_paint_pink_side.png`               | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkTop`          | `explosive_paint_pink_top.png`                | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleSide`       | `explosive_paint_purple_side.png`             | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleTop`        | `explosive_paint_purple_top.png`              | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlack`       | `explosive_paint_quick_black.png`             | Black Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlue`        | `explosive_paint_quick_blue.png`              | Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBrown`       | `explosive_paint_quick_brown.png`             | Brown Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickCyan`        | `explosive_paint_quick_cyan.png`              | Cyan Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGray`        | `explosive_paint_quick_gray.png`              | Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGreen`       | `explosive_paint_quick_green.png`             | Green Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightBlue`   | `explosive_paint_quick_light_blue.png`        | Light Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightGray`   | `explosive_paint_quick_light_gray.png`        | Light Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLime`        | `explosive_paint_quick_lime.png`              | Lime Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickMagenta`     | `explosive_paint_quick_magenta.png`           | Magenta Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickOrange`      | `explosive_paint_quick_orange.png`            | Orange Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPink`        | `explosive_paint_quick_pink.png`              | Pink Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPurple`      | `explosive_paint_quick_purple.png`            | Purple Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickRed`         | `explosive_paint_quick_red.png`               | Red Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickWhite`       | `explosive_paint_quick_white.png`             | White Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickYellow`      | `explosive_paint_quick_yellow.png`            | Yellow Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedSide`          | `explosive_paint_red_side.png`                | Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedTop`           | `explosive_paint_red_top.png`                 | Goal Block (Red), Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlack`     | `explosive_paint_seeking_black.png`           | Black Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlue`      | `explosive_paint_seeking_blue.png`            | Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBrown`     | `explosive_paint_seeking_brown.png`           | Brown Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingCyan`      | `explosive_paint_seeking_cyan.png`            | Cyan Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGray`      | `explosive_paint_seeking_gray.png`            | Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGreen`     | `explosive_paint_seeking_green.png`           | Green Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightBlue` | `explosive_paint_seeking_light_blue.png`      | Light Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightGray` | `explosive_paint_seeking_light_gray.png`      | Light Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLime`      | `explosive_paint_seeking_lime.png`            | Lime Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingMagenta`   | `explosive_paint_seeking_magenta.png`         | Magenta Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingOrange`    | `explosive_paint_seeking_orange.png`          | Orange Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPink`      | `explosive_paint_seeking_pink.png`            | Pink Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPurple`    | `explosive_paint_seeking_purple.png`          | Purple Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingRed`       | `explosive_paint_seeking_red.png`             | Red Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingWhite`     | `explosive_paint_seeking_white.png`           | White Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingYellow`    | `explosive_paint_seeking_yellow.png`          | Yellow Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlack`      | `explosive_paint_sticky_black.png`            | Black Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlue`       | `explosive_paint_sticky_blue.png`             | Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBrown`      | `explosive_paint_sticky_brown.png`            | Brown Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyCyan`       | `explosive_paint_sticky_cyan.png`             | Cyan Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGray`       | `explosive_paint_sticky_gray.png`             | Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGreen`      | `explosive_paint_sticky_green.png`            | Green Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightBlue`  | `explosive_paint_sticky_light_blue.png`       | Light Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightGray`  | `explosive_paint_sticky_light_gray.png`       | Light Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLime`       | `explosive_paint_sticky_lime.png`             | Lime Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyMagenta`    | `explosive_paint_sticky_magenta.png`          | Magenta Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyOrange`     | `explosive_paint_sticky_orange.png`           | Orange Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPink`       | `explosive_paint_sticky_pink.png`             | Pink Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPurple`     | `explosive_paint_sticky_purple.png`           | Purple Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyRed`        | `explosive_paint_sticky_red.png`              | Red Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyWhite`      | `explosive_paint_sticky_white.png`            | White Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyYellow`     | `explosive_paint_sticky_yellow.png`           | Yellow Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteSide`        | `explosive_paint_white_side.png`              | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteTop`         | `explosive_paint_white_top.png`               | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowSide`       | `explosive_paint_yellow_side.png`             | Yellow Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowTop`        | `explosive_paint_yellow_top.png`              | Yellow Paintball Explosive |\n| `bloxdTextureIdExpressBeltSlabSide`            | `express_belt_slab_side.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTop`                 | `express_belt_top.png`                        | Express Belt |\n| `bloxdTextureIdExpressBeltTurnLeft`            | `express_belt_turn_left.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTurnRight`           | `express_belt_turn_right.png`                 | Express Belt |\n| `bloxdTextureIdExtraCompressedMessyStone`      | `extra_compressed_messy_stone.png`            | Extra Compressed Messy Stone |\n| `bloxdTextureIdFallenCherryLeavesSide`         | `fallen_cherry_leaves_side.png`               | Fallen Cherry Leaves |\n| `bloxdTextureIdFallenMapleLeavesSide`          | `fallen_maple_leaves_side.png`                | Fallen Maple Leaves |\n| `bloxdTextureIdFarmland`                       | `farmland.png`                                | Tilled Soil |\n| `bloxdTextureIdFastBeltSlabSide`               | `fast_belt_slab_side.png`                     | Fast Belt, Fast Loader |\n| `bloxdTextureIdFastBeltTop`                    | `fast_belt_top.png`                           | Fast Belt |\n| `bloxdTextureIdFastBeltTurnLeft`               | `fast_belt_turn_left.png`                     | Fast Belt |\n| `bloxdTextureIdFastBeltTurnRight`              | `fast_belt_turn_right.png`                    | Fast Belt |\n| `bloxdTextureIdFastLoaderSlabFront`            | `fast_loader_slab_front.png`                  | Fast Loader |\n| `bloxdTextureIdFastLoaderTop`                  | `fast_loader_top.png`                         | Fast Loader |\n| `bloxdTextureIdFertilisedSoil`                 | `fertilised_soil.png`                         | Fertilised Soil |\n| `bloxdTextureIdFinishBlock`                    | `finish_block.png`                            | Finish Block |\n| `bloxdTextureIdFireballBlock`                  | `fireball_block.png`                          | Fireball Block |\n| `bloxdTextureIdFluidTank`                      | `fluid_tank.png`                              | Fluid Tank |\n| `bloxdTextureIdFluidTankFill1`                 | `fluid_tank_fill1_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill2`                 | `fluid_tank_fill2_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill3`                 | `fluid_tank_fill3_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill4`                 | `fluid_tank_fill4_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFoodLuckyBlock`                 | `food_lucky_block.png`                        | Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockRare`             | `food_lucky_block_rare.png`                   | Rare Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockSuper`            | `food_lucky_block_super.png`                  | Super Food Lucky Block |\n| `bloxdTextureIdForgeHopperTop`                 | `forge_hopper_top.png`                        | Forge Hopper |\n| `bloxdTextureIdFuelPort`                       | `fuel_port.png`                               | Reactor Port |\n| `bloxdTextureIdFuelRod`                        | `fuel_rod0.png` (0-3)                         | Fuel Rod |\n| `bloxdTextureIdGeneratorSide`                  | `generator_side.png`                          | Generator |\n| `bloxdTextureIdGeneratorSideRunning`           | `generator_side_running0.png` (0-3)           | Generator |\n| `bloxdTextureIdGeneratorTop`                   | `generator_top.png`                           | Generator |\n| `bloxdTextureIdGhostChestBack`                 | `ghost_chest_back.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestFront`                | `ghost_chest_front.png`                       | Ghost Chest |\n| `bloxdTextureIdGhostChestSide`                 | `ghost_chest_side.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestTop`                  | `ghost_chest_top.png`                         | Ghost Chest |\n| `bloxdTextureIdGhostLuckyBlock`                | `ghost_lucky_block.png`                       | Ghost Lucky Block |\n| `bloxdTextureIdGhostMysteryBlock`              | `ghost_mystery_block.png`                     | Ghost Mystery Block |\n| `bloxdTextureIdGlass`                          | `glass.png`                                   | Glass, Glass Pane |\n| `bloxdTextureIdGlassBlack`                     | `glass_black.png`                             | Black Glass, Black Glass Pane |\n| `bloxdTextureIdGlassBlue`                      | `glass_blue.png`                              | Blue Glass, Blue Glass Pane |\n| `bloxdTextureIdGlassBrown`                     | `glass_brown.png`                             | Brown Glass, Brown Glass Pane |\n| `bloxdTextureIdGlassCyan`                      | `glass_cyan.png`                              | Cyan Glass, Cyan Glass Pane |\n| `bloxdTextureIdGlassGray`                      | `glass_gray.png`                              | Gray Glass, Gray Glass Pane |\n| `bloxdTextureIdGlassGreen`                     | `glass_green.png`                             | Green Glass, Green Glass Pane |\n| `bloxdTextureIdGlassLightBlue`                 | `glass_light_blue.png`                        | Light Blue Glass, Light Blue Glass Pane |\n| `bloxdTextureIdGlassLightGray`                 | `glass_light_gray.png`                        | Light Gray Glass, Light Gray Glass Pane |\n| `bloxdTextureIdGlassLime`                      | `glass_lime.png`                              | Lime Glass, Lime Glass Pane |\n| `bloxdTextureIdGlassMagenta`                   | `glass_magenta.png`                           | Magenta Glass, Magenta Glass Pane |\n| `bloxdTextureIdGlassOrange`                    | `glass_orange.png`                            | Orange Glass, Orange Glass Pane |\n| `bloxdTextureIdGlassPink`                      | `glass_pink.png`                              | Pink Glass, Pink Glass Pane |\n| `bloxdTextureIdGlassPurple`                    | `glass_purple.png`                            | Purple Glass, Purple Glass Pane |\n| `bloxdTextureIdGlassRed`                       | `glass_red.png`                               | Red Glass, Red Glass Pane |\n| `bloxdTextureIdGlassSilver`                    | `glass_silver.png`                            |  |\n| `bloxdTextureIdGlassWhite`                     | `glass_white.png`                             | White Glass, White Glass Pane |\n| `bloxdTextureIdGlassYellow`                    | `glass_yellow.png`                            | Yellow Glass, Yellow Glass Pane |\n| `bloxdTextureIdGlowLamp`                       | `glow_lamp.png`                               | Glow Lamp |\n| `bloxdTextureIdGlowstone`                      | `glowstone.png`                               | Golden Decoration |\n| `bloxdTextureIdGoldBlock`                      | `gold_block.png`                              | Block of Gold |\n| `bloxdTextureIdGoldDeposit`                    | `gold_deposit.png`                            | Gold Deposit |\n| `bloxdTextureIdGoldOre`                        | `gold_ore.png`                                | Gold Ore |\n| `bloxdTextureIdGraniteBrick`                   | `granite_brick.png`                           | Granite Bricks, Granite Bricks Slab, Granite Bricks Stairs |\n| `bloxdTextureIdGraphiteBlock`                  | `graphite_block.png`                          | Graphite Block |\n| `bloxdTextureIdGrassBlockSide`                 | `grass_block_side.png`                        | Grass Block |\n| `bloxdTextureIdGrassTop`                       | `grass_top.png`                               | Grass Block, Grass Slab, Overgrown Grass Block |\n| `bloxdTextureIdGravel`                         | `gravel.png`                                  | Gravel |\n| `bloxdTextureIdGrayConcrete`                   | `gray_concrete.png`                           | Dash Road 12, Dash Road 14, Dash Road 16, Dash Road 18, Dash Road 20, Dash Road 22, Dash Road 24, Dash Road 26, Dash Road 28, Dash Road 30, Dash Road 32, Dash Road 34, Dash Road 36, Dash Road 38, Dash Road 40, Dash Road 42, Dash Road 44, Gray Concrete, Gray Concrete Slab, Gray Concrete Stairs |\n| `bloxdTextureIdGrayGenSpawnCoal`               | `gray_gen_spawn_coal.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnIron`               | `gray_gen_spawn_iron.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnTop`                | `gray_gen_spawn_top.png`                      | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGlazedTerracotta`           | `gray_glazed_terracotta.png`                  | Gray Ceramic |\n| `bloxdTextureIdGrayPlanks`                     | `gray_planks.png`                             | Gray Planks |\n| `bloxdTextureIdGrayPortal`                     | `gray_portal0.png` (0-3)                      | Gray Portal |\n| `bloxdTextureIdGraySpawnBlockSide`             | `gray_spawn_block_side.png`                   | Spawn Block (Gray) |\n| `bloxdTextureIdGraySpawnBlockTop`              | `gray_spawn_block_top.png`                    | Spawn Block (Gray) |\n| `bloxdTextureIdGreenBricks`                    | `green_bricks.png`                            | Green Bricks |\n| `bloxdTextureIdGreenConcrete`                  | `green_concrete.png`                          | Green Concrete, Green Concrete Slab, Green Concrete Stairs |\n| `bloxdTextureIdGreenGlazedTerracotta`          | `green_glazed_terracotta.png`                 | Green Ceramic |\n| `bloxdTextureIdGreenLuckyBlock`                | `green_lucky_block.png`                       | Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockRare`            | `green_lucky_block_rare.png`                  | Rare Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockSuper`           | `green_lucky_block_super.png`                 | Super Food Lucky Block |\n| `bloxdTextureIdGreenPlanks`                    | `green_planks.png`                            | Green Planks |\n| `bloxdTextureIdGreenPortal`                    | `green_portal0.png` (0-3)                     | Green Portal |\n| `bloxdTextureIdGreenSpawnBlockSide`            | `green_spawn_block_side.png`                  | Spawn Block (Green) |\n| `bloxdTextureIdGreenSpawnBlockTop`             | `green_spawn_block_top.png`                   | Spawn Block (Green) |\n| `bloxdTextureIdGreenStone`                     | `green_stone.png`                             | Green Stone |\n| `bloxdTextureIdGrenadeBlock`                   | `grenade_block.png`                           | Grenade |\n| `bloxdTextureIdGreyPortal`                     | `grey_portal0.png` (0-3)                      | Grey Portal |\n| `bloxdTextureIdGunLuckyBlock`                  | `gun_lucky_block.png`                         | Gun Lucky Block |\n| `bloxdTextureIdHardenedClay`                   | `hardened_clay.png`                           | Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlack`       | `hardened_clay_stained_black.png`             | Black Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlue`        | `hardened_clay_stained_blue.png`              | Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBrown`       | `hardened_clay_stained_brown.png`             | Brown Baked Clay |\n| `bloxdTextureIdHardenedClayStainedCyan`        | `hardened_clay_stained_cyan.png`              | Cyan Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGray`        | `hardened_clay_stained_gray.png`              | Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGreen`       | `hardened_clay_stained_green.png`             | Green Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLightBlue`   | `hardened_clay_stained_light_blue.png`        | Light Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLime`        | `hardened_clay_stained_lime.png`              | Lime Baked Clay |\n| `bloxdTextureIdHardenedClayStainedMagenta`     | `hardened_clay_stained_magenta.png`           | Magenta Baked Clay |\n| `bloxdTextureIdHardenedClayStainedOrange`      | `hardened_clay_stained_orange.png`            | Orange Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPink`        | `hardened_clay_stained_pink.png`              | Pink Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPurple`      | `hardened_clay_stained_purple.png`            | Purple Baked Clay |\n| `bloxdTextureIdHardenedClayStainedRed`         | `hardened_clay_stained_red.png`               | Red Baked Clay |\n| `bloxdTextureIdHardenedClayStainedSilver`      | `hardened_clay_stained_silver.png`            | Light Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedWhite`       | `hardened_clay_stained_white.png`             | White Baked Clay |\n| `bloxdTextureIdHardenedClayStainedYellow`      | `hardened_clay_stained_yellow.png`            | Yellow Baked Clay |\n| `bloxdTextureIdHarvesterBottom`                | `harvester_bottom.png`                        | Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteBottom`          | `harvester_lunite_bottom.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide0`           | `harvester_lunite_side_0.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide1`           | `harvester_lunite_side_1.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteTop`             | `harvester_lunite_top.png`                    | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterSide0`                 | `harvester_side0.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterSide1`                 | `harvester_side1.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterTop`                   | `harvester_top.png`                           | Auto Harvester |\n| `bloxdTextureIdHayBlockSide`                   | `hay_block_side.png`                          | Hay Bale |\n| `bloxdTextureIdHayBlockTop`                    | `hay_block_top.png`                           | Wheat Helper |\n| `bloxdTextureIdHomesteadCore`                  | `homestead_core.png`                          | Homestead Core |\n| `bloxdTextureIdHomesteadCoreCap`               | `homestead_core_cap.png`                      | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreCrown`             | `homestead_core_crown.png`                    | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreMid`               | `homestead_core_mid0.png` (0-3)               | _Homestead Core Mid |\n| `bloxdTextureIdHyperCompressedMessyStone`      | `hyper_compressed_messy_stone.png`            | Hyper Compressed Messy Stone |\n| `bloxdTextureIdIce`                            | `ice.png`                                     | Ice, Melting Ice |\n| `bloxdTextureIdIceBrick`                       | `ice_brick.png`                               | Ice Bricks, Ice Bricks Slab, Ice Bricks Stairs |\n| `bloxdTextureIdIceballBlock`                   | `iceball_block.png`                           | Iceball Block |\n| `bloxdTextureIdInvisibleSolid`                 | `invisible_solid.png`                         | Invisible Black Light, Invisible Blue Light, Invisible Brown Light, Invisible Cyan Light, Invisible Gray Light, Invisible Green Light, Invisible Light Blue Light, Invisible Light Gray Light, Invisible Lime Light, Invisible Magenta Light, Invisible Orange Light, Invisible Pink Light, Invisible Purple Light, Invisible Red Light, Invisible Sky Light, Invisible Solid, Invisible White Light, Invisible Yellow Light |\n| `bloxdTextureIdIronBlock`                      | `iron_block.png`                              | Block of Iron |\n| `bloxdTextureIdIronChestBack`                  | `iron_chest_back.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestFront`                 | `iron_chest_front.png`                        | Iron Chest |\n| `bloxdTextureIdIronChestSide`                  | `iron_chest_side.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestTop`                   | `iron_chest_top.png`                          | Iron Chest |\n| `bloxdTextureIdIronDeposit`                    | `iron_deposit.png`                            | Iron Deposit |\n| `bloxdTextureIdIronOre`                        | `iron_ore.png`                                | Iron Ore |\n| `bloxdTextureIdIronWatermelonSide`             | `iron_watermelon_side.png`                    | Iron Watermelon |\n| `bloxdTextureIdIronWatermelonTop`              | `iron_watermelon_top.png`                     | Iron Watermelon |\n| `bloxdTextureIdIsotopeCometHeart`              | `isotope_comet_heart.png`                     | Isotope Comet Heart |\n| `bloxdTextureIdIsotopeCometOre`                | `isotope_comet_ore.png`                       | Isotope Comet Ore |\n| `bloxdTextureIdJetpackBack`                    | `jetpack_back.png`                            | _Jetpack Back |\n| `bloxdTextureIdJungleGrassBlock`               | `jungle_grass_block.png`                      | Jungle Grass Block, Jungle Grass Slab, Overgrown Jungle Grass Block |\n| `bloxdTextureIdJungleGrassBlockSide`           | `jungle_grass_block_side.png`                 | Jungle Grass Block |\n| `bloxdTextureIdLapisBlock`                     | `lapis_block.png`                             | Block of Lapis Lazuli |\n| `bloxdTextureIdLapisOre`                       | `lapis_ore.png`                               | Lapis Lazuli Ore |\n| `bloxdTextureIdLaserBack`                      | `laser_back.png`                              | Laser |\n| `bloxdTextureIdLaserFront`                     | `laser_front.png`                             | Laser |\n| `bloxdTextureIdLaserSide`                      | `laser_side.png`                              | Laser |\n| `bloxdTextureIdLava`                           | `lava0.png` (0-7)                             | Lava, Placed Lava |\n| `bloxdTextureIdLeatherBlockSide`               | `leather_block_side.png`                      | Leather Block |\n| `bloxdTextureIdLeatherBlockTop`                | `leather_block_top.png`                       | Leather Block |\n| `bloxdTextureIdLeavesAspen`                    | `leaves_aspen.png`                            | Aspen Leaves |\n| `bloxdTextureIdLeavesAspenAutumn`              | `leaves_aspen_autumn.png`                     | Autumn Aspen Leaves |\n| `bloxdTextureIdLeavesCedar`                    | `leaves_cedar.png`                            | Cedar Leaves |\n| `bloxdTextureIdLeavesCherry`                   | `leaves_cherry.png`                           | Cherry Leaves, Fallen Cherry Leaves |\n| `bloxdTextureIdLeavesCherryFruity`             | `leaves_cherry_fruity.png`                    | Fruity Cherry Leaves |\n| `bloxdTextureIdLeavesJungle`                   | `leaves_jungle.png`                           | Jungle Leaves |\n| `bloxdTextureIdLeavesMango`                    | `leaves_mango.png`                            | Mango Leaves |\n| `bloxdTextureIdLeavesMangoFruity`              | `leaves_mango_fruity.png`                     | Fruity Mango Leaves |\n| `bloxdTextureIdLeavesMaple`                    | `leaves_maple.png`                            | Maple Leaves |\n| `bloxdTextureIdLeavesMapleAutumn`              | `leaves_maple_autumn.png`                     | Autumn Maple Leaves, Fallen Maple Leaves |\n| `bloxdTextureIdLeavesMapleFruity`              | `leaves_maple_fruity.png`                     | Fruity Maple Leaves |\n| `bloxdTextureIdLeavesPalm`                     | `leaves_palm.png`                             | Palm Leaves |\n| `bloxdTextureIdLeavesPalmFruity`               | `leaves_palm_fruity.png`                      | Fruity Palm Leaves |\n| `bloxdTextureIdLeavesPear`                     | `leaves_pear.png`                             | Pear Leaves |\n| `bloxdTextureIdLeavesPearFruity`               | `leaves_pear_fruity.png`                      | Fruity Pear Leaves |\n| `bloxdTextureIdLeavesPine`                     | `leaves_pine.png`                             | Pine Leaves |\n| `bloxdTextureIdLeavesPineCone`                 | `leaves_pine_cone.png`                        | Pine Cone Leaves |\n| `bloxdTextureIdLeavesPlum`                     | `leaves_plum.png`                             | Plum Leaves |\n| `bloxdTextureIdLeavesPlumFruity`               | `leaves_plum_fruity.png`                      | Fruity Plum Leaves |\n| `bloxdTextureIdLeavesSpectral`                 | `leaves_spectral.png`                         | Spectral Leaves |\n| `bloxdTextureIdLightBlueConcrete`              | `light_blue_concrete.png`                     | Light Blue Concrete, Light Blue Concrete Slab, Light Blue Concrete Stairs |\n| `bloxdTextureIdLightBlueGlazedTerracotta`      | `light_blue_glazed_terracotta.png`            | Light Blue Ceramic |\n| `bloxdTextureIdLightBlueLuckyBlock`            | `light_blue_lucky_block.png`                  | Ultra Lucky Block |\n| `bloxdTextureIdLightBluePlanks`                | `light_blue_planks.png`                       | Light Blue Planks |\n| `bloxdTextureIdLightBlueSpawnBlockSide`        | `light_blue_spawn_block_side.png`             | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightBlueSpawnBlockTop`         | `light_blue_spawn_block_top.png`              | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightGrayConcrete`              | `light_gray_concrete.png`                     | Light Gray Concrete, Light Gray Concrete Slab, Light Gray Concrete Stairs |\n| `bloxdTextureIdLightGrayGlazedTerracotta`      | `light_gray_glazed_terracotta.png`            | Light Gray Ceramic |\n| `bloxdTextureIdLightGrayPlanks`                | `light_gray_planks.png`                       | Light Gray Planks |\n| `bloxdTextureIdLightGraySpawnBlockSide`        | `light_gray_spawn_block_side.png`             | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightGraySpawnBlockTop`         | `light_gray_spawn_block_top.png`              | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightbluePortal`                | `lightblue_portal0.png` (0-3)                 | Light Blue Portal |\n| `bloxdTextureIdLightgrayPortal`                | `lightgray_portal0.png` (0-3)                 | Light Gray Portal |\n| `bloxdTextureIdLimeConcrete`                   | `lime_concrete.png`                           | Lime Concrete, Lime Concrete Slab, Lime Concrete Stairs |\n| `bloxdTextureIdLimeGenSpawnCoal`               | `lime_gen_spawn_coal.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnIron`               | `lime_gen_spawn_iron.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnTop`                | `lime_gen_spawn_top.png`                      | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGlazedTerracotta`           | `lime_glazed_terracotta.png`                  | Lime Ceramic |\n| `bloxdTextureIdLimePlanks`                     | `lime_planks.png`                             | Lime Planks |\n| `bloxdTextureIdLimePortal`                     | `lime_portal0.png` (0-3)                      | Lime Portal |\n| `bloxdTextureIdLimeSpawnBlockSide`             | `lime_spawn_block_side.png`                   | Spawn Block (Lime) |\n| `bloxdTextureIdLimeSpawnBlockTop`              | `lime_spawn_block_top.png`                    | Spawn Block (Lime) |\n| `bloxdTextureIdLogAncientMaple`                | `log_ancient_maple.png`                       | Ancient Maple Log |\n| `bloxdTextureIdLogAspen`                       | `log_aspen.png`                               | Aspen Log |\n| `bloxdTextureIdLogCedar`                       | `log_cedar.png`                               | Cedar Log |\n| `bloxdTextureIdLogCherry`                      | `log_cherry.png`                              | Cherry Log |\n| `bloxdTextureIdLogJungle`                      | `log_jungle.png`                              | Jungle Log |\n| `bloxdTextureIdLogMango`                       | `log_mango.png`                               | Mango Log |\n| `bloxdTextureIdLogMaple`                       | `log_maple.png`                               | Maple Log |\n| `bloxdTextureIdLogPalm`                        | `log_palm.png`                                | Palm Log |\n| `bloxdTextureIdLogPear`                        | `log_pear.png`                                | Pear Log |\n| `bloxdTextureIdLogPine`                        | `log_pine.png`                                | Pine Log |\n| `bloxdTextureIdLogPlum`                        | `log_plum.png`                                | Plum Log |\n| `bloxdTextureIdLogSpectral`                    | `log_spectral.png`                            | Spectral Log |\n| `bloxdTextureIdLuckyBlockPinkQuestion`         | `lucky_block_pink_question.png`               | Pet Lucky Block, Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionRare`     | `lucky_block_pink_question_rare.png`          | Rare Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionSuper`    | `lucky_block_pink_question_super.png`         | Super Potion Lucky Block |\n| `bloxdTextureIdLuniteBlock`                    | `lunite_block.png`                            | Block of Lunite |\n| `bloxdTextureIdLuniteOre`                      | `lunite_ore.png`                              | Lunite Ore |\n| `bloxdTextureIdMachineBenchSide`               | `machine_bench_side.png`                      | Machine Bench |\n| `bloxdTextureIdMachineBenchTop`                | `machine_bench_top.png`                       | Machine Bench |\n| `bloxdTextureIdMachineSide`                    | `machine_side.png`                            | Alloy Kiln, Assembler, Crop Harvester, Crusher, Crystal Vat, Drop Pad, Forge Hopper, Generator, Mob Farm, Press, Recycler, Shatter Mill, Smelter, Tree Cutter, Volt Engine, Wire Mill |\n| `bloxdTextureIdMagentaConcrete`                | `magenta_concrete.png`                        | Magenta Concrete, Magenta Concrete Slab, Magenta Concrete Stairs |\n| `bloxdTextureIdMagentaGlazedTerracotta`        | `magenta_glazed_terracotta.png`               | Magenta Ceramic |\n| `bloxdTextureIdMagentaPlanks`                  | `magenta_planks.png`                          | Magenta Planks |\n| `bloxdTextureIdMagentaPortal`                  | `magenta_portal0.png` (0-3)                   | Magenta Portal |\n| `bloxdTextureIdMagentaSpawnBlockSide`          | `magenta_spawn_block_side.png`                | Spawn Block (Magenta) |\n| `bloxdTextureIdMagentaSpawnBlockTop`           | `magenta_spawn_block_top.png`                 | Spawn Block (Magenta) |\n| `bloxdTextureIdMagma`                          | `magma.png`                                   | Magma |\n| `bloxdTextureIdMailboxFront`                   | `mailbox_front.png`                           | Mailbox |\n| `bloxdTextureIdMailboxFrontFull`               | `mailbox_front_full.png`                      | Mailbox |\n| `bloxdTextureIdMailboxSide`                    | `mailbox_side.png`                            | Mailbox |\n| `bloxdTextureIdMangoBlockBottom`               | `mango_block_bottom.png`                      | Mango Block |\n| `bloxdTextureIdMangoBlockSide`                 | `mango_block_side.png`                        | Mango Block |\n| `bloxdTextureIdMangoBlockTop`                  | `mango_block_top.png`                         | Mango Block |\n| `bloxdTextureIdMegaCompressedMessyStone`       | `mega_compressed_messy_stone.png`             | Mega Compressed Messy Stone |\n| `bloxdTextureIdMelonSide`                      | `melon_side.png`                              | Melon |\n| `bloxdTextureIdMelonTop`                       | `melon_top.png`                               | Melon, Melon Helper |\n| `bloxdTextureIdMeltingIce`                     | `melting_ice.png`                             | Melting Ice |\n| `bloxdTextureIdMessyStone`                     | `messy_stone.png`                             | Messy Stone, Messy Stone Slab, Messy Stone Stairs, Stone Generator |\n| `bloxdTextureIdMobFarmBack`                    | `mob_farm_back.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmFront`                   | `mob_farm_front.png`                          | Mob Farm |\n| `bloxdTextureIdMobFarmSide`                    | `mob_farm_side.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmSideRunning`             | `mob_farm_side_running0.png` (0-3)            | Mob Farm |\n| `bloxdTextureIdMobFarmTop`                     | `mob_farm_top.png`                            | Mob Farm |\n| `bloxdTextureIdMobSpawnerBlockEmptySide`       | `mob_spawner_block_empty_side.png`            | Empty Spawner Block |\n| `bloxdTextureIdMobSpawnerBlockTop`             | `mob_spawner_block_top.png`                   | Bear Spawner Block, Camel Spawner Block, Cave Golem Spawner Block, Cow Spawner Block, Crone Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Empty Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Goofy Golem Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Moonstone Guardian Spawner Block, Pig Spawner Block, Sheep Spawner Block, Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerHostileBlockSide`     | `mob_spawner_hostile_block_side.png`          | Bear Spawner Block, Cave Golem Spawner Block, Crone Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Guardian Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block |\n| `bloxdTextureIdMobSpawnerNeutralBlockSide`     | `mob_spawner_neutral_block_side.png`          | Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerPassiveBlockSide`     | `mob_spawner_passive_block_side.png`          | Camel Spawner Block, Cow Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Gold Goofy Golem Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Pig Spawner Block, Sheep Spawner Block |\n| `bloxdTextureIdMoonstoneBlock`                 | `moonstone_block.png`                         | Block of Moonstone |\n| `bloxdTextureIdMoonstoneChestBack`             | `moonstone_chest_back.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestFront`            | `moonstone_chest_front.png`                   | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestSide`             | `moonstone_chest_side.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestTop`              | `moonstone_chest_top.png`                     | Moonstone Chest |\n| `bloxdTextureIdMoonstoneExplosiveSide`         | `moonstone_explosive_side.png`                | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneExplosiveTop`          | `moonstone_explosive_top.png`                 | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneGenSpawnSide`          | `moonstone_gen_spawn_side.png`                | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneGenSpawnTop`           | `moonstone_gen_spawn_top.png`                 | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneOre`                   | `moonstone_ore.png`                           | Moonstone Ore |\n| `bloxdTextureIdMossyCobblestone`               | `mossy_cobblestone.png`                       | Mossy Messy Stone, Mossy Stone Slab, Mossy Stone Stairs |\n| `bloxdTextureIdMushroomStem`                   | `mushroom_stem.png`                           | Mushroom Stem |\n| `bloxdTextureIdMysteryBlock`                   | `mystery_block.png`                           | Mystery Block |\n| `bloxdTextureIdNeonBlack`                      | `neon_black.png`                              | Black Neon |\n| `bloxdTextureIdNeonBlue`                       | `neon_blue.png`                               | Blue Neon |\n| `bloxdTextureIdNeonBrown`                      | `neon_brown.png`                              | Brown Neon |\n| `bloxdTextureIdNeonCyan`                       | `neon_cyan.png`                               | Cyan Neon |\n| `bloxdTextureIdNeonGray`                       | `neon_gray.png`                               | Gray Neon |\n| `bloxdTextureIdNeonGreen`                      | `neon_green.png`                              | Green Neon |\n| `bloxdTextureIdNeonLightBlue`                  | `neon_light_blue.png`                         | Light Blue Neon |\n| `bloxdTextureIdNeonLightGray`                  | `neon_light_gray.png`                         | Light Gray Neon |\n| `bloxdTextureIdNeonLime`                       | `neon_lime.png`                               | Lime Neon |\n| `bloxdTextureIdNeonMagenta`                    | `neon_magenta.png`                            | Magenta Neon |\n| `bloxdTextureIdNeonOrange`                     | `neon_orange.png`                             | Orange Neon |\n| `bloxdTextureIdNeonPink`                       | `neon_pink.png`                               | Pink Neon |\n| `bloxdTextureIdNeonPurple`                     | `neon_purple.png`                             | Purple Neon |\n| `bloxdTextureIdNeonRed`                        | `neon_red.png`                                | Red Neon |\n| `bloxdTextureIdNeonWhite`                      | `neon_white.png`                              | White Neon |\n| `bloxdTextureIdNeonYellow`                     | `neon_yellow.png`                             | Yellow Neon |\n| `bloxdTextureIdNetherBrick`                    | `nether_brick.png`                            | Dark Red Brick |\n| `bloxdTextureIdNetherrack`                     | `netherrack.png`                              | Dark Red Stone |\n| `bloxdTextureIdNovaBombSide`                   | `nova_bomb_side.png`                          | Nova Bomb |\n| `bloxdTextureIdNovaBombTop`                    | `nova_bomb_top.png`                           | Nova Bomb |\n| `bloxdTextureIdObbyAbsorbBlock`                | `obby_absorb_block.png`                       | Obby Absorb Block |\n| `bloxdTextureIdObbyAbsorbDeathBlock`           | `obby_absorb_death_block.png`                 | Obby Absorb Death Block |\n| `bloxdTextureIdObbyDeathBlock`                 | `obby_death_block.png`                        | Obby Death Block |\n| `bloxdTextureIdObsidian`                       | `obsidian.png`                                | Obsidian |\n| `bloxdTextureIdOneWayGlass`                    | `one_way_glass.png`                           | One Way Glass |\n| `bloxdTextureIdOneWayGlassClear`               | `one_way_glass_clear.png`                     | One Way Glass |\n| `bloxdTextureIdOrangeConcrete`                 | `orange_concrete.png`                         | Orange Concrete, Orange Concrete Slab, Orange Concrete Stairs |\n| `bloxdTextureIdOrangeGlazedTerracotta`         | `orange_glazed_terracotta.png`                | Orange Ceramic |\n| `bloxdTextureIdOrangeLuckyBlock`               | `orange_lucky_block.png`                      | Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockRare`           | `orange_lucky_block_rare.png`                 | Rare Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockSuper`          | `orange_lucky_block_super.png`                | Super Tools Lucky Block |\n| `bloxdTextureIdOrangePlanks`                   | `orange_planks.png`                           | Orange Planks |\n| `bloxdTextureIdOrangePortal`                   | `orange_portal0.png` (0-3)                    | Orange Portal |\n| `bloxdTextureIdOrangeSpawnBlockSide`           | `orange_spawn_block_side.png`                 | Spawn Block (Orange) |\n| `bloxdTextureIdOrangeSpawnBlockTop`            | `orange_spawn_block_top.png`                  | Spawn Block (Orange) |\n| `bloxdTextureIdOreGenSpawnSide`                | `ore_gen_spawn_side.png`                      | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOreGenSpawnTop`                 | `ore_gen_spawn_top.png`                       | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOutput`                         | `output.png`                                  | Centrifuge, Collider, Condenser, Coolant Mixer, Reactor Port, Synthesizer |\n| `bloxdTextureIdPackedSnow`                     | `packed_snow.png`                             | Packed Snow |\n| `bloxdTextureIdPartsBenchSide`                 | `parts_bench_side.png`                        | Parts Bench |\n| `bloxdTextureIdPartsBenchTop`                  | `parts_bench_top.png`                         | Parts Bench |\n| `bloxdTextureIdPatternedGlassBlack`            | `patterned_glass_black.png`                   | Patterned Black Glass, Patterned Black Glass Pane |\n| `bloxdTextureIdPatternedGlassBlue`             | `patterned_glass_blue.png`                    | Patterned Blue Glass, Patterned Blue Glass Pane |\n| `bloxdTextureIdPatternedGlassBrown`            | `patterned_glass_brown.png`                   | Patterned Brown Glass, Patterned Brown Glass Pane |\n| `bloxdTextureIdPatternedGlassCyan`             | `patterned_glass_cyan.png`                    | Patterned Cyan Glass, Patterned Cyan Glass Pane |\n| `bloxdTextureIdPatternedGlassGray`             | `patterned_glass_gray.png`                    | Patterned Gray Glass, Patterned Gray Glass Pane |\n| `bloxdTextureIdPatternedGlassGreen`            | `patterned_glass_green.png`                   | Patterned Green Glass, Patterned Green Glass Pane |\n| `bloxdTextureIdPatternedGlassLightBlue`        | `patterned_glass_light_blue.png`              | Patterned Light Blue Glass, Patterned Light Blue Glass Pane |\n| `bloxdTextureIdPatternedGlassLightGray`        | `patterned_glass_light_gray.png`              | Patterned Light Gray Glass, Patterned Light Gray Glass Pane |\n| `bloxdTextureIdPatternedGlassLime`             | `patterned_glass_lime.png`                    | Patterned Lime Glass, Patterned Lime Glass Pane |\n| `bloxdTextureIdPatternedGlassMagenta`          | `patterned_glass_magenta.png`                 | Patterned Magenta Glass, Patterned Magenta Glass Pane |\n| `bloxdTextureIdPatternedGlassOrange`           | `patterned_glass_orange.png`                  | Patterned Orange Glass, Patterned Orange Glass Pane |\n| `bloxdTextureIdPatternedGlassPink`             | `patterned_glass_pink.png`                    | Patterned Pink Glass, Patterned Pink Glass Pane |\n| `bloxdTextureIdPatternedGlassPurple`           | `patterned_glass_purple.png`                  | Patterned Purple Glass, Patterned Purple Glass Pane |\n| `bloxdTextureIdPatternedGlassRed`              | `patterned_glass_red.png`                     | Patterned Red Glass, Patterned Red Glass Pane |\n| `bloxdTextureIdPatternedGlassWhite`            | `patterned_glass_white.png`                   | Patterned White Glass, Patterned White Glass Pane |\n| `bloxdTextureIdPatternedGlassYellow`           | `patterned_glass_yellow.png`                  | Patterned Yellow Glass, Patterned Yellow Glass Pane |\n| `bloxdTextureIdPearBlockBottom`                | `pear_block_bottom.png`                       | Pear Block |\n| `bloxdTextureIdPearBlockSide`                  | `pear_block_side.png`                         | Pear Block |\n| `bloxdTextureIdPearBlockTop`                   | `pear_block_top.png`                          | Pear Block |\n| `bloxdTextureIdPetLuckyBlock`                  | `pet_lucky_block.png`                         | Pet Lucky Block |\n| `bloxdTextureIdPineConeBlockSide`              | `pine_cone_block_side.png`                    | Pine Cone Block |\n| `bloxdTextureIdPineConeBlockTop`               | `pine_cone_block_top.png`                     | Pine Cone Block |\n| `bloxdTextureIdPineGrassBlock`                 | `pine_grass_block.png`                        | Overgrown Pine Grass Block, Pine Grass Block, Pine Grass Slab |\n| `bloxdTextureIdPineGrassBlockSide`             | `pine_grass_block_side.png`                   | Pine Grass Block |\n| `bloxdTextureIdPinkConcrete`                   | `pink_concrete.png`                           | Pink Concrete, Pink Concrete Slab, Pink Concrete Stairs |\n| `bloxdTextureIdPinkGenSpawnCoal`               | `pink_gen_spawn_coal.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnIron`               | `pink_gen_spawn_iron.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnTop`                | `pink_gen_spawn_top.png`                      | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGlazedTerracotta`           | `pink_glazed_terracotta.png`                  | Pink Ceramic |\n| `bloxdTextureIdPinkPlanks`                     | `pink_planks.png`                             | Pink Planks |\n| `bloxdTextureIdPinkPortal`                     | `pink_portal0.png` (0-3)                      | Pink Portal |\n| `bloxdTextureIdPinkSpawnBlockSide`             | `pink_spawn_block_side.png`                   | Spawn Block (Pink) |\n| `bloxdTextureIdPinkSpawnBlockTop`              | `pink_spawn_block_top.png`                    | Spawn Block (Pink) |\n| `bloxdTextureIdPlanksAspen`                    | `planks_aspen.png`                            | Aspen Fence, Aspen Fence Gate, Aspen Slab, Aspen Stairs, Aspen Wood Planks, _Aspen Fence Gate Top, _Aspen Fence Top |\n| `bloxdTextureIdPlanksCedar`                    | `planks_cedar.png`                            | Cedar Fence, Cedar Fence Gate, Cedar Slab, Cedar Stairs, Cedar Wood Planks, _Cedar Fence Gate Top, _Cedar Fence Top |\n| `bloxdTextureIdPlanksCherry`                   | `planks_cherry.png`                           | Cherry Fence, Cherry Fence Gate, Cherry Slab, Cherry Stairs, Cherry Wood Planks, _Cherry Fence Gate Top, _Cherry Fence Top |\n| `bloxdTextureIdPlanksJungle`                   | `planks_jungle.png`                           | Jungle Fence, Jungle Fence Gate, Jungle Slab, Jungle Stairs, Jungle Wood Planks, _Jungle Fence Gate Top, _Jungle Fence Top |\n| `bloxdTextureIdPlanksMango`                    | `planks_mango.png`                            | Mango Fence, Mango Fence Gate, Mango Slab, Mango Stairs, Mango Wood Planks, _Mango Fence Gate Top, _Mango Fence Top |\n| `bloxdTextureIdPlanksMaple`                    | `planks_maple.png`                            | Bookshelf, Empty Bookshelf, Maple Fence, Maple Fence Gate, Maple Slab, Maple Stairs, Maple Wood Planks, _Maple Fence Gate Top, _Maple Fence Top |\n| `bloxdTextureIdPlanksPalm`                     | `planks_palm.png`                             | Palm Fence, Palm Fence Gate, Palm Slab, Palm Stairs, Palm Wood Planks, _Palm Fence Gate Top, _Palm Fence Top |\n| `bloxdTextureIdPlanksPear`                     | `planks_pear.png`                             | Pear Fence, Pear Fence Gate, Pear Slab, Pear Stairs, Pear Wood Planks, _Pear Fence Gate Top, _Pear Fence Top |\n| `bloxdTextureIdPlanksPine`                     | `planks_pine.png`                             | Pine Fence, Pine Fence Gate, Pine Slab, Pine Stairs, Pine Wood Planks, _Pine Fence Gate Top, _Pine Fence Top |\n| `bloxdTextureIdPlanksPlum`                     | `planks_plum.png`                             | Plum Fence, Plum Fence Gate, Plum Slab, Plum Stairs, Plum Wood Planks, _Plum Fence Gate Top, _Plum Fence Top |\n| `bloxdTextureIdPlanksSpectral`                 | `planks_spectral.png`                         | Spectral Fence, Spectral Fence Gate, Spectral Slab, Spectral Stairs, Spectral Wood Planks, _Spectral Fence Gate Top, _Spectral Fence Top |\n| `bloxdTextureIdPlumBlockBottom`                | `plum_block_bottom.png`                       | Plum Block |\n| `bloxdTextureIdPlumBlockSide`                  | `plum_block_side.png`                         | Plum Block |\n| `bloxdTextureIdPlumBlockTop`                   | `plum_block_top.png`                          | Plum Block |\n| `bloxdTextureIdPodzolTop`                      | `podzol_top.png`                              | Useless Soil |\n| `bloxdTextureIdPotatoBlock`                    | `potato_block.png`                            | Potato Block |\n| `bloxdTextureIdPotionLuckyBlock`               | `potion_lucky_block.png`                      | Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockRare`           | `potion_lucky_block_rare.png`                 | Rare Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockSuper`          | `potion_lucky_block_super.png`                | Super Potion Lucky Block |\n| `bloxdTextureIdPressBack`                      | `press_back.png`                              | Press |\n| `bloxdTextureIdPressFront`                     | `press_front.png`                             | Press |\n| `bloxdTextureIdPressSide`                      | `press_side.png`                              | Press |\n| `bloxdTextureIdPressSideRunning`               | `press_side_running0.png` (0-3)               | Press |\n| `bloxdTextureIdPressTop`                       | `press_top.png`                               | Press |\n| `bloxdTextureIdProtector`                      | `protector.png`                               | Protector |\n| `bloxdTextureIdProtectorFaction`               | `protector_faction.png`                       | Faction Protector |\n| `bloxdTextureIdProtectorTribe`                 | `protector_tribe.png`                         | Tribe Protector |\n| `bloxdTextureIdPumpBottom`                     | `pump_bottom.png`                             | Pump |\n| `bloxdTextureIdPumpSide`                       | `pump_side.png`                               | Pump |\n| `bloxdTextureIdPumpSideRunning`                | `pump_side_running0.png` (0-3)                | Pump |\n| `bloxdTextureIdPumpTop`                        | `pump_top.png`                                | Pump |\n| `bloxdTextureIdPumpkinFaceOn`                  | `pumpkin_face_on.png`                         | Jack o'Lantern |\n| `bloxdTextureIdPumpkinSide`                    | `pumpkin_side.png`                            | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPumpkinTop`                     | `pumpkin_top.png`                             | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPureCoalOre`                    | `pure_coal_ore.png`                           | Pure Coal Ore |\n| `bloxdTextureIdPureCopperOre`                  | `pure_copper_ore.png`                         | Pure Copper Ore |\n| `bloxdTextureIdPureDiamondOre`                 | `pure_diamond_ore.png`                        | Pure Diamond Ore |\n| `bloxdTextureIdPureGoldOre`                    | `pure_gold_ore.png`                           | Pure Gold Ore |\n| `bloxdTextureIdPureIronOre`                    | `pure_iron_ore.png`                           | Pure Iron Ore |\n| `bloxdTextureIdPureMoonstoneOre`               | `pure_moonstone_ore.png`                      | Pure Moonstone Ore |\n| `bloxdTextureIdPureUraniumOre`                 | `pure_uranium_ore.png`                        | Pure Uranium Ore |\n| `bloxdTextureIdPureVoltiteOre`                 | `pure_voltite_ore.png`                        | Pure Voltite Ore |\n| `bloxdTextureIdPurpleConcrete`                 | `purple_concrete.png`                         | Purple Concrete, Purple Concrete Slab, Purple Concrete Stairs |\n| `bloxdTextureIdPurpleGlazedTerracotta`         | `purple_glazed_terracotta.png`                | Purple Ceramic |\n| `bloxdTextureIdPurpleLuckyBlock`               | `purple_lucky_block.png`                      | Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockRare`           | `purple_lucky_block_rare.png`                 | Rare Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockSuper`          | `purple_lucky_block_super.png`                | Super Building Lucky Block |\n| `bloxdTextureIdPurplePlanks`                   | `purple_planks.png`                           | Purple Planks |\n| `bloxdTextureIdPurplePortal`                   | `purple_portal0.png` (0-3)                    | Purple Portal |\n| `bloxdTextureIdPurpleSpawnBlockSide`           | `purple_spawn_block_side.png`                 | Spawn Block (Purple) |\n| `bloxdTextureIdPurpleSpawnBlockTop`            | `purple_spawn_block_top.png`                  | Spawn Block (Purple) |\n| `bloxdTextureIdQuartzBlockChiseled`            | `quartz_block_chiseled.png`                   | Chiseled Block of Quartz |\n| `bloxdTextureIdQuartzBlockSide`                | `quartz_block_side.png`                       | Block of Quartz |\n| `bloxdTextureIdRadarBottom`                    | `radar_bottom.png`                            | Active Radar, Inactive Radar, Radar, _Active Radar Back, _Inactive Radar Back, _Radar Back |\n| `bloxdTextureIdRadarScreen`                    | `radar_screen0.png` (0-3)                     | Active Radar |\n| `bloxdTextureIdRadarSideActive`                | `radar_side_active.png`                       | Active Radar, Radar, _Active Radar Back, _Radar Back |\n| `bloxdTextureIdRadarSideInactive`              | `radar_side_inactive.png`                     | Inactive Radar, _Inactive Radar Back |\n| `bloxdTextureIdRadarTopActive`                 | `radar_top_active.png`                        | Radar |\n| `bloxdTextureIdRadarTopInactive`               | `radar_top_inactive.png`                      | Inactive Radar |\n| `bloxdTextureIdReactorBase`                    | `reactor_base.png`                            | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorBaseTop`                 | `reactor_base_top.png`                        | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorCasing`                  | `reactor_casing.png`                          | Reactor Casing |\n| `bloxdTextureIdReactorControllerGreen`         | `reactor_controller_green0.png` (0-1)         | Reactor Controller |\n| `bloxdTextureIdReactorControllerOrange`        | `reactor_controller_orange0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorControllerRed`           | `reactor_controller_red0.png` (0-1)           | Reactor Controller |\n| `bloxdTextureIdReactorControllerYellow`        | `reactor_controller_yellow0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorFrame`                   | `reactor_frame.png`                           | Reactor Controller, Reactor Frame |\n| `bloxdTextureIdReactorGlass`                   | `reactor_glass.png`                           | Reactor Glass |\n| `bloxdTextureIdReactorSlag`                    | `reactor_slag.png`                            | Reactor Slag |\n| `bloxdTextureIdRecyclerBack`                   | `recycler_back.png`                           | Recycler |\n| `bloxdTextureIdRecyclerFront`                  | `recycler_front.png`                          | Recycler |\n| `bloxdTextureIdRecyclerSide`                   | `recycler_side.png`                           | Recycler |\n| `bloxdTextureIdRecyclerSideRunning`            | `recycler_side_running0.png` (0-3)            | Recycler |\n| `bloxdTextureIdRecyclerTop`                    | `recycler_top.png`                            | Recycler |\n| `bloxdTextureIdRedConcrete`                    | `red_concrete.png`                            | Red Concrete, Red Concrete Slab, Red Concrete Stairs |\n| `bloxdTextureIdRedGenSpawnCoal`                | `red_gen_spawn_coal.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnIron`                | `red_gen_spawn_iron.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnTop`                 | `red_gen_spawn_top.png`                       | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGlazedTerracotta`            | `red_glazed_terracotta.png`                   | Red Ceramic |\n| `bloxdTextureIdRedLuckyBlock`                  | `red_lucky_block.png`                         | Gun Lucky Block, Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockRare`              | `red_lucky_block_rare.png`                    | Rare Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockSuper`             | `red_lucky_block_super.png`                   | Super Weapon Lucky Block |\n| `bloxdTextureIdRedMushroomBlock`               | `red_mushroom_block.png`                      | Red Mushroom Block |\n| `bloxdTextureIdRedPlanks`                      | `red_planks.png`                              | Red Planks |\n| `bloxdTextureIdRedPortal`                      | `red_portal0.png` (0-3)                       | Red Portal |\n| `bloxdTextureIdRedSand`                        | `red_sand.png`                                | Red Sand |\n| `bloxdTextureIdRedSandstone`                   | `red_sandstone.png`                           | Red Sandstone, Red Sandstone Slab, Red Sandstone Stairs |\n| `bloxdTextureIdRedSandstoneBrick`              | `red_sandstone_brick.png`                     | Red Sandstone Bricks, Red Sandstone Bricks Slab, Red Sandstone Bricks Stairs |\n| `bloxdTextureIdRedSandstoneTop`                | `red_sandstone_top.png`                       | Smooth Red Sandstone, Smooth Red Sandstone Slab, Smooth Red Sandstone Stairs |\n| `bloxdTextureIdRedSpawnBlockSide`              | `red_spawn_block_side.png`                    | Spawn Block (Red) |\n| `bloxdTextureIdRedSpawnBlockTop`               | `red_spawn_block_top.png`                     | Goal Block (Red), Spawn Block (Red) |\n| `bloxdTextureIdRedstoneLampOff`                | `redstone_lamp_off.png`                       | Dim Lamp Off |\n| `bloxdTextureIdRedstoneLampOn`                 | `redstone_lamp_on.png`                        | Dim Lamp On |\n| `bloxdTextureIdRocketBlock`                    | `rocket_block.png`                            | Obby Rocket, Rocket |\n| `bloxdTextureIdRockyDirt`                      | `rocky_dirt.png`                              | Rocky Dirt |\n| `bloxdTextureIdRopeBlock`                      | `rope_block.png`                              | Rope Block |\n| `bloxdTextureIdSand`                           | `sand.png`                                    | Sand |\n| `bloxdTextureIdSandstoneBrick`                 | `sandstone_brick.png`                         | Sandstone Bricks, Sandstone Bricks Slab, Sandstone Bricks Stairs |\n| `bloxdTextureIdSandstoneNormal`                | `sandstone_normal.png`                        | Sandstone, Sandstone Slab, Sandstone Stairs |\n| `bloxdTextureIdSandstoneTop`                   | `sandstone_top.png`                           | Smooth Sandstone, Smooth Sandstone Slab, Smooth Sandstone Stairs |\n| `bloxdTextureIdScaffolding`                    | `scaffolding.png`                             | Scaffolding |\n| `bloxdTextureIdScorpionEggs`                   | `scorpion_eggs.png`                           | Scorpion Eggs Block |\n| `bloxdTextureIdShatterMillBack`                | `shatter_mill_back.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillFront`               | `shatter_mill_front.png`                      | Shatter Mill |\n| `bloxdTextureIdShatterMillSide`                | `shatter_mill_side.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillSideRunning`         | `shatter_mill_side_running0.png` (0-3)        | Shatter Mill |\n| `bloxdTextureIdShatterMillTop`                 | `shatter_mill_top.png`                        | Shatter Mill |\n| `bloxdTextureIdShopTraderSpawnFace`            | `shop_trader_spawn_face.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnSide`            | `shop_trader_spawn_side.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnTop`             | `shop_trader_spawn_top.png`                   | Trader Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnFace`            | `shop_wizard_spawn_face.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnSide`            | `shop_wizard_spawn_side.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnTop`             | `shop_wizard_spawn_top.png`                   | Wizard Shop Spawn Block |\n| `bloxdTextureIdSkySpring`                      | `sky_spring0.png` (0-3)                       | Sky Spring |\n| `bloxdTextureIdSkyTapBack`                     | `sky_tap_back.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapBottom`                   | `sky_tap_bottom.png`                          | Sky Tap |\n| `bloxdTextureIdSkyTapFront`                    | `sky_tap_front.png`                           | Sky Tap |\n| `bloxdTextureIdSkyTapSide`                     | `sky_tap_side.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapSideRunning`              | `sky_tap_side_running0.png` (0-3)             | Sky Tap |\n| `bloxdTextureIdSkyTapTop`                      | `sky_tap_top.png`                             | Sky Tap |\n| `bloxdTextureIdSlabAndesiteBrickSide`          | `slab_andesite_brick_side.png`                | Andesite Bricks Slab |\n| `bloxdTextureIdSlabAspenSide`                  | `slab_aspen_side.png`                         | Aspen Slab |\n| `bloxdTextureIdSlabBrickSide`                  | `slab_brick_side.png`                         | Bricks Slab |\n| `bloxdTextureIdSlabCedarSide`                  | `slab_cedar_side.png`                         | Cedar Slab |\n| `bloxdTextureIdSlabCherrySide`                 | `slab_cherry_side.png`                        | Cherry Slab |\n| `bloxdTextureIdSlabChiseledRedSandstoneSide`   | `slab_chiseled_red_sandstone_side.png`        | Engraved Red Sandstone Slab |\n| `bloxdTextureIdSlabChiseledSandstoneSide`      | `slab_chiseled_sandstone_side.png`            | Engraved Sandstone Slab |\n| `bloxdTextureIdSlabCobblestoneSide`            | `slab_cobblestone_side.png`                   | Messy Stone Slab |\n| `bloxdTextureIdSlabCutRedSandstoneSide`        | `slab_cut_red_sandstone_side.png`             | Marked Red Sandstone Slab |\n| `bloxdTextureIdSlabCutSandstoneSide`           | `slab_cut_sandstone_side.png`                 | Marked Sandstone Slab |\n| `bloxdTextureIdSlabDioriteBrickSide`           | `slab_diorite_brick_side.png`                 | Diorite Bricks Slab |\n| `bloxdTextureIdSlabDirtSide`                   | `slab_dirt_side.png`                          | Dirt Slab |\n| `bloxdTextureIdSlabDryGrassTopSide`            | `slab_dry_grass_top_side.png`                 | Dry Grass Slab |\n| `bloxdTextureIdSlabEngravedAndesiteSide`       | `slab_engraved_andesite_side.png`             | Engraved Andesite Slab |\n| `bloxdTextureIdSlabEngravedDioriteSide`        | `slab_engraved_diorite_side.png`              | Engraved Diorite Slab |\n| `bloxdTextureIdSlabEngravedGraniteSide`        | `slab_engraved_granite_side.png`              | Engraved Granite Slab |\n| `bloxdTextureIdSlabGraniteBrickSide`           | `slab_granite_brick_side.png`                 | Granite Bricks Slab |\n| `bloxdTextureIdSlabGrassTopSide`               | `slab_grass_top_side.png`                     | Grass Slab |\n| `bloxdTextureIdSlabIceBrickSide`               | `slab_ice_brick_side.png`                     | Ice Bricks Slab |\n| `bloxdTextureIdSlabJungleGrassTopSide`         | `slab_jungle_grass_top_side.png`              | Jungle Grass Slab |\n| `bloxdTextureIdSlabJungleSide`                 | `slab_jungle_side.png`                        | Jungle Slab |\n| `bloxdTextureIdSlabMangoSide`                  | `slab_mango_side.png`                         | Mango Slab |\n| `bloxdTextureIdSlabMapleSide`                  | `slab_maple_side.png`                         | Maple Slab |\n| `bloxdTextureIdSlabMossyCobblestoneSide`       | `slab_mossy_cobblestone_side.png`             | Mossy Stone Slab |\n| `bloxdTextureIdSlabPalmSide`                   | `slab_palm_side.png`                          | Palm Slab |\n| `bloxdTextureIdSlabPearSide`                   | `slab_pear_side.png`                          | Pear Slab |\n| `bloxdTextureIdSlabPineGrassTopSide`           | `slab_pine_grass_top_side.png`                | Pine Grass Slab |\n| `bloxdTextureIdSlabPineSide`                   | `slab_pine_side.png`                          | Pine Slab |\n| `bloxdTextureIdSlabPlumSide`                   | `slab_plum_side.png`                          | Plum Slab |\n| `bloxdTextureIdSlabRedSandstoneBrickSide`      | `slab_red_sandstone_brick_side.png`           | Red Sandstone Bricks Slab |\n| `bloxdTextureIdSlabRedSandstoneSide`           | `slab_red_sandstone_side.png`                 | Red Sandstone Slab |\n| `bloxdTextureIdSlabSandstoneBrickSide`         | `slab_sandstone_brick_side.png`               | Sandstone Bricks Slab |\n| `bloxdTextureIdSlabSandstoneNormalSide`        | `slab_sandstone_normal_side.png`              | Sandstone Slab |\n| `bloxdTextureIdSlabSmoothStoneSide`            | `slab_smooth_stone_side.png`                  | Smooth Stone Slab |\n| `bloxdTextureIdSlabSpectralSide`               | `slab_spectral_side.png`                      | Spectral Slab |\n| `bloxdTextureIdSlabStoneAndesiteSide`          | `slab_stone_andesite_side.png`                | Andesite Slab |\n| `bloxdTextureIdSlabStoneAndesiteSmoothSide`    | `slab_stone_andesite_smooth_side.png`         | Smooth Andesite Slab |\n| `bloxdTextureIdSlabStoneDioriteSide`           | `slab_stone_diorite_side.png`                 | Diorite Slab |\n| `bloxdTextureIdSlabStoneDioriteSmoothSide`     | `slab_stone_diorite_smooth_side.png`          | Smooth Diorite Slab |\n| `bloxdTextureIdSlabStoneGraniteSide`           | `slab_stone_granite_side.png`                 | Granite Slab |\n| `bloxdTextureIdSlabStoneGraniteSmoothSide`     | `slab_stone_granite_smooth_side.png`          | Smooth Granite Slab |\n| `bloxdTextureIdSlabStoneSide`                  | `slab_stone_side.png`                         | Stone Slab |\n| `bloxdTextureIdSlabStonebrickCarvedSide`       | `slab_stonebrick_carved_side.png`             | Engraved Stone Slab |\n| `bloxdTextureIdSlabStonebrickMossySide`        | `slab_stonebrick_mossy_side.png`              | Mossy Stone Bricks Slab |\n| `bloxdTextureIdSlabStonebrickSide`             | `slab_stonebrick_side.png`                    | Stone Bricks Slab |\n| `bloxdTextureIdSmelterBack`                    | `smelter_back.png`                            | Smelter |\n| `bloxdTextureIdSmelterFront`                   | `smelter_front.png`                           | Smelter |\n| `bloxdTextureIdSmelterSide`                    | `smelter_side.png`                            | Smelter |\n| `bloxdTextureIdSmelterSideRunning`             | `smelter_side_running0.png` (0-3)             | Smelter |\n| `bloxdTextureIdSmelterTop`                     | `smelter_top.png`                             | Smelter |\n| `bloxdTextureIdSmoke`                          | `smoke0.png` (0-3)                            | Smoke Block |\n| `bloxdTextureIdSmoothStone`                    | `smooth_stone.png`                            | Smooth Double Stone Slab, Smooth Stone, Smooth Stone Slab, Smooth Stone Stairs |\n| `bloxdTextureIdSnow`                           | `snow.png`                                    | Snow |\n| `bloxdTextureIdSnowyMessyStone`                | `snowy_messy_stone.png`                       | Snowy Messy Stone, Snowy Stone Slab |\n| `bloxdTextureIdSnowyMessyStoneSide`            | `snowy_messy_stone_side.png`                  | Snowy Stone Slab |\n| `bloxdTextureIdSolarPanelBottom`               | `solar_panel_bottom.png`                      | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelSide`                 | `solar_panel_side.png`                        | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelTop`                  | `solar_panel_top.png`                         | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSortingGateSlabSide`            | `sorting_gate_slab_side.png`                  | Sorting Gate |\n| `bloxdTextureIdSortingGateTop`                 | `sorting_gate_top.png`                        | Sorting Gate |\n| `bloxdTextureIdSortingGateTopRight`            | `sorting_gate_top_right.png`                  | Sorting Gate |\n| `bloxdTextureIdSplitterSlabSide`               | `splitter_slab_side.png`                      | Splitter |\n| `bloxdTextureIdSplitterTop`                    | `splitter_top.png`                            | Splitter |\n| `bloxdTextureIdSplitterTopFrontRight`          | `splitter_top_front_right.png`                | Splitter |\n| `bloxdTextureIdSplitterTopLeftFront`           | `splitter_top_left_front.png`                 | Splitter |\n| `bloxdTextureIdSponge`                         | `sponge.png`                                  | Sponge |\n| `bloxdTextureIdStarframe`                      | `starframe.png`                               | Starframe, _Starframe Spire |\n| `bloxdTextureIdStone`                          | `stone.png`                                   | Sky Spring, Stone, Stone Slab, Stone Stairs |\n| `bloxdTextureIdStoneAndesite`                  | `stone_andesite.png`                          | Andesite, Andesite Slab, Andesite Stairs |\n| `bloxdTextureIdStoneAndesiteSmooth`            | `stone_andesite_smooth.png`                   | Smooth Andesite, Smooth Andesite Slab, Smooth Andesite Stairs |\n| `bloxdTextureIdStoneDeposit`                   | `stone_deposit.png`                           | Stone Deposit |\n| `bloxdTextureIdStoneDiorite`                   | `stone_diorite.png`                           | Diorite, Diorite Slab, Diorite Stairs |\n| `bloxdTextureIdStoneDioriteSmooth`             | `stone_diorite_smooth.png`                    | Smooth Diorite, Smooth Diorite Slab, Smooth Diorite Stairs |\n| `bloxdTextureIdStoneGeneratorSide`             | `stone_generator_side.png`                    | Stone Generator |\n| `bloxdTextureIdStoneGeneratorTop`              | `stone_generator_top.png`                     | Stone Generator |\n| `bloxdTextureIdStoneGranite`                   | `stone_granite.png`                           | Granite, Granite Slab, Granite Stairs |\n| `bloxdTextureIdStoneGraniteSmooth`             | `stone_granite_smooth.png`                    | Smooth Granite, Smooth Granite Slab, Smooth Granite Stairs |\n| `bloxdTextureIdStonebrick`                     | `stonebrick.png`                              | Stone Bricks, Stone Bricks Slab, Stone Bricks Stairs |\n| `bloxdTextureIdStonebrickCarved`               | `stonebrick_carved.png`                       | Engraved Stone, Engraved Stone Slab, Engraved Stone Stairs |\n| `bloxdTextureIdStonebrickCracked`              | `stonebrick_cracked.png`                      | Cracked Stone Bricks |\n| `bloxdTextureIdStonebrickMossy`                | `stonebrick_mossy.png`                        | Mossy Stone Bricks, Mossy Stone Bricks Slab, Mossy Stone Bricks Stairs |\n| `bloxdTextureIdStorageSiloSide`                | `storage_silo_side.png`                       | Storage Silo |\n| `bloxdTextureIdStorageSiloTop`                 | `storage_silo_top.png`                        | Storage Silo |\n| `bloxdTextureIdStrippedAspenLog`               | `stripped_aspen_log.png`                      | Barkless Aspen Log |\n| `bloxdTextureIdStrippedCedarLog`               | `stripped_cedar_log.png`                      | Barkless Cedar Log |\n| `bloxdTextureIdStrippedCherryLog`              | `stripped_cherry_log.png`                     | Barkless Cherry Log |\n| `bloxdTextureIdStrippedJungleLog`              | `stripped_jungle_log.png`                     | Barkless Jungle Log |\n| `bloxdTextureIdStrippedMangoLog`               | `stripped_mango_log.png`                      | Barkless Mango Log |\n| `bloxdTextureIdStrippedMapleLog`               | `stripped_maple_log.png`                      | Barkless Maple Log |\n| `bloxdTextureIdStrippedPalmLog`                | `stripped_palm_log.png`                       | Barkless Palm Log |\n| `bloxdTextureIdStrippedPearLog`                | `stripped_pear_log.png`                       | Barkless Pear Log |\n| `bloxdTextureIdStrippedPineLog`                | `stripped_pine_log.png`                       | Barkless Pine Log |\n| `bloxdTextureIdStrippedPlumLog`                | `stripped_plum_log.png`                       | Barkless Plum Log |\n| `bloxdTextureIdStrippedSpectralLog`            | `stripped_spectral_log.png`                   | Barkless Spectral Log |\n| `bloxdTextureIdSuperCompressedMessyStone`      | `super_compressed_messy_stone.png`            | Super Compressed Messy Stone |\n| `bloxdTextureIdSuperRocketBlock`               | `super_rocket_block.png`                      | Super Rocket |\n| `bloxdTextureIdSynthesizerBack`                | `synthesizer_back.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerBackRunning`         | `synthesizer_back_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerBottom`              | `synthesizer_bottom.png`                      | Synthesizer |\n| `bloxdTextureIdSynthesizerSide`                | `synthesizer_side.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlip`            | `synthesizer_side_flip.png`                   | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlipRunning`     | `synthesizer_side_flip_running0.png` (0-3)    | Synthesizer |\n| `bloxdTextureIdSynthesizerSideRunning`         | `synthesizer_side_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerTop`                 | `synthesizer_top.png`                         | Synthesizer |\n| `bloxdTextureIdToolBenchSide`                  | `tool_bench_side.png`                         | Tool Bench |\n| `bloxdTextureIdToolBenchTop`                   | `tool_bench_top.png`                          | Tool Bench |\n| `bloxdTextureIdToolsLuckyBlock`                | `tools_lucky_block.png`                       | Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockRare`            | `tools_lucky_block_rare.png`                  | Rare Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockSuper`           | `tools_lucky_block_super.png`                 | Super Tools Lucky Block |\n| `bloxdTextureIdToxicWaste`                     | `toxic_waste0.png` (0-7)                      | Toxic Waste |\n| `bloxdTextureIdToxicWasteBarrelBottom`         | `toxic_waste_barrel_bottom.png`               | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelSide`           | `toxic_waste_barrel_side.png`                 | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelTop`            | `toxic_waste_barrel_top0.png` (0-3)           | Toxic Waste Barrel |\n| `bloxdTextureIdToxinBallBlock`                 | `toxin_ball_block.png`                        | Toxin Ball Block |\n| `bloxdTextureIdTradingTerminalFront`           | `trading_terminal_front0.png` (0-7)           | Trading Terminal |\n| `bloxdTextureIdTradingTerminalSide`            | `trading_terminal_side.png`                   | Trading Terminal |\n| `bloxdTextureIdTradingTerminalTop`             | `trading_terminal_top.png`                    | Trading Terminal |\n| `bloxdTextureIdTreeCutterBack`                 | `tree_cutter_back.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterBackRunning`          | `tree_cutter_back_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterFront`                | `tree_cutter_front.png`                       | Tree Cutter |\n| `bloxdTextureIdTreeCutterSide`                 | `tree_cutter_side.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterSideRunning`          | `tree_cutter_side_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterTop`                  | `tree_cutter_top.png`                         | Tree Cutter |\n| `bloxdTextureIdUltraCompressedMessyStone`      | `ultra_compressed_messy_stone.png`            | Ultra Compressed Messy Stone |\n| `bloxdTextureIdUnloaded`                       | `unloaded.png`                                | Unloaded |\n| `bloxdTextureIdUraniumBlock`                   | `uranium_block.png`                           | Uranium Block |\n| `bloxdTextureIdUraniumDeposit`                 | `uranium_deposit.png`                         | Uranium Deposit |\n| `bloxdTextureIdUraniumGlass`                   | `uranium_glass.png`                           | Uranium Glass |\n| `bloxdTextureIdUraniumOre`                     | `uranium_ore.png`                             | Uranium Ore |\n| `bloxdTextureIdVoltEngineSide`                 | `volt_engine_side.png`                        | Volt Engine |\n| `bloxdTextureIdVoltEngineSideRunning`          | `volt_engine_side_running0.png` (0-3)         | Volt Engine |\n| `bloxdTextureIdVoltEngineTop`                  | `volt_engine_top.png`                         | Volt Engine |\n| `bloxdTextureIdVoltiteBlock`                   | `voltite_block.png`                           | Voltite Block |\n| `bloxdTextureIdVoltiteDeposit`                 | `voltite_deposit.png`                         | Voltite Deposit |\n| `bloxdTextureIdVoltiteOre`                     | `voltite_ore.png`                             | Voltite Ore |\n| `bloxdTextureIdWaterPort`                      | `water_port.png`                              | Reactor Port |\n| `bloxdTextureIdWatermelonSide`                 | `watermelon_side.png`                         | Watermelon |\n| `bloxdTextureIdWatermelonTop`                  | `watermelon_top.png`                          | Watermelon |\n| `bloxdTextureIdWeaponLuckyBlock`               | `weapon_lucky_block.png`                      | Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockRare`           | `weapon_lucky_block_rare.png`                 | Rare Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockSuper`          | `weapon_lucky_block_super.png`                | Super Weapon Lucky Block |\n| `bloxdTextureIdWhiteConcrete`                  | `white_concrete.png`                          | Dash Lane Line 12, Dash Lane Line 14, Dash Lane Line 16, Dash Lane Line 18, Dash Lane Line 20, Dash Lane Line 22, Dash Lane Line 24, Dash Lane Line 26, Dash Lane Line 28, Dash Lane Line 30, Dash Lane Line 32, Dash Lane Line 34, Dash Lane Line 36, Dash Lane Line 38, Dash Lane Line 40, Dash Lane Line 42, Dash Lane Line 44, White Concrete, White Concrete Slab, White Concrete Stairs |\n| `bloxdTextureIdWhiteGenSpawnCoal`              | `white_gen_spawn_coal.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnIron`              | `white_gen_spawn_iron.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnTop`               | `white_gen_spawn_top.png`                     | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGlazedTerracotta`          | `white_glazed_terracotta.png`                 | White Ceramic |\n| `bloxdTextureIdWhitePlanks`                    | `white_planks.png`                            | White Planks |\n| `bloxdTextureIdWhitePortal`                    | `white_portal0.png` (0-3)                     | White Portal |\n| `bloxdTextureIdWhiteSpawnBlockSide`            | `white_spawn_block_side.png`                  | Spawn Block (White) |\n| `bloxdTextureIdWhiteSpawnBlockTop`             | `white_spawn_block_top.png`                   | Spawn Block (White) |\n| `bloxdTextureIdWireMillBack`                   | `wire_mill_back.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillFront`                  | `wire_mill_front.png`                         | Wire Mill |\n| `bloxdTextureIdWireMillSide`                   | `wire_mill_side.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillSideRunning`            | `wire_mill_side_running0.png` (0-3)           | Wire Mill |\n| `bloxdTextureIdWireMillTop`                    | `wire_mill_top.png`                           | Wire Mill |\n| `bloxdTextureIdWirelessTerminalBottom`         | `wireless_terminal_bottom.png`                | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalFront`          | `wireless_terminal_front.png`                 | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalTop`            | `wireless_terminal_top.png`                   | Wireless Terminal |\n| `bloxdTextureIdWoolColoredBlack`               | `wool_colored_black.png`                      | Black Wool |\n| `bloxdTextureIdWoolColoredBlue`                | `wool_colored_blue.png`                       | Blue Wool |\n| `bloxdTextureIdWoolColoredBrown`               | `wool_colored_brown.png`                      | Brown Wool |\n| `bloxdTextureIdWoolColoredCyan`                | `wool_colored_cyan.png`                       | Cyan Wool |\n| `bloxdTextureIdWoolColoredGray`                | `wool_colored_gray.png`                       | Gray Wool |\n| `bloxdTextureIdWoolColoredGreen`               | `wool_colored_green.png`                      | Green Wool |\n| `bloxdTextureIdWoolColoredLightBlue`           | `wool_colored_light_blue.png`                 | Light Blue Wool |\n| `bloxdTextureIdWoolColoredLightGrey`           | `wool_colored_light_grey.png`                 | Light Gray Wool |\n| `bloxdTextureIdWoolColoredLime`                | `wool_colored_lime.png`                       | Lime Wool |\n| `bloxdTextureIdWoolColoredMagenta`             | `wool_colored_magenta.png`                    | Magenta Wool |\n| `bloxdTextureIdWoolColoredOrange`              | `wool_colored_orange.png`                     | Orange Wool |\n| `bloxdTextureIdWoolColoredPink`                | `wool_colored_pink.png`                       | Pink Wool |\n| `bloxdTextureIdWoolColoredPurple`              | `wool_colored_purple.png`                     | Purple Wool |\n| `bloxdTextureIdWoolColoredRed`                 | `wool_colored_red.png`                        | Red Wool |\n| `bloxdTextureIdWoolColoredWhite`               | `wool_colored_white.png`                      | White Wool |\n| `bloxdTextureIdWoolColoredYellow`              | `wool_colored_yellow.png`                     | Yellow Wool |\n| `bloxdTextureIdYellowConcrete`                 | `yellow_concrete.png`                         | Dash Centre Line 12, Dash Centre Line 14, Dash Centre Line 16, Dash Centre Line 18, Dash Centre Line 20, Dash Centre Line 22, Dash Centre Line 24, Dash Centre Line 26, Dash Centre Line 28, Dash Centre Line 30, Dash Centre Line 32, Dash Centre Line 34, Dash Centre Line 36, Dash Centre Line 38, Dash Centre Line 40, Dash Centre Line 42, Dash Centre Line 44, Yellow Concrete, Yellow Concrete Slab, Yellow Concrete Stairs |\n| `bloxdTextureIdYellowGenSpawnCoal`             | `yellow_gen_spawn_coal.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnIron`             | `yellow_gen_spawn_iron.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnTop`              | `yellow_gen_spawn_top.png`                    | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGlazedTerracotta`         | `yellow_glazed_terracotta.png`                | Yellow Ceramic |\n| `bloxdTextureIdYellowLuckyBlock`               | `yellow_lucky_block.png`                      | Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockRare`           | `yellow_lucky_block_rare.png`                 | Rare Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockSuper`          | `yellow_lucky_block_super.png`                | Super Lucky Block |\n| `bloxdTextureIdYellowPlanks`                   | `yellow_planks.png`                           | Yellow Planks |\n| `bloxdTextureIdYellowPortal`                   | `yellow_portal0.png` (0-3)                    | Yellow Portal |\n| `bloxdTextureIdYellowSpawnBlockSide`           | `yellow_spawn_block_side.png`                 | Spawn Block (Yellow) |\n| `bloxdTextureIdYellowSpawnBlockTop`            | `yellow_spawn_block_top.png`                  | Spawn Block (Yellow) |\n",
          tk = "bloxdTextureId",
          Bk = /^\|\s*`(bloxdTextureId\w+)`\s*\|\s*`([^`]+)`(?:\s*\(([^)]+)\)|\s+to\s+`([^`]+)`)?\s*\|\s*(.*?)\s*\|$/;
        let Nk = null;

        function Wk() {
          return Nk ??= function(kk) {
            var mk, Gk;
            const Qk = kk.replace(/\r\n/g, "\n").split("\n"),
              hk = Qk.findIndex((kk => kk.startsWith("|")));
            if (-1 === hk) throw new Error("BLOCK_TEXTURES.md has no table");
            const ck = Qk.slice(0, hk),
              xk = null === (mk = /^# (.+)$/.exec(null !== (Gk = ck[0]) && void 0 !== Gk ? Gk : "")) || void 0 === mk ? void 0 : mk[1];
            if (!xk) throw new Error("BLOCK_TEXTURES.md has no title");
            const Hk = Qk.slice(hk + 2).filter((kk => kk.startsWith("|"))).map((kk => {
              var mk;
              const Gk = Bk.exec(kk);
              if (!Gk) throw new Error(`Unexpected BLOCK_TEXTURES.md row: ${kk}`);
              return {
                name: Gk[1],
                file: Gk[2],
                frames: null !== (mk = Gk[3]) && void 0 !== mk ? mk : Gk[4] ? `to ${Gk[4]}` : null,
                blocks: Gk[5]
              }
            }));
            return {
              title: xk,
              intro: ck.slice(1).join("\n").trim(),
              textures: Hk
            }
          }(bk), Nk
        }

        function Vk() {
          return Wk().textures
        }

        function zk(kk) {
          return `texture-${kk.slice(tk.length)}`
        }
        const Ak = /^(?:fn|struct|const)\s+([A-Za-z_]\w*)/;

        function yk(kk) {
          return /^fn\b/.test(kk) ? "wj" : /^struct\b/.test(kk) ? "struct" : "const"
        }
        const Fk = /^fn (bloxd\w+)\(/;

        function fk(kk) {
          return kk.replace(/^\/\/ ?/, "")
        }

        function rk(kk) {
          const mk = kk.replace(/\r\n/g, "\n").split("\n"),
            Gk = {
              intro: [],
              declarations: [],
              endNotes: []
            };
          let Qk = [],
            hk = null,
            ck = null,
            xk = -2,
            Hk = 0;
          const Jk = (kk, mk, Hk, Jk, dk) => {
            const Zk = Gk.declarations.at(-1);
            var jk;
            "wj" !== kk || null !== hk || 0 !== Qk.length || "wj" !== (null === Zk || void 0 === Zk ? void 0 : Zk.kind) || !Zk.names.includes(mk) && xk !== Jk - 1 || Zk.condition !== ck ? (Gk.declarations.push({
              kind: kk,
              names: [mk],
              doc: null !== (jk = hk) && void 0 !== jk ? jk : [],
              notes: Qk,
              code: Hk,
              condition: ck
            }), Qk = []) : (Zk.code.push(...xk === Jk - 1 ? [] : [""], ...Hk), Zk.names.includes(mk) || Zk.names.push(mk));
            hk = null, xk = dk
          };
          for (; Hk < mk.length;) {
            const kk = mk[Hk];
            if (kk.startsWith("//")) {
              var dk;
              const kk = Hk,
                ck = [];
              for (; Hk < mk.length && mk[Hk].startsWith("//");) ck.push(fk(mk[Hk])), Hk++;
              if (ck.every((kk => Fk.test(kk)))) {
                ck.forEach(((mk, Gk) => {
                  Jk("hook", Fk.exec(mk)[1], [mk], kk + Gk, kk + Gk)
                }));
                continue
              }
              const xk = null !== (dk = mk[Hk]) && void 0 !== dk ? dk : "";
              "" === xk.trim() || xk.startsWith("#") ? 0 === Gk.declarations.length && 0 === Qk.length && "" === xk.trim() ? Gk.intro.push(ck) : Qk.push(ck) : hk = ck;
              continue
            }
            if ("" === kk.trim()) {
              Hk++;
              continue
            }
            if (/^#(ifdef|ifndef)\b/.test(kk)) {
              ck = kk.trim(), Hk++;
              continue
            }
            if ("#endif" === kk.trim()) {
              ck = null, Hk++;
              continue
            }
            const xk = /^#define\s+(\w+)\s*(?:\/\/\s*(.*))?$/.exec(kk);
            if (xk) {
              var Zk;
              hk = xk[2] ? [xk[2]] : null !== (Zk = hk) && void 0 !== Zk ? Zk : [], Jk("define", xk[1], [`#define ${xk[1]}`], Hk, Hk), Hk++;
              continue
            }
            const jk = Ak.exec(kk);
            if (!jk) throw new Error(`Unexpected line ${Hk+1} of a kit .wgsl file: ${kk}`);
            const Mk = Hk,
              nk = [kk],
              ek = !kk.endsWith("{");
            if (!ek)
              do {
                if (Hk++, Hk >= mk.length) throw new Error(`${jk[1]}, from line ${Mk+1}, never closes`);
                nk.push(mk[Hk])
              } while ("}" !== mk[Hk]);
            const Xk = ek ? [kk.replace(/\s*\{ \.\.\. \}$/, "")] : nk;
            Jk(yk(kk), jk[1], Xk, Mk, Hk), Hk++
          }
          return Gk.endNotes = Qk, Gk
        }

        function sk(kk) {
          const mk = [...arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? kk.doc.map((kk => `// ${kk}`)) : [], ...kk.code];
          return (kk.condition ? [kk.condition, ...mk, "#endif"] : mk).join("\n")
        }

        function km(kk) {
          var mk, Gk, Qk;
          const [hk, ...ck] = kk.split(/^(?=## )/m);
          return {
            title: null !== (mk = null === (Gk = /^# (.+)$/m.exec(hk)) || void 0 === Gk || null === (Qk = Gk[1]) || void 0 === Qk ? void 0 : Qk.trim()) && void 0 !== mk ? mk : "",
            intro: hk.replace(/^# .+\n/m, "").trim(),
            groups: ck.map((kk => {
              var mk;
              const Gk = kk.indexOf("\n"),
                Qk = kk.slice(3, -1 === Gk ? void 0 : Gk).trim();
              let hk = -1 === Gk ? "" : kk.slice(Gk + 1);
              const ck = /^\s*<!-- (?:from (\S+)|(end)) -->\n?/.exec(hk);
              return ck && (hk = hk.slice(ck[0].length)), {
                heading: Qk,
                from: ck ? null !== (mk = ck[1]) && void 0 !== mk ? mk : "end" : null,
                prose: hk.trim()
              }
            }))
          }
        }

        function mm(kk) {
          var mk;
          const {
            guide: Gk,
            declarations: Qk,
            functionNames: hk
          } = kk, ck = kk => kk.map((kk => Ik(kk, hk))), xk = new Map;
          let Hk = -1;
          for (const Mk of Gk.groups) {
            if (null === Mk.from || "end" === Mk.from) continue;
            const kk = Qk.findIndex((kk => kk.names.includes(Mk.from)));
            if (-1 === kk) throw new Error(`"${Gk.title}" starts its group "${Mk.heading}" at ${Mk.from}, which it doesn't show`);
            if (kk <= Hk) throw new Error(`"${Gk.title}"'s group "${Mk.heading}" starts before the group above it`);
            xk.set(Mk.heading, kk), Hk = kk
          }
          if (Qk.length > 0 && (0 === xk.size || 0 !== Math.min(...xk.values()))) throw new Error(`"${Gk.title}" has no group for ${Qk[0].names[0]}`);
          const Jk = [...xk.values()].sort(((kk, mk) => kk - mk)),
            dk = [];
          for (const Mk of Gk.groups) {
            const mk = [`## ${Mk.heading}`];
            var Zk;
            if ("end" === Mk.from) mk.push(...ck(null !== (Zk = kk.endNotes) && void 0 !== Zk ? Zk : []));
            const Gk = xk.get(Mk.heading),
              hk = [];
            if (void 0 !== Gk) {
              const xk = Jk.find((kk => kk > Gk));
              Qk.slice(Gk, xk).forEach(((Gk, Qk) => {
                var xk, Hk;
                0 === Qk && mk.push(...ck(Gk.notes), ...ck(null !== (xk = null === (Hk = kk.groupNotes) || void 0 === Hk ? void 0 : Hk.call(kk, Gk)) && void 0 !== xk ? xk : []));
                hk.push(Gm(Gk, 0 === Qk ? [] : Gk.notes, kk))
              }))
            }
            mk.push(Mk.prose, ...hk), dk.push(mk.filter(Boolean).join("\n\n"))
          }
          const jk = [Gk.intro, ...ck(null !== (mk = kk.intro) && void 0 !== mk ? mk : [])];
          return [`# ${Gk.title}`, jk.filter(Boolean).join("\n\n"), ...dk].join("\n\n") + "\n"
        }

        function Gm(kk, mk, Gk) {
          var Qk, hk;
          const ck = null !== (Qk = null === (hk = Gk.source) || void 0 === hk ? void 0 : hk.call(Gk, kk)) && void 0 !== Qk ? Qk : sk(kk),
            xk = [kk.doc, ...mk].filter((kk => kk.length > 0)).map((kk => Ik(kk, Gk.functionNames)));
          return [`### ${kk.names.join(", ")}`, `\`\`\`wgsl\n${ck}\n\`\`\``, ...xk].join("\n\n")
        }
        const Qm = new WeakMap;

        function hm(kk) {
          let mk = Qm.get(kk);
          if (!mk) {
            mk = {
              intro: [],
              cards: []
            };
            for (const Gk of kk.blocks) "heading" === Gk.kind && 3 === Gk.level ? mk.cards.push({
              heading: Gk,
              blocks: []
            }) : mk.cards.length > 0 ? mk.cards[mk.cards.length - 1].blocks.push(Gk) : mk.intro.push(Gk);
            Qm.set(kk, mk)
          }
          return mk
        }

        function cm(kk, mk, Gk) {
          return kk.toLowerCase().includes(Gk) || mk.some((kk => (0, Dk.m)(kk).toLowerCase().includes(Gk)))
        }

        function xm(kk, mk) {
          const {
            cards: Gk
          } = hm(kk);
          return !mk || kk.heading.text.toLowerCase().includes(mk) ? Gk : Gk.filter((kk => cm(kk.heading.text, kk.blocks, mk)))
        }
        const Hm = "shaders",
          Jm = "shaders";
        let dm = null;

        function Zm() {
          return dm ??= {
            api: rk(Yk),
            wgsl: rk(Ok),
            defaultPack: rk(Kk)
          }, dm
        }

        function jm() {
          const {
            api: kk,
            wgsl: mk
          } = Zm();
          return new Set([...kk.declarations, ...mk.declarations].filter((kk => "wj" === kk.kind || "hook" === kk.kind)).flatMap((kk => kk.names)))
        }
        const Mm = {
            define: 0,
            const: 1,
            struct: 2
          },
          nm = [{
            id: Hm,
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
            build: kk => {
              const {
                api: mk,
                defaultPack: Gk
              } = Zm(), [Qk, ...hk] = mk.declarations.filter((kk => "hook" === kk.kind)), ck = new Map(Gk.declarations.map((kk => [kk.names[0], kk])));
              return mm({
                guide: km(kk),
                intro: Qk.notes,
                declarations: [{
                  ...Qk,
                  notes: []
                }, ...hk],
                functionNames: jm(),
                source: kk => {
                  const mk = ck.get(kk.names[0]);
                  return mk ? sk(mk, !0) : sk(kk)
                },
                groupNotes: kk => {
                  const mk = ck.get(kk.names[0]);
                  return mk && mk.notes.length > 0 ? [mk.notes[mk.notes.length - 1]] : []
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
            build: kk => {
              const {
                api: mk
              } = Zm();
              return mm({
                guide: km(kk),
                declarations: mk.declarations.filter((kk => "wj" === kk.kind)),
                intro: mk.intro,
                functionNames: jm()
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
            build: kk => {
              const {
                api: mk
              } = Zm(), Gk = mk.declarations.filter((kk => void 0 !== Mm[kk.kind])).sort(((kk, mk) => Mm[kk.kind] - Mm[mk.kind]));
              return mm({
                guide: km(kk),
                declarations: Gk,
                functionNames: jm()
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
            build: kk => {
              const {
                wgsl: mk
              } = Zm();
              return mm({
                guide: km(kk),
                declarations: mk.declarations,
                intro: mk.intro,
                endNotes: mk.endNotes,
                functionNames: jm()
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
                title: kk,
                intro: mk,
                textures: Gk
              } = Wk(), Qk = new Map;
              for (const ck of Gk) {
                var hk;
                const kk = ck.name.charAt(tk.length).toUpperCase();
                Qk.set(kk, [...null !== (hk = Qk.get(kk)) && void 0 !== hk ? hk : [], ck])
              }
              return [`# ${kk}`, mk, ...[...Qk].map((kk => {
                let [mk, Gk] = kk;
                return [`## ${mk}`, "| Name | File | Blocks |\n|---|---|---|\n" + Gk.map((kk => {
                  const mk = kk.frames ? ` (${kk.frames})` : "";
                  return `| \`${kk.name}\` | \`${kk.file}\`${mk} | ${kk.blocks} |`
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
          em = Object.fromEntries(nm.flatMap((kk => kk.file ? [
            [kk.file, kk.id]
          ] : []))),
          Xm = {
            "bloxd-api.wgsl": "shaderApi",
            "wgsl-api.wgsl": "shaderWgsl"
          };

        function Um(kk) {
          return "methods" === kk || "callbacks" === kk || "settings" === kk
        }
        const gm = {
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
              setterSnippet: (kk, mk) => `api.setClientOption(playerId, "${kk}", ${mk})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (kk, mk) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${kk}", ${mk})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (kk, mk) => `api.setMobSetting(mobId, "${kk}", ${mk})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (kk, mk) => `api.setVehicleSetting(vehicleId, "${kk}", ${mk})`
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
          lm = {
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

        function pm(kk) {
          return kk.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function qm(kk) {
          let mk = !1;
          return kk.split("\n").map((kk => (kk.startsWith("```") && (mk = !mk), !mk && /^#{3,} /.test(kk) ? kk.slice(1) : kk))).join("\n")
        }

        function Cm(kk, mk, Gk) {
          const Qk = Gk.trimStart(),
            hk = Qk.search(/\n\s*\n/);
          if (-1 === hk) throw new Error(`The "${kk}" How-To has a ${mk} badge, so it opens with a paragraph saying what that means`);
          return [{
            label: mk,
            note: Qk.slice(0, hk).replace(/\s*\n\s*/g, " ")
          }, Qk.slice(hk).trimStart()]
        }

        function om(kk) {
          return "readme" === kk ? "getting-started" : pm(kk)
        }
        const Rm = "## Glossary of Referenced Types";
        const Pm = [{
            id: "welcome",
            slug: "",
            section: "codeApi",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...ak.c.flatMap((kk => {
            const mk = {
              id: kk.id,
              slug: om(kk.id),
              section: "codeApi",
              title: kk.title,
              markdown: kk.content,
              ...gm[kk.id]
            };
            if ("readme" === kk.id) return function(kk) {
              const mk = kk.markdown.indexOf(Rm),
                Gk = kk.markdown.indexOf("\n```", mk),
                Qk = kk.markdown.indexOf("\n```", Gk + 1);
              if (-1 === mk || -1 === Gk || -1 === Qk) throw new Error(`Getting started has no "${Rm}" section with a code block`);
              const hk = kk.markdown.slice(mk + 31, Gk).trim(),
                ck = [...Ek(kk.markdown.slice(kk.markdown.indexOf("\n", Gk + 1) + 1, Qk))].map((kk => {
                  let [mk, Gk] = kk;
                  return `## ${mk}\n\n\`\`\`ts\n${Gk}\n\`\`\`\n`
                })),
                xk = kk.markdown.slice(kk.markdown.indexOf("\n", Qk + 1) + 1);
              return [{
                ...kk,
                markdown: `${kk.markdown.slice(0,mk)}${xk}`
              }, {
                id: "types",
                slug: "types",
                section: "codeApi",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${hk}\n\n${ck.join("\n")}`
              }]
            }(mk);
            if ("howTo" === kk.id) {
              const {
                parent: kk,
                guides: Gk
              } = function(kk) {
                const [mk, ...Gk] = kk.markdown.split(/^(?=## )/m), Qk = [mk], hk = [];
                for (const xk of Gk) {
                  var ck;
                  const mk = xk.indexOf("\n"),
                    Gk = xk.slice(3, mk).trim(),
                    Hk = xk.slice(mk + 1);
                  if (!Hk.includes("```")) {
                    Qk.push(xk);
                    continue
                  }
                  const {
                    badge: Jk,
                    ...dk
                  } = null !== (ck = lm[Gk]) && void 0 !== ck ? ck : {
                    icon: "lightbulb",
                    summary: `How to use ${Gk.toLowerCase()} in World Code.`
                  }, [Zk, jk] = Jk ? Cm(Gk, Jk, Hk) : [void 0, Hk];
                  hk.push({
                    section: kk.section,
                    id: `${kk.id}${Gk.split(/[^A-Za-z0-9]+/).map((kk=>kk.charAt(0).toUpperCase()+kk.slice(1))).join("")}`,
                    slug: `${kk.slug}-${pm(Gk)}`,
                    title: Gk,
                    layout: "article",
                    sourceAnchor: (0, Dk.x)(Gk),
                    markdown: `# ${Gk}\n\n${qm(jk)}`,
                    badge: Zk,
                    ...dk
                  })
                }
                return {
                  parent: {
                    ...kk,
                    markdown: Qk.join(""),
                    childPageIds: hk.map((kk => kk.id))
                  },
                  guides: hk
                }
              }(mk);
              return [kk, ...Gk]
            }
            return [mk]
          })), ... function() {
            const kk = nm.map((kk => {
              var mk, Gk;
              let {
                id: Qk,
                file: hk,
                path: ck,
                source: xk,
                build: Hk,
                ...Jk
              } = kk;
              const dk = function(kk) {
                  return kk.replace(/\r\n/g, "\n").replace(/\]\(([A-Z_]+\.md|[\w/-]+\.wgsl)(?:#([^)]+))?\)/g, ((kk, mk, Gk) => {
                    var Qk;
                    const hk = null !== (Qk = em[mk]) && void 0 !== Qk ? Qk : Xm[mk];
                    if (!hk) throw new Error(`A link to ${mk}, which isn't a docs page`);
                    return `](#${hk}${Gk?`-${Gk}`:""})`
                  }))
                }(null !== xk && void 0 !== xk ? xk : ""),
                Zk = function(kk) {
                  return kk.replace(/`BLOCK_TEXTURES\.md`/g, `[BLOCK_TEXTURES.md](#${em["BLOCK_TEXTURES.md"]})`)
                }(Hk ? Hk(dk) : dk),
                jk = null === (mk = /^# (.+)$/m.exec(Zk)) || void 0 === mk || null === (Gk = mk[1]) || void 0 === Gk ? void 0 : Gk.trim();
              if (!jk) throw new Error(`The shader docs page ${Qk} has no # title`);
              return {
                id: Qk,
                slug: ck ? `${Jm}/${ck}` : Jm,
                title: jk,
                markdown: Zk,
                section: "shaders",
                ...Jk
              }
            }));
            return kk[0].cardPageIds = kk.slice(1).map((kk => kk.id)), kk
          }()],
          Lm = [{
            title: "Get started",
            section: "codeApi",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            section: "codeApi",
            pageIds: ["howTo", ...Pm.filter((kk => void 0 !== kk.sourceAnchor)).map((kk => kk.id))]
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
            pageIds: Pm.filter((kk => "shaders" === kk.section)).map((kk => kk.id))
          }];

        function im(kk) {
          return Pm.find((mk => mk.id === kk))
        }
        const Im = new Map;

        function Tm(kk) {
          let mk = Im.get(kk.id);
          return mk || (mk = (0, Dk.A)(kk.markdown, "changelog" === kk.layout ? 3 : 2), Im.set(kk.id, mk)), mk
        }

        function Sm(kk, mk) {
          return Tm(kk).sections.some((kk => kk.heading.anchor === mk || kk.blocks.some((kk => "heading" === kk.kind && kk.anchor === mk))))
        }

        function um(kk) {
          const [mk, ...Gk] = kk.replace(/^#/, "").split("-"), Qk = Pm.find((kk => kk.id === mk));
          if (!Qk) return null;
          const hk = Gk.length > 0 ? (0, Dk.x)(Gk.join("-")) : "";
          for (const xk of null !== (ck = Qk.childPageIds) && void 0 !== ck ? ck : []) {
            var ck;
            const kk = im(xk);
            if (kk.sourceAnchor === hk) return {
              page: kk,
              anchor: ""
            };
            if (Sm(kk, hk)) return {
              page: kk,
              anchor: hk
            }
          }
          return {
            page: Qk,
            anchor: hk
          }
        }
        const Dm = {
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

        function am(kk, mk) {
          let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const Qk = mk.slug ? `${kk}/${mk.slug}` : kk;
          return Gk ? `${Qk}#${Gk}` : Qk
        }
        var wm = Gk(7756);
        const Em = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          Ym = new Set(["GameApi", "Console", "_TypeOf"]),
          Om = 4;

        function Km(kk) {
          let mk = kk.length;
          for (; mk > 0 && "" === kk[mk - 1].trim();) mk--;
          return kk.slice(0, mk)
        }

        function bm(kk) {
          var mk;
          const Gk = Km(kk);
          if (null === (mk = Gk.at(-1)) || void 0 === mk || !mk.trimEnd().endsWith("*/")) return {
            lines: Gk,
            doc: ""
          };
          const Qk = Gk.findLastIndex((kk => kk.startsWith("/**")));
          return -1 === Qk ? {
            lines: Gk,
            doc: ""
          } : {
            lines: Km(Gk.slice(0, Qk)),
            doc: Gk.slice(Qk).join("\n")
          }
        }

        function tm(kk) {
          var mk;
          const Gk = kk.split("\n"),
            Qk = Gk.flatMap(((kk, mk) => Em.test(kk) ? [mk] : []));
          let hk = bm(Gk.slice(0, null !== (mk = Qk[0]) && void 0 !== mk ? mk : Gk.length)).doc;
          return Qk.map(((kk, mk) => {
            var ck;
            const xk = bm(Gk.slice(kk, null !== (ck = Qk[mk + 1]) && void 0 !== ck ? ck : Gk.length)),
              Hk = {
                name: Gk[kk].match(Em)[1],
                doc: hk,
                lines: xk.lines
              };
            return hk = xk.doc, Hk
          }))
        }

        function Bm(kk) {
          var mk;
          const Gk = kk.match(/^readonly \[([\s\S]*)\]$/);
          return Gk ? null !== (mk = Gk[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== mk ? mk : [] : null
        }

        function Nm(kk) {
          if (!kk.startsWith("{") || !kk.endsWith("}")) return null;
          const mk = {
              keys: [],
              values: []
            },
            Gk = kk => {
              const Gk = kk.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              Gk && (mk.keys.push(Gk[1].startsWith('"') ? Gk[1] : `"${Gk[1]}"`), mk.values.push(Gk[2].trim()))
            };
          let Qk = 0,
            hk = "";
          for (const ck of kk.slice(1, -1)) "{[(".includes(ck) ? Qk++ : "}])".includes(ck) && Qk--, ";" === ck && 0 === Qk ? (Gk(hk), hk = "") : hk += ck;
          return Gk(hk), mk
        }

        function Wm(kk) {
          return kk.length > Om ? `\n\t| ${kk.join("\n\t| ")}` : kk.join(" | ")
        }

        function Vm(kk, mk) {
          const Gk = function(kk, mk) {
            return kk.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((kk, Gk) => {
              var Qk;
              const hk = null === (Qk = mk.get(Gk)) || void 0 === Qk ? void 0 : Qk.object;
              return hk ? Wm(hk.values) : kk
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((kk, Gk) => {
              var Qk, hk;
              const ck = null === (Qk = mk.get(Gk)) || void 0 === Qk || null === (hk = Qk.object) || void 0 === hk ? void 0 : hk.values.map(Bm);
              return null !== ck && void 0 !== ck && ck.every((kk => null !== kk)) ? Wm([...new Set(ck.flat())]) : kk
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((kk, Gk) => {
              var Qk;
              const hk = null === (Qk = mk.get(Gk)) || void 0 === Qk ? void 0 : Qk.members;
              return hk ? Wm(hk) : kk
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((kk, Gk) => {
              var Qk;
              const hk = null === (Qk = mk.get(Gk)) || void 0 === Qk ? void 0 : Qk.object;
              return hk ? Wm(hk.keys) : kk
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((kk, Gk) => {
              var Qk, hk;
              return null !== (Qk = null === (hk = mk.get(Gk)) || void 0 === hk ? void 0 : hk.text) && void 0 !== Qk ? Qk : kk
            }))
          }(kk.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), mk);
          return [kk.doc, Gk].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function zm(kk) {
          const mk = tm(kk),
            Gk = function(kk) {
              const mk = new Map,
                Gk = kk.find((kk => "_TypeOf" === kk.name));
              let Qk = null;
              const hk = () => {
                if (Qk) {
                  const kk = Qk.lines.join("\n");
                  mk.set(Qk.name, {
                    text: kk,
                    members: Bm(kk),
                    object: Nm(kk)
                  })
                }
              };
              for (const ck of Gk.lines.slice(1, -1)) {
                const kk = ck.match(/^\t([\w$]+): (.+)$/);
                kk ? (hk(), Qk = {
                  name: kk[1],
                  lines: [kk[2]]
                }) : Qk && Qk.lines.push(ck.replace(/^\t/, ""))
              }
              return hk(), mk
            }(mk),
            Qk = new Map;
          for (const hk of mk) Ym.has(hk.name) || Qk.has(hk.name) || Qk.set(hk.name, Vm(hk, Gk));
          return Qk
        }
        let Am, ym, Fm;

        function fm() {
          return ym ??= function(kk) {
            const mk = tm(kk).find((kk => "GameApi" === kk.name)),
              Gk = new Map,
              Qk = mk.lines;
            for (let ck = 0; ck < Qk.length; ck++) {
              var hk;
              if (!Qk[ck].trimStart().startsWith("/**")) continue;
              const kk = ck;
              for (; ck < Qk.length && !Qk[ck].includes("*/");) ck++;
              const mk = null === (hk = Qk[ck + 1]) || void 0 === hk ? void 0 : hk.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!mk) continue;
              let xk = null;
              const Hk = [];
              let Jk = "description",
                dk = !1;
              for (const Gk of Qk.slice(kk, ck + 1).join("\n").split("\n").map((kk => kk.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const kk = Gk.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                kk ? (xk = kk[1].trim(), Jk = "deprecation") : Gk.startsWith("@") ? (Jk = "otherTag", dk = !0) : "" === Gk.trim() ? dk || (Jk = "description", Hk.push(Gk)) : "deprecation" !== Jk || /^[A-Z]/.test(Gk.trim()) ? "otherTag" !== Jk && (Jk = "description", Hk.push(Gk)) : xk = `${xk} ${Gk.trim()}`.trim()
              }
              Gk.set(mk[1], {
                deprecation: xk,
                description: Hk.join("\n").trim()
              })
            }
            return Gk
          }(wm.default), ym
        }

        function rm() {
          if (!Fm) {
            Fm = new Map;
            for (const kk of Pm) {
              const mk = (0, Dk.z)(Tm(kk)).flatMap((kk => kk.blocks));
              for (const kk of (0, Dk.p)(mk))
                if ("ts" === kk.lang || "typescript" === kk.lang)
                  for (const [mk, Gk] of Ek(kk.code)) Fm.set(mk, Gk)
            }
            for (const [kk, mk] of(Am ??= zm(wm.default), Am)) Fm.has(kk) || Fm.set(kk, mk)
          }
          return Fm
        }
        const sm = {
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
          kG = new Map;

        function mG() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "codeApi",
            mk = kG.get(kk);
          if (!mk) {
            mk = new Map;
            const Gk = (kk, Gk) => {
              mk.has(kk) || mk.set(kk, Gk)
            };
            for (const mk of Pm)
              if (mk.section === kk)
                for (const kk of Tm(mk).sections)
                  if (Um(mk.layout)) Gk(kk.heading.text, {
                    pageId: mk.id,
                    anchor: kk.heading.anchor
                  });
                  else if ("wgsl" === mk.layout)
              for (const Qk of hm(kk).cards)
                for (const kk of Qk.heading.text.split(", ")) Gk(kk, {
                  pageId: mk.id,
                  anchor: Qk.heading.anchor
                });
            kG.set(kk, mk)
          }
          return mk
        }

        function GG(kk) {
          let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "codeApi";
          const Gk = "shaders" === mk ? /^!?([A-Za-z_]\w*)(?:<[^>]*>)?(?:\(.*\))?(?:\.\w+)*$/ : /^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/,
            Qk = kk.trim().match(Gk);
          return Qk ? mG(mk).get(Qk[1]) : void 0
        }
        var QG = Gk(1523);
        const hG = (0, Qk.createContext)("/docs"),
          cG = (0, Qk.createContext)("codeApi"),
          xG = (0, Qk.createContext)(null),
          HG = (0, Qk.createContext)(!1),
          JG = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function dG(kk) {
          const mk = kk.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return mk ? mk[1] : null
        }

        function ZG(kk) {
          let {
            colour: mk
          } = kk;
          return (0, ek.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: mk
            },
            "aria-hidden": "true"
          })
        }

        function jG(kk) {
          const mk = [];
          let Gk = 0;
          for (const Qk of kk.matchAll(JG)) mk.push(kk.slice(Gk, Qk.index), (0, ek.jsx)(ZG, {
            colour: Qk[0]
          }), Qk[0]), Gk = Qk.index + Qk[0].length;
          return mk.push(kk.slice(Gk)), mk
        }

        function MG(kk) {
          let {
            href: mk,
            children: Gk
          } = kk;
          const hk = (0, Qk.useContext)(hG);
          if (mk.startsWith("#")) {
            const kk = um(mk);
            if (kk) return (0, ek.jsx)(xk.b, {
              to: am(hk, kk.page, kk.anchor),
              children: (0, ek.jsx)(HG.Provider, {
                value: !0,
                children: Gk
              })
            })
          }
          return (0, ek.jsx)("a", {
            href: mk,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, ek.jsx)(HG.Provider, {
              value: !0,
              children: Gk
            })
          })
        }

        function nG(kk) {
          let {
            code: mk
          } = kk;
          const Gk = (0, Qk.useContext)(hG),
            hk = (0, Qk.useContext)(cG);
          if ((0, Qk.useContext)(HG)) return (0, ek.jsx)("code", {
            className: "DocsInlineCode",
            children: mk
          });
          if ("codeApi" === hk && rm().has(mk)) return (0, ek.jsx)(gG, {
            type: mk
          });
          const ck = GG(mk, hk);
          if (ck) return (0, ek.jsx)(xk.b, {
            className: "DocsInlineCode DocsSymbolLink",
            to: am(Gk, im(ck.pageId), ck.anchor),
            children: mk
          });
          const Hk = dG(mk);
          return (0, ek.jsxs)("code", {
            className: "DocsInlineCode",
            children: [Hk && (0, ek.jsx)(ZG, {
              colour: Hk
            }), mk]
          })
        }

        function eG(kk) {
          let {
            text: mk
          } = kk;
          const Gk = [];
          let hk = 0;
          for (const Qk of mk.matchAll(Dk.j)) {
            Qk.index > hk && Gk.push(...jG(mk.slice(hk, Qk.index)));
            const [, kk, ck, xk, Hk, Jk] = Qk;
            kk ? Gk.push((0, ek.jsx)(nG, {
              code: (0, Dk.s)(kk, ck)
            })) : xk ? Gk.push((0, ek.jsx)("strong", {
              children: (0, ek.jsx)(eG, {
                text: xk
              })
            })) : Gk.push((0, ek.jsx)(MG, {
              href: Jk,
              children: (0, ek.jsx)(eG, {
                text: Hk
              })
            })), hk = Qk.index + Qk[0].length
          }
          return hk < mk.length && Gk.push(...jG(mk.slice(hk))), (0, ek.jsx)(ek.Fragment, {
            children: Gk.map(((kk, mk) => (0, ek.jsx)(Qk.Fragment, {
              children: kk
            }, mk)))
          })
        }
        const XG = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          UG = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function gG(kk) {
          let {
            type: mk
          } = kk;
          const Gk = rm(),
            hk = [];
          for (const Qk of mk.trim().matchAll(XG)) {
            const [kk, mk, ck, xk, Hk] = Qk;
            mk ? hk.push((0, ek.jsx)("span", {
              className: "DocsTypeString",
              children: kk
            })) : ck && Gk.has(ck) ? hk.push((0, ek.jsx)(CG, {
              name: ck,
              definition: Gk.get(ck)
            })) : ck ? hk.push((0, ek.jsx)("span", {
              className: UG.has(ck) ? "DocsTypeKeyword" : "DocsTypeName",
              children: kk
            })) : xk ? hk.push((0, ek.jsx)("span", {
              className: "DocsTypeNumber",
              children: kk
            })) : Hk ? hk.push(" ") : hk.push((0, ek.jsx)("span", {
              className: "DocsTypePunctuation",
              children: kk
            }))
          }
          return (0, ek.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: hk.map(((kk, mk) => (0, ek.jsx)(Qk.Fragment, {
              children: kk
            }, mk)))
          })
        }
        const lG = 480,
          pG = 6;
        let qG = 0;

        function CG(kk) {
          let {
            name: mk,
            definition: Gk
          } = kk;
          const hk = (0, Qk.useContext)(hG),
            ck = sm[mk],
            Hk = (0, Qk.useRef)(null),
            Jk = (0, Qk.useRef)(null),
            Zk = (0, Qk.useRef)(null),
            [jk, Mk] = (0, Qk.useState)(!1),
            [nk, Xk] = (0, Qk.useState)(null),
            gk = (0, Qk.useRef)(),
            lk = (0, Qk.useContext)(xG),
            [pk] = (0, Qk.useState)((() => "DocsTypePopover-" + qG++)),
            qk = () => {
              clearTimeout(gk.current), Mk(!0)
            },
            Ck = () => {
              clearTimeout(gk.current), gk.current = setTimeout((() => {
                Mk(!1)
              }), 120)
            };
          return (0, Qk.useEffect)((() => {
            if (!jk) return;
            const kk = kk => {
              if ("Escape" === kk.key) {
                var mk, Gk;
                if (null !== (mk = Jk.current) && void 0 !== mk && mk.contains(document.activeElement)) null === (Gk = Hk.current) || void 0 === Gk || Gk.focus();
                Mk(!1)
              }
            };
            return document.addEventListener("keydown", kk), () => {
              document.removeEventListener("keydown", kk)
            }
          }), [jk]), (0, Qk.useEffect)((() => () => {
            clearTimeout(gk.current)
          }), []), (0, Qk.useLayoutEffect)((() => {
            if (!jk || !Hk.current || !Jk.current) return void Xk(null);
            const kk = Hk.current.getBoundingClientRect(),
              mk = Jk.current.offsetHeight,
              Gk = Math.min(lG, window.innerWidth - 32),
              Qk = Math.min(Math.max(16, kk.left), window.innerWidth - Gk - 16),
              hk = kk.bottom + pG + mk < window.innerHeight;
            Xk({
              left: Qk,
              top: hk ? kk.bottom + pG : Math.max(16, kk.top - pG - mk)
            })
          }), [jk]), (0, ek.jsxs)(ek.Fragment, {
            children: [(0, ek.jsx)("button", {
              type: "button",
              ref: Hk,
              className: "DocsTypeLink",
              "aria-expanded": jk,
              "aria-describedby": jk ? pk : void 0,
              onMouseEnter: qk,
              onMouseLeave: Ck,
              onFocus: qk,
              onBlur: Ck,
              onKeyDown: kk => {
                "Tab" === kk.key && !kk.shiftKey && Zk.current && (kk.preventDefault(), Zk.current.focus())
              },
              onClick: qk,
              children: mk
            }), jk && (0, dk.createPortal)((0, ek.jsxs)("span", {
              ref: Jk,
              id: pk,
              className: "DocsTypePopover",
              role: "tooltip",
              style: nk ? {
                left: nk.left,
                top: nk.top,
                maxWidth: lG
              } : {
                visibility: "hidden"
              },
              onMouseEnter: qk,
              onMouseLeave: Ck,
              onFocus: qk,
              onBlur: Ck,
              children: [(0, ek.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, ek.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: mk
                }), ck && (0, ek.jsxs)(xk.b, {
                  ref: Zk,
                  className: "DocsTypePopoverLink",
                  to: am(hk, im(ck)),
                  onClick: () => {
                    Mk(!1)
                  },
                  onKeyDown: kk => {
                    if ("Tab" === kk.key) {
                      var mk;
                      if (kk.preventDefault(), kk.shiftKey || !Hk.current || ! function(kk, mk) {
                          const Gk = [...document.querySelectorAll(QG.d)],
                            Qk = Gk.slice(Gk.indexOf(kk) + 1).find((kk => kk.getClientRects().length > 0 && !(null !== mk && void 0 !== mk && mk.contains(kk))));
                          return null === Qk || void 0 === Qk || Qk.focus(), void 0 !== Qk
                        }(Hk.current, Jk.current)) null === (mk = Hk.current) || void 0 === mk || mk.focus();
                      kk.shiftKey || Mk(!1)
                    }
                  },
                  children: [im(ck).title, (0, ek.jsx)(Uk, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, ek.jsx)(uk, {
                lang: "ts",
                code: Gk,
                compact: !0
              })]
            }), null !== lk && void 0 !== lk ? lk : document.body)]
          })
        }

        function oG(kk) {
          let {
            label: mk,
            isTitle: Gk = !1
          } = kk;
          return (0, ek.jsx)("span", {
            className: ck()("DocsBadge", {
              Title: Gk
            }),
            children: mk
          })
        }
        var RG = Gk(906),
          PG = Gk(7758),
          LG = Gk(7764),
          iG = Gk(7768);
        const IG = {
          progressBar: {
            Nh: 30,
            Wh: .075,
            Vh: 5,
            zh: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            Ah: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            Fh: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            fh: !0,
            scale: 3,
            rotation: 15,
            rh: !1
          },
          gravityBar: {
            Nh: 30,
            kc: .25,
            mc: 3,
            Gc: .8,
            gravity: 1,
            Qc: 1.5,
            hc: 8,
            xc: 4,
            zh: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            Jc: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            Zc: 5,
            jc: 1200,
            Mc: .15,
            nc: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var TG = Gk(439),
          vG = Gk(2563);

        function SG(kk) {
          return kk.startsWith("fa-")
        }
        const uG = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          DG = {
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

        function aG(kk) {
          return "string" === typeof kk ? "text" : "entityName" in kk || "translationKey" in kk ? "other" : (0, TG.Qb)(kk) ? "progressBar" : (0, TG.Ob)(kk) ? "keyBinding" : "icon" in kk ? "icon" : "str" in kk && "string" === typeof kk.str ? "text" : "other"
        }
        const wG = [{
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
          EG = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...wG],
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
                options: vG.k
              },
              isRequired: !0
            }, ...wG],
            other: []
          };

        function YG(kk) {
          return "string" === typeof kk ? {
            str: kk
          } : kk
        }

        function OG(kk, mk) {
          let Gk = YG(kk);
          for (const Qk of mk) Gk = Gk && "object" === typeof Gk ? Gk[Qk] : void 0;
          return Gk
        }

        function KG(kk, mk, Gk) {
          const Qk = (kk, hk) => {
            var ck;
            const xk = mk[hk],
              Hk = {
                ...kk
              };
            if (hk === mk.length - 1) return void 0 === Gk ? delete Hk[xk] : Hk[xk] = Gk, Hk;
            const Jk = Qk(null !== (ck = kk[xk]) && void 0 !== ck ? ck : {}, hk + 1);
            return 0 === Object.keys(Jk).length ? delete Hk[xk] : Hk[xk] = Jk, Hk
          };
          return function(kk) {
            const mk = Object.keys(kk);
            return "string" === typeof kk.str && 1 === mk.length ? kk.str : kk
          }(Qk(YG(kk), 0))
        }

        function bG(kk, mk) {
          const Gk = aG(kk),
            Qk = EG[Gk].find((kk => kk.path.join(".") === mk.join("."))),
            hk = null !== Qk && void 0 !== Qk && Qk.isRequired && "other" !== Gk ? OG(DG[Gk], mk) : void 0;
          return KG(kk, mk, hk)
        }

        function tG(kk) {
          switch (aG(kk)) {
            case "text":
              return String(OG(kk, ["str"]));
            case "icon":
              return String(OG(kk, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(OG(kk,["progress"])))}%`;
            case "keyBinding":
              return String(OG(kk, ["action"]));
            case "other":
              return JSON.stringify(kk)
          }
        }
        const BG = /^[A-Za-z_$][\w$]*$/;

        function NG(kk) {
          if (Array.isArray(kk)) return `[${kk.map(NG).join(", ")}]`;
          if (kk && "object" === typeof kk) {
            const mk = Object.entries(kk).map((kk => {
              let [mk, Gk] = kk;
              return `${BG.test(mk)?mk:JSON.stringify(mk)}: ${NG(Gk)}`
            }));
            return 0 === mk.length ? "{}" : `{ ${mk.join(", ")} }`
          }
          return JSON.stringify(kk)
        }

        function WG(kk) {
          const mk = kk.map(NG),
            Gk = `[${mk.join(", ")}]`;
          return Gk.length <= 60 ? Gk : `[\n${mk.map((kk=>`    ${kk},`)).join("\n")}\n]`
        }
        const VG = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function zG(kk) {
          let mk = "";
          for (let hk = 0; hk < kk.length; hk++) {
            const ck = kk[hk];
            if ("\\" === ck) {
              var Gk;
              const Qk = null !== (Gk = kk[hk + 1]) && void 0 !== Gk ? Gk : "";
              mk += "'" === Qk ? "'" : ck + Qk, hk++
            } else if ('"' === ck) mk += '\\"';
            else {
              var Qk;
              mk += null !== (Qk = VG[ck]) && void 0 !== Qk ? Qk : ck
            }
          }
          return `"${mk}"`
        }

        function AG(kk) {
          if ("string" === typeof kk) return !0;
          if (!kk || "object" !== typeof kk || Array.isArray(kk)) return !1;
          const mk = kk;
          return "ProgressBar" === mk.type ? "number" === typeof mk.progress : "StyledKeyBinding" === mk.type ? vG.k.includes(mk.action) : "string" === typeof mk.icon || "string" === typeof mk.str || "string" === typeof mk.entityName || "string" === typeof mk.translationKey
        }

        function yG(kk) {
          let mk;
          try {
            mk = function(kk) {
              let mk = "",
                Gk = "",
                Qk = 0;
              const hk = () => {
                mk += Gk.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), Gk = ""
              };
              for (; Qk < kk.length;) {
                const ck = kk.slice(Qk).search(/["'`]|\/\//);
                if (-1 === ck) {
                  Gk += kk.slice(Qk);
                  break
                }
                Gk += kk.slice(Qk, Qk + ck);
                const xk = Qk + ck,
                  Hk = kk[xk];
                if ("/" === Hk) {
                  const mk = kk.indexOf("\n", xk);
                  Qk = -1 === mk ? kk.length : mk;
                  continue
                }
                if (hk(), "`" === Hk) throw new Error("Use quotes rather than template strings.");
                let Jk = xk + 1;
                for (; Jk < kk.length && kk[Jk] !== Hk;) Jk += "\\" === kk[Jk] ? 2 : 1;
                if (Jk >= kk.length) throw new Error("A string is missing its closing quote.");
                const dk = kk.slice(xk + 1, Jk);
                mk += zG(dk), Qk = Jk + 1
              }
              return hk(), JSON.parse(mk)
            }(kk.trim())
          } catch (Qk) {
            return {
              parts: null,
              error: Qk instanceof SyntaxError ? "This isn't a valid array yet." : Qk.message
            }
          }
          if (!Array.isArray(mk)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const Gk = mk.findIndex((kk => !AG(kk)));
          return -1 !== Gk ? {
            parts: null,
            error: `Part ${Gk+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: mk,
            error: null
          }
        }
        const FG = 1 / RG.f.clientTicksPerSecond,
          fG = 700,
          rG = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          sG = {
            progressBar: IG.progressBar.Ah,
            timedClick: IG.timedClick.icon,
            gravityBar: IG.gravityBar.icon,
            precisionBar: IG.precisionBar.icon,
            rhythmClick: IG.rhythmClick.icon
          };

        function kQ(kk) {
          let {
            type: mk
          } = kk;
          const [Gk, hk] = (0, Qk.useState)("ready"), [xk, Hk] = (0, Qk.useState)(1), [Jk, dk] = (0, Qk.useState)(!0), Zk = (0, Qk.useRef)(null), jk = (0, Qk.useRef)(null), Mk = (0, Qk.useRef)(null), nk = (0, Qk.useRef)(new Set), Xk = (0, Qk.useRef)(!1), gk = sG[mk], lk = (0, Qk.useMemo)((() => ({
            getState: () => {
              var kk, mk;
              return null !== (kk = null === (mk = Mk.current) || void 0 === mk ? void 0 : mk.getState()) && void 0 !== kk ? kk : rG
            },
            onFrame: kk => (nk.current.add(kk), () => {
              nk.current.delete(kk)
            })
          })), []);
          (0, Qk.useEffect)((() => {
            const kk = Zk.current,
              mk = jk.current;
            if (!kk || !mk) return;
            const Gk = new ResizeObserver((() => {
              Hk(kk.clientWidth / Math.max(1, mk.offsetWidth))
            }));
            return Gk.observe(kk), () => {
              Gk.disconnect()
            }
          }), []), (0, Qk.useEffect)((() => {
            var kk;
            if ("playing" !== Gk) return;
            let Qk = !1;
            const ck = new iG.e[mk](IG[mk], (kk => {
              Qk = !0, dk(!1), hk(kk ? "succeeded" : "failed")
            }), (() => {}));
            Mk.current = ck;
            let xk = 0,
              Hk = performance.now(),
              Jk = requestAnimationFrame((function kk(mk) {
                for (xk += Math.min(.25, (mk - Hk) / 1e3), Hk = mk; xk >= FG && !Qk;) xk -= FG, ck.handleTick(FG);
                for (const Gk of nk.current) Gk();
                Qk || (Jk = requestAnimationFrame(kk))
              }));
            return null === (kk = Zk.current) || void 0 === kk || kk.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(Jk), ck.tearDown(), Mk.current = null, Xk.current = !1
            }
          }), [Gk, mk]), (0, Qk.useEffect)((() => {
            if (Jk) return;
            const kk = setTimeout((() => {
              dk(!0)
            }), fG);
            return () => {
              clearTimeout(kk)
            }
          }), [Jk]);
          const pk = kk => {
            var mk;
            "playing" === Gk && Xk.current !== kk && (Xk.current = kk, null === (mk = Mk.current) || void 0 === mk || mk.handleMouseInput(kk))
          };
          return (0, ek.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, ek.jsxs)("div", {
              ref: Zk,
              className: ck()("DocsQteStage", {
                Playing: "playing" === Gk
              }),
              tabIndex: "playing" === Gk ? 0 : -1,
              role: "playing" === Gk ? "button" : void 0,
              "aria-label": "playing" === Gk ? `${mk} quick time event: click or press Space` : void 0,
              onPointerDown: kk => {
                0 === kk.button && pk(!0)
              },
              onPointerUp: () => {
                pk(!1)
              },
              onPointerLeave: () => {
                pk(!1)
              },
              onPointerCancel: () => {
                pk(!1)
              },
              onKeyDown: kk => {
                "playing" !== Gk || " " !== kk.key && "Enter" !== kk.key || (kk.preventDefault(), pk(!0))
              },
              onKeyUp: kk => {
                "playing" !== Gk || " " !== kk.key && "Enter" !== kk.key || pk(!1)
              },
              children: [(0, ek.jsx)("div", {
                ref: jk,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${xk})`
                },
                children: "playing" === Gk && (0, ek.jsx)(LG.c.Provider, {
                  value: lk,
                  children: (0, ek.jsx)(PG.d, {
                    qte: {
                      type: mk,
                      parameters: IG[mk]
                    }
                  })
                })
              }), "playing" !== Gk && (0, ek.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== Gk && (0, ek.jsxs)("div", {
                  className: ck()("DocsQteResult", "succeeded" === Gk ? "Succeeded" : "Failed"),
                  children: [(0, ek.jsx)(Uk, {
                    name: "succeeded" === Gk ? "check" : "cross",
                    isTinted: !0
                  }), (0, ek.jsx)("span", {
                    children: "succeeded" === Gk ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, ek.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !Jk,
                  onClick: () => {
                    hk("playing")
                  },
                  children: [(0, ek.jsx)(Uk, {
                    name: "ready" === Gk ? "play" : "replay"
                  }), (0, ek.jsx)("span", {
                    children: "ready" === Gk ? `Try ${mk}` : "Play again"
                  })]
                })]
              })]
            }), gk && !SG(gk) && (0, ek.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, ek.jsx)("code", {
                children: gk
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function mQ(kk) {
          let {
            level: mk,
            text: Gk,
            anchor: Qk,
            className: hk
          } = kk;
          const xk = `h${Math.min(mk,6)}`;
          return (0, ek.jsxs)(xk, {
                id: Qk,
                className: ck()("DocsHeading", hk),
                children: [(0, ek.jsx)(eG, {
                      text: Gk
                    }), (0, ek.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${Qk}`,
                        "aria-label": `Link to ${Gk.replace(/`/g,"")}`,children:"#"})]})}function GQ(kk){let{items:mk,ordered:Gk}=kk;const Qk=Gk?"ol":"ul";return(0,ek.jsx)(Qk,{className:"DocsList",children:mk.map(((kk,mk)=>(0,ek.jsxs)("li",{children:[(0,ek.jsx)(eG,{text:kk.text}),kk.children.length>0&&(0,ek.jsx)(GQ,{items:kk.children,ordered:Gk})]},mk)))})}function QQ(kk){const mk=kk[0],Gk="paragraph"===(null===mk||void 0===mk?void 0:mk.kind)?mk.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(Gk)?"warning":/^\*\*(tip|prefer)/.test(Gk)?"tip":"note"}function hQ(kk){let{block:mk}=kk;switch(mk.kind){case"heading":return(0,ek.jsx)(mQ,{level:mk.level,text:mk.text,anchor:mk.anchor});case"paragraph":return(0,ek.jsx)("p",{children:(0,ek.jsx)(eG,{text:mk.text})});case"code":{const kk="ts"===mk.lang?function(kk){const mk=kk.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return mk&&Object.hasOwn(IG,mk[1])?mk[1]:null}(mk.code):null;return(0,ek.jsxs)(ek.Fragment,{children:[(0,ek.jsx)(uk,{code:mk.code,lang:mk.lang}),kk&&(0,ek.jsx)(kQ,{type:kk})]})}case"table":return(0,ek.jsx)("div",{className:"DocsTableScroll",children:(0,ek.jsxs)("table",{className:"DocsTable",children:[(0,ek.jsx)("thead",{children:(0,ek.jsx)("tr",{children:mk.header.map(((kk,mk)=>(0,ek.jsx)("th",{children:(0,ek.jsx)(eG,{text:kk})},mk)))})}),(0,ek.jsx)("tbody",{children:mk.rows.map(((kk,mk)=>(0,ek.jsx)("tr",{children:kk.map(((kk,mk)=>(0,ek.jsx)("td",{children:(0,ek.jsx)(eG,{text:kk})},mk)))},mk)))})]})});case"list":return(0,ek.jsx)(GQ,{items:mk.items,ordered:mk.ordered});case"quote":return(0,ek.jsx)("aside",{className:ck()("DocsCallout",QQ(mk.blocks)),children:(0,ek.jsx)(cQ,{blocks:mk.blocks})});case"image":return(0,ek.jsx)("img",{className:"DocsImage",src:mk.src,alt:mk.alt,loading:"lazy"});case"rule":return(0,ek.jsx)("hr",{className:"DocsRule"})}}function cQ(kk){let{blocks:mk}=kk;return(0,ek.jsx)(ek.Fragment,{children:mk.map(((kk,mk)=>(0,ek.jsx)(hQ,{block:kk},mk)))})}var xQ=Gk(7718),HQ=Gk(7723);function JQ(kk){return"blocks"===kk||"items"===kk}const dQ=new Map;function ZQ(kk){let mk=dQ.get(kk);return mk||(mk=function(kk){const mk={entries:[],legend:[],notes:[],examples:[]};let Gk=!1;for(const ck of kk.split(/\r?\n/).slice(1)){if(ck.startsWith("#")){const kk=ck.replace(/^# ?/,""),Qk=kk.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);Qk?mk.legend.push({code:Qk[1],meaning:Qk[2],usage:Qk[3].trim()}):/^Examples:/.test(kk.trim())?Gk=!0:Gk&&kk.trim()?mk.examples.push(kk.trim()):kk.trim()&&!/^\s/.test(kk)&&mk.notes.push(kk.trim());continue}const kk=ck.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var Qk,hk;kk&&mk.entries.push({name:kk[1],variants:null!==(Qk=null===(hk=kk[2])||void 0===hk?void 0:hk.split(","))&&void 0!==Qk?Qk:[]})}return mk}("blocks"===kk?xQ:HQ),dQ.set(kk,mk)),mk}function jQ(kk){let{className:mk,value:Gk,placeholder:Qk,label:hk,onChange:ck,count:xk,children:Hk}=kk;return(0,ek.jsxs)("div",{className:mk,children:[(0,ek.jsx)(Uk,{name:"magnifying-glass"}),(0,ek.jsx)("input",{type:"search",value:Gk,placeholder:Qk,"aria-label":hk,onChange:kk=>{ck(kk.target.value)}}),Hk,xk&&(0,ek.jsxs)("span",{className:"DocsFilterCount",children:[xk.visible," of ",xk.total]})]})}var MQ=Gk(1807);function nQ(kk){const mk=kk.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return mk?mk[2]:null}function eQ(kk){return"paragraph"===kk.kind&&""===kk.text.trim()}function XQ(kk){const mk={name:kk.heading.text,description:[],params:[],returns:null};let Gk="description";for(const hk of kk.blocks)if(!eQ(hk))if("heading"===hk.kind&&/^Parameters:?$/.test(hk.text))Gk="params";else if("heading"===hk.kind&&/^Returns:?$/.test(hk.text))Gk="returns",mk.returns={type:"",description:[]};else if("params"!==Gk||"table"!==hk.kind){if("returns"===Gk&&"paragraph"===hk.kind&&""===mk.returns.type){const kk=nQ(hk.text);if(null!==kk){mk.returns.type=kk.replaceAll("\\|","|");continue}}"returns"===Gk?mk.returns.description.push(hk):mk.description.push(hk)}else for(const[kk,Gk,ck]of hk.rows){var Qk;mk.params.push({name:kk,type:null!==(Qk=nQ(Gk))&&void 0!==Qk?Qk:Gk,description:null!==ck&&void 0!==ck?ck:""})}return mk}const UQ=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function gQ(kk){return kk.filter((kk=>!eQ(kk)))}const lQ=/^[\w][\w .'&!:()-]*$/,pQ=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function qQ(kk){var mk;if("code"===kk.kind&&"text"===kk.lang){const mk=kk.code.split("\n").map((kk=>kk.trim())).filter(Boolean);return mk.length>0&&mk.every((kk=>lQ.test(kk)))?mk.map((kk=>({name:kk}))):null}return"paragraph"===kk.kind&&pQ.test(kk.text.trim())?[...kk.text.matchAll(/`([ ^ `]+)` / g)].flatMap((kk => kk[1].split(/,\s*/).map((kk => ({
                              name: kk.trim()
                            }))))): "table" === kk.kind && null !== (mk = kk.header[0]) && void 0 !== mk && mk.startsWith("Song") ? kk.rows.map((kk => {
                              let [mk, Gk] = kk;
                              return {
                                name: mk.replace(/`/g, ""),
                                caption: Gk
                              }
                            })) : null
                          }

                          function CQ(kk) {
                            const mk = [];
                            for (const Gk of kk) {
                              const kk = qQ(Gk),
                                Qk = mk.at(-1),
                                hk = "table" === Gk.kind;
                              kk ? "names" === (null === Qk || void 0 === Qk ? void 0 : Qk.kind) && Qk.isSongs === hk ? Qk.names.push(...kk) : mk.push({
                                kind: "names",
                                names: kk,
                                isSongs: hk
                              }) : mk.push({
                                kind: "block",
                                block: Gk
                              })
                            }
                            return mk
                          }
                          const oQ = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function RQ(kk, mk) {
                            return `${oQ[kk]}-${(0,Dk.x)(mk)}`
                          }
                          const PQ = new WeakMap;

                          function LQ(kk, mk, Gk) {
                            let Qk = PQ.get(mk);
                            if (!Qk) {
                              Qk = new Map;
                              const Gk = new Set;
                              for (const hk of (0, Dk.z)(mk)) {
                                const mk = CQ(gQ(hk.blocks)).map((mk => {
                                  if ("block" === mk.kind) return mk;
                                  return {
                                    kind: "names",
                                    names: mk.names.map((mk => {
                                      var Qk, ck;
                                      const xk = RQ(kk, mk.name);
                                      let Hk = xk;
                                      for (let kk = 2; Gk.has(Hk); kk++) Hk = `${xk}-${kk}`;
                                      return Gk.add(Hk), {
                                        ...mk,
                                        anchor: Hk,
                                        heading: null !== (Qk = null === (ck = hk.heading) || void 0 === ck ? void 0 : ck.text) && void 0 !== Qk ? Qk : ""
                                      }
                                    })),
                                    isSongs: mk.isSongs
                                  }
                                }));
                                Qk.set(hk.blocks, mk)
                              }
                              PQ.set(mk, Qk)
                            }
                            const hk = Qk.get(Gk);
                            if (!hk) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return hk
                          }
                          const iQ = "/textures/docs/skinPreviews",
                            IQ = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var TQ = Gk(3898),
                            vQ = Gk(3922);

                          function SQ(kk) {
                            return Object.hasOwn(TQ.f, kk) ? TQ.f[kk] : null
                          }
                          const uQ = {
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
                            blendMode: vQ.e.Standard
                          };

                          function DQ(kk, mk, Gk) {
                            return mk + (Gk - mk) * kk()
                          }

                          function aQ(kk, mk, Gk) {
                            return kk + (mk - kk) * Gk
                          }

                          function wQ(kk) {
                            return kk.length > 0 && "timeFraction" in kk[0]
                          }

                          function EQ(kk, mk) {
                            if (0 === kk.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!wQ(kk.colorGradients)) {
                              const Gk = kk.colorGradients,
                                {
                                  color: Qk
                                } = Gk[Math.floor(mk() * Gk.length) % Gk.length];
                              return [{
                                at: 0,
                                colour: [Qk[0] / 255, Qk[1] / 255, Qk[2] / 255, 1]
                              }]
                            }
                            return [...kk.colorGradients].sort(((kk, mk) => kk.timeFraction - mk.timeFraction)).map((kk => {
                              var Gk, Qk, hk;
                              const ck = kk.minColor,
                                xk = null !== (Gk = kk.maxColor) && void 0 !== Gk ? Gk : ck,
                                Hk = mk(),
                                Jk = [aQ(ck[0], xk[0], Hk) / 255, aQ(ck[1], xk[1], Hk) / 255, aQ(ck[2], xk[2], Hk) / 255, aQ(null !== (Qk = ck[3]) && void 0 !== Qk ? Qk : 1, null !== (hk = xk[3]) && void 0 !== hk ? hk : 1, Hk)];
                              return {
                                at: kk.timeFraction,
                                colour: Jk
                              }
                            }))
                          }

                          function YQ(kk, mk, Gk, Qk) {
                            const hk = DQ(Qk, kk.minEmitPower, kk.maxEmitPower),
                              ck = mk => DQ(Qk, Math.min(kk.dir1[mk], kk.dir2[mk]), Math.max(kk.dir1[mk], kk.dir2[mk])) * hk,
                              xk = [...kk.velocityGradients].sort(((kk, mk) => kk.timeFraction - mk.timeFraction)).map((kk => ({
                                at: kk.timeFraction,
                                factor: DQ(Qk, kk.factor, kk.factor2)
                              })));
                            return {
                              pos: [DQ(Qk, mk[0], Gk[0]), DQ(Qk, mk[1], Gk[1]), DQ(Qk, mk[2], Gk[2])],
                              dir: [ck(0), ck(1), ck(2)],
                              age: 0,
                              life: DQ(Qk, kk.minLifeTime, kk.maxLifeTime),
                              size: DQ(Qk, kk.minSize, kk.maxSize),
                              colours: EQ(kk, Qk),
                              velocityFactors: xk
                            }
                          }

                          function OQ(kk, mk, Gk, Qk) {
                            if (mk < kk[0].at) return Gk(Math.min(1, kk.length - 1));
                            for (let hk = 0; hk < kk.length - 1; hk++)
                              if (mk <= kk[hk + 1].at) {
                                const ck = kk[hk + 1].at - kk[hk].at;
                                return Qk(Gk(hk), Gk(hk + 1), ck > 0 ? (mk - kk[hk].at) / ck : 1)
                              } return Gk(kk.length - 1)
                          }

                          function KQ(kk) {
                            return OQ(kk.colours, kk.age / kk.life, (mk => kk.colours[mk].colour), ((kk, mk, Gk) => [aQ(kk[0], mk[0], Gk), aQ(kk[1], mk[1], Gk), aQ(kk[2], mk[2], Gk), aQ(kk[3], mk[3], Gk)]))
                          }

                          function bQ(kk, mk, Gk) {
                            if (kk.age += Gk, kk.age >= kk.life) return !1;
                            const Qk = function(kk) {
                              return 0 === kk.velocityFactors.length ? 1 : OQ(kk.velocityFactors, kk.age / kk.life, (mk => kk.velocityFactors[mk].factor), aQ)
                            }(kk) * Gk;
                            for (let ck = 0; ck < 3; ck++) {
                              var hk;
                              kk.pos[ck] += kk.dir[ck] * Qk, kk.dir[ck] += (null !== (hk = mk[ck]) && void 0 !== hk ? hk : 0) * Gk
                            }
                            return !0
                          }

                          function tQ(kk) {
                            return String(Math.round(1e6 * kk) / 1e6)
                          }

                          function BQ(kk) {
                            return `[${kk.map(tQ).join(", ")}]`
                          }

                          function NQ(kk, mk) {
                            const Gk = `${mk}    `;
                            return `[\n${(wQ(kk)?kk.map((kk=>{const mk=[`${Gk}    timeFraction: ${tQ(kk.timeFraction)},`,`${Gk}    minColor: ${BQ(kk.minColor)},`];return kk.maxColor&&mk.push(`${Gk}    maxColor: ${BQ(kk.maxColor)},`),`${Gk}{\n${mk.join("\n")}\n${Gk}},`})):kk.map((kk=>`
                            $ {
                              Gk
                            } {
                              color: $ {
                                BQ(kk.color)
                              }
                            }, `))).join("\n")}\n${mk}]`
                          }
                          const WQ = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            VQ = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const zQ = .6;

                          function AQ(kk, mk) {
                            return `${mk?"song":"sound"}:${kk}`
                          }
                          let yQ = {
                              track: null,
                              volume: zQ
                            },
                            FQ = null,
                            fQ = 0,
                            rQ = 0;
                          const sQ = new Set;

                          function kh(kk) {
                            yQ = {
                              ...yQ,
                              ...kk
                            }, sQ.forEach((kk => {
                              kk()
                            }))
                          }

                          function mh(kk) {
                            yQ.track && kh({
                              track: {
                                ...yQ.track,
                                ...kk
                              }
                            })
                          }

                          function Gh(kk) {
                            const [mk, Gk] = (0, Qk.useState)((() => kk(yQ))), hk = (0, Qk.useRef)(kk);
                            return hk.current = kk, (0, Qk.useEffect)((() => {
                              const kk = () => {
                                Gk((() => hk.current(yQ)))
                              };
                              return sQ.add(kk), kk(), () => {
                                sQ.delete(kk)
                              }
                            }), []), mk
                          }

                          function Qh() {
                            fQ++;
                            const kk = FQ;
                            FQ = null, null === kk || void 0 === kk || kk.stop()
                          }

                          function hh(kk, mk) {
                            let Qk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            Qh();
                            const hk = fQ,
                              {
                                track: ck
                              } = yQ,
                              xk = ck && ck.name === kk && ck.isSong === mk ? ck.duration : 0;
                            rQ = Qk, kh({
                              track: {
                                name: kk,
                                isSong: mk,
                                status: "loading",
                                duration: xk
                              }
                            }), Promise.all([Gk.e(259), Gk.e(333)]).then((() => Gk(43016))).then((Gk => {
                              let {
                                playDocsSound: ck
                              } = Gk;
                              hk === fQ && (FQ = ck(kk, mk, yQ.volume, Qk, {
                                onPlay: kk => {
                                  hk === fQ && mh({
                                    status: "playing",
                                    duration: kk
                                  })
                                },
                                onEnd: kk => {
                                  var mk, Gk;
                                  hk === fQ && (FQ = null, kk ? kh({
                                    track: null
                                  }) : (rQ = null !== (mk = null === (Gk = yQ.track) || void 0 === Gk ? void 0 : Gk.duration) && void 0 !== mk ? mk : 0, mh({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((mk => {
                              console.error(`Could not play docs sound ${kk}`, mk), hk === fQ && kh({
                                track: null
                              })
                            }))
                          }

                          function ch() {
                            const {
                              track: kk
                            } = yQ;
                            if (!kk) return;
                            if ("playing" === kk.status && FQ) return rQ = FQ.zC(), FQ.pause(), void mh({
                              status: "paused"
                            });
                            if ("loading" === kk.status) return Qh(), void mh({
                              status: "paused"
                            });
                            if (FQ) return void FQ.resume();
                            const mk = kk.duration > 0 && rQ >= kk.duration - .05;
                            hh(kk.name, kk.isSong, mk ? 0 : rQ)
                          }

                          function xh() {
                            var kk;
                            return FQ && "playing" === (null === (kk = yQ.track) || void 0 === kk ? void 0 : kk.status) ? FQ.zC() : rQ
                          }

                          function Hh(kk) {
                            var mk;
                            null === (mk = FQ) || void 0 === mk || mk.setVolume(kk), kh({
                              volume: kk
                            })
                          }

                          function Jh() {
                            Qh(), rQ = 0, kh({
                              track: null
                            })
                          }
                          var dh = Gk(7810);
                          const Zh = (0, Qk.createContext)(null),
                            jh = 24,
                            Mh = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function nh(kk, mk) {
                            const Gk = "skins" === kk ? function(kk, mk) {
                              const Gk = IQ.find((mk => kk.startsWith(mk.heading)));
                              return Gk ? function(kk, mk) {
                                return `${kk}-${mk}`
                              }(Gk.prefix, mk) : null
                            }(mk.heading, mk.name) : null;
                            return null === Gk ? null : `${iQ}/${Gk}.webp`
                          }

                          function eh(kk) {
                            let {
                              kind: mk,
                              entry: Gk,
                              assets: hk,
                              renderedUrl: xk
                            } = kk;
                            const {
                              name: Hk
                            } = Gk, [Jk, dk] = (0, Qk.useState)(!1);
                            if ("icons" === mk && SG(Hk)) return (0, ek.jsx)(MQ.c, {
                              className: "DocsTileIcon",
                              name: Hk
                            });
                            let Zk = null;
                            var jk;
                            if ("icons" === mk) Zk = null !== (jk = null === hk || void 0 === hk ? void 0 : hk.getIngameIconUrl(Hk)) && void 0 !== jk ? jk : null;
                            else if ("particles" === mk) {
                              var Mk, nk, Xk;
                              Zk = null !== (Mk = null === hk || void 0 === hk ? void 0 : hk.getParticleTextureUrl(null !== (nk = null === (Xk = SQ(Hk)) || void 0 === Xk ? void 0 : Xk.texture) && void 0 !== nk ? nk : Hk)) && void 0 !== Mk ? Mk : null
                            } else "skins" === mk && (Zk = null !== xk && void 0 !== xk ? xk : Mh.test(Hk) ? `/textures/charSkins/previews/${Hk}_preview.png` : null);
                            return !Zk || Jk ? (0, ek.jsx)(Uk, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === mk ? "person" : "image"
                            }) : (0, ek.jsx)("img", {
                              className: ck()("DocsTileImage", {
                                Pixelated: "skins" !== mk
                              }),
                              src: Zk,
                              srcSet: Zk === xk ? `${Zk} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${Zk}`), dk(!0)
                              }
                            })
                          }

                          function Xh(kk) {
                            let {
                              entry: mk,
                              isSong: Gk
                            } = kk;
                            const Qk = Gh((kk => {
                                let {
                                  track: Qk
                                } = kk;
                                return (null === Qk || void 0 === Qk ? void 0 : Qk.name) === mk.name && Qk.isSong === Gk ? Qk.status : null
                              })),
                              hk = null !== Qk && "paused" !== Qk;
                            return (0, ek.jsxs)("button", {
                              type: "button",
                              id: mk.anchor,
                              className: ck()("DocsSoundTile", {
                                Playing: hk
                              }),
                              "data-docs-track": AQ(mk.name, Gk),
                              "aria-label": hk ? `Pause ${mk.name}` : `Play ${mk.name}`,
                              onClick: () => {
                                null !== Qk ? ch() : hh(mk.name, Gk)
                              },
                              children: [(0, ek.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, ek.jsx)(Uk, {
                                  name: hk ? "pause" : "play"
                                })
                              }), (0, ek.jsx)("code", {
                                className: "DocsSoundName",
                                children: mk.name
                              }), mk.caption && (0, ek.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: mk.caption
                              })]
                            })
                          }

                          function Uh(kk) {
                            let {
                              kind: mk,
                              names: Gk,
                              isSongs: hk
                            } = kk;
                            const xk = (0, dh.e)(),
                              [Hk, Jk] = lk(),
                              dk = !1 === (null === Hk || void 0 === Hk ? void 0 : Hk.failed) ? Hk.text : null,
                              Zk = (0, Qk.useContext)(Zh),
                              [jk, Mk] = (0, Qk.useState)(""),
                              nk = jk.trim().toLowerCase(),
                              Xk = nk ? Gk.filter((kk => kk.name.toLowerCase().includes(nk))) : Gk;
                            return (0, ek.jsxs)("div", {
                              className: "DocsGallery",
                              children: [Gk.length > jh && (0, ek.jsx)(jQ, {
                                className: "DocsGalleryFilter",
                                value: jk,
                                placeholder: `Filter ${Gk.length} names\u2026`,
                                label: "Filter names",
                                onChange: Mk,
                                count: nk ? {
                                  visible: Xk.length,
                                  total: Gk.length
                                } : null
                              }), (0, ek.jsx)("div", {
                                className: ck()("DocsGalleryGrid", `Kind-${mk}`, {
                                  Songs: hk
                                }),
                                children: Xk.map((kk => {
                                  if ("sounds" === mk) return (0, ek.jsx)(Xh, {
                                    entry: kk,
                                    isSong: hk
                                  }, kk.anchor);
                                  if (Zk && "particles" === mk && SQ(kk.name)) return (0, ek.jsxs)("button", {
                                    type: "button",
                                    id: kk.anchor,
                                    className: ck()("DocsTile Previewable", {
                                      Copied: dk === kk.name
                                    }),
                                    title: `Play "${kk.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      Zk(kk.name), Jk(kk.name)
                                    },
                                    children: [(0, ek.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, ek.jsx)(eh, {
                                        kind: mk,
                                        entry: kk,
                                        assets: xk,
                                        renderedUrl: null
                                      }), (0, ek.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, ek.jsx)(Uk, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, ek.jsx)("span", {
                                      className: "DocsTileName",
                                      children: dk === kk.name ? "Copied!" : kk.name
                                    })]
                                  }, kk.anchor);
                                  const Gk = nh(mk, kk);
                                  return (0, ek.jsxs)("button", {
                                    type: "button",
                                    id: kk.anchor,
                                    className: ck()("DocsTile", {
                                      Copied: dk === kk.name
                                    }),
                                    title: `Copy "${kk.name}"`,
                                    onClick: () => {
                                      Jk(kk.name)
                                    },
                                    children: [(0, ek.jsx)("span", {
                                      className: ck()("DocsTilePreview", {
                                        Rendered: null !== Gk
                                      }),
                                      children: (0, ek.jsx)(eh, {
                                        kind: mk,
                                        entry: kk,
                                        assets: xk,
                                        renderedUrl: Gk
                                      })
                                    }), (0, ek.jsx)("span", {
                                      className: "DocsTileName",
                                      children: dk === kk.name ? "Copied!" : kk.name
                                    })]
                                  }, kk.anchor)
                                }))
                              })]
                            })
                          }

                          function gh(kk) {
                            let {
                              kind: mk,
                              content: Gk,
                              blocks: Qk
                            } = kk;
                            return (0, ek.jsx)(ek.Fragment, {
                              children: LQ(mk, Gk, Qk).map(((kk, Gk) => "block" === kk.kind ? (0, ek.jsx)(hQ, {
                                block: kk.block
                              }, Gk) : (0, ek.jsx)(Uh, {
                                kind: mk,
                                names: kk.names,
                                isSongs: kk.isSongs
                              }, Gk)))
                            })
                          }
                          const lh = [{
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

                          function ph(kk) {
                            let {
                              cards: mk = lh,
                              label: Gk = "Start here"
                            } = kk;
                            const hk = (0, Qk.useContext)(hG);
                            return (0, ek.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": Gk,
                              children: mk.map((kk => {
                                let {
                                  pageId: mk,
                                  countNoun: Gk
                                } = kk;
                                const Qk = im(mk);
                                return (0, ek.jsxs)(xk.b, {
                                  to: am(hk, Qk),
                                  className: "DocsLandingCard",
                                  children: [(0, ek.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, ek.jsx)(Uk, {
                                      name: Qk.icon
                                    })
                                  }), (0, ek.jsxs)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: [Qk.title, Qk.badge && (0, ek.jsx)(oG, {
                                      label: Qk.badge.label
                                    })]
                                  }), (0, ek.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: Qk.summary
                                  }), Gk && (0, ek.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [Tm(Qk).sections.length, " ", Gk]
                                  })]
                                }, mk)
                              }))
                            })
                          }

                          function qh(kk, mk, Gk) {
                            const hk = (0, Hk.n)(),
                              [ck, xk] = (0, Qk.useState)(""),
                              [Jk, dk] = (0, Qk.useState)(null),
                              Zk = (0, Qk.useRef)(null);
                            return (0, Qk.useEffect)((() => {
                              const Qk = (0, Dk.w)(hk.hash),
                                ck = kk.find((kk => mk(kk) === Qk));
                              if (void 0 !== ck) Zk.current = ck, xk(ck), null === Gk || void 0 === Gk || Gk(), dk(ck);
                              else if (null !== Zk.current) {
                                const kk = Zk.current;
                                Zk.current = null, xk((mk => mk === kk ? "" : mk)), dk(null)
                              }
                            }), [kk, mk, Gk, hk.hash, hk.key]), (0, Qk.useEffect)((() => {
                              var kk;
                              null !== Jk && (null === (kk = document.getElementById(mk(Jk))) || void 0 === kk || kk.scrollIntoView({
                                block: "center"
                              }))
                            }), [mk, Jk]), {
                              filter: ck,
                              setFilter: xk,
                              targetName: Jk
                            }
                          }
                          const Ch = 240;

                          function oh(kk) {
                            let {
                              faces: mk
                            } = kk;
                            return (0, ek.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, ek.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${mk.top}")`
                                }
                              }), (0, ek.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${mk.left}")`
                                }
                              }), (0, ek.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${mk.right}")`
                                }
                              })]
                            })
                          }

                          function Rh(kk) {
                            let {
                              src: mk
                            } = kk;
                            const [Gk, hk] = (0, Qk.useState)(!1);
                            return Gk ? null : (0, ek.jsx)("img", {
                              src: mk,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${mk}`), hk(!0)
                              }
                            })
                          }

                          function Ph(kk) {
                            let {
                              kind: mk
                            } = kk;
                            const Gk = ZQ(mk),
                              hk = (0, dh.e)(),
                              [xk, Hk] = (0, Qk.useState)(null),
                              [Jk, dk] = (0, Qk.useState)(Ch),
                              Zk = (0, Qk.useMemo)((() => Gk.entries.map((kk => kk.name))), [Gk]),
                              jk = (0, Qk.useCallback)((kk => RQ(mk, kk)), [mk]),
                              Mk = (0, Qk.useCallback)((() => {
                                Hk(null)
                              }), []),
                              {
                                filter: nk,
                                setFilter: Xk,
                                targetName: gk
                              } = qh(Zk, jk, Mk),
                              lk = nk.trim().toLowerCase(),
                              qk = Gk.entries.filter((kk => (!lk || kk.name.toLowerCase().includes(lk)) && (!xk || kk.variants.includes(xk))));
                            return (0, ek.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [Gk.notes.length > 0 && (0, ek.jsx)("div", {
                                className: "DocsProse",
                                children: Gk.notes.map((kk => (0, ek.jsx)("p", {
                                  children: kk
                                }, kk)))
                              }), Gk.legend.length > 0 && (0, ek.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, ek.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, ek.jsx)("thead", {
                                    children: (0, ek.jsxs)("tr", {
                                      children: [(0, ek.jsx)("th", {
                                        children: "Code"
                                      }), (0, ek.jsx)("th", {
                                        children: "Variant"
                                      }), (0, ek.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, ek.jsx)("tbody", {
                                    children: Gk.legend.map((kk => (0, ek.jsxs)("tr", {
                                      children: [(0, ek.jsx)("td", {
                                        children: (0, ek.jsx)("button", {
                                          type: "button",
                                          className: ck()("DocsVariantChip", {
                                            Active: xk === kk.code
                                          }),
                                          "aria-pressed": xk === kk.code,
                                          title: `Show only ${mk} with ${kk.meaning} variants`,
                                          onClick: () => {
                                            Hk(xk === kk.code ? null : kk.code)
                                          },
                                          children: kk.code
                                        })
                                      }), (0, ek.jsx)("td", {
                                        children: kk.meaning
                                      }), (0, ek.jsx)("td", {
                                        children: (0, ek.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: kk.usage
                                        })
                                      })]
                                    }, kk.code)))
                                  })]
                                })
                              }), Gk.examples.length > 0 && (0, ek.jsx)(uk, {
                                lang: "text",
                                code: Gk.examples.join("\n")
                              }), (0, ek.jsx)(jQ, {
                                className: "DocsFilterBar",
                                value: nk,
                                placeholder: `Search ${Gk.entries.length} ${mk}\u2026`,
                                label: `Search ${mk}`,
                                onChange: kk => {
                                  Xk(kk), dk(Ch)
                                },
                                count: lk || xk ? {
                                  visible: qk.length,
                                  total: Gk.entries.length
                                } : null,
                                children: xk && (0, ek.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    Hk(null)
                                  },
                                  children: [xk, " ", (0, ek.jsx)(Uk, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, ek.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: qk.slice(0, Jk).map((kk => {
                                  const Gk = "blocks" === mk ? null === hk || void 0 === hk ? void 0 : hk.getBlockFaces(kk.name) : null,
                                    Qk = hk && !Gk ? hk.getItemTextureUrl(kk.name) : null;
                                  return (0, ek.jsxs)("div", {
                                    id: RQ(mk, kk.name),
                                    className: ck()("DocsCatalogueTile", {
                                      Linked: kk.name === gk
                                    }),
                                    children: [(0, ek.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [Gk && (0, ek.jsx)(oh, {
                                        faces: Gk
                                      }), Qk && (0, ek.jsx)(Rh, {
                                        src: Qk
                                      })]
                                    }), (0, ek.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: kk.name
                                    }), kk.variants.length > 0 && (0, ek.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: kk.variants.map((kk => (0, ek.jsx)("span", {
                                        children: kk
                                      }, kk)))
                                    }), (0, ek.jsx)(pk, {
                                      text: kk.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, kk.name)
                                }))
                              }), qk.length > Jk && (0, ek.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  dk(qk.length)
                                },
                                children: ["Show all ", qk.length]
                              }), 0 === qk.length && (0, ek.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", mk, " match."]
                              })]
                            })
                          }
                          var Lh = Gk(2044),
                            ih = Gk(771);
                          const Ih = .95 * Lh.c;

                          function Th(kk) {
                            return /^\s*```/.test(kk)
                          }

                          function vh(kk, mk) {
                            const Gk = [
                              []
                            ];
                            let Qk = !1;
                            for (const hk of kk.split("\n")) !Qk && mk(hk) && Gk.at(-1).length > 0 && Gk.push([]), Th(hk) && (Qk = !Qk), Gk.at(-1).push(hk);
                            return Gk.map((kk => kk.join("\n").trim())).filter(Boolean)
                          }

                          function Sh(kk, mk) {
                            const Gk = `${"#".repeat(mk)} `,
                              Qk = [];
                            let hk = !1;
                            for (const ck of kk.split("\n")) Th(ck) ? hk = !hk : !hk && ck.startsWith(Gk) && Qk.push(ck.slice(Gk.length).trim());
                            return Qk
                          }

                          function uh(kk) {
                            const mk = kk.markdown.replace(/^\s*# .*\n/, "").trim();
                            return kk.badge ? `${kk.badge.note}\n\n${mk}` : mk
                          }

                          function Dh(kk) {
                            return kk.badge ? `${kk.title} (${kk.badge.label})` : kk.title
                          }
                          class ah {
                            constructor(kk, mk) {
                              this.origin = mk, this.pages = void 0, this.partPaths = new Map;
                              const Gk = kk.map((kk => {
                                const mk = mk => this.resolveLinks(kk, mk).length,
                                  Gk = function(kk, mk) {
                                    const Gk = kk.map((kk => mk(kk.markdown) + 2)),
                                      Qk = Gk.reduce(((kk, mk) => kk + mk), 0),
                                      hk = Qk / Math.ceil(Qk / Ih),
                                      ck = [];
                                    let xk = 0;
                                    return kk.forEach(((kk, mk) => {
                                      const Qk = Gk[mk];
                                      (0 === ck.length || xk + Qk > Ih || xk + Qk / 2 > hk) && (ck.push([]), xk = 0), ck.at(-1).push(kk), xk += Qk
                                    })), ck
                                  }(function(kk, mk) {
                                    return vh(kk, (kk => kk.startsWith("## "))).flatMap((kk => {
                                      var Gk;
                                      const Qk = null !== (Gk = Sh(kk, 2)[0]) && void 0 !== Gk ? Gk : "";
                                      if (mk(kk) <= Ih) return [{
                                        markdown: kk,
                                        section: Qk
                                      }];
                                      let hk = !1,
                                        ck = "";
                                      return vh(kk, (kk => {
                                        const mk = hk && "" !== kk.trim();
                                        return hk = "" === kk.trim(), mk
                                      })).map((kk => {
                                        var mk;
                                        const Gk = Sh(kk, 3),
                                          hk = kk.startsWith("### ") ? Gk[0] : ck;
                                        return ck = null !== (mk = Gk.at(-1)) && void 0 !== mk ? mk : ck, {
                                          markdown: kk,
                                          section: Qk || hk
                                        }
                                      }))
                                    }))
                                  }(uh(kk), mk), mk);
                                return {
                                  page: kk,
                                  groups: Gk.length > 1 ? Gk : []
                                }
                              }));
                              for (const {
                                  page: Qk,
                                  groups: hk
                                }
                                of Gk) hk.forEach(((kk, mk) => {
                                const Gk = (0, Lh.y)(Qk.slug, mk);
                                for (const hk of kk.flatMap((kk => [...Sh(kk.markdown, 2), ...Sh(kk.markdown, 3)]))) {
                                  const kk = `${Qk.id}#${(0,Dk.x)(hk)}`;
                                  this.partPaths.has(kk) || this.partPaths.set(kk, Gk)
                                }
                              }));
                              this.pages = Gk.map((kk => {
                                let {
                                  page: mk,
                                  groups: Gk
                                } = kk;
                                return {
                                  page: mk,
                                  path: (0, Lh.w)(mk.slug),
                                  markdown: `# ${Dh(mk)}\n\n${this.resolveLinks(mk,uh(mk))}\n`,
                                  parts: Gk.map(((kk, Qk) => this.renderPart(mk, kk, Qk, Gk.length)))
                                }
                              }))
                            }
                            url(kk) {
                              return `${this.origin}${kk}`
                            }
                            getPage(kk) {
                              return this.pages.find((mk => mk.page.id === kk))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((kk => (kk.parts.length > 0 ? kk.parts : [{
                                path: kk.path,
                                label: "",
                                markdown: kk.markdown
                              }]).filter((kk => kk.markdown.length > Lh.c))))
                            }
                            markdownUrl(kk, mk) {
                              const Gk = mk && this.partPaths.get(`${kk.id}#${mk}`) || (0, Lh.w)(kk.slug);
                              return this.url(mk ? `${Gk}#${mk}` : Gk)
                            }
                            resolveLinks(kk, mk) {
                              return mk.replace(/\]\((#[^)]+|\/[^)\s]*)\)/g, ((mk, Gk) => {
                                var Qk;
                                if (Gk.startsWith("/")) return `](${this.url(Gk)})`;
                                const hk = null !== (Qk = um(Gk)) && void 0 !== Qk ? Qk : this.samePageTarget(kk, Gk);
                                return hk ? `](${this.markdownUrl(hk.page,hk.anchor)})` : mk
                              }))
                            }
                            samePageTarget(kk, mk) {
                              const Gk = (0, Dk.x)(mk.slice(1));
                              return Sm(kk, Gk) ? {
                                page: kk,
                                anchor: Gk
                              } : null
                            }
                            renderPart(kk, mk, Gk, Qk) {
                              const hk = function(kk) {
                                  const mk = kk.map((kk => kk.section)).filter(Boolean);
                                  if (0 === mk.length) return "";
                                  const Gk = mk[0],
                                    Qk = mk.at(-1);
                                  return Gk === Qk ? Gk : `${Gk} to ${Qk}`
                                }(mk),
                                ck = mk.map((kk => kk.markdown)).join("\n\n"),
                                xk = hk ? `It covers ${hk}. ` : "",
                                Hk = `Part ${Gk+1} of ${Qk} of [${Dh(kk)}](${this.url((0,Lh.w)(kk.slug))}). ${xk}[llms.txt](${this.url(Lh.i)}) lists every part.`;
                              return {
                                path: (0, Lh.y)(kk.slug, Gk),
                                label: hk,
                                markdown: `# ${Dh(kk)}, part ${Gk+1} of ${Qk}\n\n${Hk}\n\n${this.resolveLinks(kk,ck)}\n`
                              }
                            }
                            llmsTxt(kk) {
                              const mk = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", "The Shaders section is the other kind of code players write for Bloxd: shader packs, WGSL that recolours, relights or moves blocks, items, players and mobs, and recolours the sky.", "", `Each link is a page of the docs as Markdown. A page longer than about ${wh(Lh.c)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const Gk of Lm) {
                                mk.push("", `## ${Gk.title}`, "");
                                for (const kk of Gk.pageIds) {
                                  const Gk = this.getPage(kk),
                                    {
                                      page: Qk,
                                      parts: hk
                                    } = Gk,
                                    ck = `About ${wh(Gk.markdown.length)} tokens${hk.length>0?`, in ${hk.length} parts:`:"."}`;
                                  mk.push(`- [${Dh(Qk)}](${this.url(Gk.path)}): ${Qk.summary} ${ck}`), hk.forEach(((kk, Gk) => {
                                    mk.push(`  - [Part ${Gk+1}${kk.label?`: ${kk.label}`:""}](${this.url(kk.path)})`)
                                  }))
                                }
                              }
                              return mk.push("", "## Optional", "", `- [Every page in one file](${this.url(Lh.f)}): About ${wh(kk.length)} tokens, for a model with a large context window.`, ""), mk.join("\n")
                            }
                            llmsFullTxt() {
                              return Lm.flatMap((kk => kk.pageIds.map((kk => this.getPage(kk).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const kk = this.llmsFullTxt(),
                                mk = this.llmsTxt(kk),
                                Gk = new Map([
                                  [Lh.r, mk],
                                  [Lh.i, mk],
                                  [Lh.f, kk]
                                ]);
                              for (const Qk of this.pages) {
                                Gk.set(Qk.path, Qk.markdown);
                                for (const kk of Qk.parts) Gk.set(kk.path, kk.markdown)
                              }
                              return Gk
                            }
                          }

                          function wh(kk) {
                            return `${Math.max(1,Math.round(kk/4e3))}K`
                          }
                          let Eh = null;

                          function Yh() {
                            return Eh ??= new ah(Pm, ih.e), Eh
                          }
                          var Oh = Gk(7813);
                          const Kh = {
                            codeApi: {
                              name: "Code API",
                              searchPlaceholder: "Search methods, callbacks, settings and guides\u2026",
                              landingPageId: "welcome",
                              groupTitle: "Code API",
                              linkTitle: "Code API Docs",
                              inStudio: !0,
                              promptOwner: "the Bloxd Code API's",
                              promptIndex: Oh.m
                            },
                            shaders: {
                              name: "Shader Packs",
                              searchPlaceholder: "Search hooks, functions, types, textures and guides\u2026",
                              landingPageId: Hm,
                              groupTitle: "Shaders",
                              linkTitle: "Shader Packs",
                              inStudio: !1,
                              promptOwner: "Bloxd's shader pack docs'",
                              promptIndex: `${Lh.l} lists every page of Bloxd's shader pack docs, under Shaders.`
                            }
                          };

                          function bh(kk, mk) {
                            const Gk = new Set;
                            return Lm.flatMap((Qk => {
                              if (Qk.section === kk) return [{
                                key: Qk.title,
                                title: Qk.title,
                                links: Qk.pageIds.map((kk => ({
                                  pageId: kk
                                })))
                              }];
                              const hk = Kh[Qk.section];
                              return Gk.has(Qk.section) || mk && !hk.inStudio ? [] : (Gk.add(Qk.section), [{
                                key: Qk.section,
                                title: hk.groupTitle,
                                links: [{
                                  pageId: hk.landingPageId,
                                  label: hk.linkTitle
                                }]
                              }])
                            }))
                          }
                          const th = [Oh.f, Oh.q];

                          function Bh(kk) {
                            return Yh().getPage(kk.id).parts.length > 0 ? `Read ${Lh.l}, then the parts of ${Kh[kk.section].promptOwner} ${kk.title} page it lists, so I can ask questions about it.` : `Read ${ih.e}${(0,Lh.w)(kk.slug)} so I can ask questions about it. ${Kh[kk.section].promptIndex}`
                          }

                          function Nh(kk) {
                            let {
                              page: mk
                            } = kk;
                            const [Gk, Qk] = lk();
                            return (0, ek.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, ek.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  Qk(Yh().getPage(mk.id).markdown)
                                },
                                children: [(0, ek.jsx)(Uk, {
                                  name: !1 === (null === Gk || void 0 === Gk ? void 0 : Gk.failed) ? "check" : "copy"
                                }), (0, ek.jsx)("span", {
                                  children: Gk ? Gk.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), th.map((kk => (0, ek.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, Oh.c)(kk, Bh(mk)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, ek.jsx)(Uk, {
                                  name: "external-link"
                                }), (0, ek.jsxs)("span", {
                                  children: ["Open in ", kk.name]
                                })]
                              }, kk.name)))]
                            })
                          }
                          var Wh = Gk(7822);

                          function Vh(kk) {
                            let {
                              label: mk,
                              min: Gk,
                              max: Qk,
                              step: hk,
                              low: ck,
                              high: xk,
                              onChange: Hk
                            } = kk;
                            return (0, ek.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, ek.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, ek.jsx)("span", {
                                  children: mk
                                }), (0, ek.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: ck === xk ? ck : `${ck}\u2013${xk}`
                                })]
                              }), (0, ek.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, ek.jsx)("input", {
                                  type: "range",
                                  min: Gk,
                                  max: Qk,
                                  step: hk,
                                  value: Math.min(Qk, ck),
                                  "aria-label": `Minimum ${mk.toLowerCase()}`,
                                  onChange: kk => {
                                    const mk = Number(kk.target.value);
                                    Hk(mk, Math.max(mk, xk))
                                  }
                                }), (0, ek.jsx)("input", {
                                  type: "range",
                                  min: Gk,
                                  max: Qk,
                                  step: hk,
                                  value: Math.min(Qk, xk),
                                  "aria-label": `Maximum ${mk.toLowerCase()}`,
                                  onChange: kk => {
                                    const mk = Number(kk.target.value);
                                    Hk(Math.min(mk, ck), mk)
                                  }
                                })]
                              })]
                            })
                          }

                          function zh(kk) {
                            let {
                              label: mk,
                              min: Gk,
                              max: Qk,
                              step: hk,
                              value: ck,
                              onChange: xk,
                              format: Hk = String
                            } = kk;
                            return (0, ek.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, ek.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, ek.jsx)("span", {
                                  children: mk
                                }), (0, ek.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: Hk(ck)
                                })]
                              }), (0, ek.jsx)("input", {
                                type: "range",
                                min: Gk,
                                max: Qk,
                                step: hk,
                                value: Math.min(Qk, Math.max(Gk, ck)),
                                "aria-label": mk,
                                onChange: kk => {
                                  xk(Number(kk.target.value))
                                }
                              })]
                            })
                          }

                          function Ah(kk) {
                            let {
                              opts: mk,
                              onChange: Gk
                            } = kk;
                            const Qk = mk.colorGradients;
                            if (!wQ(Qk)) return (0, ek.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, ek.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, ek.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, ek.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: Qk.map(((kk, mk) => (0, ek.jsx)("input", {
                                  type: "color",
                                  value: (0, Wh.h)(kk.color),
                                  "aria-label": `Colour ${mk+1}`,
                                  onChange: kk => {
                                    const hk = [...Qk];
                                    hk[mk] = {
                                      color: (0, Wh.d)(kk.target.value)
                                    }, Gk(hk)
                                  }
                                }, mk)))
                              })]
                            });
                            const hk = (kk, mk) => {
                              const hk = [...Qk];
                              hk[kk] = mk, Gk(hk)
                            };
                            return (0, ek.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, ek.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, ek.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, ek.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), Qk.map(((kk, mk) => {
                                var Gk;
                                const Qk = null !== (Gk = kk.maxColor) && void 0 !== Gk ? Gk : kk.minColor;
                                return (0, ek.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, ek.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * kk.timeFraction), "%"]
                                  }), (0, ek.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${(0,Wh.h)(kk.minColor)}, ${(0,Wh.h)(Qk)})`
                                    }
                                  }), (0, ek.jsx)("input", {
                                    type: "color",
                                    value: (0, Wh.h)(kk.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*kk.timeFraction)}%`,
                                    onChange: Gk => {
                                      hk(mk, {
                                        ...kk,
                                        minColor: [...(0, Wh.d)(Gk.target.value), kk.minColor[3]]
                                      })
                                    }
                                  }), (0, ek.jsx)("input", {
                                    type: "color",
                                    value: (0, Wh.h)(Qk),
                                    "aria-label": `Maximum colour at ${Math.round(100*kk.timeFraction)}%`,
                                    onChange: Gk => {
                                      hk(mk, {
                                        ...kk,
                                        maxColor: [...(0, Wh.d)(Gk.target.value), Qk[3]]
                                      })
                                    }
                                  })]
                                }, mk)
                              }))]
                            })
                          }
                          const yh = [-.5, -.5, -.5],
                            Fh = [.5, .5, .5],
                            fh = [0, 1, 2, 3, 4, 5, 6, 7].map((kk => [1 & kk ? Fh[0] : yh[0], 2 & kk ? Fh[1] : yh[1], 4 & kk ? Fh[2] : yh[2]]));class rh {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(kk, mk, Gk, Qk) {
                              const hk = Math.round(31 * mk),
                                ck = Math.round(31 * Gk),
                                xk = Math.round(31 * Qk),
                                Hk = `${hk}|${ck}|${xk}`;
                              let Jk = this.tints.get(kk);
                              (!Jk || Jk.size > 2e3) && (Jk = new Map, this.tints.set(kk, Jk));
                              let dk = Jk.get(Hk);
                              if (dk) return dk;
                              dk = document.createElement("canvas"), dk.width = kk.naturalWidth || 16, dk.height = kk.naturalHeight || 16;
                              const Zk = dk.getContext("2d");
                              return Zk ? (Zk.imageSmoothingEnabled = !1, Zk.drawImage(kk, 0, 0, dk.width, dk.height), Zk.globalCompositeOperation = "multiply", Zk.fillStyle = `rgb(${hk/31*255}, ${ck/31*255}, ${xk/31*255})`, Zk.fillRect(0, 0, dk.width, dk.height), Zk.globalCompositeOperation = "destination-in", Zk.drawImage(kk, 0, 0, dk.width, dk.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), Jk.set(Hk, dk), dk
                            }
                          }

                          function sh(kk) {
                            let {
                              opts: mk,
                              textureUrl: Gk,
                              burst: hk,
                              paused: ck
                            } = kk;
                            const xk = (0, Qk.useRef)(null),
                              Hk = (0, Qk.useRef)(mk);
                            Hk.current = mk;
                            const Jk = (0, Qk.useRef)(ck);
                            Jk.current = ck;
                            const dk = (0, Qk.useRef)(null),
                              Zk = (0, Qk.useRef)(null),
                              jk = (0, Qk.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(kk) {
                                let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const Gk = [-.5, -.5, -.5],
                                  Qk = [.5, .5, .5];
                                let hk = .5;
                                for (let ck = 0; ck < 40; ck++) {
                                  const ck = YQ(kk, Gk, Qk, mk),
                                    xk = Math.max(ck.life / 30, .001);
                                  for (; bQ(ck, kk.gravity, xk);) hk = Math.max(hk, Math.hypot(ck.pos[0], ck.pos[1], ck.pos[2]) + ck.size / 2)
                                }
                                return hk
                              }(mk)))), [mk]),
                              Mk = (0, Qk.useRef)(jk);
                            return Mk.current = jk, (0, Qk.useEffect)((() => {
                              if (dk.current = null, !Gk) return;
                              const kk = new Image;
                              let mk = !1;
                              return kk.onload = () => {
                                mk || (dk.current = kk)
                              }, kk.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${Gk}`)
                              }, kk.src = Gk, () => {
                                mk = !0
                              }
                            }), [Gk]), (0, Qk.useEffect)((() => {
                              var kk;
                              null === (kk = Zk.current) || void 0 === kk || kk.call(Zk)
                            }), [mk, hk]), (0, Qk.useEffect)((() => {
                              const kk = xk.current,
                                mk = null === kk || void 0 === kk ? void 0 : kk.getContext("2d");
                              if (!kk || !mk) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const Gk = new rh;
                              let Qk = [],
                                hk = 0,
                                ck = -.7,
                                jk = Mk.current,
                                nk = performance.now(),
                                ek = 0,
                                Xk = !0,
                                Uk = null;
                              const gk = () => {
                                const kk = Hk.current,
                                  mk = Math.min(400, Math.max(0, Math.ceil(kk.manualEmitCount)));
                                Qk = [];
                                for (let Gk = 0; Gk < mk; Gk++) Qk.push(YQ(kk, yh, Fh, Math.random));
                                hk = 0
                              };
                              Zk.current = gk, gk();
                              const lk = xk => {
                                ek = requestAnimationFrame(lk);
                                const Zk = Math.min(.05, (xk - nk) / 1e3);
                                if (nk = xk, !Xk) return;
                                const pk = window.devicePixelRatio || 1,
                                  qk = Math.round(kk.clientWidth * pk),
                                  Ck = Math.round(kk.clientHeight * pk);
                                if (0 === qk || 0 === Ck) return;
                                kk.width === qk && kk.height === Ck || (kk.width = qk, kk.height = Ck);
                                const Rk = Hk.current;
                                null === Uk && (ck += .18 * Zk), jk += (Mk.current - jk) * Math.min(1, 4 * Zk);
                                const Pk = .6 * Zk;
                                Qk = Qk.filter((kk => bQ(kk, Rk.gravity, Pk))), 0 !== Qk.length || Jk.current || (hk += Zk, hk > .6 && gk());
                                const Lk = function(kk, mk, Gk, Qk) {
                                  const hk = 3.2 * Qk,
                                    ck = .44 * Math.min(kk, mk) * hk / Qk,
                                    xk = Math.cos(Gk),
                                    Hk = Math.sin(Gk),
                                    Jk = Math.cos(.42),
                                    dk = Math.sin(.42);
                                  return (Gk, Qk, Zk) => {
                                    const jk = Gk * Hk + Zk * xk,
                                      Mk = hk - (Qk * dk + jk * Jk);
                                    if (Mk < .05) return null;
                                    const nk = ck / Mk;
                                    return {
                                      x: kk / 2 + (Gk * xk - Zk * Hk) * nk,
                                      y: mk / 2 - (Qk * Jk - jk * dk) * nk,
                                      scale: nk,
                                      depth: Mk
                                    }
                                  }
                                }(qk, Ck, ck, jk);
                                ! function(kk, mk, Gk, Qk, hk) {
                                  const ck = kk.createLinearGradient(0, 0, 0, Gk);
                                  ck.addColorStop(0, "#23262d"), ck.addColorStop(1, "#16181c"), kk.globalCompositeOperation = "source-over", kk.globalAlpha = 1, kk.fillStyle = ck, kk.fillRect(0, 0, mk, Gk);
                                  const xk = (mk, Gk) => {
                                      const hk = Qk(mk[0], mk[1], mk[2]),
                                        ck = Qk(Gk[0], Gk[1], Gk[2]);
                                      hk && ck && (kk.beginPath(), kk.moveTo(hk.x, hk.y), kk.lineTo(ck.x, ck.y), kk.stroke())
                                    },
                                    Hk = Math.ceil(hk) + 1,
                                    Jk = yh[1];
                                  kk.lineWidth = 1, kk.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let dk = -Hk; dk <= Hk; dk++) xk([dk + .5, Jk, .5 - Hk], [dk + .5, Jk, Hk + .5]), xk([.5 - Hk, Jk, dk + .5], [Hk + .5, Jk, dk + .5]);
                                  kk.strokeStyle = "rgba(255, 255, 255, 0.28)", kk.setLineDash([4, 4]);
                                  for (const dk of fh)
                                    for (const kk of fh) {
                                      const mk = [0, 1, 2].filter((mk => dk[mk] !== kk[mk]));
                                      1 === mk.length && dk[mk[0]] < kk[mk[0]] && xk(dk, kk)
                                    }
                                  kk.setLineDash([])
                                }(mk, qk, Ck, Lk, jk);
                                const ik = dk.current,
                                  Ik = Qk.map((kk => ({
                                    particle: kk,
                                    at: Lk(kk.pos[0], kk.pos[1], kk.pos[2])
                                  }))).filter((kk => null !== kk.at)).sort(((kk, mk) => mk.at.depth - kk.at.depth));
                                mk.imageSmoothingEnabled = !1;
                                for (const kk of function(kk) {
                                    switch (kk) {
                                      case vQ.e.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case vQ.e.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case vQ.e.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case vQ.e.MultiplyAdd:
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
                                  }(Rk.blendMode)) {
                                  mk.globalCompositeOperation = kk.operation;
                                  for (const {
                                      particle: Qk,
                                      at: hk
                                    }
                                    of Ik) {
                                    const [ck, xk, Hk, Jk] = KQ(Qk), dk = Math.max(1, Qk.size * hk.scale);
                                    mk.globalAlpha = kk.usesAlpha ? Math.min(1, Math.max(0, Jk)) : 1, ik ? mk.drawImage(Gk.get(ik, ck, xk, Hk), hk.x - dk / 2, hk.y - dk / 2, dk, dk) : (mk.fillStyle = `rgb(${255*ck}, ${255*xk}, ${255*Hk})`, mk.fillRect(hk.x - dk / 2, hk.y - dk / 2, dk, dk))
                                  }
                                }
                                mk.globalCompositeOperation = "source-over", mk.globalAlpha = 1
                              };
                              ek = requestAnimationFrame(lk);
                              const pk = new IntersectionObserver((kk => {
                                let [mk] = kk;
                                Xk = mk.isIntersecting
                              }));
                              pk.observe(kk);
                              const qk = mk => {
                                  Uk = mk.clientX, kk.setPointerCapture(mk.pointerId)
                                },
                                Ck = kk => {
                                  null !== Uk && (ck += .01 * (kk.clientX - Uk), Uk = kk.clientX)
                                },
                                Rk = () => {
                                  Uk = null
                                };
                              return kk.addEventListener("pointerdown", qk), kk.addEventListener("pointermove", Ck), kk.addEventListener("pointerup", Rk), kk.addEventListener("pointercancel", Rk), () => {
                                cancelAnimationFrame(ek), pk.disconnect(), Zk.current = null, kk.removeEventListener("pointerdown", qk), kk.removeEventListener("pointermove", Ck), kk.removeEventListener("pointerup", Rk), kk.removeEventListener("pointercancel", Rk)
                              }
                            }), []), (0, ek.jsx)("canvas", {
                              ref: xk,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${mk.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const kc = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            mc = [{
                              mode: vQ.e.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: vQ.e.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: vQ.e.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: vQ.e.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: vQ.e.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            Gc = (0, Qk.forwardRef)((function(kk, mk) {
                              var Gk, hk;
                              let {
                                textures: xk
                              } = kk;
                              const Hk = (0, dh.e)(),
                                Jk = (0, Qk.useRef)(null),
                                [dk, Zk] = (0, Qk.useState)(uQ),
                                [jk, Mk] = (0, Qk.useState)("example"),
                                [nk, Xk] = (0, Qk.useState)(0),
                                [gk, lk] = (0, Qk.useState)(!1),
                                qk = kk => {
                                  const mk = "example" === kk ? uQ : SQ(kk);
                                  mk && (Zk(mk), Mk(kk))
                                };
                              (0, Qk.useImperativeHandle)(mk, (() => ({
                                preview: kk => {
                                  var mk;
                                  qk(kk), null === (mk = Jk.current) || void 0 === mk || mk.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const Ck = kk => {
                                  Zk({
                                    ...dk,
                                    ...kk
                                  }), Mk(null)
                                },
                                Rk = function(kk, mk) {
                                  if (null !== mk) return `${WQ}    presetId: "${mk}",\n${VQ}\n})`;
                                  const Gk = kk.velocityGradients.map((kk => `        {\n            timeFraction: ${tQ(kk.timeFraction)},\n            factor: ${tQ(kk.factor)},\n            factor2: ${tQ(kk.factor2)},\n        },`)),
                                    Qk = [`    dir1: ${BQ(kk.dir1)},`, `    dir2: ${BQ(kk.dir2)},`, VQ, `    texture: "${kk.texture}",`, `    minLifeTime: ${tQ(kk.minLifeTime)},`, `    maxLifeTime: ${tQ(kk.maxLifeTime)},`, `    minEmitPower: ${tQ(kk.minEmitPower)},`, `    maxEmitPower: ${tQ(kk.maxEmitPower)},`, `    minSize: ${tQ(kk.minSize)},`, `    maxSize: ${tQ(kk.maxSize)},`, `    manualEmitCount: ${tQ(kk.manualEmitCount)},`, `    gravity: ${BQ(kk.gravity)},`, `    colorGradients: ${NQ(kk.colorGradients,"    ")},`, `    velocityGradients: ${Gk.length>0?`[\n${Gk.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${tQ(kk.blendMode)},`];
                                  return void 0 !== kk.hideDist && Qk.push(`    hideDist: ${tQ(kk.hideDist)},`), `${WQ}${Qk.join("\n")}\n})`
                                }(dk, null === jk || "example" === jk ? null : jk),
                                Pk = xk.includes(dk.texture) ? xk : [...xk, dk.texture];
                              return (0, ek.jsxs)("section", {
                                ref: Jk,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, ek.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, ek.jsxs)("div", {
                                    children: [(0, ek.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, ek.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, ek.jsx)(pk, {
                                    text: Rk,
                                    label: "Copy code"
                                  })]
                                }), (0, ek.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, ek.jsx)("button", {
                                    type: "button",
                                    className: ck()("DocsVariantChip", {
                                      Active: "example" === jk
                                    }),
                                    onClick: () => {
                                      qk("example")
                                    },
                                    children: "Example"
                                  }), kc.filter((kk => null !== SQ(kk))).map((kk => (0, ek.jsx)("button", {
                                    type: "button",
                                    className: ck()("DocsVariantChip", {
                                      Active: jk === kk
                                    }),
                                    onClick: () => {
                                      qk(kk)
                                    },
                                    children: kk
                                  }, kk))), (0, ek.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== jk && void 0 !== jk ? jk : "custom",
                                    "aria-label": "Preset",
                                    onChange: kk => {
                                      qk(kk.target.value)
                                    },
                                    children: [(0, ek.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === jk && (0, ek.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), TQ.c.map((kk => (0, ek.jsx)("option", {
                                      value: kk,
                                      children: kk
                                    }, kk)))]
                                  })]
                                }), (0, ek.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, ek.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, ek.jsx)(sh, {
                                      opts: dk,
                                      textureUrl: null !== (Gk = null === Hk || void 0 === Hk ? void 0 : Hk.getParticleTextureUrl(dk.texture)) && void 0 !== Gk ? Gk : null,
                                      burst: nk,
                                      paused: gk
                                    }), (0, ek.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, ek.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          Xk(nk + 1)
                                        },
                                        children: [(0, ek.jsx)(Uk, {
                                          name: "replay"
                                        }), (0, ek.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, ek.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": gk,
                                        onClick: () => {
                                          lk(!gk)
                                        },
                                        children: [(0, ek.jsx)(Uk, {
                                          name: gk ? "play" : "pause"
                                        }), (0, ek.jsx)("span", {
                                          children: gk ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, ek.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, ek.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, ek.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, ek.jsx)("span", {
                                          children: "Texture"
                                        }), (0, ek.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: dk.texture
                                        })]
                                      }), (0, ek.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: Pk.map((kk => {
                                          var mk;
                                          const Gk = null !== (mk = null === Hk || void 0 === Hk ? void 0 : Hk.getParticleTextureUrl(kk)) && void 0 !== mk ? mk : null;
                                          return (0, ek.jsx)("button", {
                                            type: "button",
                                            className: ck()("DocsParticleTexture", {
                                              Active: dk.texture === kk
                                            }),
                                            title: kk,
                                            "aria-label": kk,
                                            "aria-pressed": dk.texture === kk,
                                            onClick: () => {
                                              Ck({
                                                texture: kk
                                              })
                                            },
                                            children: Gk ? (0, ek.jsx)("img", {
                                              src: Gk,
                                              alt: ""
                                            }) : (0, ek.jsx)(Uk, {
                                              name: "image"
                                            })
                                          }, kk)
                                        }))
                                      })]
                                    }), (0, ek.jsx)(zh, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: dk.manualEmitCount,
                                      onChange: kk => {
                                        Ck({
                                          manualEmitCount: kk
                                        })
                                      }
                                    }), (0, ek.jsx)(Vh, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: dk.minLifeTime,
                                      high: dk.maxLifeTime,
                                      onChange: (kk, mk) => {
                                        Ck({
                                          minLifeTime: kk,
                                          maxLifeTime: mk
                                        })
                                      }
                                    }), (0, ek.jsx)(Vh, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: dk.minEmitPower,
                                      high: dk.maxEmitPower,
                                      onChange: (kk, mk) => {
                                        Ck({
                                          minEmitPower: kk,
                                          maxEmitPower: mk
                                        })
                                      }
                                    }), (0, ek.jsx)(Vh, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: dk.minSize,
                                      high: dk.maxSize,
                                      onChange: (kk, mk) => {
                                        Ck({
                                          minSize: kk,
                                          maxSize: mk
                                        })
                                      }
                                    }), (0, ek.jsx)(zh, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (hk = dk.gravity[1]) && void 0 !== hk ? hk : 0,
                                      onChange: kk => {
                                        var mk, Gk;
                                        Ck({
                                          gravity: [null !== (mk = dk.gravity[0]) && void 0 !== mk ? mk : 0, kk, null !== (Gk = dk.gravity[2]) && void 0 !== Gk ? Gk : 0]
                                        })
                                      }
                                    }), (0, ek.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, ek.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, ek.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, ek.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: dk.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: kk => {
                                          Ck({
                                            blendMode: Number(kk.target.value)
                                          })
                                        },
                                        children: mc.map((kk => {
                                          let {
                                            mode: mk,
                                            label: Gk
                                          } = kk;
                                          return (0, ek.jsx)("option", {
                                            value: mk,
                                            children: Gk
                                          }, mk)
                                        }))
                                      })]
                                    }), (0, ek.jsx)(Ah, {
                                      opts: dk,
                                      onChange: kk => {
                                        Ck({
                                          colorGradients: kk
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, ek.jsx)(uk, {
                                  code: Rk,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var Qc = Gk(7827),
                            hc = Gk(2548);

                          function cc(kk, mk) {
                            return kk ? Qc.d.includes(mk) ? kk.getIngameIconUrl(mk) : kk.getItemIconUrl(mk) : null
                          }

                          function xc(kk) {
                            var mk, Gk, Qk;
                            let {
                              part: hk,
                              assets: xk
                            } = kk;
                            const Hk = cc(xk, hk.icon),
                              Jk = null !== (mk = null === (Gk = hk.style) || void 0 === Gk ? void 0 : Gk.fontSize) && void 0 !== mk ? mk : "1.8em",
                              dk = (0, TG.tc)(hk.style);
                            return (0, ek.jsxs)("span", {
                              className: ck()("DocsBloxdTextIcon", {
                                Missing: !Hk
                              }),
                              style: {
                                width: Jk,
                                height: Jk,
                                opacity: null === (Qk = hk.style) || void 0 === Qk ? void 0 : Qk.opacity
                              },
                              title: Hk ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [Hk && dk && (0, ek.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: dk,
                                  maskImage: `url("${Hk}")`,
                                  WebkitMaskImage: `url("${Hk}")`
                                }
                              }), Hk ? (0, ek.jsx)("img", {
                                src: Hk,
                                alt: "",
                                className: ck()({
                                  Tinted: dk
                                })
                              }) : (0, ek.jsx)(Uk, {
                                name: "image"
                              })]
                            })
                          }

                          function Hc(kk) {
                            let {
                              parts: mk,
                              className: Gk
                            } = kk;
                            const Qk = (0, dh.e)(),
                              hk = [];
                            let xk = [];
                            const Hk = kk => {
                              xk.length > 0 && (hk.push((0, ek.jsx)(hc.d, {
                                text: xk
                              }, `run-${kk}`)), xk = [])
                            };
                            return mk.forEach(((kk, mk) => {
                              "icon" !== aG(kk) || SG(kk.icon) ? xk.push(kk) : (Hk(mk), hk.push((0, ek.jsx)(xc, {
                                part: kk,
                                assets: Qk
                              }, `icon-${mk}`)))
                            })), Hk(mk.length), (0, ek.jsx)("div", {
                              className: ck()("DocsStyledTextPreview", Gk),
                              children: hk
                            })
                          }
                          const Jc = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let dc = null;

                          function Zc(kk) {
                            if (dc ??= document.createElement("canvas").getContext("2d"), !dc) return "#000000";
                            dc.fillStyle = "#000000", dc.fillStyle = kk;
                            const mk = dc.fillStyle;
                            return mk.startsWith("#") ? mk : "#000000"
                          }

                          function jc(kk) {
                            let {
                              value: mk,
                              label: Gk,
                              onChange: Qk
                            } = kk;
                            return (0, ek.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, ek.jsx)("input", {
                                type: "color",
                                value: Zc(mk),
                                "aria-label": `${Gk} picker`,
                                onChange: kk => {
                                  Qk(kk.target.value)
                                }
                              }), (0, ek.jsx)("input", {
                                type: "text",
                                value: mk,
                                placeholder: "#ffb914 or gold",
                                "aria-label": Gk,
                                spellCheck: !1,
                                onChange: kk => {
                                  Qk(kk.target.value)
                                }
                              })]
                            })
                          }

                          function Mc(kk) {
                            let {
                              value: mk,
                              fontAwesomeIcons: Gk,
                              onChange: hk
                            } = kk;
                            const xk = (0, dh.e)(),
                              [Hk, Jk] = (0, Qk.useState)(SG(mk) ? "fontAwesome" : "bloxd"),
                              [dk, Zk] = (0, Qk.useState)(""),
                              jk = dk.trim().toLowerCase(),
                              Mk = "bloxd" === Hk ? Qc.d : Gk,
                              nk = jk ? Mk.filter((kk => kk.toLowerCase().includes(jk))) : Mk;
                            return (0, ek.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, ek.jsx)("input", {
                                type: "text",
                                value: mk,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: kk => {
                                  hk(kk.target.value)
                                }
                              }), (0, ek.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, ek.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((kk => (0, ek.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": Hk === kk,
                                    className: ck()("DocsVariantChip", {
                                      Active: Hk === kk
                                    }),
                                    onClick: () => {
                                      Jk(kk)
                                    },
                                    children: "bloxd" === kk ? `Bloxd icons (${Qc.d.length})` : `Font Awesome (${Gk.length})`
                                  }, kk))), (0, ek.jsx)("input", {
                                    type: "search",
                                    value: dk,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: kk => {
                                      Zk(kk.target.value)
                                    }
                                  })
                                ]
                              }), (0, ek.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [nk.map((kk => {
                                  const Gk = "bloxd" === Hk ? cc(xk, kk) : null;
                                  return (0, ek.jsx)("button", {
                                    type: "button",
                                    title: kk,
                                    "aria-label": kk,
                                    "aria-pressed": kk === mk,
                                    className: ck()("DocsIconPickerOption", {
                                      Active: kk === mk
                                    }),
                                    onClick: () => {
                                      hk(kk)
                                    },
                                    children: "fontAwesome" === Hk ? (0, ek.jsx)(MQ.c, {
                                      name: kk
                                    }) : Gk ? (0, ek.jsx)("img", {
                                      src: Gk,
                                      alt: ""
                                    }) : (0, ek.jsx)(Uk, {
                                      name: "image"
                                    })
                                  }, kk)
                                })), 0 === nk.length && (0, ek.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", dk, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function nc(kk) {
                            let {
                              property: mk,
                              value: Gk,
                              fontAwesomeIcons: Qk,
                              onChange: hk
                            } = kk;
                            const {
                              field: ck,
                              label: xk
                            } = mk, Hk = kk => "" !== kk || mk.isRequired ? kk : void 0;
                            switch (ck.kind) {
                              case "text":
                                return ck.multiline ? (0, ek.jsx)("textarea", {
                                  value: String(null !== Gk && void 0 !== Gk ? Gk : ""),
                                  rows: 2,
                                  "aria-label": xk,
                                  onChange: kk => {
                                    hk(kk.target.value)
                                  }
                                }) : (0, ek.jsx)("input", {
                                  type: "text",
                                  value: String(null !== Gk && void 0 !== Gk ? Gk : ""),
                                  "aria-label": xk,
                                  onChange: kk => {
                                    hk(Hk(kk.target.value))
                                  }
                                });
                              case "size":
                                return (0, ek.jsx)("input", {
                                  type: "text",
                                  value: String(null !== Gk && void 0 !== Gk ? Gk : ""),
                                  placeholder: mk.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": xk,
                                  spellCheck: !1,
                                  onChange: kk => {
                                    hk(Hk(kk.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, ek.jsx)(jc, {
                                  value: String(null !== Gk && void 0 !== Gk ? Gk : ""),
                                  label: xk,
                                  onChange: kk => {
                                    hk(Hk(kk))
                                  }
                                });
                              case "colours": {
                                const kk = Array.isArray(Gk) ? Gk : [],
                                  mk = kk => {
                                    hk(kk.length > 0 ? kk : void 0)
                                  };
                                return (0, ek.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [kk.map(((Gk, Qk) => (0, ek.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, ek.jsx)(jc, {
                                      value: Gk,
                                      label: `${xk} ${Qk+1}`,
                                      onChange: Gk => {
                                        mk(kk.map(((kk, mk) => mk === Qk ? Gk : kk)))
                                      }
                                    }), (0, ek.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${Qk+1}`,
                                      onClick: () => {
                                        mk(kk.filter(((kk, mk) => mk !== Qk)))
                                      },
                                      children: (0, ek.jsx)(Uk, {
                                        name: "cross"
                                      })
                                    })]
                                  }, Qk))), (0, ek.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var Gk;
                                      mk([...kk, null !== (Gk = kk.at(-1)) && void 0 !== Gk ? Gk : "#ffffff"])
                                    },
                                    children: [(0, ek.jsx)(Uk, {
                                      name: "plus"
                                    }), 0 === kk.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var Jk;
                                const kk = "number" === typeof Gk ? Gk : Number(null !== (Jk = mk.defaultText) && void 0 !== Jk ? Jk : 0);
                                return (0, ek.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, ek.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: kk,
                                    "aria-label": xk,
                                    onChange: kk => {
                                      hk(Number(kk.target.value))
                                    }
                                  }), (0, ek.jsx)("output", {
                                    children: kk.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, ek.jsxs)("select", {
                                  value: String(null !== Gk && void 0 !== Gk ? Gk : ""),
                                  "aria-label": xk,
                                  onChange: kk => {
                                    hk(Hk(kk.target.value))
                                  },
                                  children: [!mk.isRequired && (0, ek.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", mk.defaultText, ")"]
                                  }), ck.options.map((kk => (0, ek.jsx)("option", {
                                    value: kk,
                                    children: kk
                                  }, kk)))]
                                });
                              case "icon":
                                return (0, ek.jsx)(Mc, {
                                  value: String(null !== Gk && void 0 !== Gk ? Gk : ""),
                                  fontAwesomeIcons: Qk,
                                  onChange: hk
                                })
                            }
                          }

                          function ec(kk) {
                            let mk;
                            try {
                              mk = JSON.parse(kk)
                            } catch (Gk) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${Gk.message}`
                              }
                            }
                            return AG(mk) ? {
                              part: mk,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function Xc(kk) {
                            let {
                              parts: mk,
                              index: Gk,
                              fontAwesomeIcons: hk,
                              onChange: ck,
                              qE: xk,
                              onClose: Hk
                            } = kk;
                            const Jk = (0, Qk.useContext)(xG),
                              Zk = (0, Qk.useRef)(null),
                              jk = mk[Gk],
                              Mk = aG(jk),
                              [nk, Xk] = (0, Qk.useState)((() => JSON.stringify(jk, null, 2))),
                              gk = (0, Qk.useMemo)((() => "other" === Mk ? ec(nk).error : null), [Mk, nk]);
                            (0, Qk.useEffect)((() => {
                              var kk;
                              null === (kk = Zk.current) || void 0 === kk || kk.focus()
                            }), []);
                            const lk = (0, ek.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: kk => {
                                kk.target === kk.currentTarget && Hk()
                              },
                              children: (0, ek.jsxs)("div", {
                                ref: Zk,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${Gk+1}: ${uG[Mk]}`,
                                tabIndex: -1,
                                onKeyDown: kk => {
                                  "Escape" === kk.key ? (kk.stopPropagation(), Hk()) : "Tab" === kk.key && Zk.current && function(kk, mk) {
                                    const Gk = Array.from(kk.querySelectorAll(QG.d)),
                                      Qk = Gk[0],
                                      hk = Gk.at(-1);
                                    if (!Qk || !hk) return;
                                    const ck = document.activeElement;
                                    !mk.shiftKey || ck !== Qk && ck !== kk ? mk.shiftKey || ck !== hk || (mk.preventDefault(), Qk.focus()) : (mk.preventDefault(), hk.focus())
                                  }(Zk.current, kk)
                                },
                                children: [(0, ek.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, ek.jsxs)("div", {
                                    children: [(0, ek.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", Gk + 1]
                                    }), (0, ek.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: uG[Mk]
                                    })]
                                  }), (0, ek.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: Hk,
                                    children: (0, ek.jsx)(Uk, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, ek.jsx)(Hc, {
                                  parts: mk,
                                  className: "DocsTextDialogPreview"
                                }), (0, ek.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === Mk ? (0, ek.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, ek.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, ek.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: nk,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: kk => {
                                        Xk(kk.target.value);
                                        const mk = ec(kk.target.value);
                                        null !== mk.part && ck(mk.part)
                                      }
                                    }), gk && (0, ek.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: gk
                                    })]
                                  }) : EG[Mk].map((kk => {
                                    const mk = OG(jk, kk.path),
                                      Gk = kk.isRequired ? JSON.stringify(bG(jk, kk.path)) === JSON.stringify(jk) : void 0 === mk;
                                    return (0, ek.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, ek.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, ek.jsx)("span", {
                                          children: kk.label
                                        }), (0, ek.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: Gk,
                                          "aria-label": `Reset ${kk.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            ck(bG(jk, kk.path))
                                          },
                                          children: [(0, ek.jsx)(Uk, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, ek.jsx)(nc, {
                                        property: kk,
                                        value: mk,
                                        fontAwesomeIcons: hk,
                                        onChange: mk => {
                                          ck(KG(jk, kk.path, mk))
                                        }
                                      }), !kk.isRequired && (0, ek.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", kk.defaultText]
                                      })]
                                    }, kk.path.join("."))
                                  }))
                                }), (0, ek.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, ek.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: xk,
                                    children: [(0, ek.jsx)(Uk, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, ek.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: Hk,
                                    children: "Done"
                                  })]
                                }), (0, ek.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: Jc.map((kk => (0, ek.jsx)("option", {
                                    value: kk
                                  }, kk)))
                                })]
                              })
                            });
                            return Jk ? (0, dk.createPortal)(lk, Jk) : lk
                          }
                          const Uc = [{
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
                            gc = Object.keys(DG);

                          function lc(kk) {
                            let {
                              fontAwesomeIcons: mk
                            } = kk;
                            const [Gk, hk] = (0, Qk.useState)(Uc[0].parts), [xk, Hk] = (0, Qk.useState)((() => WG(Uc[0].parts))), [Jk, dk] = (0, Qk.useState)(null), [Zk, jk] = (0, Qk.useState)(!1), [Mk, nk] = (0, Qk.useState)(null), [Xk, gk] = (0, Qk.useState)(!1), [lk, pk] = (0, Qk.useState)(null), qk = (0, Qk.useRef)(null), Ck = WG(Gk);
                            (0, Qk.useLayoutEffect)((() => {
                              var kk;
                              if (!lk) return;
                              const mk = kk => {
                                  var mk;
                                  return null === (mk = qk.current) || void 0 === mk ? void 0 : mk.querySelector(`[data-focus-key="${kk}"]`)
                                },
                                Gk = mk(lk.key);
                              null === (kk = Gk && !Gk.disabled ? Gk : mk(lk.fallback)) || void 0 === kk || kk.focus(), pk(null)
                            }), [lk]);
                            const Rk = kk => {
                                hk(kk), Hk(WG(kk)), dk(null)
                              },
                              Pk = kk => {
                                Rk(Gk.filter(((mk, Gk) => Gk !== kk))), pk({
                                  key: `edit-${Math.min(kk,Gk.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              Lk = (kk, mk) => {
                                const Qk = [...Gk],
                                  [hk] = Qk.splice(kk, 1);
                                Qk.splice(kk + mk, 0, hk), Rk(Qk);
                                pk({
                                  key: `${mk<0?"up":"down"}-${kk+mk}`,
                                  fallback: `edit-${kk+mk}`
                                })
                              };
                            return (0, ek.jsxs)("section", {
                              ref: qk,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, ek.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, ek.jsxs)("div", {
                                  children: [(0, ek.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, ek.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, ek.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: Uc.map((kk => (0, ek.jsx)("button", {
                                  type: "button",
                                  className: ck()("DocsVariantChip", {
                                    Active: Ck === WG(kk.parts)
                                  }),
                                  onClick: () => {
                                    Rk(kk.parts)
                                  },
                                  children: kk.label
                                }, kk.label)))
                              }), (0, ek.jsx)(Hc, {
                                parts: Gk,
                                className: "DocsTextEditorPreview"
                              }), (0, ek.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, ek.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, ek.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, ek.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [Gk.map(((kk, mk) => {
                                      const Qk = aG(kk);
                                      return (0, ek.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, ek.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${mk}`,
                                          "aria-label": `Edit part ${mk+1}, ${uG[Qk]}`,
                                          onClick: () => {
                                            nk(mk)
                                          },
                                          children: [(0, ek.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: uG[Qk]
                                          }), (0, ek.jsx)(Hc, {
                                            parts: [kk],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== Qk && (0, ek.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: tG(kk)
                                          })]
                                        }), (0, ek.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, ek.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${mk+1} up`,
                                            "data-focus-key": `up-${mk}`,
                                            disabled: 0 === mk,
                                            onClick: () => {
                                              Lk(mk, -1)
                                            },
                                            children: (0, ek.jsx)(Uk, {
                                              name: "chevron-up"
                                            })
                                          }), (0, ek.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${mk+1} down`,
                                            "data-focus-key": `down-${mk}`,
                                            disabled: mk === Gk.length - 1,
                                            onClick: () => {
                                              Lk(mk, 1)
                                            },
                                            children: (0, ek.jsx)(Uk, {
                                              name: "chevron-down"
                                            })
                                          }), (0, ek.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${mk+1}`,
                                            onClick: () => {
                                              Pk(mk)
                                            },
                                            children: (0, ek.jsx)(Uk, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, mk)
                                    })), 0 === Gk.length && (0, ek.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, ek.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: kk => {
                                      "Escape" === kk.key && Xk && (kk.stopPropagation(), gk(!1), pk({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, ek.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": Xk,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        gk(!Xk)
                                      },
                                      children: [(0, ek.jsx)(Uk, {
                                        name: "plus"
                                      }), "Add a part", (0, ek.jsx)(Uk, {
                                        name: Xk ? "chevron-up" : "chevron-down"
                                      })]
                                    }), Xk && (0, ek.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: gc.map((kk => (0, ek.jsx)("li", {
                                        children: (0, ek.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (kk => {
                                              Rk([...Gk, DG[kk]]), gk(!1), nk(Gk.length)
                                            })(kk)
                                          },
                                          children: uG[kk]
                                        })
                                      }, kk)))
                                    })]
                                  })]
                                }), (0, ek.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, ek.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, ek.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": Zk,
                                      onClick: () => {
                                        jk(!Zk)
                                      },
                                      children: [(0, ek.jsx)(Uk, {
                                        name: Zk ? "check" : "pencil"
                                      }), Zk ? "Done" : "Edit"]
                                    })]
                                  }), Zk ? (0, ek.jsxs)(ek.Fragment, {
                                    children: [(0, ek.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: xk,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: kk => {
                                        Hk(kk.target.value);
                                        const mk = yG(kk.target.value);
                                        dk(mk.error), mk.parts && hk(mk.parts)
                                      }
                                    }), Jk && (0, ek.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: Jk
                                    })]
                                  }) : (0, ek.jsx)(uk, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${Ck})`
                                  })]
                                })]
                              }), null !== Mk && Mk < Gk.length && (0, ek.jsx)(Xc, {
                                parts: Gk,
                                index: Mk,
                                fontAwesomeIcons: mk,
                                onChange: kk => {
                                  ((kk, mk) => {
                                    Rk(Gk.map(((Gk, Qk) => Qk === kk ? mk : Gk)))
                                  })(Mk, kk)
                                },
                                qE: () => {
                                  Pk(Mk), nk(null)
                                },
                                onClose: () => {
                                  nk(null), pk({
                                    key: `edit-${Mk}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var pc = Gk(7842),
                            qc = Gk(7829),
                            Cc = Gk(7837),
                            oc = Gk(7844),
                            Rc = Gk(6769);
                          const Pc = 40,
                            Lc = 800,
                            ic = 150,
                            Ic = 8e3,
                            Tc = 2e3;

                          function vc(kk, mk) {
                            return 12 * Math.log2(mk / kk)
                          }

                          function Sc(kk, mk) {
                            return Math.round(kk * 2 ** (mk / 12) * 10) / 10
                          }

                          function uc(kk) {
                            return `${kk} ms`
                          }

                          function Dc(kk) {
                            return `${kk} st`
                          }
                          const ac = [{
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

                          function wc(kk) {
                            let {
                              synth: mk,
                              onChange: Gk
                            } = kk;
                            const Qk = (0, pc.k)(mk);
                            return (0, ek.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, ek.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, ek.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, ek.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, ek.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, ek.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, ek.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: pc.h.map((kk => (0, ek.jsx)("button", {
                                      type: "button",
                                      className: ck()("DocsVariantChip", {
                                        Active: mk.waveform === kk
                                      }),
                                      "aria-pressed": mk.waveform === kk,
                                      onClick: () => {
                                        Gk({
                                          waveform: kk
                                        })
                                      },
                                      children: kk
                                    }, kk)))
                                  })]
                                }), (0, ek.jsx)(zh, {
                                  label: "Pitch",
                                  min: 0,
                                  max: vc(Pc, Lc),
                                  step: .1,
                                  value: vc(Pc, mk.pitchHz),
                                  format: () => `${mk.pitchHz} Hz`,
                                  onChange: kk => {
                                    Gk({
                                      pitchHz: Sc(Pc, kk)
                                    })
                                  }
                                }), (0, ek.jsx)(zh, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: mk.syllableMs,
                                  format: uc,
                                  onChange: kk => {
                                    Gk({
                                      syllableMs: kk
                                    })
                                  }
                                }), (0, ek.jsx)(zh, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: mk.volume,
                                  onChange: kk => {
                                    Gk({
                                      volume: kk
                                    })
                                  }
                                })]
                              }), (0, ek.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, ek.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, ek.jsx)(zh, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: mk.durationMs,
                                  format: uc,
                                  onChange: kk => {
                                    Gk({
                                      durationMs: kk
                                    })
                                  }
                                }), (0, ek.jsx)(zh, {
                                  label: "Fade in",
                                  min: 0,
                                  max: Qk.durationMs,
                                  step: 1,
                                  value: Qk.attackMs,
                                  format: uc,
                                  onChange: kk => {
                                    Gk({
                                      attackMs: kk
                                    })
                                  }
                                }), (0, ek.jsx)(zh, {
                                  label: "Fade out",
                                  min: 0,
                                  max: Qk.durationMs - Qk.attackMs,
                                  step: 1,
                                  value: Qk.releaseMs,
                                  format: uc,
                                  onChange: kk => {
                                    Gk({
                                      releaseMs: kk
                                    })
                                  }
                                }), (0, ek.jsx)(zh, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: mk.glideSemitones,
                                  format: Dc,
                                  onChange: kk => {
                                    Gk({
                                      glideSemitones: kk
                                    })
                                  }
                                }), (0, ek.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, ek.jsx)(Rc.d, {
                                    checked: null !== mk.lowpassHz,
                                    onChange: kk => {
                                      Gk({
                                        lowpassHz: kk.target.checked ? Tc : null
                                      })
                                    }
                                  }), (0, ek.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== mk.lowpassHz && (0, ek.jsx)(zh, {
                                  label: "Filter",
                                  min: 0,
                                  max: vc(ic, Ic),
                                  step: .1,
                                  value: vc(ic, mk.lowpassHz),
                                  format: () => `${mk.lowpassHz} Hz`,
                                  onChange: kk => {
                                    Gk({
                                      lowpassHz: Sc(ic, kk)
                                    })
                                  }
                                })]
                              }), (0, ek.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, ek.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), ac.map((kk => {
                                  let {
                                    key: Qk,
                                    label: hk,
                                    max: ck
                                  } = kk;
                                  return (0, ek.jsx)(zh, {
                                    label: hk,
                                    min: 0,
                                    max: ck,
                                    step: .1,
                                    value: mk.intonation[Qk],
                                    format: Dc,
                                    onChange: kk => {
                                      Gk({
                                        intonation: {
                                          ...mk.intonation,
                                          [Qk]: kk
                                        }
                                      })
                                    }
                                  }, Qk)
                                }))]
                              })]
                            })
                          }
                          const Ec = Object.keys(pc.j),
                            Yc = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function Oc(kk) {
                            var mk;
                            const Gk = JSON.stringify((0, pc.k)(kk));
                            return null !== (mk = Ec.find((kk => JSON.stringify((0, pc.k)(pc.j[kk])) === Gk))) && void 0 !== mk ? mk : null
                          }

                          function Kc(kk) {
                            let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof kk || null === kk) return JSON.stringify(kk);
                            return `{\n${Object.entries(kk).map((kk=>{let[Gk,Qk]=kk;return`${mk}    ${Gk}: ${Kc(Qk,`${mk}    `)},`})).join("\n")}\n${mk}}`
                          }

                          function bc(kk, mk, Gk) {
                            const Qk = Oc(kk),
                              hk = [`    line: ${JSON.stringify(mk)},`];
                            return Gk && hk.push(`    speakerName: ${JSON.stringify(Gk)},`), hk.push("    voice,"), `const voice = ${Qk?JSON.stringify(Qk):Kc((0,pc.k)(kk))}\n\napi.setClientOption(playerId, "dialogue", {\n${hk.join("\n")}\n})`
                          }
                          const tc = 400,
                            Bc = 90;
                          let Nc = null;

                          function Wc(kk, mk, Gk) {
                            return Nc ??= new AudioContext, Nc.resume(), (0, oc.d)(Nc, Nc.destination, kk, mk, Gk, (() => {}))
                          }

                          function Vc() {
                            const [kk, mk] = (0, Qk.useState)(pc.j.regular), [Gk, hk] = (0, Qk.useState)(Yc[0]), [xk, Hk] = (0, Qk.useState)("Innkeeper"), [Jk, dk] = (0, Qk.useState)(0), Zk = Gh((kk => kk.volume)), jk = (0, Qk.useRef)(null), Mk = (0, Qk.useRef)(0), nk = (0, Qk.useRef)(0), Xk = () => {
                              var kk;
                              null === (kk = jk.current) || void 0 === kk || kk.call(jk), jk.current = null
                            };
                            (0, Qk.useEffect)((() => () => {
                              var kk;
                              null === (kk = jk.current) || void 0 === kk || kk.call(jk), window.clearTimeout(Mk.current)
                            }), []);
                            const gk = (0, Qk.useMemo)((() => ({
                                line: Gk,
                                speakerName: xk || void 0,
                                voice: kk
                              })), [Gk, xk, kk]),
                              lk = (0, Qk.useRef)(gk);
                            lk.current = gk;
                            const qk = Oc(kk),
                              Ck = kk => {
                                window.clearTimeout(Mk.current), Xk();
                                const {
                                  plan: mk,
                                  synth: Gk
                                } = (0, Cc.c)(kk);
                                Gk && (jk.current = Wc(Gk, mk.blips, Zk)), dk((kk => kk + 1))
                              },
                              Rk = bc(kk, Gk, xk);
                            return (0, ek.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, ek.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, ek.jsxs)("div", {
                                  children: [(0, ek.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, ek.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, ek.jsx)(pk, {
                                  text: Rk,
                                  label: "Copy code"
                                })]
                              }), (0, ek.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [Ec.map((kk => (0, ek.jsx)("button", {
                                  type: "button",
                                  className: ck()("DocsVariantChip", {
                                    Active: qk === kk
                                  }),
                                  "aria-pressed": qk === kk,
                                  onClick: () => {
                                    (kk => {
                                      const Gk = pc.j[kk];
                                      mk(Gk), Ck({
                                        ...gk,
                                        voice: Gk
                                      })
                                    })(kk)
                                  },
                                  children: kk
                                }, kk))), !qk && (0, ek.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, ek.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, ek.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, ek.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, ek.jsx)(qc.d, {
                                      display: gk
                                    }, Jk)
                                  }), (0, ek.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: kk => {
                                      kk.preventDefault(), Ck(gk)
                                    },
                                    children: [(0, ek.jsx)("input", {
                                      value: Gk,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: kk => {
                                        hk(kk.target.value)
                                      }
                                    }), (0, ek.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, ek.jsx)(Uk, {
                                        name: "play"
                                      }), (0, ek.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, ek.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: Yc.map((kk => (0, ek.jsx)("button", {
                                      type: "button",
                                      className: ck()("DocsVariantChip", {
                                        Active: Gk === kk
                                      }),
                                      onClick: () => {
                                        var mk;
                                        hk(mk = kk), Ck({
                                          ...gk,
                                          line: mk
                                        })
                                      },
                                      children: kk
                                    }, kk)))
                                  }), (0, ek.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, ek.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, ek.jsx)("input", {
                                      value: xk,
                                      placeholder: "No name",
                                      onChange: kk => {
                                        Hk(kk.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, ek.jsx)(wc, {
                                  synth: kk,
                                  onChange: Gk => {
                                    const Qk = {
                                      ...kk,
                                      ...Gk
                                    };
                                    mk(Qk);
                                    const hk = {
                                        ...gk,
                                        voice: Qk
                                      },
                                      ck = performance.now();
                                    if (ck - nk.current >= Bc) {
                                      nk.current = ck, Xk();
                                      const kk = (0, Cc.c)(hk).plan.blips[0];
                                      kk && (jk.current = Wc((0, pc.k)(Qk), [{
                                        ...kk,
                                        atMs: 0
                                      }], Zk))
                                    }
                                    window.clearTimeout(Mk.current), Mk.current = window.setTimeout((() => {
                                      Ck(lk.current)
                                    }), tc)
                                  }
                                })]
                              }), (0, ek.jsx)(uk, {
                                code: Rk,
                                lang: "ts"
                              })]
                            })
                          }
                          var zc = Gk(7858);
                          const Ac = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            yc = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            Fc = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${yc}`, "g"), zc.o],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, zc.o]
                            ];

                          function fc(kk) {
                            return `${kk.pageId}#${kk.anchor}`
                          }
                          let rc, sc, kx;

                          function mx(kk) {
                            const mk = (0, Dk.m)(kk),
                              Gk = new Set;
                            for (const [, , Qk] of mk.matchAll(Dk.f)) {
                              const kk = Qk.startsWith("#") ? um(Qk) : null,
                                mk = kk ? fc({
                                  pageId: kk.page.id,
                                  anchor: kk.anchor
                                }) : null;
                              null !== mk && (rc || (rc = new Set(Pm.flatMap((kk => Um(kk.layout) ? Tm(kk).sections.map((mk => fc({
                                pageId: kk.id,
                                anchor: mk.heading.anchor
                              }))) : [])))), rc).has(mk) && Gk.add(mk)
                            }
                            for (const [, , Qk] of mk.matchAll(Ac)) {
                              const kk = GG(Qk);
                              kk && Gk.add(fc(kk))
                            }
                            return Gk
                          }

                          function Gx(kk, mk) {
                            const Gk = new Set,
                              Qk = function(kk) {
                                return kk.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(kk);
                            for (const [, hk] of Qk.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) Gk.add(hk);
                            for (const [hk, ck] of Fc)
                              for (const [, kk] of(0, zc.g)(Qk, hk, ck)) mk.has(kk) && Gk.add(kk);
                            return Gk
                          }

                          function Qx(kk, mk, Gk, Qk) {
                            const hk = kk.get(mk);
                            hk ? !Qk && hk.some((kk => kk.pageId === Gk.pageId)) || hk.push(Gk) : kk.set(mk, [Gk])
                          }
                          const hx = /^[A-Za-z_$][\w$]*$/;

                          function cx(kk) {
                            return hx.test(kk.name) ? kk.name : "options"
                          }

                          function xx(kk, mk) {
                            const Gk = kk.params.map(cx).join(", ");
                            return mk ? `${kk.name} = (${Gk}) => {\n\t\n}` : `api.${kk.name}(${Gk})`
                          }

                          function Hx(kk) {
                            let {
                              method: mk,
                              isCallback: Gk
                            } = kk;
                            return (0, ek.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, ek.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [Gk ? (0, ek.jsxs)(ek.Fragment, {
                                  children: [(0, ek.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: mk.name
                                  }), (0, ek.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, ek.jsxs)(ek.Fragment, {
                                  children: [(0, ek.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, ek.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: mk.name
                                  }), (0, ek.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), mk.params.map(((kk, Gk) => (0, ek.jsxs)(Qk.Fragment, {
                                  children: [Gk > 0 && (0, ek.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, ek.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${mk.name}-${cx(kk)}`,
                                    children: kk.name
                                  })]
                                }, kk.name))), (0, ek.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: Gk ? ") => " : ")"
                                }), Gk && !mk.returns && (0, ek.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), mk.returns && mk.returns.type && (0, ek.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!Gk && (0, ek.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, ek.jsx)(gG, {
                                  type: mk.returns.type
                                })]
                              })]
                            })
                          }

                          function Jx(kk) {
                            let {
                              title: mk,
                              references: Gk
                            } = kk;
                            const hk = (0, Qk.useContext)(hG);
                            return (0, ek.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, ek.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: mk
                              }), Gk.map((kk => (0, ek.jsx)(xk.b, {
                                to: am(hk, im(kk.pageId), kk.anchor),
                                children: kk.label
                              }, `${kk.pageId}#${kk.anchor}`)))]
                            })
                          }

                          function dx(kk) {
                            var mk, Gk;
                            let {
                              pageId: Qk,
                              anchor: hk
                            } = kk;
                            const ck = fc({
                                pageId: Qk,
                                anchor: hk
                              }),
                              xk = null !== (mk = function() {
                                if (!kx) {
                                  kx = new Map;
                                  const Qk = new Set(Pm.filter((kk => "callbacks" === kk.layout)).flatMap((kk => Tm(kk).sections.map((kk => kk.heading.text)))));
                                  for (const hk of Pm)
                                    if (("article" === hk.layout || "snippets" === hk.layout) && "codeApi" === hk.section)
                                      for (const ck of (0, Dk.z)(Tm(hk)))
                                        for (const {
                                            code: xk
                                          }
                                          of(0, Dk.p)(ck.blocks))
                                          for (const Hk of Gx(xk, Qk)) {
                                            const Qk = mG().get(Hk);
                                            if (Qk) {
                                              var kk, mk, Gk;
                                              const xk = {
                                                pageId: hk.id,
                                                anchor: null !== (kk = null === (mk = ck.heading) || void 0 === mk ? void 0 : mk.anchor) && void 0 !== kk ? kk : "",
                                                label: null !== (Gk = hk.navTitle) && void 0 !== Gk ? Gk : hk.title
                                              };
                                              Qx(kx, fc(Qk), xk, !1)
                                            }
                                          }
                                }
                                return kx
                              }().get(ck)) && void 0 !== mk ? mk : [],
                              Hk = null !== (Gk = function() {
                                if (!sc) {
                                  sc = new Map;
                                  const kk = im("changelog");
                                  for (const mk of Tm(kk).sections) {
                                    const Gk = new Set(mk.blocks.flatMap((kk => [...mx(kk)])));
                                    for (const Qk of Gk) {
                                      const Gk = {
                                        pageId: kk.id,
                                        anchor: mk.heading.anchor,
                                        label: mk.heading.text
                                      };
                                      Qx(sc, Qk, Gk, !0)
                                    }
                                  }
                                }
                                return sc
                              }().get(ck)) && void 0 !== Gk ? Gk : [];
                            return 0 === xk.length && 0 === Hk.length ? null : (0, ek.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [xk.length > 0 && (0, ek.jsx)(Jx, {
                                title: "Used in",
                                references: xk
                              }), Hk.length > 0 && (0, ek.jsx)(Jx, {
                                title: "Changelog",
                                references: Hk
                              })]
                            })
                          }

                          function Zx(kk) {
                            let {
                              method: mk,
                              pageId: Gk,
                              anchor: Qk,
                              isCallback: hk
                            } = kk;
                            const ck = hk ? void 0 : fm().get(mk.name),
                              xk = mk.description.length > 0 || null === ck || void 0 === ck || !ck.description ? mk.description : (0, Dk.C)(ck.description);
                            return (0, ek.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, ek.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, ek.jsx)(mQ, {
                                  level: 2,
                                  text: mk.name,
                                  anchor: Qk,
                                  className: "DocsCardTitle"
                                }), (0, ek.jsx)(pk, {
                                  text: xx(mk, hk),
                                  label: hk ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, ek.jsx)(Hx, {
                                method: mk,
                                isCallback: hk
                              }), ck && null !== ck.deprecation && (0, ek.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, ek.jsx)("strong", {
                                  children: "Deprecated"
                                }), ck.deprecation && (0, ek.jsxs)(ek.Fragment, {
                                  children: [": ", (0, ek.jsx)(eG, {
                                    text: (Hk = ck.deprecation, (0, zc.s)(Hk, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, zc.m)("`\\w"), (kk => {
                                      let [mk] = kk;
                                      return mG().has(mk) ? `\`${mk}\`` : mk
                                    })))
                                  })]
                                })]
                              }), xk.length > 0 && (0, ek.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, ek.jsx)(cQ, {
                                  blocks: xk
                                })
                              }), mk.params.length > 0 && (0, ek.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, ek.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, ek.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: mk.params.map((kk => (0, ek.jsxs)("div", {
                                    id: `${mk.name}-${cx(kk)}`,
                                    className: "DocsParam",
                                    children: [(0, ek.jsxs)("dt", {
                                      children: [(0, ek.jsx)("code", {
                                        className: "DocsParamName",
                                        children: kk.name
                                      }), (0, ek.jsx)(gG, {
                                        type: kk.type
                                      })]
                                    }), kk.description && (0, ek.jsx)("dd", {
                                      children: (0, ek.jsx)(eG, {
                                        text: kk.description
                                      })
                                    })]
                                  }, kk.name)))
                                })]
                              }), mk.returns && (mk.returns.type || mk.returns.description.length > 0) && (0, ek.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, ek.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, ek.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [mk.returns.type && (0, ek.jsx)(gG, {
                                    type: mk.returns.type
                                  }), mk.returns.description.length > 0 && (0, ek.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, ek.jsx)(cQ, {
                                      blocks: mk.returns.description
                                    })
                                  })]
                                })]
                              }), (0, ek.jsx)(dx, {
                                pageId: Gk,
                                anchor: Qk
                              })]
                            });
                            var Hk
                          }

                          function jx(kk) {
                            var mk;
                            return null !== kk.defaultValue && "undefined" !== kk.defaultValue ? kk.defaultValue : null !== (mk = kk.example) && void 0 !== mk ? mk : "value"
                          }

                          function Mx(kk) {
                            let {
                              setting: mk,
                              pageId: Gk,
                              anchor: Qk,
                              setterSnippet: hk
                            } = kk;
                            const ck = null === mk.defaultValue ? null : dG(mk.defaultValue);
                            return (0, ek.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, ek.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, ek.jsx)(mQ, {
                                  level: 2,
                                  text: mk.name,
                                  anchor: Qk,
                                  className: "DocsCardTitle"
                                }), (0, ek.jsx)(pk, {
                                  text: hk(mk.name, jx(mk)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, ek.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, ek.jsxs)("div", {
                                  children: [(0, ek.jsx)("dt", {
                                    children: "Type"
                                  }), (0, ek.jsx)("dd", {
                                    children: (0, ek.jsx)(gG, {
                                      type: mk.type
                                    })
                                  })]
                                }), null !== mk.defaultValue && (0, ek.jsxs)("div", {
                                  children: [(0, ek.jsx)("dt", {
                                    children: "Default"
                                  }), (0, ek.jsx)("dd", {
                                    children: (0, ek.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [ck && (0, ek.jsx)(ZG, {
                                        colour: ck
                                      }), mk.defaultValue]
                                    })
                                  })]
                                }), null !== mk.example && (0, ek.jsxs)("div", {
                                  children: [(0, ek.jsx)("dt", {
                                    children: "Example"
                                  }), (0, ek.jsx)("dd", {
                                    children: (0, ek.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: mk.example
                                    })
                                  })]
                                })]
                              }), mk.description.length > 0 && (0, ek.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, ek.jsx)(cQ, {
                                  blocks: mk.description
                                })
                              }), (0, ek.jsx)(dx, {
                                pageId: Gk,
                                anchor: Qk
                              })]
                            })
                          }

                          function nx(kk) {
                            let {
                              section: mk
                            } = kk;
                            return (0, ek.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, ek.jsx)(mQ, {
                                level: 2,
                                text: mk.heading.text,
                                anchor: mk.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, ek.jsx)("div", {
                                className: "DocsProse",
                                children: (0, ek.jsx)(cQ, {
                                  blocks: mk.blocks
                                })
                              })]
                            })
                          }

                          function ex(kk) {
                            let {
                              section: mk
                            } = kk;
                            return (0, ek.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, ek.jsx)(mQ, {
                                level: mk.heading.level,
                                text: mk.heading.text,
                                anchor: mk.heading.anchor
                              }), (0, ek.jsx)(cQ, {
                                blocks: mk.blocks
                              })]
                            })
                          }
                          var Xx = Gk(2316);

                          function Ux(kk) {
                            let {
                              action: mk,
                              detail: Gk
                            } = kk;
                            return (0, ek.jsxs)("div", {
                              className: "DocsActionRow",
                              children: [mk, (0, ek.jsx)("span", {
                                className: "DocsActionDetail",
                                children: Gk
                              })]
                            })
                          }

                          function gx(kk) {
                            let {
                              label: mk,
                              fileName: Gk,
                              detail: Qk,
                              blob: hk
                            } = kk;
                            return (0, ek.jsx)(Ux, {
                              action: (0, ek.jsxs)("button", {
                                type: "button",
                                className: "DocsActionButton",
                                onClick: () => {
                                  (0, Xx.c)(hk(), Gk)
                                },
                                "aria-label": `Download ${Gk}`,
                                children: [(0, ek.jsx)(Uk, {
                                  name: "layers"
                                }), (0, ek.jsx)("span", {
                                  children: mk
                                })]
                              }),
                              detail: (0, ek.jsxs)(ek.Fragment, {
                                children: [(0, ek.jsx)("code", {
                                  className: "DocsInlineCode",
                                  children: Gk
                                }), Qk && (0, ek.jsx)("span", {
                                  children: Qk
                                })]
                              })
                            })
                          }

                          function lx(kk) {
                            let {
                              title: mk,
                              downloads: Gk
                            } = kk;
                            return (0, ek.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, ek.jsx)(mQ, {
                                level: 2,
                                text: mk,
                                anchor: (0, Dk.x)(mk)
                              }), Gk.map((kk => (0, ek.jsx)(gx, {
                                label: kk.name,
                                fileName: kk.fileName,
                                detail: kk.detail,
                                blob: kk.blob
                              }, kk.fileName)))]
                            })
                          }

                          function px() {
                            const [kk, mk] = (0, Qk.useState)(null), [hk, ck] = (0, Qk.useState)(!1);
                            return (0, Qk.useEffect)((() => {
                              let kk = !1;
                              return Gk.e(169).then((() => Gk(43027))).then((Gk => {
                                const Qk = Gk.getShaderKitDownloads();
                                kk || mk(Qk)
                              })).catch((mk => {
                                console.error("Could not load the shader pack downloads", mk), kk || ck(!0)
                              })), () => {
                                kk = !0
                              }
                            }), []), hk ? (0, ek.jsx)("p", {
                              className: "DocsEmpty",
                              children: "The downloads couldn't load. Reload the page to try again."
                            }) : kk ? (0, ek.jsxs)("div", {
                              className: "DocsSections Layout-article",
                              children: [(0, ek.jsx)(lx, {
                                title: "Packs",
                                downloads: kk.packs
                              }), (0, ek.jsx)(lx, {
                                title: "Presets",
                                downloads: kk.presets
                              }), (0, ek.jsx)(lx, {
                                title: "API files",
                                downloads: kk.apiFiles
                              })]
                            }) : (0, ek.jsx)("p", {
                              className: "DocsEmpty",
                              children: "Loading the downloads\u2026"
                            })
                          }
                          var qx = Gk(7863);

                          function Cx() {
                            return (0, ek.jsx)(Ux, {
                              action: (0, ek.jsxs)(xk.b, {
                                className: "DocsActionButton",
                                to: qx.W,
                                children: [(0, ek.jsx)(Uk, {
                                  name: "sparkle"
                                }), (0, ek.jsx)("span", {
                                  children: "Browse Shader Packs"
                                })]
                              }),
                              detail: "Try the packs other players have made."
                            })
                          }

                          function ox() {
                            const kk = Vk(),
                              mk = (0, dh.e)(),
                              [Gk, hk] = (0, Qk.useState)(Ch),
                              xk = (0, Qk.useMemo)((() => kk.map((kk => kk.name))), [kk]),
                              {
                                filter: Hk,
                                setFilter: Jk,
                                targetName: dk
                              } = qh(xk, zk),
                              Zk = Hk.trim().toLowerCase(),
                              jk = (0, Qk.useMemo)((() => Zk ? kk.filter((kk => [kk.name, kk.file, kk.blocks].some((kk => kk.toLowerCase().includes(Zk))))) : kk), [kk, Zk]);
                            return (0, ek.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [(0, ek.jsx)(gx, {
                                label: "Texture list",
                                fileName: "BLOCK_TEXTURES.md",
                                detail: "Every name below, its file and its blocks, as a table",
                                blob: () => new Blob([bk], {
                                  type: "text/markdown"
                                })
                              }), (0, ek.jsx)(jQ, {
                                className: "DocsFilterBar",
                                value: Hk,
                                placeholder: `Search ${kk.length} textures or the blocks using them\u2026`,
                                label: "Search textures",
                                onChange: kk => {
                                  Jk(kk), hk(Ch)
                                },
                                count: Zk ? {
                                  visible: jk.length,
                                  total: kk.length
                                } : null
                              }), (0, ek.jsx)("div", {
                                className: "DocsCatalogueGrid DocsTextureGrid",
                                children: jk.slice(0, Gk).map((kk => {
                                  var Gk;
                                  const Qk = null !== (Gk = null === mk || void 0 === mk ? void 0 : mk.getBlockTextureUrl(kk.file)) && void 0 !== Gk ? Gk : null;
                                  return (0, ek.jsxs)("div", {
                                    id: zk(kk.name),
                                    className: ck()("DocsCatalogueTile", {
                                      Linked: kk.name === dk
                                    }),
                                    children: [(0, ek.jsx)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: Qk && (0, ek.jsx)(Rh, {
                                        src: Qk
                                      })
                                    }), (0, ek.jsxs)("span", {
                                      className: "DocsCatalogueName",
                                      title: kk.name,
                                      children: [(0, ek.jsx)("span", {
                                        className: "DocsTexturePrefix",
                                        children: tk
                                      }), kk.name.slice(tk.length)]
                                    }), (0, ek.jsxs)("span", {
                                      className: "DocsTextureFile",
                                      children: [kk.file, kk.frames && ` (${kk.frames})`]
                                    }), kk.blocks && (0, ek.jsx)("span", {
                                      className: "DocsTextureBlocks",
                                      children: kk.blocks
                                    }), (0, ek.jsx)(pk, {
                                      text: kk.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, kk.name)
                                }))
                              }), jk.length > Gk && (0, ek.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  hk(jk.length)
                                },
                                children: ["Show all ", jk.length]
                              }), 0 === jk.length && (0, ek.jsx)("p", {
                                className: "DocsEmpty",
                                children: "No textures match."
                              })]
                            })
                          }

                          function Rx(kk) {
                            let {
                              section: mk,
                              query: Gk
                            } = kk;
                            const {
                              intro: Qk
                            } = hm(mk);
                            return (0, ek.jsxs)("section", {
                              className: "DocsWgslGroup",
                              children: [(0, ek.jsxs)("div", {
                                className: "DocsProse DocsArticleSection",
                                children: [(0, ek.jsx)(mQ, {
                                  level: mk.heading.level,
                                  text: mk.heading.text,
                                  anchor: mk.heading.anchor
                                }), (!Gk || cm("", Qk, Gk)) && (0, ek.jsx)(cQ, {
                                  blocks: Qk
                                })]
                              }), xm(mk, Gk).map((kk => (0, ek.jsxs)("article", {
                                className: "DocsCard DocsWgslCard",
                                children: [(0, ek.jsx)(mQ, {
                                  level: 3,
                                  text: kk.heading.text,
                                  anchor: kk.heading.anchor,
                                  className: "DocsCardTitle"
                                }), (0, ek.jsx)("div", {
                                  className: "DocsProse DocsCardBody",
                                  children: (0, ek.jsx)(cQ, {
                                    blocks: kk.blocks
                                  })
                                })]
                              }, kk.heading.anchor)))]
                            })
                          }
                          const Px = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections",
                            wgsl: "entries"
                          };

                          function Lx(kk) {
                            var mk, Gk;
                            return null !== (mk = null === (Gk = kk.cardKind) || void 0 === Gk ? void 0 : Gk.many) && void 0 !== mk ? mk : Px[kk.layout]
                          }

                          function ix(kk, mk, Gk) {
                            return "wgsl" !== kk.layout ? mk.length : mk.reduce(((kk, mk) => kk + xm(mk, Gk).length), 0)
                          }

                          function Ix(kk) {
                            let {
                              page: mk,
                              section: Gk,
                              query: Qk
                            } = kk;
                            if ("wgsl" === mk.layout) return (0, ek.jsx)(Rx, {
                              section: Gk,
                              query: Qk
                            });
                            if ("methods" === mk.layout || "callbacks" === mk.layout) return (0, ek.jsx)(Zx, {
                              method: XQ(Gk),
                              pageId: mk.id,
                              anchor: Gk.heading.anchor,
                              isCallback: "callbacks" === mk.layout
                            });
                            if ("settings" === mk.layout) {
                              const kk = function(kk) {
                                const mk = {
                                  name: kk.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const Qk of kk.blocks) {
                                  var Gk;
                                  if (eQ(Qk)) continue;
                                  const kk = "paragraph" === Qk.kind ? Qk.text.match(UQ) : null;
                                  if (!kk) {
                                    mk.description.push(Qk);
                                    continue
                                  }
                                  const hk = null !== (Gk = nQ(kk[2])) && void 0 !== Gk ? Gk : kk[2];
                                  "Type" === kk[1] ? mk.type = hk : "Default" === kk[1] ? mk.defaultValue = hk : "" !== hk && (mk.example = hk)
                                }
                                return mk.type ? mk : null
                              }(Gk);
                              if (kk) return (0, ek.jsx)(Mx, {
                                setting: kk,
                                pageId: mk.id,
                                anchor: Gk.heading.anchor,
                                setterSnippet: mk.setterSnippet
                              })
                            }
                            return "snippets" === mk.layout ? (0, ek.jsx)(nx, {
                              section: Gk
                            }) : "changelog" === mk.layout ? (0, ek.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, ek.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, ek.jsx)(mQ, {
                                  level: 2,
                                  text: Gk.heading.text,
                                  anchor: Gk.heading.anchor
                                })
                              }), (0, ek.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, ek.jsx)(cQ, {
                                  blocks: gQ(Gk.blocks)
                                })
                              })]
                            }) : mk.gallery ? (0, ek.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, ek.jsx)(mQ, {
                                level: Gk.heading.level,
                                text: Gk.heading.text,
                                anchor: Gk.heading.anchor
                              }), (0, ek.jsx)(gh, {
                                kind: mk.gallery,
                                content: Tm(mk),
                                blocks: Gk.blocks
                              })]
                            }) : (0, ek.jsx)(ex, {
                              section: Gk
                            })
                          }

                          function Tx(kk) {
                            var mk, Gk, hk;
                            let {
                              page: ck,
                              onTocChange: xk
                            } = kk;
                            const Hk = Tm(ck),
                              [Jk, dk] = (0, Qk.useState)(""),
                              Zk = "article" !== ck.layout,
                              jk = JQ(ck.gallery) ? ck.gallery : null,
                              Mk = null !== jk,
                              nk = Jk.trim().toLowerCase(),
                              Xk = (0, Qk.useRef)(null),
                              Uk = (0, Qk.useCallback)((kk => {
                                var mk;
                                null === (mk = Xk.current) || void 0 === mk || mk.preview(kk)
                              }), []),
                              gk = (0, Qk.useMemo)((() => {
                                if (!ck.hasParticlePlayground) return [];
                                const kk = CQ(Hk.intro).find((kk => "names" === kk.kind && !kk.names.some((kk => null !== SQ(kk.name)))));
                                return "names" === (null === kk || void 0 === kk ? void 0 : kk.kind) ? kk.names.map((kk => kk.name)) : []
                              }), [ck, Hk]),
                              lk = (0, Qk.useMemo)((() => {
                                if (!ck.hasTextPlayground) return [];
                                const kk = Hk.sections.flatMap((kk => kk.blocks.flatMap((kk => {
                                  var mk;
                                  return (null !== (mk = qQ(kk)) && void 0 !== mk ? mk : []).flatMap((kk => SG(kk.name) ? [kk.name] : []))
                                }))));
                                return [...new Set(kk)]
                              }), [ck, Hk]),
                              pk = (0, Qk.useMemo)((() => nk ? Hk.sections.filter((kk => cm(kk.heading.text, kk.blocks, nk))) : Hk.sections), [Hk, nk]),
                              qk = (0, Qk.useMemo)((() => function(kk, mk) {
                                let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
                                return kk.hasTextureCatalogue ? [] : "wgsl" === kk.layout ? mk.flatMap((kk => {
                                  const mk = xm(kk, Gk).map((kk => ({
                                    anchor: kk.heading.anchor,
                                    text: kk.heading.text,
                                    level: 3
                                  })));
                                  return [{
                                    anchor: kk.heading.anchor,
                                    text: kk.heading.text,
                                    level: 2
                                  }, ...mk]
                                })) : "article" !== kk.layout ? mk.map((kk => ({
                                  anchor: kk.heading.anchor,
                                  text: kk.heading.text,
                                  level: 2
                                }))) : mk.flatMap((kk => {
                                  const mk = kk.blocks.flatMap((kk => "heading" === kk.kind && 3 === kk.level ? [{
                                    anchor: kk.anchor,
                                    text: kk.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: kk.heading.anchor,
                                    text: kk.heading.text,
                                    level: 2
                                  }, ...mk]
                                }))
                              }(ck, pk, nk)), [ck, pk, nk]),
                              Ck = ix(ck, Hk.sections, ""),
                              Rk = null !== (mk = ck.childPageIds) && void 0 !== mk ? mk : ck.cardPageIds;
                            return (0, Qk.useEffect)((() => {
                              xk(qk)
                            }), [qk, xk]), (0, ek.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, ek.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, ek.jsxs)("h1", {
                                  className: "DocsPageTitle",
                                  children: [Hk.title || ck.title, ck.badge && (0, ek.jsx)(oG, {
                                    label: ck.badge.label,
                                    isTitle: !0
                                  })]
                                }), (0, ek.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: null !== (Gk = null === (hk = ck.badge) || void 0 === hk ? void 0 : hk.note) && void 0 !== Gk ? Gk : ck.summary
                                }), (0, ek.jsx)(Nh, {
                                  page: ck
                                }), Zk && (0, ek.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, ek.jsxs)("span", {
                                    children: [(0, ek.jsx)("strong", {
                                      children: Ck
                                    }), " ", Lx(ck)]
                                  })
                                })]
                              }), "" === ck.slug && (0, ek.jsx)(ph, {}), jk && (0, ek.jsx)(Ph, {
                                kind: jk
                              }, jk), ck.hasParticlePlayground && (0, ek.jsx)(Gc, {
                                ref: Xk,
                                textures: gk
                              }), !Mk && Hk.intro.length > 0 && (0, ek.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: ck.gallery ? (0, ek.jsx)(Zh.Provider, {
                                  value: ck.hasParticlePlayground ? Uk : null,
                                  children: (0, ek.jsx)(gh, {
                                    kind: ck.gallery,
                                    content: Hk,
                                    blocks: Hk.intro
                                  })
                                }) : (0, ek.jsx)(cQ, {
                                  blocks: gQ(Hk.intro)
                                })
                              }), ck.hasShaderPackBrowse && (0, ek.jsx)(Cx, {}), ck.hasTextPlayground && (0, ek.jsx)(lc, {
                                fontAwesomeIcons: lk
                              }), ck.hasVoicePlayground && (0, ek.jsx)(Vc, {}), Rk && (0, ek.jsx)(ph, {
                                cards: Rk.map((kk => ({
                                  pageId: kk
                                }))),
                                label: ck.title
                              }), ck.hasTextureCatalogue && (0, ek.jsx)(ox, {}), ck.hasShaderDownloads && (0, ek.jsx)(px, {}), Zk && (0, ek.jsx)(jQ, {
                                className: "DocsFilterBar",
                                value: Jk,
                                placeholder: `Filter ${Ck} ${Lx(ck)}\u2026`,
                                label: `Filter ${Lx(ck)}`,
                                onChange: dk,
                                count: nk ? {
                                  visible: ix(ck, pk, nk),
                                  total: Ck
                                } : null
                              }), !Mk && !ck.hasTextureCatalogue && (0, ek.jsxs)("div", {
                                className: `DocsSections Layout-${ck.layout}`,
                                children: [pk.map((kk => (0, ek.jsx)(Ix, {
                                  page: ck,
                                  section: kk,
                                  query: nk
                                }, kk.heading.anchor))), nk && 0 === pk.length && (0, ek.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", Lx(ck), " match \u201c", Jk, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const vx = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function Sx(kk) {
                            let {
                              entry: mk,
                              isActive: Gk,
                              onNavigate: Qk,
                              label: hk,
                              children: xk
                            } = kk;
                            return (0, ek.jsx)("a", {
                              href: `#${mk.anchor}`,
                              "aria-label": hk,
                              className: ck()(`Level${mk.level}`, {
                                Active: Gk
                              }),
                              "aria-current": Gk ? "location" : void 0,
                              onClick: kk => {
                                kk.preventDefault(), Qk(mk.anchor)
                              },
                              children: xk
                            })
                          }

                          function ux(kk) {
                            let {
                              toc: mk,
                              activeAnchor: Gk,
                              onNavigate: hk
                            } = kk;
                            const xk = Math.max(0, mk.findIndex((kk => kk.anchor === Gk))),
                              Hk = (0, Qk.useRef)(null),
                              Jk = (0, Qk.useRef)(!1);
                            (0, Qk.useEffect)((() => {
                              var kk, Gk;
                              const Qk = null === (kk = Hk.current) || void 0 === kk ? void 0 : kk.closest(".DocsToc"),
                                hk = null === (Gk = Hk.current) || void 0 === Gk ? void 0 : Gk.querySelector(".DocsTimelineNotch.Active");
                              if (!Qk || !hk) return;
                              let ck = 0;
                              if (xk === mk.length - 1) ck = Qk.scrollHeight;
                              else if (xk > 0) {
                                const kk = Qk.getBoundingClientRect(),
                                  mk = hk.getBoundingClientRect();
                                ck = Qk.scrollTop + mk.top + mk.height / 2 - (kk.top + Qk.clientHeight / 2)
                              }
                              Qk.scrollTo({
                                top: ck,
                                behavior: Jk.current ? "smooth" : "auto"
                              }), Jk.current = !0
                            }), [xk, mk.length]);
                            const dk = [];
                            return mk.forEach(((kk, mk) => {
                              var Gk, Qk, hk;
                              const ck = function(kk) {
                                  const mk = kk.trim().match(vx);
                                  return mk ? {
                                    day: mk[1],
                                    month: `${mk[2]} ${mk[3]}`
                                  } : null
                                }(kk.text),
                                xk = null !== (Gk = null === ck || void 0 === ck ? void 0 : ck.month) && void 0 !== Gk ? Gk : null;
                              null !== xk && (null === (Qk = dk.at(-1)) || void 0 === Qk ? void 0 : Qk.month) === xk || dk.push({
                                month: xk,
                                entries: []
                              }), dk.at(-1).entries.push({
                                entry: kk,
                                day: null !== (hk = null === ck || void 0 === ck ? void 0 : ck.day) && void 0 !== hk ? hk : null,
                                index: mk
                              })
                            })), (0, ek.jsx)("ol", {
                              ref: Hk,
                              className: "DocsTimeline",
                              children: dk.map((kk => {
                                let {
                                  month: mk,
                                  entries: Gk
                                } = kk;
                                return (0, ek.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [mk && (0, ek.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: mk
                                  }), (0, ek.jsx)("ol", {
                                    children: Gk.map((kk => {
                                      let {
                                        entry: mk,
                                        day: Gk,
                                        index: Qk
                                      } = kk;
                                      return (0, ek.jsx)("li", {
                                        className: ck()("DocsTimelineNotch", {
                                          Passed: Qk < xk,
                                          Active: Qk === xk
                                        }),
                                        children: (0, ek.jsx)(Sx, {
                                          entry: mk,
                                          isActive: Qk === xk,
                                          onNavigate: hk,
                                          label: mk.text,
                                          children: (0, ek.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== Gk && void 0 !== Gk ? Gk : mk.text
                                          })
                                        })
                                      }, mk.anchor)
                                    }))
                                  })]
                                }, Gk[0].entry.anchor)
                              }))
                            })
                          }

                          function Dx(kk) {
                            let {
                              isChangelog: mk,
                              toc: Gk,
                              activeAnchor: Qk,
                              onNavigate: hk
                            } = kk;
                            return 0 === Gk.length ? null : (0, ek.jsxs)(ek.Fragment, {
                              children: [(0, ek.jsx)("div", {
                                className: "DocsTocTitle",
                                children: mk ? "Updates" : "On this page"
                              }), mk ? (0, ek.jsx)(ux, {
                                toc: Gk,
                                activeAnchor: Qk,
                                onNavigate: hk
                              }) : (0, ek.jsx)("ul", {
                                children: Gk.map((kk => (0, ek.jsx)("li", {
                                  children: (0, ek.jsx)(Sx, {
                                    entry: kk,
                                    isActive: kk.anchor === Qk,
                                    onNavigate: hk,
                                    children: kk.text.replace(/`/g, "")
                                  })
                                }, kk.anchor)))
                              })]
                            })
                          }
                          const ax = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section",
                              wgsl: "Section"
                            },
                            wx = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            Ex = 20,
                            Yx = 10,
                            Ox = 40,
                            Kx = 120,
                            bx = new Map;

                          function tx(kk) {
                            if (kk.hasTextureCatalogue) return Vk().map((mk => ({
                              page: kk,
                              anchor: zk(mk.name),
                              title: mk.name,
                              kind: "Texture",
                              text: mk.blocks,
                              listedUnder: kk.title
                            })));
                            const mk = kk.gallery;
                            if (!mk) return [];
                            if (JQ(mk)) return function(kk) {
                              return ZQ(kk).entries.map((kk => kk.name))
                            }(mk).map((Gk => ({
                              page: kk,
                              anchor: RQ(mk, Gk),
                              title: Gk,
                              kind: wx[mk],
                              text: "",
                              listedUnder: kk.title
                            })));
                            const Gk = Tm(kk);
                            return (0, Dk.z)(Gk).flatMap((Qk => {
                              const hk = Qk.heading ? `${kk.title} \u203a ${Qk.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : kk.title;
                              return LQ(mk, Gk, Qk.blocks).flatMap((Gk => "names" !== Gk.kind ? [] : Gk.names.map((Qk => {
                                const ck = Gk.isSongs ? "Song" : wx[mk];
                                return {
                                  page: kk,
                                  anchor: Qk.anchor,
                                  title: Qk.name,
                                  kind: ck,
                                  text: "",
                                  listedUnder: hk
                                }
                              }))))
                            }))
                          }

                          function Bx(kk) {
                            return kk.filter((kk => "paragraph" === kk.kind)).map(Dk.m).join(" ").replace(/[`*]/g, "")
                          }

                          function Nx(kk) {
                            return Tm(kk).sections.flatMap((mk => hm(mk).cards.map((mk => {
                              var Gk, Qk;
                              return {
                                page: kk,
                                anchor: mk.heading.anchor,
                                title: mk.heading.text,
                                kind: null !== (Gk = null === (Qk = kk.cardKind) || void 0 === Qk ? void 0 : Qk.one) && void 0 !== Gk ? Gk : "Section",
                                text: Bx(mk.blocks)
                              }
                            }))))
                          }

                          function Wx(kk, mk, Gk) {
                            const Qk = kk.title.toLowerCase();
                            let hk = 0;
                            if (Qk === mk) hk = 100;
                            else if (Qk.startsWith(mk)) hk = 80;
                            else if (Qk.includes(mk)) hk = 60;
                            else if (Gk.every((kk => Qk.includes(kk)))) hk = 45;
                            else {
                              if (!kk.text.toLowerCase().includes(mk)) return 0;
                              hk = 20
                            }
                            return hk - Math.min(Qk.length / 10, 9) + ("Page" === kk.kind ? 8 : "Method" === kk.kind ? 3 : 0) - (kk.listedUnder ? Ex : 0)
                          }

                          function Vx(kk, mk) {
                            const Gk = kk.toLowerCase().indexOf(mk),
                              Qk = Math.max(0, Gk - Kx / 3);
                            return `${Qk>0?"\u2026":""}${kk.slice(Qk,Qk+Kx)}${Qk+Kx<kk.length?"\u2026":""}`
                          }

                          function zx(kk) {
                            let {
                              text: mk,
                              query: Gk
                            } = kk;
                            const Qk = Gk ? mk.toLowerCase().indexOf(Gk) : -1;
                            return -1 === Qk ? (0, ek.jsx)(ek.Fragment, {
                              children: mk
                            }) : (0, ek.jsxs)(ek.Fragment, {
                              children: [mk.slice(0, Qk), (0, ek.jsx)("mark", {
                                children: mk.slice(Qk, Qk + Gk.length)
                              }), mk.slice(Qk + Gk.length)]
                            })
                          }

                          function Ax(kk) {
                            let {
                              basePath: mk,
                              section: Gk,
                              onClose: hk
                            } = kk;
                            const xk = (0, Hk.q)(),
                              [Jk, dk] = (0, Qk.useState)(""),
                              [Zk, jk] = (0, Qk.useState)(0),
                              Mk = (0, Qk.useRef)(null),
                              nk = (0, Qk.useRef)(null),
                              Xk = Jk.trim().toLowerCase(),
                              gk = (0, Qk.useMemo)((() => {
                                const kk = function(kk) {
                                  let mk = bx.get(kk);
                                  mk || (mk = Pm.filter((mk => mk.section === kk)).flatMap((kk => {
                                    const mk = Tm(kk),
                                      Gk = {
                                        page: kk,
                                        anchor: "",
                                        title: kk.title,
                                        kind: "Page",
                                        text: kk.summary
                                      };
                                    if (kk.hasTextureCatalogue) return [Gk, ...tx(kk)];
                                    if ("wgsl" === kk.layout) return [Gk, ...mk.sections.map((mk => ({
                                      page: kk,
                                      anchor: mk.heading.anchor,
                                      title: mk.heading.text,
                                      kind: "Section",
                                      text: ""
                                    }))), ...Nx(kk)];
                                    const Qk = mk.sections.flatMap((mk => {
                                      const Gk = {
                                          page: kk,
                                          anchor: mk.heading.anchor,
                                          title: mk.heading.text.replace(/`/g, ""),
                                          kind: ax[kk.layout],
                                          text: Bx(mk.blocks)
                                        },
                                        Qk = mk.blocks.flatMap((mk => "article" === kk.layout && "heading" === mk.kind && 3 === mk.level ? [{
                                          page: kk,
                                          anchor: mk.anchor,
                                          title: mk.text.replace(/`/g, ""),
                                          kind: "Section",
                                          text: Gk.title
                                        }] : []));
                                      return [Gk, ...Qk]
                                    }));
                                    return [Gk, ...Qk, ...tx(kk)]
                                  })), bx.set(kk, mk));
                                  return mk
                                }(Gk);
                                if (!Xk) return kk.filter((kk => "Page" === kk.kind));
                                const mk = Xk.split(/\s+/);
                                let Qk = 0;
                                return kk.map((kk => ({
                                  entry: kk,
                                  score: Wx(kk, Xk, mk)
                                }))).filter((kk => kk.score > 0)).sort(((kk, mk) => mk.score - kk.score)).filter((kk => !kk.entry.listedUnder || (Qk++, Qk <= Yx))).slice(0, Ox).map((kk => kk.entry))
                              }), [Xk, Gk]);
                            (0, Qk.useEffect)((() => {
                              jk(0)
                            }), [Xk]), (0, Qk.useEffect)((() => {
                              const kk = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === kk || void 0 === kk || kk.focus()
                              }
                            }), []), (0, Qk.useEffect)((() => {
                              var kk, mk;
                              null === (kk = Mk.current) || void 0 === kk || null === (mk = kk.querySelector(".Active")) || void 0 === mk || mk.scrollIntoView({
                                block: "nearest"
                              })
                            }), [Zk]);
                            const lk = kk => {
                              xk(am(mk, kk.page, kk.anchor)), hk()
                            };
                            return (0, ek.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: kk => {
                                kk.target === kk.currentTarget && hk()
                              },
                              children: (0, ek.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: kk => {
                                  kk.target !== nk.current && kk.preventDefault()
                                },
                                onKeyDown: kk => {
                                  if ("Escape" === kk.key) hk();
                                  else if ("Tab" === kk.key) {
                                    var mk;
                                    kk.preventDefault(), null === (mk = nk.current) || void 0 === mk || mk.focus()
                                  }
                                },
                                children: [(0, ek.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, ek.jsx)(Uk, {
                                    name: "magnifying-glass"
                                  }), (0, ek.jsx)("input", {
                                    ref: nk,
                                    autoFocus: !0,
                                    value: Jk,
                                    placeholder: Kh[Gk].searchPlaceholder,
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": gk.length > 0 ? `DocsSearchResult-${Zk}` : void 0,
                                    onChange: kk => {
                                      dk(kk.target.value)
                                    },
                                    onKeyDown: kk => {
                                      if ("ArrowDown" === kk.key || "ArrowUp" === kk.key) {
                                        kk.preventDefault();
                                        const mk = "ArrowDown" === kk.key ? 1 : -1;
                                        jk((Zk + mk + gk.length) % Math.max(gk.length, 1))
                                      } else "Enter" === kk.key && gk[Zk] && lk(gk[Zk])
                                    }
                                  }), (0, ek.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, ek.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: Mk,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!Xk && (0, ek.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), gk.map(((kk, mk) => {
                                    var Gk;
                                    return (0, ek.jsxs)("li", {
                                      id: `DocsSearchResult-${mk}`,
                                      role: "option",
                                      "aria-selected": mk === Zk,
                                      className: ck()("DocsSearchResult", {
                                        Active: mk === Zk
                                      }),
                                      onMouseMove: () => {
                                        jk(mk)
                                      },
                                      onClick: () => {
                                        lk(kk)
                                      },
                                      children: [(0, ek.jsx)(Uk, {
                                        name: kk.page.icon
                                      }), (0, ek.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, ek.jsxs)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: [(0, ek.jsx)(zx, {
                                            text: kk.title,
                                            query: Xk
                                          }), "Page" === kk.kind && kk.page.badge && (0, ek.jsx)(oG, {
                                            label: kk.page.badge.label
                                          })]
                                        }), kk.text && (0, ek.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, ek.jsx)(zx, {
                                            text: Vx(kk.text, Xk),
                                            query: Xk
                                          })
                                        })]
                                      }), (0, ek.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === kk.kind ? "Page" : null !== (Gk = kk.listedUnder) && void 0 !== Gk ? Gk : `${kk.kind} \xb7 ${kk.page.title}`
                                      })]
                                    }, `${kk.page.id}#${kk.anchor}`)
                                  })), Xk && 0 === gk.length && (0, ek.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", Jk, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function yx(kk, mk) {
                            if (mk < 10) return `${kk.toFixed(1)}s`;
                            const Gk = Math.floor(kk);
                            return `${Math.floor(Gk/60)}:${String(Gk%60).padStart(2,"0")}`
                          }

                          function Fx() {
                            const kk = Gh((kk => kk.track)),
                              mk = Gh((kk => kk.volume)),
                              [Gk, hk] = (0, Qk.useState)(0),
                              xk = (0, Qk.useRef)(zQ);
                            if ((0, Qk.useEffect)((() => {
                                if (!kk) return;
                                if (hk(xh()), "playing" !== kk.status) return;
                                let mk = 0;
                                const Gk = () => {
                                  hk(xh()), mk = requestAnimationFrame(Gk)
                                };
                                return mk = requestAnimationFrame(Gk), () => {
                                  cancelAnimationFrame(mk)
                                }
                              }), [kk]), !kk) return null;
                            const Hk = "paused" !== kk.status,
                              Jk = Math.min(Gk, kk.duration);
                            return (0, ek.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, ek.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, ek.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": Hk ? `Pause ${kk.name}` : `Play ${kk.name}`,
                                  onClick: ch,
                                  children: (0, ek.jsx)(Uk, {
                                    name: Hk ? "pause" : "play"
                                  })
                                }), (0, ek.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, ek.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, ek.jsx)("code", {
                                      children: kk.name
                                    }), (0, ek.jsx)("span", {
                                      children: kk.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, ek.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, ek.jsx)("span", {
                                      children: yx(Jk, kk.duration)
                                    }), (0, ek.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: kk.duration || 1,
                                      step: .01,
                                      value: Jk,
                                      disabled: 0 === kk.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${yx(Jk,kk.duration)} of ${yx(kk.duration,kk.duration)}`,
                                      onChange: kk => {
                                        const mk = Number(kk.target.value);
                                        ! function(kk) {
                                          var mk;
                                          rQ = kk, null === (mk = FQ) || void 0 === mk || mk.seek(kk)
                                        }(mk), hk(mk)
                                      }
                                    }), (0, ek.jsx)("span", {
                                      children: kk.duration > 0 ? yx(kk.duration, kk.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, ek.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, ek.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === mk ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === mk ? Hh(xk.current) : (xk.current = mk, Hh(0))
                                    },
                                    children: (0, ek.jsx)(Uk, {
                                      name: "volume",
                                      className: ck()({
                                        Muted: 0 === mk
                                      })
                                    })
                                  }), (0, ek.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: mk,
                                    "aria-label": "Volume",
                                    onChange: kk => {
                                      Hh(Number(kk.target.value))
                                    }
                                  })]
                                }), (0, ek.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var mk;
                                    null === (mk = document.querySelector(`[data-docs-track="${CSS.escape(AQ(kk.name,kk.isSong))}"]`)) || void 0 === mk || mk.focus(), Jh()
                                  },
                                  children: (0, ek.jsx)(Uk, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var fx = Gk(39);
                          const rx = "docsTheme",
                            sx = window.matchMedia("(prefers-color-scheme: light)");

                          function kH(kk) {
                            let {
                              theme: mk,
                              onChange: Gk
                            } = kk;
                            const Qk = "dark" === mk ? "light" : "dark";
                            return (0, ek.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${Qk} theme`,
                              title: `Switch to ${Qk} theme`,
                              onClick: () => {
                                Gk(Qk)
                              },
                              children: (0, ek.jsx)(Uk, {
                                name: "dark" === mk ? "moon" : "sun"
                              })
                            })
                          }
                          const mH = "https://github.com/Bloxdy/code-api",
                            GH = "https://discord.gg/playbloxd",
                            QH = 180,
                            hH = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function cH(kk) {
                            let {
                              basePath: mk,
                              activePage: Gk,
                              embedded: Qk,
                              onNavigate: hk
                            } = kk;
                            return (0, ek.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: bh(Gk.section, Qk).map((kk => (0, ek.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, ek.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: kk.title
                                }), kk.links.map((kk => {
                                  var Qk;
                                  let {
                                    pageId: Hk,
                                    label: Jk
                                  } = kk;
                                  const dk = im(Hk);
                                  return (0, ek.jsxs)(xk.b, {
                                    to: am(mk, dk),
                                    className: ck()("DocsNavLink", {
                                      Active: dk.id === Gk.id
                                    }),
                                    "aria-current": dk.id === Gk.id ? "page" : void 0,
                                    onClick: hk,
                                    children: [(0, ek.jsx)(Uk, {
                                      name: dk.icon
                                    }), (0, ek.jsxs)("span", {
                                      children: [null !== (Qk = null !== Jk && void 0 !== Jk ? Jk : dk.navTitle) && void 0 !== Qk ? Qk : dk.title, dk.badge && (0, ek.jsx)(oG, {
                                        label: dk.badge.label
                                      })]
                                    })]
                                  }, dk.id)
                                }))]
                              }, kk.key)))
                            })
                          }

                          function xH(kk) {
                            let {
                              basePath: mk,
                              page: Gk
                            } = kk;
                            const Qk = (hk = Gk.section, Lm.filter((kk => kk.section === hk)).flatMap((kk => kk.pageIds)));
                            var hk;
                            const ck = Qk.indexOf(Gk.id),
                              Hk = ck > 0 ? im(Qk[ck - 1]) : null,
                              Jk = ck < Qk.length - 1 ? im(Qk[ck + 1]) : null;
                            return (0, ek.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [Hk ? (0, ek.jsxs)(xk.b, {
                                className: "DocsPagerLink Previous",
                                to: am(mk, Hk),
                                children: [(0, ek.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, ek.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: Hk.title
                                })]
                              }) : (0, ek.jsx)("span", {}), Jk && (0, ek.jsxs)(xk.b, {
                                className: "DocsPagerLink Next",
                                to: am(mk, Jk),
                                children: [(0, ek.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, ek.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: Jk.title
                                })]
                              })]
                            })
                          }

                          function HH(kk) {
                            let {
                              basePath: mk,
                              embedded: Gk = !1
                            } = kk;
                            const {
                              pageSlug: hk = "",
                              subPageSlug: dk
                            } = (0, Hk.v)(), Zk = (0, Hk.n)(), jk = (0, Hk.q)(), Mk = (nk = dk ? `${hk}/${dk}` : hk, Pm.find((kk => kk.slug === nk)));
                            var nk;
                            const [Xk, gk] = function() {
                              const [kk, mk] = (0, Qk.useState)((() => {
                                const kk = fx.j.getItem(rx);
                                return "dark" === kk || "light" === kk ? kk : null
                              })), [Gk, hk] = (0, Qk.useState)(sx.matches ? "light" : "dark");
                              return (0, Qk.useEffect)((() => {
                                const kk = () => {
                                  hk(sx.matches ? "light" : "dark")
                                };
                                return sx.addEventListener("change", kk), () => {
                                  sx.removeEventListener("change", kk)
                                }
                              }), []), [null !== kk && void 0 !== kk ? kk : Gk, kk => {
                                fx.j.setItem(rx, kk), mk(kk)
                              }]
                            }(), [lk, pk] = (0, Qk.useState)(null), [qk, Ck] = (0, Qk.useState)(!1), [Rk, Pk] = (0, Qk.useState)(!1), [Lk, ik] = (0, Qk.useState)([]), Ik = function(kk, mk) {
                              const [Gk, hk] = (0, Qk.useState)("");
                              return (0, Qk.useEffect)((() => {
                                if (!mk) return;
                                let Gk = 0;
                                const Qk = () => {
                                    var Qk, ck;
                                    Gk = 0;
                                    const xk = mk.getBoundingClientRect().top + QH;
                                    let Hk = null !== (Qk = null === (ck = kk[0]) || void 0 === ck ? void 0 : ck.anchor) && void 0 !== Qk ? Qk : "";
                                    for (const mk of kk) {
                                      const kk = document.getElementById(mk.anchor);
                                      kk && kk.getBoundingClientRect().top <= xk && (Hk = mk.anchor)
                                    }
                                    mk.scrollTop + mk.clientHeight >= mk.scrollHeight - 2 && mk.scrollTop > 0 && kk.length > 0 && (Hk = kk[kk.length - 1].anchor), hk(Hk)
                                  },
                                  ck = () => {
                                    Gk || (Gk = requestAnimationFrame(Qk))
                                  };
                                return Qk(), mk.addEventListener("scroll", ck, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(Gk), mk.removeEventListener("scroll", ck)
                                }
                              }), [kk, mk]), Gk
                            }(Lk, lk), Tk = "" === hk && Zk.hash ? function(kk) {
                              const mk = (0, Dk.w)(kk);
                              if (Sm(im("welcome"), mk)) return null;
                              const Gk = Object.hasOwn(Dm, mk) ? Dm[mk] : null;
                              if (Gk) return {
                                page: im(Gk.pageId),
                                anchor: Gk.anchor
                              };
                              const Qk = im("readme");
                              return Sm(Qk, mk) ? {
                                page: Qk,
                                anchor: mk
                              } : um(`#${mk}`)
                            }(Zk.hash) : null;
                            (0, Qk.useEffect)((() => (Jk.b.set({
                              musicOnFromPage: !1
                            }), () => {
                              Jk.b.set({
                                musicOnFromPage: !0
                              }), Jh()
                            })), []), (0, Qk.useEffect)((() => {
                              const kk = kk => {
                                const mk = kk.target;
                                if (mk.closest(".DocsTextDialog")) return;
                                const Gk = mk.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(mk.tagName);
                                "k" === kk.key && (kk.metaKey || kk.ctrlKey) || "/" === kk.key && !Gk ? (kk.preventDefault(), Pk(!0)) : "Escape" === kk.key && Ck(!1)
                              };
                              return window.addEventListener("keydown", kk), () => {
                                window.removeEventListener("keydown", kk)
                              }
                            }), []);
                            const vk = (0, Qk.useRef)(null);
                            (0, Qk.useLayoutEffect)((() => {
                              var kk, mk;
                              if (!lk) return;
                              const Gk = vk.current === Zk.pathname;
                              vk.current = Zk.pathname;
                              const Qk = (0, Dk.w)(Zk.hash),
                                hk = Qk ? document.getElementById(Qk) : null;
                              if (null === (kk = lk.querySelector(".DocsTargeted")) || void 0 === kk || kk.classList.remove("DocsTargeted"), null === hk || void 0 === hk || null === (mk = hk.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === mk || mk.classList.add("DocsTargeted"), hk) {
                                var ck;
                                const kk = hk.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (ck = hk.closest(".DocsChangelogEntry")) && void 0 !== ck ? ck : hk).scrollIntoView({
                                  block: kk ? "center" : "start",
                                  behavior: Gk ? "smooth" : "auto"
                                })
                              } else Gk || lk.scrollTo({
                                top: 0
                              })
                            }), [lk, Zk.pathname, Zk.hash, Zk.key]);
                            const Sk = (0, Qk.useCallback)((() => {
                                Ck(!1)
                              }), []),
                              uk = (0, Qk.useCallback)((kk => {
                                jk({
                                  hash: kk
                                })
                              }), [jk]);
                            if (Tk) return (0, ek.jsx)(Hk.d, {
                              replace: !0,
                              to: am(mk, Tk.page, Tk.anchor)
                            });
                            if (!Mk) return (0, ek.jsx)(Hk.d, {
                              replace: !0,
                              to: mk
                            });
                            const ak = Gk ? "div" : "main",
                              wk = Kh[Mk.section];
                            return (0, ek.jsx)(hG.Provider, {
                              value: mk,
                              children: (0, ek.jsx)(xG.Provider, {
                                value: lk,
                                children: (0, ek.jsxs)("div", {
                                  ref: pk,
                                  className: ck()("DocsSite", {
                                    Embedded: Gk,
                                    NavOpen: qk
                                  }),
                                  "data-theme": Xk,
                                  children: [(0, ek.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, ek.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": qk ? "Close menu" : "Open menu",
                                      "aria-expanded": qk,
                                      onClick: () => {
                                        Ck(!qk)
                                      },
                                      children: (0, ek.jsx)(Uk, {
                                        name: qk ? "cross" : "menu"
                                      })
                                    }), (0, ek.jsxs)(xk.b, {
                                      to: am(mk, im(wk.landingPageId)),
                                      className: "DocsBrand",
                                      children: [(0, ek.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, ek.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, ek.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: wk.name
                                      })]
                                    }), (0, ek.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        Pk(!0)
                                      },
                                      children: [(0, ek.jsx)(Uk, {
                                        name: "magnifying-glass"
                                      }), (0, ek.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, ek.jsxs)("kbd", {
                                        children: [hH ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, ek.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, ek.jsxs)("a", {
                                        href: GH,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, ek.jsx)(Uk, {
                                          name: "discord"
                                        }), (0, ek.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), "codeApi" === Mk.section && (0, ek.jsxs)("a", {
                                        href: mH,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, ek.jsx)(Uk, {
                                          name: "external-link"
                                        }), (0, ek.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !Gk && (0, ek.jsxs)(xk.b, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, ek.jsx)(Uk, {
                                          name: "play"
                                        }), (0, ek.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, ek.jsx)(kH, {
                                        theme: Xk,
                                        onChange: gk
                                      })]
                                    })]
                                  }), (0, ek.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, ek.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, ek.jsx)(cH, {
                                        basePath: mk,
                                        activePage: Mk,
                                        embedded: Gk,
                                        onNavigate: Sk
                                      })
                                    }), (0, ek.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: Sk
                                    }), (0, ek.jsxs)(ak, {
                                      className: "DocsMain",
                                      children: [(0, ek.jsx)(cG.Provider, {
                                        value: Mk.section,
                                        children: (0, ek.jsx)(Tx, {
                                          page: Mk,
                                          onTocChange: ik
                                        }, Mk.id)
                                      }), (0, ek.jsx)(xH, {
                                        basePath: mk,
                                        page: Mk
                                      })]
                                    }), (0, ek.jsx)("aside", {
                                      className: ck()("DocsToc", {
                                        Timeline: "changelog" === Mk.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, ek.jsx)(Dx, {
                                        isChangelog: "changelog" === Mk.layout,
                                        toc: Lk,
                                        activeAnchor: Ik,
                                        onNavigate: uk
                                      })
                                    })]
                                  }), (0, ek.jsx)(Fx, {}), Rk && (0, ek.jsx)(Ax, {
                                    basePath: mk,
                                    section: Mk.section,
                                    onClose: () => {
                                      Pk(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 7863: (kk, mk, Gk) => {
                          Gk.d(mk, {
                            $: () => dk,
                            B: () => Xk,
                            D: () => lk,
                            E: () => vk,
                            G: () => jk,
                            K: () => uk,
                            O: () => Uk,
                            S: () => bk,
                            V: () => Ok,
                            W: () => xk,
                            _: () => Kk,
                            d: () => Jk,
                            db: () => Hk,
                            eb: () => Ek,
                            f: () => pk,
                            h: () => Ik,
                            hb: () => Yk,
                            i: () => gk,
                            ib: () => qk,
                            jb: () => Sk,
                            l: () => nk,
                            p: () => Mk,
                            t: () => Dk,
                            u: () => ek,
                            w: () => ak,
                            x: () => tk
                          });
                          var Qk = Gk(7872),
                            hk = Gk(730),
                            ck = Gk(6992);
                          const xk = "/shader-packs",
                            Hk = `${xk}/publish`,
                            Jk = "/docs/shaders";

                          function dk(kk) {
                            return `${xk}/${encodeURIComponent(kk)}`
                          }
                          let Zk = null;

                          function jk(kk) {
                            Zk = {
                              path: kk,
                              onPauseMenu: arguments.length > 1 && void 0 !== arguments[1] && arguments[1]
                            }
                          }

                          function Mk() {
                            return Zk
                          }

                          function nk() {
                            Zk = null
                          }

                          function ek(kk) {
                            return kk.playerHasRank("developer") || kk.playerHasRank("admin")
                          }
                          const Xk = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
                            Uk = {
                              terrain: "shaderPackListing:filterTerrain",
                              water: "shaderPackListing:filterWater",
                              models: "shaderPackListing:filterModels",
                              sky: "shaderPackListing:filterSky",
                              sunShadows: "shaderPackListing:filterShadows",
                              strict: "shaderPackListing:filterAllGames"
                            };

                          function gk(kk, mk) {
                            return kk.withFeatures.includes(mk) ? "with" : kk.withoutFeatures.includes(mk) ? "without" : null
                          }

                          function lk(kk) {
                            return null === kk ? "with" : "with" === kk ? "without" : null
                          }

                          function pk(kk) {
                            return "with" === kk ? "only" : null === kk ? "include" : void 0
                          }

                          function qk(kk, mk) {
                            const Gk = gk(kk, mk),
                              Qk = kk => kk.filter((kk => kk !== mk));
                            return {
                              withFeatures: null === Gk ? [...kk.withFeatures, mk] : Qk(kk.withFeatures),
                              withoutFeatures: "with" === Gk ? [...kk.withoutFeatures, mk] : Qk(kk.withoutFeatures)
                            }
                          }
                          const Ck = "section",
                            Rk = "sort",
                            Pk = "filters",
                            Lk = "q",
                            ik = "banned",
                            Ik = "popular",
                            Tk = "strict";

                          function vk(kk) {
                            var mk, Gk, hk;
                            const xk = kk.get(Ck),
                              Hk = (null !== (mk = kk.get(Pk)) && void 0 !== mk ? mk : Tk).split(","),
                              Jk = kk.get(ik);
                            return {
                              section: "favourites" === xk || "mine" === xk ? xk : "explore",
                              sort: null !== (Gk = Qk.H.find((mk => mk === kk.get(Rk)))) && void 0 !== Gk ? Gk : Ik,
                              withFeatures: Xk.filter((kk => Hk.includes(kk) && !Hk.includes(`-${kk}`))),
                              withoutFeatures: Xk.filter((kk => Hk.includes(`-${kk}`))),
                              searchQuery: (null === (hk = kk.get(Lk)) || void 0 === hk ? void 0 : hk.slice(0, Qk.T)) || null,
                              pageNumber: (0, ck.c)(kk.get(ck.b)),
                              banned: "only" === Jk ? "with" : "include" === Jk ? null : "without"
                            }
                          }

                          function Sk(kk, mk) {
                            var Gk;
                            const Qk = wk(mk);
                            (0, ck.f)(kk, Ck, "explore" === mk.section ? null : mk.section), (0, ck.f)(kk, Rk, mk.sort === Ik ? null : mk.sort), (0, ck.f)(kk, Pk, Qk === Tk ? null : Qk), (0, ck.f)(kk, Lk, mk.searchQuery), (0, ck.f)(kk, ik, null !== (Gk = pk(mk.banned)) && void 0 !== Gk ? Gk : null), (0, ck.j)(kk, mk.pageNumber)
                          }

                          function uk(kk) {
                            const mk = new URLSearchParams;
                            return Sk(mk, {
                              section: "explore",
                              sort: Ik,
                              withFeatures: "strict" === kk ? [kk] : [kk, "strict"],
                              withoutFeatures: [],
                              searchQuery: null,
                              pageNumber: 1,
                              banned: "without"
                            }), `${xk}?${mk.toString()}`
                          }

                          function Dk(kk) {
                            return wk(kk) === Tk
                          }

                          function ak(kk) {
                            return null !== kk.searchQuery || "with" === kk.banned || wk(kk) !== Tk
                          }

                          function wk(kk) {
                            return Xk.flatMap((mk => {
                              const Gk = gk(kk, mk);
                              return "with" === Gk ? [mk] : "without" === Gk ? [`-${mk}`] : []
                            })).join(",")
                          }
                          const Ek = {
                              popular: "shaderPackListing:sortPopular",
                              updated: "shaderPackListing:sortUpdated",
                              newest: "shaderPackListing:sortNewest"
                            },
                            Yk = {
                              forest: "shaderPackListing:viewForest",
                              desert: "shaderPackListing:viewDesert",
                              water: "shaderPackListing:viewWater",
                              night: "shaderPackListing:viewNight",
                              cave: "shaderPackListing:viewCave"
                            };

                          function Ok(kk) {
                            return Math.round(100 * Math.max(0, 1 - 1 / kk))
                          }

                          function Kk(kk, mk, Gk, hk) {
                            const ck = [];
                            kk.isBanned && ck.push({
                              tone: "warning",
                              text: hk("shaderPackListing:ownerBanned"),
                              detail: null
                            });
                            const {
                              pending: xk
                            } = kk;
                            if (null === kk.brokenError || xk && !xk.error || ck.push({
                                tone: "warning",
                                text: hk("shaderPackListing:ownerBroken"),
                                detail: kk.brokenError
                              }), null !== xk && void 0 !== xk && xk.error) ck.push({
                              tone: "warning",
                              text: hk(mk ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
                              detail: (0, Qk.o)(xk.error) ? null : xk.error
                            });
                            else if (xk) {
                              const kk = null === xk.renderNotBefore ? 0 : xk.renderNotBefore - Gk,
                                Qk = String(Math.ceil(kk / 6e4)),
                                Hk = hk(mk ? kk > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : kk > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
                                  minutes: Qk
                                });
                              ck.push({
                                tone: "info",
                                text: Hk,
                                detail: null
                              })
                            }
                            return kk.listed || ck.push({
                              tone: "info",
                              text: hk("shaderPackListing:ownerUnlisted"),
                              detail: null
                            }), ck
                          }

                          function bk(kk) {
                            return Math.max(1, Math.round(kk / 1024))
                          }

                          function tk(kk, mk, Gk) {
                            return kk instanceof hk.b && kk.errorMessageForUser ? kk.errorMessageForUser : mk(Gk)
                          }
                        }, 7810: (kk, mk, Gk) => {
                          Gk.d(mk, {
                            e: () => ck
                          });
                          var Qk = Gk(68);
                          let hk = null;

                          function ck() {
                            const [kk, mk] = (0, Qk.useState)(null);
                            return (0, Qk.useEffect)((() => {
                              let kk = !1;
                              return hk ??= Promise.all([Gk.e(100), Gk.e(102), Gk.e(101), Gk.e(103), Gk.e(99), Gk.e(39), Gk.e(176)]).then((() => Gk(43021))), hk.then((Gk => {
                                kk || mk(Gk)
                              }), (kk => {
                                console.error("Could not load the default textures", kk), hk = null
                              })), () => {
                                kk = !0
                              }
                            }), []), kk
                          }
                        }, 7844: (kk, mk, Gk) => {
                          Gk.d(mk, {
                            d: () => Zk,
                            h: () => jk
                          });
                          var Qk = Gk(7847),
                            hk = Gk(19);
                          const ck = .25,
                            xk = .85,
                            Hk = .02,
                            Jk = .01;

                          function dk(kk, mk, Gk, Qk, hk, ck, Hk) {
                            const {
                              waveform: Jk,
                              pitchHz: dk,
                              attackMs: Zk,
                              releaseMs: jk,
                              lowpassHz: Mk
                            } = Gk, nk = hk + Qk.durationMs / 1e3, ek = dk * 2 ** (Qk.semitones / 12), Xk = kk.createOscillator();
                            Xk.type = Jk, Xk.frequency.setValueAtTime(ek, hk), Xk.frequency.exponentialRampToValueAtTime(ek * 2 ** (Qk.glideSemitones / 12), nk);
                            const Uk = hk + Math.min(Zk, Qk.durationMs) / 1e3,
                              gk = kk.createGain();
                            gk.gain.setValueAtTime(0, hk), gk.gain.linearRampToValueAtTime(ck, Uk), gk.gain.linearRampToValueAtTime(ck * xk, Math.max(Uk, nk - jk / 1e3)), gk.gain.linearRampToValueAtTime(0, nk);
                            const lk = [Xk];
                            if (null !== Mk) {
                              const mk = kk.createBiquadFilter();
                              mk.type = "lowpass", mk.frequency.value = Mk, lk.push(mk)
                            }
                            lk.push(gk, mk);
                            for (let xk = 1; xk < lk.length; xk++) lk[xk - 1].connect(lk[xk]);
                            return Xk.onended = () => {
                              for (const kk of lk.slice(0, -1)) kk.disconnect();
                              Hk()
                            }, Xk.start(hk), Xk.stop(nk), Xk
                          }

                          function Zk(kk, mk, Gk, Qk, hk, xk) {
                            if (0 === Qk.length) return xk(), () => {};
                            const Zk = ck * Gk.volume * hk,
                              jk = kk.createGain();
                            jk.connect(mk);
                            const Mk = kk.currentTime + Hk,
                              nk = new Set;
                            for (const ck of Qk) {
                              const mk = dk(kk, jk, Gk, ck, Mk + ck.atMs / 1e3, Zk * ck.level, (() => {
                                nk.delete(mk), 0 === nk.size && (jk.disconnect(), xk())
                              }));
                              nk.add(mk)
                            }
                            return () => {
                              const mk = kk.currentTime;
                              jk.gain.setTargetAtTime(0, mk, Jk);
                              for (const kk of nk) try {
                                kk.stop(mk + 5 * Jk)
                              } catch {}
                            }
                          }

                          function jk(kk, mk) {
                            var Gk;
                            const ck = Qk.Howler.ctx,
                              xk = Qk.Howler.masterGain;
                            if (!ck || !xk || !hk.b.get("soundOnFromAd")) return () => {};
                            const Hk = Qk.Howler;
                            return null === (Gk = Hk._autoResume) || void 0 === Gk || Gk.call(Hk), Zk(ck, xk, kk, mk, hk.b.get("soundVolume"), (() => {
                              var kk;
                              null === (kk = Hk._autoSuspend) || void 0 === kk || kk.call(Hk)
                            }))
                          }
                        }, 7813: (kk, mk, Gk) => {
                          Gk.d(mk, {
                            c: () => Hk,
                            f: () => hk,
                            i: () => Jk,
                            m: () => xk,
                            q: () => ck
                          });
                          var Qk = Gk(2044);
                          const hk = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            ck = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            xk = `${Qk.l} lists every page of the Bloxd Code API docs.`;

                          function Hk(kk, mk) {
                            return `${kk.url}${encodeURIComponent(mk.toWellFormed())}`
                          }

                          function Jk(kk) {
                            const mk = Hk(hk, kk);
                            return mk.length <= 3e4 ? {
                              url: mk,
                              sendsPrompt: !0
                            } : {
                              url: new URL(hk.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 7822: (kk, mk, Gk) => {
                          function Qk(kk) {
                            return `#${[0,1,2].map((mk=>Math.round(Math.min(255,Math.max(0,kk[mk]))).toString(16).padStart(2,"0"))).join("")}`
                          }

                          function hk(kk) {
                            return [parseInt(kk.slice(1, 3), 16), parseInt(kk.slice(3, 5), 16), parseInt(kk.slice(5, 7), 16)]
                          }
                          Gk.d(mk, {
                            d: () => hk,
                            h: () => Qk
                          })
                        }, 7847: (kk, mk, Gk) => {
                          Gk.r(mk), Gk.d(mk, {
                            Howl: () => hk.Howl,
                            Howler: () => hk.Howler,
                            howlerOutput: () => Jk,
                            howlerResumed: () => Pk,
                            musicOutput: () => qk,
                            readyAudioContext: () => ik,
                            resumeHowler: () => Rk,
                            whenAudioOutput: () => Uk
                          });
                          var Qk, hk = Gk(7852),
                            ck = Gk(1114),
                            xk = Gk(7197);
                          const Hk = hk.Howler,
                            Jk = Hk;

                          function dk() {
                            var kk, mk;
                            if (Hk.ctx || !Hk.usingWebAudio || "undefined" === typeof AudioContext || !(0, xk.i)()) return;
                            const Gk = navigator.audioSession;
                            let Qk;
                            "auto" === (null === Gk || void 0 === Gk ? void 0 : Gk.type) && (Gk.type = "ambient");
                            try {
                              Qk = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const hk = Qk.createGain();
                            hk.gain.setValueAtTime(Hk._muted ? 0 : null !== (kk = Hk._volume) && void 0 !== kk ? kk : 1, Qk.currentTime), hk.connect(Qk.destination), Hk.ctx = Qk, Hk.masterGain = hk, null === (mk = Hk._setup) || void 0 === mk || mk.call(Hk)
                          }
                          Hk._mobileUnloaded = !0;
                          const Zk = Hk.volume.bind(hk.Howler);
                          Hk.volume = function() {
                            return dk(), Zk(...arguments)
                          };
                          const jk = Hk.mute.bind(hk.Howler);
                          Hk.mute = kk => (dk(), jk(kk));
                          const Mk = hk.Howl.prototype,
                            nk = Mk.init;
                          Mk.init = function(kk) {
                            return dk(), nk.call(this, kk)
                          };
                          let ek = [];
                          const Xk = Hk._setup;

                          function Uk(kk) {
                            Hk.ctx && Hk.masterGain ? kk() : ek.push(kk)
                          }

                          function gk() {
                            for (; Hk._html5AudioPool.length < Hk.html5PoolSize;) {
                              const kk = new Audio;
                              kk._unlocked = !0, Hk._releaseHtml5Audio(kk)
                            }
                            for (const mk of Hk._howls)
                              if (!mk._webAudio)
                                for (const Gk of mk._getSoundIds()) {
                                  var kk;
                                  const Qk = null === (kk = mk._soundById(Gk)) || void 0 === kk ? void 0 : kk._node;
                                  Qk && !Qk._unlocked && (Qk._unlocked = !0, Qk.load())
                                }
                          }
                          Hk._setup = function() {
                            if (null === Xk || void 0 === Xk || Xk.call(this), Hk.ctx && Hk.masterGain && ek.length > 0) {
                              const mk = ek;
                              ek = [];
                              for (const Gk of mk) try {
                                Gk()
                              } catch (kk) {
                                console.error("Audio output waiter failed", kk)
                              }
                            }
                          }, (0, xk.i)() && (Hk._unlockAudio = () => {
                            const kk = Hk.ctx;
                            if (Hk._audioUnlocked || !kk) return;
                            Hk.autoUnlock = !1;
                            const mk = kk.createBuffer(1, 1, 22050);
                            Hk._scratchBuffer = mk;
                            const Gk = new AbortController;
                            let Qk = "afterPaint";
                            const hk = () => {
                                var Qk;
                                if (Hk._audioUnlocked) return;
                                null === (Qk = Hk._autoResume) || void 0 === Qk || Qk.call(Hk);
                                const hk = kk.createBufferSource();
                                hk.buffer = mk, hk.connect(kk.destination), hk.start(0), kk.resume().catch((() => {})), hk.onended = () => {
                                  hk.disconnect(0), Hk._audioUnlocked = !0, Gk.abort();
                                  for (const kk of Hk._howls) kk._emit("unlock")
                                }
                              },
                              Jk = () => {
                                gk(), hk()
                              },
                              dk = mk => {
                                if (gk(), "inTap" === Qk) {
                                  if ("running" === kk.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), hk()
                                } else "afterPaint" === Qk && (Qk = "queued", (0, ck.c)(mk.timeStamp, (() => {
                                  Qk = "inTap", hk()
                                })))
                              };
                            for (const ck of ["touchstart", "touchend"]) document.addEventListener(ck, Jk, {
                              capture: !0,
                              signal: Gk.signal
                            });
                            for (const ck of xk.b) document.addEventListener(ck, dk, {
                              capture: !0,
                              signal: Gk.signal
                            })
                          });
                          let lk = 0;
                          const pk = null === (Qk = Hk._autoSuspend) || void 0 === Qk ? void 0 : Qk.bind(hk.Howler);

                          function qk() {
                            ik();
                            const {
                              ctx: kk,
                              masterGain: mk
                            } = Hk;
                            return kk && mk ? {
                              ctx: kk,
                              destination: mk,
                              holdAwake: kk => {
                                var mk, Gk;
                                (lk += kk ? 1 : -1, kk) ? null === (mk = Hk._autoResume) || void 0 === mk || mk.call(Hk): null === (Gk = Hk._autoSuspend) || void 0 === Gk || Gk.call(Hk)
                              },
                              sleep: () => {
                                var mk;
                                if (lk > 0 || "suspending" === Hk.state || "running" !== kk.state) return;
                                Ck(), null === (mk = Hk._autoSuspend) || void 0 === mk || mk.call(Hk);
                                const Gk = Hk._suspendTimer;
                                if (null === Gk || void 0 === Gk) return;
                                clearTimeout(Gk), Hk._suspendTimer = null, Hk.state = "suspending";
                                const Qk = () => {
                                  var kk, mk;
                                  (Hk.state = "suspended", Hk._resumeAfterSuspend) && (delete Hk._resumeAfterSuspend, null === (kk = Hk._autoResume) || void 0 === kk || kk.call(Hk), null === (mk = Hk._autoSuspend) || void 0 === mk || mk.call(Hk))
                                };
                                kk.suspend().then(Qk, Qk)
                              },
                              wake: Rk
                            } : null
                          }

                          function Ck() {
                            Hk._suspendTimer && (clearTimeout(Hk._suspendTimer), Hk._suspendTimer = null)
                          }

                          function Rk() {
                            const kk = Hk.ctx;
                            if (kk && "running" !== kk.state) {
                              if ("suspending" === Hk.state) return Hk._resumeAfterSuspend = !0, void kk.resume().catch((() => {}));
                              Ck(), kk.resume().then(Lk, (() => {}))
                            }
                          }

                          function Pk() {
                            "suspending" !== Hk.state ? Lk() : Hk._resumeAfterSuspend = !0
                          }

                          function Lk() {
                            var kk;
                            Hk.state = "running";
                            for (const mk of Hk._howls) mk._emit("resume");
                            null === (kk = Hk._autoSuspend) || void 0 === kk || kk.call(Hk)
                          }

                          function ik() {
                            var kk;
                            (Hk.volume(), Hk.ctx && Hk.autoUnlock) && (null === (kk = Hk._unlockAudio) || void 0 === kk || kk.call(Hk))
                          }
                          pk && (Hk._autoSuspend = () => lk > 0 ? hk.Howler : pk()), Promise.all([Gk.e(259), Gk.e(258)]).then((() => Gk(13467))).catch((kk => {
                            console.error("Button click sound failed to load", kk)
                          }))
                        }, 7773: (kk, mk, Gk) => {
                          Gk.d(mk, {
                            B: () => Tk,
                            F: () => vk,
                            I: () => lk,
                            L: () => xk,
                            O: () => Hk,
                            Q: () => ik,
                            d: () => Lk,
                            e: () => qk,
                            f: () => uk,
                            j: () => Sk,
                            n: () => gk,
                            r: () => Rk,
                            s: () => pk,
                            u: () => Ck,
                            x: () => Ik
                          });
                          var Qk = Gk(7777);
                          const hk = {
                            lockPointer: () => !1,
                            unlockPointer: () => {},
                            leaveGame: () => {}
                          };
                          let ck = hk;

                          function xk(kk) {
                            ck = null !== kk && void 0 !== kk ? kk : hk
                          }

                          function Hk() {
                            return ck
                          }
                          const Jk = new Set,
                            dk = new Set;
                          let Zk = -1;
                          const jk = new Set,
                            Mk = new Set;
                          let nk = 0,
                            ek = 0;
                          const Xk = new Set,
                            Uk = new Set;

                          function gk(kk) {
                            return Jk.add(kk), () => {
                              Jk.delete(kk)
                            }
                          }

                          function lk(kk, mk) {
                            for (const Qk of Jk) try {
                              Qk(kk)
                            } catch (Gk) {
                              mk(Gk)
                            }
                          }

                          function pk(kk) {
                            return dk.add(kk), () => {
                              dk.delete(kk)
                            }
                          }

                          function qk(kk, mk) {
                            const Gk = Zk < 0 ? 0 : kk - Zk;
                            Zk = kk;
                            for (const hk of dk) try {
                              hk(Gk)
                            } catch (Qk) {
                              mk(Qk)
                            }
                          }

                          function Ck(kk) {
                            return jk.add(kk), () => {
                              jk.delete(kk)
                            }
                          }

                          function Rk(kk) {
                            return Mk.add(kk), () => {
                              Mk.delete(kk)
                            }
                          }
                          let Pk = 0;

                          function Lk(kk) {
                            Pk += kk
                          }

                          function ik() {
                            const kk = Pk;
                            return Pk = 0, kk
                          }

                          function Ik(kk) {
                            return Xk.add(kk), () => {
                              Xk.delete(kk)
                            }
                          }

                          function Tk(kk) {
                            return Uk.add(kk), () => {
                              Uk.delete(kk)
                            }
                          }

                          function vk() {
                            nk = 0, ek = 0, Zk = -1
                          }

                          function Sk(kk, mk) {
                            if ("paced" === kk) return ek += mk, null;
                            if ("drawn" !== kk && "skipped" !== kk) return null;
                            const Gk = mk + ek;
                            return ek = 0, Gk
                          }

                          function uk(kk, mk, Gk, hk) {
                            const ck = (0, Qk.k)(mk),
                              xk = kk > 0 ? performance.now() : 0;
                            for (let Qk = 0; Qk < kk; Qk++)
                              for (const kk of Xk) try {
                                kk()
                              } catch (Hk) {
                                hk(Hk)
                              }
                            if (kk > 0 && Lk(performance.now() - xk), null !== Gk) {
                              for (const kk of jk) try {
                                kk(Gk)
                              } catch (Hk) {
                                hk(Hk)
                              }
                              nk += Gk
                            }
                            if ("drawn" === mk) {
                              const kk = nk;
                              nk = 0;
                              for (const mk of Mk) try {
                                mk(kk)
                              } catch (Hk) {
                                hk(Hk)
                              }
                            }
                            for (const Qk of Uk) try {
                              Qk(kk, ck)
                            } catch (Hk) {
                              hk(Hk)
                            }
                          }
                        }, 7799: (kk, mk, Gk) => {
                          Gk.d(mk, {
                            d: () => Jk,
                            e: () => ck,
                            h: () => Hk
                          });
                          var Qk = Gk(4210),
                            hk = Gk(7801);

                          function ck(kk) {
                            let {
                              action: mk,
                              flags: Gk
                            } = kk;
                            return "mid-fire" === mk && 0 !== (Gk & Qk.d.AltLeftClick)
                          }
                          const xk = new Set;

                          function Hk(kk) {
                            return xk.add(kk), () => {
                              xk.delete(kk)
                            }
                          }

                          function Jk(kk) {
                            const mk = hk.d[255 & kk];
                            if (void 0 === mk) return;
                            const Gk = kk >>> 8 & 255,
                              ck = {
                                action: mk,
                                down: 0 !== (Gk & Qk.d.Down),
                                flags: Gk,
                                press: kk >>> 16
                              };
                            for (const Qk of xk) Qk(ck)
                          }
                        }, 7801: (kk, mk, Gk) => {
                          Gk.d(mk, {
                            d: () => hk,
                            f: () => ck,
                            h: () => xk,
                            i: () => Qk,
                            m: () => Hk
                          });
                          const Qk = {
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
                            hk = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
                            ck = {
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
                            xk = {
                              jump: [188],
                              crouch: [189],
                              SwapCameraZoom: [190],
                              Zoom: [191],
                              "primary-fire": [195],
                              "alt-fire": [196]
                            },
                            Hk = [16]
                        }, 7637: (kk, mk, Gk) => {
                          Gk.d(mk, {
                            b: () => Hk,
                            f: () => xk,
                            j: () => dk
                          });
                          var Qk = Gk(4210),
                            hk = Gk(4216);
                          const ck = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

                          function xk(kk) {
                            return kk instanceof HTMLElement && (!!(kk.isContentEditable || kk instanceof HTMLTextAreaElement || kk instanceof HTMLSelectElement) || kk instanceof HTMLInputElement && !ck.has(kk.type))
                          }

                          function Hk(kk) {
                            let mk = null;
                            const Gk = Gk => {
                                const hk = xk(Gk);
                                hk !== mk && (mk = hk, kk(Qk.j.UiCapture, Qk.z.Keyboard, 0, 0, hk ? Qk.z.Keyboard : 0))
                              },
                              hk = kk => {
                                Gk(kk.target)
                              },
                              ck = kk => {
                                Gk(kk.relatedTarget)
                              },
                              Hk = () => {
                                Gk(document.activeElement)
                              },
                              Jk = {
                                capture: !0,
                                passive: !0
                              };
                            return document.addEventListener("focusin", hk, Jk), document.addEventListener("focusout", ck, Jk), document.addEventListener("keydown", Hk, Jk), Gk(document.activeElement), () => {
                              document.removeEventListener("focusin", hk, Jk), document.removeEventListener("focusout", ck, Jk), document.removeEventListener("keydown", Hk, Jk)
                            }
                          }
                          const Jk = new Map;

                          function dk(kk, mk) {
                            var Gk;
                            let Qk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
                            Jk.set(Qk, (null !== (Gk = Jk.get(Qk)) && void 0 !== Gk ? Gk : 0) & ~kk | mk & kk);
                            let ck = 0;
                            for (const hk of Jk.values()) ck |= hk;
                            return (0, hk.n)(kk, ck & kk)
                          }
                        }, 7858: (kk, mk, Gk) => {
                          function Qk(kk) {
                            return {
                              notAfter: kk
                            }
                          }
                          Gk.d(mk, {
                            c: () => Jk,
                            g: () => dk,
                            j: () => Hk,
                            m: () => Qk,
                            o: () => hk,
                            q: () => ck,
                            r: () => xk,
                            s: () => Zk,
                            t: () => jk
                          });
                          const hk = Qk("\\w$."),
                            ck = Qk("\\w.,");

                          function xk(kk) {
                            return mk => Jk(mk, kk)
                          }

                          function Hk(kk) {
                            return mk => !kk.test(mk.input.slice(0, mk.index))
                          }

                          function Jk(kk, mk) {
                            return kk.index > 0 && new RegExp(`[${mk}]`).test(kk.input[kk.index - 1])
                          }

                          function dk(kk, mk, Gk) {
                            return function(kk) {
                              return void 0 !== kk && "function" !== typeof kk
                            }(Gk) ? function(kk, mk, Gk) {
                              const Qk = mk.flags.replace(/[gy]/g, ""),
                                hk = new RegExp(`[^${Gk}](?:${mk.source})`, `${Qk}g`),
                                ck = [],
                                xk = Gk => {
                                  const Qk = Gk.index + Gk[0].length;
                                  return ("" === Gk[0] ? Mk(kk, mk, Qk) : Qk) - 1
                                },
                                Hk = new RegExp(`(?:${mk.source})`, `${Qk}y`).exec(kk);
                              if (Hk) {
                                if (ck.push(Hk), !mk.global) return ck;
                                hk.lastIndex = xk(Hk)
                              }
                              for (let Jk = hk.exec(kk); Jk; Jk = hk.exec(kk)) {
                                const Gk = Mk(kk, mk, Jk.index) - Jk.index;
                                if (Jk[0] = Jk[0].slice(Gk), Jk.index += Gk, ck.push(Jk), !mk.global) break;
                                hk.lastIndex = xk(Jk)
                              }
                              return ck
                            }(kk, mk, Gk.notAfter) : function(kk, mk, Gk) {
                              const Qk = new RegExp(mk.source, `${mk.flags.replace(/[gy]/g,"")}g`),
                                hk = [];
                              for (let ck = Qk.exec(kk); ck; ck = Qk.exec(kk))
                                if (!Gk || Gk(ck)) {
                                  if (hk.push(ck), !mk.global) break;
                                  "" === ck[0] && (Qk.lastIndex = Mk(kk, mk, Qk.lastIndex))
                                } else Qk.lastIndex = Mk(kk, mk, ck.index);
                              return hk
                            }(kk, mk, Gk)
                          }

                          function Zk(kk, mk, Gk, Qk) {
                            let hk = "",
                              ck = 0;
                            for (const xk of dk(kk, mk, Gk)) hk += kk.slice(ck, xk.index) + Qk(xk), ck = xk.index + xk[0].length;
                            return hk + kk.slice(ck)
                          }

                          function jk(kk, mk, Gk) {
                            const Qk = [];
                            let hk = 0;
                            for (const ck of dk(kk, mk, Gk)) Qk.push(kk.slice(hk, ck.index)), hk = ck.index + ck[0].length;
                            return [...Qk, kk.slice(hk)]
                          }

                          function Mk(kk, mk, Gk) {
                            var Qk;
                            return Gk + (mk.unicode && (null !== (Qk = kk.codePointAt(Gk)) && void 0 !== Qk ? Qk : 0) > 65535 ? 2 : 1)
                          }
                        }, 7872: (kk, mk, Gk) => {
                          Gk.d(mk, {
                            A: () => hk,
                            E: () => Rk,
                            H: () => ck,
                            K: () => Hk,
                            O: () => xk,
                            Q: () => Qk,
                            S: () => Mk,
                            T: () => Zk,
                            X: () => Ck,
                            Y: () => jk,
                            _: () => dk,
                            e: () => Xk,
                            f: () => gk,
                            h: () => Uk,
                            l: () => nk,
                            o: () => qk,
                            r: () => ek,
                            s: () => Pk,
                            w: () => Jk
                          });
                          const Qk = ["forest", "desert", "water", "night", "cave"];
                          const hk = {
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
                            ck = ["popular", "updated", "newest"],
                            xk = 3,
                            Hk = 32,
                            Jk = 300;

                          function dk(kk, mk) {
                            return kk.slice(0, mk).replace(/[\uD800-\uDBFF]$/, "")
                          }
                          const Zk = 64,
                            jk = 512,
                            Mk = 18e5;

                          function nk(kk) {
                            const mk = kk,
                              Gk = null === mk || void 0 === mk ? void 0 : mk.files;
                            return "number" === typeof(null === mk || void 0 === mk ? void 0 : mk.apiVersion) && "string" === typeof mk.name && (null === mk.author || "string" === typeof mk.author) && (void 0 === mk.keepCircleShadows || "boolean" === typeof mk.keepCircleShadows) && "object" === typeof Gk && null !== Gk && Object.values(Gk).every((kk => "string" === typeof kk))
                          }

                          function ek(kk, mk) {
                            return {
                              apiVersion: mk.apiVersion,
                              name: kk.name,
                              author: kk.ownerName,
                              description: kk.description || null,
                              keepCircleShadows: !0 === mk.keepCircleShadows
                            }
                          }
                          const Xk = "Bloxdhub",
                            Uk = "https://bloxdhub.com/shaders";

                          function gk(kk) {
                            return `https://bloxdhub.com/workshop/${encodeURIComponent(kk)}`
                          }
                          const lk = "Screenshot generation failed.",
                            pk = "Its screenshots couldn't be generated:";

                          function qk(kk) {
                            var mk;
                            return kk === lk || null !== (mk = null === kk || void 0 === kk ? void 0 : kk.startsWith(pk)) && void 0 !== mk && mk
                          }

                          function Ck(kk, mk) {
                            return `shaderPacks/${kk}/${mk}.json`
                          }

                          function Rk(kk, mk, Gk, Qk) {
                            return null === mk.renderId ? Pk(kk, mk.baselineVersion, Gk, Qk) : `${kk}/${function(kk,mk,Gk,Qk){return`shaderPacks/${kk}/${mk}/${Gk}-${Qk}.webp`}(mk.packId,mk.renderId,Gk,Qk)}`
                          }

                          function Pk(kk, mk, Gk, Qk) {
                            return `${kk}/${function(kk,mk,Gk){return`shaderPacks/baseline/${kk}/${mk}-${Gk}.webp`}(mk,Gk,Qk)}`
                          }
                        }, 7827: (kk, mk, Gk) => {
                          Gk.d(mk, {
                            d: () => Qk
                          });
                          const Qk = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
                        }, 7728: kk => {
                          kk.exports = "// The Bloxd shader pack API, apiVersion 5. Read-only, prepended to all packs.\n\n// Engine-defined only. Can be checked with #ifdef/#ifndef BLOXD_* ... #endif.\n#define BLOXD_STRICT      // Defined in strict games, which enforce visibility.\n#define BLOXD_ALPHA       // Defined for liquids and non-strict games.\n#define BLOXD_SCENE_DEPTH // Defined for liquids, enabling bloxdOpaqueBehind().\n\nconst bloxdPi: f32 = 3.1415926535898;\nconst bloxdTau: f32 = 6.2831853071796;\n\n// Blocks along each side of a chunk.\nconst bloxdChunkSize: i32 = 32;\n\n// These functions return the same value for the entire frame.\n\n// The camera's render position.\nfn bloxdEyePosition() -> vec3f { ... }\n\n// Integer distance, in blocks: render position + this offset = world position.\n// Changes as the player travels, so render positions stay close to 0,0,0.\n// See bloxdWorldPosition for one way to use it.\nfn bloxdRenderOffset() -> vec3i { ... }\n\n// The unit vector towards the sun, in world orientation; 0 when there's no sun.\n// It's below the horizon (y < 0) at night. The moon is always opposite it.\nfn bloxdSunDirection() -> vec3f { ... }\n\n// The unit vector pointing away from bloxdShadow's light, in world orientation.\n// From the sun by day (or skybox), and the moon by night. Never points upwards.\nfn bloxdShadowDirection() -> vec3f { ... }\n\n// Seconds since the page loaded. As an f32, it has sub-millisecond precision\n// for the first 4.5 hours. Get a recurring timer using bloxdSeconds() % period.\nfn bloxdSeconds() -> f32 { ... }\n\n// Whether block and sky lighting is on. When it's off, BloxdLightIn's\n// blockLight and heldLight are 0, and its skyLight and light colours are 1.\nfn bloxdLit() -> bool { ... }\n\n// What kind of block, item or lifeform a face is. Any number of flags may be\n// set, possibly even none. For example, sandstone is sand and rock.\nstruct BloxdFlags {\n    opaque: bool,     // Opaque blocks, i.e. full cubes with no gaps or holes.\n    emissive: bool,   // Blocks that emit light, e.g. lava and glowing ores.\n    vegetation: bool, // Leaves, grass blocks and leafy plants, e.g. tall grass.\n    dirt: bool,       // Soil, grass blocks included. Rocky Dirt is rock too.\n    sand: bool,       // Sand, Red Sand and every sandstone, which is rock too.\n    rock: bool,       // Stone variants, and more, e.g. gravel, ores and magma.\n\n    // Drawn as block models, so never part of terrain or flagged as opaque.\n    slab: bool,       // Half blocks.\n    stairs: bool,     // Stairs and corner stairs.\n    flat: bool,       // Planes, e.g. tall grass, flowers, crops and cobwebs.\n\n    placed: bool,     // Blocks placed as part of chunks. Not items or vehicles.\n    held: bool,       // Items in a hand, in first or third person.\n    dropped: bool,    // Dropped items, on the ground, on a belt or in a pipe.\n    thrown: bool,     // Items in flight, e.g. snowballs, arrows and rockets.\n\n    lifeform: bool,   // Players, mobs and NPCs. Includes armour and cosmetics.\n\n    flowing: bool,    // Flowing or falling water and lava.\n}\n\n// Convert a render position to a world position, with possible f32 inaccuracy.\nfn bloxdWorldPosition(position: vec3f) -> vec3f {\n    return position + vec3f(bloxdRenderOffset());\n}\n\n// Smooth value noise: 4 independent channels, each 0-1, equal to\n// bloxdValueNoise2dLattice at integer coordinates. Repeats every 256 in x and\n// y. It blends in 1/256 steps, so stretching a small range of it shows bands.\nfn bloxdValueNoise2d(p: vec2f) -> vec4f { ... }\n\n// Random values at integer coordinates, the same in every frame and program:\n// 4 independent channels, each 0-1 in 256 levels. Repeats every 256 in x and\n// y. A cheap hash, e.g. a random value per block.\nfn bloxdValueNoise2dLattice(point: vec2i) -> vec4f { ... }\n\n// Smooth value noise in 3D: 4 independent channels, each 0-1. Repeats every\n// 256 along x, y and z, though slanted cuts and volumes wider than about 43\n// can show shifted copies, as can a 2D picture with time as z.\nfn bloxdValueNoise3d(p: vec3f) -> vec4f {\n    let z = floor(p.z);\n    let t = p.z - z;\n    let shift = vec2f(37.0, 81.0);\n    // Integer shifts wrapped to 0-255, exact for |z| < 65536.\n    let low = fract(z * shift / 256.0) * 256.0;\n    let high = fract((z + 1.0) * shift / 256.0) * 256.0;\n    let blend = t * t * (3.0 - 2.0 * t);\n    let lower = bloxdValueNoise2d(p.xy + low);\n    let upper = bloxdValueNoise2d(p.xy + high);\n    return mix(lower, upper, blend);\n}\n\n// bloxdValueNoise2d(p).x and its slope, as (value, d/dx, d/dy), in one read,\n// e.g. for a surface's tilt. Its value is within 2/255 of bloxdValueNoise2d's,\n// without its 1/256 steps. d/dx is 0 at integer x, and d/dy at integer y.\nfn bloxdValueNoise2dSlope(p: vec2f) -> vec3f { ... }\n\n// Smooth gradient noise (simplex): one channel, 0-1, centred on 0.5 and\n// mostly within 0.2-0.8. Repeats every 209 along three slanted directions.\nfn bloxdGradientNoise2d(p: vec2f) -> f32 {\n    let s = floor(p + dot(p, vec2f(0.366025403784439)));\n    let x0 = p - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    let g0 = bloxdValueNoise2dLattice(c).xy * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(c + vec2i(i1)).xy * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(c + 1).xy * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let n = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 2D that tiles every period (both > 0): 2\n// independent channels, each 0-1, centred on 0.5, with features about 0.7\n// across, stretched to fit whole grid cells into each period. Periods up to\n// 100 each way don't repeat within. For periods 1-64, seeds at least twice\n// the larger period apart (mod 256) give unrelated noise; closer ones can\n// give shifted copies.\nfn bloxdGradientNoise2dPeriodic(p: vec2f, period: vec2f, seed: vec2i) -> vec2f {\n    let steps = max(round(period * vec2f(1.2247449, 0.70710678)), vec2f(1.0));\n    // Wrapped to one period first, so far out only this division rounds.\n    let r = p / period;\n    let ab = (r - floor(r)) * steps * vec2f(0.577350269189626, 1.0);\n    let q = vec2f(ab.x + ab.y, ab.x - ab.y);\n    let s = floor(q + dot(q, vec2f(0.366025403784439)));\n    let x0 = q - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    // Corners wrap to the period as i + j and i - j do: the first by its\n    // remainder, the others 0-2 steps on along i + j and -1-1 along i - j.\n    let wrap = vec2i(steps);\n    let span = 2 * wrap;\n    let m = (vec2i(c.x + c.y, c.x - c.y) + wrap) % span;\n    let first = select(m, m + span, m < vec2i(0)) - wrap;\n    var u = first.x + vec3i(0, 1, 2);\n    var v = first.y + vec3i(0, i32(i1.x) - i32(i1.y), 0);\n    u = select(u, u - span.x, u >= vec3i(wrap.x));\n    v = select(v, v - span.y, v >= vec3i(wrap.y));\n    v = select(v, v + span.y, v < vec3i(-wrap.y));\n    // u + v is even, so the shifts halve exactly.\n    let tx = ((u + v) >> vec3u(1u)) + seed.x;\n    let ty = ((u - v) >> vec3u(1u)) + seed.y;\n    let g0 = bloxdValueNoise2dLattice(vec2i(tx.x, ty.x)) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(vec2i(tx.y, ty.y)) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(vec2i(tx.z, ty.z)) * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let nx = vec3f(dot(g0.xy, x0), dot(g1.xy, x1), dot(g2.xy, x2));\n    let ny = vec3f(dot(g0.zw, x0), dot(g1.zw, x1), dot(g2.zw, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * vec2f(dot(w * w, nx), dot(w * w, ny)));\n}\n\n// Smooth gradient noise (simplex) in 3D: one channel, 0-1, centred on 0.5\n// and mostly within 0.25-0.75; 0.5 at its grid's corners, e.g. at integer\n// coordinates that sum to a multiple of 3. Repeats along slanted directions,\n// the shortest about 34; a plane of constant z only every 362.\nfn bloxdGradientNoise3d(p: vec3f) -> f32 {\n    let s = floor(p + dot(p, vec3f(1.0 / 3.0)));\n    let x0 = p - s + dot(s, vec3f(1.0 / 6.0));\n    // One strict test, so ties (as at every integer p) step along x, then y.\n    let e = vec3f(step(x0.yz, x0.xy), select(0.0, 1.0, x0.z > x0.x));\n    let i1 = e * (1.0 - e.zxy);\n    let i2 = 1.0 - e.zxy * (1.0 - e);\n    let x1 = x0 - i1 + 1.0 / 6.0;\n    let x2 = x0 - i2 + 1.0 / 3.0;\n    let x3 = x0 - 0.5;\n    let k = vec2i(15, 109);\n    let c = vec3i(s);\n    let a = c.xy + c.z * k;\n    let o1 = vec3i(i1);\n    let o2 = vec3i(i2);\n    let g0 = bloxdValueNoise2dLattice(a).xyz * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1.xy + o1.z * k).xyz * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2.xy + o2.z * k).xyz * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + 1 + k).xyz * 2.0 - 1.0;\n    let d = vec4f(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3));\n    let n = vec4f(dot(g0, x0), dot(g1, x1), dot(g2, x2), dot(g3, x3));\n    var w = max(0.5 - d, vec4f(0.0));\n    w = w * w;\n    return saturate(0.5 + 33.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 4D: one channel, 0-1, centred on 0.5\n// and mostly within 0.3-0.7. Repeats along slanted directions, the shortest\n// about 14; a 3D cut of constant w only every 362. E.g. for seamless 2D loops,\n// with time on a circle in z and w.\nfn bloxdGradientNoise4d(p: vec4f) -> f32 {\n    let s = floor(p + dot(p, vec4f(0.309016994374947)));\n    let x0 = p - s + dot(s, vec4f(0.138196601125011));\n    // Each axis's rank by offset: corners step along the largest first.\n    let isX = step(x0.yzw, x0.xxx);\n    let isYZ = step(x0.zww, x0.yyz);\n    let rank = vec4f(isX.x + isX.y + isX.z, 1.0 - isX.x + isYZ.x + isYZ.y,\n        2.0 - isX.y - isYZ.x + isYZ.z, 3.0 - isX.z - isYZ.y - isYZ.z);\n    let i1 = saturate(rank - 2.0);\n    let i2 = saturate(rank - 1.0);\n    let i3 = saturate(rank);\n    let x1 = x0 - i1 + 0.138196601125011;\n    let x2 = x0 - i2 + 0.276393202250021;\n    let x3 = x0 - i3 + 0.414589803375032;\n    let x4 = x0 - 0.447213595499958;\n    let kz = vec2i(15, 109);\n    let kw = vec2i(195, 223);\n    let c = vec4i(s);\n    let a = c.xy + c.z * kz + c.w * kw;\n    let j1 = vec4i(i1);\n    let j2 = vec4i(i2);\n    let j3 = vec4i(i3);\n    let o1 = j1.xy + j1.z * kz + j1.w * kw;\n    let o2 = j2.xy + j2.z * kz + j2.w * kw;\n    let o3 = j3.xy + j3.z * kz + j3.w * kw;\n    let g0 = bloxdValueNoise2dLattice(a) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2) * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + o3) * 2.0 - 1.0;\n    let g4 = bloxdValueNoise2dLattice(a + 1 + kz + kw) * 2.0 - 1.0;\n    let d0 = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let d1 = vec2f(dot(x3, x3), dot(x4, x4));\n    let n0 = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    let n1 = vec2f(dot(g3, x3), dot(g4, x4));\n    var w0 = max(0.5 - d0, vec3f(0.0));\n    var w1 = max(0.5 - d1, vec2f(0.0));\n    w0 = w0 * w0;\n    w1 = w1 * w1;\n    return saturate(0.5 + 32.0 * (dot(w0 * w0, n0) + dot(w1 * w1, n1)));\n}\n\n// Texels along each side of the cloud texture.\nconst bloxdCloudTextureSize: i32 = 512;\n\n// The value the pack's bloxdCloudTexture hook gave this texel of the cloud\n// texture, which wraps. It's baked once: to move a pattern, offset the texels\n// you read. For no seam, the hook must repeat every bloxdCloudTextureSize too.\nfn bloxdCloudTexel(texel: vec2i) -> f32 { ... }\n\n// The signed distance, in texels, from a texel to the nearest of the other\n// kind (bloxdCloudTexture's values above 0 are one kind, the rest the other;\n// NaN may count as either), as the larger of |dx| and |dy|: negative from a\n// texel above 0, -1 or 1 beside an edge, capped at 16 either way. 0 where the\n// engine couldn't work it out.\nfn bloxdCloudSignedDistance(texel: vec2i) -> f32 { ... }\n\n// bloxdCloudSignedDistance counting only the texels ahead: those in the\n// quadrant the signs of direction point into, its edges along x and y included\n// (a 0 in direction counts as negative). From a texel where it's r, a march\n// that way, one texel along x or y at a time, can skip its next |r| - 1 steps.\nfn bloxdCloudSignedDistanceAhead(texel: vec2i, direction: vec2f) -> f32 { ... }\n\n// Using a fragment's position and normal, identify the block's world position.\n// Terrain looks half a block behind the face, and models 1/64 behind. Where\n// that point is inside a placed block model's own block, it gives that block.\nfn bloxdFragmentBlockPosition(position: vec3f, normal: vec3f) -> vec3i { ... }\n\nstruct BloxdVertexIn {\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n}\n\nstruct BloxdVertex {\n    position: vec3f,      // The render position output. Normals don't change.\n}\n\nstruct BloxdSurfaceIn {\n    colour: vec3f,        // RGB colour = texture * tint * ambient occlusion.\n    alpha: f32,           // Opacity.\n\n    // Enchanted items and armour only, all 0 for anything else.\n    enchantTier: u32,     // 1-5 for Tier 1-5.\n    enchantColour: vec4f, // RGB enchant colour, and its animated alpha.\n    enchantSpeed: f32,    // How fast the pattern moves, faster at higher tiers.\n\n    // Players and mobs only, 0 for anything else: RGB overlay colour, e.g. the\n    // red flash when hurt, and its alpha. bloxdLitColour mixes it into colour.\n    overlayColour: vec4f,\n\n    // These mean the same as in BloxdVertexIn, after the vertex hook.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n\n    // These are all 0 if the face has no texture. Most models use textureId 0.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\n// Each textureId has a name: bloxdTextureId followed by its texture pack file\n// name, e.g. bloxdTextureIdGrassTop for grass_top.png. For animated textures,\n// skip the frame number, e.g. bloxdTextureIdLava for lava0.png to lava7.png.\n// After bloxdTextureId, case and underscores don't matter.\n// See BLOCK_TEXTURES.md for a list of textureId names.\n\n// Raw RGBA colour of textureId at the given uv coordinates and round(mipLevel).\n// For animated textures, it takes the current animation frame into account.\n// Before tint and ambient occlusion. White if the face has no texture.\n// Faces with a texture of their own rather than an atlas one (players, mobs,\n// plants and other models) read it with textureId 0; other IDs read white.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexel(textureId: u32, uv: vec2f, mipLevel: f32) -> vec4f { ... }\n\n// Texel width and height of the textures bloxdTexel reads for round(mipLevel):\n// atlas textures, which all share the same size, or a face's own texture, e.g.\n// one player's skin. 1 by 1 for faces without any texture.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTextureSize(mipLevel: f32) -> vec2u { ... }\n\n// The 3x3 texels around uv, as bloxdTexel reads them at round(mipLevel): entry\n// (dy + 1) * 3 + dx + 1 is dx texels along u and dy along v, so [4] is uv's.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexelNeighbourhood(textureId: u32, uv: vec2f, mipLevel: f32) -> array<vec4f, 9> { ... }\n\nstruct BloxdSurface {\n    colour: vec3f,        // RGB colour output.\n#ifdef BLOXD_ALPHA\n    alpha: f32,           // Opacity output.\n#endif\n    emission: vec3f,      // Emissive RGB, added after lighting, before fog.\n    enchantColour: vec4f, // Enchant output, mixed in by bloxdLitColour.\n    overlayColour: vec4f, // Overlay output, mixed in by bloxdLitColour.\n}\n\n// blockLight, skyLight and heldLight are 0-1, from the 0-15 light levels on an\n// ease-out curve, e.g. 6->0.45, 12->0.92. They all exclude ambientLightColour.\n// bloxdLitColour lights a surface from these as the engine does.\nstruct BloxdLightIn {\n    litColour: vec3f,  // Lit and enchanted RGB colour, before emission and fog.\n    directional: f32,  // Summed Lambert from directional lights; 0 if none.\n    diffuse: vec3f,    // The material's RGB response to directional light.\n    emissive: vec3f,   // The material's RGB glow, added to directional light.\n    ambient: vec3f,    // RGB ambient colour, added to directional light.\n    blockLight: vec3f, // RGB block light; 0 when !bloxdLit().\n    skyLight: f32,     // Sky light; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n    skyLightColour: vec3f, // RGB colour of skyLight; 1 when !bloxdLit().\n    heldLight: vec3f,  // RGB held light; 0 when !bloxdLit() or no light held.\n    fogColour: vec3f,  // The game's RGB fog colour; 0 when the game has no fog.\n    fogAlpha: f32,     // 0 = no fog, 1 = only fogColour.\n\n    // These are the same as in BloxdSurfaceIn.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\nstruct BloxdLight {\n    colour: vec3f, // Final RGB colour, emission and fog included.\n}\n\n// Sunlight or moonlight reaching this fragment, along bloxdShadowDirection():\n// 0 in shadow, 1 lit. Falls as the sun or moon sets, and as faces turn away.\n// 1 on flags.emissive faces.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdShadow() -> f32 { ... }\n\n// Like bloxdShadow, but at a point between the camera (t = 0) and the fragment\n// (t = 1), t clamped. Blurred to whole blocks; players, mobs, items cast none.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadow(t: f32) -> f32 { ... }\n\n// The mean of bloxdAirShadow((i + offset) / count) for i = 0 to count - 1, in\n// one call. offset is clamped to 0-1, and count to 1 to 2^24.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadowSteps(offset: f32, count: u32) -> f32 { ... }\n\n#ifdef BLOXD_SCENE_DEPTH\n// The nearest opaque surface behind this fragment.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind { ... }\n#endif\n\nstruct BloxdOpaqueBehind {\n    hit: bool,       // False where nothing opaque is behind (sky).\n    position: vec3f, // The render position; 0 when !hit.\n    distance: f32,   // From the camera; 0 when !hit.\n}\n\n// The sky's colour in a direction, e.g. for reflections: what bloxdSkyLight\n// returns, or the skybox's in games with one. It has the Earth sky's small sun\n// disc, but not the fog or the day/night cycle's stars, sun and moon drawn over\n// the sky; in UI previews, one daytime colour. Where bloxdSkyLight discards,\n// so does the caller. Only valid in surface and light hooks other than\n// bloxdSkyLight, and in functions those hooks call.\nfn bloxdSky(direction: vec3f) -> vec3f { ... }\n\n// The Earth sky's colour at sky.position, as the engine draws it from sky's\n// luminance, turbidity, rayleigh, yCameraOffset and tint. For a sky of your\n// own, start from it and overwrite the colour.\nfn bloxdDefaultSkyLight(sky: BloxdSkyIn) -> BloxdSky { ... }\n\n// Sets how much of this sky pixel is covered, from 0 (clear, the default) to\n// 1; the last call counts. The stars, sun and moon show only through the share\n// left clear. Only the sky hook can use it; through bloxdSky it does nothing.\nfn bloxdSetCloudCover(cover: f32) { ... }\n\nstruct BloxdSkyIn {\n    position: vec3f,       // A render position on the Earth sky, far away.\n    direction: vec3f,      // Unit vector from the camera towards position.\n    screenPosition: vec2f, // This pixel, in pixels from the top left.\n\n    // The game's settings for the Earth sky, which bloxdDefaultSkyLight reads.\n    luminance: f32,        // Exposure, above 0: lower is brighter.\n    turbidity: f32,        // Haze: higher is hazier.\n    rayleigh: f32,         // Air scattering: higher is more saturated.\n    yCameraOffset: f32,    // Blocks below the camera the sky is seen from.\n    tint: vec3f,           // RGB colour the sky is multiplied by.\n\n    // Drawn over the sky after this hook, in order: fog, then the day/night\n    // cycle's stars, then its sun and moon. Opacities are 0 when hidden.\n    fogColour: vec3f,      // The game's RGB fog colour; 0 when it has no fog.\n    fogAlpha: f32,         // 0 = no fog, 1 = only fogColour.\n    sunOpacity: f32,\n    moonOpacity: f32,\n    starOpacity: f32,\n\n    // The game's light colours, as BloxdLightIn has them on lit blocks.\n    skyLightColour: vec3f,     // RGB colour of skyLight; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n}\n\nstruct BloxdSky {\n    colour: vec3f, // RGB colour output, before fog and dithering.\n}\n\nfn bloxdDefaultVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return BloxdVertex(vertex.position);\n}\n\nfn bloxdDefaultSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return BloxdSurface(\n        surface.colour,\n#ifdef BLOXD_ALPHA\n        surface.alpha,\n#endif\n        vec3f(0.0),\n        surface.enchantColour,\n        surface.overlayColour,\n    );\n}\n\n// Apply this fragment's fog to colour, as the engine does.\nfn bloxdApplyFog(colour: vec3f, light: BloxdLightIn) -> vec3f {\n    return mix(colour, light.fogColour, light.fogAlpha);\n}\n\n// How the face's material and angle light it: directional light on its\n// diffuse colour, plus its emissive and ambient terms, clamped to 0-1.\nfn bloxdShading(light: BloxdLightIn) -> vec3f {\n    let diffuse = light.directional * light.diffuse;\n    return saturate(diffuse + light.emissive + light.ambient);\n}\n\n// The world's light at this fragment: the brightest of block, sky and held\n// light, none below ambientLightColour.\nfn bloxdWorldLight(light: BloxdLightIn) -> vec3f {\n    let ambientLight = light.ambientLightColour;\n    let blockLight = ambientLight + light.blockLight * (1.0 - ambientLight);\n    let skyLight = mix(ambientLight, light.skyLightColour, light.skyLight);\n    let heldLight = ambientLight + light.heldLight * (1.0 - ambientLight);\n    return max(max(blockLight, skyLight), heldLight);\n}\n\n// The surface's colour lit as the engine does, before emission and fog:\n// mixed with overlayColour, then bloxdShading, then mixed with\n// enchantColour, then bloxdWorldLight.\nfn bloxdLitColour(surface: BloxdSurface, light: BloxdLightIn) -> vec3f {\n    let overlay = surface.overlayColour;\n    let overlaid = mix(surface.colour, overlay.rgb, overlay.a);\n    let shaded = bloxdShading(light) * overlaid;\n    let enchant = surface.enchantColour;\n    let enchanted = mix(shaded, enchant.rgb, enchant.a);\n    return max(enchanted * bloxdWorldLight(light), vec3f(0.0));\n}\n\nfn bloxdDefaultLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    let lit = bloxdLitColour(surface, light);\n    return BloxdLight(bloxdApplyFog(lit + surface.emission, light));\n}\n\n// If you want to override the default hooks, define some in your pack.\n// Each program only runs its own hooks: liquids use bloxdLiquid*; models,\n// such as block models, items, players and mobs, use bloxdModel*; terrain\n// uses bloxdTerrain*; and the Earth sky uses bloxdSkyLight. Skyboxes and\n// the sun, moon and stars don't use hooks.\n// To run the same code in more than one, call one function from each.\n// bloxdCloudTexel, bloxdCloudSignedDistance and bloxdCloudSignedDistanceAhead\n// need bloxdCloudTexture, which runs once per texel outside any draw: it can\n// call the noise functions, but no other function above, derivative or discard.\n\n// fn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky\n// fn bloxdCloudTexture(texel: vec2i) -> f32\n"
                        }, 7743: kk => {
                          kk.exports = "// Every hook here returns its engine default. Modify the return values to start\n// building a shader pack. If you delete a hook, the default is used instead.\n\n// All blocks but water and block models use terrain hooks.\n#ifndef BLOXD_STRICT\n// Strict games keep terrain where it is. Without the #ifndef, this hook would\n// turn the whole shader pack off there.\nfn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Water uses liquid hooks. To share code with another hook, define a function\n// and call it from both places.\n#ifndef BLOXD_STRICT\nfn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Models: block models such as slabs and plants, items, players and mobs.\n#ifndef BLOXD_STRICT\nfn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// The Earth sky, which most games show, uses the sky hook. Skyboxes and the\n// sun, moon and stars don't use hooks.\nfn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky {\n    return bloxdDefaultSkyLight(sky);\n}\n"
                        }, 7734: kk => {
                          kk.exports = "// WGSL's functions and types, as packs can use them. For reference only. Every\n// detail is in the WGSL spec (https://www.w3.org/TR/WGSL/#builtin-functions).\n\n// Not WGSL: these names say which types or sizes functions take and return.\n// Each is the same throughout a call: max(v, vec3f(0.0)), not max(v, 0.0).\n// ANY:     any scalar or vector, bool included.\n// NUMERIC: any non-bool scalar or vector.\n// FLOAT:   floating point NUMERIC types: f32, vec2f, vec3f or vec4f.\n// INT:     integer NUMERIC types: i32 or u32, or a vector of these.\n// SCALAR:  scalar NUMERIC types: i32, u32 or f32.\n// N/C/R:   any vector or matrix size: 2, 3 or 4.\n\n// Types:\n// Scalars: bool, i32, u32, f32.\n// Vectors: vecN<scalar>, or vecNf, vecNi and vecNu for f32, i32, u32.\n// Matrices: matCxR<f32>, C columns of R rows, or matCxRf for f32.\n// Arrays: array<type, length>, where length is a constant.\n// Pointers: ptr<function, type> and ptr<private, type>.\n// Constructors convert: f32(i), vec3f(0.5), vec4f(colour, 1.0), vec3i(normal).\n\n// With vectors, a function returning NUMERIC, FLOAT or INT works per component.\n// Outside its domain, such as sqrt(x) with x < 0, a function's result is\n// indeterminate, and can differ between GPUs. If constant arguments yield an\n// indeterminate result, as in sqrt(-1.0), the pack won't compile.\n\n// Firefox won't allow consts to call the following: mix, smoothstep, reflect,\n// refract, faceForward, transpose, determinant, quantizeToF16, modf, frexp,\n// ldexp, extractBits, insertBits, bitcast, pack* or unpack*. The same goes for\n// a var's starting value outside a function, and a switch case: use a let in a\n// function, or a literal or an if. In a let, give mix, smoothstep, transpose\n// or determinant one typed argument if all are plain numbers or consts made of\n// them, as in smoothstep(0.2f, 0.8, 0.5).\n\n// Absolute value, i.e. the value with positive sign and equal magnitude.\n// The most negative i32, -2147483648, is returned unchanged.\nfn abs(e: NUMERIC) -> NUMERIC { ... }\n\n// Keep e between low and high. Expects low to be no greater than high.\nfn clamp(e: NUMERIC, low: NUMERIC, high: NUMERIC) -> NUMERIC {\n    return min(max(e, low), high);\n}\n\n// The larger of e1 and e2.\nfn max(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e1 < e2);\n}\n\n// The smaller of e1 and e2.\nfn min(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e2 < e1);\n}\n\n// -1 for negative e. 1 for positive e. 0 otherwise. Rejects unsigned e (u32).\nfn sign(e: NUMERIC) -> NUMERIC {\n    return NUMERIC(e > NUMERIC(0)) - NUMERIC(e < NUMERIC(0));\n}\n\n// Inverse cosine (cos() -> e), in radians from 0 to bloxdPi.\n// Expects abs(e) <= 1.\nfn acos(e: FLOAT) -> FLOAT {\n    return atan2(sqrt(1.0 - e * e), e);\n}\n\n// Inverse hyperbolic cosine (cosh() -> e), at least 0. Expects e >= 1.\nfn acosh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e - 1.0));\n}\n\n// Inverse sine (sin() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\n// Expects abs(e) <= 1.\nfn asin(e: FLOAT) -> FLOAT {\n    return atan2(e, sqrt(1.0 - e * e));\n}\n\n// Inverse hyperbolic sine (sinh() -> e).\nfn asinh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e + 1.0));\n}\n\n// Inverse tangent (tan() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\nfn atan(e: FLOAT) -> FLOAT { ... }\n\n// Inverse tangent (tan() -> y/x), in radians from -bloxdPi to bloxdPi.\n// The signs of y and x determine the correct quadrant.\nfn atan2(y: FLOAT, x: FLOAT) -> FLOAT { ... }\n\n// Inverse hyperbolic tangent (tanh() -> e). Expects abs(e) < 1.\nfn atanh(e: FLOAT) -> FLOAT {\n    return log((1.0 + e) / (1.0 - e)) * 0.5;\n}\n\n// Round e up to a whole number: ceil(-1.5) gives -1.0.\nfn ceil(e: FLOAT) -> FLOAT { ... }\n\n// Cosine of e, an angle in radians.\nfn cos(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic cosine of e.\nfn cosh(e: FLOAT) -> FLOAT {\n    return (exp(e) + exp(-e)) * 0.5;\n}\n\n// Radians to degrees.\nfn degrees(e: FLOAT) -> FLOAT {\n    return e * 57.295779513082322865;\n}\n\n// 2.71828 to the power of e (log() -> e).\nfn exp(e: FLOAT) -> FLOAT { ... }\n\n// 2 to the power of e (log2() -> e).\nfn exp2(e: FLOAT) -> FLOAT { ... }\n\n// Round e down to a whole number: floor(-1.5) gives -2.0.\nfn floor(e: FLOAT) -> FLOAT { ... }\n\n// Multiply e1 by e2, then add e3. Offers better numeric precision on some GPUs.\nfn fma(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * e2 + e3;\n}\n\n// How far e is above floor(e), from 0 to 1: fract(-1.25) gives 0.75.\nfn fract(e: FLOAT) -> FLOAT {\n    return e - floor(e);\n}\n\n// 1 divided by sqrt(e). Expects e > 0.\nfn inverseSqrt(e: FLOAT) -> FLOAT {\n    return 1.0 / sqrt(e);\n}\n\n// Reverse frexp: e1 times the e2-th power of 2, e.g. ldexp(0.75, 1) gives 1.5.\nfn ldexp(e1: f32, e2: i32) -> f32 {\n    return e1 * exp2(f32(e2));\n}\n\nfn ldexp(e1: vecNf, e2: vecNi) -> vecNf {\n    return e1 * exp2(vecNf(e2));\n}\n\n// Natural logarithm (exp() -> e). Expects e > 0.\nfn log(e: FLOAT) -> FLOAT { ... }\n\n// Base 2 logarithm (exp2() -> e). Expects e > 0.\nfn log2(e: FLOAT) -> FLOAT { ... }\n\n// Linear interpolation (lerp) between e1 and e2 using interpolation factor e3,\n// which can be an f32 even when FLOAT is a vector.\nfn mix(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * (1.0 - e3) + e2 * e3;\n}\n\n// Raise e1 to the power of e2. Expects e1 >= 0.\nfn pow(e1: FLOAT, e2: FLOAT) -> FLOAT {\n    return exp2(e2 * log2(e1));\n}\n\n// Round e to f16 precision, keeping it an f32. Expects abs(e) <= 65504.\nfn quantizeToF16(e: FLOAT) -> FLOAT { ... }\n\n// Degrees to radians.\nfn radians(e: FLOAT) -> FLOAT {\n    return e * 0.017453292519943295474;\n}\n\n// Round e to the nearest whole number. Halves go to even: 2.5 gives 2.0.\nfn round(e: FLOAT) -> FLOAT { ... }\n\n// Keep e between 0 and 1.\nfn saturate(e: FLOAT) -> FLOAT {\n    return clamp(e, FLOAT(0.0), FLOAT(1.0));\n}\n\n// Sine of e, an angle in radians.\nfn sin(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic sine of e.\nfn sinh(e: FLOAT) -> FLOAT {\n    return (exp(e) - exp(-e)) * 0.5;\n}\n\n// A smooth step(): 0 at edge0, 1 at edge1, flat beyond and curved between.\nfn smoothstep(edge0: FLOAT, edge1: FLOAT, x: FLOAT) -> FLOAT {\n    let t = saturate((x - edge0) / (edge1 - edge0));\n    return t * t * (3.0 - 2.0 * t);\n}\n\n// Square root. Expects e >= 0.\nfn sqrt(e: FLOAT) -> FLOAT { ... }\n\n// 1 when x >= edge, else 0.\nfn step(edge: FLOAT, x: FLOAT) -> FLOAT {\n    return select(FLOAT(0.0), FLOAT(1.0), edge <= x);\n}\n\n// Tangent of e, an angle in radians.\nfn tan(e: FLOAT) -> FLOAT {\n    return sin(e) / cos(e);\n}\n\n// Hyperbolic tangent of e.\nfn tanh(e: FLOAT) -> FLOAT {\n    return sinh(e) / cosh(e);\n}\n\n// Round e towards 0: trunc(-1.5) gives -1.0.\nfn trunc(e: FLOAT) -> FLOAT { ... }\n\n// There's no mod(): x % y truncates, keeping x's sign.\n// For GLSL's mod(x, y), use x - y * floor(x / y).\n\n// For each float, separate the fractional part from the whole-number part.\n// Shaders can't name the return types, so use let result = modf(e).\n// Then result.whole is trunc(e), and result.fract is e - result.whole.\nfn modf(e: FLOAT) -> struct { fract: FLOAT, whole: FLOAT } { ... }\n\n// For each float, separate the fraction (mantissa) from the integer exponent.\n// .fract * exp2(.exp) = e, with abs(.fract) at least 0.5, but less than 1.0, so\n// frexp(1.5) gives .fract 0.75 and .exp 1. For 0.0, .fract is 0.0, .exp is 0.\n// Shaders can't name the return types, so use let result = frexp(e).\n// Then result.fract is the mantissa and result.exp is the integer exponent.\nfn frexp(e: f32) -> struct { fract: f32, exp: i32 } { ... }\nfn frexp(e: vecNf) -> struct { fract: vecNf, exp: vecNi } { ... }\n\n// Cross product: a vector at right angles to both e1 and e2, or 0 when they're\n// parallel.\nfn cross(e1: vec3f, e2: vec3f) -> vec3f {\n    return vec3f(\n        e1.y * e2.z - e1.z * e2.y,\n        e1.z * e2.x - e1.x * e2.z,\n        e1.x * e2.y - e1.y * e2.x,\n    );\n}\n\n// The distance between points e1 and e2.\nfn distance(e1: FLOAT, e2: FLOAT) -> f32 {\n    return length(e1 - e2);\n}\n\n// Dot product: the sum of e1[i] * e2[i]. With unit vectors, it's the cosine\n// of the angle between them.\nfn dot(e1: vecN<SCALAR>, e2: vecN<SCALAR>) -> SCALAR {\n    var sum = SCALAR(0);\n    for (var i = 0; i < N; i++) {\n        sum += e1[i] * e2[i];\n    }\n    return sum;\n}\n\n// e1 if dot(e2, e3) < 0, else -e1. faceForward(n, d, n) turns a normal n to\n// face against a direction d.\nfn faceForward(e1: vecNf, e2: vecNf, e3: vecNf) -> vecNf {\n    return select(-e1, e1, dot(e2, e3) < 0.0);\n}\n\n// The length of e, its distance from 0.\nfn length(e: vecNf) -> f32 {\n    return sqrt(dot(e, e));\n}\n\nfn length(e: f32) -> f32 {\n    return abs(e);\n}\n\n// Scale e to length 1, keeping its direction. Expects length(e) > 0.\nfn normalize(e: vecNf) -> vecNf {\n    return e / length(e);\n}\n\n// Direction e1 reflected off a surface with normal e2. Expects e2 to have\n// length 1.\nfn reflect(e1: vecNf, e2: vecNf) -> vecNf {\n    return e1 - 2.0 * dot(e2, e1) * e2;\n}\n\n// Direction e1 bent through a surface with normal e2, where e3 is the ratio\n// of refractive indices, e.g. 1.0/1.33 from air into water. 0 where it\n// reflects instead. Expects e1 and e2 to have length 1.\nfn refract(e1: vecNf, e2: vecNf, e3: f32) -> vecNf {\n    let k = 1.0 - e3 * e3 * (1.0 - dot(e2, e1) * dot(e2, e1));\n    if (k < 0.0) {\n        return vecNf(0.0);\n    }\n    return e3 * e1 - (e3 * dot(e2, e1) + sqrt(k)) * e2;\n}\n\n// How much e scales area or volume, negative if it flips. There's no inverse().\nfn determinant(e: matNxN<f32>) -> f32 { ... }\n\n// e with its rows and columns swapped.\nfn transpose(e: matCxR<f32>) -> matRxC<f32> {\n    var t: matRxC<f32>;\n    for (var col = 0; col < C; col++) {\n        for (var row = 0; row < R; row++) {\n            t[row][col] = e[col][row];\n        }\n    }\n    return t;\n}\n\n// Bit 0 is the lowest.\n\n// The number of 0 bits above the highest 1 bit: 32 when e is 0.\nfn countLeadingZeros(e: INT) -> INT { ... }\n\n// The number of 1 bits.\nfn countOneBits(e: INT) -> INT { ... }\n\n// The number of 0 bits below the lowest 1 bit: 32 when e is 0.\nfn countTrailingZeros(e: INT) -> INT { ... }\n\n// e's bits in reverse order: bit 0 swaps with bit 31, bit 1 with 30, etc.\nfn reverseBits(e: INT) -> INT { ... }\n\n// The count bits of e starting at bit offset, moved down to bit 0. For i32,\n// the highest of them also fills every bit above. Expects offset + count <= 32.\nfn extractBits(e: INT, offset: u32, count: u32) -> INT { ... }\n\n// e with count bits starting at bit offset replaced by the lowest count bits\n// of newbits. Expects offset + count <= 32.\nfn insertBits(e: INT, newbits: INT, offset: u32, count: u32) -> INT { ... }\n\n// The index of the highest 1 bit, or for a negative i32 the highest 0 bit.\n// All bits set (-1 as i32) when there's no such bit.\nfn firstLeadingBit(e: INT) -> INT { ... }\n\n// The index of the lowest 1 bit. All bits set (-1 as i32) when e is 0.\nfn firstTrailingBit(e: INT) -> INT { ... }\n\n// Whether every component of e is true.\nfn all(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (!e[i]) {\n            return false;\n        }\n    }\n    return true;\n}\n\n// Whether any component of e is true.\nfn any(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (e[i]) {\n            return true;\n        }\n    }\n    return false;\n}\n\n// Choose between f and t based on cond. The argument order may surprise you.\n// WGSL has no ternary operator (cond ? t : f). All arguments are evaluated.\n// When ANY is a vector, cond can be a vecN<bool>.\nfn select(f: ANY, t: ANY, cond: bool) -> ANY {\n    if (cond) {\n        return t;\n    }\n    return f;\n}\n\n// Read the bits of e as type TO, e.g. bitcast<u32>(x) for hashing.\n// TO and FROM are NUMERIC types of the same size.\nfn bitcast<TO>(e: FROM) -> TO { ... }\n\n// Floats packed into a u32's bits, and unpacked. The spec rounds halves up;\n// some GPUs round them to even.\n\n// Pack four floats, clamped to -1 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8snorm(e: vec4f) -> u32 {\n    let v = vec4i(floor(0.5 + 127.0 * clamp(e, vec4f(-1.0), vec4f(1.0))));\n    let bytes = bitcast<vec4u>(v) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack four floats, clamped to 0 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8unorm(e: vec4f) -> u32 {\n    let bytes = vec4u(floor(0.5 + 255.0 * saturate(e)));\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack two floats, clamped to -1 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16snorm(e: vec2f) -> u32 {\n    let v = vec2i(floor(0.5 + 32767.0 * clamp(e, vec2f(-1.0), vec2f(1.0))));\n    let halves = bitcast<vec2u>(v) & vec2u(0xffff);\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats, clamped to 0 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16unorm(e: vec2f) -> u32 {\n    let halves = vec2u(floor(0.5 + 65535.0 * saturate(e)));\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats into a u32 as f16s: e.x in bits 0-15, e.y above.\n// Expects abs(e) <= 65504.\nfn pack2x16float(e: vec2f) -> u32 { ... }\n\n// Reverse pack4x8snorm: four floats from -1 to 1.\nfn unpack4x8snorm(e: u32) -> vec4f {\n    let v = bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n    return max(vec4f(v) / 127.0, vec4f(-1.0));\n}\n\n// Reverse pack4x8unorm: four floats from 0 to 1.\nfn unpack4x8unorm(e: u32) -> vec4f {\n    let v = (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n    return vec4f(v) / 255.0;\n}\n\n// Reverse pack2x16snorm: two floats from -1 to 1.\nfn unpack2x16snorm(e: u32) -> vec2f {\n    let v = bitcast<vec2i>(vec2u(e) << vec2u(16, 0)) >> vec2u(16);\n    return max(vec2f(v) / 32767.0, vec2f(-1.0));\n}\n\n// Reverse pack2x16unorm: two floats from 0 to 1.\nfn unpack2x16unorm(e: u32) -> vec2f {\n    let v = (vec2u(e) >> vec2u(0, 16)) & vec2u(0xffff);\n    return vec2f(v) / 65535.0;\n}\n\n// Reverse pack2x16float.\nfn unpack2x16float(e: u32) -> vec2f { ... }\n\n// Four 8-bit integers in a u32. These come from a WGSL language extension that\n// Chrome and Edge have had since version 123, and Firefox and Safari since\n// their first WebGPU release; a pack calling one won't compile in an older\n// browser.\n\n// Pack the lowest 8 bits of each of e's i32s into a u32: e.x in bits 0-7, etc.\nfn pack4xI8(e: vec4i) -> u32 {\n    let bytes = bitcast<vec4u>(e) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Like pack4xI8, for u32s.\nfn pack4xU8(e: vec4u) -> u32 {\n    let bytes = e & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// pack4xI8, with e clamped to -128 to 127 first.\nfn pack4xI8Clamp(e: vec4i) -> u32 {\n    return pack4xI8(clamp(e, vec4i(-128), vec4i(127)));\n}\n\n// pack4xU8, with e clamped to 0 to 255 first.\nfn pack4xU8Clamp(e: vec4u) -> u32 {\n    return pack4xU8(clamp(e, vec4u(0), vec4u(255)));\n}\n\n// Reverse pack4xI8: four i32s from -128 to 127.\nfn unpack4xI8(e: u32) -> vec4i {\n    return bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n}\n\n// Reverse pack4xU8: four u32s from 0 to 255.\nfn unpack4xU8(e: u32) -> vec4u {\n    return (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n}\n\n// dot() of the 4 i32s in e1 and e2, as unpack4xI8 reads them.\nfn dot4I8Packed(e1: u32, e2: u32) -> i32 {\n    return dot(unpack4xI8(e1), unpack4xI8(e2));\n}\n\n// dot() of the 4 u32s in e1 and e2, as unpack4xU8 reads them.\nfn dot4U8Packed(e1: u32, e2: u32) -> u32 {\n    return dot(unpack4xU8(e1), unpack4xU8(e2));\n}\n\n// Derivatives: how much e changes from one pixel to the next. Only in code a\n// surface or light hook reaches, and not where a per-fragment value, such as\n// a hook input, decides whether the call runs:\n// - inside an if, loop or switch that tests one\n// - after an early return under such a test\n// - right of a && or || that starts with one\n// Coarse versions can share one value across each 2x2 block of pixels; Fine\n// versions can't. The plain names might be either, chosen by the GPU.\n\n// The change in e from this pixel to the one on its right.\nfn dpdx(e: FLOAT) -> FLOAT { ... }\nfn dpdxCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdxFine(e: FLOAT) -> FLOAT { ... }\n\n// The change in e from this pixel to the one above it, same behaviour as GLSL.\n// Normally in WGSL, dpdy looks at the one below, so the engine negates it.\nfn dpdy(e: FLOAT) -> FLOAT { ... }\nfn dpdyCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdyFine(e: FLOAT) -> FLOAT { ... }\n\n// The total magnitude of changes in e to the right and above.\nfn fwidth(e: FLOAT) -> FLOAT {\n    return abs(dpdx(e)) + abs(dpdy(e));\n}\n\n// fwidth, from the Coarse derivatives.\nfn fwidthCoarse(e: FLOAT) -> FLOAT {\n    return abs(dpdxCoarse(e)) + abs(dpdyCoarse(e));\n}\n\n// fwidth, from the Fine derivatives.\nfn fwidthFine(e: FLOAT) -> FLOAT {\n    return abs(dpdxFine(e)) + abs(dpdyFine(e));\n}\n\n// Not available in packs, and what to use instead:\n// - f16: use f32. quantizeToF16 rounds to f16 precision, and pack2x16float\n//   stores two f16s in a u32.\n// - Textures, samplers and texture*: surface and light hooks can read atlas\n//   textures with bloxdTexel, bloxdTexelNeighbourhood and bloxdTextureSize,\n//   and any hook can read a built-in noise texture through the noise\n//   functions (bloxdValueNoise* and bloxdGradientNoise*).\n// - Buffers, buffer* and arrayLength: put data in a const array<type, length>.\n// - Atomics, atomic*, storageBarrier, textureBarrier, workgroupBarrier and\n//   workgroupUniformLoad: use a var. Each vertex and pixel gets its own.\n// - subgroup* and quad*: dpdx and dpdy give changes from one pixel to the next.\n"
                        }
                      }; Object.freeze(modules);
                      for (const kk in modules) Object.freeze(modules[kk]);