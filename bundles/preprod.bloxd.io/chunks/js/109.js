export const id = 109;
export const ids = [109, 133];
export const modules = {
    8294: (ZZ, fZ, QZ) => {
        QZ.r(fZ), QZ.d(fZ, {
          default: () => Cy
        });
        var aZ = QZ(74),
          sZ = QZ(1360),
          GZ = QZ.n(sZ),
          pZ = QZ(1973),
          yZ = QZ(1979),
          rZ = QZ(20),
          NZ = QZ(92),
          gZ = QZ(8299),
          IZ = QZ(8308),
          CZ = QZ(8310),
          KZ = QZ(5822),
          vZ = QZ(1395);
        const uZ = "/textures/docs/icons";

        function qZ(ZZ) {
          let {
            name: fZ,
            isTinted: QZ,
            className: aZ,
            style: sZ
          } = ZZ;
          const pZ = `${uZ}/${fZ}.png`;
          return QZ ? (0, vZ.jsxs)("span", {
            className: GZ()("DocsPixelIcon", "Tinted", aZ),
            "aria-hidden": "true",
            style: sZ,
            children: [(0, vZ.jsx)("span", {
              className: "DocsPixelIconTint",
              style: {
                maskImage: `url("${pZ}")`,
                WebkitMaskImage: `url("${pZ}")`
              }
            }), (0, vZ.jsx)("img", {
              src: pZ,
              alt: ""
            })]
          }) : (0, vZ.jsx)("img", {
            className: GZ()("DocsPixelIcon", aZ),
            src: pZ,
            alt: "",
            "aria-hidden": "true",
            style: sZ
          })
        }
        const zZ = 1500;

        function hZ() {
          const [ZZ, fZ] = (0, aZ.useState)(null);
          (0, aZ.useEffect)((() => {
            if (null === ZZ) return;
            const QZ = setTimeout((() => {
              fZ(null)
            }), zZ);
            return () => {
              clearTimeout(QZ)
            }
          }), [ZZ]);
          return [ZZ, ZZ => {
            (0, KZ.h)(ZZ).then((() => {
              fZ({
                text: ZZ,
                failed: !1
              })
            }), (QZ => {
              console.error("Could not copy to the clipboard", QZ), fZ({
                text: ZZ,
                failed: !0
              })
            }))
          }]
        }

        function oZ(ZZ) {
          let {
            text: fZ,
            label: QZ,
            className: aZ
          } = ZZ;
          const [sZ, pZ] = hZ(), yZ = !1 === (null === sZ || void 0 === sZ ? void 0 : sZ.failed);
          return (0, vZ.jsxs)("button", {
            type: "button",
            className: GZ()("DocsCopyButton", aZ, {
              Copied: yZ
            }),
            title: "Copy to clipboard",
            "aria-label": QZ ? void 0 : `Copy ${fZ}`,
            onClick: ZZ => {
              ZZ.stopPropagation(), pZ(fZ)
            },
            children: [(0, vZ.jsx)(qZ, {
              name: yZ ? "check" : "copy"
            }), QZ && (0, vZ.jsx)("span", {
              children: yZ ? "Copied" : null !== sZ && void 0 !== sZ && sZ.failed ? "Copy failed" : QZ
            })]
          })
        }
        const nZ = "vec[234N][fiuh]?|mat[234CRN]x[234CRN][fh]?",
          JZ = new RegExp(`(?:${nZ}|array|ptr)<[^<>]*(?:<[^<>]*>[^<>]*)?>|(?:vec[234N][fiuh]|mat[234CRN]x[234CRN][fh]|f32|f16|i32|u32)\\b`, "y");

        function cZ(ZZ, fZ) {
          let QZ = "",
            aZ = 0;
          for (; aZ < ZZ.length;) {
            var sZ;
            const GZ = null !== (sZ = ZZ[aZ - 1]) && void 0 !== sZ ? sZ : " ",
              pZ = !/[\w`#.]/.test(GZ) ? bZ(ZZ, aZ, fZ) : 0;
            pZ > 0 ? (QZ += `\`${ZZ.slice(aZ,aZ+pZ)}\``, aZ += pZ) : (QZ += ZZ[aZ], aZ++)
          }
          return QZ
        }

        function bZ(ZZ, fZ, QZ) {
          var aZ;
          const sZ = ZZ.slice(fZ),
            GZ = /^#(?:ifdef|ifndef|else|endif|define)\b/.exec(sZ);
          if (GZ) return GZ[0].length;
          const pZ = /^[\w-]+\.(?:png|md|wgsl|json|zip)\b/.exec(sZ);
          if (pZ) return pZ[0].length;
          JZ.lastIndex = 0;
          const yZ = JZ.exec(sZ);
          if (yZ) return yZ[0].length + WZ(sZ, yZ[0].length);
          const rZ = /^!?([A-Za-z_]\w*)/.exec(sZ);
          if (!rZ) return 0;
          const NZ = rZ[1],
            gZ = /^(?:bloxd[A-Z0-9]|Bloxd[A-Z]|BLOXD_)/.test(NZ);
          let IZ = rZ[0].length;
          if ((gZ || /^[a-z]/.test(NZ)) && "*" === sZ[IZ] && !/\w/.test(null !== (aZ = sZ[IZ + 1]) && void 0 !== aZ ? aZ : "")) return IZ + 1;
          const CZ = /^<[\w<>, ]*>/.exec(sZ.slice(IZ)),
            KZ = IZ + (CZ && QZ.has(NZ) ? CZ[0].length : 0),
            vZ = WZ(sZ, KZ);
          if (vZ > 0 && (gZ || QZ.has(NZ))) IZ = KZ + vZ;
          else if (!gZ && ! function(ZZ, fZ) {
              return fZ.has(ZZ) && !AZ.has(ZZ) || /^[a-z][a-z0-9]*[A-Z0-9]\w*$/.test(ZZ)
            }(NZ, QZ)) return 0;
          const uZ = /^(?:\.[A-Za-z_]\w*)+/.exec(sZ.slice(IZ));
          return IZ + (uZ ? uZ[0].length : 0)
        }
        const AZ = new Set("abs all any ceil clamp cross degrees distance dot exp floor length log max min pow radians round select sign step".split(" "));

        function WZ(ZZ, fZ) {
          if ("(" !== ZZ[fZ]) return 0;
          let QZ = 0;
          for (let aZ = fZ; aZ < ZZ.length; aZ++)
            if ("(" === ZZ[aZ]) QZ++;
            else if (")" === ZZ[aZ] && (QZ--, 0 === QZ)) return aZ - fZ + 1;
          return 0
        }

        function SZ(ZZ, fZ) {
          const QZ = [];
          let aZ = [],
            sZ = [],
            GZ = !1;
          const pZ = () => {
              aZ.length > 0 && (QZ.push(cZ(aZ.join(" "), fZ)), aZ = [])
            },
            yZ = () => {
              sZ.length > 0 && (QZ.push(sZ.map((ZZ => `- ${cZ(ZZ,fZ)}`)).join("\n")), sZ = []), GZ = !1
            };
          for (const rZ of ZZ) {
            const ZZ = /^([A-Z][A-Z/]+):\s+(.*)$/.exec(rZ);
            "" === rZ.trim() ? (pZ(), yZ()) : rZ.startsWith("- ") ? (pZ(), sZ.push(rZ.slice(2))) : ZZ ? (pZ(), sZ.push(`**${ZZ[1]}**: ${ZZ[2]}`)) : /^\s/.test(rZ) && sZ.length > 0 ? sZ[sZ.length - 1] += ` ${rZ.trim()}` : GZ ? sZ.push(rZ) : /^\w+:$/.test(rZ) && 0 === aZ.length ? (yZ(), aZ.push(rZ), pZ(), GZ = !0) : (yZ(), aZ.push(rZ))
          }
          return pZ(), yZ(), QZ.join("\n\n")
        }
        gZ.d.registerLanguage("javascript", IZ.b), gZ.d.registerLanguage("typescript", CZ.e), gZ.d.registerLanguage("wgsl", (function(ZZ) {
          return {
            name: "WGSL",
            keywords: {
              keyword: "alias break case const const_assert continue continuing default discard else fn for if let loop override return struct switch var while private function",
              type: "bool f16 f32 i32 u32 array atomic ptr",
              literal: ["true", "false"]
            },
            contains: [ZZ.C_LINE_COMMENT_MODE, ZZ.C_BLOCK_COMMENT_MODE, {
              scope: "meta",
              match: /^\s*#(?:ifdef|ifndef|else|endif|define)\b.*$/
            }, {
              scope: "type",
              match: new RegExp(`\\b(?:${nZ}|Bloxd\\w*)\\b`)
            }, {
              scope: "number",
              match: /\b(?:0[xX][0-9a-fA-F]+|\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)[fhiu]?\b/
            }, {
              scope: "title.function",
              match: /\b(?!(?:if|for|while|switch|return|loop)\b)[A-Za-z_]\w*(?=\s*(?:<[\w<>, ]*>)?\()/
            }]
          }
        }));
        const LZ = {
            js: "javascript",
            ts: "typescript",
            javascript: "javascript",
            typescript: "typescript",
            wgsl: "wgsl"
          },
          eZ = {
            javascript: "JavaScript",
            typescript: "TypeScript",
            wgsl: "WGSL"
          },
          MZ = 24;

        function XZ(ZZ) {
          let {
            code: fZ,
            lang: QZ,
            compact: sZ = !1
          } = ZZ;
          const pZ = (0, aZ.useMemo)((() => function(ZZ, fZ) {
              const QZ = LZ[fZ];
              return QZ ? gZ.d.highlight(ZZ, {
                language: QZ
              }).value : ZZ.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
            }(fZ, QZ)), [fZ, QZ]),
            yZ = fZ.split("\n").length,
            rZ = !sZ && yZ > MZ + 6,
            [NZ, IZ] = (0, aZ.useState)(!1),
            CZ = LZ[QZ];
          return (0, vZ.jsxs)("div", {
            className: GZ()("DocsCodeBlock", {
              Compact: sZ,
              Collapsed: rZ && !NZ
            }),
            children: [!sZ && (0, vZ.jsxs)("div", {
              className: "DocsCodeBlockHeader",
              children: [(0, vZ.jsx)("span", {
                className: "DocsCodeBlockLanguage",
                children: CZ ? eZ[CZ] : "Text"
              }), (0, vZ.jsx)(oZ, {
                text: fZ,
                label: "Copy"
              })]
            }), (0, vZ.jsx)("pre", {
              children: (0, vZ.jsx)("code", {
                className: "hljs",
                dangerouslySetInnerHTML: {
                  __html: pZ
                }
              })
            }), rZ && (0, vZ.jsxs)("button", {
              type: "button",
              className: "DocsCodeBlockExpand",
              "aria-expanded": NZ,
              onClick: () => {
                IZ(!NZ)
              },
              children: [(0, vZ.jsx)(qZ, {
                name: NZ ? "chevron-up" : "chevron-down"
              }), NZ ? "Show less" : `Show all ${yZ} lines`]
            })]
          })
        }
        var dZ = QZ(8338);
        var EZ = QZ(8316);
        const tZ = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;

        function iZ(ZZ) {
          const fZ = new Map;
          let QZ, aZ = [],
            sZ = !1;
          const GZ = () => {
            QZ && fZ.set(QZ.name, QZ.lines.join("\n").trimEnd())
          };
          for (const pZ of ZZ.split("\n")) {
            const ZZ = pZ.match(tZ);
            sZ || pZ.startsWith("/*") ? (sZ || (GZ(), QZ = void 0), aZ.push(pZ), sZ = !pZ.includes("*/")) : ZZ ? (GZ(), QZ = {
              name: ZZ[1],
              lines: [...aZ, pZ]
            }, aZ = []) : QZ && (pZ.startsWith(" ") || pZ.startsWith("\t") || /^[}\])|]/.test(pZ)) ? QZ.lines.push(pZ) : QZ && "" !== pZ.trim() && (GZ(), QZ = void 0)
          }
          return GZ(), fZ
        }
        var HZ = QZ(8329),
          PZ = QZ(8331),
          UZ = QZ(8333);
        const kZ = "# Block Textures\n\nThe 1034 block textures a shader pack can name, the texture pack files and the\nblocks that use them. After `bloxdTextureId`, case and underscores don't matter,\nso `bloxdTextureIdGrassTop` and `bloxdTextureId_grass_top` are the same texture.\nAnimated textures are named without their frame number.\nSee `bloxdTexel` in `bloxd-api.wgsl` for how to read them.\n\n| Name                                           | File                                          | Blocks |\n| ---------------------------------------------- | --------------------------------------------- | --- |\n| `bloxdTextureIdAlloyKilnBack`                  | `alloy_kiln_back.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnFront`                 | `alloy_kiln_front.png`                        | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSide`                  | `alloy_kiln_side.png`                         | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnSideRunning`           | `alloy_kiln_side_running0.png` (0-3)          | Alloy Kiln |\n| `bloxdTextureIdAlloyKilnTop`                   | `alloy_kiln_top.png`                          | Alloy Kiln |\n| `bloxdTextureIdAndesiteBrick`                  | `andesite_brick.png`                          | Andesite Bricks, Andesite Bricks Slab, Andesite Bricks Stairs |\n| `bloxdTextureIdAppleBlockBottom`               | `apple_block_bottom.png`                      | Apple Block |\n| `bloxdTextureIdAppleBlockSide`                 | `apple_block_side.png`                        | Apple Block |\n| `bloxdTextureIdAppleBlockTop`                  | `apple_block_top.png`                         | Apple Block |\n| `bloxdTextureIdArmourLuckyBlock`               | `armour_lucky_block.png`                      | Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockRare`           | `armour_lucky_block_rare.png`                 | Rare Armour Lucky Block |\n| `bloxdTextureIdArmourLuckyBlockSuper`          | `armour_lucky_block_super.png`                | Super Armour Lucky Block |\n| `bloxdTextureIdAsh`                            | `ash.png`                                     | Ash |\n| `bloxdTextureIdAtomicBenchSide`                | `atomic_bench_side.png`                       | Atomic Bench |\n| `bloxdTextureIdAtomicBenchTop`                 | `atomic_bench_top.png`                        | Atomic Bench |\n| `bloxdTextureIdAtomicBombSide`                 | `atomic_bomb_side.png`                        | Atomic Bomb |\n| `bloxdTextureIdAtomicBombTop`                  | `atomic_bomb_top.png`                         | Atomic Bomb |\n| `bloxdTextureIdAtomicSpire`                    | `atomic_spire.png`                            | _Atomic Spire |\n| `bloxdTextureIdAutoBenchBack`                  | `auto_bench_back.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchFront`                 | `auto_bench_front.png`                        | Assembler |\n| `bloxdTextureIdAutoBenchSide`                  | `auto_bench_side.png`                         | Assembler |\n| `bloxdTextureIdAutoBenchSideRunning`           | `auto_bench_side_running0.png` (0-3)          | Assembler |\n| `bloxdTextureIdAutoBenchTop`                   | `auto_bench_top.png`                          | Assembler |\n| `bloxdTextureIdAutocrafterBottom`              | `autocrafter_bottom.png`                      | Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteBottom`        | `autocrafter_lunite_bottom.png`               | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterLuniteSide`          | `autocrafter_lunite_side.png`                 | Lunite Auto Crafter |\n| `bloxdTextureIdAutocrafterSide`                | `autocrafter_side.png`                        | Auto Crafter |\n| `bloxdTextureIdBananaBlockSide`                | `banana_block_side.png`                       | Banana Block |\n| `bloxdTextureIdBananaBlockTop`                 | `banana_block_top.png`                        | Banana Block |\n| `bloxdTextureIdBatteryCasing`                  | `battery_casing.png`                          | Battery Casing, Battery Controller |\n| `bloxdTextureIdBatteryCell`                    | `battery_cell.png`                            | Battery Cell |\n| `bloxdTextureIdBatteryCellBottom`              | `battery_cell_bottom.png`                     | Battery Cell |\n| `bloxdTextureIdBatteryCellRunning`             | `battery_cell_running0.png` (0-3)             | Battery Cell |\n| `bloxdTextureIdBatteryCellTop`                 | `battery_cell_top.png`                        | Battery Cell |\n| `bloxdTextureIdBatteryControllerFront`         | `battery_controller_front.png`                | Battery Controller |\n| `bloxdTextureIdBatteryControllerFrontRunning`  | `battery_controller_front_running0.png` (0-3) | Battery Controller |\n| `bloxdTextureIdBeacon`                         | `beacon.png`                                  | Beacon |\n| `bloxdTextureIdBedrock`                        | `bedrock.png`                                 | Bedrock |\n| `bloxdTextureIdBeetrootBlockBottom`            | `beetroot_block_bottom.png`                   | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockSide`              | `beetroot_block_side.png`                     | Beetroot Block |\n| `bloxdTextureIdBeetrootBlockTop`               | `beetroot_block_top.png`                      | Beetroot Block |\n| `bloxdTextureIdBeltDropSide`                   | `belt_drop_side.png`                          | Belt Drop |\n| `bloxdTextureIdBeltDropTop`                    | `belt_drop_top.png`                           | Belt Drop |\n| `bloxdTextureIdBeltLiftSide`                   | `belt_lift_side.png`                          | Belt Lift |\n| `bloxdTextureIdBeltLiftTop`                    | `belt_lift_top.png`                           | Belt Lift |\n| `bloxdTextureIdBeltLoaderSlabFront`            | `belt_loader_slab_front.png`                  | Belt Loader |\n| `bloxdTextureIdBeltLoaderTop`                  | `belt_loader_top.png`                         | Belt Loader |\n| `bloxdTextureIdBeltTunnelBack`                 | `belt_tunnel_back.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelExitTop`              | `belt_tunnel_exit_top.png`                    | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelMouth`                | `belt_tunnel_mouth.png`                       | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelSide`                 | `belt_tunnel_side.png`                        | Belt Tunnel |\n| `bloxdTextureIdBeltTunnelTop`                  | `belt_tunnel_top.png`                         | Belt Tunnel |\n| `bloxdTextureIdBlackConcrete`                  | `black_concrete.png`                          | Black Concrete, Black Concrete Slab, Black Concrete Stairs |\n| `bloxdTextureIdBlackGlazedTerracotta`          | `black_glazed_terracotta.png`                 | Black Ceramic |\n| `bloxdTextureIdBlackPlanks`                    | `black_planks.png`                            | Black Planks |\n| `bloxdTextureIdBlackPortal`                    | `black_portal0.png` (0-3)                     | Black Portal |\n| `bloxdTextureIdBlackSpawnBlockSide`            | `black_spawn_block_side.png`                  | Spawn Block (Black) |\n| `bloxdTextureIdBlackSpawnBlockTop`             | `black_spawn_block_top.png`                   | Spawn Block (Black) |\n| `bloxdTextureIdBlockDestroyerTntSide`          | `block_destroyer_tnt_side.png`                | Block Destroyer TNT |\n| `bloxdTextureIdBlockDestroyerTntTop`           | `block_destroyer_tnt_top.png`                 | Block Destroyer TNT |\n| `bloxdTextureIdBlueConcrete`                   | `blue_concrete.png`                           | Blue Concrete, Blue Concrete Slab, Blue Concrete Stairs |\n| `bloxdTextureIdBlueGenSpawnCoal`               | `blue_gen_spawn_coal.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnIron`               | `blue_gen_spawn_iron.png`                     | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGenSpawnTop`                | `blue_gen_spawn_top.png`                      | Generator Spawn Block (Blue) |\n| `bloxdTextureIdBlueGlazedTerracotta`           | `blue_glazed_terracotta.png`                  | Blue Ceramic |\n| `bloxdTextureIdBlueLuckyBlock`                 | `blue_lucky_block.png`                        | Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockRare`             | `blue_lucky_block_rare.png`                   | Rare Armour Lucky Block |\n| `bloxdTextureIdBlueLuckyBlockSuper`            | `blue_lucky_block_super.png`                  | Super Armour Lucky Block |\n| `bloxdTextureIdBluePlanks`                     | `blue_planks.png`                             | Blue Planks |\n| `bloxdTextureIdBluePortal`                     | `blue_portal0.png` (0-3)                      | Blue Portal |\n| `bloxdTextureIdBlueSpawnBlockSide`             | `blue_spawn_block_side.png`                   | Spawn Block (Blue) |\n| `bloxdTextureIdBlueSpawnBlockTop`              | `blue_spawn_block_top.png`                    | Goal Block (Blue), Spawn Block (Blue) |\n| `bloxdTextureIdBoneBlockSide`                  | `bone_block_side.png`                         | Bone Block |\n| `bloxdTextureIdBoneBlockTop`                   | `bone_block_top.png`                          | Bone Block |\n| `bloxdTextureIdBookshelf`                      | `bookshelf.png`                               | Bookshelf |\n| `bloxdTextureIdBookshelf1`                     | `bookshelf_1.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf2`                     | `bookshelf_2.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf3`                     | `bookshelf_3.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf4`                     | `bookshelf_4.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelf5`                     | `bookshelf_5.png`                             | Bookshelf |\n| `bloxdTextureIdBookshelfEmpty`                 | `bookshelf_empty.png`                         | Empty Bookshelf |\n| `bloxdTextureIdBouncyBombBlock`                | `bouncy_bomb_block.png`                       | Bouncy Bomb Block |\n| `bloxdTextureIdBowlingAlleyFloor`              | `bowling_alley_floor.png`                     | Bowling Alley Floor |\n| `bloxdTextureIdBreadBlockBack`                 | `bread_block_back.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockFront`                | `bread_block_front.png`                       | Bread Block |\n| `bloxdTextureIdBreadBlockSide`                 | `bread_block_side.png`                        | Bread Block |\n| `bloxdTextureIdBreadBlockTop`                  | `bread_block_top.png`                         | Bread Block |\n| `bloxdTextureIdBrick`                          | `brick.png`                                   | Bricks, Bricks Slab, Bricks Stairs |\n| `bloxdTextureIdBrownConcrete`                  | `brown_concrete.png`                          | Brown Concrete, Brown Concrete Slab, Brown Concrete Stairs |\n| `bloxdTextureIdBrownGlazedTerracotta`          | `brown_glazed_terracotta.png`                 | Brown Ceramic |\n| `bloxdTextureIdBrownMushroomBlock`             | `brown_mushroom_block.png`                    | Brown Mushroom Block |\n| `bloxdTextureIdBrownPlanks`                    | `brown_planks.png`                            | Brown Planks |\n| `bloxdTextureIdBrownPortal`                    | `brown_portal0.png` (0-3)                     | Brown Portal |\n| `bloxdTextureIdBrownSpawnBlockSide`            | `brown_spawn_block_side.png`                  | Spawn Block (Brown) |\n| `bloxdTextureIdBrownSpawnBlockTop`             | `brown_spawn_block_top.png`                   | Spawn Block (Brown) |\n| `bloxdTextureIdBuildingLuckyBlock`             | `building_lucky_block.png`                    | Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockRare`         | `building_lucky_block_rare.png`               | Rare Building Lucky Block |\n| `bloxdTextureIdBuildingLuckyBlockSuper`        | `building_lucky_block_super.png`              | Super Building Lucky Block |\n| `bloxdTextureIdBurnerDrillBack`                | `burner_drill_back.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillBottom`              | `burner_drill_bottom.png`                     | Burner Drill |\n| `bloxdTextureIdBurnerDrillFront`               | `burner_drill_front.png`                      | Burner Drill |\n| `bloxdTextureIdBurnerDrillSide`                | `burner_drill_side.png`                       | Burner Drill |\n| `bloxdTextureIdBurnerDrillSideRunning`         | `burner_drill_side_running0.png` (0-3)        | Burner Drill |\n| `bloxdTextureIdBurnerDrillTop`                 | `burner_drill_top.png`                        | Burner Drill |\n| `bloxdTextureIdCactusDry`                      | `cactus_dry.png`                              | Dry Fat Cactus |\n| `bloxdTextureIdCactusTop`                      | `cactus_top.png`                              | Fat Cactus |\n| `bloxdTextureIdCarrotBlockBottom`              | `carrot_block_bottom.png`                     | Carrot Block |\n| `bloxdTextureIdCarrotBlockSide`                | `carrot_block_side.png`                       | Carrot Block |\n| `bloxdTextureIdCarrotBlockTop`                 | `carrot_block_top.png`                        | Carrot Block, Carrot Helper |\n| `bloxdTextureIdCarvedMessyStone`               | `carved_messy_stone.png`                      | Carved Messy Stone |\n| `bloxdTextureIdCarvedPumpkin`                  | `carved_pumpkin.png`                          | Carved Pumpkin |\n| `bloxdTextureIdCentrifugeBack`                 | `centrifuge_back.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeBackRunning`          | `centrifuge_back_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeBottom`               | `centrifuge_bottom.png`                       | Centrifuge |\n| `bloxdTextureIdCentrifugeSide`                 | `centrifuge_side.png`                         | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlip`             | `centrifuge_side_flip.png`                    | Centrifuge |\n| `bloxdTextureIdCentrifugeSideFlipRunning`      | `centrifuge_side_flip_running0.png` (0-3)     | Centrifuge |\n| `bloxdTextureIdCentrifugeSideRunning`          | `centrifuge_side_running0.png` (0-3)          | Centrifuge |\n| `bloxdTextureIdCentrifugeTop`                  | `centrifuge_top.png`                          | Centrifuge |\n| `bloxdTextureIdChalk`                          | `chalk.png`                                   | Chalk |\n| `bloxdTextureIdChalkBlack`                     | `chalk_black.png`                             | Black Chalk, Black Chalk Slab, Black Chalk Stairs |\n| `bloxdTextureIdChalkBlue`                      | `chalk_blue.png`                              | Blue Chalk, Blue Chalk Slab, Blue Chalk Stairs |\n| `bloxdTextureIdChalkBricksBlack`               | `chalk_bricks_black.png`                      | Black Chalk Bricks, Black Chalk Bricks Slab, Black Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBlue`                | `chalk_bricks_blue.png`                       | Blue Chalk Bricks, Blue Chalk Bricks Slab, Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksBrown`               | `chalk_bricks_brown.png`                      | Brown Chalk Bricks, Brown Chalk Bricks Slab, Brown Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksCyan`                | `chalk_bricks_cyan.png`                       | Cyan Chalk Bricks, Cyan Chalk Bricks Slab, Cyan Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGray`                | `chalk_bricks_gray.png`                       | Gray Chalk Bricks, Gray Chalk Bricks Slab, Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksGreen`               | `chalk_bricks_green.png`                      | Green Chalk Bricks, Green Chalk Bricks Slab, Green Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightBlue`           | `chalk_bricks_light_blue.png`                 | Light Blue Chalk Bricks, Light Blue Chalk Bricks Slab, Light Blue Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLightGray`           | `chalk_bricks_light_gray.png`                 | Light Gray Chalk Bricks, Light Gray Chalk Bricks Slab, Light Gray Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksLime`                | `chalk_bricks_lime.png`                       | Lime Chalk Bricks, Lime Chalk Bricks Slab, Lime Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksMagenta`             | `chalk_bricks_magenta.png`                    | Magenta Chalk Bricks, Magenta Chalk Bricks Slab, Magenta Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksOrange`              | `chalk_bricks_orange.png`                     | Orange Chalk Bricks, Orange Chalk Bricks Slab, Orange Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPink`                | `chalk_bricks_pink.png`                       | Pink Chalk Bricks, Pink Chalk Bricks Slab, Pink Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksPurple`              | `chalk_bricks_purple.png`                     | Purple Chalk Bricks, Purple Chalk Bricks Slab, Purple Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksRed`                 | `chalk_bricks_red.png`                        | Red Chalk Bricks, Red Chalk Bricks Slab, Red Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksSlabSideBlack`       | `chalk_bricks_slab_side_black.png`            | Black Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBlue`        | `chalk_bricks_slab_side_blue.png`             | Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideBrown`       | `chalk_bricks_slab_side_brown.png`            | Brown Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideCyan`        | `chalk_bricks_slab_side_cyan.png`             | Cyan Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGray`        | `chalk_bricks_slab_side_gray.png`             | Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideGreen`       | `chalk_bricks_slab_side_green.png`            | Green Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightBlue`   | `chalk_bricks_slab_side_light_blue.png`       | Light Blue Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLightGray`   | `chalk_bricks_slab_side_light_gray.png`       | Light Gray Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideLime`        | `chalk_bricks_slab_side_lime.png`             | Lime Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideMagenta`     | `chalk_bricks_slab_side_magenta.png`          | Magenta Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideOrange`      | `chalk_bricks_slab_side_orange.png`           | Orange Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePink`        | `chalk_bricks_slab_side_pink.png`             | Pink Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSidePurple`      | `chalk_bricks_slab_side_purple.png`           | Purple Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideRed`         | `chalk_bricks_slab_side_red.png`              | Red Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideWhite`       | `chalk_bricks_slab_side_white.png`            | White Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksSlabSideYellow`      | `chalk_bricks_slab_side_yellow.png`           | Yellow Chalk Bricks Slab |\n| `bloxdTextureIdChalkBricksWhite`               | `chalk_bricks_white.png`                      | White Chalk Bricks, White Chalk Bricks Slab, White Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBricksYellow`              | `chalk_bricks_yellow.png`                     | Yellow Chalk Bricks, Yellow Chalk Bricks Slab, Yellow Chalk Bricks Stairs |\n| `bloxdTextureIdChalkBrown`                     | `chalk_brown.png`                             | Brown Chalk, Brown Chalk Slab, Brown Chalk Stairs |\n| `bloxdTextureIdChalkCyan`                      | `chalk_cyan.png`                              | Cyan Chalk, Cyan Chalk Slab, Cyan Chalk Stairs |\n| `bloxdTextureIdChalkGray`                      | `chalk_gray.png`                              | Gray Chalk, Gray Chalk Slab, Gray Chalk Stairs |\n| `bloxdTextureIdChalkGreen`                     | `chalk_green.png`                             | Green Chalk, Green Chalk Slab, Green Chalk Stairs |\n| `bloxdTextureIdChalkLightBlue`                 | `chalk_light_blue.png`                        | Light Blue Chalk, Light Blue Chalk Slab, Light Blue Chalk Stairs |\n| `bloxdTextureIdChalkLightGray`                 | `chalk_light_gray.png`                        | Light Gray Chalk, Light Gray Chalk Slab, Light Gray Chalk Stairs |\n| `bloxdTextureIdChalkLime`                      | `chalk_lime.png`                              | Lime Chalk, Lime Chalk Slab, Lime Chalk Stairs |\n| `bloxdTextureIdChalkMagenta`                   | `chalk_magenta.png`                           | Magenta Chalk, Magenta Chalk Slab, Magenta Chalk Stairs |\n| `bloxdTextureIdChalkOrange`                    | `chalk_orange.png`                            | Orange Chalk, Orange Chalk Slab, Orange Chalk Stairs |\n| `bloxdTextureIdChalkPink`                      | `chalk_pink.png`                              | Pink Chalk, Pink Chalk Slab, Pink Chalk Stairs |\n| `bloxdTextureIdChalkPurple`                    | `chalk_purple.png`                            | Purple Chalk, Purple Chalk Slab, Purple Chalk Stairs |\n| `bloxdTextureIdChalkRed`                       | `chalk_red.png`                               | Red Chalk, Red Chalk Slab, Red Chalk Stairs |\n| `bloxdTextureIdChalkWhite`                     | `chalk_white.png`                             | White Chalk, White Chalk Slab, White Chalk Stairs |\n| `bloxdTextureIdChalkYellow`                    | `chalk_yellow.png`                            | Yellow Chalk, Yellow Chalk Slab, Yellow Chalk Stairs |\n| `bloxdTextureIdChargeVaultSide`                | `charge_vault_side.png`                       | Charge Vault |\n| `bloxdTextureIdChargeVaultTop`                 | `charge_vault_top.png`                        | Charge Vault |\n| `bloxdTextureIdChargingPadSide`                | `charging_pad_side.png`                       | Charging Pad |\n| `bloxdTextureIdChargingPadTop`                 | `charging_pad_top.png`                        | Charging Pad |\n| `bloxdTextureIdCheckpointBlock`                | `checkpoint_block.png`                        | Checkpoint Block |\n| `bloxdTextureIdCherryBlockBottom`              | `cherry_block_bottom.png`                     | Cherry Block |\n| `bloxdTextureIdCherryBlockSide`                | `cherry_block_side.png`                       | Cherry Block |\n| `bloxdTextureIdCherryBlockTop`                 | `cherry_block_top.png`                        | Cherry Block |\n| `bloxdTextureIdChestBack`                      | `chest_back.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestDoubleBackHi`              | `chest_double_back_hi.png`                    | Chest |\n| `bloxdTextureIdChestDoubleBackLo`              | `chest_double_back_lo.png`                    | Chest |\n| `bloxdTextureIdChestDoubleFrontHi`             | `chest_double_front_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleFrontLo`             | `chest_double_front_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Hi`              | `chest_double_top_1_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop1Lo`              | `chest_double_top_1_lo.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Hi`              | `chest_double_top_2_hi.png`                   | Chest |\n| `bloxdTextureIdChestDoubleTop2Lo`              | `chest_double_top_2_lo.png`                   | Chest |\n| `bloxdTextureIdChestFront`                     | `chest_front.png`                             | Chest, Loot Chest |\n| `bloxdTextureIdChestSide`                      | `chest_side.png`                              | Chest, Loot Chest |\n| `bloxdTextureIdChestTop`                       | `chest_top.png`                               | Chest, Loot Chest |\n| `bloxdTextureIdChiliPepperBlockBottom`         | `chili_pepper_block_bottom.png`               | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockSide`           | `chili_pepper_block_side.png`                 | Chili Pepper Block |\n| `bloxdTextureIdChiliPepperBlockTop`            | `chili_pepper_block_top.png`                  | Chili Pepper Block |\n| `bloxdTextureIdChiseledRedSandstone`           | `chiseled_red_sandstone.png`                  | Engraved Red Sandstone, Engraved Red Sandstone Slab, Engraved Red Sandstone Stairs |\n| `bloxdTextureIdChiseledSandstone`              | `chiseled_sandstone.png`                      | Engraved Sandstone, Engraved Sandstone Slab, Engraved Sandstone Stairs |\n| `bloxdTextureIdClay`                           | `clay.png`                                    | Clay |\n| `bloxdTextureIdCoalBlock`                      | `coal_block.png`                              | Block of Coal |\n| `bloxdTextureIdCoalDeposit`                    | `coal_deposit.png`                            | Coal Deposit |\n| `bloxdTextureIdCoalOre`                        | `coal_ore.png`                                | Coal Ore |\n| `bloxdTextureIdCoarseDirt`                     | `coarse_dirt.png`                             | Messy Dirt |\n| `bloxdTextureIdCoconutBlockBottom`             | `coconut_block_bottom.png`                    | Coconut Block |\n| `bloxdTextureIdCoconutBlockSide`               | `coconut_block_side.png`                      | Coconut Block |\n| `bloxdTextureIdCoconutBlockTop`                | `coconut_block_top.png`                       | Coconut Block |\n| `bloxdTextureIdCodeBlock`                      | `code_block.png`                              | Code Block |\n| `bloxdTextureIdColliderBottom`                 | `collider_bottom.png`                         | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideOff`                | `collider_side_off.png`                       | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdColliderSideRunning`            | `collider_side_running0.png` (0-15)           | Collider, _Collider Focus |\n| `bloxdTextureIdColliderTop`                    | `collider_top.png`                            | Collider, _Collider Focus, _Collider Output |\n| `bloxdTextureIdCometHeart`                     | `comet_heart.png`                             | Comet Heart |\n| `bloxdTextureIdCometOre`                       | `comet_ore.png`                               | Comet Ore |\n| `bloxdTextureIdCompressedMessyStone`           | `compressed_messy_stone.png`                  | Compressed Messy Stone |\n| `bloxdTextureIdCondenserBack`                  | `condenser_back.png`                          | Condenser |\n| `bloxdTextureIdCondenserBackRunning`           | `condenser_back_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserBottom`                | `condenser_bottom.png`                        | Condenser |\n| `bloxdTextureIdCondenserSide`                  | `condenser_side.png`                          | Condenser |\n| `bloxdTextureIdCondenserSideFlip`              | `condenser_side_flip.png`                     | Condenser |\n| `bloxdTextureIdCondenserSideFlipRunning`       | `condenser_side_flip_running0.png` (0-3)      | Condenser |\n| `bloxdTextureIdCondenserSideRunning`           | `condenser_side_running0.png` (0-3)           | Condenser |\n| `bloxdTextureIdCondenserTop`                   | `condenser_top.png`                           | Condenser |\n| `bloxdTextureIdConveyorBeltBottom`             | `conveyor_belt_bottom.png`                    | Belt Drop, Belt Lift, Belt Loader, Belt Tunnel, Conveyor Belt, Express Belt, Fast Belt, Fast Loader, Sorting Gate, Splitter |\n| `bloxdTextureIdConveyorBeltSlabSide`           | `conveyor_belt_slab_side.png`                 | Belt Loader, Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTop`                | `conveyor_belt_top.png`                       | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnLeft`           | `conveyor_belt_turn_left.png`                 | Conveyor Belt |\n| `bloxdTextureIdConveyorBeltTurnRight`          | `conveyor_belt_turn_right.png`                | Conveyor Belt |\n| `bloxdTextureIdCoolantChannel`                 | `coolant_channel0.png` (0-3)                  | Coolant Channel |\n| `bloxdTextureIdCoolantMixerBack`               | `coolant_mixer_back.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBackRunning`        | `coolant_mixer_back_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerBottom`             | `coolant_mixer_bottom.png`                    | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSide`               | `coolant_mixer_side.png`                      | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlip`           | `coolant_mixer_side_flip.png`                 | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideFlipRunning`    | `coolant_mixer_side_flip_running0.png` (0-3)  | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerSideRunning`        | `coolant_mixer_side_running0.png` (0-3)       | Coolant Mixer |\n| `bloxdTextureIdCoolantMixerTop`                | `coolant_mixer_top.png`                       | Coolant Mixer |\n| `bloxdTextureIdCopperBlock`                    | `copper_block.png`                            | Copper Block |\n| `bloxdTextureIdCopperDeposit`                  | `copper_deposit.png`                          | Copper Deposit |\n| `bloxdTextureIdCopperOre`                      | `copper_ore.png`                              | Copper Ore |\n| `bloxdTextureIdCornBlockBottom`                | `corn_block_bottom.png`                       | Corn Block |\n| `bloxdTextureIdCornBlockSide`                  | `corn_block_side.png`                         | Corn Block |\n| `bloxdTextureIdCornBlockTop`                   | `corn_block_top.png`                          | Corn Block |\n| `bloxdTextureIdCraftingTableTop`               | `crafting_table_top.png`                      | Auto Crafter, Lunite Auto Crafter |\n| `bloxdTextureIdCrate`                          | `crate.png`                                   | Carrot Helper, Crate, Hollow Crate, Melon Helper, Wheat Helper |\n| `bloxdTextureIdCropHarvesterBack`              | `crop_harvester_back.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterBackRunning`       | `crop_harvester_back_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterFront`             | `crop_harvester_front.png`                    | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSide`              | `crop_harvester_side.png`                     | Crop Harvester |\n| `bloxdTextureIdCropHarvesterSideRunning`       | `crop_harvester_side_running0.png` (0-3)      | Crop Harvester |\n| `bloxdTextureIdCropHarvesterTop`               | `crop_harvester_top.png`                      | Crop Harvester |\n| `bloxdTextureIdCrusherBack`                    | `crusher_back.png`                            | Crusher |\n| `bloxdTextureIdCrusherFront`                   | `crusher_front.png`                           | Crusher |\n| `bloxdTextureIdCrusherSide`                    | `crusher_side.png`                            | Crusher |\n| `bloxdTextureIdCrusherSideRunning`             | `crusher_side_running0.png` (0-3)             | Crusher |\n| `bloxdTextureIdCrusherTop`                     | `crusher_top.png`                             | Crusher |\n| `bloxdTextureIdCrystalBlock`                   | `crystal_block.png`                           | Crystal Block |\n| `bloxdTextureIdCrystalVatBack`                 | `crystal_vat_back.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatFront`                | `crystal_vat_front.png`                       | Crystal Vat |\n| `bloxdTextureIdCrystalVatSide`                 | `crystal_vat_side.png`                        | Crystal Vat |\n| `bloxdTextureIdCrystalVatSideRunning`          | `crystal_vat_side_running0.png` (0-3)         | Crystal Vat |\n| `bloxdTextureIdCrystalVatTop`                  | `crystal_vat_top.png`                         | Crystal Vat |\n| `bloxdTextureIdCustomLobbyBlockSide`           | `custom_lobby_block_side.png`                 | Custom Lobby Block |\n| `bloxdTextureIdCustomLobbyBlockTop`            | `custom_lobby_block_top.png`                  | Custom Lobby Block |\n| `bloxdTextureIdCutRedSandstone`                | `cut_red_sandstone.png`                       | Marked Red Sandstone, Marked Red Sandstone Slab, Marked Red Sandstone Stairs |\n| `bloxdTextureIdCutSandstone`                   | `cut_sandstone.png`                           | Marked Sandstone, Marked Sandstone Slab, Marked Sandstone Stairs |\n| `bloxdTextureIdCyanConcrete`                   | `cyan_concrete.png`                           | Cyan Concrete, Cyan Concrete Slab, Cyan Concrete Stairs |\n| `bloxdTextureIdCyanGenSpawnCoal`               | `cyan_gen_spawn_coal.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnIron`               | `cyan_gen_spawn_iron.png`                     | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGenSpawnTop`                | `cyan_gen_spawn_top.png`                      | Generator Spawn Block (Cyan) |\n| `bloxdTextureIdCyanGlazedTerracotta`           | `cyan_glazed_terracotta.png`                  | Cyan Ceramic |\n| `bloxdTextureIdCyanPlanks`                     | `cyan_planks.png`                             | Cyan Planks |\n| `bloxdTextureIdCyanPortal`                     | `cyan_portal0.png` (0-3)                      | Cyan Portal |\n| `bloxdTextureIdCyanSpawnBlockSide`             | `cyan_spawn_block_side.png`                   | Spawn Block (Cyan) |\n| `bloxdTextureIdCyanSpawnBlockTop`              | `cyan_spawn_block_top.png`                    | Spawn Block (Cyan) |\n| `bloxdTextureIdDarkGreenBricks`                | `dark_green_bricks.png`                       | Dark Green Bricks |\n| `bloxdTextureIdDarkstone`                      | `darkstone.png`                               | Darkstone |\n| `bloxdTextureIdDarkstoneBricks`                | `darkstone_bricks.png`                        | Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksCracked`         | `darkstone_bricks_cracked.png`                | Cracked Darkstone Bricks |\n| `bloxdTextureIdDarkstoneBricksLava`            | `darkstone_bricks_lava.png`                   | Molten Darkstone Bricks |\n| `bloxdTextureIdDarkstoneEngraved`              | `darkstone_engraved.png`                      | Engraved Darkstone |\n| `bloxdTextureIdDarkstoneSmooth`                | `darkstone_smooth.png`                        | Smooth Darkstone |\n| `bloxdTextureIdDeepDrillBack`                  | `deep_drill_back.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillBottom`                | `deep_drill_bottom.png`                       | Deep Drill |\n| `bloxdTextureIdDeepDrillFront`                 | `deep_drill_front.png`                        | Deep Drill |\n| `bloxdTextureIdDeepDrillSide`                  | `deep_drill_side.png`                         | Deep Drill |\n| `bloxdTextureIdDeepDrillSideRunning`           | `deep_drill_side_running0.png` (0-3)          | Deep Drill |\n| `bloxdTextureIdDeepDrillTop`                   | `deep_drill_top.png`                          | Deep Drill |\n| `bloxdTextureIdDenseSiloSide`                  | `dense_silo_side.png`                         | Dense Silo |\n| `bloxdTextureIdDenseSiloTop`                   | `dense_silo_top.png`                          | Dense Silo |\n| `bloxdTextureIdDiamondBlock`                   | `diamond_block.png`                           | Block of Diamond |\n| `bloxdTextureIdDiamondGenSpawnSide`            | `diamond_gen_spawn_side.png`                  | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondGenSpawnTop`             | `diamond_gen_spawn_top.png`                   | Generator Spawn Block (Diamond) |\n| `bloxdTextureIdDiamondOre`                     | `diamond_ore.png`                             | Diamond Ore |\n| `bloxdTextureIdDioriteBrick`                   | `diorite_brick.png`                           | Diorite Bricks, Diorite Bricks Slab, Diorite Bricks Stairs |\n| `bloxdTextureIdDirt`                           | `dirt.png`                                    | Dirt, Dirt Slab, Dry Grass Block, Grass Block, Jungle Grass Block, Pine Grass Block |\n| `bloxdTextureIdDropLocationBlockSide`          | `drop_location_block_side.png`                | Drop Location Block |\n| `bloxdTextureIdDropLocationBlockTop`           | `drop_location_block_top.png`                 | Drop Location Block |\n| `bloxdTextureIdDropPad`                        | `drop_pad.png`                                | Drop Pad |\n| `bloxdTextureIdDryGrassBlock`                  | `dry_grass_block.png`                         | Dry Grass Block, Dry Grass Slab, Overgrown Dry Grass Block |\n| `bloxdTextureIdDryGrassBlockSide`              | `dry_grass_block_side.png`                    | Dry Grass Block |\n| `bloxdTextureIdElectricDrillBack`              | `electric_drill_back.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillBottom`            | `electric_drill_bottom.png`                   | Electric Drill |\n| `bloxdTextureIdElectricDrillFront`             | `electric_drill_front.png`                    | Electric Drill |\n| `bloxdTextureIdElectricDrillSide`              | `electric_drill_side.png`                     | Electric Drill |\n| `bloxdTextureIdElectricDrillSideRunning`       | `electric_drill_side_running0.png` (0-3)      | Electric Drill |\n| `bloxdTextureIdElectricDrillTop`               | `electric_drill_top.png`                      | Electric Drill |\n| `bloxdTextureIdEmeraldBlock`                   | `emerald_block.png`                           | Block of Emerald |\n| `bloxdTextureIdEmeraldOre`                     | `emerald_ore.png`                             | Emerald Ore |\n| `bloxdTextureIdEndStone`                       | `end_stone.png`                               | Yellowstone |\n| `bloxdTextureIdEngravedAndesite`               | `engraved_andesite.png`                       | Engraved Andesite, Engraved Andesite Slab, Engraved Andesite Stairs |\n| `bloxdTextureIdEngravedDiorite`                | `engraved_diorite.png`                        | Engraved Diorite, Engraved Diorite Slab, Engraved Diorite Stairs |\n| `bloxdTextureIdEngravedGranite`                | `engraved_granite.png`                        | Engraved Granite, Engraved Granite Slab, Engraved Granite Stairs |\n| `bloxdTextureIdEvilLuckyBlock`                 | `evil_lucky_block.png`                        | Evil Lucky Block |\n| `bloxdTextureIdEvilLuckyBlockFace`             | `evil_lucky_block_face.png`                   | Evil Lucky Block |\n| `bloxdTextureIdExplosivePaintBlackSide`        | `explosive_paint_black_side.png`              | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlackTop`         | `explosive_paint_black_top.png`               | Black Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueSide`         | `explosive_paint_blue_side.png`               | Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBlueTop`          | `explosive_paint_blue_top.png`                | Blue Paintball Explosive, Goal Block (Blue) |\n| `bloxdTextureIdExplosivePaintBrownSide`        | `explosive_paint_brown_side.png`              | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintBrownTop`         | `explosive_paint_brown_top.png`               | Brown Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanSide`         | `explosive_paint_cyan_side.png`               | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintCyanTop`          | `explosive_paint_cyan_top.png`                | Cyan Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGraySide`         | `explosive_paint_gray_side.png`               | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGrayTop`          | `explosive_paint_gray_top.png`                | Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenSide`        | `explosive_paint_green_side.png`              | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintGreenTop`         | `explosive_paint_green_top.png`               | Green Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueSide`    | `explosive_paint_light_blue_side.png`         | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightBlueTop`     | `explosive_paint_light_blue_top.png`          | Light Blue Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGraySide`    | `explosive_paint_light_gray_side.png`         | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLightGrayTop`     | `explosive_paint_light_gray_top.png`          | Light Gray Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeSide`         | `explosive_paint_lime_side.png`               | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintLimeTop`          | `explosive_paint_lime_top.png`                | Lime Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaSide`      | `explosive_paint_magenta_side.png`            | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintMagentaTop`       | `explosive_paint_magenta_top.png`             | Magenta Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeSide`       | `explosive_paint_orange_side.png`             | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintOrangeTop`        | `explosive_paint_orange_top.png`              | Orange Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkSide`         | `explosive_paint_pink_side.png`               | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPinkTop`          | `explosive_paint_pink_top.png`                | Pink Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleSide`       | `explosive_paint_purple_side.png`             | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintPurpleTop`        | `explosive_paint_purple_top.png`              | Purple Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlack`       | `explosive_paint_quick_black.png`             | Black Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBlue`        | `explosive_paint_quick_blue.png`              | Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickBrown`       | `explosive_paint_quick_brown.png`             | Brown Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickCyan`        | `explosive_paint_quick_cyan.png`              | Cyan Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGray`        | `explosive_paint_quick_gray.png`              | Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickGreen`       | `explosive_paint_quick_green.png`             | Green Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightBlue`   | `explosive_paint_quick_light_blue.png`        | Light Blue Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLightGray`   | `explosive_paint_quick_light_gray.png`        | Light Gray Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickLime`        | `explosive_paint_quick_lime.png`              | Lime Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickMagenta`     | `explosive_paint_quick_magenta.png`           | Magenta Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickOrange`      | `explosive_paint_quick_orange.png`            | Orange Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPink`        | `explosive_paint_quick_pink.png`              | Pink Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickPurple`      | `explosive_paint_quick_purple.png`            | Purple Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickRed`         | `explosive_paint_quick_red.png`               | Red Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickWhite`       | `explosive_paint_quick_white.png`             | White Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintQuickYellow`      | `explosive_paint_quick_yellow.png`            | Yellow Quick Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedSide`          | `explosive_paint_red_side.png`                | Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintRedTop`           | `explosive_paint_red_top.png`                 | Goal Block (Red), Red Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlack`     | `explosive_paint_seeking_black.png`           | Black Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBlue`      | `explosive_paint_seeking_blue.png`            | Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingBrown`     | `explosive_paint_seeking_brown.png`           | Brown Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingCyan`      | `explosive_paint_seeking_cyan.png`            | Cyan Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGray`      | `explosive_paint_seeking_gray.png`            | Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingGreen`     | `explosive_paint_seeking_green.png`           | Green Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightBlue` | `explosive_paint_seeking_light_blue.png`      | Light Blue Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLightGray` | `explosive_paint_seeking_light_gray.png`      | Light Gray Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingLime`      | `explosive_paint_seeking_lime.png`            | Lime Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingMagenta`   | `explosive_paint_seeking_magenta.png`         | Magenta Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingOrange`    | `explosive_paint_seeking_orange.png`          | Orange Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPink`      | `explosive_paint_seeking_pink.png`            | Pink Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingPurple`    | `explosive_paint_seeking_purple.png`          | Purple Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingRed`       | `explosive_paint_seeking_red.png`             | Red Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingWhite`     | `explosive_paint_seeking_white.png`           | White Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintSeekingYellow`    | `explosive_paint_seeking_yellow.png`          | Yellow Seeking Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlack`      | `explosive_paint_sticky_black.png`            | Black Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBlue`       | `explosive_paint_sticky_blue.png`             | Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyBrown`      | `explosive_paint_sticky_brown.png`            | Brown Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyCyan`       | `explosive_paint_sticky_cyan.png`             | Cyan Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGray`       | `explosive_paint_sticky_gray.png`             | Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyGreen`      | `explosive_paint_sticky_green.png`            | Green Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightBlue`  | `explosive_paint_sticky_light_blue.png`       | Light Blue Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLightGray`  | `explosive_paint_sticky_light_gray.png`       | Light Gray Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyLime`       | `explosive_paint_sticky_lime.png`             | Lime Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyMagenta`    | `explosive_paint_sticky_magenta.png`          | Magenta Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyOrange`     | `explosive_paint_sticky_orange.png`           | Orange Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPink`       | `explosive_paint_sticky_pink.png`             | Pink Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyPurple`     | `explosive_paint_sticky_purple.png`           | Purple Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyRed`        | `explosive_paint_sticky_red.png`              | Red Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyWhite`      | `explosive_paint_sticky_white.png`            | White Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintStickyYellow`     | `explosive_paint_sticky_yellow.png`           | Yellow Sticky Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteSide`        | `explosive_paint_white_side.png`              | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintWhiteTop`         | `explosive_paint_white_top.png`               | White Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowSide`       | `explosive_paint_yellow_side.png`             | Yellow Paintball Explosive |\n| `bloxdTextureIdExplosivePaintYellowTop`        | `explosive_paint_yellow_top.png`              | Yellow Paintball Explosive |\n| `bloxdTextureIdExpressBeltSlabSide`            | `express_belt_slab_side.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTop`                 | `express_belt_top.png`                        | Express Belt |\n| `bloxdTextureIdExpressBeltTurnLeft`            | `express_belt_turn_left.png`                  | Express Belt |\n| `bloxdTextureIdExpressBeltTurnRight`           | `express_belt_turn_right.png`                 | Express Belt |\n| `bloxdTextureIdExtraCompressedMessyStone`      | `extra_compressed_messy_stone.png`            | Extra Compressed Messy Stone |\n| `bloxdTextureIdFallenCherryLeavesSide`         | `fallen_cherry_leaves_side.png`               | Fallen Cherry Leaves |\n| `bloxdTextureIdFallenMapleLeavesSide`          | `fallen_maple_leaves_side.png`                | Fallen Maple Leaves |\n| `bloxdTextureIdFarmland`                       | `farmland.png`                                | Tilled Soil |\n| `bloxdTextureIdFastBeltSlabSide`               | `fast_belt_slab_side.png`                     | Fast Belt, Fast Loader |\n| `bloxdTextureIdFastBeltTop`                    | `fast_belt_top.png`                           | Fast Belt |\n| `bloxdTextureIdFastBeltTurnLeft`               | `fast_belt_turn_left.png`                     | Fast Belt |\n| `bloxdTextureIdFastBeltTurnRight`              | `fast_belt_turn_right.png`                    | Fast Belt |\n| `bloxdTextureIdFastLoaderSlabFront`            | `fast_loader_slab_front.png`                  | Fast Loader |\n| `bloxdTextureIdFastLoaderTop`                  | `fast_loader_top.png`                         | Fast Loader |\n| `bloxdTextureIdFertilisedSoil`                 | `fertilised_soil.png`                         | Fertilised Soil |\n| `bloxdTextureIdFinishBlock`                    | `finish_block.png`                            | Finish Block |\n| `bloxdTextureIdFireballBlock`                  | `fireball_block.png`                          | Fireball Block |\n| `bloxdTextureIdFluidTank`                      | `fluid_tank.png`                              | Fluid Tank |\n| `bloxdTextureIdFluidTankFill1`                 | `fluid_tank_fill1_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill2`                 | `fluid_tank_fill2_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill3`                 | `fluid_tank_fill3_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFluidTankFill4`                 | `fluid_tank_fill4_0.png` (0-3)                | Fluid Tank |\n| `bloxdTextureIdFoodLuckyBlock`                 | `food_lucky_block.png`                        | Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockRare`             | `food_lucky_block_rare.png`                   | Rare Food Lucky Block |\n| `bloxdTextureIdFoodLuckyBlockSuper`            | `food_lucky_block_super.png`                  | Super Food Lucky Block |\n| `bloxdTextureIdForgeHopperTop`                 | `forge_hopper_top.png`                        | Forge Hopper |\n| `bloxdTextureIdFuelPort`                       | `fuel_port.png`                               | Reactor Port |\n| `bloxdTextureIdFuelRod`                        | `fuel_rod0.png` (0-3)                         | Fuel Rod |\n| `bloxdTextureIdGeneratorSide`                  | `generator_side.png`                          | Generator |\n| `bloxdTextureIdGeneratorSideRunning`           | `generator_side_running0.png` (0-3)           | Generator |\n| `bloxdTextureIdGeneratorTop`                   | `generator_top.png`                           | Generator |\n| `bloxdTextureIdGhostChestBack`                 | `ghost_chest_back.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestFront`                | `ghost_chest_front.png`                       | Ghost Chest |\n| `bloxdTextureIdGhostChestSide`                 | `ghost_chest_side.png`                        | Ghost Chest |\n| `bloxdTextureIdGhostChestTop`                  | `ghost_chest_top.png`                         | Ghost Chest |\n| `bloxdTextureIdGhostLuckyBlock`                | `ghost_lucky_block.png`                       | Ghost Lucky Block |\n| `bloxdTextureIdGhostMysteryBlock`              | `ghost_mystery_block.png`                     | Ghost Mystery Block |\n| `bloxdTextureIdGlass`                          | `glass.png`                                   | Glass, Glass Pane |\n| `bloxdTextureIdGlassBlack`                     | `glass_black.png`                             | Black Glass, Black Glass Pane, Black One Way Glass |\n| `bloxdTextureIdGlassBlue`                      | `glass_blue.png`                              | Blue Glass, Blue Glass Pane, Blue One Way Glass |\n| `bloxdTextureIdGlassBrown`                     | `glass_brown.png`                             | Brown Glass, Brown Glass Pane, Brown One Way Glass |\n| `bloxdTextureIdGlassCyan`                      | `glass_cyan.png`                              | Cyan Glass, Cyan Glass Pane, Cyan One Way Glass |\n| `bloxdTextureIdGlassGray`                      | `glass_gray.png`                              | Gray Glass, Gray Glass Pane, Gray One Way Glass |\n| `bloxdTextureIdGlassGreen`                     | `glass_green.png`                             | Green Glass, Green Glass Pane, Green One Way Glass |\n| `bloxdTextureIdGlassLightBlue`                 | `glass_light_blue.png`                        | Light Blue Glass, Light Blue Glass Pane, Light Blue One Way Glass |\n| `bloxdTextureIdGlassLightGray`                 | `glass_light_gray.png`                        | Light Gray Glass, Light Gray Glass Pane, Light Gray One Way Glass |\n| `bloxdTextureIdGlassLime`                      | `glass_lime.png`                              | Lime Glass, Lime Glass Pane, Lime One Way Glass |\n| `bloxdTextureIdGlassMagenta`                   | `glass_magenta.png`                           | Magenta Glass, Magenta Glass Pane, Magenta One Way Glass |\n| `bloxdTextureIdGlassOrange`                    | `glass_orange.png`                            | Orange Glass, Orange Glass Pane, Orange One Way Glass |\n| `bloxdTextureIdGlassPink`                      | `glass_pink.png`                              | Pink Glass, Pink Glass Pane, Pink One Way Glass |\n| `bloxdTextureIdGlassPurple`                    | `glass_purple.png`                            | Purple Glass, Purple Glass Pane, Purple One Way Glass |\n| `bloxdTextureIdGlassRed`                       | `glass_red.png`                               | Red Glass, Red Glass Pane, Red One Way Glass |\n| `bloxdTextureIdGlassSilver`                    | `glass_silver.png`                            |  |\n| `bloxdTextureIdGlassWhite`                     | `glass_white.png`                             | White Glass, White Glass Pane, White One Way Glass |\n| `bloxdTextureIdGlassYellow`                    | `glass_yellow.png`                            | Yellow Glass, Yellow Glass Pane, Yellow One Way Glass |\n| `bloxdTextureIdGlowLamp`                       | `glow_lamp.png`                               | Glow Lamp |\n| `bloxdTextureIdGlowstone`                      | `glowstone.png`                               | Golden Decoration |\n| `bloxdTextureIdGoldBlock`                      | `gold_block.png`                              | Block of Gold |\n| `bloxdTextureIdGoldDeposit`                    | `gold_deposit.png`                            | Gold Deposit |\n| `bloxdTextureIdGoldOre`                        | `gold_ore.png`                                | Gold Ore |\n| `bloxdTextureIdGraniteBrick`                   | `granite_brick.png`                           | Granite Bricks, Granite Bricks Slab, Granite Bricks Stairs |\n| `bloxdTextureIdGraphiteBlock`                  | `graphite_block.png`                          | Graphite Block |\n| `bloxdTextureIdGrassBlockSide`                 | `grass_block_side.png`                        | Grass Block |\n| `bloxdTextureIdGrassTop`                       | `grass_top.png`                               | Grass Block, Grass Slab, Overgrown Grass Block |\n| `bloxdTextureIdGravel`                         | `gravel.png`                                  | Gravel |\n| `bloxdTextureIdGrayConcrete`                   | `gray_concrete.png`                           | Dash Road 12, Dash Road 14, Dash Road 16, Dash Road 18, Dash Road 20, Dash Road 22, Dash Road 24, Dash Road 26, Dash Road 28, Dash Road 30, Dash Road 32, Dash Road 34, Dash Road 36, Dash Road 38, Dash Road 40, Dash Road 42, Dash Road 44, Gray Concrete, Gray Concrete Slab, Gray Concrete Stairs |\n| `bloxdTextureIdGrayGenSpawnCoal`               | `gray_gen_spawn_coal.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnIron`               | `gray_gen_spawn_iron.png`                     | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGenSpawnTop`                | `gray_gen_spawn_top.png`                      | Generator Spawn Block (Gray) |\n| `bloxdTextureIdGrayGlazedTerracotta`           | `gray_glazed_terracotta.png`                  | Gray Ceramic |\n| `bloxdTextureIdGrayPlanks`                     | `gray_planks.png`                             | Gray Planks |\n| `bloxdTextureIdGrayPortal`                     | `gray_portal0.png` (0-3)                      | Gray Portal |\n| `bloxdTextureIdGraySpawnBlockSide`             | `gray_spawn_block_side.png`                   | Spawn Block (Gray) |\n| `bloxdTextureIdGraySpawnBlockTop`              | `gray_spawn_block_top.png`                    | Spawn Block (Gray) |\n| `bloxdTextureIdGreenBricks`                    | `green_bricks.png`                            | Green Bricks |\n| `bloxdTextureIdGreenConcrete`                  | `green_concrete.png`                          | Green Concrete, Green Concrete Slab, Green Concrete Stairs |\n| `bloxdTextureIdGreenGlazedTerracotta`          | `green_glazed_terracotta.png`                 | Green Ceramic |\n| `bloxdTextureIdGreenLuckyBlock`                | `green_lucky_block.png`                       | Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockRare`            | `green_lucky_block_rare.png`                  | Rare Food Lucky Block |\n| `bloxdTextureIdGreenLuckyBlockSuper`           | `green_lucky_block_super.png`                 | Super Food Lucky Block |\n| `bloxdTextureIdGreenPlanks`                    | `green_planks.png`                            | Green Planks |\n| `bloxdTextureIdGreenPortal`                    | `green_portal0.png` (0-3)                     | Green Portal |\n| `bloxdTextureIdGreenSpawnBlockSide`            | `green_spawn_block_side.png`                  | Spawn Block (Green) |\n| `bloxdTextureIdGreenSpawnBlockTop`             | `green_spawn_block_top.png`                   | Spawn Block (Green) |\n| `bloxdTextureIdGreenStone`                     | `green_stone.png`                             | Green Stone |\n| `bloxdTextureIdGrenadeBlock`                   | `grenade_block.png`                           | Grenade |\n| `bloxdTextureIdGreyPortal`                     | `grey_portal0.png` (0-3)                      | Grey Portal |\n| `bloxdTextureIdGunLuckyBlock`                  | `gun_lucky_block.png`                         | Gun Lucky Block |\n| `bloxdTextureIdHardenedClay`                   | `hardened_clay.png`                           | Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlack`       | `hardened_clay_stained_black.png`             | Black Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBlue`        | `hardened_clay_stained_blue.png`              | Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedBrown`       | `hardened_clay_stained_brown.png`             | Brown Baked Clay |\n| `bloxdTextureIdHardenedClayStainedCyan`        | `hardened_clay_stained_cyan.png`              | Cyan Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGray`        | `hardened_clay_stained_gray.png`              | Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedGreen`       | `hardened_clay_stained_green.png`             | Green Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLightBlue`   | `hardened_clay_stained_light_blue.png`        | Light Blue Baked Clay |\n| `bloxdTextureIdHardenedClayStainedLime`        | `hardened_clay_stained_lime.png`              | Lime Baked Clay |\n| `bloxdTextureIdHardenedClayStainedMagenta`     | `hardened_clay_stained_magenta.png`           | Magenta Baked Clay |\n| `bloxdTextureIdHardenedClayStainedOrange`      | `hardened_clay_stained_orange.png`            | Orange Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPink`        | `hardened_clay_stained_pink.png`              | Pink Baked Clay |\n| `bloxdTextureIdHardenedClayStainedPurple`      | `hardened_clay_stained_purple.png`            | Purple Baked Clay |\n| `bloxdTextureIdHardenedClayStainedRed`         | `hardened_clay_stained_red.png`               | Red Baked Clay |\n| `bloxdTextureIdHardenedClayStainedSilver`      | `hardened_clay_stained_silver.png`            | Light Gray Baked Clay |\n| `bloxdTextureIdHardenedClayStainedWhite`       | `hardened_clay_stained_white.png`             | White Baked Clay |\n| `bloxdTextureIdHardenedClayStainedYellow`      | `hardened_clay_stained_yellow.png`            | Yellow Baked Clay |\n| `bloxdTextureIdHarvesterBottom`                | `harvester_bottom.png`                        | Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteBottom`          | `harvester_lunite_bottom.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide0`           | `harvester_lunite_side_0.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteSide1`           | `harvester_lunite_side_1.png`                 | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterLuniteTop`             | `harvester_lunite_top.png`                    | Lunite Auto Harvester |\n| `bloxdTextureIdHarvesterSide0`                 | `harvester_side0.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterSide1`                 | `harvester_side1.png`                         | Auto Harvester |\n| `bloxdTextureIdHarvesterTop`                   | `harvester_top.png`                           | Auto Harvester |\n| `bloxdTextureIdHayBlockSide`                   | `hay_block_side.png`                          | Hay Bale |\n| `bloxdTextureIdHayBlockTop`                    | `hay_block_top.png`                           | Wheat Helper |\n| `bloxdTextureIdHomesteadCore`                  | `homestead_core.png`                          | Homestead Core |\n| `bloxdTextureIdHomesteadCoreCap`               | `homestead_core_cap.png`                      | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreCrown`             | `homestead_core_crown.png`                    | _Homestead Core Top |\n| `bloxdTextureIdHomesteadCoreMid`               | `homestead_core_mid0.png` (0-3)               | _Homestead Core Mid |\n| `bloxdTextureIdHyperCompressedMessyStone`      | `hyper_compressed_messy_stone.png`            | Hyper Compressed Messy Stone |\n| `bloxdTextureIdIce`                            | `ice.png`                                     | Ice, Melting Ice |\n| `bloxdTextureIdIceBrick`                       | `ice_brick.png`                               | Ice Bricks, Ice Bricks Slab, Ice Bricks Stairs |\n| `bloxdTextureIdIceballBlock`                   | `iceball_block.png`                           | Iceball Block |\n| `bloxdTextureIdInvisibleSolid`                 | `invisible_solid.png`                         | Invisible Black Light, Invisible Blue Light, Invisible Brown Light, Invisible Cyan Light, Invisible Gray Light, Invisible Green Light, Invisible Light Blue Light, Invisible Light Gray Light, Invisible Lime Light, Invisible Magenta Light, Invisible Orange Light, Invisible Pink Light, Invisible Purple Light, Invisible Red Light, Invisible Sky Light, Invisible Solid, Invisible White Light, Invisible Yellow Light |\n| `bloxdTextureIdIronBlock`                      | `iron_block.png`                              | Block of Iron |\n| `bloxdTextureIdIronChestBack`                  | `iron_chest_back.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestFront`                 | `iron_chest_front.png`                        | Iron Chest |\n| `bloxdTextureIdIronChestSide`                  | `iron_chest_side.png`                         | Iron Chest |\n| `bloxdTextureIdIronChestTop`                   | `iron_chest_top.png`                          | Iron Chest |\n| `bloxdTextureIdIronDeposit`                    | `iron_deposit.png`                            | Iron Deposit |\n| `bloxdTextureIdIronOre`                        | `iron_ore.png`                                | Iron Ore |\n| `bloxdTextureIdIronWatermelonSide`             | `iron_watermelon_side.png`                    | Iron Watermelon |\n| `bloxdTextureIdIronWatermelonTop`              | `iron_watermelon_top.png`                     | Iron Watermelon |\n| `bloxdTextureIdIsotopeCometHeart`              | `isotope_comet_heart.png`                     | Isotope Comet Heart |\n| `bloxdTextureIdIsotopeCometOre`                | `isotope_comet_ore.png`                       | Isotope Comet Ore |\n| `bloxdTextureIdJetpackBack`                    | `jetpack_back.png`                            | _Jetpack Back |\n| `bloxdTextureIdJungleGrassBlock`               | `jungle_grass_block.png`                      | Jungle Grass Block, Jungle Grass Slab, Overgrown Jungle Grass Block |\n| `bloxdTextureIdJungleGrassBlockSide`           | `jungle_grass_block_side.png`                 | Jungle Grass Block |\n| `bloxdTextureIdLapisBlock`                     | `lapis_block.png`                             | Block of Lapis Lazuli |\n| `bloxdTextureIdLapisOre`                       | `lapis_ore.png`                               | Lapis Lazuli Ore |\n| `bloxdTextureIdLaserBack`                      | `laser_back.png`                              | Laser |\n| `bloxdTextureIdLaserFront`                     | `laser_front.png`                             | Laser |\n| `bloxdTextureIdLaserSide`                      | `laser_side.png`                              | Laser |\n| `bloxdTextureIdLava`                           | `lava0.png` (0-7)                             | Lava, Placed Lava |\n| `bloxdTextureIdLeatherBlockSide`               | `leather_block_side.png`                      | Leather Block |\n| `bloxdTextureIdLeatherBlockTop`                | `leather_block_top.png`                       | Leather Block |\n| `bloxdTextureIdLeavesAspen`                    | `leaves_aspen.png`                            | Aspen Leaves |\n| `bloxdTextureIdLeavesAspenAutumn`              | `leaves_aspen_autumn.png`                     | Autumn Aspen Leaves |\n| `bloxdTextureIdLeavesCedar`                    | `leaves_cedar.png`                            | Cedar Leaves |\n| `bloxdTextureIdLeavesCherry`                   | `leaves_cherry.png`                           | Cherry Leaves, Fallen Cherry Leaves |\n| `bloxdTextureIdLeavesCherryFruity`             | `leaves_cherry_fruity.png`                    | Fruity Cherry Leaves |\n| `bloxdTextureIdLeavesJungle`                   | `leaves_jungle.png`                           | Jungle Leaves |\n| `bloxdTextureIdLeavesMango`                    | `leaves_mango.png`                            | Mango Leaves |\n| `bloxdTextureIdLeavesMangoFruity`              | `leaves_mango_fruity.png`                     | Fruity Mango Leaves |\n| `bloxdTextureIdLeavesMaple`                    | `leaves_maple.png`                            | Maple Leaves |\n| `bloxdTextureIdLeavesMapleAutumn`              | `leaves_maple_autumn.png`                     | Autumn Maple Leaves, Fallen Maple Leaves |\n| `bloxdTextureIdLeavesMapleFruity`              | `leaves_maple_fruity.png`                     | Fruity Maple Leaves |\n| `bloxdTextureIdLeavesPalm`                     | `leaves_palm.png`                             | Palm Leaves |\n| `bloxdTextureIdLeavesPalmFruity`               | `leaves_palm_fruity.png`                      | Fruity Palm Leaves |\n| `bloxdTextureIdLeavesPear`                     | `leaves_pear.png`                             | Pear Leaves |\n| `bloxdTextureIdLeavesPearFruity`               | `leaves_pear_fruity.png`                      | Fruity Pear Leaves |\n| `bloxdTextureIdLeavesPine`                     | `leaves_pine.png`                             | Pine Leaves |\n| `bloxdTextureIdLeavesPineCone`                 | `leaves_pine_cone.png`                        | Pine Cone Leaves |\n| `bloxdTextureIdLeavesPlum`                     | `leaves_plum.png`                             | Plum Leaves |\n| `bloxdTextureIdLeavesPlumFruity`               | `leaves_plum_fruity.png`                      | Fruity Plum Leaves |\n| `bloxdTextureIdLeavesSpectral`                 | `leaves_spectral.png`                         | Spectral Leaves |\n| `bloxdTextureIdLightBlueConcrete`              | `light_blue_concrete.png`                     | Light Blue Concrete, Light Blue Concrete Slab, Light Blue Concrete Stairs |\n| `bloxdTextureIdLightBlueGlazedTerracotta`      | `light_blue_glazed_terracotta.png`            | Light Blue Ceramic |\n| `bloxdTextureIdLightBlueLuckyBlock`            | `light_blue_lucky_block.png`                  | Ultra Lucky Block |\n| `bloxdTextureIdLightBluePlanks`                | `light_blue_planks.png`                       | Light Blue Planks |\n| `bloxdTextureIdLightBlueSpawnBlockSide`        | `light_blue_spawn_block_side.png`             | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightBlueSpawnBlockTop`         | `light_blue_spawn_block_top.png`              | Spawn Block (Light Blue) |\n| `bloxdTextureIdLightGrayConcrete`              | `light_gray_concrete.png`                     | Light Gray Concrete, Light Gray Concrete Slab, Light Gray Concrete Stairs |\n| `bloxdTextureIdLightGrayGlazedTerracotta`      | `light_gray_glazed_terracotta.png`            | Light Gray Ceramic |\n| `bloxdTextureIdLightGrayPlanks`                | `light_gray_planks.png`                       | Light Gray Planks |\n| `bloxdTextureIdLightGraySpawnBlockSide`        | `light_gray_spawn_block_side.png`             | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightGraySpawnBlockTop`         | `light_gray_spawn_block_top.png`              | Spawn Block (Light Gray) |\n| `bloxdTextureIdLightbluePortal`                | `lightblue_portal0.png` (0-3)                 | Light Blue Portal |\n| `bloxdTextureIdLightgrayPortal`                | `lightgray_portal0.png` (0-3)                 | Light Gray Portal |\n| `bloxdTextureIdLimeConcrete`                   | `lime_concrete.png`                           | Lime Concrete, Lime Concrete Slab, Lime Concrete Stairs |\n| `bloxdTextureIdLimeGenSpawnCoal`               | `lime_gen_spawn_coal.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnIron`               | `lime_gen_spawn_iron.png`                     | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGenSpawnTop`                | `lime_gen_spawn_top.png`                      | Generator Spawn Block (Lime) |\n| `bloxdTextureIdLimeGlazedTerracotta`           | `lime_glazed_terracotta.png`                  | Lime Ceramic |\n| `bloxdTextureIdLimePlanks`                     | `lime_planks.png`                             | Lime Planks |\n| `bloxdTextureIdLimePortal`                     | `lime_portal0.png` (0-3)                      | Lime Portal |\n| `bloxdTextureIdLimeSpawnBlockSide`             | `lime_spawn_block_side.png`                   | Spawn Block (Lime) |\n| `bloxdTextureIdLimeSpawnBlockTop`              | `lime_spawn_block_top.png`                    | Spawn Block (Lime) |\n| `bloxdTextureIdLogAncientMaple`                | `log_ancient_maple.png`                       | Ancient Maple Log |\n| `bloxdTextureIdLogAspen`                       | `log_aspen.png`                               | Aspen Log |\n| `bloxdTextureIdLogCedar`                       | `log_cedar.png`                               | Cedar Log |\n| `bloxdTextureIdLogCherry`                      | `log_cherry.png`                              | Cherry Log |\n| `bloxdTextureIdLogJungle`                      | `log_jungle.png`                              | Jungle Log |\n| `bloxdTextureIdLogMango`                       | `log_mango.png`                               | Mango Log |\n| `bloxdTextureIdLogMaple`                       | `log_maple.png`                               | Maple Log |\n| `bloxdTextureIdLogPalm`                        | `log_palm.png`                                | Palm Log |\n| `bloxdTextureIdLogPear`                        | `log_pear.png`                                | Pear Log |\n| `bloxdTextureIdLogPine`                        | `log_pine.png`                                | Pine Log |\n| `bloxdTextureIdLogPlum`                        | `log_plum.png`                                | Plum Log |\n| `bloxdTextureIdLogSpectral`                    | `log_spectral.png`                            | Spectral Log |\n| `bloxdTextureIdLuckyBlockPinkQuestion`         | `lucky_block_pink_question.png`               | Pet Lucky Block, Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionRare`     | `lucky_block_pink_question_rare.png`          | Rare Potion Lucky Block |\n| `bloxdTextureIdLuckyBlockPinkQuestionSuper`    | `lucky_block_pink_question_super.png`         | Super Potion Lucky Block |\n| `bloxdTextureIdLuniteBlock`                    | `lunite_block.png`                            | Block of Lunite |\n| `bloxdTextureIdLuniteOre`                      | `lunite_ore.png`                              | Lunite Ore |\n| `bloxdTextureIdMachineBenchSide`               | `machine_bench_side.png`                      | Machine Bench |\n| `bloxdTextureIdMachineBenchTop`                | `machine_bench_top.png`                       | Machine Bench |\n| `bloxdTextureIdMachineSide`                    | `machine_side.png`                            | Alloy Kiln, Assembler, Crop Harvester, Crusher, Crystal Vat, Drop Pad, Forge Hopper, Generator, Mob Farm, Press, Recycler, Shatter Mill, Smelter, Tree Cutter, Volt Engine, Wire Mill |\n| `bloxdTextureIdMagentaConcrete`                | `magenta_concrete.png`                        | Magenta Concrete, Magenta Concrete Slab, Magenta Concrete Stairs |\n| `bloxdTextureIdMagentaGlazedTerracotta`        | `magenta_glazed_terracotta.png`               | Magenta Ceramic |\n| `bloxdTextureIdMagentaPlanks`                  | `magenta_planks.png`                          | Magenta Planks |\n| `bloxdTextureIdMagentaPortal`                  | `magenta_portal0.png` (0-3)                   | Magenta Portal |\n| `bloxdTextureIdMagentaSpawnBlockSide`          | `magenta_spawn_block_side.png`                | Spawn Block (Magenta) |\n| `bloxdTextureIdMagentaSpawnBlockTop`           | `magenta_spawn_block_top.png`                 | Spawn Block (Magenta) |\n| `bloxdTextureIdMagma`                          | `magma.png`                                   | Magma |\n| `bloxdTextureIdMailboxFront`                   | `mailbox_front.png`                           | Mailbox |\n| `bloxdTextureIdMailboxFrontFull`               | `mailbox_front_full.png`                      | Mailbox |\n| `bloxdTextureIdMailboxSide`                    | `mailbox_side.png`                            | Mailbox |\n| `bloxdTextureIdMangoBlockBottom`               | `mango_block_bottom.png`                      | Mango Block |\n| `bloxdTextureIdMangoBlockSide`                 | `mango_block_side.png`                        | Mango Block |\n| `bloxdTextureIdMangoBlockTop`                  | `mango_block_top.png`                         | Mango Block |\n| `bloxdTextureIdMegaCompressedMessyStone`       | `mega_compressed_messy_stone.png`             | Mega Compressed Messy Stone |\n| `bloxdTextureIdMelonSide`                      | `melon_side.png`                              | Melon |\n| `bloxdTextureIdMelonTop`                       | `melon_top.png`                               | Melon, Melon Helper |\n| `bloxdTextureIdMeltingIce`                     | `melting_ice.png`                             | Melting Ice |\n| `bloxdTextureIdMessyStone`                     | `messy_stone.png`                             | Messy Stone, Messy Stone Slab, Messy Stone Stairs, Stone Generator |\n| `bloxdTextureIdMobFarmBack`                    | `mob_farm_back.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmFront`                   | `mob_farm_front.png`                          | Mob Farm |\n| `bloxdTextureIdMobFarmSide`                    | `mob_farm_side.png`                           | Mob Farm |\n| `bloxdTextureIdMobFarmSideRunning`             | `mob_farm_side_running0.png` (0-3)            | Mob Farm |\n| `bloxdTextureIdMobFarmTop`                     | `mob_farm_top.png`                            | Mob Farm |\n| `bloxdTextureIdMobSpawnerBlockEmptySide`       | `mob_spawner_block_empty_side.png`            | Empty Spawner Block |\n| `bloxdTextureIdMobSpawnerBlockTop`             | `mob_spawner_block_top.png`                   | Bear Spawner Block, Camel Spawner Block, Cave Golem Spawner Block, Cow Spawner Block, Crone Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Empty Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Goofy Golem Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Moonstone Guardian Spawner Block, Pig Spawner Block, Sheep Spawner Block, Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerHostileBlockSide`     | `mob_spawner_hostile_block_side.png`          | Bear Spawner Block, Cave Golem Spawner Block, Crone Spawner Block, Diamond Guardian Spawner Block, Draugr Huntress Spawner Block, Draugr Knight Spawner Block, Draugr Reaver Spawner Block, Draugr Skeleton Spawner Block, Draugr Warper Spawner Block, Draugr Zombie Spawner Block, Frost Golem Spawner Block, Frost Skeleton Spawner Block, Frost Wraith Spawner Block, Frost Zombie Spawner Block, Gold Guardian Spawner Block, Gold Watermelon Stag Spawner Block, Gorilla Spawner Block, Iron Guardian Spawner Block, Magma Golem Spawner Block, Moonstone Guardian Spawner Block, Stag Spawner Block, Stalker Spawner Block, Tiki Terror Spawner Block |\n| `bloxdTextureIdMobSpawnerNeutralBlockSide`     | `mob_spawner_neutral_block_side.png`          | Slime Spawner Block, Spirit Bear Spawner Block, Spirit Golem Spawner Block, Spirit Gorilla Spawner Block, Spirit Stag Spawner Block, Spirit Wolf Spawner Block, Wildcat Spawner Block, Wolf Spawner Block |\n| `bloxdTextureIdMobSpawnerPassiveBlockSide`     | `mob_spawner_passive_block_side.png`          | Camel Spawner Block, Cow Spawner Block, Deer Spawner Block, Diamond Goofy Golem Spawner Block, Gold Goofy Golem Spawner Block, Horse Spawner Block, Iron Goofy Golem Spawner Block, Moonstone Goofy Golem Spawner Block, Pig Spawner Block, Sheep Spawner Block |\n| `bloxdTextureIdMoonstoneBlock`                 | `moonstone_block.png`                         | Block of Moonstone |\n| `bloxdTextureIdMoonstoneChestBack`             | `moonstone_chest_back.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestFront`            | `moonstone_chest_front.png`                   | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestSide`             | `moonstone_chest_side.png`                    | Moonstone Chest |\n| `bloxdTextureIdMoonstoneChestTop`              | `moonstone_chest_top.png`                     | Moonstone Chest |\n| `bloxdTextureIdMoonstoneExplosiveSide`         | `moonstone_explosive_side.png`                | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneExplosiveTop`          | `moonstone_explosive_top.png`                 | Moonstone Explosive |\n| `bloxdTextureIdMoonstoneGenSpawnSide`          | `moonstone_gen_spawn_side.png`                | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneGenSpawnTop`           | `moonstone_gen_spawn_top.png`                 | Generator Spawn Block (Moonstone) |\n| `bloxdTextureIdMoonstoneOre`                   | `moonstone_ore.png`                           | Moonstone Ore |\n| `bloxdTextureIdMossyCobblestone`               | `mossy_cobblestone.png`                       | Mossy Messy Stone, Mossy Stone Slab, Mossy Stone Stairs |\n| `bloxdTextureIdMushroomStem`                   | `mushroom_stem.png`                           | Mushroom Stem |\n| `bloxdTextureIdMysteryBlock`                   | `mystery_block.png`                           | Mystery Block |\n| `bloxdTextureIdNeonBlack`                      | `neon_black.png`                              | Black Neon |\n| `bloxdTextureIdNeonBlue`                       | `neon_blue.png`                               | Blue Neon |\n| `bloxdTextureIdNeonBrown`                      | `neon_brown.png`                              | Brown Neon |\n| `bloxdTextureIdNeonCyan`                       | `neon_cyan.png`                               | Cyan Neon |\n| `bloxdTextureIdNeonGray`                       | `neon_gray.png`                               | Gray Neon |\n| `bloxdTextureIdNeonGreen`                      | `neon_green.png`                              | Green Neon |\n| `bloxdTextureIdNeonLightBlue`                  | `neon_light_blue.png`                         | Light Blue Neon |\n| `bloxdTextureIdNeonLightGray`                  | `neon_light_gray.png`                         | Light Gray Neon |\n| `bloxdTextureIdNeonLime`                       | `neon_lime.png`                               | Lime Neon |\n| `bloxdTextureIdNeonMagenta`                    | `neon_magenta.png`                            | Magenta Neon |\n| `bloxdTextureIdNeonOrange`                     | `neon_orange.png`                             | Orange Neon |\n| `bloxdTextureIdNeonPink`                       | `neon_pink.png`                               | Pink Neon |\n| `bloxdTextureIdNeonPurple`                     | `neon_purple.png`                             | Purple Neon |\n| `bloxdTextureIdNeonRed`                        | `neon_red.png`                                | Red Neon |\n| `bloxdTextureIdNeonWhite`                      | `neon_white.png`                              | White Neon |\n| `bloxdTextureIdNeonYellow`                     | `neon_yellow.png`                             | Yellow Neon |\n| `bloxdTextureIdNetherBrick`                    | `nether_brick.png`                            | Dark Red Brick |\n| `bloxdTextureIdNetherrack`                     | `netherrack.png`                              | Dark Red Stone |\n| `bloxdTextureIdNovaBombSide`                   | `nova_bomb_side.png`                          | Nova Bomb |\n| `bloxdTextureIdNovaBombTop`                    | `nova_bomb_top.png`                           | Nova Bomb |\n| `bloxdTextureIdObbyAbsorbBlock`                | `obby_absorb_block.png`                       | Obby Absorb Block |\n| `bloxdTextureIdObbyAbsorbDeathBlock`           | `obby_absorb_death_block.png`                 | Obby Absorb Death Block |\n| `bloxdTextureIdObbyDeathBlock`                 | `obby_death_block.png`                        | Obby Death Block |\n| `bloxdTextureIdObsidian`                       | `obsidian.png`                                | Obsidian |\n| `bloxdTextureIdOneWayGlass`                    | `one_way_glass.png`                           | One Way Glass |\n| `bloxdTextureIdOneWayGlassBlack`               | `one_way_glass_black.png`                     | Black One Way Glass |\n| `bloxdTextureIdOneWayGlassBlue`                | `one_way_glass_blue.png`                      | Blue One Way Glass |\n| `bloxdTextureIdOneWayGlassBrown`               | `one_way_glass_brown.png`                     | Brown One Way Glass |\n| `bloxdTextureIdOneWayGlassClear`               | `one_way_glass_clear.png`                     | One Way Glass |\n| `bloxdTextureIdOneWayGlassCyan`                | `one_way_glass_cyan.png`                      | Cyan One Way Glass |\n| `bloxdTextureIdOneWayGlassGray`                | `one_way_glass_gray.png`                      | Gray One Way Glass |\n| `bloxdTextureIdOneWayGlassGreen`               | `one_way_glass_green.png`                     | Green One Way Glass |\n| `bloxdTextureIdOneWayGlassLightBlue`           | `one_way_glass_light_blue.png`                | Light Blue One Way Glass |\n| `bloxdTextureIdOneWayGlassLightGray`           | `one_way_glass_light_gray.png`                | Light Gray One Way Glass |\n| `bloxdTextureIdOneWayGlassLime`                | `one_way_glass_lime.png`                      | Lime One Way Glass |\n| `bloxdTextureIdOneWayGlassMagenta`             | `one_way_glass_magenta.png`                   | Magenta One Way Glass |\n| `bloxdTextureIdOneWayGlassOrange`              | `one_way_glass_orange.png`                    | Orange One Way Glass |\n| `bloxdTextureIdOneWayGlassPink`                | `one_way_glass_pink.png`                      | Pink One Way Glass |\n| `bloxdTextureIdOneWayGlassPurple`              | `one_way_glass_purple.png`                    | Purple One Way Glass |\n| `bloxdTextureIdOneWayGlassRed`                 | `one_way_glass_red.png`                       | Red One Way Glass |\n| `bloxdTextureIdOneWayGlassWhite`               | `one_way_glass_white.png`                     | White One Way Glass |\n| `bloxdTextureIdOneWayGlassYellow`              | `one_way_glass_yellow.png`                    | Yellow One Way Glass |\n| `bloxdTextureIdOrangeConcrete`                 | `orange_concrete.png`                         | Orange Concrete, Orange Concrete Slab, Orange Concrete Stairs |\n| `bloxdTextureIdOrangeGlazedTerracotta`         | `orange_glazed_terracotta.png`                | Orange Ceramic |\n| `bloxdTextureIdOrangeLuckyBlock`               | `orange_lucky_block.png`                      | Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockRare`           | `orange_lucky_block_rare.png`                 | Rare Tools Lucky Block |\n| `bloxdTextureIdOrangeLuckyBlockSuper`          | `orange_lucky_block_super.png`                | Super Tools Lucky Block |\n| `bloxdTextureIdOrangePlanks`                   | `orange_planks.png`                           | Orange Planks |\n| `bloxdTextureIdOrangePortal`                   | `orange_portal0.png` (0-3)                    | Orange Portal |\n| `bloxdTextureIdOrangeSpawnBlockSide`           | `orange_spawn_block_side.png`                 | Spawn Block (Orange) |\n| `bloxdTextureIdOrangeSpawnBlockTop`            | `orange_spawn_block_top.png`                  | Spawn Block (Orange) |\n| `bloxdTextureIdOreGenSpawnSide`                | `ore_gen_spawn_side.png`                      | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOreGenSpawnTop`                 | `ore_gen_spawn_top.png`                       | Generator Spawn Block (Ore) |\n| `bloxdTextureIdOutput`                         | `output.png`                                  | Centrifuge, Collider, Condenser, Coolant Mixer, Reactor Port, Synthesizer |\n| `bloxdTextureIdPackedSnow`                     | `packed_snow.png`                             | Packed Snow |\n| `bloxdTextureIdPartsBenchSide`                 | `parts_bench_side.png`                        | Parts Bench |\n| `bloxdTextureIdPartsBenchTop`                  | `parts_bench_top.png`                         | Parts Bench |\n| `bloxdTextureIdPatternedGlassBlack`            | `patterned_glass_black.png`                   | Patterned Black Glass, Patterned Black Glass Pane |\n| `bloxdTextureIdPatternedGlassBlue`             | `patterned_glass_blue.png`                    | Patterned Blue Glass, Patterned Blue Glass Pane |\n| `bloxdTextureIdPatternedGlassBrown`            | `patterned_glass_brown.png`                   | Patterned Brown Glass, Patterned Brown Glass Pane |\n| `bloxdTextureIdPatternedGlassCyan`             | `patterned_glass_cyan.png`                    | Patterned Cyan Glass, Patterned Cyan Glass Pane |\n| `bloxdTextureIdPatternedGlassGray`             | `patterned_glass_gray.png`                    | Patterned Gray Glass, Patterned Gray Glass Pane |\n| `bloxdTextureIdPatternedGlassGreen`            | `patterned_glass_green.png`                   | Patterned Green Glass, Patterned Green Glass Pane |\n| `bloxdTextureIdPatternedGlassLightBlue`        | `patterned_glass_light_blue.png`              | Patterned Light Blue Glass, Patterned Light Blue Glass Pane |\n| `bloxdTextureIdPatternedGlassLightGray`        | `patterned_glass_light_gray.png`              | Patterned Light Gray Glass, Patterned Light Gray Glass Pane |\n| `bloxdTextureIdPatternedGlassLime`             | `patterned_glass_lime.png`                    | Patterned Lime Glass, Patterned Lime Glass Pane |\n| `bloxdTextureIdPatternedGlassMagenta`          | `patterned_glass_magenta.png`                 | Patterned Magenta Glass, Patterned Magenta Glass Pane |\n| `bloxdTextureIdPatternedGlassOrange`           | `patterned_glass_orange.png`                  | Patterned Orange Glass, Patterned Orange Glass Pane |\n| `bloxdTextureIdPatternedGlassPink`             | `patterned_glass_pink.png`                    | Patterned Pink Glass, Patterned Pink Glass Pane |\n| `bloxdTextureIdPatternedGlassPurple`           | `patterned_glass_purple.png`                  | Patterned Purple Glass, Patterned Purple Glass Pane |\n| `bloxdTextureIdPatternedGlassRed`              | `patterned_glass_red.png`                     | Patterned Red Glass, Patterned Red Glass Pane |\n| `bloxdTextureIdPatternedGlassWhite`            | `patterned_glass_white.png`                   | Patterned White Glass, Patterned White Glass Pane |\n| `bloxdTextureIdPatternedGlassYellow`           | `patterned_glass_yellow.png`                  | Patterned Yellow Glass, Patterned Yellow Glass Pane |\n| `bloxdTextureIdPearBlockBottom`                | `pear_block_bottom.png`                       | Pear Block |\n| `bloxdTextureIdPearBlockSide`                  | `pear_block_side.png`                         | Pear Block |\n| `bloxdTextureIdPearBlockTop`                   | `pear_block_top.png`                          | Pear Block |\n| `bloxdTextureIdPetLuckyBlock`                  | `pet_lucky_block.png`                         | Pet Lucky Block |\n| `bloxdTextureIdPineConeBlockSide`              | `pine_cone_block_side.png`                    | Pine Cone Block |\n| `bloxdTextureIdPineConeBlockTop`               | `pine_cone_block_top.png`                     | Pine Cone Block |\n| `bloxdTextureIdPineGrassBlock`                 | `pine_grass_block.png`                        | Overgrown Pine Grass Block, Pine Grass Block, Pine Grass Slab |\n| `bloxdTextureIdPineGrassBlockSide`             | `pine_grass_block_side.png`                   | Pine Grass Block |\n| `bloxdTextureIdPinkConcrete`                   | `pink_concrete.png`                           | Pink Concrete, Pink Concrete Slab, Pink Concrete Stairs |\n| `bloxdTextureIdPinkGenSpawnCoal`               | `pink_gen_spawn_coal.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnIron`               | `pink_gen_spawn_iron.png`                     | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGenSpawnTop`                | `pink_gen_spawn_top.png`                      | Generator Spawn Block (Pink) |\n| `bloxdTextureIdPinkGlazedTerracotta`           | `pink_glazed_terracotta.png`                  | Pink Ceramic |\n| `bloxdTextureIdPinkPlanks`                     | `pink_planks.png`                             | Pink Planks |\n| `bloxdTextureIdPinkPortal`                     | `pink_portal0.png` (0-3)                      | Pink Portal |\n| `bloxdTextureIdPinkSpawnBlockSide`             | `pink_spawn_block_side.png`                   | Spawn Block (Pink) |\n| `bloxdTextureIdPinkSpawnBlockTop`              | `pink_spawn_block_top.png`                    | Spawn Block (Pink) |\n| `bloxdTextureIdPlanksAspen`                    | `planks_aspen.png`                            | Aspen Fence, Aspen Fence Gate, Aspen Slab, Aspen Stairs, Aspen Wood Planks, _Aspen Fence Gate Top, _Aspen Fence Top |\n| `bloxdTextureIdPlanksCedar`                    | `planks_cedar.png`                            | Cedar Fence, Cedar Fence Gate, Cedar Slab, Cedar Stairs, Cedar Wood Planks, _Cedar Fence Gate Top, _Cedar Fence Top |\n| `bloxdTextureIdPlanksCherry`                   | `planks_cherry.png`                           | Cherry Fence, Cherry Fence Gate, Cherry Slab, Cherry Stairs, Cherry Wood Planks, _Cherry Fence Gate Top, _Cherry Fence Top |\n| `bloxdTextureIdPlanksJungle`                   | `planks_jungle.png`                           | Jungle Fence, Jungle Fence Gate, Jungle Slab, Jungle Stairs, Jungle Wood Planks, _Jungle Fence Gate Top, _Jungle Fence Top |\n| `bloxdTextureIdPlanksMango`                    | `planks_mango.png`                            | Mango Fence, Mango Fence Gate, Mango Slab, Mango Stairs, Mango Wood Planks, _Mango Fence Gate Top, _Mango Fence Top |\n| `bloxdTextureIdPlanksMaple`                    | `planks_maple.png`                            | Bookshelf, Empty Bookshelf, Maple Fence, Maple Fence Gate, Maple Slab, Maple Stairs, Maple Wood Planks, _Maple Fence Gate Top, _Maple Fence Top |\n| `bloxdTextureIdPlanksPalm`                     | `planks_palm.png`                             | Palm Fence, Palm Fence Gate, Palm Slab, Palm Stairs, Palm Wood Planks, _Palm Fence Gate Top, _Palm Fence Top |\n| `bloxdTextureIdPlanksPear`                     | `planks_pear.png`                             | Pear Fence, Pear Fence Gate, Pear Slab, Pear Stairs, Pear Wood Planks, _Pear Fence Gate Top, _Pear Fence Top |\n| `bloxdTextureIdPlanksPine`                     | `planks_pine.png`                             | Pine Fence, Pine Fence Gate, Pine Slab, Pine Stairs, Pine Wood Planks, _Pine Fence Gate Top, _Pine Fence Top |\n| `bloxdTextureIdPlanksPlum`                     | `planks_plum.png`                             | Plum Fence, Plum Fence Gate, Plum Slab, Plum Stairs, Plum Wood Planks, _Plum Fence Gate Top, _Plum Fence Top |\n| `bloxdTextureIdPlanksSpectral`                 | `planks_spectral.png`                         | Spectral Fence, Spectral Fence Gate, Spectral Slab, Spectral Stairs, Spectral Wood Planks, _Spectral Fence Gate Top, _Spectral Fence Top |\n| `bloxdTextureIdPlumBlockBottom`                | `plum_block_bottom.png`                       | Plum Block |\n| `bloxdTextureIdPlumBlockSide`                  | `plum_block_side.png`                         | Plum Block |\n| `bloxdTextureIdPlumBlockTop`                   | `plum_block_top.png`                          | Plum Block |\n| `bloxdTextureIdPodzolTop`                      | `podzol_top.png`                              | Useless Soil |\n| `bloxdTextureIdPotatoBlock`                    | `potato_block.png`                            | Potato Block |\n| `bloxdTextureIdPotionLuckyBlock`               | `potion_lucky_block.png`                      | Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockRare`           | `potion_lucky_block_rare.png`                 | Rare Potion Lucky Block |\n| `bloxdTextureIdPotionLuckyBlockSuper`          | `potion_lucky_block_super.png`                | Super Potion Lucky Block |\n| `bloxdTextureIdPressBack`                      | `press_back.png`                              | Press |\n| `bloxdTextureIdPressFront`                     | `press_front.png`                             | Press |\n| `bloxdTextureIdPressSide`                      | `press_side.png`                              | Press |\n| `bloxdTextureIdPressSideRunning`               | `press_side_running0.png` (0-3)               | Press |\n| `bloxdTextureIdPressTop`                       | `press_top.png`                               | Press |\n| `bloxdTextureIdProtector`                      | `protector.png`                               | Protector |\n| `bloxdTextureIdProtectorFaction`               | `protector_faction.png`                       | Faction Protector |\n| `bloxdTextureIdProtectorTribe`                 | `protector_tribe.png`                         | Tribe Protector |\n| `bloxdTextureIdPumpBottom`                     | `pump_bottom.png`                             | Pump |\n| `bloxdTextureIdPumpSide`                       | `pump_side.png`                               | Pump |\n| `bloxdTextureIdPumpSideRunning`                | `pump_side_running0.png` (0-3)                | Pump |\n| `bloxdTextureIdPumpTop`                        | `pump_top.png`                                | Pump |\n| `bloxdTextureIdPumpkinFaceOn`                  | `pumpkin_face_on.png`                         | Jack o'Lantern |\n| `bloxdTextureIdPumpkinSide`                    | `pumpkin_side.png`                            | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPumpkinTop`                     | `pumpkin_top.png`                             | Carved Pumpkin, Jack o'Lantern, Pumpkin |\n| `bloxdTextureIdPureCoalOre`                    | `pure_coal_ore.png`                           | Pure Coal Ore |\n| `bloxdTextureIdPureCopperOre`                  | `pure_copper_ore.png`                         | Pure Copper Ore |\n| `bloxdTextureIdPureDiamondOre`                 | `pure_diamond_ore.png`                        | Pure Diamond Ore |\n| `bloxdTextureIdPureGoldOre`                    | `pure_gold_ore.png`                           | Pure Gold Ore |\n| `bloxdTextureIdPureIronOre`                    | `pure_iron_ore.png`                           | Pure Iron Ore |\n| `bloxdTextureIdPureMoonstoneOre`               | `pure_moonstone_ore.png`                      | Pure Moonstone Ore |\n| `bloxdTextureIdPureUraniumOre`                 | `pure_uranium_ore.png`                        | Pure Uranium Ore |\n| `bloxdTextureIdPureVoltiteOre`                 | `pure_voltite_ore.png`                        | Pure Voltite Ore |\n| `bloxdTextureIdPurpleConcrete`                 | `purple_concrete.png`                         | Purple Concrete, Purple Concrete Slab, Purple Concrete Stairs |\n| `bloxdTextureIdPurpleGlazedTerracotta`         | `purple_glazed_terracotta.png`                | Purple Ceramic |\n| `bloxdTextureIdPurpleLuckyBlock`               | `purple_lucky_block.png`                      | Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockRare`           | `purple_lucky_block_rare.png`                 | Rare Building Lucky Block |\n| `bloxdTextureIdPurpleLuckyBlockSuper`          | `purple_lucky_block_super.png`                | Super Building Lucky Block |\n| `bloxdTextureIdPurplePlanks`                   | `purple_planks.png`                           | Purple Planks |\n| `bloxdTextureIdPurplePortal`                   | `purple_portal0.png` (0-3)                    | Purple Portal |\n| `bloxdTextureIdPurpleSpawnBlockSide`           | `purple_spawn_block_side.png`                 | Spawn Block (Purple) |\n| `bloxdTextureIdPurpleSpawnBlockTop`            | `purple_spawn_block_top.png`                  | Spawn Block (Purple) |\n| `bloxdTextureIdQuartzBlockChiseled`            | `quartz_block_chiseled.png`                   | Chiseled Block of Quartz |\n| `bloxdTextureIdQuartzBlockSide`                | `quartz_block_side.png`                       | Block of Quartz |\n| `bloxdTextureIdRadarBottom`                    | `radar_bottom.png`                            | Active Radar, Inactive Radar, Radar, _Active Radar Back, _Inactive Radar Back, _Radar Back |\n| `bloxdTextureIdRadarScreen`                    | `radar_screen0.png` (0-3)                     | Active Radar |\n| `bloxdTextureIdRadarSideActive`                | `radar_side_active.png`                       | Active Radar, Radar, _Active Radar Back, _Radar Back |\n| `bloxdTextureIdRadarSideInactive`              | `radar_side_inactive.png`                     | Inactive Radar, _Inactive Radar Back |\n| `bloxdTextureIdRadarTopActive`                 | `radar_top_active.png`                        | Radar |\n| `bloxdTextureIdRadarTopInactive`               | `radar_top_inactive.png`                      | Inactive Radar |\n| `bloxdTextureIdReactorBase`                    | `reactor_base.png`                            | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorBaseTop`                 | `reactor_base_top.png`                        | Reactor Frame, Reactor Glass |\n| `bloxdTextureIdReactorCasing`                  | `reactor_casing.png`                          | Reactor Casing |\n| `bloxdTextureIdReactorControllerGreen`         | `reactor_controller_green0.png` (0-1)         | Reactor Controller |\n| `bloxdTextureIdReactorControllerOrange`        | `reactor_controller_orange0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorControllerRed`           | `reactor_controller_red0.png` (0-1)           | Reactor Controller |\n| `bloxdTextureIdReactorControllerYellow`        | `reactor_controller_yellow0.png` (0-1)        | Reactor Controller |\n| `bloxdTextureIdReactorFrame`                   | `reactor_frame.png`                           | Reactor Controller, Reactor Frame |\n| `bloxdTextureIdReactorGlass`                   | `reactor_glass.png`                           | Reactor Glass |\n| `bloxdTextureIdReactorSlag`                    | `reactor_slag.png`                            | Reactor Slag |\n| `bloxdTextureIdRecyclerBack`                   | `recycler_back.png`                           | Recycler |\n| `bloxdTextureIdRecyclerFront`                  | `recycler_front.png`                          | Recycler |\n| `bloxdTextureIdRecyclerSide`                   | `recycler_side.png`                           | Recycler |\n| `bloxdTextureIdRecyclerSideRunning`            | `recycler_side_running0.png` (0-3)            | Recycler |\n| `bloxdTextureIdRecyclerTop`                    | `recycler_top.png`                            | Recycler |\n| `bloxdTextureIdRedConcrete`                    | `red_concrete.png`                            | Red Concrete, Red Concrete Slab, Red Concrete Stairs |\n| `bloxdTextureIdRedGenSpawnCoal`                | `red_gen_spawn_coal.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnIron`                | `red_gen_spawn_iron.png`                      | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGenSpawnTop`                 | `red_gen_spawn_top.png`                       | Generator Spawn Block (Red) |\n| `bloxdTextureIdRedGlazedTerracotta`            | `red_glazed_terracotta.png`                   | Red Ceramic |\n| `bloxdTextureIdRedLuckyBlock`                  | `red_lucky_block.png`                         | Gun Lucky Block, Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockRare`              | `red_lucky_block_rare.png`                    | Rare Weapon Lucky Block |\n| `bloxdTextureIdRedLuckyBlockSuper`             | `red_lucky_block_super.png`                   | Super Weapon Lucky Block |\n| `bloxdTextureIdRedMushroomBlock`               | `red_mushroom_block.png`                      | Red Mushroom Block |\n| `bloxdTextureIdRedPlanks`                      | `red_planks.png`                              | Red Planks |\n| `bloxdTextureIdRedPortal`                      | `red_portal0.png` (0-3)                       | Red Portal |\n| `bloxdTextureIdRedSand`                        | `red_sand.png`                                | Red Sand |\n| `bloxdTextureIdRedSandstone`                   | `red_sandstone.png`                           | Red Sandstone, Red Sandstone Slab, Red Sandstone Stairs |\n| `bloxdTextureIdRedSandstoneBrick`              | `red_sandstone_brick.png`                     | Red Sandstone Bricks, Red Sandstone Bricks Slab, Red Sandstone Bricks Stairs |\n| `bloxdTextureIdRedSandstoneTop`                | `red_sandstone_top.png`                       | Smooth Red Sandstone, Smooth Red Sandstone Slab, Smooth Red Sandstone Stairs |\n| `bloxdTextureIdRedSpawnBlockSide`              | `red_spawn_block_side.png`                    | Spawn Block (Red) |\n| `bloxdTextureIdRedSpawnBlockTop`               | `red_spawn_block_top.png`                     | Goal Block (Red), Spawn Block (Red) |\n| `bloxdTextureIdRedstoneLampOff`                | `redstone_lamp_off.png`                       | Dim Lamp Off |\n| `bloxdTextureIdRedstoneLampOn`                 | `redstone_lamp_on.png`                        | Dim Lamp On |\n| `bloxdTextureIdRocketBlock`                    | `rocket_block.png`                            | Obby Rocket, Rocket |\n| `bloxdTextureIdRockyDirt`                      | `rocky_dirt.png`                              | Rocky Dirt |\n| `bloxdTextureIdRopeBlock`                      | `rope_block.png`                              | Rope Block |\n| `bloxdTextureIdSand`                           | `sand.png`                                    | Sand |\n| `bloxdTextureIdSandstoneBrick`                 | `sandstone_brick.png`                         | Sandstone Bricks, Sandstone Bricks Slab, Sandstone Bricks Stairs |\n| `bloxdTextureIdSandstoneNormal`                | `sandstone_normal.png`                        | Sandstone, Sandstone Slab, Sandstone Stairs |\n| `bloxdTextureIdSandstoneTop`                   | `sandstone_top.png`                           | Smooth Sandstone, Smooth Sandstone Slab, Smooth Sandstone Stairs |\n| `bloxdTextureIdScaffolding`                    | `scaffolding.png`                             | Scaffolding |\n| `bloxdTextureIdScorpionEggs`                   | `scorpion_eggs.png`                           | Scorpion Eggs Block |\n| `bloxdTextureIdShatterMillBack`                | `shatter_mill_back.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillFront`               | `shatter_mill_front.png`                      | Shatter Mill |\n| `bloxdTextureIdShatterMillSide`                | `shatter_mill_side.png`                       | Shatter Mill |\n| `bloxdTextureIdShatterMillSideRunning`         | `shatter_mill_side_running0.png` (0-3)        | Shatter Mill |\n| `bloxdTextureIdShatterMillTop`                 | `shatter_mill_top.png`                        | Shatter Mill |\n| `bloxdTextureIdShopTraderSpawnFace`            | `shop_trader_spawn_face.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnSide`            | `shop_trader_spawn_side.png`                  | Trader Shop Spawn Block |\n| `bloxdTextureIdShopTraderSpawnTop`             | `shop_trader_spawn_top.png`                   | Trader Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnFace`            | `shop_wizard_spawn_face.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnSide`            | `shop_wizard_spawn_side.png`                  | Wizard Shop Spawn Block |\n| `bloxdTextureIdShopWizardSpawnTop`             | `shop_wizard_spawn_top.png`                   | Wizard Shop Spawn Block |\n| `bloxdTextureIdSkySpring`                      | `sky_spring0.png` (0-3)                       | Sky Spring |\n| `bloxdTextureIdSkyTapBack`                     | `sky_tap_back.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapBottom`                   | `sky_tap_bottom.png`                          | Sky Tap |\n| `bloxdTextureIdSkyTapFront`                    | `sky_tap_front.png`                           | Sky Tap |\n| `bloxdTextureIdSkyTapSide`                     | `sky_tap_side.png`                            | Sky Tap |\n| `bloxdTextureIdSkyTapSideRunning`              | `sky_tap_side_running0.png` (0-3)             | Sky Tap |\n| `bloxdTextureIdSkyTapTop`                      | `sky_tap_top.png`                             | Sky Tap |\n| `bloxdTextureIdSlabAndesiteBrickSide`          | `slab_andesite_brick_side.png`                | Andesite Bricks Slab |\n| `bloxdTextureIdSlabAspenSide`                  | `slab_aspen_side.png`                         | Aspen Slab |\n| `bloxdTextureIdSlabBrickSide`                  | `slab_brick_side.png`                         | Bricks Slab |\n| `bloxdTextureIdSlabCedarSide`                  | `slab_cedar_side.png`                         | Cedar Slab |\n| `bloxdTextureIdSlabCherrySide`                 | `slab_cherry_side.png`                        | Cherry Slab |\n| `bloxdTextureIdSlabChiseledRedSandstoneSide`   | `slab_chiseled_red_sandstone_side.png`        | Engraved Red Sandstone Slab |\n| `bloxdTextureIdSlabChiseledSandstoneSide`      | `slab_chiseled_sandstone_side.png`            | Engraved Sandstone Slab |\n| `bloxdTextureIdSlabCobblestoneSide`            | `slab_cobblestone_side.png`                   | Messy Stone Slab |\n| `bloxdTextureIdSlabCutRedSandstoneSide`        | `slab_cut_red_sandstone_side.png`             | Marked Red Sandstone Slab |\n| `bloxdTextureIdSlabCutSandstoneSide`           | `slab_cut_sandstone_side.png`                 | Marked Sandstone Slab |\n| `bloxdTextureIdSlabDioriteBrickSide`           | `slab_diorite_brick_side.png`                 | Diorite Bricks Slab |\n| `bloxdTextureIdSlabDirtSide`                   | `slab_dirt_side.png`                          | Dirt Slab |\n| `bloxdTextureIdSlabDryGrassTopSide`            | `slab_dry_grass_top_side.png`                 | Dry Grass Slab |\n| `bloxdTextureIdSlabEngravedAndesiteSide`       | `slab_engraved_andesite_side.png`             | Engraved Andesite Slab |\n| `bloxdTextureIdSlabEngravedDioriteSide`        | `slab_engraved_diorite_side.png`              | Engraved Diorite Slab |\n| `bloxdTextureIdSlabEngravedGraniteSide`        | `slab_engraved_granite_side.png`              | Engraved Granite Slab |\n| `bloxdTextureIdSlabGraniteBrickSide`           | `slab_granite_brick_side.png`                 | Granite Bricks Slab |\n| `bloxdTextureIdSlabGrassTopSide`               | `slab_grass_top_side.png`                     | Grass Slab |\n| `bloxdTextureIdSlabIceBrickSide`               | `slab_ice_brick_side.png`                     | Ice Bricks Slab |\n| `bloxdTextureIdSlabJungleGrassTopSide`         | `slab_jungle_grass_top_side.png`              | Jungle Grass Slab |\n| `bloxdTextureIdSlabJungleSide`                 | `slab_jungle_side.png`                        | Jungle Slab |\n| `bloxdTextureIdSlabMangoSide`                  | `slab_mango_side.png`                         | Mango Slab |\n| `bloxdTextureIdSlabMapleSide`                  | `slab_maple_side.png`                         | Maple Slab |\n| `bloxdTextureIdSlabMossyCobblestoneSide`       | `slab_mossy_cobblestone_side.png`             | Mossy Stone Slab |\n| `bloxdTextureIdSlabPalmSide`                   | `slab_palm_side.png`                          | Palm Slab |\n| `bloxdTextureIdSlabPearSide`                   | `slab_pear_side.png`                          | Pear Slab |\n| `bloxdTextureIdSlabPineGrassTopSide`           | `slab_pine_grass_top_side.png`                | Pine Grass Slab |\n| `bloxdTextureIdSlabPineSide`                   | `slab_pine_side.png`                          | Pine Slab |\n| `bloxdTextureIdSlabPlumSide`                   | `slab_plum_side.png`                          | Plum Slab |\n| `bloxdTextureIdSlabRedSandstoneBrickSide`      | `slab_red_sandstone_brick_side.png`           | Red Sandstone Bricks Slab |\n| `bloxdTextureIdSlabRedSandstoneSide`           | `slab_red_sandstone_side.png`                 | Red Sandstone Slab |\n| `bloxdTextureIdSlabSandstoneBrickSide`         | `slab_sandstone_brick_side.png`               | Sandstone Bricks Slab |\n| `bloxdTextureIdSlabSandstoneNormalSide`        | `slab_sandstone_normal_side.png`              | Sandstone Slab |\n| `bloxdTextureIdSlabSmoothStoneSide`            | `slab_smooth_stone_side.png`                  | Smooth Stone Slab |\n| `bloxdTextureIdSlabSpectralSide`               | `slab_spectral_side.png`                      | Spectral Slab |\n| `bloxdTextureIdSlabStoneAndesiteSide`          | `slab_stone_andesite_side.png`                | Andesite Slab |\n| `bloxdTextureIdSlabStoneAndesiteSmoothSide`    | `slab_stone_andesite_smooth_side.png`         | Smooth Andesite Slab |\n| `bloxdTextureIdSlabStoneDioriteSide`           | `slab_stone_diorite_side.png`                 | Diorite Slab |\n| `bloxdTextureIdSlabStoneDioriteSmoothSide`     | `slab_stone_diorite_smooth_side.png`          | Smooth Diorite Slab |\n| `bloxdTextureIdSlabStoneGraniteSide`           | `slab_stone_granite_side.png`                 | Granite Slab |\n| `bloxdTextureIdSlabStoneGraniteSmoothSide`     | `slab_stone_granite_smooth_side.png`          | Smooth Granite Slab |\n| `bloxdTextureIdSlabStoneSide`                  | `slab_stone_side.png`                         | Stone Slab |\n| `bloxdTextureIdSlabStonebrickCarvedSide`       | `slab_stonebrick_carved_side.png`             | Engraved Stone Slab |\n| `bloxdTextureIdSlabStonebrickMossySide`        | `slab_stonebrick_mossy_side.png`              | Mossy Stone Bricks Slab |\n| `bloxdTextureIdSlabStonebrickSide`             | `slab_stonebrick_side.png`                    | Stone Bricks Slab |\n| `bloxdTextureIdSmelterBack`                    | `smelter_back.png`                            | Smelter |\n| `bloxdTextureIdSmelterFront`                   | `smelter_front.png`                           | Smelter |\n| `bloxdTextureIdSmelterSide`                    | `smelter_side.png`                            | Smelter |\n| `bloxdTextureIdSmelterSideRunning`             | `smelter_side_running0.png` (0-3)             | Smelter |\n| `bloxdTextureIdSmelterTop`                     | `smelter_top.png`                             | Smelter |\n| `bloxdTextureIdSmoke`                          | `smoke0.png` (0-3)                            | Smoke Block |\n| `bloxdTextureIdSmoothStone`                    | `smooth_stone.png`                            | Smooth Double Stone Slab, Smooth Stone, Smooth Stone Slab, Smooth Stone Stairs |\n| `bloxdTextureIdSnow`                           | `snow.png`                                    | Snow |\n| `bloxdTextureIdSnowyMessyStone`                | `snowy_messy_stone.png`                       | Snowy Messy Stone, Snowy Stone Slab |\n| `bloxdTextureIdSnowyMessyStoneSide`            | `snowy_messy_stone_side.png`                  | Snowy Stone Slab |\n| `bloxdTextureIdSolarPanelBottom`               | `solar_panel_bottom.png`                      | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelSide`                 | `solar_panel_side.png`                        | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSolarPanelTop`                  | `solar_panel_top.png`                         | Solar Panel, _Solar Panel NE, _Solar Panel NW, _Solar Panel SE |\n| `bloxdTextureIdSortingGateSlabSide`            | `sorting_gate_slab_side.png`                  | Sorting Gate |\n| `bloxdTextureIdSortingGateTop`                 | `sorting_gate_top.png`                        | Sorting Gate |\n| `bloxdTextureIdSortingGateTopRight`            | `sorting_gate_top_right.png`                  | Sorting Gate |\n| `bloxdTextureIdSplitterSlabSide`               | `splitter_slab_side.png`                      | Splitter |\n| `bloxdTextureIdSplitterTop`                    | `splitter_top.png`                            | Splitter |\n| `bloxdTextureIdSplitterTopFrontRight`          | `splitter_top_front_right.png`                | Splitter |\n| `bloxdTextureIdSplitterTopLeftFront`           | `splitter_top_left_front.png`                 | Splitter |\n| `bloxdTextureIdSponge`                         | `sponge.png`                                  | Sponge |\n| `bloxdTextureIdStarframe`                      | `starframe.png`                               | Starframe, _Starframe Spire |\n| `bloxdTextureIdStone`                          | `stone.png`                                   | Sky Spring, Stone, Stone Slab, Stone Stairs |\n| `bloxdTextureIdStoneAndesite`                  | `stone_andesite.png`                          | Andesite, Andesite Slab, Andesite Stairs |\n| `bloxdTextureIdStoneAndesiteSmooth`            | `stone_andesite_smooth.png`                   | Smooth Andesite, Smooth Andesite Slab, Smooth Andesite Stairs |\n| `bloxdTextureIdStoneDeposit`                   | `stone_deposit.png`                           | Stone Deposit |\n| `bloxdTextureIdStoneDiorite`                   | `stone_diorite.png`                           | Diorite, Diorite Slab, Diorite Stairs |\n| `bloxdTextureIdStoneDioriteSmooth`             | `stone_diorite_smooth.png`                    | Smooth Diorite, Smooth Diorite Slab, Smooth Diorite Stairs |\n| `bloxdTextureIdStoneGeneratorSide`             | `stone_generator_side.png`                    | Stone Generator |\n| `bloxdTextureIdStoneGeneratorTop`              | `stone_generator_top.png`                     | Stone Generator |\n| `bloxdTextureIdStoneGranite`                   | `stone_granite.png`                           | Granite, Granite Slab, Granite Stairs |\n| `bloxdTextureIdStoneGraniteSmooth`             | `stone_granite_smooth.png`                    | Smooth Granite, Smooth Granite Slab, Smooth Granite Stairs |\n| `bloxdTextureIdStonebrick`                     | `stonebrick.png`                              | Stone Bricks, Stone Bricks Slab, Stone Bricks Stairs |\n| `bloxdTextureIdStonebrickCarved`               | `stonebrick_carved.png`                       | Engraved Stone, Engraved Stone Slab, Engraved Stone Stairs |\n| `bloxdTextureIdStonebrickCracked`              | `stonebrick_cracked.png`                      | Cracked Stone Bricks |\n| `bloxdTextureIdStonebrickMossy`                | `stonebrick_mossy.png`                        | Mossy Stone Bricks, Mossy Stone Bricks Slab, Mossy Stone Bricks Stairs |\n| `bloxdTextureIdStorageSiloSide`                | `storage_silo_side.png`                       | Storage Silo |\n| `bloxdTextureIdStorageSiloTop`                 | `storage_silo_top.png`                        | Storage Silo |\n| `bloxdTextureIdStrippedAspenLog`               | `stripped_aspen_log.png`                      | Barkless Aspen Log |\n| `bloxdTextureIdStrippedCedarLog`               | `stripped_cedar_log.png`                      | Barkless Cedar Log |\n| `bloxdTextureIdStrippedCherryLog`              | `stripped_cherry_log.png`                     | Barkless Cherry Log |\n| `bloxdTextureIdStrippedJungleLog`              | `stripped_jungle_log.png`                     | Barkless Jungle Log |\n| `bloxdTextureIdStrippedMangoLog`               | `stripped_mango_log.png`                      | Barkless Mango Log |\n| `bloxdTextureIdStrippedMapleLog`               | `stripped_maple_log.png`                      | Barkless Maple Log |\n| `bloxdTextureIdStrippedPalmLog`                | `stripped_palm_log.png`                       | Barkless Palm Log |\n| `bloxdTextureIdStrippedPearLog`                | `stripped_pear_log.png`                       | Barkless Pear Log |\n| `bloxdTextureIdStrippedPineLog`                | `stripped_pine_log.png`                       | Barkless Pine Log |\n| `bloxdTextureIdStrippedPlumLog`                | `stripped_plum_log.png`                       | Barkless Plum Log |\n| `bloxdTextureIdStrippedSpectralLog`            | `stripped_spectral_log.png`                   | Barkless Spectral Log |\n| `bloxdTextureIdSuperCompressedMessyStone`      | `super_compressed_messy_stone.png`            | Super Compressed Messy Stone |\n| `bloxdTextureIdSuperRocketBlock`               | `super_rocket_block.png`                      | Super Rocket |\n| `bloxdTextureIdSynthesizerBack`                | `synthesizer_back.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerBackRunning`         | `synthesizer_back_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerBottom`              | `synthesizer_bottom.png`                      | Synthesizer |\n| `bloxdTextureIdSynthesizerSide`                | `synthesizer_side.png`                        | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlip`            | `synthesizer_side_flip.png`                   | Synthesizer |\n| `bloxdTextureIdSynthesizerSideFlipRunning`     | `synthesizer_side_flip_running0.png` (0-3)    | Synthesizer |\n| `bloxdTextureIdSynthesizerSideRunning`         | `synthesizer_side_running0.png` (0-3)         | Synthesizer |\n| `bloxdTextureIdSynthesizerTop`                 | `synthesizer_top.png`                         | Synthesizer |\n| `bloxdTextureIdToolBenchSide`                  | `tool_bench_side.png`                         | Tool Bench |\n| `bloxdTextureIdToolBenchTop`                   | `tool_bench_top.png`                          | Tool Bench |\n| `bloxdTextureIdToolsLuckyBlock`                | `tools_lucky_block.png`                       | Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockRare`            | `tools_lucky_block_rare.png`                  | Rare Tools Lucky Block |\n| `bloxdTextureIdToolsLuckyBlockSuper`           | `tools_lucky_block_super.png`                 | Super Tools Lucky Block |\n| `bloxdTextureIdToxicWaste`                     | `toxic_waste0.png` (0-7)                      | Toxic Waste |\n| `bloxdTextureIdToxicWasteBarrelBottom`         | `toxic_waste_barrel_bottom.png`               | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelSide`           | `toxic_waste_barrel_side.png`                 | Toxic Waste Barrel |\n| `bloxdTextureIdToxicWasteBarrelTop`            | `toxic_waste_barrel_top0.png` (0-3)           | Toxic Waste Barrel |\n| `bloxdTextureIdToxinBallBlock`                 | `toxin_ball_block.png`                        | Toxin Ball Block |\n| `bloxdTextureIdTradingTerminalFront`           | `trading_terminal_front0.png` (0-7)           | Trading Terminal |\n| `bloxdTextureIdTradingTerminalSide`            | `trading_terminal_side.png`                   | Trading Terminal |\n| `bloxdTextureIdTradingTerminalTop`             | `trading_terminal_top.png`                    | Trading Terminal |\n| `bloxdTextureIdTreeCutterBack`                 | `tree_cutter_back.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterBackRunning`          | `tree_cutter_back_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterFront`                | `tree_cutter_front.png`                       | Tree Cutter |\n| `bloxdTextureIdTreeCutterSide`                 | `tree_cutter_side.png`                        | Tree Cutter |\n| `bloxdTextureIdTreeCutterSideRunning`          | `tree_cutter_side_running0.png` (0-3)         | Tree Cutter |\n| `bloxdTextureIdTreeCutterTop`                  | `tree_cutter_top.png`                         | Tree Cutter |\n| `bloxdTextureIdUltraCompressedMessyStone`      | `ultra_compressed_messy_stone.png`            | Ultra Compressed Messy Stone |\n| `bloxdTextureIdUnloaded`                       | `unloaded.png`                                | Unloaded |\n| `bloxdTextureIdUraniumBlock`                   | `uranium_block.png`                           | Uranium Block |\n| `bloxdTextureIdUraniumDeposit`                 | `uranium_deposit.png`                         | Uranium Deposit |\n| `bloxdTextureIdUraniumGlass`                   | `uranium_glass.png`                           | Uranium Glass |\n| `bloxdTextureIdUraniumOre`                     | `uranium_ore.png`                             | Uranium Ore |\n| `bloxdTextureIdVoltEngineSide`                 | `volt_engine_side.png`                        | Volt Engine |\n| `bloxdTextureIdVoltEngineSideRunning`          | `volt_engine_side_running0.png` (0-3)         | Volt Engine |\n| `bloxdTextureIdVoltEngineTop`                  | `volt_engine_top.png`                         | Volt Engine |\n| `bloxdTextureIdVoltiteBlock`                   | `voltite_block.png`                           | Voltite Block |\n| `bloxdTextureIdVoltiteDeposit`                 | `voltite_deposit.png`                         | Voltite Deposit |\n| `bloxdTextureIdVoltiteOre`                     | `voltite_ore.png`                             | Voltite Ore |\n| `bloxdTextureIdWaterPort`                      | `water_port.png`                              | Reactor Port |\n| `bloxdTextureIdWatermelonSide`                 | `watermelon_side.png`                         | Watermelon |\n| `bloxdTextureIdWatermelonTop`                  | `watermelon_top.png`                          | Watermelon |\n| `bloxdTextureIdWeaponLuckyBlock`               | `weapon_lucky_block.png`                      | Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockRare`           | `weapon_lucky_block_rare.png`                 | Rare Weapon Lucky Block |\n| `bloxdTextureIdWeaponLuckyBlockSuper`          | `weapon_lucky_block_super.png`                | Super Weapon Lucky Block |\n| `bloxdTextureIdWhiteConcrete`                  | `white_concrete.png`                          | Dash Lane Line 12, Dash Lane Line 14, Dash Lane Line 16, Dash Lane Line 18, Dash Lane Line 20, Dash Lane Line 22, Dash Lane Line 24, Dash Lane Line 26, Dash Lane Line 28, Dash Lane Line 30, Dash Lane Line 32, Dash Lane Line 34, Dash Lane Line 36, Dash Lane Line 38, Dash Lane Line 40, Dash Lane Line 42, Dash Lane Line 44, White Concrete, White Concrete Slab, White Concrete Stairs |\n| `bloxdTextureIdWhiteGenSpawnCoal`              | `white_gen_spawn_coal.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnIron`              | `white_gen_spawn_iron.png`                    | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGenSpawnTop`               | `white_gen_spawn_top.png`                     | Generator Spawn Block (White) |\n| `bloxdTextureIdWhiteGlazedTerracotta`          | `white_glazed_terracotta.png`                 | White Ceramic |\n| `bloxdTextureIdWhitePlanks`                    | `white_planks.png`                            | White Planks |\n| `bloxdTextureIdWhitePortal`                    | `white_portal0.png` (0-3)                     | White Portal |\n| `bloxdTextureIdWhiteSpawnBlockSide`            | `white_spawn_block_side.png`                  | Spawn Block (White) |\n| `bloxdTextureIdWhiteSpawnBlockTop`             | `white_spawn_block_top.png`                   | Spawn Block (White) |\n| `bloxdTextureIdWireMillBack`                   | `wire_mill_back.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillFront`                  | `wire_mill_front.png`                         | Wire Mill |\n| `bloxdTextureIdWireMillSide`                   | `wire_mill_side.png`                          | Wire Mill |\n| `bloxdTextureIdWireMillSideRunning`            | `wire_mill_side_running0.png` (0-3)           | Wire Mill |\n| `bloxdTextureIdWireMillTop`                    | `wire_mill_top.png`                           | Wire Mill |\n| `bloxdTextureIdWirelessTerminalBottom`         | `wireless_terminal_bottom.png`                | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalFront`          | `wireless_terminal_front.png`                 | Wireless Terminal |\n| `bloxdTextureIdWirelessTerminalTop`            | `wireless_terminal_top.png`                   | Wireless Terminal |\n| `bloxdTextureIdWoolColoredBlack`               | `wool_colored_black.png`                      | Black Wool |\n| `bloxdTextureIdWoolColoredBlue`                | `wool_colored_blue.png`                       | Blue Wool |\n| `bloxdTextureIdWoolColoredBrown`               | `wool_colored_brown.png`                      | Brown Wool |\n| `bloxdTextureIdWoolColoredCyan`                | `wool_colored_cyan.png`                       | Cyan Wool |\n| `bloxdTextureIdWoolColoredGray`                | `wool_colored_gray.png`                       | Gray Wool |\n| `bloxdTextureIdWoolColoredGreen`               | `wool_colored_green.png`                      | Green Wool |\n| `bloxdTextureIdWoolColoredLightBlue`           | `wool_colored_light_blue.png`                 | Light Blue Wool |\n| `bloxdTextureIdWoolColoredLightGrey`           | `wool_colored_light_grey.png`                 | Light Gray Wool |\n| `bloxdTextureIdWoolColoredLime`                | `wool_colored_lime.png`                       | Lime Wool |\n| `bloxdTextureIdWoolColoredMagenta`             | `wool_colored_magenta.png`                    | Magenta Wool |\n| `bloxdTextureIdWoolColoredOrange`              | `wool_colored_orange.png`                     | Orange Wool |\n| `bloxdTextureIdWoolColoredPink`                | `wool_colored_pink.png`                       | Pink Wool |\n| `bloxdTextureIdWoolColoredPurple`              | `wool_colored_purple.png`                     | Purple Wool |\n| `bloxdTextureIdWoolColoredRed`                 | `wool_colored_red.png`                        | Red Wool |\n| `bloxdTextureIdWoolColoredWhite`               | `wool_colored_white.png`                      | White Wool |\n| `bloxdTextureIdWoolColoredYellow`              | `wool_colored_yellow.png`                     | Yellow Wool |\n| `bloxdTextureIdYellowConcrete`                 | `yellow_concrete.png`                         | Dash Centre Line 12, Dash Centre Line 14, Dash Centre Line 16, Dash Centre Line 18, Dash Centre Line 20, Dash Centre Line 22, Dash Centre Line 24, Dash Centre Line 26, Dash Centre Line 28, Dash Centre Line 30, Dash Centre Line 32, Dash Centre Line 34, Dash Centre Line 36, Dash Centre Line 38, Dash Centre Line 40, Dash Centre Line 42, Dash Centre Line 44, Yellow Concrete, Yellow Concrete Slab, Yellow Concrete Stairs |\n| `bloxdTextureIdYellowGenSpawnCoal`             | `yellow_gen_spawn_coal.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnIron`             | `yellow_gen_spawn_iron.png`                   | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGenSpawnTop`              | `yellow_gen_spawn_top.png`                    | Generator Spawn Block (Yellow) |\n| `bloxdTextureIdYellowGlazedTerracotta`         | `yellow_glazed_terracotta.png`                | Yellow Ceramic |\n| `bloxdTextureIdYellowLuckyBlock`               | `yellow_lucky_block.png`                      | Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockRare`           | `yellow_lucky_block_rare.png`                 | Rare Lucky Block |\n| `bloxdTextureIdYellowLuckyBlockSuper`          | `yellow_lucky_block_super.png`                | Super Lucky Block |\n| `bloxdTextureIdYellowPlanks`                   | `yellow_planks.png`                           | Yellow Planks |\n| `bloxdTextureIdYellowPortal`                   | `yellow_portal0.png` (0-3)                    | Yellow Portal |\n| `bloxdTextureIdYellowSpawnBlockSide`           | `yellow_spawn_block_side.png`                 | Spawn Block (Yellow) |\n| `bloxdTextureIdYellowSpawnBlockTop`            | `yellow_spawn_block_top.png`                  | Spawn Block (Yellow) |\n",
          VZ = "bloxdTextureId",
          DZ = /^\|\s*`(bloxdTextureId\w+)`\s*\|\s*`([^`]+)`(?:\s*\(([^)]+)\)|\s+to\s+`([^`]+)`)?\s*\|\s*(.*?)\s*\|$/;
        let YZ = null;

        function OZ() {
          return YZ ??= function(ZZ) {
            var fZ, QZ;
            const aZ = ZZ.replace(/\r\n/g, "\n").split("\n"),
              sZ = aZ.findIndex((ZZ => ZZ.startsWith("|")));
            if (-1 === sZ) throw new Error("BLOCK_TEXTURES.md has no table");
            const GZ = aZ.slice(0, sZ),
              pZ = null === (fZ = /^# (.+)$/.exec(null !== (QZ = GZ[0]) && void 0 !== QZ ? QZ : "")) || void 0 === fZ ? void 0 : fZ[1];
            if (!pZ) throw new Error("BLOCK_TEXTURES.md has no title");
            const yZ = aZ.slice(sZ + 2).filter((ZZ => ZZ.startsWith("|"))).map((ZZ => {
              var fZ;
              const QZ = DZ.exec(ZZ);
              if (!QZ) throw new Error(`Unexpected BLOCK_TEXTURES.md row: ${ZZ}`);
              return {
                name: QZ[1],
                file: QZ[2],
                frames: null !== (fZ = QZ[3]) && void 0 !== fZ ? fZ : QZ[4] ? `to ${QZ[4]}` : null,
                blocks: QZ[5]
              }
            }));
            return {
              title: pZ,
              intro: GZ.slice(1).join("\n").trim(),
              textures: yZ
            }
          }(kZ), YZ
        }

        function FZ() {
          return OZ().textures
        }

        function TZ(ZZ) {
          return `texture-${ZZ.slice(VZ.length)}`
        }
        const RZ = /^(?:fn|struct|const)\s+([A-Za-z_]\w*)/;

        function mZ(ZZ) {
          return /^fn\b/.test(ZZ) ? "fn" : /^struct\b/.test(ZZ) ? "struct" : "const"
        }
        const lZ = /^fn (bloxd\w+)\(/;

        function xZ(ZZ) {
          return ZZ.replace(/^\/\/ ?/, "")
        }

        function wZ(ZZ) {
          const fZ = ZZ.replace(/\r\n/g, "\n").split("\n"),
            QZ = {
              intro: [],
              declarations: [],
              endNotes: []
            };
          let aZ = [],
            sZ = null,
            GZ = null,
            pZ = -2,
            yZ = 0;
          const rZ = (ZZ, fZ, yZ, rZ, NZ) => {
            const gZ = QZ.declarations.at(-1);
            var IZ;
            "fn" !== ZZ || null !== sZ || 0 !== aZ.length || "fn" !== (null === gZ || void 0 === gZ ? void 0 : gZ.kind) || !gZ.names.includes(fZ) && pZ !== rZ - 1 || gZ.condition !== GZ ? (QZ.declarations.push({
              kind: ZZ,
              names: [fZ],
              doc: null !== (IZ = sZ) && void 0 !== IZ ? IZ : [],
              notes: aZ,
              code: yZ,
              condition: GZ
            }), aZ = []) : (gZ.code.push(...pZ === rZ - 1 ? [] : [""], ...yZ), gZ.names.includes(fZ) || gZ.names.push(fZ));
            sZ = null, pZ = NZ
          };
          for (; yZ < fZ.length;) {
            const ZZ = fZ[yZ];
            if (ZZ.startsWith("//")) {
              var NZ;
              const ZZ = yZ,
                GZ = [];
              for (; yZ < fZ.length && fZ[yZ].startsWith("//");) GZ.push(xZ(fZ[yZ])), yZ++;
              if (GZ.every((ZZ => lZ.test(ZZ)))) {
                GZ.forEach(((fZ, QZ) => {
                  rZ("hook", lZ.exec(fZ)[1], [fZ], ZZ + QZ, ZZ + QZ)
                }));
                continue
              }
              const pZ = null !== (NZ = fZ[yZ]) && void 0 !== NZ ? NZ : "";
              "" === pZ.trim() || pZ.startsWith("#") ? 0 === QZ.declarations.length && 0 === aZ.length && "" === pZ.trim() ? QZ.intro.push(GZ) : aZ.push(GZ) : sZ = GZ;
              continue
            }
            if ("" === ZZ.trim()) {
              yZ++;
              continue
            }
            if (/^#(ifdef|ifndef)\b/.test(ZZ)) {
              GZ = ZZ.trim(), yZ++;
              continue
            }
            if ("#endif" === ZZ.trim()) {
              GZ = null, yZ++;
              continue
            }
            const pZ = /^#define\s+(\w+)\s*(?:\/\/\s*(.*))?$/.exec(ZZ);
            if (pZ) {
              var gZ;
              sZ = pZ[2] ? [pZ[2]] : null !== (gZ = sZ) && void 0 !== gZ ? gZ : [], rZ("define", pZ[1], [`#define ${pZ[1]}`], yZ, yZ), yZ++;
              continue
            }
            const IZ = RZ.exec(ZZ);
            if (!IZ) throw new Error(`Unexpected line ${yZ+1} of a kit .wgsl file: ${ZZ}`);
            const CZ = yZ,
              KZ = [ZZ],
              vZ = !ZZ.endsWith("{");
            if (!vZ)
              do {
                if (yZ++, yZ >= fZ.length) throw new Error(`${IZ[1]}, from line ${CZ+1}, never closes`);
                KZ.push(fZ[yZ])
              } while ("}" !== fZ[yZ]);
            const uZ = vZ ? [ZZ.replace(/\s*\{ \.\.\. \}$/, "")] : KZ;
            rZ(mZ(ZZ), IZ[1], uZ, CZ, yZ), yZ++
          }
          return QZ.endNotes = aZ, QZ
        }

        function jZ(ZZ) {
          const fZ = [...arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? ZZ.doc.map((ZZ => `// ${ZZ}`)) : [], ...ZZ.code];
          return (ZZ.condition ? [ZZ.condition, ...fZ, "#endif"] : fZ).join("\n")
        }

        function BZ(ZZ) {
          var fZ, QZ, aZ;
          const [sZ, ...GZ] = ZZ.split(/^(?=## )/m);
          return {
            title: null !== (fZ = null === (QZ = /^# (.+)$/m.exec(sZ)) || void 0 === QZ || null === (aZ = QZ[1]) || void 0 === aZ ? void 0 : aZ.trim()) && void 0 !== fZ ? fZ : "",
            intro: sZ.replace(/^# .+\n/m, "").trim(),
            groups: GZ.map((ZZ => {
              var fZ;
              const QZ = ZZ.indexOf("\n"),
                aZ = ZZ.slice(3, -1 === QZ ? void 0 : QZ).trim();
              let sZ = -1 === QZ ? "" : ZZ.slice(QZ + 1);
              const GZ = /^\s*<!-- (?:from (\S+)|(end)) -->\n?/.exec(sZ);
              return GZ && (sZ = sZ.slice(GZ[0].length)), {
                heading: aZ,
                from: GZ ? null !== (fZ = GZ[1]) && void 0 !== fZ ? fZ : "end" : null,
                prose: sZ.trim()
              }
            }))
          }
        }

        function Zf(ZZ) {
          var fZ;
          const {
            guide: QZ,
            declarations: aZ,
            functionNames: sZ
          } = ZZ, GZ = ZZ => ZZ.map((ZZ => SZ(ZZ, sZ))), pZ = new Map;
          let yZ = -1;
          for (const CZ of QZ.groups) {
            if (null === CZ.from || "end" === CZ.from) continue;
            const ZZ = aZ.findIndex((ZZ => ZZ.names.includes(CZ.from)));
            if (-1 === ZZ) throw new Error(`"${QZ.title}" starts its group "${CZ.heading}" at ${CZ.from}, which it doesn't show`);
            if (ZZ <= yZ) throw new Error(`"${QZ.title}"'s group "${CZ.heading}" starts before the group above it`);
            pZ.set(CZ.heading, ZZ), yZ = ZZ
          }
          if (aZ.length > 0 && (0 === pZ.size || 0 !== Math.min(...pZ.values()))) throw new Error(`"${QZ.title}" has no group for ${aZ[0].names[0]}`);
          const rZ = [...pZ.values()].sort(((ZZ, fZ) => ZZ - fZ)),
            NZ = [];
          for (const CZ of QZ.groups) {
            const fZ = [`## ${CZ.heading}`];
            var gZ;
            if ("end" === CZ.from) fZ.push(...GZ(null !== (gZ = ZZ.endNotes) && void 0 !== gZ ? gZ : []));
            const QZ = pZ.get(CZ.heading),
              sZ = [];
            if (void 0 !== QZ) {
              const pZ = rZ.find((ZZ => ZZ > QZ));
              aZ.slice(QZ, pZ).forEach(((QZ, aZ) => {
                var pZ, yZ;
                0 === aZ && fZ.push(...GZ(QZ.notes), ...GZ(null !== (pZ = null === (yZ = ZZ.groupNotes) || void 0 === yZ ? void 0 : yZ.call(ZZ, QZ)) && void 0 !== pZ ? pZ : []));
                sZ.push(ff(QZ, 0 === aZ ? [] : QZ.notes, ZZ))
              }))
            }
            fZ.push(CZ.prose, ...sZ), NZ.push(fZ.filter(Boolean).join("\n\n"))
          }
          const IZ = [QZ.intro, ...GZ(null !== (fZ = ZZ.intro) && void 0 !== fZ ? fZ : [])];
          return [`# ${QZ.title}`, IZ.filter(Boolean).join("\n\n"), ...NZ].join("\n\n") + "\n"
        }

        function ff(ZZ, fZ, QZ) {
          var aZ, sZ;
          const GZ = null !== (aZ = null === (sZ = QZ.source) || void 0 === sZ ? void 0 : sZ.call(QZ, ZZ)) && void 0 !== aZ ? aZ : jZ(ZZ),
            pZ = [ZZ.doc, ...fZ].filter((ZZ => ZZ.length > 0)).map((ZZ => SZ(ZZ, QZ.functionNames)));
          return [`### ${ZZ.names.join(", ")}`, `\`\`\`wgsl\n${GZ}\n\`\`\``, ...pZ].join("\n\n")
        }
        const Qf = new WeakMap;

        function af(ZZ) {
          let fZ = Qf.get(ZZ);
          if (!fZ) {
            fZ = {
              intro: [],
              cards: []
            };
            for (const QZ of ZZ.blocks) "heading" === QZ.kind && 3 === QZ.level ? fZ.cards.push({
              heading: QZ,
              blocks: []
            }) : fZ.cards.length > 0 ? fZ.cards[fZ.cards.length - 1].blocks.push(QZ) : fZ.intro.push(QZ);
            Qf.set(ZZ, fZ)
          }
          return fZ
        }

        function sf(ZZ, fZ, QZ) {
          return ZZ.toLowerCase().includes(QZ) || fZ.some((ZZ => (0, dZ.k)(ZZ).toLowerCase().includes(QZ)))
        }

        function Gf(ZZ, fZ) {
          const {
            cards: QZ
          } = af(ZZ);
          return !fZ || ZZ.heading.text.toLowerCase().includes(fZ) ? QZ : QZ.filter((ZZ => sf(ZZ.heading.text, ZZ.blocks, fZ)))
        }
        const pf = "shaders",
          yf = "shaders";
        let rf = null;

        function Nf() {
          return rf ??= {
            api: wZ(HZ),
            wgsl: wZ(PZ),
            defaultPack: wZ(UZ)
          }, rf
        }

        function gf() {
          const {
            api: ZZ,
            wgsl: fZ
          } = Nf();
          return new Set([...ZZ.declarations, ...fZ.declarations].filter((ZZ => "fn" === ZZ.kind || "hook" === ZZ.kind)).flatMap((ZZ => ZZ.names)))
        }
        const If = {
            define: 0,
            const: 1,
            struct: 2
          },
          Cf = [{
            id: pf,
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
            build: ZZ => {
              const {
                api: fZ,
                defaultPack: QZ
              } = Nf(), [aZ, ...sZ] = fZ.declarations.filter((ZZ => "hook" === ZZ.kind)), GZ = new Map(QZ.declarations.map((ZZ => [ZZ.names[0], ZZ])));
              return Zf({
                guide: BZ(ZZ),
                intro: aZ.notes,
                declarations: [{
                  ...aZ,
                  notes: []
                }, ...sZ],
                functionNames: gf(),
                source: ZZ => {
                  const fZ = GZ.get(ZZ.names[0]);
                  return fZ ? jZ(fZ, !0) : jZ(ZZ)
                },
                groupNotes: ZZ => {
                  const fZ = GZ.get(ZZ.names[0]);
                  return fZ && fZ.notes.length > 0 ? [fZ.notes[fZ.notes.length - 1]] : []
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
            build: ZZ => {
              const {
                api: fZ
              } = Nf();
              return Zf({
                guide: BZ(ZZ),
                declarations: fZ.declarations.filter((ZZ => "fn" === ZZ.kind)),
                intro: fZ.intro,
                functionNames: gf()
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
            build: ZZ => {
              const {
                api: fZ
              } = Nf(), QZ = fZ.declarations.filter((ZZ => void 0 !== If[ZZ.kind])).sort(((ZZ, fZ) => If[ZZ.kind] - If[fZ.kind]));
              return Zf({
                guide: BZ(ZZ),
                declarations: QZ,
                functionNames: gf()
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
            build: ZZ => {
              const {
                wgsl: fZ
              } = Nf();
              return Zf({
                guide: BZ(ZZ),
                declarations: fZ.declarations,
                intro: fZ.intro,
                endNotes: fZ.endNotes,
                functionNames: gf()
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
                title: ZZ,
                intro: fZ,
                textures: QZ
              } = OZ(), aZ = new Map;
              for (const GZ of QZ) {
                var sZ;
                const ZZ = GZ.name.charAt(VZ.length).toUpperCase();
                aZ.set(ZZ, [...null !== (sZ = aZ.get(ZZ)) && void 0 !== sZ ? sZ : [], GZ])
              }
              return [`# ${ZZ}`, fZ, ...[...aZ].map((ZZ => {
                let [fZ, QZ] = ZZ;
                return [`## ${fZ}`, "| Name | File | Blocks |\n|---|---|---|\n" + QZ.map((ZZ => {
                  const fZ = ZZ.frames ? ` (${ZZ.frames})` : "";
                  return `| \`${ZZ.name}\` | \`${ZZ.file}\`${fZ} | ${ZZ.blocks} |`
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
          Kf = Object.fromEntries(Cf.flatMap((ZZ => ZZ.file ? [
            [ZZ.file, ZZ.id]
          ] : []))),
          vf = {
            "bloxd-api.wgsl": "shaderApi",
            "wgsl-api.wgsl": "shaderWgsl"
          };

        function uf(ZZ) {
          return "methods" === ZZ || "callbacks" === ZZ || "settings" === ZZ
        }
        const qf = {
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
              setterSnippet: (ZZ, fZ) => `api.setClientOption(playerId, "${ZZ}", ${fZ})`
            },
            entitySettings: {
              icon: "eye",
              summary: "How one player sees and interacts with another entity.",
              layout: "settings",
              setterSnippet: (ZZ, fZ) => `api.setOtherEntitySetting(playerId, targetedEntityId, "${ZZ}", ${fZ})`
            },
            mobSettings: {
              icon: "mob",
              summary: "Health, movement, combat and AI settings for mobs.",
              layout: "settings",
              setterSnippet: (ZZ, fZ) => `api.setMobSetting(mobId, "${ZZ}", ${fZ})`
            },
            vehicleSettings: {
              icon: "car",
              summary: "Movement, physics and camera settings for vehicles.",
              layout: "settings",
              setterSnippet: (ZZ, fZ) => `api.setVehicleSetting(vehicleId, "${ZZ}", ${fZ})`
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
          zf = {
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

        function hf(ZZ) {
          return ZZ.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
        }

        function of(ZZ) {
          let fZ = !1;
          return ZZ.split("\n").map((ZZ => (ZZ.startsWith("```") && (fZ = !fZ), !fZ && /^#{3,} /.test(ZZ) ? ZZ.slice(1) : ZZ))).join("\n")
        }

        function nf(ZZ, fZ, QZ) {
          const aZ = QZ.trimStart(),
            sZ = aZ.search(/\n\s*\n/);
          if (-1 === sZ) throw new Error(`The "${ZZ}" How-To has a ${fZ} badge, so it opens with a paragraph saying what that means`);
          return [{
            label: fZ,
            note: aZ.slice(0, sZ).replace(/\s*\n\s*/g, " ")
          }, aZ.slice(sZ).trimStart()]
        }

        function Jf(ZZ) {
          return "readme" === ZZ ? "getting-started" : hf(ZZ)
        }
        const bf = "## Glossary of Referenced Types";
        const Af = [{
            id: "welcome",
            slug: "",
            section: "codeApi",
            title: "Welcome",
            icon: "house",
            summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
            layout: "article",
            markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Getting started](#readme), which explains code blocks, boards and World Code, and where each one runs. Then copy something from [Snippets](#snippets) into a code block and change it to see what happens.\n\n## Building a game\n\n[Callbacks](#callbacks) let your World Code react to players joining, chatting, breaking blocks and more. The [How-Tos](#howTo) walk through bigger features step by step, from plugins to a complete team game.\n\n## Looking something up\n\nThe [API Reference](#apiReference) lists every method on `api`. Settings for players, entities, mobs and vehicles each have their own page, and the Assets pages list every block, item, sound, particle, icon and skin name you can use. Press Ctrl K, or \u2318 K on a Mac, to search all of it.\n\n## What's new\n\nThe [Changelog](#changelog) lists what has changed in the Code API, newest first.\n\n## Get help\n\nAsk questions, report problems and suggest features on [our Discord](https://discord.gg/playbloxd)."
          }, ...EZ.e.flatMap((ZZ => {
            const fZ = {
              id: ZZ.id,
              slug: Jf(ZZ.id),
              section: "codeApi",
              title: ZZ.title,
              markdown: ZZ.content,
              ...qf[ZZ.id]
            };
            if ("readme" === ZZ.id) return function(ZZ) {
              const fZ = ZZ.markdown.indexOf(bf),
                QZ = ZZ.markdown.indexOf("\n```", fZ),
                aZ = ZZ.markdown.indexOf("\n```", QZ + 1);
              if (-1 === fZ || -1 === QZ || -1 === aZ) throw new Error(`Getting started has no "${bf}" section with a code block`);
              const sZ = ZZ.markdown.slice(fZ + 31, QZ).trim(),
                GZ = [...iZ(ZZ.markdown.slice(ZZ.markdown.indexOf("\n", QZ + 1) + 1, aZ))].map((ZZ => {
                  let [fZ, QZ] = ZZ;
                  return `## ${fZ}\n\n\`\`\`ts\n${QZ}\n\`\`\`\n`
                })),
                pZ = ZZ.markdown.slice(ZZ.markdown.indexOf("\n", aZ + 1) + 1);
              return [{
                ...ZZ,
                markdown: `${ZZ.markdown.slice(0,fZ)}${pZ}`
              }, {
                id: "types",
                slug: "types",
                section: "codeApi",
                title: "Types",
                icon: "tag",
                summary: "The types the API Reference's parameters and return values refer to.",
                layout: "article",
                markdown: `# Types\n\n${sZ}\n\n${GZ.join("\n")}`
              }]
            }(fZ);
            if ("howTo" === ZZ.id) {
              const {
                parent: ZZ,
                guides: QZ
              } = function(ZZ) {
                const [fZ, ...QZ] = ZZ.markdown.split(/^(?=## )/m), aZ = [fZ], sZ = [];
                for (const pZ of QZ) {
                  var GZ;
                  const fZ = pZ.indexOf("\n"),
                    QZ = pZ.slice(3, fZ).trim(),
                    yZ = pZ.slice(fZ + 1);
                  if (!yZ.includes("```")) {
                    aZ.push(pZ);
                    continue
                  }
                  const {
                    badge: rZ,
                    ...NZ
                  } = null !== (GZ = zf[QZ]) && void 0 !== GZ ? GZ : {
                    icon: "lightbulb",
                    summary: `How to use ${QZ.toLowerCase()} in World Code.`
                  }, [gZ, IZ] = rZ ? nf(QZ, rZ, yZ) : [void 0, yZ];
                  sZ.push({
                    section: ZZ.section,
                    id: `${ZZ.id}${QZ.split(/[^A-Za-z0-9]+/).map((ZZ=>ZZ.charAt(0).toUpperCase()+ZZ.slice(1))).join("")}`,
                    slug: `${ZZ.slug}-${hf(QZ)}`,
                    title: QZ,
                    layout: "article",
                    sourceAnchor: (0, dZ.t)(QZ),
                    markdown: `# ${QZ}\n\n${of(IZ)}`,
                    badge: gZ,
                    ...NZ
                  })
                }
                return {
                  parent: {
                    ...ZZ,
                    markdown: aZ.join(""),
                    childPageIds: sZ.map((ZZ => ZZ.id))
                  },
                  guides: sZ
                }
              }(fZ);
              return [ZZ, ...QZ]
            }
            return [fZ]
          })), ... function() {
            const ZZ = Cf.map((ZZ => {
              var fZ, QZ;
              let {
                id: aZ,
                file: sZ,
                path: GZ,
                source: pZ,
                build: yZ,
                ...rZ
              } = ZZ;
              const NZ = function(ZZ) {
                  return ZZ.replace(/\r\n/g, "\n").replace(/\]\(([A-Z_]+\.md|[\w/-]+\.wgsl)(?:#([^)]+))?\)/g, ((ZZ, fZ, QZ) => {
                    var aZ;
                    const sZ = null !== (aZ = Kf[fZ]) && void 0 !== aZ ? aZ : vf[fZ];
                    if (!sZ) throw new Error(`A link to ${fZ}, which isn't a docs page`);
                    return `](#${sZ}${QZ?`-${QZ}`:""})`
                  }))
                }(null !== pZ && void 0 !== pZ ? pZ : ""),
                gZ = function(ZZ) {
                  return ZZ.replace(/`BLOCK_TEXTURES\.md`/g, `[BLOCK_TEXTURES.md](#${Kf["BLOCK_TEXTURES.md"]})`)
                }(yZ ? yZ(NZ) : NZ),
                IZ = null === (fZ = /^# (.+)$/m.exec(gZ)) || void 0 === fZ || null === (QZ = fZ[1]) || void 0 === QZ ? void 0 : QZ.trim();
              if (!IZ) throw new Error(`The shader docs page ${aZ} has no # title`);
              return {
                id: aZ,
                slug: GZ ? `${yf}/${GZ}` : yf,
                title: IZ,
                markdown: gZ,
                section: "shaders",
                ...rZ
              }
            }));
            return ZZ[0].cardPageIds = ZZ.slice(1).map((ZZ => ZZ.id)), ZZ
          }()],
          Wf = [{
            title: "Get started",
            section: "codeApi",
            pageIds: ["welcome", "readme", "snippets", "changelog"]
          }, {
            title: "How-Tos",
            section: "codeApi",
            pageIds: ["howTo", ...Af.filter((ZZ => void 0 !== ZZ.sourceAnchor)).map((ZZ => ZZ.id))]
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
            pageIds: Af.filter((ZZ => "shaders" === ZZ.section)).map((ZZ => ZZ.id))
          }];

        function Sf(ZZ) {
          return Af.find((fZ => fZ.id === ZZ))
        }
        const Lf = new Map;

        function ef(ZZ) {
          let fZ = Lf.get(ZZ.id);
          return fZ || (fZ = (0, dZ.x)(ZZ.markdown, "changelog" === ZZ.layout ? 3 : 2), Lf.set(ZZ.id, fZ)), fZ
        }

        function Mf(ZZ, fZ) {
          return ef(ZZ).sections.some((ZZ => ZZ.heading.anchor === fZ || ZZ.blocks.some((ZZ => "heading" === ZZ.kind && ZZ.anchor === fZ))))
        }

        function Xf(ZZ) {
          const [fZ, ...QZ] = ZZ.replace(/^#/, "").split("-"), aZ = Af.find((ZZ => ZZ.id === fZ));
          if (!aZ) return null;
          const sZ = QZ.length > 0 ? (0, dZ.t)(QZ.join("-")) : "";
          for (const pZ of null !== (GZ = aZ.childPageIds) && void 0 !== GZ ? GZ : []) {
            var GZ;
            const ZZ = Sf(pZ);
            if (ZZ.sourceAnchor === sZ) return {
              page: ZZ,
              anchor: ""
            };
            if (Mf(ZZ, sZ)) return {
              page: ZZ,
              anchor: sZ
            }
          }
          return {
            page: aZ,
            anchor: sZ
          }
        }
        const df = {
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

        function Ef(ZZ, fZ) {
          let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
          const aZ = fZ.slug ? `${ZZ}/${fZ.slug}` : ZZ;
          return QZ ? `${aZ}#${QZ}` : aZ
        }
        var tf = QZ(8347);
        const Hf = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
          Pf = new Set(["GameApi", "Console", "_TypeOf"]),
          Uf = 4;

        function kf(ZZ) {
          let fZ = ZZ.length;
          for (; fZ > 0 && "" === ZZ[fZ - 1].trim();) fZ--;
          return ZZ.slice(0, fZ)
        }

        function Vf(ZZ) {
          var fZ;
          const QZ = kf(ZZ);
          if (null === (fZ = QZ.at(-1)) || void 0 === fZ || !fZ.trimEnd().endsWith("*/")) return {
            lines: QZ,
            doc: ""
          };
          const aZ = QZ.findLastIndex((ZZ => ZZ.startsWith("/**")));
          return -1 === aZ ? {
            lines: QZ,
            doc: ""
          } : {
            lines: kf(QZ.slice(0, aZ)),
            doc: QZ.slice(aZ).join("\n")
          }
        }

        function Df(ZZ) {
          var fZ;
          const QZ = ZZ.split("\n"),
            aZ = QZ.flatMap(((ZZ, fZ) => Hf.test(ZZ) ? [fZ] : []));
          let sZ = Vf(QZ.slice(0, null !== (fZ = aZ[0]) && void 0 !== fZ ? fZ : QZ.length)).doc;
          return aZ.map(((ZZ, fZ) => {
            var GZ;
            const pZ = Vf(QZ.slice(ZZ, null !== (GZ = aZ[fZ + 1]) && void 0 !== GZ ? GZ : QZ.length)),
              yZ = {
                name: QZ[ZZ].match(Hf)[1],
                doc: sZ,
                lines: pZ.lines
              };
            return sZ = pZ.doc, yZ
          }))
        }

        function Yf(ZZ) {
          var fZ;
          const QZ = ZZ.match(/^readonly \[([\s\S]*)\]$/);
          return QZ ? null !== (fZ = QZ[1].match(/"(?:[^"\\]|\\.)*"/g)) && void 0 !== fZ ? fZ : [] : null
        }

        function Of(ZZ) {
          if (!ZZ.startsWith("{") || !ZZ.endsWith("}")) return null;
          const fZ = {
              keys: [],
              values: []
            },
            QZ = ZZ => {
              const QZ = ZZ.trim().match(/^(?:readonly\s+)?("[^"]*"|[\w$]+)\??:\s*([\s\S]*)$/);
              QZ && (fZ.keys.push(QZ[1].startsWith('"') ? QZ[1] : `"${QZ[1]}"`), fZ.values.push(QZ[2].trim()))
            };
          let aZ = 0,
            sZ = "";
          for (const GZ of ZZ.slice(1, -1)) "{[(".includes(GZ) ? aZ++ : "}])".includes(GZ) && aZ--, ";" === GZ && 0 === aZ ? (QZ(sZ), sZ = "") : sZ += GZ;
          return QZ(sZ), fZ
        }

        function Ff(ZZ) {
          return ZZ.length > Uf ? `\n\t| ${ZZ.join("\n\t| ")}` : ZZ.join(" | ")
        }

        function Tf(ZZ, fZ) {
          const QZ = function(ZZ, fZ) {
            return ZZ.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((ZZ, QZ) => {
              var aZ;
              const sZ = null === (aZ = fZ.get(QZ)) || void 0 === aZ ? void 0 : aZ.object;
              return sZ ? Ff(sZ.values) : ZZ
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((ZZ, QZ) => {
              var aZ, sZ;
              const GZ = null === (aZ = fZ.get(QZ)) || void 0 === aZ || null === (sZ = aZ.object) || void 0 === sZ ? void 0 : sZ.values.map(Yf);
              return null !== GZ && void 0 !== GZ && GZ.every((ZZ => null !== ZZ)) ? Ff([...new Set(GZ.flat())]) : ZZ
            })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((ZZ, QZ) => {
              var aZ;
              const sZ = null === (aZ = fZ.get(QZ)) || void 0 === aZ ? void 0 : aZ.members;
              return sZ ? Ff(sZ) : ZZ
            })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((ZZ, QZ) => {
              var aZ;
              const sZ = null === (aZ = fZ.get(QZ)) || void 0 === aZ ? void 0 : aZ.object;
              return sZ ? Ff(sZ.keys) : ZZ
            })).replace(/_TypeOf\["([\w$]+)"\]/g, ((ZZ, QZ) => {
              var aZ, sZ;
              return null !== (aZ = null === (sZ = fZ.get(QZ)) || void 0 === sZ ? void 0 : sZ.text) && void 0 !== aZ ? aZ : ZZ
            }))
          }(ZZ.lines.join("\n").replace(/^export\s+(?:declare\s+)?/, ""), fZ);
          return [ZZ.doc, QZ].filter(Boolean).join("\n").replace(/\\(`|\$\{)/g, "$1").replace(/ +\n/g, "\n")
        }

        function Rf(ZZ) {
          const fZ = Df(ZZ),
            QZ = function(ZZ) {
              const fZ = new Map,
                QZ = ZZ.find((ZZ => "_TypeOf" === ZZ.name));
              let aZ = null;
              const sZ = () => {
                if (aZ) {
                  const ZZ = aZ.lines.join("\n");
                  fZ.set(aZ.name, {
                    text: ZZ,
                    members: Yf(ZZ),
                    object: Of(ZZ)
                  })
                }
              };
              for (const GZ of QZ.lines.slice(1, -1)) {
                const ZZ = GZ.match(/^\t([\w$]+): (.+)$/);
                ZZ ? (sZ(), aZ = {
                  name: ZZ[1],
                  lines: [ZZ[2]]
                }) : aZ && aZ.lines.push(GZ.replace(/^\t/, ""))
              }
              return sZ(), fZ
            }(fZ),
            aZ = new Map;
          for (const sZ of fZ) Pf.has(sZ.name) || aZ.has(sZ.name) || aZ.set(sZ.name, Tf(sZ, QZ));
          return aZ
        }
        let mf, lf, xf;

        function wf() {
          return lf ??= function(ZZ) {
            const fZ = Df(ZZ).find((ZZ => "GameApi" === ZZ.name)),
              QZ = new Map,
              aZ = fZ.lines;
            for (let GZ = 0; GZ < aZ.length; GZ++) {
              var sZ;
              if (!aZ[GZ].trimStart().startsWith("/**")) continue;
              const ZZ = GZ;
              for (; GZ < aZ.length && !aZ[GZ].includes("*/");) GZ++;
              const fZ = null === (sZ = aZ[GZ + 1]) || void 0 === sZ ? void 0 : sZ.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
              if (!fZ) continue;
              let pZ = null;
              const yZ = [];
              let rZ = "description",
                NZ = !1;
              for (const QZ of aZ.slice(ZZ, GZ + 1).join("\n").split("\n").map((ZZ => ZZ.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
                const ZZ = QZ.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
                ZZ ? (pZ = ZZ[1].trim(), rZ = "deprecation") : QZ.startsWith("@") ? (rZ = "otherTag", NZ = !0) : "" === QZ.trim() ? NZ || (rZ = "description", yZ.push(QZ)) : "deprecation" !== rZ || /^[A-Z]/.test(QZ.trim()) ? "otherTag" !== rZ && (rZ = "description", yZ.push(QZ)) : pZ = `${pZ} ${QZ.trim()}`.trim()
              }
              QZ.set(fZ[1], {
                deprecation: pZ,
                description: yZ.join("\n").trim()
              })
            }
            return QZ
          }(tf.default), lf
        }

        function jf() {
          if (!xf) {
            xf = new Map;
            for (const ZZ of Af) {
              const fZ = (0, dZ.w)(ef(ZZ)).flatMap((ZZ => ZZ.blocks));
              for (const ZZ of (0, dZ.m)(fZ))
                if ("ts" === ZZ.lang || "typescript" === ZZ.lang)
                  for (const [fZ, QZ] of iZ(ZZ.code)) xf.set(fZ, QZ)
            }
            for (const [ZZ, fZ] of(mf ??= Rf(tf.default), mf)) xf.has(ZZ) || xf.set(ZZ, fZ)
          }
          return xf
        }
        const Bf = {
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
          ZQ = new Map;

        function fQ() {
          let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "codeApi",
            fZ = ZQ.get(ZZ);
          if (!fZ) {
            fZ = new Map;
            const QZ = (ZZ, QZ) => {
              fZ.has(ZZ) || fZ.set(ZZ, QZ)
            };
            for (const fZ of Af)
              if (fZ.section === ZZ)
                for (const ZZ of ef(fZ).sections)
                  if (uf(fZ.layout)) QZ(ZZ.heading.text, {
                    pageId: fZ.id,
                    anchor: ZZ.heading.anchor
                  });
                  else if ("wgsl" === fZ.layout)
              for (const aZ of af(ZZ).cards)
                for (const ZZ of aZ.heading.text.split(", ")) QZ(ZZ, {
                  pageId: fZ.id,
                  anchor: aZ.heading.anchor
                });
            ZQ.set(ZZ, fZ)
          }
          return fZ
        }

        function QQ(ZZ) {
          let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "codeApi";
          const QZ = "shaders" === fZ ? /^!?([A-Za-z_]\w*)(?:<[^>]*>)?(?:\(.*\))?(?:\.\w+)*$/ : /^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/,
            aZ = ZZ.trim().match(QZ);
          return aZ ? fQ(fZ).get(aZ[1]) : void 0
        }
        var aQ = QZ(1595),
          sQ = QZ(1902);
        const GQ = (0, aZ.createContext)("/docs"),
          pQ = (0, aZ.createContext)("codeApi"),
          yQ = (0, aZ.createContext)(null),
          rQ = (0, aZ.createContext)(!1),
          NQ = /#(?=\d*[a-fA-F])[0-9a-fA-F]{6}\b/g;

        function gQ(ZZ) {
          const fZ = ZZ.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
          return fZ ? fZ[1] : null
        }

        function IQ(ZZ) {
          let {
            colour: fZ
          } = ZZ;
          return (0, vZ.jsx)("span", {
            className: "DocsColourSwatch",
            style: {
              background: fZ
            },
            "aria-hidden": "true"
          })
        }

        function CQ(ZZ) {
          const fZ = [];
          let QZ = 0;
          for (const aZ of ZZ.matchAll(NQ)) fZ.push(ZZ.slice(QZ, aZ.index), (0, vZ.jsx)(IQ, {
            colour: aZ[0]
          }), aZ[0]), QZ = aZ.index + aZ[0].length;
          return fZ.push(ZZ.slice(QZ)), fZ
        }

        function KQ(ZZ) {
          let {
            href: fZ,
            children: QZ
          } = ZZ;
          const sZ = (0, aZ.useContext)(GQ);
          if (fZ.startsWith("#")) {
            const ZZ = Xf(fZ);
            if (ZZ) return (0, vZ.jsx)(pZ.b, {
              to: Ef(sZ, ZZ.page, ZZ.anchor),
              children: (0, vZ.jsx)(rQ.Provider, {
                value: !0,
                children: QZ
              })
            })
          }
          return (0, vZ.jsx)("a", {
            href: fZ,
            target: "_blank",
            rel: "noopener noreferrer",
            children: (0, vZ.jsx)(rQ.Provider, {
              value: !0,
              children: QZ
            })
          })
        }

        function vQ(ZZ) {
          let {
            code: fZ
          } = ZZ;
          const QZ = (0, aZ.useContext)(GQ),
            sZ = (0, aZ.useContext)(pQ);
          if ((0, aZ.useContext)(rQ)) return (0, vZ.jsx)("code", {
            className: "DocsInlineCode",
            children: fZ
          });
          if ("codeApi" === sZ && jf().has(fZ)) return (0, vZ.jsx)(hQ, {
            type: fZ
          });
          const GZ = QQ(fZ, sZ);
          if (GZ) return (0, vZ.jsx)(pZ.b, {
            className: "DocsInlineCode DocsSymbolLink",
            to: Ef(QZ, Sf(GZ.pageId), GZ.anchor),
            children: fZ
          });
          const yZ = gQ(fZ);
          return (0, vZ.jsxs)("code", {
            className: "DocsInlineCode",
            children: [yZ && (0, vZ.jsx)(IQ, {
              colour: yZ
            }), fZ]
          })
        }

        function uQ(ZZ) {
          let {
            text: fZ
          } = ZZ;
          const QZ = [];
          let sZ = 0;
          for (const aZ of fZ.matchAll(dZ.h)) {
            aZ.index > sZ && QZ.push(...CQ(fZ.slice(sZ, aZ.index)));
            const [, ZZ, GZ, pZ, yZ, rZ] = aZ;
            ZZ ? QZ.push((0, vZ.jsx)(vQ, {
              code: (0, dZ.o)(ZZ, GZ)
            })) : pZ ? QZ.push((0, vZ.jsx)("strong", {
              children: (0, vZ.jsx)(uQ, {
                text: pZ
              })
            })) : QZ.push((0, vZ.jsx)(KQ, {
              href: rZ,
              children: (0, vZ.jsx)(uQ, {
                text: yZ
              })
            })), sZ = aZ.index + aZ[0].length
          }
          return sZ < fZ.length && QZ.push(...CQ(fZ.slice(sZ))), (0, vZ.jsx)(vZ.Fragment, {
            children: QZ.map(((ZZ, fZ) => (0, vZ.jsx)(aZ.Fragment, {
              children: ZZ
            }, fZ)))
          })
        }
        const qQ = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
          zQ = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);

        function hQ(ZZ) {
          let {
            type: fZ
          } = ZZ;
          const QZ = jf(),
            sZ = [];
          for (const aZ of fZ.trim().matchAll(qQ)) {
            const [ZZ, fZ, GZ, pZ, yZ] = aZ;
            fZ ? sZ.push((0, vZ.jsx)("span", {
              className: "DocsTypeString",
              children: ZZ
            })) : GZ && QZ.has(GZ) ? sZ.push((0, vZ.jsx)(cQ, {
              name: GZ,
              definition: QZ.get(GZ)
            })) : GZ ? sZ.push((0, vZ.jsx)("span", {
              className: zQ.has(GZ) ? "DocsTypeKeyword" : "DocsTypeName",
              children: ZZ
            })) : pZ ? sZ.push((0, vZ.jsx)("span", {
              className: "DocsTypeNumber",
              children: ZZ
            })) : yZ ? sZ.push(" ") : sZ.push((0, vZ.jsx)("span", {
              className: "DocsTypePunctuation",
              children: ZZ
            }))
          }
          return (0, vZ.jsx)("code", {
            className: "DocsInlineCode DocsTypeText",
            children: sZ.map(((ZZ, fZ) => (0, vZ.jsx)(aZ.Fragment, {
              children: ZZ
            }, fZ)))
          })
        }
        const oQ = 480,
          nQ = 6;
        let JQ = 0;

        function cQ(ZZ) {
          let {
            name: fZ,
            definition: QZ
          } = ZZ;
          const sZ = (0, aZ.useContext)(GQ),
            GZ = Bf[fZ],
            yZ = (0, aZ.useRef)(null),
            rZ = (0, aZ.useRef)(null),
            gZ = (0, aZ.useRef)(null),
            [IZ, CZ] = (0, aZ.useState)(!1),
            [KZ, uZ] = (0, aZ.useState)(null),
            zZ = (0, aZ.useRef)(),
            hZ = (0, aZ.useContext)(yQ),
            [oZ] = (0, aZ.useState)((() => "DocsTypePopover-" + JQ++)),
            nZ = () => {
              clearTimeout(zZ.current), CZ(!0)
            },
            JZ = () => {
              clearTimeout(zZ.current), zZ.current = setTimeout((() => {
                CZ(!1)
              }), 120)
            };
          return (0, aZ.useEffect)((() => {
            if (!IZ) return;
            const ZZ = ZZ => {
              if ("Escape" === ZZ.key) {
                var fZ, QZ;
                if (null !== (fZ = rZ.current) && void 0 !== fZ && fZ.contains(document.activeElement)) null === (QZ = yZ.current) || void 0 === QZ || QZ.focus();
                CZ(!1)
              }
            };
            return document.addEventListener("keydown", ZZ), () => {
              document.removeEventListener("keydown", ZZ)
            }
          }), [IZ]), (0, aZ.useEffect)((() => () => {
            clearTimeout(zZ.current)
          }), []), (0, aZ.useLayoutEffect)((() => {
            if (!IZ || !yZ.current || !rZ.current) return void uZ(null);
            const ZZ = yZ.current.getBoundingClientRect(),
              fZ = rZ.current.offsetHeight,
              QZ = Math.min(oQ, window.innerWidth - 32),
              aZ = Math.min(Math.max(16, ZZ.left), window.innerWidth - QZ - 16),
              sZ = ZZ.bottom + nQ + fZ < window.innerHeight;
            uZ({
              left: aZ,
              top: sZ ? ZZ.bottom + nQ : Math.max(16, ZZ.top - nQ - fZ)
            })
          }), [IZ]), (0, vZ.jsxs)(vZ.Fragment, {
            children: [(0, vZ.jsx)("button", {
              type: "button",
              ref: yZ,
              className: "DocsTypeLink",
              "aria-expanded": IZ,
              "aria-describedby": IZ ? oZ : void 0,
              onMouseEnter: nZ,
              onMouseLeave: JZ,
              onFocus: nZ,
              onBlur: JZ,
              onKeyDown: ZZ => {
                "Tab" === ZZ.key && !ZZ.shiftKey && gZ.current && (ZZ.preventDefault(), gZ.current.focus())
              },
              onClick: nZ,
              children: fZ
            }), IZ && (0, NZ.createPortal)((0, vZ.jsxs)("span", {
              ref: rZ,
              id: oZ,
              className: "DocsTypePopover",
              role: "tooltip",
              style: KZ ? {
                left: KZ.left,
                top: KZ.top,
                maxWidth: oQ
              } : {
                visibility: "hidden"
              },
              onMouseEnter: nZ,
              onMouseLeave: JZ,
              onFocus: nZ,
              onBlur: JZ,
              children: [(0, vZ.jsxs)("span", {
                className: "DocsTypePopoverHeader",
                children: [(0, vZ.jsx)("span", {
                  className: "DocsTypePopoverTitle",
                  children: fZ
                }), GZ && (0, vZ.jsxs)(pZ.b, {
                  ref: gZ,
                  className: "DocsTypePopoverLink",
                  to: Ef(sZ, Sf(GZ)),
                  onClick: () => {
                    CZ(!1)
                  },
                  onKeyDown: ZZ => {
                    if ("Tab" === ZZ.key) {
                      var fZ;
                      if (ZZ.preventDefault(), ZZ.shiftKey || !yZ.current || ! function(ZZ, fZ) {
                          const QZ = [...document.querySelectorAll(aQ.c)],
                            aZ = QZ.slice(QZ.indexOf(ZZ) + 1).find((ZZ => ZZ.getClientRects().length > 0 && !(null !== fZ && void 0 !== fZ && fZ.contains(ZZ))));
                          return null === aZ || void 0 === aZ || aZ.focus(), void 0 !== aZ
                        }(yZ.current, rZ.current)) null === (fZ = yZ.current) || void 0 === fZ || fZ.focus();
                      ZZ.shiftKey || CZ(!1)
                    }
                  },
                  children: [Sf(GZ).title, (0, vZ.jsx)(qZ, {
                    name: "arrow-right"
                  })]
                })]
              }), (0, vZ.jsx)(XZ, {
                lang: "ts",
                code: QZ,
                compact: !0
              })]
            }), null !== hZ && void 0 !== hZ ? hZ : (0, sQ.f)())]
          })
        }

        function bQ(ZZ) {
          let {
            label: fZ,
            isTitle: QZ = !1
          } = ZZ;
          return (0, vZ.jsx)("span", {
            className: GZ()("DocsBadge", {
              Title: QZ
            }),
            children: fZ
          })
        }
        var AQ = QZ(913),
          WQ = QZ(8351),
          SQ = QZ(8356),
          LQ = QZ(8359);
        const eQ = {
          progressBar: {
            nQ: 30,
            JQ: .075,
            cQ: 5,
            bQ: !1,
            description: [{
              str: "Click repeatedly to complete!"
            }],
            AQ: "fa-solid fa-computer-mouse",
            scale: 3,
            rotation: 15
          },
          timedClick: {
            SQ: 3e3,
            icon: "fa-solid fa-computer-mouse",
            label: [{
              str: "Click to complete the QTE!"
            }],
            LQ: !0,
            scale: 3,
            rotation: 15,
            eQ: !1
          },
          gravityBar: {
            nQ: 30,
            dQ: .25,
            EQ: 3,
            tQ: .8,
            gravity: 1,
            iQ: 1.5,
            UQ: 8,
            kQ: 4,
            bQ: !1,
            description: [{
              str: "Hold to catch!"
            }],
            icon: "Moonfish"
          },
          precisionBar: {
            speed: .5,
            DQ: .15,
            label: [{
              str: "Click when the marker is within the green zone."
            }],
            icon: "",
            scale: 1,
            rotation: 0
          },
          rhythmClick: {
            OQ: 5,
            FQ: 1200,
            TQ: .15,
            RQ: 3,
            label: [{
              str: "Click when the circles align!"
            }],
            icon: ""
          }
        };
        var MQ = QZ(481),
          XQ = QZ(2619);

        function dQ(ZZ) {
          return ZZ.startsWith("fa-")
        }
        const EQ = {
            text: "Text",
            icon: "Icon",
            progressBar: "Progress bar",
            keyBinding: "Key binding",
            other: "Other"
          },
          tQ = {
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

        function iQ(ZZ) {
          return "string" === typeof ZZ ? "text" : "entityName" in ZZ || "translationKey" in ZZ ? "other" : (0, MQ.Sb)(ZZ) ? "progressBar" : (0, MQ.Rb)(ZZ) ? "keyBinding" : "icon" in ZZ ? "icon" : "str" in ZZ && "string" === typeof ZZ.str ? "text" : "other"
        }
        const HQ = [{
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
          PQ = {
            text: [{
              path: ["str"],
              label: "Text",
              field: {
                kind: "text",
                multiline: !0
              },
              isRequired: !0
            }, ...HQ],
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
                options: XQ.f
              },
              isRequired: !0
            }, ...HQ],
            other: []
          };

        function UQ(ZZ) {
          return "string" === typeof ZZ ? {
            str: ZZ
          } : ZZ
        }

        function kQ(ZZ, fZ) {
          let QZ = UQ(ZZ);
          for (const aZ of fZ) QZ = QZ && "object" === typeof QZ ? QZ[aZ] : void 0;
          return QZ
        }

        function VQ(ZZ, fZ, QZ) {
          const aZ = (ZZ, sZ) => {
            var GZ;
            const pZ = fZ[sZ],
              yZ = {
                ...ZZ
              };
            if (sZ === fZ.length - 1) return void 0 === QZ ? delete yZ[pZ] : yZ[pZ] = QZ, yZ;
            const rZ = aZ(null !== (GZ = ZZ[pZ]) && void 0 !== GZ ? GZ : {}, sZ + 1);
            return 0 === Object.keys(rZ).length ? delete yZ[pZ] : yZ[pZ] = rZ, yZ
          };
          return function(ZZ) {
            const fZ = Object.keys(ZZ);
            return "string" === typeof ZZ.str && 1 === fZ.length ? ZZ.str : ZZ
          }(aZ(UQ(ZZ), 0))
        }

        function DQ(ZZ, fZ) {
          const QZ = iQ(ZZ),
            aZ = PQ[QZ].find((ZZ => ZZ.path.join(".") === fZ.join("."))),
            sZ = null !== aZ && void 0 !== aZ && aZ.isRequired && "other" !== QZ ? kQ(tQ[QZ], fZ) : void 0;
          return VQ(ZZ, fZ, sZ)
        }

        function YQ(ZZ) {
          switch (iQ(ZZ)) {
            case "text":
              return String(kQ(ZZ, ["str"]));
            case "icon":
              return String(kQ(ZZ, ["icon"]));
            case "progressBar":
              return `${Math.round(100*Number(kQ(ZZ,["progress"])))}%`;
            case "keyBinding":
              return String(kQ(ZZ, ["action"]));
            case "other":
              return JSON.stringify(ZZ)
          }
        }
        const OQ = /^[A-Za-z_$][\w$]*$/;

        function FQ(ZZ) {
          if (Array.isArray(ZZ)) return `[${ZZ.map(FQ).join(", ")}]`;
          if (ZZ && "object" === typeof ZZ) {
            const fZ = Object.entries(ZZ).map((ZZ => {
              let [fZ, QZ] = ZZ;
              return `${OQ.test(fZ)?fZ:JSON.stringify(fZ)}: ${FQ(QZ)}`
            }));
            return 0 === fZ.length ? "{}" : `{ ${fZ.join(", ")} }`
          }
          return JSON.stringify(ZZ)
        }

        function TQ(ZZ) {
          const fZ = ZZ.map(FQ),
            QZ = `[${fZ.join(", ")}]`;
          return QZ.length <= 60 ? QZ : `[\n${fZ.map((ZZ=>`    ${ZZ},`)).join("\n")}\n]`
        }
        const RQ = {
          "\n": "\\n",
          "\r": "\\r",
          "\t": "\\t"
        };

        function mQ(ZZ) {
          let fZ = "";
          for (let sZ = 0; sZ < ZZ.length; sZ++) {
            const GZ = ZZ[sZ];
            if ("\\" === GZ) {
              var QZ;
              const aZ = null !== (QZ = ZZ[sZ + 1]) && void 0 !== QZ ? QZ : "";
              fZ += "'" === aZ ? "'" : GZ + aZ, sZ++
            } else if ('"' === GZ) fZ += '\\"';
            else {
              var aZ;
              fZ += null !== (aZ = RQ[GZ]) && void 0 !== aZ ? aZ : GZ
            }
          }
          return `"${fZ}"`
        }

        function lQ(ZZ) {
          if ("string" === typeof ZZ) return !0;
          if (!ZZ || "object" !== typeof ZZ || Array.isArray(ZZ)) return !1;
          const fZ = ZZ;
          return "ProgressBar" === fZ.type ? "number" === typeof fZ.progress : "StyledKeyBinding" === fZ.type ? XQ.f.includes(fZ.action) : "string" === typeof fZ.icon || "string" === typeof fZ.str || "string" === typeof fZ.entityName || "string" === typeof fZ.translationKey
        }

        function xQ(ZZ) {
          let fZ;
          try {
            fZ = function(ZZ) {
              let fZ = "",
                QZ = "",
                aZ = 0;
              const sZ = () => {
                fZ += QZ.replace(/([A-Za-z_$][\w$]*)\s*:/g, '"$1":').replace(/,(\s*[\]}])/g, "$1"), QZ = ""
              };
              for (; aZ < ZZ.length;) {
                const GZ = ZZ.slice(aZ).search(/["'`]|\/\//);
                if (-1 === GZ) {
                  QZ += ZZ.slice(aZ);
                  break
                }
                QZ += ZZ.slice(aZ, aZ + GZ);
                const pZ = aZ + GZ,
                  yZ = ZZ[pZ];
                if ("/" === yZ) {
                  const fZ = ZZ.indexOf("\n", pZ);
                  aZ = -1 === fZ ? ZZ.length : fZ;
                  continue
                }
                if (sZ(), "`" === yZ) throw new Error("Use quotes rather than template strings.");
                let rZ = pZ + 1;
                for (; rZ < ZZ.length && ZZ[rZ] !== yZ;) rZ += "\\" === ZZ[rZ] ? 2 : 1;
                if (rZ >= ZZ.length) throw new Error("A string is missing its closing quote.");
                const NZ = ZZ.slice(pZ + 1, rZ);
                fZ += mQ(NZ), aZ = rZ + 1
              }
              return sZ(), JSON.parse(fZ)
            }(ZZ.trim())
          } catch (aZ) {
            return {
              parts: null,
              error: aZ instanceof SyntaxError ? "This isn't a valid array yet." : aZ.message
            }
          }
          if (!Array.isArray(fZ)) return {
            parts: null,
            error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
          };
          const QZ = fZ.findIndex((ZZ => !lQ(ZZ)));
          return -1 !== QZ ? {
            parts: null,
            error: `Part ${QZ+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
          } : {
            parts: fZ,
            error: null
          }
        }
        const wQ = 1 / AQ.h.clientTicksPerSecond,
          jQ = 700,
          BQ = {
            type: null,
            parameters: null,
            state: null,
            isActive: !1
          },
          Za = {
            progressBar: eQ.progressBar.AQ,
            timedClick: eQ.timedClick.icon,
            gravityBar: eQ.gravityBar.icon,
            precisionBar: eQ.precisionBar.icon,
            rhythmClick: eQ.rhythmClick.icon
          };

        function fa(ZZ) {
          let {
            type: fZ
          } = ZZ;
          const [QZ, sZ] = (0, aZ.useState)("ready"), [pZ, yZ] = (0, aZ.useState)(1), [rZ, NZ] = (0, aZ.useState)(!0), gZ = (0, aZ.useRef)(null), IZ = (0, aZ.useRef)(null), CZ = (0, aZ.useRef)(null), KZ = (0, aZ.useRef)(new Set), uZ = (0, aZ.useRef)(!1), zZ = Za[fZ], hZ = (0, aZ.useMemo)((() => ({
            getState: () => {
              var ZZ, fZ;
              return null !== (ZZ = null === (fZ = CZ.current) || void 0 === fZ ? void 0 : fZ.getState()) && void 0 !== ZZ ? ZZ : BQ
            },
            onFrame: ZZ => (KZ.current.add(ZZ), () => {
              KZ.current.delete(ZZ)
            })
          })), []);
          (0, aZ.useEffect)((() => {
            const ZZ = gZ.current,
              fZ = IZ.current;
            if (!ZZ || !fZ) return;
            const QZ = new ResizeObserver((() => {
              yZ(ZZ.clientWidth / Math.max(1, fZ.offsetWidth))
            }));
            return QZ.observe(ZZ), () => {
              QZ.disconnect()
            }
          }), []), (0, aZ.useEffect)((() => {
            var ZZ;
            if ("playing" !== QZ) return;
            let aZ = !1;
            const GZ = new LQ.d[fZ](eQ[fZ], (ZZ => {
              aZ = !0, NZ(!1), sZ(ZZ ? "succeeded" : "failed")
            }), (() => {}));
            CZ.current = GZ;
            let pZ = 0,
              yZ = performance.now(),
              rZ = requestAnimationFrame((function ZZ(fZ) {
                for (pZ += Math.min(.25, (fZ - yZ) / 1e3), yZ = fZ; pZ >= wQ && !aZ;) pZ -= wQ, GZ.handleTick(wQ);
                for (const QZ of KZ.current) QZ();
                aZ || (rZ = requestAnimationFrame(ZZ))
              }));
            return null === (ZZ = gZ.current) || void 0 === ZZ || ZZ.focus({
              preventScroll: !0
            }), () => {
              cancelAnimationFrame(rZ), GZ.tearDown(), CZ.current = null, uZ.current = !1
            }
          }), [QZ, fZ]), (0, aZ.useEffect)((() => {
            if (rZ) return;
            const ZZ = setTimeout((() => {
              NZ(!0)
            }), jQ);
            return () => {
              clearTimeout(ZZ)
            }
          }), [rZ]);
          const oZ = ZZ => {
            var fZ;
            "playing" === QZ && uZ.current !== ZZ && (uZ.current = ZZ, null === (fZ = CZ.current) || void 0 === fZ || fZ.handleMouseInput(ZZ))
          };
          return (0, vZ.jsxs)("div", {
            className: "DocsQteDemo",
            children: [(0, vZ.jsxs)("div", {
              ref: gZ,
              className: GZ()("DocsQteStage", {
                Playing: "playing" === QZ
              }),
              tabIndex: "playing" === QZ ? 0 : -1,
              role: "playing" === QZ ? "button" : void 0,
              "aria-label": "playing" === QZ ? `${fZ} quick time event: click or press Space` : void 0,
              onPointerDown: ZZ => {
                0 === ZZ.button && oZ(!0)
              },
              onPointerUp: () => {
                oZ(!1)
              },
              onPointerLeave: () => {
                oZ(!1)
              },
              onPointerCancel: () => {
                oZ(!1)
              },
              onKeyDown: ZZ => {
                "playing" !== QZ || " " !== ZZ.key && "Enter" !== ZZ.key || (ZZ.preventDefault(), oZ(!0))
              },
              onKeyUp: ZZ => {
                "playing" !== QZ || " " !== ZZ.key && "Enter" !== ZZ.key || oZ(!1)
              },
              children: [(0, vZ.jsx)("div", {
                ref: IZ,
                className: "DocsQteScreen",
                style: {
                  transform: `scale(${pZ})`
                },
                children: "playing" === QZ && (0, vZ.jsx)(SQ.b.Provider, {
                  value: hZ,
                  children: (0, vZ.jsx)(WQ.c, {
                    qte: {
                      type: fZ,
                      parameters: eQ[fZ]
                    }
                  })
                })
              }), "playing" !== QZ && (0, vZ.jsxs)("div", {
                className: "DocsQteOverlay",
                children: ["ready" !== QZ && (0, vZ.jsxs)("div", {
                  className: GZ()("DocsQteResult", "succeeded" === QZ ? "Succeeded" : "Failed"),
                  children: [(0, vZ.jsx)(qZ, {
                    name: "succeeded" === QZ ? "check" : "cross",
                    isTinted: !0
                  }), (0, vZ.jsx)("span", {
                    children: "succeeded" === QZ ? "Succeeded: onPlayerFinishQTE gets true" : "Failed: onPlayerFinishQTE gets false"
                  })]
                }), (0, vZ.jsxs)("button", {
                  type: "button",
                  className: "DocsQtePlay",
                  disabled: !rZ,
                  onClick: () => {
                    sZ("playing")
                  },
                  children: [(0, vZ.jsx)(qZ, {
                    name: "ready" === QZ ? "play" : "replay"
                  }), (0, vZ.jsx)("span", {
                    children: "ready" === QZ ? `Try ${fZ}` : "Play again"
                  })]
                })]
              })]
            }), zZ && !dQ(zZ) && (0, vZ.jsxs)("p", {
              className: "DocsQteCaption",
              children: ["The ", (0, vZ.jsx)("code", {
                children: zZ
              }), " icon is a Bloxd item, so it shows in game only."]
            })]
          })
        }

        function Qa(ZZ) {
          let {
            level: fZ,
            text: QZ,
            anchor: aZ,
            className: sZ
          } = ZZ;
          const pZ = `h${Math.min(fZ,6)}`;
          return (0, vZ.jsxs)(pZ, {
                id: aZ,
                className: GZ()("DocsHeading", sZ),
                children: [(0, vZ.jsx)(uQ, {
                      text: QZ
                    }), (0, vZ.jsx)("a", {
                        className: "DocsHeadingAnchor",
                        href: `#${aZ}`,
                        "aria-label": `Link to ${QZ.replace(/`/g,"")}`,children:"#"})]})}function aa(ZZ){let{items:fZ,ordered:QZ}=ZZ;const aZ=QZ?"ol":"ul";return(0,vZ.jsx)(aZ,{className:"DocsList",children:fZ.map(((ZZ,fZ)=>(0,vZ.jsxs)("li",{children:[(0,vZ.jsx)(uQ,{text:ZZ.text}),ZZ.children.length>0&&(0,vZ.jsx)(aa,{items:ZZ.children,ordered:QZ})]},fZ)))})}function sa(ZZ){const fZ=ZZ[0],QZ="paragraph"===(null===fZ||void 0===fZ?void 0:fZ.kind)?fZ.text.toLowerCase():"";return/^\*\*(warning|important|caution)/.test(QZ)?"warning":/^\*\*(tip|prefer)/.test(QZ)?"tip":"note"}function Ga(ZZ){let{block:fZ}=ZZ;switch(fZ.kind){case"heading":return(0,vZ.jsx)(Qa,{level:fZ.level,text:fZ.text,anchor:fZ.anchor});case"paragraph":return(0,vZ.jsx)("p",{children:(0,vZ.jsx)(uQ,{text:fZ.text})});case"code":{const ZZ="ts"===fZ.lang?function(ZZ){const fZ=ZZ.match(/^api\.addQTE\(playerId, \{\s*type: "(\w+)"/);return fZ&&Object.hasOwn(eQ,fZ[1])?fZ[1]:null}(fZ.code):null;return(0,vZ.jsxs)(vZ.Fragment,{children:[(0,vZ.jsx)(XZ,{code:fZ.code,lang:fZ.lang}),ZZ&&(0,vZ.jsx)(fa,{type:ZZ})]})}case"table":return(0,vZ.jsx)("div",{className:"DocsTableScroll",children:(0,vZ.jsxs)("table",{className:"DocsTable",children:[(0,vZ.jsx)("thead",{children:(0,vZ.jsx)("tr",{children:fZ.header.map(((ZZ,fZ)=>(0,vZ.jsx)("th",{children:(0,vZ.jsx)(uQ,{text:ZZ})},fZ)))})}),(0,vZ.jsx)("tbody",{children:fZ.rows.map(((ZZ,fZ)=>(0,vZ.jsx)("tr",{children:ZZ.map(((ZZ,fZ)=>(0,vZ.jsx)("td",{children:(0,vZ.jsx)(uQ,{text:ZZ})},fZ)))},fZ)))})]})});case"list":return(0,vZ.jsx)(aa,{items:fZ.items,ordered:fZ.ordered});case"quote":return(0,vZ.jsx)("aside",{className:GZ()("DocsCallout",sa(fZ.blocks)),children:(0,vZ.jsx)(pa,{blocks:fZ.blocks})});case"image":return(0,vZ.jsx)("img",{className:"DocsImage",src:fZ.src,alt:fZ.alt,loading:"lazy"});case"rule":return(0,vZ.jsx)("hr",{className:"DocsRule"})}}function pa(ZZ){let{blocks:fZ}=ZZ;return(0,vZ.jsx)(vZ.Fragment,{children:fZ.map(((ZZ,fZ)=>(0,vZ.jsx)(Ga,{block:ZZ},fZ)))})}var ya=QZ(8321),ra=QZ(8323);function Na(ZZ){return"blocks"===ZZ||"items"===ZZ}const ga=new Map;function Ia(ZZ){let fZ=ga.get(ZZ);return fZ||(fZ=function(ZZ){const fZ={entries:[],legend:[],notes:[],examples:[]};let QZ=!1;for(const GZ of ZZ.split(/\r?\n/).slice(1)){if(GZ.startsWith("#")){const ZZ=GZ.replace(/^# ?/,""),aZ=ZZ.match(/^\s+([A-Z]+)\s+=\s+(\w+)\s+->\s+(.+)$/);aZ?fZ.legend.push({code:aZ[1],meaning:aZ[2],usage:aZ[3].trim()}):/^Examples:/.test(ZZ.trim())?QZ=!0:QZ&&ZZ.trim()?fZ.examples.push(ZZ.trim()):ZZ.trim()&&!/^\s/.test(ZZ)&&fZ.notes.push(ZZ.trim());continue}const ZZ=GZ.trim().match(/^(.+?)(?:\s+\[([A-Z,]+)\])?$/);var aZ,sZ;ZZ&&fZ.entries.push({name:ZZ[1],variants:null!==(aZ=null===(sZ=ZZ[2])||void 0===sZ?void 0:sZ.split(","))&&void 0!==aZ?aZ:[]})}return fZ}("blocks"===ZZ?ya:ra),ga.set(ZZ,fZ)),fZ}function Ca(ZZ){let{className:fZ,value:QZ,placeholder:aZ,label:sZ,onChange:GZ,count:pZ,children:yZ}=ZZ;return(0,vZ.jsxs)("div",{className:fZ,children:[(0,vZ.jsx)(qZ,{name:"magnifying-glass"}),(0,vZ.jsx)("input",{type:"search",value:QZ,placeholder:aZ,"aria-label":sZ,onChange:ZZ=>{GZ(ZZ.target.value)}}),yZ,pZ&&(0,vZ.jsxs)("span",{className:"DocsFilterCount",children:[pZ.visible," of ",pZ.total]})]})}var Ka=QZ(1829);function va(ZZ){const fZ=ZZ.trim().match(/^(` {
                          1,
                          2
                        })\ s * ([ ^ `]+?)\s*\1$/);return fZ?fZ[2]:null}function ua(ZZ){return"paragraph"===ZZ.kind&&""===ZZ.text.trim()}function qa(ZZ){const fZ={name:ZZ.heading.text,description:[],params:[],returns:null};let QZ="description";for(const sZ of ZZ.blocks)if(!ua(sZ))if("heading"===sZ.kind&&/^Parameters:?$/.test(sZ.text))QZ="params";else if("heading"===sZ.kind&&/^Returns:?$/.test(sZ.text))QZ="returns",fZ.returns={type:"",description:[]};else if("params"!==QZ||"table"!==sZ.kind){if("returns"===QZ&&"paragraph"===sZ.kind&&""===fZ.returns.type){const ZZ=va(sZ.text);if(null!==ZZ){fZ.returns.type=ZZ.replaceAll("\\|","|");continue}}"returns"===QZ?fZ.returns.description.push(sZ):fZ.description.push(sZ)}else for(const[ZZ,QZ,GZ]of sZ.rows){var aZ;fZ.params.push({name:ZZ,type:null!==(aZ=va(QZ))&&void 0!==aZ?aZ:QZ,description:null!==GZ&&void 0!==GZ?GZ:""})}return fZ}const za=/^\*\*(Type|Default|Example):\*\*\s*(.*)$/;function ha(ZZ){return ZZ.filter((ZZ=>!ua(ZZ)))}const oa=/^[\w][\w .'&!:()-]*$/,na=/^` [ ^ `]+`( ? : [\s, ] * `[^`] + `)*$/;function Ja(ZZ){var fZ;if("code"===ZZ.kind&&"text"===ZZ.lang){const fZ=ZZ.code.split("\n").map((ZZ=>ZZ.trim())).filter(Boolean);return fZ.length>0&&fZ.every((ZZ=>oa.test(ZZ)))?fZ.map((ZZ=>({name:ZZ}))):null}return"paragraph"===ZZ.kind&&na.test(ZZ.text.trim())?[...ZZ.text.matchAll(/`([ ^ `]+)` / g)].flatMap((ZZ => ZZ[1].split(/,\s*/).map((ZZ => ({
                              name: ZZ.trim()
                            }))))): "table" === ZZ.kind && null !== (fZ = ZZ.header[0]) && void 0 !== fZ && fZ.startsWith("Song") ? ZZ.rows.map((ZZ => {
                              let [fZ, QZ] = ZZ;
                              return {
                                name: fZ.replace(/`/g, ""),
                                caption: QZ
                              }
                            })) : null
                          }

                          function ca(ZZ) {
                            const fZ = [];
                            for (const QZ of ZZ) {
                              const ZZ = Ja(QZ),
                                aZ = fZ.at(-1),
                                sZ = "table" === QZ.kind;
                              ZZ ? "names" === (null === aZ || void 0 === aZ ? void 0 : aZ.kind) && aZ.isSongs === sZ ? aZ.names.push(...ZZ) : fZ.push({
                                kind: "names",
                                names: ZZ,
                                isSongs: sZ
                              }) : fZ.push({
                                kind: "block",
                                block: QZ
                              })
                            }
                            return fZ
                          }
                          const ba = {
                            icons: "icon",
                            particles: "particle",
                            sounds: "sound",
                            skins: "skin",
                            blocks: "block",
                            items: "item"
                          };

                          function Aa(ZZ, fZ) {
                            return `${ba[ZZ]}-${(0,dZ.t)(fZ)}`
                          }
                          const Wa = new WeakMap;

                          function Sa(ZZ, fZ, QZ) {
                            let aZ = Wa.get(fZ);
                            if (!aZ) {
                              aZ = new Map;
                              const QZ = new Set;
                              for (const sZ of (0, dZ.w)(fZ)) {
                                const fZ = ca(ha(sZ.blocks)).map((fZ => {
                                  if ("block" === fZ.kind) return fZ;
                                  return {
                                    kind: "names",
                                    names: fZ.names.map((fZ => {
                                      var aZ, GZ;
                                      const pZ = Aa(ZZ, fZ.name);
                                      let yZ = pZ;
                                      for (let ZZ = 2; QZ.has(yZ); ZZ++) yZ = `${pZ}-${ZZ}`;
                                      return QZ.add(yZ), {
                                        ...fZ,
                                        anchor: yZ,
                                        heading: null !== (aZ = null === (GZ = sZ.heading) || void 0 === GZ ? void 0 : GZ.text) && void 0 !== aZ ? aZ : ""
                                      }
                                    })),
                                    isSongs: fZ.isSongs
                                  }
                                }));
                                aZ.set(sZ.blocks, fZ)
                              }
                              Wa.set(fZ, aZ)
                            }
                            const sZ = aZ.get(QZ);
                            if (!sZ) throw new Error("Gallery blocks must be the page's intro or one of its sections");
                            return sZ
                          }
                          const La = "/textures/docs/skinPreviews",
                            ea = [{
                              heading: "NPC Skins",
                              prefix: "npc"
                            }, {
                              heading: "Poses",
                              prefix: "pose"
                            }];
                          var Ma = QZ(3968),
                            Xa = QZ(3988);

                          function da(ZZ) {
                            return Object.hasOwn(Ma.e, ZZ) ? Ma.e[ZZ] : null
                          }
                          const Ea = {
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
                            blendMode: Xa.d.Standard
                          };

                          function ta(ZZ, fZ, QZ) {
                            return fZ + (QZ - fZ) * ZZ()
                          }

                          function ia(ZZ, fZ, QZ) {
                            return ZZ + (fZ - ZZ) * QZ
                          }

                          function Ha(ZZ) {
                            return ZZ.length > 0 && "timeFraction" in ZZ[0]
                          }

                          function Pa(ZZ, fZ) {
                            if (0 === ZZ.colorGradients.length) return [{
                              at: 0,
                              colour: [1, 1, 1, 1]
                            }];
                            if (!Ha(ZZ.colorGradients)) {
                              const QZ = ZZ.colorGradients,
                                {
                                  color: aZ
                                } = QZ[Math.floor(fZ() * QZ.length) % QZ.length];
                              return [{
                                at: 0,
                                colour: [aZ[0] / 255, aZ[1] / 255, aZ[2] / 255, 1]
                              }]
                            }
                            return [...ZZ.colorGradients].sort(((ZZ, fZ) => ZZ.timeFraction - fZ.timeFraction)).map((ZZ => {
                              var QZ, aZ, sZ;
                              const GZ = ZZ.minColor,
                                pZ = null !== (QZ = ZZ.maxColor) && void 0 !== QZ ? QZ : GZ,
                                yZ = fZ(),
                                rZ = [ia(GZ[0], pZ[0], yZ) / 255, ia(GZ[1], pZ[1], yZ) / 255, ia(GZ[2], pZ[2], yZ) / 255, ia(null !== (aZ = GZ[3]) && void 0 !== aZ ? aZ : 1, null !== (sZ = pZ[3]) && void 0 !== sZ ? sZ : 1, yZ)];
                              return {
                                at: ZZ.timeFraction,
                                colour: rZ
                              }
                            }))
                          }

                          function Ua(ZZ, fZ, QZ, aZ) {
                            const sZ = ta(aZ, ZZ.minEmitPower, ZZ.maxEmitPower),
                              GZ = fZ => ta(aZ, Math.min(ZZ.dir1[fZ], ZZ.dir2[fZ]), Math.max(ZZ.dir1[fZ], ZZ.dir2[fZ])) * sZ,
                              pZ = [...ZZ.velocityGradients].sort(((ZZ, fZ) => ZZ.timeFraction - fZ.timeFraction)).map((ZZ => ({
                                at: ZZ.timeFraction,
                                factor: ta(aZ, ZZ.factor, ZZ.factor2)
                              })));
                            return {
                              pos: [ta(aZ, fZ[0], QZ[0]), ta(aZ, fZ[1], QZ[1]), ta(aZ, fZ[2], QZ[2])],
                              dir: [GZ(0), GZ(1), GZ(2)],
                              age: 0,
                              life: ta(aZ, ZZ.minLifeTime, ZZ.maxLifeTime),
                              size: ta(aZ, ZZ.minSize, ZZ.maxSize),
                              colours: Pa(ZZ, aZ),
                              velocityFactors: pZ
                            }
                          }

                          function ka(ZZ, fZ, QZ, aZ) {
                            if (fZ < ZZ[0].at) return QZ(Math.min(1, ZZ.length - 1));
                            for (let sZ = 0; sZ < ZZ.length - 1; sZ++)
                              if (fZ <= ZZ[sZ + 1].at) {
                                const GZ = ZZ[sZ + 1].at - ZZ[sZ].at;
                                return aZ(QZ(sZ), QZ(sZ + 1), GZ > 0 ? (fZ - ZZ[sZ].at) / GZ : 1)
                              } return QZ(ZZ.length - 1)
                          }

                          function Va(ZZ) {
                            return ka(ZZ.colours, ZZ.age / ZZ.life, (fZ => ZZ.colours[fZ].colour), ((ZZ, fZ, QZ) => [ia(ZZ[0], fZ[0], QZ), ia(ZZ[1], fZ[1], QZ), ia(ZZ[2], fZ[2], QZ), ia(ZZ[3], fZ[3], QZ)]))
                          }

                          function Da(ZZ, fZ, QZ) {
                            if (ZZ.age += QZ, ZZ.age >= ZZ.life) return !1;
                            const aZ = function(ZZ) {
                              return 0 === ZZ.velocityFactors.length ? 1 : ka(ZZ.velocityFactors, ZZ.age / ZZ.life, (fZ => ZZ.velocityFactors[fZ].factor), ia)
                            }(ZZ) * QZ;
                            for (let GZ = 0; GZ < 3; GZ++) {
                              var sZ;
                              ZZ.pos[GZ] += ZZ.dir[GZ] * aZ, ZZ.dir[GZ] += (null !== (sZ = fZ[GZ]) && void 0 !== sZ ? sZ : 0) * QZ
                            }
                            return !0
                          }

                          function Ya(ZZ) {
                            return String(Math.round(1e6 * ZZ) / 1e6)
                          }

                          function Oa(ZZ) {
                            return `[${ZZ.map(Ya).join(", ")}]`
                          }

                          function Fa(ZZ, fZ) {
                            const QZ = `${fZ}    `;
                            return `[\n${(Ha(ZZ)?ZZ.map((ZZ=>{const fZ=[`${QZ}    timeFraction: ${Ya(ZZ.timeFraction)},`,`${QZ}    minColor: ${Oa(ZZ.minColor)},`];return ZZ.maxColor&&fZ.push(`${QZ}    maxColor: ${Oa(ZZ.maxColor)},`),`${QZ}{\n${fZ.join("\n")}\n${QZ}},`})):ZZ.map((ZZ=>`
                            $ {
                              QZ
                            } {
                              color: $ {
                                Oa(ZZ.color)
                              }
                            }, `))).join("\n")}\n${fZ}]`
                          }
                          const Ta = "let [x, y, z] = thisPos\ny += 1\napi.playParticleEffect({\n",
                            Ra = "    pos1: [x, y, z],\n    pos2: [x + 1, y + 1, z + 1],";
                          const ma = .6;

                          function la(ZZ, fZ) {
                            return `${fZ?"song":"sound"}:${ZZ}`
                          }
                          let xa = {
                              track: null,
                              volume: ma
                            },
                            wa = null,
                            ja = 0,
                            Ba = 0;
                          const Zs = new Set;

                          function fs(ZZ) {
                            xa = {
                              ...xa,
                              ...ZZ
                            }, Zs.forEach((ZZ => {
                              ZZ()
                            }))
                          }

                          function Qs(ZZ) {
                            xa.track && fs({
                              track: {
                                ...xa.track,
                                ...ZZ
                              }
                            })
                          }

                          function as(ZZ) {
                            const [fZ, QZ] = (0, aZ.useState)((() => ZZ(xa))), sZ = (0, aZ.useRef)(ZZ);
                            return sZ.current = ZZ, (0, aZ.useEffect)((() => {
                              const ZZ = () => {
                                QZ((() => sZ.current(xa)))
                              };
                              return Zs.add(ZZ), ZZ(), () => {
                                Zs.delete(ZZ)
                              }
                            }), []), fZ
                          }

                          function ss() {
                            ja++;
                            const ZZ = wa;
                            wa = null, null === ZZ || void 0 === ZZ || ZZ.stop()
                          }

                          function Gs(ZZ, fZ) {
                            let aZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
                            ss();
                            const sZ = ja,
                              {
                                track: GZ
                              } = xa,
                              pZ = GZ && GZ.name === ZZ && GZ.isSong === fZ ? GZ.duration : 0;
                            Ba = aZ, fs({
                              track: {
                                name: ZZ,
                                isSong: fZ,
                                status: "loading",
                                duration: pZ
                              }
                            }), Promise.all([QZ.e(263), QZ.e(334)]).then((() => QZ(43529))).then((QZ => {
                              let {
                                playDocsSound: GZ
                              } = QZ;
                              sZ === ja && (wa = GZ(ZZ, fZ, xa.volume, aZ, {
                                onPlay: ZZ => {
                                  sZ === ja && Qs({
                                    status: "playing",
                                    duration: ZZ
                                  })
                                },
                                onEnd: ZZ => {
                                  var fZ, QZ;
                                  sZ === ja && (wa = null, ZZ ? fs({
                                    track: null
                                  }) : (Ba = null !== (fZ = null === (QZ = xa.track) || void 0 === QZ ? void 0 : QZ.duration) && void 0 !== fZ ? fZ : 0, Qs({
                                    status: "paused"
                                  })))
                                }
                              }))
                            })).catch((fZ => {
                              console.error(`Could not play docs sound ${ZZ}`, fZ), sZ === ja && fs({
                                track: null
                              })
                            }))
                          }

                          function ps() {
                            const {
                              track: ZZ
                            } = xa;
                            if (!ZZ) return;
                            if ("playing" === ZZ.status && wa) return Ba = wa.eW(), wa.pause(), void Qs({
                              status: "paused"
                            });
                            if ("loading" === ZZ.status) return ss(), void Qs({
                              status: "paused"
                            });
                            if (wa) return void wa.resume();
                            const fZ = ZZ.duration > 0 && Ba >= ZZ.duration - .05;
                            Gs(ZZ.name, ZZ.isSong, fZ ? 0 : Ba)
                          }

                          function ys() {
                            var ZZ;
                            return wa && "playing" === (null === (ZZ = xa.track) || void 0 === ZZ ? void 0 : ZZ.status) ? wa.eW() : Ba
                          }

                          function rs(ZZ) {
                            var fZ;
                            null === (fZ = wa) || void 0 === fZ || fZ.setVolume(ZZ), fs({
                              volume: ZZ
                            })
                          }

                          function Ns() {
                            ss(), Ba = 0, fs({
                              track: null
                            })
                          }
                          var gs = QZ(8399);
                          const Is = (0, aZ.createContext)(null),
                            Cs = 24,
                            Ks = /^[a-z]+_(\d+(_\d+)?|none)$/;

                          function vs(ZZ, fZ) {
                            const QZ = "skins" === ZZ ? function(ZZ, fZ) {
                              const QZ = ea.find((fZ => ZZ.startsWith(fZ.heading)));
                              return QZ ? function(ZZ, fZ) {
                                return `${ZZ}-${fZ}`
                              }(QZ.prefix, fZ) : null
                            }(fZ.heading, fZ.name) : null;
                            return null === QZ ? null : `${La}/${QZ}.webp`
                          }

                          function us(ZZ) {
                            let {
                              kind: fZ,
                              entry: QZ,
                              assets: sZ,
                              renderedUrl: pZ
                            } = ZZ;
                            const {
                              name: yZ
                            } = QZ, [rZ, NZ] = (0, aZ.useState)(!1);
                            if ("icons" === fZ && dQ(yZ)) return (0, vZ.jsx)(Ka.d, {
                              className: "DocsTileIcon",
                              name: yZ
                            });
                            let gZ = null;
                            var IZ;
                            if ("icons" === fZ) gZ = null !== (IZ = null === sZ || void 0 === sZ ? void 0 : sZ.getIngameIconUrl(yZ)) && void 0 !== IZ ? IZ : null;
                            else if ("particles" === fZ) {
                              var CZ, KZ, uZ;
                              gZ = null !== (CZ = null === sZ || void 0 === sZ ? void 0 : sZ.getParticleTextureUrl(null !== (KZ = null === (uZ = da(yZ)) || void 0 === uZ ? void 0 : uZ.texture) && void 0 !== KZ ? KZ : yZ)) && void 0 !== CZ ? CZ : null
                            } else "skins" === fZ && (gZ = null !== pZ && void 0 !== pZ ? pZ : Ks.test(yZ) ? `/textures/charSkins/previews/${yZ}_preview.png` : null);
                            return !gZ || rZ ? (0, vZ.jsx)(qZ, {
                              className: "DocsTileIcon Placeholder",
                              name: "skins" === fZ ? "person" : "image"
                            }) : (0, vZ.jsx)("img", {
                              className: GZ()("DocsTileImage", {
                                Pixelated: "skins" !== fZ
                              }),
                              src: gZ,
                              srcSet: gZ === pZ ? `${gZ} 2x` : void 0,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs gallery: could not load ${gZ}`), NZ(!0)
                              }
                            })
                          }

                          function qs(ZZ) {
                            let {
                              entry: fZ,
                              isSong: QZ
                            } = ZZ;
                            const aZ = as((ZZ => {
                                let {
                                  track: aZ
                                } = ZZ;
                                return (null === aZ || void 0 === aZ ? void 0 : aZ.name) === fZ.name && aZ.isSong === QZ ? aZ.status : null
                              })),
                              sZ = null !== aZ && "paused" !== aZ;
                            return (0, vZ.jsxs)("button", {
                              type: "button",
                              id: fZ.anchor,
                              className: GZ()("DocsSoundTile", {
                                Playing: sZ
                              }),
                              "data-docs-track": la(fZ.name, QZ),
                              "aria-label": sZ ? `Pause ${fZ.name}` : `Play ${fZ.name}`,
                              onClick: () => {
                                null !== aZ ? ps() : Gs(fZ.name, QZ)
                              },
                              children: [(0, vZ.jsx)("span", {
                                className: "DocsSoundPlay",
                                children: (0, vZ.jsx)(qZ, {
                                  name: sZ ? "pause" : "play"
                                })
                              }), (0, vZ.jsx)("code", {
                                className: "DocsSoundName",
                                children: fZ.name
                              }), fZ.caption && (0, vZ.jsx)("span", {
                                className: "DocsSoundCaption",
                                children: fZ.caption
                              })]
                            })
                          }

                          function zs(ZZ) {
                            let {
                              kind: fZ,
                              names: QZ,
                              isSongs: sZ
                            } = ZZ;
                            const pZ = (0, gs.d)(),
                              [yZ, rZ] = hZ(),
                              NZ = !1 === (null === yZ || void 0 === yZ ? void 0 : yZ.failed) ? yZ.text : null,
                              gZ = (0, aZ.useContext)(Is),
                              [IZ, CZ] = (0, aZ.useState)(""),
                              KZ = IZ.trim().toLowerCase(),
                              uZ = KZ ? QZ.filter((ZZ => ZZ.name.toLowerCase().includes(KZ))) : QZ;
                            return (0, vZ.jsxs)("div", {
                              className: "DocsGallery",
                              children: [QZ.length > Cs && (0, vZ.jsx)(Ca, {
                                className: "DocsGalleryFilter",
                                value: IZ,
                                placeholder: `Filter ${QZ.length} names\u2026`,
                                label: "Filter names",
                                onChange: CZ,
                                count: KZ ? {
                                  visible: uZ.length,
                                  total: QZ.length
                                } : null
                              }), (0, vZ.jsx)("div", {
                                className: GZ()("DocsGalleryGrid", `Kind-${fZ}`, {
                                  Songs: sZ
                                }),
                                children: uZ.map((ZZ => {
                                  if ("sounds" === fZ) return (0, vZ.jsx)(qs, {
                                    entry: ZZ,
                                    isSong: sZ
                                  }, ZZ.anchor);
                                  if (gZ && "particles" === fZ && da(ZZ.name)) return (0, vZ.jsxs)("button", {
                                    type: "button",
                                    id: ZZ.anchor,
                                    className: GZ()("DocsTile Previewable", {
                                      Copied: NZ === ZZ.name
                                    }),
                                    title: `Play "${ZZ.name}" in the playground and copy its name`,
                                    onClick: () => {
                                      gZ(ZZ.name), rZ(ZZ.name)
                                    },
                                    children: [(0, vZ.jsxs)("span", {
                                      className: "DocsTilePreview",
                                      children: [(0, vZ.jsx)(us, {
                                        kind: fZ,
                                        entry: ZZ,
                                        assets: pZ,
                                        renderedUrl: null
                                      }), (0, vZ.jsx)("span", {
                                        className: "DocsTilePlayBadge",
                                        children: (0, vZ.jsx)(qZ, {
                                          name: "play"
                                        })
                                      })]
                                    }), (0, vZ.jsx)("span", {
                                      className: "DocsTileName",
                                      children: NZ === ZZ.name ? "Copied!" : ZZ.name
                                    })]
                                  }, ZZ.anchor);
                                  const QZ = vs(fZ, ZZ);
                                  return (0, vZ.jsxs)("button", {
                                    type: "button",
                                    id: ZZ.anchor,
                                    className: GZ()("DocsTile", {
                                      Copied: NZ === ZZ.name
                                    }),
                                    title: `Copy "${ZZ.name}"`,
                                    onClick: () => {
                                      rZ(ZZ.name)
                                    },
                                    children: [(0, vZ.jsx)("span", {
                                      className: GZ()("DocsTilePreview", {
                                        Rendered: null !== QZ
                                      }),
                                      children: (0, vZ.jsx)(us, {
                                        kind: fZ,
                                        entry: ZZ,
                                        assets: pZ,
                                        renderedUrl: QZ
                                      })
                                    }), (0, vZ.jsx)("span", {
                                      className: "DocsTileName",
                                      children: NZ === ZZ.name ? "Copied!" : ZZ.name
                                    })]
                                  }, ZZ.anchor)
                                }))
                              })]
                            })
                          }

                          function hs(ZZ) {
                            let {
                              kind: fZ,
                              content: QZ,
                              blocks: aZ
                            } = ZZ;
                            return (0, vZ.jsx)(vZ.Fragment, {
                              children: Sa(fZ, QZ, aZ).map(((ZZ, QZ) => "block" === ZZ.kind ? (0, vZ.jsx)(Ga, {
                                block: ZZ.block
                              }, QZ) : (0, vZ.jsx)(zs, {
                                kind: fZ,
                                names: ZZ.names,
                                isSongs: ZZ.isSongs
                              }, QZ)))
                            })
                          }
                          const os = [{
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

                          function ns(ZZ) {
                            let {
                              cards: fZ = os,
                              label: QZ = "Start here"
                            } = ZZ;
                            const sZ = (0, aZ.useContext)(GQ);
                            return (0, vZ.jsx)("nav", {
                              className: "DocsLandingCards",
                              "aria-label": QZ,
                              children: fZ.map((ZZ => {
                                let {
                                  pageId: fZ,
                                  countNoun: QZ
                                } = ZZ;
                                const aZ = Sf(fZ);
                                return (0, vZ.jsxs)(pZ.b, {
                                  to: Ef(sZ, aZ),
                                  className: "DocsLandingCard",
                                  children: [(0, vZ.jsx)("span", {
                                    className: "DocsLandingCardIcon",
                                    children: (0, vZ.jsx)(qZ, {
                                      name: aZ.icon
                                    })
                                  }), (0, vZ.jsxs)("span", {
                                    className: "DocsLandingCardTitle",
                                    children: [aZ.title, aZ.badge && (0, vZ.jsx)(bQ, {
                                      label: aZ.badge.label
                                    })]
                                  }), (0, vZ.jsx)("span", {
                                    className: "DocsLandingCardSummary",
                                    children: aZ.summary
                                  }), QZ && (0, vZ.jsxs)("span", {
                                    className: "DocsLandingCardCount",
                                    children: [ef(aZ).sections.length, " ", QZ]
                                  })]
                                }, fZ)
                              }))
                            })
                          }

                          function cs(ZZ, fZ, QZ) {
                            const sZ = (0, yZ.y)(),
                              [GZ, pZ] = (0, aZ.useState)(""),
                              [rZ, NZ] = (0, aZ.useState)(null),
                              gZ = (0, aZ.useRef)(null);
                            return (0, aZ.useEffect)((() => {
                              const aZ = (0, dZ.r)(sZ.hash),
                                GZ = ZZ.find((ZZ => fZ(ZZ) === aZ));
                              if (void 0 !== GZ) gZ.current = GZ, pZ(GZ), null === QZ || void 0 === QZ || QZ(), NZ(GZ);
                              else if (null !== gZ.current) {
                                const ZZ = gZ.current;
                                gZ.current = null, pZ((fZ => fZ === ZZ ? "" : fZ)), NZ(null)
                              }
                            }), [ZZ, fZ, QZ, sZ.hash, sZ.key]), (0, aZ.useEffect)((() => {
                              var ZZ;
                              null !== rZ && (null === (ZZ = document.getElementById(fZ(rZ))) || void 0 === ZZ || ZZ.scrollIntoView({
                                block: "center"
                              }))
                            }), [fZ, rZ]), {
                              filter: GZ,
                              setFilter: pZ,
                              targetName: rZ
                            }
                          }
                          const bs = 240;

                          function As(ZZ) {
                            let {
                              faces: fZ
                            } = ZZ;
                            return (0, vZ.jsxs)("span", {
                              className: "DocsCube",
                              "aria-hidden": "true",
                              children: [(0, vZ.jsx)("span", {
                                className: "DocsCubeFace Top",
                                style: {
                                  backgroundImage: `url("${fZ.top}")`
                                }
                              }), (0, vZ.jsx)("span", {
                                className: "DocsCubeFace Left",
                                style: {
                                  backgroundImage: `url("${fZ.left}")`
                                }
                              }), (0, vZ.jsx)("span", {
                                className: "DocsCubeFace Right",
                                style: {
                                  backgroundImage: `url("${fZ.right}")`
                                }
                              })]
                            })
                          }

                          function Ws(ZZ) {
                            let {
                              src: fZ
                            } = ZZ;
                            const [QZ, sZ] = (0, aZ.useState)(!1);
                            return QZ ? null : (0, vZ.jsx)("img", {
                              src: fZ,
                              alt: "",
                              loading: "lazy",
                              onError: () => {
                                console.warn(`Docs catalogue: could not load ${fZ}`), sZ(!0)
                              }
                            })
                          }

                          function Ss(ZZ) {
                            let {
                              kind: fZ
                            } = ZZ;
                            const QZ = Ia(fZ),
                              sZ = (0, gs.d)(),
                              [pZ, yZ] = (0, aZ.useState)(null),
                              [rZ, NZ] = (0, aZ.useState)(bs),
                              gZ = (0, aZ.useMemo)((() => QZ.entries.map((ZZ => ZZ.name))), [QZ]),
                              IZ = (0, aZ.useCallback)((ZZ => Aa(fZ, ZZ)), [fZ]),
                              CZ = (0, aZ.useCallback)((() => {
                                yZ(null)
                              }), []),
                              {
                                filter: KZ,
                                setFilter: uZ,
                                targetName: zZ
                              } = cs(gZ, IZ, CZ),
                              hZ = KZ.trim().toLowerCase(),
                              nZ = QZ.entries.filter((ZZ => (!hZ || ZZ.name.toLowerCase().includes(hZ)) && (!pZ || ZZ.variants.includes(pZ))));
                            return (0, vZ.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [QZ.notes.length > 0 && (0, vZ.jsx)("div", {
                                className: "DocsProse",
                                children: QZ.notes.map((ZZ => (0, vZ.jsx)("p", {
                                  children: ZZ
                                }, ZZ)))
                              }), QZ.legend.length > 0 && (0, vZ.jsx)("div", {
                                className: "DocsTableScroll",
                                children: (0, vZ.jsxs)("table", {
                                  className: "DocsTable DocsVariantLegend",
                                  children: [(0, vZ.jsx)("thead", {
                                    children: (0, vZ.jsxs)("tr", {
                                      children: [(0, vZ.jsx)("th", {
                                        children: "Code"
                                      }), (0, vZ.jsx)("th", {
                                        children: "Variant"
                                      }), (0, vZ.jsx)("th", {
                                        children: "Name to use"
                                      })]
                                    })
                                  }), (0, vZ.jsx)("tbody", {
                                    children: QZ.legend.map((ZZ => (0, vZ.jsxs)("tr", {
                                      children: [(0, vZ.jsx)("td", {
                                        children: (0, vZ.jsx)("button", {
                                          type: "button",
                                          className: GZ()("DocsVariantChip", {
                                            Active: pZ === ZZ.code
                                          }),
                                          "aria-pressed": pZ === ZZ.code,
                                          title: `Show only ${fZ} with ${ZZ.meaning} variants`,
                                          onClick: () => {
                                            yZ(pZ === ZZ.code ? null : ZZ.code)
                                          },
                                          children: ZZ.code
                                        })
                                      }), (0, vZ.jsx)("td", {
                                        children: ZZ.meaning
                                      }), (0, vZ.jsx)("td", {
                                        children: (0, vZ.jsx)("code", {
                                          className: "DocsInlineCode",
                                          children: ZZ.usage
                                        })
                                      })]
                                    }, ZZ.code)))
                                  })]
                                })
                              }), QZ.examples.length > 0 && (0, vZ.jsx)(XZ, {
                                lang: "text",
                                code: QZ.examples.join("\n")
                              }), (0, vZ.jsx)(Ca, {
                                className: "DocsFilterBar",
                                value: KZ,
                                placeholder: `Search ${QZ.entries.length} ${fZ}\u2026`,
                                label: `Search ${fZ}`,
                                onChange: ZZ => {
                                  uZ(ZZ), NZ(bs)
                                },
                                count: hZ || pZ ? {
                                  visible: nZ.length,
                                  total: QZ.entries.length
                                } : null,
                                children: pZ && (0, vZ.jsxs)("button", {
                                  type: "button",
                                  className: "DocsVariantChip Active",
                                  onClick: () => {
                                    yZ(null)
                                  },
                                  children: [pZ, " ", (0, vZ.jsx)(qZ, {
                                    name: "cross"
                                  })]
                                })
                              }), (0, vZ.jsx)("div", {
                                className: "DocsCatalogueGrid",
                                children: nZ.slice(0, rZ).map((ZZ => {
                                  const QZ = "blocks" === fZ ? null === sZ || void 0 === sZ ? void 0 : sZ.getBlockFaces(ZZ.name) : null,
                                    aZ = sZ && !QZ ? sZ.getItemTextureUrl(ZZ.name) : null;
                                  return (0, vZ.jsxs)("div", {
                                    id: Aa(fZ, ZZ.name),
                                    className: GZ()("DocsCatalogueTile", {
                                      Linked: ZZ.name === zZ
                                    }),
                                    children: [(0, vZ.jsxs)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: [QZ && (0, vZ.jsx)(As, {
                                        faces: QZ
                                      }), aZ && (0, vZ.jsx)(Ws, {
                                        src: aZ
                                      })]
                                    }), (0, vZ.jsx)("span", {
                                      className: "DocsCatalogueName",
                                      children: ZZ.name
                                    }), ZZ.variants.length > 0 && (0, vZ.jsx)("span", {
                                      className: "DocsCatalogueVariants",
                                      children: ZZ.variants.map((ZZ => (0, vZ.jsx)("span", {
                                        children: ZZ
                                      }, ZZ)))
                                    }), (0, vZ.jsx)(oZ, {
                                      text: ZZ.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, ZZ.name)
                                }))
                              }), nZ.length > rZ && (0, vZ.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  NZ(nZ.length)
                                },
                                children: ["Show all ", nZ.length]
                              }), 0 === nZ.length && (0, vZ.jsxs)("p", {
                                className: "DocsEmpty",
                                children: ["No ", fZ, " match."]
                              })]
                            })
                          }
                          var Ls = QZ(2048),
                            es = QZ(767);
                          const Ms = .95 * Ls.c;

                          function Xs(ZZ) {
                            return /^\s*```/.test(ZZ)
                          }

                          function ds(ZZ, fZ) {
                            const QZ = [
                              []
                            ];
                            let aZ = !1;
                            for (const sZ of ZZ.split("\n")) !aZ && fZ(sZ) && QZ.at(-1).length > 0 && QZ.push([]), Xs(sZ) && (aZ = !aZ), QZ.at(-1).push(sZ);
                            return QZ.map((ZZ => ZZ.join("\n").trim())).filter(Boolean)
                          }

                          function Es(ZZ, fZ) {
                            const QZ = `${"#".repeat(fZ)} `,
                              aZ = [];
                            let sZ = !1;
                            for (const GZ of ZZ.split("\n")) Xs(GZ) ? sZ = !sZ : !sZ && GZ.startsWith(QZ) && aZ.push(GZ.slice(QZ.length).trim());
                            return aZ
                          }

                          function ts(ZZ) {
                            const fZ = ZZ.markdown.replace(/^\s*# .*\n/, "").trim();
                            return ZZ.badge ? `${ZZ.badge.note}\n\n${fZ}` : fZ
                          }

                          function Hs(ZZ) {
                            return ZZ.badge ? `${ZZ.title} (${ZZ.badge.label})` : ZZ.title
                          }
                          class Ps {
                            constructor(ZZ, fZ) {
                              this.origin = fZ, this.pages = void 0, this.partPaths = new Map;
                              const QZ = ZZ.map((ZZ => {
                                const fZ = fZ => this.resolveLinks(ZZ, fZ).length,
                                  QZ = function(ZZ, fZ) {
                                    const QZ = ZZ.map((ZZ => fZ(ZZ.markdown) + 2)),
                                      aZ = QZ.reduce(((ZZ, fZ) => ZZ + fZ), 0),
                                      sZ = aZ / Math.ceil(aZ / Ms),
                                      GZ = [];
                                    let pZ = 0;
                                    return ZZ.forEach(((ZZ, fZ) => {
                                      const aZ = QZ[fZ];
                                      (0 === GZ.length || pZ + aZ > Ms || pZ + aZ / 2 > sZ) && (GZ.push([]), pZ = 0), GZ.at(-1).push(ZZ), pZ += aZ
                                    })), GZ
                                  }(function(ZZ, fZ) {
                                    return ds(ZZ, (ZZ => ZZ.startsWith("## "))).flatMap((ZZ => {
                                      var QZ;
                                      const aZ = null !== (QZ = Es(ZZ, 2)[0]) && void 0 !== QZ ? QZ : "";
                                      if (fZ(ZZ) <= Ms) return [{
                                        markdown: ZZ,
                                        section: aZ
                                      }];
                                      let sZ = !1,
                                        GZ = "";
                                      return ds(ZZ, (ZZ => {
                                        const fZ = sZ && "" !== ZZ.trim();
                                        return sZ = "" === ZZ.trim(), fZ
                                      })).map((ZZ => {
                                        var fZ;
                                        const QZ = Es(ZZ, 3),
                                          sZ = ZZ.startsWith("### ") ? QZ[0] : GZ;
                                        return GZ = null !== (fZ = QZ.at(-1)) && void 0 !== fZ ? fZ : GZ, {
                                          markdown: ZZ,
                                          section: aZ || sZ
                                        }
                                      }))
                                    }))
                                  }(ts(ZZ), fZ), fZ);
                                return {
                                  page: ZZ,
                                  groups: QZ.length > 1 ? QZ : []
                                }
                              }));
                              for (const {
                                  page: aZ,
                                  groups: sZ
                                }
                                of QZ) sZ.forEach(((ZZ, fZ) => {
                                const QZ = (0, Ls.w)(aZ.slug, fZ);
                                for (const sZ of ZZ.flatMap((ZZ => [...Es(ZZ.markdown, 2), ...Es(ZZ.markdown, 3)]))) {
                                  const ZZ = `${aZ.id}#${(0,dZ.t)(sZ)}`;
                                  this.partPaths.has(ZZ) || this.partPaths.set(ZZ, QZ)
                                }
                              }));
                              this.pages = QZ.map((ZZ => {
                                let {
                                  page: fZ,
                                  groups: QZ
                                } = ZZ;
                                return {
                                  page: fZ,
                                  path: (0, Ls.u)(fZ.slug),
                                  markdown: `# ${Hs(fZ)}\n\n${this.resolveLinks(fZ,ts(fZ))}\n`,
                                  parts: QZ.map(((ZZ, aZ) => this.renderPart(fZ, ZZ, aZ, QZ.length)))
                                }
                              }))
                            }
                            url(ZZ) {
                              return `${this.origin}${ZZ}`
                            }
                            getPage(ZZ) {
                              return this.pages.find((fZ => fZ.page.id === ZZ))
                            }
                            oversizedFiles() {
                              return this.pages.flatMap((ZZ => (ZZ.parts.length > 0 ? ZZ.parts : [{
                                path: ZZ.path,
                                label: "",
                                markdown: ZZ.markdown
                              }]).filter((ZZ => ZZ.markdown.length > Ls.c))))
                            }
                            markdownUrl(ZZ, fZ) {
                              const QZ = fZ && this.partPaths.get(`${ZZ.id}#${fZ}`) || (0, Ls.u)(ZZ.slug);
                              return this.url(fZ ? `${QZ}#${fZ}` : QZ)
                            }
                            resolveLinks(ZZ, fZ) {
                              return fZ.replace(/\]\((#[^)]+|\/[^)\s]*)\)/g, ((fZ, QZ) => {
                                var aZ;
                                if (QZ.startsWith("/")) return `](${this.url(QZ)})`;
                                const sZ = null !== (aZ = Xf(QZ)) && void 0 !== aZ ? aZ : this.samePageTarget(ZZ, QZ);
                                return sZ ? `](${this.markdownUrl(sZ.page,sZ.anchor)})` : fZ
                              }))
                            }
                            samePageTarget(ZZ, fZ) {
                              const QZ = (0, dZ.t)(fZ.slice(1));
                              return Mf(ZZ, QZ) ? {
                                page: ZZ,
                                anchor: QZ
                              } : null
                            }
                            renderPart(ZZ, fZ, QZ, aZ) {
                              const sZ = function(ZZ) {
                                  const fZ = ZZ.map((ZZ => ZZ.section)).filter(Boolean);
                                  if (0 === fZ.length) return "";
                                  const QZ = fZ[0],
                                    aZ = fZ.at(-1);
                                  return QZ === aZ ? QZ : `${QZ} to ${aZ}`
                                }(fZ),
                                GZ = fZ.map((ZZ => ZZ.markdown)).join("\n\n"),
                                pZ = sZ ? `It covers ${sZ}. ` : "",
                                yZ = `Part ${QZ+1} of ${aZ} of [${Hs(ZZ)}](${this.url((0,Ls.u)(ZZ.slug))}). ${pZ}[llms.txt](${this.url(Ls.j)}) lists every part.`;
                              return {
                                path: (0, Ls.w)(ZZ.slug, QZ),
                                label: sZ,
                                markdown: `# ${Hs(ZZ)}, part ${QZ+1} of ${aZ}\n\n${yZ}\n\n${this.resolveLinks(ZZ,GZ)}\n`
                              }
                            }
                            llmsTxt(ZZ) {
                              const fZ = ["# Bloxd Code API", "", "> JavaScript that runs inside Bloxd, in code blocks, boards and World Code: from a block that launches players into the sky to a whole custom game. Code calls methods on the `api` object and defines callbacks that react to game events.", "", "The Shaders section is the other kind of code players write for Bloxd: shader packs, WGSL that recolours, relights or moves blocks, items, players and mobs, and recolours the sky.", "", `Each link is a page of the docs as Markdown. A page longer than about ${Us(Ls.c)} tokens is also split into parts, listed under it, so that each fits a small context window. People read the same docs at ${this.url("/docs")}.`];
                              for (const QZ of Wf) {
                                fZ.push("", `## ${QZ.title}`, "");
                                for (const ZZ of QZ.pageIds) {
                                  const QZ = this.getPage(ZZ),
                                    {
                                      page: aZ,
                                      parts: sZ
                                    } = QZ,
                                    GZ = `About ${Us(QZ.markdown.length)} tokens${sZ.length>0?`, in ${sZ.length} parts:`:"."}`;
                                  fZ.push(`- [${Hs(aZ)}](${this.url(QZ.path)}): ${aZ.summary} ${GZ}`), sZ.forEach(((ZZ, QZ) => {
                                    fZ.push(`  - [Part ${QZ+1}${ZZ.label?`: ${ZZ.label}`:""}](${this.url(ZZ.path)})`)
                                  }))
                                }
                              }
                              return fZ.push("", "## Optional", "", `- [Every page in one file](${this.url(Ls.g)}): About ${Us(ZZ.length)} tokens, for a model with a large context window.`, ""), fZ.join("\n")
                            }
                            llmsFullTxt() {
                              return Wf.flatMap((ZZ => ZZ.pageIds.map((ZZ => this.getPage(ZZ).markdown)))).join("\n---\n\n")
                            }
                            files() {
                              const ZZ = this.llmsFullTxt(),
                                fZ = this.llmsTxt(ZZ),
                                QZ = new Map([
                                  [Ls.n, fZ],
                                  [Ls.j, fZ],
                                  [Ls.g, ZZ]
                                ]);
                              for (const aZ of this.pages) {
                                QZ.set(aZ.path, aZ.markdown);
                                for (const ZZ of aZ.parts) QZ.set(ZZ.path, ZZ.markdown)
                              }
                              return QZ
                            }
                          }

                          function Us(ZZ) {
                            return `${Math.max(1,Math.round(ZZ/4e3))}K`
                          }
                          let ks = null;

                          function Vs() {
                            return ks ??= new Ps(Af, es.e), ks
                          }
                          var Ds = QZ(8403);
                          const Ys = {
                            codeApi: {
                              name: "Code API",
                              searchPlaceholder: "Search methods, callbacks, settings and guides\u2026",
                              landingPageId: "welcome",
                              groupTitle: "Code API",
                              linkTitle: "Code API Docs",
                              inStudio: !0,
                              promptOwner: "the Bloxd Code API's",
                              promptIndex: Ds.k
                            },
                            shaders: {
                              name: "Shader Packs",
                              searchPlaceholder: "Search hooks, functions, types, textures and guides\u2026",
                              landingPageId: pf,
                              groupTitle: "Shaders",
                              linkTitle: "Shader Packs",
                              inStudio: !1,
                              promptOwner: "Bloxd's shader pack docs'",
                              promptIndex: `${Ls.k} lists every page of Bloxd's shader pack docs, under Shaders.`
                            }
                          };

                          function Os(ZZ, fZ) {
                            const QZ = new Set;
                            return Wf.flatMap((aZ => {
                              if (aZ.section === ZZ) return [{
                                key: aZ.title,
                                title: aZ.title,
                                links: aZ.pageIds.map((ZZ => ({
                                  pageId: ZZ
                                })))
                              }];
                              const sZ = Ys[aZ.section];
                              return QZ.has(aZ.section) || fZ && !sZ.inStudio ? [] : (QZ.add(aZ.section), [{
                                key: aZ.section,
                                title: sZ.groupTitle,
                                links: [{
                                  pageId: sZ.landingPageId,
                                  label: sZ.linkTitle
                                }]
                              }])
                            }))
                          }
                          const Fs = [Ds.f, Ds.n];

                          function Ts(ZZ) {
                            return Vs().getPage(ZZ.id).parts.length > 0 ? `Read ${Ls.k}, then the parts of ${Ys[ZZ.section].promptOwner} ${ZZ.title} page it lists, so I can ask questions about it.` : `Read ${es.e}${(0,Ls.u)(ZZ.slug)} so I can ask questions about it. ${Ys[ZZ.section].promptIndex}`
                          }

                          function Rs(ZZ) {
                            let {
                              page: fZ
                            } = ZZ;
                            const [QZ, aZ] = hZ();
                            return (0, vZ.jsxs)("div", {
                              className: "DocsPageAgentActions",
                              children: [(0, vZ.jsxs)("button", {
                                type: "button",
                                className: "DocsPageAgentAction",
                                onClick: () => {
                                  aZ(Vs().getPage(fZ.id).markdown)
                                },
                                children: [(0, vZ.jsx)(qZ, {
                                  name: !1 === (null === QZ || void 0 === QZ ? void 0 : QZ.failed) ? "check" : "copy"
                                }), (0, vZ.jsx)("span", {
                                  children: QZ ? QZ.failed ? "Copy failed" : "Copied" : "Copy page"
                                })]
                              }), Fs.map((ZZ => (0, vZ.jsxs)("a", {
                                className: "DocsPageAgentAction",
                                href: (0, Ds.d)(ZZ, Ts(fZ)),
                                target: "_blank",
                                rel: "noreferrer",
                                children: [(0, vZ.jsx)(qZ, {
                                  name: "external-link"
                                }), (0, vZ.jsxs)("span", {
                                  children: ["Open in ", ZZ.name]
                                })]
                              }, ZZ.name)))]
                            })
                          }
                          var ms = QZ(8405);

                          function ls(ZZ) {
                            let {
                              label: fZ,
                              min: QZ,
                              max: aZ,
                              step: sZ,
                              low: GZ,
                              high: pZ,
                              onChange: yZ
                            } = ZZ;
                            return (0, vZ.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, vZ.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, vZ.jsx)("span", {
                                  children: fZ
                                }), (0, vZ.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: GZ === pZ ? GZ : `${GZ}\u2013${pZ}`
                                })]
                              }), (0, vZ.jsxs)("div", {
                                className: "DocsParticleRange",
                                children: [(0, vZ.jsx)("input", {
                                  type: "range",
                                  min: QZ,
                                  max: aZ,
                                  step: sZ,
                                  value: Math.min(aZ, GZ),
                                  "aria-label": `Minimum ${fZ.toLowerCase()}`,
                                  onChange: ZZ => {
                                    const fZ = Number(ZZ.target.value);
                                    yZ(fZ, Math.max(fZ, pZ))
                                  }
                                }), (0, vZ.jsx)("input", {
                                  type: "range",
                                  min: QZ,
                                  max: aZ,
                                  step: sZ,
                                  value: Math.min(aZ, pZ),
                                  "aria-label": `Maximum ${fZ.toLowerCase()}`,
                                  onChange: ZZ => {
                                    const fZ = Number(ZZ.target.value);
                                    yZ(Math.min(fZ, GZ), fZ)
                                  }
                                })]
                              })]
                            })
                          }

                          function xs(ZZ) {
                            let {
                              label: fZ,
                              min: QZ,
                              max: aZ,
                              step: sZ,
                              value: GZ,
                              onChange: pZ,
                              format: yZ = String
                            } = ZZ;
                            return (0, vZ.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, vZ.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, vZ.jsx)("span", {
                                  children: fZ
                                }), (0, vZ.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: yZ(GZ)
                                })]
                              }), (0, vZ.jsx)("input", {
                                type: "range",
                                min: QZ,
                                max: aZ,
                                step: sZ,
                                value: Math.min(aZ, Math.max(QZ, GZ)),
                                "aria-label": fZ,
                                onChange: ZZ => {
                                  pZ(Number(ZZ.target.value))
                                }
                              })]
                            })
                          }

                          function ws(ZZ) {
                            let {
                              opts: fZ,
                              onChange: QZ
                            } = ZZ;
                            const aZ = fZ.colorGradients;
                            if (!Ha(aZ)) return (0, vZ.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, vZ.jsx)("div", {
                                className: "DocsControlLabel",
                                children: (0, vZ.jsx)("span", {
                                  children: "Colours, one per particle"
                                })
                              }), (0, vZ.jsx)("div", {
                                className: "DocsParticleSwatches",
                                children: aZ.map(((ZZ, fZ) => (0, vZ.jsx)("input", {
                                  type: "color",
                                  value: (0, ms.d)(ZZ.color),
                                  "aria-label": `Colour ${fZ+1}`,
                                  onChange: ZZ => {
                                    const sZ = [...aZ];
                                    sZ[fZ] = {
                                      color: (0, ms.b)(ZZ.target.value)
                                    }, QZ(sZ)
                                  }
                                }, fZ)))
                              })]
                            });
                            const sZ = (ZZ, fZ) => {
                              const sZ = [...aZ];
                              sZ[ZZ] = fZ, QZ(sZ)
                            };
                            return (0, vZ.jsxs)("div", {
                              className: "DocsControl",
                              children: [(0, vZ.jsxs)("div", {
                                className: "DocsControlLabel",
                                children: [(0, vZ.jsx)("span", {
                                  children: "Colour over lifetime"
                                }), (0, vZ.jsx)("span", {
                                  className: "DocsControlValue",
                                  children: "min \xb7 max"
                                })]
                              }), aZ.map(((ZZ, fZ) => {
                                var QZ;
                                const aZ = null !== (QZ = ZZ.maxColor) && void 0 !== QZ ? QZ : ZZ.minColor;
                                return (0, vZ.jsxs)("div", {
                                  className: "DocsParticleStop",
                                  children: [(0, vZ.jsxs)("span", {
                                    className: "DocsParticleStopTime",
                                    children: [Math.round(100 * ZZ.timeFraction), "%"]
                                  }), (0, vZ.jsx)("span", {
                                    className: "DocsParticleStopBar",
                                    style: {
                                      background: `linear-gradient(90deg, ${(0,ms.d)(ZZ.minColor)}, ${(0,ms.d)(aZ)})`
                                    }
                                  }), (0, vZ.jsx)("input", {
                                    type: "color",
                                    value: (0, ms.d)(ZZ.minColor),
                                    "aria-label": `Minimum colour at ${Math.round(100*ZZ.timeFraction)}%`,
                                    onChange: QZ => {
                                      sZ(fZ, {
                                        ...ZZ,
                                        minColor: [...(0, ms.b)(QZ.target.value), ZZ.minColor[3]]
                                      })
                                    }
                                  }), (0, vZ.jsx)("input", {
                                    type: "color",
                                    value: (0, ms.d)(aZ),
                                    "aria-label": `Maximum colour at ${Math.round(100*ZZ.timeFraction)}%`,
                                    onChange: QZ => {
                                      sZ(fZ, {
                                        ...ZZ,
                                        maxColor: [...(0, ms.b)(QZ.target.value), aZ[3]]
                                      })
                                    }
                                  })]
                                }, fZ)
                              }))]
                            })
                          }
                          const Bs = [-.5, -.5, -.5],
                            ZG = [.5, .5, .5],
                            fG = [0, 1, 2, 3, 4, 5, 6, 7].map((ZZ => [1 & ZZ ? ZG[0] : Bs[0], 2 & ZZ ? ZG[1] : Bs[1], 4 & ZZ ? ZG[2] : Bs[2]]));class QG {
                            constructor() {
                              this.tints = new WeakMap
                            }
                            get(ZZ, fZ, QZ, aZ) {
                              const sZ = Math.round(31 * fZ),
                                GZ = Math.round(31 * QZ),
                                pZ = Math.round(31 * aZ),
                                yZ = `${sZ}|${GZ}|${pZ}`;
                              let rZ = this.tints.get(ZZ);
                              (!rZ || rZ.size > 2e3) && (rZ = new Map, this.tints.set(ZZ, rZ));
                              let NZ = rZ.get(yZ);
                              if (NZ) return NZ;
                              NZ = document.createElement("canvas"), NZ.width = ZZ.naturalWidth || 16, NZ.height = ZZ.naturalHeight || 16;
                              const gZ = NZ.getContext("2d");
                              return gZ ? (gZ.imageSmoothingEnabled = !1, gZ.drawImage(ZZ, 0, 0, NZ.width, NZ.height), gZ.globalCompositeOperation = "multiply", gZ.fillStyle = `rgb(${sZ/31*255}, ${GZ/31*255}, ${pZ/31*255})`, gZ.fillRect(0, 0, NZ.width, NZ.height), gZ.globalCompositeOperation = "destination-in", gZ.drawImage(ZZ, 0, 0, NZ.width, NZ.height)) : console.warn("Particle preview: no 2D canvas context to tint a texture with"), rZ.set(yZ, NZ), NZ
                            }
                          }

                          function aG(ZZ) {
                            let {
                              opts: fZ,
                              textureUrl: QZ,
                              burst: sZ,
                              paused: GZ
                            } = ZZ;
                            const pZ = (0, aZ.useRef)(null),
                              yZ = (0, aZ.useRef)(fZ);
                            yZ.current = fZ;
                            const rZ = (0, aZ.useRef)(GZ);
                            rZ.current = GZ;
                            const NZ = (0, aZ.useRef)(null),
                              gZ = (0, aZ.useRef)(null),
                              IZ = (0, aZ.useMemo)((() => Math.min(16, Math.max(1.6, 1.05 * function(ZZ) {
                                let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.random;
                                const QZ = [-.5, -.5, -.5],
                                  aZ = [.5, .5, .5];
                                let sZ = .5;
                                for (let GZ = 0; GZ < 40; GZ++) {
                                  const GZ = Ua(ZZ, QZ, aZ, fZ),
                                    pZ = Math.max(GZ.life / 30, .001);
                                  for (; Da(GZ, ZZ.gravity, pZ);) sZ = Math.max(sZ, Math.hypot(GZ.pos[0], GZ.pos[1], GZ.pos[2]) + GZ.size / 2)
                                }
                                return sZ
                              }(fZ)))), [fZ]),
                              CZ = (0, aZ.useRef)(IZ);
                            return CZ.current = IZ, (0, aZ.useEffect)((() => {
                              if (NZ.current = null, !QZ) return;
                              const ZZ = new Image;
                              let fZ = !1;
                              return ZZ.onload = () => {
                                fZ || (NZ.current = ZZ)
                              }, ZZ.onerror = () => {
                                console.warn(`Particle preview: could not load the texture ${QZ}`)
                              }, ZZ.src = QZ, () => {
                                fZ = !0
                              }
                            }), [QZ]), (0, aZ.useEffect)((() => {
                              var ZZ;
                              null === (ZZ = gZ.current) || void 0 === ZZ || ZZ.call(gZ)
                            }), [fZ, sZ]), (0, aZ.useEffect)((() => {
                              const ZZ = pZ.current,
                                fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.getContext("2d");
                              if (!ZZ || !fZ) return void console.warn("Particle preview: no 2D canvas context to draw on");
                              const QZ = new QG;
                              let aZ = [],
                                sZ = 0,
                                GZ = -.7,
                                IZ = CZ.current,
                                KZ = performance.now(),
                                vZ = 0,
                                uZ = !0,
                                qZ = null;
                              const zZ = () => {
                                const ZZ = yZ.current,
                                  fZ = Math.min(400, Math.max(0, Math.ceil(ZZ.manualEmitCount)));
                                aZ = [];
                                for (let QZ = 0; QZ < fZ; QZ++) aZ.push(Ua(ZZ, Bs, ZG, Math.random));
                                sZ = 0
                              };
                              gZ.current = zZ, zZ();
                              const hZ = pZ => {
                                vZ = requestAnimationFrame(hZ);
                                const gZ = Math.min(.05, (pZ - KZ) / 1e3);
                                if (KZ = pZ, !uZ) return;
                                const oZ = window.devicePixelRatio || 1,
                                  nZ = Math.round(ZZ.clientWidth * oZ),
                                  JZ = Math.round(ZZ.clientHeight * oZ);
                                if (0 === nZ || 0 === JZ) return;
                                ZZ.width === nZ && ZZ.height === JZ || (ZZ.width = nZ, ZZ.height = JZ);
                                const cZ = yZ.current;
                                null === qZ && (GZ += .18 * gZ), IZ += (CZ.current - IZ) * Math.min(1, 4 * gZ);
                                const bZ = .6 * gZ;
                                aZ = aZ.filter((ZZ => Da(ZZ, cZ.gravity, bZ))), 0 !== aZ.length || rZ.current || (sZ += gZ, sZ > .6 && zZ());
                                const AZ = function(ZZ, fZ, QZ, aZ) {
                                  const sZ = 3.2 * aZ,
                                    GZ = .44 * Math.min(ZZ, fZ) * sZ / aZ,
                                    pZ = Math.cos(QZ),
                                    yZ = Math.sin(QZ),
                                    rZ = Math.cos(.42),
                                    NZ = Math.sin(.42);
                                  return (QZ, aZ, gZ) => {
                                    const IZ = QZ * yZ + gZ * pZ,
                                      CZ = sZ - (aZ * NZ + IZ * rZ);
                                    if (CZ < .05) return null;
                                    const KZ = GZ / CZ;
                                    return {
                                      x: ZZ / 2 + (QZ * pZ - gZ * yZ) * KZ,
                                      y: fZ / 2 - (aZ * rZ - IZ * NZ) * KZ,
                                      scale: KZ,
                                      depth: CZ
                                    }
                                  }
                                }(nZ, JZ, GZ, IZ);
                                ! function(ZZ, fZ, QZ, aZ, sZ) {
                                  const GZ = ZZ.createLinearGradient(0, 0, 0, QZ);
                                  GZ.addColorStop(0, "#23262d"), GZ.addColorStop(1, "#16181c"), ZZ.globalCompositeOperation = "source-over", ZZ.globalAlpha = 1, ZZ.fillStyle = GZ, ZZ.fillRect(0, 0, fZ, QZ);
                                  const pZ = (fZ, QZ) => {
                                      const sZ = aZ(fZ[0], fZ[1], fZ[2]),
                                        GZ = aZ(QZ[0], QZ[1], QZ[2]);
                                      sZ && GZ && (ZZ.beginPath(), ZZ.moveTo(sZ.x, sZ.y), ZZ.lineTo(GZ.x, GZ.y), ZZ.stroke())
                                    },
                                    yZ = Math.ceil(sZ) + 1,
                                    rZ = Bs[1];
                                  ZZ.lineWidth = 1, ZZ.strokeStyle = "rgba(255, 255, 255, 0.07)";
                                  for (let NZ = -yZ; NZ <= yZ; NZ++) pZ([NZ + .5, rZ, .5 - yZ], [NZ + .5, rZ, yZ + .5]), pZ([.5 - yZ, rZ, NZ + .5], [yZ + .5, rZ, NZ + .5]);
                                  ZZ.strokeStyle = "rgba(255, 255, 255, 0.28)", ZZ.setLineDash([4, 4]);
                                  for (const NZ of fG)
                                    for (const ZZ of fG) {
                                      const fZ = [0, 1, 2].filter((fZ => NZ[fZ] !== ZZ[fZ]));
                                      1 === fZ.length && NZ[fZ[0]] < ZZ[fZ[0]] && pZ(NZ, ZZ)
                                    }
                                  ZZ.setLineDash([])
                                }(fZ, nZ, JZ, AZ, IZ);
                                const WZ = NZ.current,
                                  SZ = aZ.map((ZZ => ({
                                    particle: ZZ,
                                    at: AZ(ZZ.pos[0], ZZ.pos[1], ZZ.pos[2])
                                  }))).filter((ZZ => null !== ZZ.at)).sort(((ZZ, fZ) => fZ.at.depth - ZZ.at.depth));
                                fZ.imageSmoothingEnabled = !1;
                                for (const ZZ of function(ZZ) {
                                    switch (ZZ) {
                                      case Xa.d.OneOne:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !1
                                        }];
                                      case Xa.d.Add:
                                        return [{
                                          operation: "lighter",
                                          usesAlpha: !0
                                        }];
                                      case Xa.d.Multiply:
                                        return [{
                                          operation: "multiply",
                                          usesAlpha: !0
                                        }];
                                      case Xa.d.MultiplyAdd:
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
                                  }(cZ.blendMode)) {
                                  fZ.globalCompositeOperation = ZZ.operation;
                                  for (const {
                                      particle: aZ,
                                      at: sZ
                                    }
                                    of SZ) {
                                    const [GZ, pZ, yZ, rZ] = Va(aZ), NZ = Math.max(1, aZ.size * sZ.scale);
                                    fZ.globalAlpha = ZZ.usesAlpha ? Math.min(1, Math.max(0, rZ)) : 1, WZ ? fZ.drawImage(QZ.get(WZ, GZ, pZ, yZ), sZ.x - NZ / 2, sZ.y - NZ / 2, NZ, NZ) : (fZ.fillStyle = `rgb(${255*GZ}, ${255*pZ}, ${255*yZ})`, fZ.fillRect(sZ.x - NZ / 2, sZ.y - NZ / 2, NZ, NZ))
                                  }
                                }
                                fZ.globalCompositeOperation = "source-over", fZ.globalAlpha = 1
                              };
                              vZ = requestAnimationFrame(hZ);
                              const oZ = new IntersectionObserver((ZZ => {
                                let [fZ] = ZZ;
                                uZ = fZ.isIntersecting
                              }));
                              oZ.observe(ZZ);
                              const nZ = fZ => {
                                  qZ = fZ.clientX, ZZ.setPointerCapture(fZ.pointerId)
                                },
                                JZ = ZZ => {
                                  null !== qZ && (GZ += .01 * (ZZ.clientX - qZ), qZ = ZZ.clientX)
                                },
                                cZ = () => {
                                  qZ = null
                                };
                              return ZZ.addEventListener("pointerdown", nZ), ZZ.addEventListener("pointermove", JZ), ZZ.addEventListener("pointerup", cZ), ZZ.addEventListener("pointercancel", cZ), () => {
                                cancelAnimationFrame(vZ), oZ.disconnect(), gZ.current = null, ZZ.removeEventListener("pointerdown", nZ), ZZ.removeEventListener("pointermove", JZ), ZZ.removeEventListener("pointerup", cZ), ZZ.removeEventListener("pointercancel", cZ)
                              }
                            }), []), (0, vZ.jsx)("canvas", {
                              ref: pZ,
                              className: "DocsParticleCanvas",
                              role: "img",
                              "aria-label": `Preview of a ${fZ.texture} particle effect. Drag to turn the view.`
                            })
                          }
                          const sG = ["aura", "stomp", "brainRot", "mobTameSuccess", "mango", "redFirecrackerLarge"],
                            GG = [{
                              mode: Xa.d.OneOne,
                              label: "0 \xb7 OneOne (glow)"
                            }, {
                              mode: Xa.d.Standard,
                              label: "1 \xb7 Standard"
                            }, {
                              mode: Xa.d.Add,
                              label: "2 \xb7 Add"
                            }, {
                              mode: Xa.d.Multiply,
                              label: "3 \xb7 Multiply"
                            }, {
                              mode: Xa.d.MultiplyAdd,
                              label: "4 \xb7 MultiplyAdd"
                            }],
                            pG = (0, aZ.forwardRef)((function(ZZ, fZ) {
                              var QZ, sZ;
                              let {
                                textures: pZ
                              } = ZZ;
                              const yZ = (0, gs.d)(),
                                rZ = (0, aZ.useRef)(null),
                                [NZ, gZ] = (0, aZ.useState)(Ea),
                                [IZ, CZ] = (0, aZ.useState)("example"),
                                [KZ, uZ] = (0, aZ.useState)(0),
                                [zZ, hZ] = (0, aZ.useState)(!1),
                                nZ = ZZ => {
                                  const fZ = "example" === ZZ ? Ea : da(ZZ);
                                  fZ && (gZ(fZ), CZ(ZZ))
                                };
                              (0, aZ.useImperativeHandle)(fZ, (() => ({
                                preview: ZZ => {
                                  var fZ;
                                  nZ(ZZ), null === (fZ = rZ.current) || void 0 === fZ || fZ.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start"
                                  })
                                }
                              })));
                              const JZ = ZZ => {
                                  gZ({
                                    ...NZ,
                                    ...ZZ
                                  }), CZ(null)
                                },
                                cZ = function(ZZ, fZ) {
                                  if (null !== fZ) return `${Ta}    presetId: "${fZ}",\n${Ra}\n})`;
                                  const QZ = ZZ.velocityGradients.map((ZZ => `        {\n            timeFraction: ${Ya(ZZ.timeFraction)},\n            factor: ${Ya(ZZ.factor)},\n            factor2: ${Ya(ZZ.factor2)},\n        },`)),
                                    aZ = [`    dir1: ${Oa(ZZ.dir1)},`, `    dir2: ${Oa(ZZ.dir2)},`, Ra, `    texture: "${ZZ.texture}",`, `    minLifeTime: ${Ya(ZZ.minLifeTime)},`, `    maxLifeTime: ${Ya(ZZ.maxLifeTime)},`, `    minEmitPower: ${Ya(ZZ.minEmitPower)},`, `    maxEmitPower: ${Ya(ZZ.maxEmitPower)},`, `    minSize: ${Ya(ZZ.minSize)},`, `    maxSize: ${Ya(ZZ.maxSize)},`, `    manualEmitCount: ${Ya(ZZ.manualEmitCount)},`, `    gravity: ${Oa(ZZ.gravity)},`, `    colorGradients: ${Fa(ZZ.colorGradients,"    ")},`, `    velocityGradients: ${QZ.length>0?`[\n${QZ.join("\n")}\n    ]`:"[]"},`, `    blendMode: ${Ya(ZZ.blendMode)},`];
                                  return void 0 !== ZZ.hideDist && aZ.push(`    hideDist: ${Ya(ZZ.hideDist)},`), `${Ta}${aZ.join("\n")}\n})`
                                }(NZ, null === IZ || "example" === IZ ? null : IZ),
                                bZ = pZ.includes(NZ.texture) ? pZ : [...pZ, NZ.texture];
                              return (0, vZ.jsxs)("section", {
                                ref: rZ,
                                className: "DocsPlayground DocsParticlePlayground",
                                "aria-label": "Particle effect playground",
                                children: [(0, vZ.jsxs)("header", {
                                  className: "DocsPlaygroundHeader",
                                  children: [(0, vZ.jsxs)("div", {
                                    children: [(0, vZ.jsx)("div", {
                                      className: "DocsPlaygroundTitle",
                                      children: "Try it: particle effects"
                                    }), (0, vZ.jsx)("div", {
                                      className: "DocsPlaygroundHint",
                                      children: "Pick a preset or change the settings, and the burst replays. Drag the preview to turn it."
                                    })]
                                  }), (0, vZ.jsx)(oZ, {
                                    text: cZ,
                                    label: "Copy code"
                                  })]
                                }), (0, vZ.jsxs)("div", {
                                  className: "DocsPlaygroundPresets",
                                  children: [(0, vZ.jsx)("button", {
                                    type: "button",
                                    className: GZ()("DocsVariantChip", {
                                      Active: "example" === IZ
                                    }),
                                    onClick: () => {
                                      nZ("example")
                                    },
                                    children: "Example"
                                  }), sG.filter((ZZ => null !== da(ZZ))).map((ZZ => (0, vZ.jsx)("button", {
                                    type: "button",
                                    className: GZ()("DocsVariantChip", {
                                      Active: IZ === ZZ
                                    }),
                                    onClick: () => {
                                      nZ(ZZ)
                                    },
                                    children: ZZ
                                  }, ZZ))), (0, vZ.jsxs)("select", {
                                    className: "DocsParticleSelect",
                                    value: null !== IZ && void 0 !== IZ ? IZ : "custom",
                                    "aria-label": "Preset",
                                    onChange: ZZ => {
                                      nZ(ZZ.target.value)
                                    },
                                    children: [(0, vZ.jsx)("option", {
                                      value: "example",
                                      children: "Example effect"
                                    }), null === IZ && (0, vZ.jsx)("option", {
                                      value: "custom",
                                      children: "Custom"
                                    }), Ma.d.map((ZZ => (0, vZ.jsx)("option", {
                                      value: ZZ,
                                      children: ZZ
                                    }, ZZ)))]
                                  })]
                                }), (0, vZ.jsxs)("div", {
                                  className: "DocsParticleBody",
                                  children: [(0, vZ.jsxs)("div", {
                                    className: "DocsParticleStageWrap",
                                    children: [(0, vZ.jsx)(aG, {
                                      opts: NZ,
                                      textureUrl: null !== (QZ = null === yZ || void 0 === yZ ? void 0 : yZ.getParticleTextureUrl(NZ.texture)) && void 0 !== QZ ? QZ : null,
                                      burst: KZ,
                                      paused: zZ
                                    }), (0, vZ.jsxs)("div", {
                                      className: "DocsParticleStageButtons",
                                      children: [(0, vZ.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        onClick: () => {
                                          uZ(KZ + 1)
                                        },
                                        children: [(0, vZ.jsx)(qZ, {
                                          name: "replay"
                                        }), (0, vZ.jsx)("span", {
                                          children: "Replay"
                                        })]
                                      }), (0, vZ.jsxs)("button", {
                                        type: "button",
                                        className: "DocsParticleStageButton",
                                        "aria-pressed": zZ,
                                        onClick: () => {
                                          hZ(!zZ)
                                        },
                                        children: [(0, vZ.jsx)(qZ, {
                                          name: zZ ? "play" : "pause"
                                        }), (0, vZ.jsx)("span", {
                                          children: zZ ? "Loop" : "Stop looping"
                                        })]
                                      })]
                                    })]
                                  }), (0, vZ.jsxs)("div", {
                                    className: "DocsParticleControls",
                                    children: [(0, vZ.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, vZ.jsxs)("div", {
                                        className: "DocsControlLabel",
                                        children: [(0, vZ.jsx)("span", {
                                          children: "Texture"
                                        }), (0, vZ.jsx)("code", {
                                          className: "DocsControlValue",
                                          children: NZ.texture
                                        })]
                                      }), (0, vZ.jsx)("div", {
                                        className: "DocsParticleTextures",
                                        children: bZ.map((ZZ => {
                                          var fZ;
                                          const QZ = null !== (fZ = null === yZ || void 0 === yZ ? void 0 : yZ.getParticleTextureUrl(ZZ)) && void 0 !== fZ ? fZ : null;
                                          return (0, vZ.jsx)("button", {
                                            type: "button",
                                            className: GZ()("DocsParticleTexture", {
                                              Active: NZ.texture === ZZ
                                            }),
                                            title: ZZ,
                                            "aria-label": ZZ,
                                            "aria-pressed": NZ.texture === ZZ,
                                            onClick: () => {
                                              JZ({
                                                texture: ZZ
                                              })
                                            },
                                            children: QZ ? (0, vZ.jsx)("img", {
                                              src: QZ,
                                              alt: ""
                                            }) : (0, vZ.jsx)(qZ, {
                                              name: "image"
                                            })
                                          }, ZZ)
                                        }))
                                      })]
                                    }), (0, vZ.jsx)(xs, {
                                      label: "Particles",
                                      min: 1,
                                      max: 400,
                                      step: 1,
                                      value: NZ.manualEmitCount,
                                      onChange: ZZ => {
                                        JZ({
                                          manualEmitCount: ZZ
                                        })
                                      }
                                    }), (0, vZ.jsx)(ls, {
                                      label: "Lifetime",
                                      min: .05,
                                      max: 3,
                                      step: .05,
                                      low: NZ.minLifeTime,
                                      high: NZ.maxLifeTime,
                                      onChange: (ZZ, fZ) => {
                                        JZ({
                                          minLifeTime: ZZ,
                                          maxLifeTime: fZ
                                        })
                                      }
                                    }), (0, vZ.jsx)(ls, {
                                      label: "Emit power",
                                      min: 0,
                                      max: 40,
                                      step: .5,
                                      low: NZ.minEmitPower,
                                      high: NZ.maxEmitPower,
                                      onChange: (ZZ, fZ) => {
                                        JZ({
                                          minEmitPower: ZZ,
                                          maxEmitPower: fZ
                                        })
                                      }
                                    }), (0, vZ.jsx)(ls, {
                                      label: "Size",
                                      min: .05,
                                      max: 2,
                                      step: .05,
                                      low: NZ.minSize,
                                      high: NZ.maxSize,
                                      onChange: (ZZ, fZ) => {
                                        JZ({
                                          minSize: ZZ,
                                          maxSize: fZ
                                        })
                                      }
                                    }), (0, vZ.jsx)(xs, {
                                      label: "Gravity (up)",
                                      min: -40,
                                      max: 40,
                                      step: 1,
                                      value: null !== (sZ = NZ.gravity[1]) && void 0 !== sZ ? sZ : 0,
                                      onChange: ZZ => {
                                        var fZ, QZ;
                                        JZ({
                                          gravity: [null !== (fZ = NZ.gravity[0]) && void 0 !== fZ ? fZ : 0, ZZ, null !== (QZ = NZ.gravity[2]) && void 0 !== QZ ? QZ : 0]
                                        })
                                      }
                                    }), (0, vZ.jsxs)("div", {
                                      className: "DocsControl",
                                      children: [(0, vZ.jsx)("div", {
                                        className: "DocsControlLabel",
                                        children: (0, vZ.jsx)("span", {
                                          children: "Blend mode"
                                        })
                                      }), (0, vZ.jsx)("select", {
                                        className: "DocsParticleSelect",
                                        value: NZ.blendMode,
                                        "aria-label": "Blend mode",
                                        onChange: ZZ => {
                                          JZ({
                                            blendMode: Number(ZZ.target.value)
                                          })
                                        },
                                        children: GG.map((ZZ => {
                                          let {
                                            mode: fZ,
                                            label: QZ
                                          } = ZZ;
                                          return (0, vZ.jsx)("option", {
                                            value: fZ,
                                            children: QZ
                                          }, fZ)
                                        }))
                                      })]
                                    }), (0, vZ.jsx)(ws, {
                                      opts: NZ,
                                      onChange: ZZ => {
                                        JZ({
                                          colorGradients: ZZ
                                        })
                                      }
                                    })]
                                  })]
                                }), (0, vZ.jsx)(XZ, {
                                  code: cZ,
                                  lang: "ts"
                                })]
                              })
                            }));
                          var yG = QZ(8407),
                            rG = QZ(2593);

                          function NG(ZZ, fZ) {
                            return ZZ ? yG.b.includes(fZ) ? ZZ.getIngameIconUrl(fZ) : ZZ.getItemIconUrl(fZ) : null
                          }

                          function gG(ZZ) {
                            var fZ, QZ, aZ;
                            let {
                              part: sZ,
                              assets: pZ
                            } = ZZ;
                            const yZ = NG(pZ, sZ.icon),
                              rZ = null !== (fZ = null === (QZ = sZ.style) || void 0 === QZ ? void 0 : QZ.fontSize) && void 0 !== fZ ? fZ : "1.8em",
                              NZ = (0, MQ.uc)(sZ.style);
                            return (0, vZ.jsxs)("span", {
                              className: GZ()("DocsBloxdTextIcon", {
                                Missing: !yZ
                              }),
                              style: {
                                width: rZ,
                                height: rZ,
                                opacity: null === (aZ = sZ.style) || void 0 === aZ ? void 0 : aZ.opacity
                              },
                              title: yZ ? void 0 : "No Bloxd icon, item or block has this name",
                              children: [yZ && NZ && (0, vZ.jsx)("span", {
                                className: "DocsBloxdTextIconTint",
                                style: {
                                  background: NZ,
                                  maskImage: `url("${yZ}")`,
                                  WebkitMaskImage: `url("${yZ}")`
                                }
                              }), yZ ? (0, vZ.jsx)("img", {
                                src: yZ,
                                alt: "",
                                className: GZ()({
                                  Tinted: NZ
                                })
                              }) : (0, vZ.jsx)(qZ, {
                                name: "image"
                              })]
                            })
                          }

                          function IG(ZZ) {
                            let {
                              parts: fZ,
                              className: QZ
                            } = ZZ;
                            const aZ = (0, gs.d)(),
                              sZ = [];
                            let pZ = [];
                            const yZ = ZZ => {
                              pZ.length > 0 && (sZ.push((0, vZ.jsx)(rG.c, {
                                text: pZ
                              }, `run-${ZZ}`)), pZ = [])
                            };
                            return fZ.forEach(((ZZ, fZ) => {
                              "icon" !== iQ(ZZ) || dQ(ZZ.icon) ? pZ.push(ZZ) : (yZ(fZ), sZ.push((0, vZ.jsx)(gG, {
                                part: ZZ,
                                assets: aZ
                              }, `icon-${fZ}`)))
                            })), yZ(fZ.length), (0, vZ.jsx)("div", {
                              className: GZ()("DocsStyledTextPreview", QZ),
                              children: sZ
                            })
                          }
                          const CG = ["0.75em", "1em", "1.25em", "1.5em", "2em", "3em"];
                          let KG = null;

                          function vG(ZZ) {
                            if (KG ??= document.createElement("canvas").getContext("2d"), !KG) return "#000000";
                            KG.fillStyle = "#000000", KG.fillStyle = ZZ;
                            const fZ = KG.fillStyle;
                            return fZ.startsWith("#") ? fZ : "#000000"
                          }

                          function uG(ZZ) {
                            let {
                              value: fZ,
                              label: QZ,
                              onChange: aZ
                            } = ZZ;
                            return (0, vZ.jsxs)("span", {
                              className: "DocsColourInput",
                              children: [(0, vZ.jsx)("input", {
                                type: "color",
                                value: vG(fZ),
                                "aria-label": `${QZ} picker`,
                                onChange: ZZ => {
                                  aZ(ZZ.target.value)
                                }
                              }), (0, vZ.jsx)("input", {
                                type: "text",
                                value: fZ,
                                placeholder: "#ffb914 or gold",
                                "aria-label": QZ,
                                spellCheck: !1,
                                onChange: ZZ => {
                                  aZ(ZZ.target.value)
                                }
                              })]
                            })
                          }

                          function qG(ZZ) {
                            let {
                              value: fZ,
                              fontAwesomeIcons: QZ,
                              onChange: sZ
                            } = ZZ;
                            const pZ = (0, gs.d)(),
                              [yZ, rZ] = (0, aZ.useState)(dQ(fZ) ? "fontAwesome" : "bloxd"),
                              [NZ, gZ] = (0, aZ.useState)(""),
                              IZ = NZ.trim().toLowerCase(),
                              CZ = "bloxd" === yZ ? yG.b : QZ,
                              KZ = IZ ? CZ.filter((ZZ => ZZ.toLowerCase().includes(IZ))) : CZ;
                            return (0, vZ.jsxs)("div", {
                              className: "DocsIconPicker",
                              children: [(0, vZ.jsx)("input", {
                                type: "text",
                                value: fZ,
                                "aria-label": "Icon name",
                                spellCheck: !1,
                                onChange: ZZ => {
                                  sZ(ZZ.target.value)
                                }
                              }), (0, vZ.jsx)("p", {
                                className: "DocsTextFieldHint",
                                children: "Pick one below, or type any item or block name."
                              }), (0, vZ.jsxs)("div", {
                                className: "DocsIconPickerTabs",
                                role: "tablist",
                                children: [
                                  ["bloxd", "fontAwesome"].map((ZZ => (0, vZ.jsx)("button", {
                                    type: "button",
                                    role: "tab",
                                    "aria-selected": yZ === ZZ,
                                    className: GZ()("DocsVariantChip", {
                                      Active: yZ === ZZ
                                    }),
                                    onClick: () => {
                                      rZ(ZZ)
                                    },
                                    children: "bloxd" === ZZ ? `Bloxd icons (${yG.b.length})` : `Font Awesome (${QZ.length})`
                                  }, ZZ))), (0, vZ.jsx)("input", {
                                    type: "search",
                                    value: NZ,
                                    placeholder: "Filter\u2026",
                                    "aria-label": "Filter icons",
                                    onChange: ZZ => {
                                      gZ(ZZ.target.value)
                                    }
                                  })
                                ]
                              }), (0, vZ.jsxs)("div", {
                                className: "DocsIconPickerGrid",
                                role: "tabpanel",
                                children: [KZ.map((ZZ => {
                                  const QZ = "bloxd" === yZ ? NG(pZ, ZZ) : null;
                                  return (0, vZ.jsx)("button", {
                                    type: "button",
                                    title: ZZ,
                                    "aria-label": ZZ,
                                    "aria-pressed": ZZ === fZ,
                                    className: GZ()("DocsIconPickerOption", {
                                      Active: ZZ === fZ
                                    }),
                                    onClick: () => {
                                      sZ(ZZ)
                                    },
                                    children: "fontAwesome" === yZ ? (0, vZ.jsx)(Ka.d, {
                                      name: ZZ
                                    }) : QZ ? (0, vZ.jsx)("img", {
                                      src: QZ,
                                      alt: ""
                                    }) : (0, vZ.jsx)(qZ, {
                                      name: "image"
                                    })
                                  }, ZZ)
                                })), 0 === KZ.length && (0, vZ.jsxs)("p", {
                                  className: "DocsTextFieldHint",
                                  children: ["No icons match \u201c", NZ, "\u201d."]
                                })]
                              })]
                            })
                          }

                          function zG(ZZ) {
                            let {
                              property: fZ,
                              value: QZ,
                              fontAwesomeIcons: aZ,
                              onChange: sZ
                            } = ZZ;
                            const {
                              field: GZ,
                              label: pZ
                            } = fZ, yZ = ZZ => "" !== ZZ || fZ.isRequired ? ZZ : void 0;
                            switch (GZ.kind) {
                              case "text":
                                return GZ.multiline ? (0, vZ.jsx)("textarea", {
                                  value: String(null !== QZ && void 0 !== QZ ? QZ : ""),
                                  rows: 2,
                                  "aria-label": pZ,
                                  onChange: ZZ => {
                                    sZ(ZZ.target.value)
                                  }
                                }) : (0, vZ.jsx)("input", {
                                  type: "text",
                                  value: String(null !== QZ && void 0 !== QZ ? QZ : ""),
                                  "aria-label": pZ,
                                  onChange: ZZ => {
                                    sZ(yZ(ZZ.target.value))
                                  }
                                });
                              case "size":
                                return (0, vZ.jsx)("input", {
                                  type: "text",
                                  value: String(null !== QZ && void 0 !== QZ ? QZ : ""),
                                  placeholder: fZ.defaultText,
                                  list: "DocsTextSizeSuggestions",
                                  "aria-label": pZ,
                                  spellCheck: !1,
                                  onChange: ZZ => {
                                    sZ(yZ(ZZ.target.value.trim()))
                                  }
                                });
                              case "colour":
                                return (0, vZ.jsx)(uG, {
                                  value: String(null !== QZ && void 0 !== QZ ? QZ : ""),
                                  label: pZ,
                                  onChange: ZZ => {
                                    sZ(yZ(ZZ))
                                  }
                                });
                              case "colours": {
                                const ZZ = Array.isArray(QZ) ? QZ : [],
                                  fZ = ZZ => {
                                    sZ(ZZ.length > 0 ? ZZ : void 0)
                                  };
                                return (0, vZ.jsxs)("div", {
                                  className: "DocsColourList",
                                  children: [ZZ.map(((QZ, aZ) => (0, vZ.jsxs)("span", {
                                    className: "DocsColourListRow",
                                    children: [(0, vZ.jsx)(uG, {
                                      value: QZ,
                                      label: `${pZ} ${aZ+1}`,
                                      onChange: QZ => {
                                        fZ(ZZ.map(((ZZ, fZ) => fZ === aZ ? QZ : ZZ)))
                                      }
                                    }), (0, vZ.jsx)("button", {
                                      type: "button",
                                      className: "DocsTextIconButton",
                                      "aria-label": `Remove colour ${aZ+1}`,
                                      onClick: () => {
                                        fZ(ZZ.filter(((ZZ, fZ) => fZ !== aZ)))
                                      },
                                      children: (0, vZ.jsx)(qZ, {
                                        name: "cross"
                                      })
                                    })]
                                  }, aZ))), (0, vZ.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextAddButton",
                                    onClick: () => {
                                      var QZ;
                                      fZ([...ZZ, null !== (QZ = ZZ.at(-1)) && void 0 !== QZ ? QZ : "#ffffff"])
                                    },
                                    children: [(0, vZ.jsx)(qZ, {
                                      name: "plus"
                                    }), 0 === ZZ.length ? "Add a colour" : "Add a colour to the gradient"]
                                  })]
                                })
                              }
                              case "fraction": {
                                var rZ;
                                const ZZ = "number" === typeof QZ ? QZ : Number(null !== (rZ = fZ.defaultText) && void 0 !== rZ ? rZ : 0);
                                return (0, vZ.jsxs)("span", {
                                  className: "DocsFractionInput",
                                  children: [(0, vZ.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: ZZ,
                                    "aria-label": pZ,
                                    onChange: ZZ => {
                                      sZ(Number(ZZ.target.value))
                                    }
                                  }), (0, vZ.jsx)("output", {
                                    children: ZZ.toFixed(2)
                                  })]
                                })
                              }
                              case "choice":
                                return (0, vZ.jsxs)("select", {
                                  value: String(null !== QZ && void 0 !== QZ ? QZ : ""),
                                  "aria-label": pZ,
                                  onChange: ZZ => {
                                    sZ(yZ(ZZ.target.value))
                                  },
                                  children: [!fZ.isRequired && (0, vZ.jsxs)("option", {
                                    value: "",
                                    children: ["Default (", fZ.defaultText, ")"]
                                  }), GZ.options.map((ZZ => (0, vZ.jsx)("option", {
                                    value: ZZ,
                                    children: ZZ
                                  }, ZZ)))]
                                });
                              case "icon":
                                return (0, vZ.jsx)(qG, {
                                  value: String(null !== QZ && void 0 !== QZ ? QZ : ""),
                                  fontAwesomeIcons: aZ,
                                  onChange: sZ
                                })
                            }
                          }

                          function hG(ZZ) {
                            let fZ;
                            try {
                              fZ = JSON.parse(ZZ)
                            } catch (QZ) {
                              return {
                                part: null,
                                error: `Not valid JSON yet: ${QZ.message}`
                              }
                            }
                            return lQ(fZ) ? {
                              part: fZ,
                              error: null
                            } : {
                              part: null,
                              error: "Not a part Bloxd draws: use a string or an object such as { entityName } or { translationKey }."
                            }
                          }

                          function oG(ZZ) {
                            let {
                              parts: fZ,
                              index: QZ,
                              fontAwesomeIcons: sZ,
                              onChange: GZ,
                              Zk: pZ,
                              onClose: yZ
                            } = ZZ;
                            const rZ = (0, aZ.useContext)(yQ),
                              gZ = (0, aZ.useRef)(null),
                              IZ = fZ[QZ],
                              CZ = iQ(IZ),
                              [KZ, uZ] = (0, aZ.useState)((() => JSON.stringify(IZ, null, 2))),
                              zZ = (0, aZ.useMemo)((() => "other" === CZ ? hG(KZ).error : null), [CZ, KZ]);
                            (0, aZ.useEffect)((() => {
                              var ZZ;
                              null === (ZZ = gZ.current) || void 0 === ZZ || ZZ.focus()
                            }), []);
                            const hZ = (0, vZ.jsx)("div", {
                              className: "DocsTextDialogOverlay",
                              onMouseDown: ZZ => {
                                ZZ.target === ZZ.currentTarget && yZ()
                              },
                              children: (0, vZ.jsxs)("div", {
                                ref: gZ,
                                className: "DocsTextDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": `Edit part ${QZ+1}: ${EQ[CZ]}`,
                                tabIndex: -1,
                                onKeyDown: ZZ => {
                                  "Escape" === ZZ.key ? (ZZ.stopPropagation(), yZ()) : "Tab" === ZZ.key && gZ.current && function(ZZ, fZ) {
                                    const QZ = Array.from(ZZ.querySelectorAll(aQ.c)),
                                      aZ = QZ[0],
                                      sZ = QZ.at(-1);
                                    if (!aZ || !sZ) return;
                                    const GZ = document.activeElement;
                                    !fZ.shiftKey || GZ !== aZ && GZ !== ZZ ? fZ.shiftKey || GZ !== sZ || (fZ.preventDefault(), aZ.focus()) : (fZ.preventDefault(), sZ.focus())
                                  }(gZ.current, ZZ)
                                },
                                children: [(0, vZ.jsxs)("header", {
                                  className: "DocsTextDialogHeader",
                                  children: [(0, vZ.jsxs)("div", {
                                    children: [(0, vZ.jsxs)("div", {
                                      className: "DocsTextDialogKind",
                                      children: ["Part ", QZ + 1]
                                    }), (0, vZ.jsx)("div", {
                                      className: "DocsTextDialogTitle",
                                      children: EQ[CZ]
                                    })]
                                  }), (0, vZ.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextIconButton",
                                    "aria-label": "Close",
                                    onClick: yZ,
                                    children: (0, vZ.jsx)(qZ, {
                                      name: "cross"
                                    })
                                  })]
                                }), (0, vZ.jsx)(IG, {
                                  parts: fZ,
                                  className: "DocsTextDialogPreview"
                                }), (0, vZ.jsx)("div", {
                                  className: "DocsTextDialogFields",
                                  children: "other" === CZ ? (0, vZ.jsxs)("label", {
                                    className: "DocsTextField",
                                    children: [(0, vZ.jsx)("span", {
                                      className: "DocsTextFieldLabel",
                                      children: "JSON"
                                    }), (0, vZ.jsx)("textarea", {
                                      className: "DocsTextJson",
                                      value: KZ,
                                      rows: 6,
                                      spellCheck: !1,
                                      onChange: ZZ => {
                                        uZ(ZZ.target.value);
                                        const fZ = hG(ZZ.target.value);
                                        null !== fZ.part && GZ(fZ.part)
                                      }
                                    }), zZ && (0, vZ.jsx)("span", {
                                      className: "DocsTextFieldError",
                                      children: zZ
                                    })]
                                  }) : PQ[CZ].map((ZZ => {
                                    const fZ = kQ(IZ, ZZ.path),
                                      QZ = ZZ.isRequired ? JSON.stringify(DQ(IZ, ZZ.path)) === JSON.stringify(IZ) : void 0 === fZ;
                                    return (0, vZ.jsxs)("div", {
                                      className: "DocsTextField",
                                      children: [(0, vZ.jsxs)("div", {
                                        className: "DocsTextFieldLabel",
                                        children: [(0, vZ.jsx)("span", {
                                          children: ZZ.label
                                        }), (0, vZ.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextResetButton",
                                          disabled: QZ,
                                          "aria-label": `Reset ${ZZ.label.toLowerCase()} to default`,
                                          onClick: () => {
                                            GZ(DQ(IZ, ZZ.path))
                                          },
                                          children: [(0, vZ.jsx)(qZ, {
                                            name: "replay"
                                          }), "Reset"]
                                        })]
                                      }), (0, vZ.jsx)(zG, {
                                        property: ZZ,
                                        value: fZ,
                                        fontAwesomeIcons: sZ,
                                        onChange: fZ => {
                                          GZ(VQ(IZ, ZZ.path, fZ))
                                        }
                                      }), !ZZ.isRequired && (0, vZ.jsxs)("span", {
                                        className: "DocsTextFieldHint",
                                        children: ["Default: ", ZZ.defaultText]
                                      })]
                                    }, ZZ.path.join("."))
                                  }))
                                }), (0, vZ.jsxs)("footer", {
                                  className: "DocsTextDialogFooter",
                                  children: [(0, vZ.jsxs)("button", {
                                    type: "button",
                                    className: "DocsTextRemoveButton",
                                    onClick: pZ,
                                    children: [(0, vZ.jsx)(qZ, {
                                      name: "trash"
                                    }), "Remove part"]
                                  }), (0, vZ.jsx)("button", {
                                    type: "button",
                                    className: "DocsTextDoneButton",
                                    onClick: yZ,
                                    children: "Done"
                                  })]
                                }), (0, vZ.jsx)("datalist", {
                                  id: "DocsTextSizeSuggestions",
                                  children: CG.map((ZZ => (0, vZ.jsx)("option", {
                                    value: ZZ
                                  }, ZZ)))
                                })]
                              })
                            });
                            return rZ ? (0, NZ.createPortal)(hZ, rZ) : hZ
                          }
                          const nG = [{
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
                            JG = Object.keys(tQ);

                          function cG(ZZ) {
                            let {
                              fontAwesomeIcons: fZ
                            } = ZZ;
                            const [QZ, sZ] = (0, aZ.useState)(nG[0].parts), [pZ, yZ] = (0, aZ.useState)((() => TQ(nG[0].parts))), [rZ, NZ] = (0, aZ.useState)(null), [gZ, IZ] = (0, aZ.useState)(!1), [CZ, KZ] = (0, aZ.useState)(null), [uZ, zZ] = (0, aZ.useState)(!1), [hZ, oZ] = (0, aZ.useState)(null), nZ = (0, aZ.useRef)(null), JZ = TQ(QZ);
                            (0, aZ.useLayoutEffect)((() => {
                              var ZZ;
                              if (!hZ) return;
                              const fZ = ZZ => {
                                  var fZ;
                                  return null === (fZ = nZ.current) || void 0 === fZ ? void 0 : fZ.querySelector(`[data-focus-key="${ZZ}"]`)
                                },
                                QZ = fZ(hZ.key);
                              null === (ZZ = QZ && !QZ.disabled ? QZ : fZ(hZ.fallback)) || void 0 === ZZ || ZZ.focus(), oZ(null)
                            }), [hZ]);
                            const cZ = ZZ => {
                                sZ(ZZ), yZ(TQ(ZZ)), NZ(null)
                              },
                              bZ = ZZ => {
                                cZ(QZ.filter(((fZ, QZ) => QZ !== ZZ))), oZ({
                                  key: `edit-${Math.min(ZZ,QZ.length-2)}`,
                                  fallback: "add"
                                })
                              },
                              AZ = (ZZ, fZ) => {
                                const aZ = [...QZ],
                                  [sZ] = aZ.splice(ZZ, 1);
                                aZ.splice(ZZ + fZ, 0, sZ), cZ(aZ);
                                oZ({
                                  key: `${fZ<0?"up":"down"}-${ZZ+fZ}`,
                                  fallback: `edit-${ZZ+fZ}`
                                })
                              };
                            return (0, vZ.jsxs)("section", {
                              ref: nZ,
                              className: "DocsPlayground DocsTextEditor",
                              "aria-label": "Styled text editor",
                              children: [(0, vZ.jsx)("header", {
                                className: "DocsPlaygroundHeader",
                                children: (0, vZ.jsxs)("div", {
                                  children: [(0, vZ.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Styled text editor"
                                  }), (0, vZ.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Add parts, click one to style it, and copy the code. The preview draws it as the game does."
                                  })]
                                })
                              }), (0, vZ.jsx)("div", {
                                className: "DocsPlaygroundPresets",
                                children: nG.map((ZZ => (0, vZ.jsx)("button", {
                                  type: "button",
                                  className: GZ()("DocsVariantChip", {
                                    Active: JZ === TQ(ZZ.parts)
                                  }),
                                  onClick: () => {
                                    cZ(ZZ.parts)
                                  },
                                  children: ZZ.label
                                }, ZZ.label)))
                              }), (0, vZ.jsx)(IG, {
                                parts: QZ,
                                className: "DocsTextEditorPreview"
                              }), (0, vZ.jsxs)("div", {
                                className: "DocsTextEditorBody",
                                children: [(0, vZ.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, vZ.jsx)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: "Parts"
                                  }), (0, vZ.jsxs)("ol", {
                                    className: "DocsTextParts",
                                    children: [QZ.map(((ZZ, fZ) => {
                                      const aZ = iQ(ZZ);
                                      return (0, vZ.jsxs)("li", {
                                        className: "DocsTextPart",
                                        children: [(0, vZ.jsxs)("button", {
                                          type: "button",
                                          className: "DocsTextPartMain",
                                          "data-focus-key": `edit-${fZ}`,
                                          "aria-label": `Edit part ${fZ+1}, ${EQ[aZ]}`,
                                          onClick: () => {
                                            KZ(fZ)
                                          },
                                          children: [(0, vZ.jsx)("span", {
                                            className: "DocsTextPartKind",
                                            children: EQ[aZ]
                                          }), (0, vZ.jsx)(IG, {
                                            parts: [ZZ],
                                            className: "DocsTextPartPreview"
                                          }), "text" !== aZ && (0, vZ.jsx)("code", {
                                            className: "DocsTextPartName",
                                            children: YQ(ZZ)
                                          })]
                                        }), (0, vZ.jsxs)("span", {
                                          className: "DocsTextPartActions",
                                          children: [(0, vZ.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${fZ+1} up`,
                                            "data-focus-key": `up-${fZ}`,
                                            disabled: 0 === fZ,
                                            onClick: () => {
                                              AZ(fZ, -1)
                                            },
                                            children: (0, vZ.jsx)(qZ, {
                                              name: "chevron-up"
                                            })
                                          }), (0, vZ.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Move part ${fZ+1} down`,
                                            "data-focus-key": `down-${fZ}`,
                                            disabled: fZ === QZ.length - 1,
                                            onClick: () => {
                                              AZ(fZ, 1)
                                            },
                                            children: (0, vZ.jsx)(qZ, {
                                              name: "chevron-down"
                                            })
                                          }), (0, vZ.jsx)("button", {
                                            type: "button",
                                            className: "DocsTextIconButton",
                                            "aria-label": `Remove part ${fZ+1}`,
                                            onClick: () => {
                                              bZ(fZ)
                                            },
                                            children: (0, vZ.jsx)(qZ, {
                                              name: "cross"
                                            })
                                          })]
                                        })]
                                      }, fZ)
                                    })), 0 === QZ.length && (0, vZ.jsx)("li", {
                                      className: "DocsTextPartsEmpty",
                                      children: "No parts yet. Add one below."
                                    })]
                                  }), (0, vZ.jsxs)("div", {
                                    className: "DocsTextAddPart",
                                    onKeyDown: ZZ => {
                                      "Escape" === ZZ.key && uZ && (ZZ.stopPropagation(), zZ(!1), oZ({
                                        key: "add",
                                        fallback: "add"
                                      }))
                                    },
                                    children: [(0, vZ.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextAddPartButton",
                                      "data-focus-key": "add",
                                      "aria-expanded": uZ,
                                      "aria-controls": "DocsTextAddPartMenu",
                                      onClick: () => {
                                        zZ(!uZ)
                                      },
                                      children: [(0, vZ.jsx)(qZ, {
                                        name: "plus"
                                      }), "Add a part", (0, vZ.jsx)(qZ, {
                                        name: uZ ? "chevron-up" : "chevron-down"
                                      })]
                                    }), uZ && (0, vZ.jsx)("ul", {
                                      id: "DocsTextAddPartMenu",
                                      className: "DocsTextAddPartMenu",
                                      children: JG.map((ZZ => (0, vZ.jsx)("li", {
                                        children: (0, vZ.jsx)("button", {
                                          type: "button",
                                          onClick: () => {
                                            (ZZ => {
                                              cZ([...QZ, tQ[ZZ]]), zZ(!1), KZ(QZ.length)
                                            })(ZZ)
                                          },
                                          children: EQ[ZZ]
                                        })
                                      }, ZZ)))
                                    })]
                                  })]
                                }), (0, vZ.jsxs)("div", {
                                  className: "DocsTextEditorPanel",
                                  children: [(0, vZ.jsxs)("div", {
                                    className: "DocsTextEditorPanelTitle",
                                    children: ["Code", (0, vZ.jsxs)("button", {
                                      type: "button",
                                      className: "DocsTextEditCodeButton",
                                      "aria-pressed": gZ,
                                      onClick: () => {
                                        IZ(!gZ)
                                      },
                                      children: [(0, vZ.jsx)(qZ, {
                                        name: gZ ? "check" : "pencil"
                                      }), gZ ? "Done" : "Edit"]
                                    })]
                                  }), gZ ? (0, vZ.jsxs)(vZ.Fragment, {
                                    children: [(0, vZ.jsx)("textarea", {
                                      className: "DocsPlaygroundInput",
                                      value: pZ,
                                      spellCheck: !1,
                                      "aria-label": "Styled text as code",
                                      onChange: ZZ => {
                                        yZ(ZZ.target.value);
                                        const fZ = xQ(ZZ.target.value);
                                        NZ(fZ.error), fZ.parts && sZ(fZ.parts)
                                      }
                                    }), rZ && (0, vZ.jsx)("p", {
                                      className: "DocsPlaygroundError",
                                      children: rZ
                                    })]
                                  }) : (0, vZ.jsx)(XZ, {
                                    lang: "js",
                                    code: `api.sendMessage(playerId, ${JZ})`
                                  })]
                                })]
                              }), null !== CZ && CZ < QZ.length && (0, vZ.jsx)(oG, {
                                parts: QZ,
                                index: CZ,
                                fontAwesomeIcons: fZ,
                                onChange: ZZ => {
                                  ((ZZ, fZ) => {
                                    cZ(QZ.map(((QZ, aZ) => aZ === ZZ ? fZ : QZ)))
                                  })(CZ, ZZ)
                                },
                                Zk: () => {
                                  bZ(CZ), KZ(null)
                                },
                                onClose: () => {
                                  KZ(null), oZ({
                                    key: `edit-${CZ}`,
                                    fallback: "add"
                                  })
                                }
                              })]
                            })
                          }
                          var bG = QZ(8434),
                            AG = QZ(8413),
                            WG = QZ(8425),
                            SG = QZ(8443),
                            LG = QZ(7242);
                          const eG = 40,
                            MG = 800,
                            XG = 150,
                            dG = 8e3,
                            EG = 2e3;

                          function tG(ZZ, fZ) {
                            return 12 * Math.log2(fZ / ZZ)
                          }

                          function iG(ZZ, fZ) {
                            return Math.round(ZZ * 2 ** (fZ / 12) * 10) / 10
                          }

                          function HG(ZZ) {
                            return `${ZZ} ms`
                          }

                          function PG(ZZ) {
                            return `${ZZ} st`
                          }
                          const UG = [{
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

                          function kG(ZZ) {
                            let {
                              synth: fZ,
                              onChange: QZ
                            } = ZZ;
                            const aZ = (0, bG.k)(fZ);
                            return (0, vZ.jsxs)("div", {
                              className: "DocsVoiceControls",
                              children: [(0, vZ.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, vZ.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Voice"
                                }), (0, vZ.jsxs)("div", {
                                  className: "DocsControl",
                                  children: [(0, vZ.jsx)("div", {
                                    className: "DocsControlLabel",
                                    children: (0, vZ.jsx)("span", {
                                      children: "Tone"
                                    })
                                  }), (0, vZ.jsx)("div", {
                                    className: "DocsVoiceWaveforms",
                                    children: bG.g.map((ZZ => (0, vZ.jsx)("button", {
                                      type: "button",
                                      className: GZ()("DocsVariantChip", {
                                        Active: fZ.waveform === ZZ
                                      }),
                                      "aria-pressed": fZ.waveform === ZZ,
                                      onClick: () => {
                                        QZ({
                                          waveform: ZZ
                                        })
                                      },
                                      children: ZZ
                                    }, ZZ)))
                                  })]
                                }), (0, vZ.jsx)(xs, {
                                  label: "Pitch",
                                  min: 0,
                                  max: tG(eG, MG),
                                  step: .1,
                                  value: tG(eG, fZ.pitchHz),
                                  format: () => `${fZ.pitchHz} Hz`,
                                  onChange: ZZ => {
                                    QZ({
                                      pitchHz: iG(eG, ZZ)
                                    })
                                  }
                                }), (0, vZ.jsx)(xs, {
                                  label: "Time per syllable",
                                  min: 25,
                                  max: 200,
                                  step: 1,
                                  value: fZ.syllableMs,
                                  format: HG,
                                  onChange: ZZ => {
                                    QZ({
                                      syllableMs: ZZ
                                    })
                                  }
                                }), (0, vZ.jsx)(xs, {
                                  label: "Volume",
                                  min: 0,
                                  max: 2,
                                  step: .05,
                                  value: fZ.volume,
                                  onChange: ZZ => {
                                    QZ({
                                      volume: ZZ
                                    })
                                  }
                                })]
                              }), (0, vZ.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, vZ.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Each blip"
                                }), (0, vZ.jsx)(xs, {
                                  label: "Length",
                                  min: 10,
                                  max: 300,
                                  step: 1,
                                  value: fZ.durationMs,
                                  format: HG,
                                  onChange: ZZ => {
                                    QZ({
                                      durationMs: ZZ
                                    })
                                  }
                                }), (0, vZ.jsx)(xs, {
                                  label: "Fade in",
                                  min: 0,
                                  max: aZ.durationMs,
                                  step: 1,
                                  value: aZ.attackMs,
                                  format: HG,
                                  onChange: ZZ => {
                                    QZ({
                                      attackMs: ZZ
                                    })
                                  }
                                }), (0, vZ.jsx)(xs, {
                                  label: "Fade out",
                                  min: 0,
                                  max: aZ.durationMs - aZ.attackMs,
                                  step: 1,
                                  value: aZ.releaseMs,
                                  format: HG,
                                  onChange: ZZ => {
                                    QZ({
                                      releaseMs: ZZ
                                    })
                                  }
                                }), (0, vZ.jsx)(xs, {
                                  label: "Glide",
                                  min: -12,
                                  max: 12,
                                  step: .1,
                                  value: fZ.glideSemitones,
                                  format: PG,
                                  onChange: ZZ => {
                                    QZ({
                                      glideSemitones: ZZ
                                    })
                                  }
                                }), (0, vZ.jsxs)("label", {
                                  className: "DocsVoiceToggle",
                                  children: [(0, vZ.jsx)(LG.c, {
                                    checked: null !== fZ.lowpassHz,
                                    onChange: ZZ => {
                                      QZ({
                                        lowpassHz: ZZ.target.checked ? EG : null
                                      })
                                    }
                                  }), (0, vZ.jsx)("span", {
                                    children: "Muffle with a filter"
                                  })]
                                }), null !== fZ.lowpassHz && (0, vZ.jsx)(xs, {
                                  label: "Filter",
                                  min: 0,
                                  max: tG(XG, dG),
                                  step: .1,
                                  value: tG(XG, fZ.lowpassHz),
                                  format: () => `${fZ.lowpassHz} Hz`,
                                  onChange: ZZ => {
                                    QZ({
                                      lowpassHz: iG(XG, ZZ)
                                    })
                                  }
                                })]
                              }), (0, vZ.jsxs)("div", {
                                className: "DocsVoiceGroup",
                                children: [(0, vZ.jsx)("div", {
                                  className: "DocsVoiceGroupTitle",
                                  children: "Intonation"
                                }), UG.map((ZZ => {
                                  let {
                                    key: aZ,
                                    label: sZ,
                                    max: GZ
                                  } = ZZ;
                                  return (0, vZ.jsx)(xs, {
                                    label: sZ,
                                    min: 0,
                                    max: GZ,
                                    step: .1,
                                    value: fZ.intonation[aZ],
                                    format: PG,
                                    onChange: ZZ => {
                                      QZ({
                                        intonation: {
                                          ...fZ.intonation,
                                          [aZ]: ZZ
                                        }
                                      })
                                    }
                                  }, aZ)
                                }))]
                              })]
                            })
                          }
                          const VG = Object.keys(bG.j),
                            DG = ["Welcome, traveller. The road ahead is long.", "Have you seen my lost sheep anywhere?", "Watch out, the bridge is about to collapse!"];

                          function YG(ZZ) {
                            var fZ;
                            const QZ = JSON.stringify((0, bG.k)(ZZ));
                            return null !== (fZ = VG.find((ZZ => JSON.stringify((0, bG.k)(bG.j[ZZ])) === QZ))) && void 0 !== fZ ? fZ : null
                          }

                          function OG(ZZ) {
                            let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
                            if ("object" !== typeof ZZ || null === ZZ) return JSON.stringify(ZZ);
                            return `{\n${Object.entries(ZZ).map((ZZ=>{let[QZ,aZ]=ZZ;return`${fZ}    ${QZ}: ${OG(aZ,`${fZ}    `)},`})).join("\n")}\n${fZ}}`
                          }

                          function FG(ZZ, fZ, QZ) {
                            const aZ = YG(ZZ),
                              sZ = [`    line: ${JSON.stringify(fZ)},`];
                            return QZ && sZ.push(`    speakerName: ${JSON.stringify(QZ)},`), sZ.push("    voice,"), `const voice = ${aZ?JSON.stringify(aZ):OG((0,bG.k)(ZZ))}\n\napi.setClientOption(playerId, "dialogue", {\n${sZ.join("\n")}\n})`
                          }
                          const TG = 400,
                            RG = 90;
                          let mG = null;

                          function lG(ZZ, fZ, QZ) {
                            return mG ??= new AudioContext, mG.resume(), (0, SG.d)(mG, mG.destination, ZZ, fZ, QZ, (() => {}))
                          }

                          function xG() {
                            const [ZZ, fZ] = (0, aZ.useState)(bG.j.regular), [QZ, sZ] = (0, aZ.useState)(DG[0]), [pZ, yZ] = (0, aZ.useState)("Innkeeper"), [rZ, NZ] = (0, aZ.useState)(0), gZ = as((ZZ => ZZ.volume)), IZ = (0, aZ.useRef)(null), CZ = (0, aZ.useRef)(0), KZ = (0, aZ.useRef)(0), uZ = () => {
                              var ZZ;
                              null === (ZZ = IZ.current) || void 0 === ZZ || ZZ.call(IZ), IZ.current = null
                            };
                            (0, aZ.useEffect)((() => () => {
                              var ZZ;
                              null === (ZZ = IZ.current) || void 0 === ZZ || ZZ.call(IZ), window.clearTimeout(CZ.current)
                            }), []);
                            const zZ = (0, aZ.useMemo)((() => ({
                                line: QZ,
                                speakerName: pZ || void 0,
                                voice: ZZ
                              })), [QZ, pZ, ZZ]),
                              hZ = (0, aZ.useRef)(zZ);
                            hZ.current = zZ;
                            const nZ = YG(ZZ),
                              JZ = ZZ => {
                                window.clearTimeout(CZ.current), uZ();
                                const {
                                  plan: fZ,
                                  synth: QZ
                                } = (0, WG.h)(ZZ);
                                QZ && (IZ.current = lG(QZ, fZ.blips, gZ)), NZ((ZZ => ZZ + 1))
                              },
                              cZ = FG(ZZ, QZ, pZ);
                            return (0, vZ.jsxs)("section", {
                              className: "DocsPlayground DocsVoicePlayground",
                              "aria-label": "Voice playground",
                              children: [(0, vZ.jsxs)("header", {
                                className: "DocsPlaygroundHeader",
                                children: [(0, vZ.jsxs)("div", {
                                  children: [(0, vZ.jsx)("div", {
                                    className: "DocsPlaygroundTitle",
                                    children: "Try it: voices"
                                  }), (0, vZ.jsx)("div", {
                                    className: "DocsPlaygroundHint",
                                    children: "Start from a preset and change it to suit your character. The line replays as you go."
                                  })]
                                }), (0, vZ.jsx)(oZ, {
                                  text: cZ,
                                  label: "Copy code"
                                })]
                              }), (0, vZ.jsxs)("div", {
                                className: "DocsPlaygroundPresets",
                                children: [VG.map((ZZ => (0, vZ.jsx)("button", {
                                  type: "button",
                                  className: GZ()("DocsVariantChip", {
                                    Active: nZ === ZZ
                                  }),
                                  "aria-pressed": nZ === ZZ,
                                  onClick: () => {
                                    (ZZ => {
                                      const QZ = bG.j[ZZ];
                                      fZ(QZ), JZ({
                                        ...zZ,
                                        voice: QZ
                                      })
                                    })(ZZ)
                                  },
                                  children: ZZ
                                }, ZZ))), !nZ && (0, vZ.jsx)("span", {
                                  className: "DocsVariantChip Active DocsVoiceCustomChip",
                                  children: "custom"
                                })]
                              }), (0, vZ.jsxs)("div", {
                                className: "DocsVoiceBody",
                                children: [(0, vZ.jsxs)("div", {
                                  className: "DocsVoiceScene",
                                  children: [(0, vZ.jsx)("div", {
                                    className: "DocsVoiceStage",
                                    children: (0, vZ.jsx)(AG.c, {
                                      display: zZ
                                    }, rZ)
                                  }), (0, vZ.jsxs)("form", {
                                    className: "DocsVoiceLineRow",
                                    onSubmit: ZZ => {
                                      ZZ.preventDefault(), JZ(zZ)
                                    },
                                    children: [(0, vZ.jsx)("input", {
                                      value: QZ,
                                      "aria-label": "Line",
                                      placeholder: "Type a line to hear it",
                                      onChange: ZZ => {
                                        sZ(ZZ.target.value)
                                      }
                                    }), (0, vZ.jsxs)("button", {
                                      type: "submit",
                                      className: "DocsVoiceSpeakButton",
                                      children: [(0, vZ.jsx)(qZ, {
                                        name: "play"
                                      }), (0, vZ.jsx)("span", {
                                        children: "Speak"
                                      })]
                                    })]
                                  }), (0, vZ.jsx)("div", {
                                    className: "DocsVoiceSamples",
                                    children: DG.map((ZZ => (0, vZ.jsx)("button", {
                                      type: "button",
                                      className: GZ()("DocsVariantChip", {
                                        Active: QZ === ZZ
                                      }),
                                      onClick: () => {
                                        var fZ;
                                        sZ(fZ = ZZ), JZ({
                                          ...zZ,
                                          line: fZ
                                        })
                                      },
                                      children: ZZ
                                    }, ZZ)))
                                  }), (0, vZ.jsxs)("label", {
                                    className: "DocsVoiceSpeaker",
                                    children: [(0, vZ.jsx)("span", {
                                      children: "Speaker"
                                    }), (0, vZ.jsx)("input", {
                                      value: pZ,
                                      placeholder: "No name",
                                      onChange: ZZ => {
                                        yZ(ZZ.target.value)
                                      }
                                    })]
                                  })]
                                }), (0, vZ.jsx)(kG, {
                                  synth: ZZ,
                                  onChange: QZ => {
                                    const aZ = {
                                      ...ZZ,
                                      ...QZ
                                    };
                                    fZ(aZ);
                                    const sZ = {
                                        ...zZ,
                                        voice: aZ
                                      },
                                      GZ = performance.now();
                                    if (GZ - KZ.current >= RG) {
                                      KZ.current = GZ, uZ();
                                      const ZZ = (0, WG.h)(sZ).plan.blips[0];
                                      ZZ && (IZ.current = lG((0, bG.k)(aZ), [{
                                        ...ZZ,
                                        atMs: 0
                                      }], gZ))
                                    }
                                    window.clearTimeout(CZ.current), CZ.current = window.setTimeout((() => {
                                      JZ(hZ.current)
                                    }), TG)
                                  }
                                })]
                              }), (0, vZ.jsx)(XZ, {
                                code: cZ,
                                lang: "ts"
                              })]
                            })
                          }
                          var wG = QZ(8460);
                          const jG = /(`{1,2})\s*(.+?)\s*\1(?!`)/g,
                            BG = String.raw`(?:async\s+)?(?:function\b|\(|[A-Za-z_$][\w$]*\s*=>)`,
                            Zp = [
                              [new RegExp(String.raw`([A-Za-z_$][\w$]*)\s*(?:=(?![=>])|:)\s*${BG}`, "g"), wG.o],
                              [/\bfunction\s+([A-Za-z_$][\w$]*)\s*\(/g],
                              [/([A-Za-z_$][\w$]*)\s*\([^()]*\)\s*\{/g, wG.o]
                            ];

                          function fp(ZZ) {
                            return `${ZZ.pageId}#${ZZ.anchor}`
                          }
                          let Qp, ap, sp;

                          function Gp(ZZ) {
                            const fZ = (0, dZ.k)(ZZ),
                              QZ = new Set;
                            for (const [, , aZ] of fZ.matchAll(dZ.g)) {
                              const ZZ = aZ.startsWith("#") ? Xf(aZ) : null,
                                fZ = ZZ ? fp({
                                  pageId: ZZ.page.id,
                                  anchor: ZZ.anchor
                                }) : null;
                              null !== fZ && (Qp || (Qp = new Set(Af.flatMap((ZZ => uf(ZZ.layout) ? ef(ZZ).sections.map((fZ => fp({
                                pageId: ZZ.id,
                                anchor: fZ.heading.anchor
                              }))) : [])))), Qp).has(fZ) && QZ.add(fZ)
                            }
                            for (const [, , aZ] of fZ.matchAll(jG)) {
                              const ZZ = QQ(aZ);
                              ZZ && QZ.add(fp(ZZ))
                            }
                            return QZ
                          }

                          function pp(ZZ, fZ) {
                            const QZ = new Set,
                              aZ = function(ZZ) {
                                return ZZ.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "").replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, '""')
                              }(ZZ);
                            for (const [, sZ] of aZ.matchAll(/\bapi\.([A-Za-z_$][\w$]*)/g)) QZ.add(sZ);
                            for (const [sZ, GZ] of Zp)
                              for (const [, ZZ] of(0, wG.h)(aZ, sZ, GZ)) fZ.has(ZZ) && QZ.add(ZZ);
                            return QZ
                          }

                          function yp(ZZ, fZ, QZ, aZ) {
                            const sZ = ZZ.get(fZ);
                            sZ ? !aZ && sZ.some((ZZ => ZZ.pageId === QZ.pageId)) || sZ.push(QZ) : ZZ.set(fZ, [QZ])
                          }
                          const rp = /^[A-Za-z_$][\w$]*$/;

                          function Np(ZZ) {
                            return rp.test(ZZ.name) ? ZZ.name : "options"
                          }

                          function gp(ZZ, fZ) {
                            const QZ = ZZ.params.map(Np).join(", ");
                            return fZ ? `${ZZ.name} = (${QZ}) => {\n\t\n}` : `api.${ZZ.name}(${QZ})`
                          }

                          function Ip(ZZ) {
                            let {
                              method: fZ,
                              isCallback: QZ
                            } = ZZ;
                            return (0, vZ.jsxs)("div", {
                              className: "DocsSignature",
                              children: [(0, vZ.jsxs)("span", {
                                className: "DocsSignatureCode",
                                children: [QZ ? (0, vZ.jsxs)(vZ.Fragment, {
                                  children: [(0, vZ.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: fZ.name
                                  }), (0, vZ.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: " = ("
                                  })]
                                }) : (0, vZ.jsxs)(vZ.Fragment, {
                                  children: [(0, vZ.jsx)("span", {
                                    className: "DocsSignatureObject",
                                    children: "api."
                                  }), (0, vZ.jsx)("span", {
                                    className: "DocsSignatureName",
                                    children: fZ.name
                                  }), (0, vZ.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: "("
                                  })]
                                }), fZ.params.map(((ZZ, QZ) => (0, vZ.jsxs)(aZ.Fragment, {
                                  children: [QZ > 0 && (0, vZ.jsx)("span", {
                                    className: "DocsTypePunctuation",
                                    children: ", "
                                  }), (0, vZ.jsx)("a", {
                                    className: "DocsSignatureParam",
                                    href: `#${fZ.name}-${Np(ZZ)}`,
                                    children: ZZ.name
                                  })]
                                }, ZZ.name))), (0, vZ.jsx)("span", {
                                  className: "DocsTypePunctuation",
                                  children: QZ ? ") => " : ")"
                                }), QZ && !fZ.returns && (0, vZ.jsx)("span", {
                                  className: "DocsTypeKeyword",
                                  children: "void"
                                })]
                              }), fZ.returns && fZ.returns.type && (0, vZ.jsxs)("span", {
                                className: "DocsSignatureReturns",
                                children: [!QZ && (0, vZ.jsx)("span", {
                                  className: "DocsSignatureArrow",
                                  children: "\u2192"
                                }), (0, vZ.jsx)(hQ, {
                                  type: fZ.returns.type
                                })]
                              })]
                            })
                          }

                          function Cp(ZZ) {
                            let {
                              title: fZ,
                              references: QZ
                            } = ZZ;
                            const sZ = (0, aZ.useContext)(GQ);
                            return (0, vZ.jsxs)("div", {
                              className: "DocsCardReferences",
                              children: [(0, vZ.jsx)("span", {
                                className: "DocsCardReferencesTitle",
                                children: fZ
                              }), QZ.map((ZZ => (0, vZ.jsx)(pZ.b, {
                                to: Ef(sZ, Sf(ZZ.pageId), ZZ.anchor),
                                children: ZZ.label
                              }, `${ZZ.pageId}#${ZZ.anchor}`)))]
                            })
                          }

                          function Kp(ZZ) {
                            var fZ, QZ;
                            let {
                              pageId: aZ,
                              anchor: sZ
                            } = ZZ;
                            const GZ = fp({
                                pageId: aZ,
                                anchor: sZ
                              }),
                              pZ = null !== (fZ = function() {
                                if (!sp) {
                                  sp = new Map;
                                  const aZ = new Set(Af.filter((ZZ => "callbacks" === ZZ.layout)).flatMap((ZZ => ef(ZZ).sections.map((ZZ => ZZ.heading.text)))));
                                  for (const sZ of Af)
                                    if (("article" === sZ.layout || "snippets" === sZ.layout) && "codeApi" === sZ.section)
                                      for (const GZ of (0, dZ.w)(ef(sZ)))
                                        for (const {
                                            code: pZ
                                          }
                                          of(0, dZ.m)(GZ.blocks))
                                          for (const yZ of pp(pZ, aZ)) {
                                            const aZ = fQ().get(yZ);
                                            if (aZ) {
                                              var ZZ, fZ, QZ;
                                              const pZ = {
                                                pageId: sZ.id,
                                                anchor: null !== (ZZ = null === (fZ = GZ.heading) || void 0 === fZ ? void 0 : fZ.anchor) && void 0 !== ZZ ? ZZ : "",
                                                label: null !== (QZ = sZ.navTitle) && void 0 !== QZ ? QZ : sZ.title
                                              };
                                              yp(sp, fp(aZ), pZ, !1)
                                            }
                                          }
                                }
                                return sp
                              }().get(GZ)) && void 0 !== fZ ? fZ : [],
                              yZ = null !== (QZ = function() {
                                if (!ap) {
                                  ap = new Map;
                                  const ZZ = Sf("changelog");
                                  for (const fZ of ef(ZZ).sections) {
                                    const QZ = new Set(fZ.blocks.flatMap((ZZ => [...Gp(ZZ)])));
                                    for (const aZ of QZ) {
                                      const QZ = {
                                        pageId: ZZ.id,
                                        anchor: fZ.heading.anchor,
                                        label: fZ.heading.text
                                      };
                                      yp(ap, aZ, QZ, !0)
                                    }
                                  }
                                }
                                return ap
                              }().get(GZ)) && void 0 !== QZ ? QZ : [];
                            return 0 === pZ.length && 0 === yZ.length ? null : (0, vZ.jsxs)("footer", {
                              className: "DocsCardFooter",
                              children: [pZ.length > 0 && (0, vZ.jsx)(Cp, {
                                title: "Used in",
                                references: pZ
                              }), yZ.length > 0 && (0, vZ.jsx)(Cp, {
                                title: "Changelog",
                                references: yZ
                              })]
                            })
                          }

                          function vp(ZZ) {
                            let {
                              method: fZ,
                              pageId: QZ,
                              anchor: aZ,
                              isCallback: sZ
                            } = ZZ;
                            const GZ = sZ ? void 0 : wf().get(fZ.name),
                              pZ = fZ.description.length > 0 || null === GZ || void 0 === GZ || !GZ.description ? fZ.description : (0, dZ.A)(GZ.description);
                            return (0, vZ.jsxs)("article", {
                              className: "DocsCard DocsMethodCard",
                              children: [(0, vZ.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, vZ.jsx)(Qa, {
                                  level: 2,
                                  text: fZ.name,
                                  anchor: aZ,
                                  className: "DocsCardTitle"
                                }), (0, vZ.jsx)(oZ, {
                                  text: gp(fZ, sZ),
                                  label: sZ ? "Copy handler" : "Copy call",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, vZ.jsx)(Ip, {
                                method: fZ,
                                isCallback: sZ
                              }), GZ && null !== GZ.deprecation && (0, vZ.jsxs)("aside", {
                                className: "DocsCallout warning DocsDeprecation",
                                children: [(0, vZ.jsx)("strong", {
                                  children: "Deprecated"
                                }), GZ.deprecation && (0, vZ.jsxs)(vZ.Fragment, {
                                  children: [": ", (0, vZ.jsx)(uQ, {
                                    text: (yZ = GZ.deprecation, (0, wG.s)(yZ, /[a-z][\w$]*[A-Z][\w$]*\b/g, (0, wG.k)("`\\w"), (ZZ => {
                                      let [fZ] = ZZ;
                                      return fQ().has(fZ) ? `\`${fZ}\`` : fZ
                                    })))
                                  })]
                                })]
                              }), pZ.length > 0 && (0, vZ.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, vZ.jsx)(pa, {
                                  blocks: pZ
                                })
                              }), fZ.params.length > 0 && (0, vZ.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, vZ.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Parameters"
                                }), (0, vZ.jsx)("dl", {
                                  className: "DocsParamList",
                                  children: fZ.params.map((ZZ => (0, vZ.jsxs)("div", {
                                    id: `${fZ.name}-${Np(ZZ)}`,
                                    className: "DocsParam",
                                    children: [(0, vZ.jsxs)("dt", {
                                      children: [(0, vZ.jsx)("code", {
                                        className: "DocsParamName",
                                        children: ZZ.name
                                      }), (0, vZ.jsx)(hQ, {
                                        type: ZZ.type
                                      })]
                                    }), ZZ.description && (0, vZ.jsx)("dd", {
                                      children: (0, vZ.jsx)(uQ, {
                                        text: ZZ.description
                                      })
                                    })]
                                  }, ZZ.name)))
                                })]
                              }), fZ.returns && (fZ.returns.type || fZ.returns.description.length > 0) && (0, vZ.jsxs)("section", {
                                className: "DocsCardPart",
                                children: [(0, vZ.jsx)("h3", {
                                  className: "DocsCardPartTitle",
                                  children: "Returns"
                                }), (0, vZ.jsxs)("div", {
                                  className: "DocsReturns",
                                  children: [fZ.returns.type && (0, vZ.jsx)(hQ, {
                                    type: fZ.returns.type
                                  }), fZ.returns.description.length > 0 && (0, vZ.jsx)("div", {
                                    className: "DocsProse",
                                    children: (0, vZ.jsx)(pa, {
                                      blocks: fZ.returns.description
                                    })
                                  })]
                                })]
                              }), (0, vZ.jsx)(Kp, {
                                pageId: QZ,
                                anchor: aZ
                              })]
                            });
                            var yZ
                          }

                          function qp(ZZ) {
                            var fZ;
                            return null !== ZZ.defaultValue && "undefined" !== ZZ.defaultValue ? ZZ.defaultValue : null !== (fZ = ZZ.example) && void 0 !== fZ ? fZ : "value"
                          }

                          function zp(ZZ) {
                            let {
                              setting: fZ,
                              pageId: QZ,
                              anchor: aZ,
                              setterSnippet: sZ
                            } = ZZ;
                            const GZ = null === fZ.defaultValue ? null : gQ(fZ.defaultValue);
                            return (0, vZ.jsxs)("article", {
                              className: "DocsCard DocsSettingCard",
                              children: [(0, vZ.jsxs)("header", {
                                className: "DocsCardHeader",
                                children: [(0, vZ.jsx)(Qa, {
                                  level: 2,
                                  text: fZ.name,
                                  anchor: aZ,
                                  className: "DocsCardTitle"
                                }), (0, vZ.jsx)(oZ, {
                                  text: sZ(fZ.name, qp(fZ)),
                                  label: "Copy setter",
                                  className: "DocsCardCopy"
                                })]
                              }), (0, vZ.jsxs)("dl", {
                                className: "DocsSettingFacts",
                                children: [(0, vZ.jsxs)("div", {
                                  children: [(0, vZ.jsx)("dt", {
                                    children: "Type"
                                  }), (0, vZ.jsx)("dd", {
                                    children: (0, vZ.jsx)(hQ, {
                                      type: fZ.type
                                    })
                                  })]
                                }), null !== fZ.defaultValue && (0, vZ.jsxs)("div", {
                                  children: [(0, vZ.jsx)("dt", {
                                    children: "Default"
                                  }), (0, vZ.jsx)("dd", {
                                    children: (0, vZ.jsxs)("code", {
                                      className: "DocsInlineCode DocsDefaultValue",
                                      children: [GZ && (0, vZ.jsx)(IQ, {
                                        colour: GZ
                                      }), fZ.defaultValue]
                                    })
                                  })]
                                }), null !== fZ.example && (0, vZ.jsxs)("div", {
                                  children: [(0, vZ.jsx)("dt", {
                                    children: "Example"
                                  }), (0, vZ.jsx)("dd", {
                                    children: (0, vZ.jsx)("code", {
                                      className: "DocsInlineCode",
                                      children: fZ.example
                                    })
                                  })]
                                })]
                              }), fZ.description.length > 0 && (0, vZ.jsx)("div", {
                                className: "DocsProse DocsCardBody",
                                children: (0, vZ.jsx)(pa, {
                                  blocks: fZ.description
                                })
                              }), (0, vZ.jsx)(Kp, {
                                pageId: QZ,
                                anchor: aZ
                              })]
                            })
                          }

                          function hp(ZZ) {
                            let {
                              section: fZ
                            } = ZZ;
                            return (0, vZ.jsxs)("article", {
                              className: "DocsCard DocsSnippetCard",
                              children: [(0, vZ.jsx)(Qa, {
                                level: 2,
                                text: fZ.heading.text,
                                anchor: fZ.heading.anchor,
                                className: "DocsCardTitle"
                              }), (0, vZ.jsx)("div", {
                                className: "DocsProse",
                                children: (0, vZ.jsx)(pa, {
                                  blocks: fZ.blocks
                                })
                              })]
                            })
                          }

                          function op(ZZ) {
                            let {
                              section: fZ
                            } = ZZ;
                            return (0, vZ.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, vZ.jsx)(Qa, {
                                level: fZ.heading.level,
                                text: fZ.heading.text,
                                anchor: fZ.heading.anchor
                              }), (0, vZ.jsx)(pa, {
                                blocks: fZ.blocks
                              })]
                            })
                          }
                          var np = QZ(2341);

                          function Jp(ZZ) {
                            let {
                              action: fZ,
                              detail: QZ
                            } = ZZ;
                            return (0, vZ.jsxs)("div", {
                              className: "DocsActionRow",
                              children: [fZ, (0, vZ.jsx)("span", {
                                className: "DocsActionDetail",
                                children: QZ
                              })]
                            })
                          }

                          function cp(ZZ) {
                            let {
                              label: fZ,
                              fileName: QZ,
                              detail: aZ,
                              blob: sZ
                            } = ZZ;
                            return (0, vZ.jsx)(Jp, {
                              action: (0, vZ.jsxs)("button", {
                                type: "button",
                                className: "DocsActionButton",
                                onClick: () => {
                                  (0, np.c)(sZ(), QZ)
                                },
                                "aria-label": `Download ${QZ}`,
                                children: [(0, vZ.jsx)(qZ, {
                                  name: "layers"
                                }), (0, vZ.jsx)("span", {
                                  children: fZ
                                })]
                              }),
                              detail: (0, vZ.jsxs)(vZ.Fragment, {
                                children: [(0, vZ.jsx)("code", {
                                  className: "DocsInlineCode",
                                  children: QZ
                                }), aZ && (0, vZ.jsx)("span", {
                                  children: aZ
                                })]
                              })
                            })
                          }

                          function bp(ZZ) {
                            let {
                              title: fZ,
                              downloads: QZ
                            } = ZZ;
                            return (0, vZ.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, vZ.jsx)(Qa, {
                                level: 2,
                                text: fZ,
                                anchor: (0, dZ.t)(fZ)
                              }), QZ.map((ZZ => (0, vZ.jsx)(cp, {
                                label: ZZ.name,
                                fileName: ZZ.fileName,
                                detail: ZZ.detail,
                                blob: ZZ.blob
                              }, ZZ.fileName)))]
                            })
                          }

                          function Ap() {
                            const [ZZ, fZ] = (0, aZ.useState)(null), [sZ, GZ] = (0, aZ.useState)(!1);
                            return (0, aZ.useEffect)((() => {
                              let ZZ = !1;
                              return QZ.e(172).then((() => QZ(43544))).then((QZ => {
                                const aZ = QZ.getShaderKitDownloads();
                                ZZ || fZ(aZ)
                              })).catch((fZ => {
                                console.error("Could not load the shader pack downloads", fZ), ZZ || GZ(!0)
                              })), () => {
                                ZZ = !0
                              }
                            }), []), sZ ? (0, vZ.jsx)("p", {
                              className: "DocsEmpty",
                              children: "The downloads couldn't load. Reload the page to try again."
                            }) : ZZ ? (0, vZ.jsxs)("div", {
                              className: "DocsSections Layout-article",
                              children: [(0, vZ.jsx)(bp, {
                                title: "Packs",
                                downloads: ZZ.packs
                              }), (0, vZ.jsx)(bp, {
                                title: "Presets",
                                downloads: ZZ.presets
                              }), (0, vZ.jsx)(bp, {
                                title: "API files",
                                downloads: ZZ.apiFiles
                              })]
                            }) : (0, vZ.jsx)("p", {
                              className: "DocsEmpty",
                              children: "Loading the downloads\u2026"
                            })
                          }
                          var Wp = QZ(7761);

                          function Sp() {
                            return (0, vZ.jsx)(Jp, {
                              action: (0, vZ.jsxs)(pZ.b, {
                                className: "DocsActionButton",
                                to: Wp.f,
                                children: [(0, vZ.jsx)(qZ, {
                                  name: "sparkle"
                                }), (0, vZ.jsx)("span", {
                                  children: "Browse Shader Packs"
                                })]
                              }),
                              detail: "Try the packs other players have made."
                            })
                          }

                          function Lp() {
                            const ZZ = FZ(),
                              fZ = (0, gs.d)(),
                              [QZ, sZ] = (0, aZ.useState)(bs),
                              pZ = (0, aZ.useMemo)((() => ZZ.map((ZZ => ZZ.name))), [ZZ]),
                              {
                                filter: yZ,
                                setFilter: rZ,
                                targetName: NZ
                              } = cs(pZ, TZ),
                              gZ = yZ.trim().toLowerCase(),
                              IZ = (0, aZ.useMemo)((() => gZ ? ZZ.filter((ZZ => [ZZ.name, ZZ.file, ZZ.blocks].some((ZZ => ZZ.toLowerCase().includes(gZ))))) : ZZ), [ZZ, gZ]);
                            return (0, vZ.jsxs)("div", {
                              className: "DocsCatalogue",
                              children: [(0, vZ.jsx)(cp, {
                                label: "Texture list",
                                fileName: "BLOCK_TEXTURES.md",
                                detail: "Every name below, its file and its blocks, as a table",
                                blob: () => new Blob([kZ], {
                                  type: "text/markdown"
                                })
                              }), (0, vZ.jsx)(Ca, {
                                className: "DocsFilterBar",
                                value: yZ,
                                placeholder: `Search ${ZZ.length} textures or the blocks using them\u2026`,
                                label: "Search textures",
                                onChange: ZZ => {
                                  rZ(ZZ), sZ(bs)
                                },
                                count: gZ ? {
                                  visible: IZ.length,
                                  total: ZZ.length
                                } : null
                              }), (0, vZ.jsx)("div", {
                                className: "DocsCatalogueGrid DocsTextureGrid",
                                children: IZ.slice(0, QZ).map((ZZ => {
                                  var QZ;
                                  const aZ = null !== (QZ = null === fZ || void 0 === fZ ? void 0 : fZ.getBlockTextureUrl(ZZ.file)) && void 0 !== QZ ? QZ : null;
                                  return (0, vZ.jsxs)("div", {
                                    id: TZ(ZZ.name),
                                    className: GZ()("DocsCatalogueTile", {
                                      Linked: ZZ.name === NZ
                                    }),
                                    children: [(0, vZ.jsx)("span", {
                                      className: "DocsCatalogueTexture",
                                      children: aZ && (0, vZ.jsx)(Ws, {
                                        src: aZ
                                      })
                                    }), (0, vZ.jsxs)("span", {
                                      className: "DocsCatalogueName",
                                      title: ZZ.name,
                                      children: [(0, vZ.jsx)("span", {
                                        className: "DocsTexturePrefix",
                                        children: VZ
                                      }), ZZ.name.slice(VZ.length)]
                                    }), (0, vZ.jsxs)("span", {
                                      className: "DocsTextureFile",
                                      children: [ZZ.file, ZZ.frames && ` (${ZZ.frames})`]
                                    }), ZZ.blocks && (0, vZ.jsx)("span", {
                                      className: "DocsTextureBlocks",
                                      children: ZZ.blocks
                                    }), (0, vZ.jsx)(oZ, {
                                      text: ZZ.name,
                                      className: "DocsCatalogueCopy"
                                    })]
                                  }, ZZ.name)
                                }))
                              }), IZ.length > QZ && (0, vZ.jsxs)("button", {
                                type: "button",
                                className: "DocsShowMore",
                                onClick: () => {
                                  sZ(IZ.length)
                                },
                                children: ["Show all ", IZ.length]
                              }), 0 === IZ.length && (0, vZ.jsx)("p", {
                                className: "DocsEmpty",
                                children: "No textures match."
                              })]
                            })
                          }

                          function ep(ZZ) {
                            let {
                              section: fZ,
                              query: QZ
                            } = ZZ;
                            const {
                              intro: aZ
                            } = af(fZ);
                            return (0, vZ.jsxs)("section", {
                              className: "DocsWgslGroup",
                              children: [(0, vZ.jsxs)("div", {
                                className: "DocsProse DocsArticleSection",
                                children: [(0, vZ.jsx)(Qa, {
                                  level: fZ.heading.level,
                                  text: fZ.heading.text,
                                  anchor: fZ.heading.anchor
                                }), (!QZ || sf("", aZ, QZ)) && (0, vZ.jsx)(pa, {
                                  blocks: aZ
                                })]
                              }), Gf(fZ, QZ).map((ZZ => (0, vZ.jsxs)("article", {
                                className: "DocsCard DocsWgslCard",
                                children: [(0, vZ.jsx)(Qa, {
                                  level: 3,
                                  text: ZZ.heading.text,
                                  anchor: ZZ.heading.anchor,
                                  className: "DocsCardTitle"
                                }), (0, vZ.jsx)("div", {
                                  className: "DocsProse DocsCardBody",
                                  children: (0, vZ.jsx)(pa, {
                                    blocks: ZZ.blocks
                                  })
                                })]
                              }, ZZ.heading.anchor)))]
                            })
                          }
                          const Mp = {
                            methods: "methods",
                            callbacks: "callbacks",
                            settings: "settings",
                            changelog: "updates",
                            snippets: "snippets",
                            article: "sections",
                            wgsl: "entries"
                          };

                          function Xp(ZZ) {
                            var fZ, QZ;
                            return null !== (fZ = null === (QZ = ZZ.cardKind) || void 0 === QZ ? void 0 : QZ.many) && void 0 !== fZ ? fZ : Mp[ZZ.layout]
                          }

                          function dp(ZZ, fZ, QZ) {
                            return "wgsl" !== ZZ.layout ? fZ.length : fZ.reduce(((ZZ, fZ) => ZZ + Gf(fZ, QZ).length), 0)
                          }

                          function Ep(ZZ) {
                            let {
                              page: fZ,
                              section: QZ,
                              query: aZ
                            } = ZZ;
                            if ("wgsl" === fZ.layout) return (0, vZ.jsx)(ep, {
                              section: QZ,
                              query: aZ
                            });
                            if ("methods" === fZ.layout || "callbacks" === fZ.layout) return (0, vZ.jsx)(vp, {
                              method: qa(QZ),
                              pageId: fZ.id,
                              anchor: QZ.heading.anchor,
                              isCallback: "callbacks" === fZ.layout
                            });
                            if ("settings" === fZ.layout) {
                              const ZZ = function(ZZ) {
                                const fZ = {
                                  name: ZZ.heading.text,
                                  type: "",
                                  defaultValue: null,
                                  example: null,
                                  description: []
                                };
                                for (const aZ of ZZ.blocks) {
                                  var QZ;
                                  if (ua(aZ)) continue;
                                  const ZZ = "paragraph" === aZ.kind ? aZ.text.match(za) : null;
                                  if (!ZZ) {
                                    fZ.description.push(aZ);
                                    continue
                                  }
                                  const sZ = null !== (QZ = va(ZZ[2])) && void 0 !== QZ ? QZ : ZZ[2];
                                  "Type" === ZZ[1] ? fZ.type = sZ : "Default" === ZZ[1] ? fZ.defaultValue = sZ : "" !== sZ && (fZ.example = sZ)
                                }
                                return fZ.type ? fZ : null
                              }(QZ);
                              if (ZZ) return (0, vZ.jsx)(zp, {
                                setting: ZZ,
                                pageId: fZ.id,
                                anchor: QZ.heading.anchor,
                                setterSnippet: fZ.setterSnippet
                              })
                            }
                            return "snippets" === fZ.layout ? (0, vZ.jsx)(hp, {
                              section: QZ
                            }) : "changelog" === fZ.layout ? (0, vZ.jsxs)("section", {
                              className: "DocsChangelogEntry",
                              children: [(0, vZ.jsx)("div", {
                                className: "DocsChangelogDate",
                                children: (0, vZ.jsx)(Qa, {
                                  level: 2,
                                  text: QZ.heading.text,
                                  anchor: QZ.heading.anchor
                                })
                              }), (0, vZ.jsx)("div", {
                                className: "DocsProse DocsChangelogBody",
                                children: (0, vZ.jsx)(pa, {
                                  blocks: ha(QZ.blocks)
                                })
                              })]
                            }) : fZ.gallery ? (0, vZ.jsxs)("section", {
                              className: "DocsProse DocsArticleSection",
                              children: [(0, vZ.jsx)(Qa, {
                                level: QZ.heading.level,
                                text: QZ.heading.text,
                                anchor: QZ.heading.anchor
                              }), (0, vZ.jsx)(hs, {
                                kind: fZ.gallery,
                                content: ef(fZ),
                                blocks: QZ.blocks
                              })]
                            }) : (0, vZ.jsx)(op, {
                              section: QZ
                            })
                          }

                          function tp(ZZ) {
                            var fZ, QZ, sZ;
                            let {
                              page: GZ,
                              onTocChange: pZ
                            } = ZZ;
                            const yZ = ef(GZ),
                              [rZ, NZ] = (0, aZ.useState)(""),
                              gZ = "article" !== GZ.layout,
                              IZ = Na(GZ.gallery) ? GZ.gallery : null,
                              CZ = null !== IZ,
                              KZ = rZ.trim().toLowerCase(),
                              uZ = (0, aZ.useRef)(null),
                              qZ = (0, aZ.useCallback)((ZZ => {
                                var fZ;
                                null === (fZ = uZ.current) || void 0 === fZ || fZ.preview(ZZ)
                              }), []),
                              zZ = (0, aZ.useMemo)((() => {
                                if (!GZ.hasParticlePlayground) return [];
                                const ZZ = ca(yZ.intro).find((ZZ => "names" === ZZ.kind && !ZZ.names.some((ZZ => null !== da(ZZ.name)))));
                                return "names" === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.kind) ? ZZ.names.map((ZZ => ZZ.name)) : []
                              }), [GZ, yZ]),
                              hZ = (0, aZ.useMemo)((() => {
                                if (!GZ.hasTextPlayground) return [];
                                const ZZ = yZ.sections.flatMap((ZZ => ZZ.blocks.flatMap((ZZ => {
                                  var fZ;
                                  return (null !== (fZ = Ja(ZZ)) && void 0 !== fZ ? fZ : []).flatMap((ZZ => dQ(ZZ.name) ? [ZZ.name] : []))
                                }))));
                                return [...new Set(ZZ)]
                              }), [GZ, yZ]),
                              oZ = (0, aZ.useMemo)((() => KZ ? yZ.sections.filter((ZZ => sf(ZZ.heading.text, ZZ.blocks, KZ))) : yZ.sections), [yZ, KZ]),
                              nZ = (0, aZ.useMemo)((() => function(ZZ, fZ) {
                                let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
                                return ZZ.hasTextureCatalogue ? [] : "wgsl" === ZZ.layout ? fZ.flatMap((ZZ => {
                                  const fZ = Gf(ZZ, QZ).map((ZZ => ({
                                    anchor: ZZ.heading.anchor,
                                    text: ZZ.heading.text,
                                    level: 3
                                  })));
                                  return [{
                                    anchor: ZZ.heading.anchor,
                                    text: ZZ.heading.text,
                                    level: 2
                                  }, ...fZ]
                                })) : "article" !== ZZ.layout ? fZ.map((ZZ => ({
                                  anchor: ZZ.heading.anchor,
                                  text: ZZ.heading.text,
                                  level: 2
                                }))) : fZ.flatMap((ZZ => {
                                  const fZ = ZZ.blocks.flatMap((ZZ => "heading" === ZZ.kind && 3 === ZZ.level ? [{
                                    anchor: ZZ.anchor,
                                    text: ZZ.text,
                                    level: 3
                                  }] : []));
                                  return [{
                                    anchor: ZZ.heading.anchor,
                                    text: ZZ.heading.text,
                                    level: 2
                                  }, ...fZ]
                                }))
                              }(GZ, oZ, KZ)), [GZ, oZ, KZ]),
                              JZ = dp(GZ, yZ.sections, ""),
                              cZ = null !== (fZ = GZ.childPageIds) && void 0 !== fZ ? fZ : GZ.cardPageIds;
                            return (0, aZ.useEffect)((() => {
                              pZ(nZ)
                            }), [nZ, pZ]), (0, vZ.jsxs)("article", {
                              className: "DocsPage",
                              children: [(0, vZ.jsxs)("header", {
                                className: "DocsPageHeader",
                                children: [(0, vZ.jsxs)("h1", {
                                  className: "DocsPageTitle",
                                  children: [yZ.title || GZ.title, GZ.badge && (0, vZ.jsx)(bQ, {
                                    label: GZ.badge.label,
                                    isTitle: !0
                                  })]
                                }), (0, vZ.jsx)("p", {
                                  className: "DocsPageSummary",
                                  children: null !== (QZ = null === (sZ = GZ.badge) || void 0 === sZ ? void 0 : sZ.note) && void 0 !== QZ ? QZ : GZ.summary
                                }), (0, vZ.jsx)(Rs, {
                                  page: GZ
                                }), gZ && (0, vZ.jsx)("div", {
                                  className: "DocsPageStats",
                                  children: (0, vZ.jsxs)("span", {
                                    children: [(0, vZ.jsx)("strong", {
                                      children: JZ
                                    }), " ", Xp(GZ)]
                                  })
                                })]
                              }), "" === GZ.slug && (0, vZ.jsx)(ns, {}), IZ && (0, vZ.jsx)(Ss, {
                                kind: IZ
                              }, IZ), GZ.hasParticlePlayground && (0, vZ.jsx)(pG, {
                                ref: uZ,
                                textures: zZ
                              }), !CZ && yZ.intro.length > 0 && (0, vZ.jsx)("div", {
                                className: "DocsProse DocsPageIntro",
                                children: GZ.gallery ? (0, vZ.jsx)(Is.Provider, {
                                  value: GZ.hasParticlePlayground ? qZ : null,
                                  children: (0, vZ.jsx)(hs, {
                                    kind: GZ.gallery,
                                    content: yZ,
                                    blocks: yZ.intro
                                  })
                                }) : (0, vZ.jsx)(pa, {
                                  blocks: ha(yZ.intro)
                                })
                              }), GZ.hasShaderPackBrowse && (0, vZ.jsx)(Sp, {}), GZ.hasTextPlayground && (0, vZ.jsx)(cG, {
                                fontAwesomeIcons: hZ
                              }), GZ.hasVoicePlayground && (0, vZ.jsx)(xG, {}), cZ && (0, vZ.jsx)(ns, {
                                cards: cZ.map((ZZ => ({
                                  pageId: ZZ
                                }))),
                                label: GZ.title
                              }), GZ.hasTextureCatalogue && (0, vZ.jsx)(Lp, {}), GZ.hasShaderDownloads && (0, vZ.jsx)(Ap, {}), gZ && (0, vZ.jsx)(Ca, {
                                className: "DocsFilterBar",
                                value: rZ,
                                placeholder: `Filter ${JZ} ${Xp(GZ)}\u2026`,
                                label: `Filter ${Xp(GZ)}`,
                                onChange: NZ,
                                count: KZ ? {
                                  visible: dp(GZ, oZ, KZ),
                                  total: JZ
                                } : null
                              }), !CZ && !GZ.hasTextureCatalogue && (0, vZ.jsxs)("div", {
                                className: `DocsSections Layout-${GZ.layout}`,
                                children: [oZ.map((ZZ => (0, vZ.jsx)(Ep, {
                                  page: GZ,
                                  section: ZZ,
                                  query: KZ
                                }, ZZ.heading.anchor))), KZ && 0 === oZ.length && (0, vZ.jsxs)("p", {
                                  className: "DocsEmpty",
                                  children: ["No ", Xp(GZ), " match \u201c", rZ, "\u201d."]
                                })]
                              })]
                            })
                          }
                          const ip = /^(\d+)(?:st|nd|rd|th)?\s+([A-Za-z]+)\s+(\d{4})$/;

                          function Hp(ZZ) {
                            let {
                              entry: fZ,
                              isActive: QZ,
                              onNavigate: aZ,
                              label: sZ,
                              children: pZ
                            } = ZZ;
                            return (0, vZ.jsx)("a", {
                              href: `#${fZ.anchor}`,
                              "aria-label": sZ,
                              className: GZ()(`Level${fZ.level}`, {
                                Active: QZ
                              }),
                              "aria-current": QZ ? "location" : void 0,
                              onClick: ZZ => {
                                ZZ.preventDefault(), aZ(fZ.anchor)
                              },
                              children: pZ
                            })
                          }

                          function Pp(ZZ) {
                            let {
                              toc: fZ,
                              activeAnchor: QZ,
                              onNavigate: sZ
                            } = ZZ;
                            const pZ = Math.max(0, fZ.findIndex((ZZ => ZZ.anchor === QZ))),
                              yZ = (0, aZ.useRef)(null),
                              rZ = (0, aZ.useRef)(!1);
                            (0, aZ.useEffect)((() => {
                              var ZZ, QZ;
                              const aZ = null === (ZZ = yZ.current) || void 0 === ZZ ? void 0 : ZZ.closest(".DocsToc"),
                                sZ = null === (QZ = yZ.current) || void 0 === QZ ? void 0 : QZ.querySelector(".DocsTimelineNotch.Active");
                              if (!aZ || !sZ) return;
                              let GZ = 0;
                              if (pZ === fZ.length - 1) GZ = aZ.scrollHeight;
                              else if (pZ > 0) {
                                const ZZ = aZ.getBoundingClientRect(),
                                  fZ = sZ.getBoundingClientRect();
                                GZ = aZ.scrollTop + fZ.top + fZ.height / 2 - (ZZ.top + aZ.clientHeight / 2)
                              }
                              aZ.scrollTo({
                                top: GZ,
                                behavior: rZ.current ? "smooth" : "auto"
                              }), rZ.current = !0
                            }), [pZ, fZ.length]);
                            const NZ = [];
                            return fZ.forEach(((ZZ, fZ) => {
                              var QZ, aZ, sZ;
                              const GZ = function(ZZ) {
                                  const fZ = ZZ.trim().match(ip);
                                  return fZ ? {
                                    day: fZ[1],
                                    month: `${fZ[2]} ${fZ[3]}`
                                  } : null
                                }(ZZ.text),
                                pZ = null !== (QZ = null === GZ || void 0 === GZ ? void 0 : GZ.month) && void 0 !== QZ ? QZ : null;
                              null !== pZ && (null === (aZ = NZ.at(-1)) || void 0 === aZ ? void 0 : aZ.month) === pZ || NZ.push({
                                month: pZ,
                                entries: []
                              }), NZ.at(-1).entries.push({
                                entry: ZZ,
                                day: null !== (sZ = null === GZ || void 0 === GZ ? void 0 : GZ.day) && void 0 !== sZ ? sZ : null,
                                index: fZ
                              })
                            })), (0, vZ.jsx)("ol", {
                              ref: yZ,
                              className: "DocsTimeline",
                              children: NZ.map((ZZ => {
                                let {
                                  month: fZ,
                                  entries: QZ
                                } = ZZ;
                                return (0, vZ.jsxs)("li", {
                                  className: "DocsTimelineMonth",
                                  children: [fZ && (0, vZ.jsx)("span", {
                                    className: "DocsTimelineMonthName",
                                    children: fZ
                                  }), (0, vZ.jsx)("ol", {
                                    children: QZ.map((ZZ => {
                                      let {
                                        entry: fZ,
                                        day: QZ,
                                        index: aZ
                                      } = ZZ;
                                      return (0, vZ.jsx)("li", {
                                        className: GZ()("DocsTimelineNotch", {
                                          Passed: aZ < pZ,
                                          Active: aZ === pZ
                                        }),
                                        children: (0, vZ.jsx)(Hp, {
                                          entry: fZ,
                                          isActive: aZ === pZ,
                                          onNavigate: sZ,
                                          label: fZ.text,
                                          children: (0, vZ.jsx)("span", {
                                            className: "DocsTimelineDay",
                                            children: null !== QZ && void 0 !== QZ ? QZ : fZ.text
                                          })
                                        })
                                      }, fZ.anchor)
                                    }))
                                  })]
                                }, QZ[0].entry.anchor)
                              }))
                            })
                          }

                          function Up(ZZ) {
                            let {
                              isChangelog: fZ,
                              toc: QZ,
                              activeAnchor: aZ,
                              onNavigate: sZ
                            } = ZZ;
                            return 0 === QZ.length ? null : (0, vZ.jsxs)(vZ.Fragment, {
                              children: [(0, vZ.jsx)("div", {
                                className: "DocsTocTitle",
                                children: fZ ? "Updates" : "On this page"
                              }), fZ ? (0, vZ.jsx)(Pp, {
                                toc: QZ,
                                activeAnchor: aZ,
                                onNavigate: sZ
                              }) : (0, vZ.jsx)("ul", {
                                children: QZ.map((ZZ => (0, vZ.jsx)("li", {
                                  children: (0, vZ.jsx)(Hp, {
                                    entry: ZZ,
                                    isActive: ZZ.anchor === aZ,
                                    onNavigate: sZ,
                                    children: ZZ.text.replace(/`/g, "")
                                  })
                                }, ZZ.anchor)))
                              })]
                            })
                          }
                          const kp = {
                              methods: "Method",
                              callbacks: "Callback",
                              settings: "Setting",
                              changelog: "Update",
                              snippets: "Snippet",
                              article: "Section",
                              wgsl: "Section"
                            },
                            Vp = {
                              icons: "Icon",
                              particles: "Particle",
                              sounds: "Sound",
                              skins: "Skin",
                              blocks: "Block",
                              items: "Item"
                            },
                            Dp = 20,
                            Yp = 10,
                            Op = 40,
                            Fp = 120,
                            Tp = new Map;

                          function Rp(ZZ) {
                            if (ZZ.hasTextureCatalogue) return FZ().map((fZ => ({
                              page: ZZ,
                              anchor: TZ(fZ.name),
                              title: fZ.name,
                              kind: "Texture",
                              text: fZ.blocks,
                              listedUnder: ZZ.title
                            })));
                            const fZ = ZZ.gallery;
                            if (!fZ) return [];
                            if (Na(fZ)) return function(ZZ) {
                              return Ia(ZZ).entries.map((ZZ => ZZ.name))
                            }(fZ).map((QZ => ({
                              page: ZZ,
                              anchor: Aa(fZ, QZ),
                              title: QZ,
                              kind: Vp[fZ],
                              text: "",
                              listedUnder: ZZ.title
                            })));
                            const QZ = ef(ZZ);
                            return (0, dZ.w)(QZ).flatMap((aZ => {
                              const sZ = aZ.heading ? `${ZZ.title} \u203a ${aZ.heading.text.replace(/\s*\(\d+[^)]*\)$/,"")}` : ZZ.title;
                              return Sa(fZ, QZ, aZ.blocks).flatMap((QZ => "names" !== QZ.kind ? [] : QZ.names.map((aZ => {
                                const GZ = QZ.isSongs ? "Song" : Vp[fZ];
                                return {
                                  page: ZZ,
                                  anchor: aZ.anchor,
                                  title: aZ.name,
                                  kind: GZ,
                                  text: "",
                                  listedUnder: sZ
                                }
                              }))))
                            }))
                          }

                          function mp(ZZ) {
                            return ZZ.filter((ZZ => "paragraph" === ZZ.kind)).map(dZ.k).join(" ").replace(/[`*]/g, "")
                          }

                          function lp(ZZ) {
                            return ef(ZZ).sections.flatMap((fZ => af(fZ).cards.map((fZ => {
                              var QZ, aZ;
                              return {
                                page: ZZ,
                                anchor: fZ.heading.anchor,
                                title: fZ.heading.text,
                                kind: null !== (QZ = null === (aZ = ZZ.cardKind) || void 0 === aZ ? void 0 : aZ.one) && void 0 !== QZ ? QZ : "Section",
                                text: mp(fZ.blocks)
                              }
                            }))))
                          }

                          function xp(ZZ, fZ, QZ) {
                            const aZ = ZZ.title.toLowerCase();
                            let sZ = 0;
                            if (aZ === fZ) sZ = 100;
                            else if (aZ.startsWith(fZ)) sZ = 80;
                            else if (aZ.includes(fZ)) sZ = 60;
                            else if (QZ.every((ZZ => aZ.includes(ZZ)))) sZ = 45;
                            else {
                              if (!ZZ.text.toLowerCase().includes(fZ)) return 0;
                              sZ = 20
                            }
                            return sZ - Math.min(aZ.length / 10, 9) + ("Page" === ZZ.kind ? 8 : "Method" === ZZ.kind ? 3 : 0) - (ZZ.listedUnder ? Dp : 0)
                          }

                          function wp(ZZ, fZ) {
                            const QZ = ZZ.toLowerCase().indexOf(fZ),
                              aZ = Math.max(0, QZ - Fp / 3);
                            return `${aZ>0?"\u2026":""}${ZZ.slice(aZ,aZ+Fp)}${aZ+Fp<ZZ.length?"\u2026":""}`
                          }

                          function jp(ZZ) {
                            let {
                              text: fZ,
                              query: QZ
                            } = ZZ;
                            const aZ = QZ ? fZ.toLowerCase().indexOf(QZ) : -1;
                            return -1 === aZ ? (0, vZ.jsx)(vZ.Fragment, {
                              children: fZ
                            }) : (0, vZ.jsxs)(vZ.Fragment, {
                              children: [fZ.slice(0, aZ), (0, vZ.jsx)("mark", {
                                children: fZ.slice(aZ, aZ + QZ.length)
                              }), fZ.slice(aZ + QZ.length)]
                            })
                          }

                          function Bp(ZZ) {
                            let {
                              basePath: fZ,
                              section: QZ,
                              onClose: sZ
                            } = ZZ;
                            const pZ = (0, yZ.C)(),
                              [rZ, NZ] = (0, aZ.useState)(""),
                              [gZ, IZ] = (0, aZ.useState)(0),
                              CZ = (0, aZ.useRef)(null),
                              KZ = (0, aZ.useRef)(null),
                              uZ = rZ.trim().toLowerCase(),
                              zZ = (0, aZ.useMemo)((() => {
                                const ZZ = function(ZZ) {
                                  let fZ = Tp.get(ZZ);
                                  fZ || (fZ = Af.filter((fZ => fZ.section === ZZ)).flatMap((ZZ => {
                                    const fZ = ef(ZZ),
                                      QZ = {
                                        page: ZZ,
                                        anchor: "",
                                        title: ZZ.title,
                                        kind: "Page",
                                        text: ZZ.summary
                                      };
                                    if (ZZ.hasTextureCatalogue) return [QZ, ...Rp(ZZ)];
                                    if ("wgsl" === ZZ.layout) return [QZ, ...fZ.sections.map((fZ => ({
                                      page: ZZ,
                                      anchor: fZ.heading.anchor,
                                      title: fZ.heading.text,
                                      kind: "Section",
                                      text: ""
                                    }))), ...lp(ZZ)];
                                    const aZ = fZ.sections.flatMap((fZ => {
                                      const QZ = {
                                          page: ZZ,
                                          anchor: fZ.heading.anchor,
                                          title: fZ.heading.text.replace(/`/g, ""),
                                          kind: kp[ZZ.layout],
                                          text: mp(fZ.blocks)
                                        },
                                        aZ = fZ.blocks.flatMap((fZ => "article" === ZZ.layout && "heading" === fZ.kind && 3 === fZ.level ? [{
                                          page: ZZ,
                                          anchor: fZ.anchor,
                                          title: fZ.text.replace(/`/g, ""),
                                          kind: "Section",
                                          text: QZ.title
                                        }] : []));
                                      return [QZ, ...aZ]
                                    }));
                                    return [QZ, ...aZ, ...Rp(ZZ)]
                                  })), Tp.set(ZZ, fZ));
                                  return fZ
                                }(QZ);
                                if (!uZ) return ZZ.filter((ZZ => "Page" === ZZ.kind));
                                const fZ = uZ.split(/\s+/);
                                let aZ = 0;
                                return ZZ.map((ZZ => ({
                                  entry: ZZ,
                                  score: xp(ZZ, uZ, fZ)
                                }))).filter((ZZ => ZZ.score > 0)).sort(((ZZ, fZ) => fZ.score - ZZ.score)).filter((ZZ => !ZZ.entry.listedUnder || (aZ++, aZ <= Yp))).slice(0, Op).map((ZZ => ZZ.entry))
                              }), [uZ, QZ]);
                            (0, aZ.useEffect)((() => {
                              IZ(0)
                            }), [uZ]), (0, aZ.useEffect)((() => {
                              const ZZ = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                              return () => {
                                null === ZZ || void 0 === ZZ || ZZ.focus()
                              }
                            }), []), (0, aZ.useEffect)((() => {
                              var ZZ, fZ;
                              null === (ZZ = CZ.current) || void 0 === ZZ || null === (fZ = ZZ.querySelector(".Active")) || void 0 === fZ || fZ.scrollIntoView({
                                block: "nearest"
                              })
                            }), [gZ]);
                            const hZ = ZZ => {
                              pZ(Ef(fZ, ZZ.page, ZZ.anchor)), sZ()
                            };
                            return (0, vZ.jsx)("div", {
                              className: "DocsSearchOverlay",
                              onMouseDown: ZZ => {
                                ZZ.target === ZZ.currentTarget && sZ()
                              },
                              children: (0, vZ.jsxs)("div", {
                                className: "DocsSearchDialog",
                                role: "dialog",
                                "aria-modal": "true",
                                "aria-label": "Search the docs",
                                onMouseDown: ZZ => {
                                  ZZ.target !== KZ.current && ZZ.preventDefault()
                                },
                                onKeyDown: ZZ => {
                                  if ("Escape" === ZZ.key) sZ();
                                  else if ("Tab" === ZZ.key) {
                                    var fZ;
                                    ZZ.preventDefault(), null === (fZ = KZ.current) || void 0 === fZ || fZ.focus()
                                  }
                                },
                                children: [(0, vZ.jsxs)("div", {
                                  className: "DocsSearchInputRow",
                                  children: [(0, vZ.jsx)(qZ, {
                                    name: "magnifying-glass"
                                  }), (0, vZ.jsx)("input", {
                                    ref: KZ,
                                    autoFocus: !0,
                                    value: rZ,
                                    placeholder: Ys[QZ].searchPlaceholder,
                                    "aria-label": "Search the docs",
                                    "aria-controls": "DocsSearchResults",
                                    "aria-activedescendant": zZ.length > 0 ? `DocsSearchResult-${gZ}` : void 0,
                                    onChange: ZZ => {
                                      NZ(ZZ.target.value)
                                    },
                                    onKeyDown: ZZ => {
                                      if ("ArrowDown" === ZZ.key || "ArrowUp" === ZZ.key) {
                                        ZZ.preventDefault();
                                        const fZ = "ArrowDown" === ZZ.key ? 1 : -1;
                                        IZ((gZ + fZ + zZ.length) % Math.max(zZ.length, 1))
                                      } else "Enter" === ZZ.key && zZ[gZ] && hZ(zZ[gZ])
                                    }
                                  }), (0, vZ.jsx)("kbd", {
                                    children: "Esc"
                                  })]
                                }), (0, vZ.jsxs)("ul", {
                                  id: "DocsSearchResults",
                                  ref: CZ,
                                  className: "DocsSearchResults",
                                  role: "listbox",
                                  children: [!uZ && (0, vZ.jsx)("li", {
                                    className: "DocsSearchHint",
                                    children: "Jump to a page"
                                  }), zZ.map(((ZZ, fZ) => {
                                    var QZ;
                                    return (0, vZ.jsxs)("li", {
                                      id: `DocsSearchResult-${fZ}`,
                                      role: "option",
                                      "aria-selected": fZ === gZ,
                                      className: GZ()("DocsSearchResult", {
                                        Active: fZ === gZ
                                      }),
                                      onMouseMove: () => {
                                        IZ(fZ)
                                      },
                                      onClick: () => {
                                        hZ(ZZ)
                                      },
                                      children: [(0, vZ.jsx)(qZ, {
                                        name: ZZ.page.icon
                                      }), (0, vZ.jsxs)("div", {
                                        className: "DocsSearchResultText",
                                        children: [(0, vZ.jsxs)("div", {
                                          className: "DocsSearchResultTitle",
                                          children: [(0, vZ.jsx)(jp, {
                                            text: ZZ.title,
                                            query: uZ
                                          }), "Page" === ZZ.kind && ZZ.page.badge && (0, vZ.jsx)(bQ, {
                                            label: ZZ.page.badge.label
                                          })]
                                        }), ZZ.text && (0, vZ.jsx)("div", {
                                          className: "DocsSearchResultSnippet",
                                          children: (0, vZ.jsx)(jp, {
                                            text: wp(ZZ.text, uZ),
                                            query: uZ
                                          })
                                        })]
                                      }), (0, vZ.jsx)("span", {
                                        className: "DocsSearchResultMeta",
                                        children: "Page" === ZZ.kind ? "Page" : null !== (QZ = ZZ.listedUnder) && void 0 !== QZ ? QZ : `${ZZ.kind} \xb7 ${ZZ.page.title}`
                                      })]
                                    }, `${ZZ.page.id}#${ZZ.anchor}`)
                                  })), uZ && 0 === zZ.length && (0, vZ.jsxs)("li", {
                                    className: "DocsSearchHint",
                                    children: ["Nothing matches \u201c", rZ, "\u201d."]
                                  })]
                                })]
                              })
                            })
                          }

                          function Zy(ZZ, fZ) {
                            if (fZ < 10) return `${ZZ.toFixed(1)}s`;
                            const QZ = Math.floor(ZZ);
                            return `${Math.floor(QZ/60)}:${String(QZ%60).padStart(2,"0")}`
                          }

                          function fy() {
                            const ZZ = as((ZZ => ZZ.track)),
                              fZ = as((ZZ => ZZ.volume)),
                              [QZ, sZ] = (0, aZ.useState)(0),
                              pZ = (0, aZ.useRef)(ma);
                            if ((0, aZ.useEffect)((() => {
                                if (!ZZ) return;
                                if (sZ(ys()), "playing" !== ZZ.status) return;
                                let fZ = 0;
                                const QZ = () => {
                                  sZ(ys()), fZ = requestAnimationFrame(QZ)
                                };
                                return fZ = requestAnimationFrame(QZ), () => {
                                  cancelAnimationFrame(fZ)
                                }
                              }), [ZZ]), !ZZ) return null;
                            const yZ = "paused" !== ZZ.status,
                              rZ = Math.min(QZ, ZZ.duration);
                            return (0, vZ.jsx)("div", {
                              className: "DocsSoundPlayerDock",
                              children: (0, vZ.jsxs)("section", {
                                className: "DocsSoundPlayer",
                                "aria-label": "Sound player",
                                children: [(0, vZ.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerToggle",
                                  "aria-label": yZ ? `Pause ${ZZ.name}` : `Play ${ZZ.name}`,
                                  onClick: ps,
                                  children: (0, vZ.jsx)(qZ, {
                                    name: yZ ? "pause" : "play"
                                  })
                                }), (0, vZ.jsxs)("div", {
                                  className: "DocsSoundPlayerTrack",
                                  children: [(0, vZ.jsxs)("div", {
                                    className: "DocsSoundPlayerTitle",
                                    children: [(0, vZ.jsx)("code", {
                                      children: ZZ.name
                                    }), (0, vZ.jsx)("span", {
                                      children: ZZ.isSong ? "Song" : "Sound"
                                    })]
                                  }), (0, vZ.jsxs)("div", {
                                    className: "DocsSoundPlayerScrubber",
                                    children: [(0, vZ.jsx)("span", {
                                      children: Zy(rZ, ZZ.duration)
                                    }), (0, vZ.jsx)("input", {
                                      type: "range",
                                      min: 0,
                                      max: ZZ.duration || 1,
                                      step: .01,
                                      value: rZ,
                                      disabled: 0 === ZZ.duration,
                                      "aria-label": "Position",
                                      "aria-valuetext": `${Zy(rZ,ZZ.duration)} of ${Zy(ZZ.duration,ZZ.duration)}`,
                                      onChange: ZZ => {
                                        const fZ = Number(ZZ.target.value);
                                        ! function(ZZ) {
                                          var fZ;
                                          Ba = ZZ, null === (fZ = wa) || void 0 === fZ || fZ.seek(ZZ)
                                        }(fZ), sZ(fZ)
                                      }
                                    }), (0, vZ.jsx)("span", {
                                      children: ZZ.duration > 0 ? Zy(ZZ.duration, ZZ.duration) : "\u2013"
                                    })]
                                  })]
                                }), (0, vZ.jsxs)("div", {
                                  className: "DocsSoundPlayerVolume",
                                  children: [(0, vZ.jsx)("button", {
                                    type: "button",
                                    "aria-label": 0 === fZ ? "Unmute" : "Mute",
                                    onClick: () => {
                                      0 === fZ ? rs(pZ.current) : (pZ.current = fZ, rs(0))
                                    },
                                    children: (0, vZ.jsx)(qZ, {
                                      name: "volume",
                                      className: GZ()({
                                        Muted: 0 === fZ
                                      })
                                    })
                                  }), (0, vZ.jsx)("input", {
                                    type: "range",
                                    min: 0,
                                    max: 1,
                                    step: .01,
                                    value: fZ,
                                    "aria-label": "Volume",
                                    onChange: ZZ => {
                                      rs(Number(ZZ.target.value))
                                    }
                                  })]
                                }), (0, vZ.jsx)("button", {
                                  type: "button",
                                  className: "DocsSoundPlayerClose",
                                  "aria-label": "Close the player",
                                  onClick: () => {
                                    var fZ;
                                    null === (fZ = document.querySelector(`[data-docs-track="${CSS.escape(la(ZZ.name,ZZ.isSong))}"]`)) || void 0 === fZ || fZ.focus(), Ns()
                                  },
                                  children: (0, vZ.jsx)(qZ, {
                                    name: "cross"
                                  })
                                })]
                              })
                            })
                          }
                          var Qy = QZ(34);
                          const ay = "docsTheme",
                            sy = window.matchMedia("(prefers-color-scheme: light)");

                          function Gy(ZZ) {
                            let {
                              theme: fZ,
                              onChange: QZ
                            } = ZZ;
                            const aZ = "dark" === fZ ? "light" : "dark";
                            return (0, vZ.jsx)("button", {
                              type: "button",
                              className: "DocsIconButton DocsThemeToggle",
                              "aria-label": `Switch to ${aZ} theme`,
                              title: `Switch to ${aZ} theme`,
                              onClick: () => {
                                QZ(aZ)
                              },
                              children: (0, vZ.jsx)(qZ, {
                                name: "dark" === fZ ? "moon" : "sun"
                              })
                            })
                          }
                          const py = "https://github.com/Bloxdy/code-api",
                            yy = "https://discord.gg/playbloxd",
                            ry = 180,
                            Ny = /Mac|iPhone|iPad/.test(navigator.userAgent);

                          function gy(ZZ) {
                            let {
                              basePath: fZ,
                              activePage: QZ,
                              embedded: aZ,
                              onNavigate: sZ
                            } = ZZ;
                            return (0, vZ.jsx)("nav", {
                              className: "DocsNav",
                              "aria-label": "Documentation",
                              children: Os(QZ.section, aZ).map((ZZ => (0, vZ.jsxs)("div", {
                                className: "DocsNavGroup",
                                children: [(0, vZ.jsx)("div", {
                                  className: "DocsNavGroupTitle",
                                  children: ZZ.title
                                }), ZZ.links.map((ZZ => {
                                  var aZ;
                                  let {
                                    pageId: yZ,
                                    label: rZ
                                  } = ZZ;
                                  const NZ = Sf(yZ);
                                  return (0, vZ.jsxs)(pZ.b, {
                                    to: Ef(fZ, NZ),
                                    className: GZ()("DocsNavLink", {
                                      Active: NZ.id === QZ.id
                                    }),
                                    "aria-current": NZ.id === QZ.id ? "page" : void 0,
                                    onClick: sZ,
                                    children: [(0, vZ.jsx)(qZ, {
                                      name: NZ.icon
                                    }), (0, vZ.jsxs)("span", {
                                      children: [null !== (aZ = null !== rZ && void 0 !== rZ ? rZ : NZ.navTitle) && void 0 !== aZ ? aZ : NZ.title, NZ.badge && (0, vZ.jsx)(bQ, {
                                        label: NZ.badge.label
                                      })]
                                    })]
                                  }, NZ.id)
                                }))]
                              }, ZZ.key)))
                            })
                          }

                          function Iy(ZZ) {
                            let {
                              basePath: fZ,
                              page: QZ
                            } = ZZ;
                            const aZ = (sZ = QZ.section, Wf.filter((ZZ => ZZ.section === sZ)).flatMap((ZZ => ZZ.pageIds)));
                            var sZ;
                            const GZ = aZ.indexOf(QZ.id),
                              yZ = GZ > 0 ? Sf(aZ[GZ - 1]) : null,
                              rZ = GZ < aZ.length - 1 ? Sf(aZ[GZ + 1]) : null;
                            return (0, vZ.jsxs)("nav", {
                              className: "DocsPager",
                              "aria-label": "Pages",
                              children: [yZ ? (0, vZ.jsxs)(pZ.b, {
                                className: "DocsPagerLink Previous",
                                to: Ef(fZ, yZ),
                                children: [(0, vZ.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Previous"
                                }), (0, vZ.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: yZ.title
                                })]
                              }) : (0, vZ.jsx)("span", {}), rZ && (0, vZ.jsxs)(pZ.b, {
                                className: "DocsPagerLink Next",
                                to: Ef(fZ, rZ),
                                children: [(0, vZ.jsx)("span", {
                                  className: "DocsPagerLabel",
                                  children: "Next"
                                }), (0, vZ.jsx)("span", {
                                  className: "DocsPagerTitle",
                                  children: rZ.title
                                })]
                              })]
                            })
                          }

                          function Cy(ZZ) {
                            let {
                              basePath: fZ,
                              embedded: QZ = !1
                            } = ZZ;
                            const {
                              pageSlug: sZ = "",
                              subPageSlug: NZ
                            } = (0, yZ.H)(), gZ = (0, yZ.y)(), IZ = (0, yZ.C)(), CZ = (KZ = NZ ? `${sZ}/${NZ}` : sZ, Af.find((ZZ => ZZ.slug === KZ)));
                            var KZ;
                            const [uZ, zZ] = function() {
                              const [ZZ, fZ] = (0, aZ.useState)((() => {
                                const ZZ = Qy.j.getItem(ay);
                                return "dark" === ZZ || "light" === ZZ ? ZZ : null
                              })), [QZ, sZ] = (0, aZ.useState)(sy.matches ? "light" : "dark");
                              return (0, aZ.useEffect)((() => {
                                const ZZ = () => {
                                  sZ(sy.matches ? "light" : "dark")
                                };
                                return sy.addEventListener("change", ZZ), () => {
                                  sy.removeEventListener("change", ZZ)
                                }
                              }), []), [null !== ZZ && void 0 !== ZZ ? ZZ : QZ, ZZ => {
                                Qy.j.setItem(ay, ZZ), fZ(ZZ)
                              }]
                            }(), [hZ, oZ] = (0, aZ.useState)(null), [nZ, JZ] = (0, aZ.useState)(!1), [cZ, bZ] = (0, aZ.useState)(!1), [AZ, WZ] = (0, aZ.useState)([]), SZ = function(ZZ, fZ) {
                              const [QZ, sZ] = (0, aZ.useState)("");
                              return (0, aZ.useEffect)((() => {
                                if (!fZ) return;
                                let QZ = 0;
                                const aZ = () => {
                                    var aZ, GZ;
                                    QZ = 0;
                                    const pZ = fZ.getBoundingClientRect().top + ry;
                                    let yZ = null !== (aZ = null === (GZ = ZZ[0]) || void 0 === GZ ? void 0 : GZ.anchor) && void 0 !== aZ ? aZ : "";
                                    for (const fZ of ZZ) {
                                      const ZZ = document.getElementById(fZ.anchor);
                                      ZZ && ZZ.getBoundingClientRect().top <= pZ && (yZ = fZ.anchor)
                                    }
                                    fZ.scrollTop + fZ.clientHeight >= fZ.scrollHeight - 2 && fZ.scrollTop > 0 && ZZ.length > 0 && (yZ = ZZ[ZZ.length - 1].anchor), sZ(yZ)
                                  },
                                  GZ = () => {
                                    QZ || (QZ = requestAnimationFrame(aZ))
                                  };
                                return aZ(), fZ.addEventListener("scroll", GZ, {
                                  passive: !0
                                }), () => {
                                  cancelAnimationFrame(QZ), fZ.removeEventListener("scroll", GZ)
                                }
                              }), [ZZ, fZ]), QZ
                            }(AZ, hZ), LZ = "" === sZ && gZ.hash ? function(ZZ) {
                              const fZ = (0, dZ.r)(ZZ);
                              if (Mf(Sf("welcome"), fZ)) return null;
                              const QZ = Object.hasOwn(df, fZ) ? df[fZ] : null;
                              if (QZ) return {
                                page: Sf(QZ.pageId),
                                anchor: QZ.anchor
                              };
                              const aZ = Sf("readme");
                              return Mf(aZ, fZ) ? {
                                page: aZ,
                                anchor: fZ
                              } : Xf(`#${fZ}`)
                            }(gZ.hash) : null;
                            (0, aZ.useEffect)((() => (rZ.e.set({
                              musicOnFromPage: !1
                            }), () => {
                              rZ.e.set({
                                musicOnFromPage: !0
                              }), Ns()
                            })), []), (0, aZ.useEffect)((() => {
                              const ZZ = ZZ => {
                                const fZ = ZZ.target;
                                if (fZ.closest(".DocsTextDialog")) return;
                                const QZ = fZ.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(fZ.tagName);
                                "k" === ZZ.key && (ZZ.metaKey || ZZ.ctrlKey) || "/" === ZZ.key && !QZ ? (ZZ.preventDefault(), bZ(!0)) : "Escape" === ZZ.key && JZ(!1)
                              };
                              return window.addEventListener("keydown", ZZ), () => {
                                window.removeEventListener("keydown", ZZ)
                              }
                            }), []);
                            const eZ = (0, aZ.useRef)(null);
                            (0, aZ.useLayoutEffect)((() => {
                              var ZZ, fZ;
                              if (!hZ) return;
                              const QZ = eZ.current === gZ.pathname;
                              eZ.current = gZ.pathname;
                              const aZ = (0, dZ.r)(gZ.hash),
                                sZ = aZ ? document.getElementById(aZ) : null;
                              if (null === (ZZ = hZ.querySelector(".DocsTargeted")) || void 0 === ZZ || ZZ.classList.remove("DocsTargeted"), null === sZ || void 0 === sZ || null === (fZ = sZ.closest(".DocsCard, .DocsParam, .DocsTile, .DocsSoundTile")) || void 0 === fZ || fZ.classList.add("DocsTargeted"), sZ) {
                                var GZ;
                                const ZZ = sZ.matches(".DocsTile, .DocsSoundTile, .DocsCatalogueTile");
                                (null !== (GZ = sZ.closest(".DocsChangelogEntry")) && void 0 !== GZ ? GZ : sZ).scrollIntoView({
                                  block: ZZ ? "center" : "start",
                                  behavior: QZ ? "smooth" : "auto"
                                })
                              } else QZ || hZ.scrollTo({
                                top: 0
                              })
                            }), [hZ, gZ.pathname, gZ.hash, gZ.key]);
                            const MZ = (0, aZ.useCallback)((() => {
                                JZ(!1)
                              }), []),
                              XZ = (0, aZ.useCallback)((ZZ => {
                                IZ({
                                  hash: ZZ
                                })
                              }), [IZ]);
                            if (LZ) return (0, vZ.jsx)(yZ.d, {
                              replace: !0,
                              to: Ef(fZ, LZ.page, LZ.anchor)
                            });
                            if (!CZ) return (0, vZ.jsx)(yZ.d, {
                              replace: !0,
                              to: fZ
                            });
                            const EZ = QZ ? "div" : "main",
                              tZ = Ys[CZ.section];
                            return (0, vZ.jsx)(GQ.Provider, {
                              value: fZ,
                              children: (0, vZ.jsx)(yQ.Provider, {
                                value: hZ,
                                children: (0, vZ.jsxs)("div", {
                                  ref: oZ,
                                  className: GZ()("DocsSite", {
                                    Embedded: QZ,
                                    NavOpen: nZ
                                  }),
                                  "data-theme": uZ,
                                  children: [(0, vZ.jsxs)("header", {
                                    className: "DocsTopBar",
                                    children: [(0, vZ.jsx)("button", {
                                      type: "button",
                                      className: "DocsIconButton DocsMenuButton",
                                      "aria-label": nZ ? "Close menu" : "Open menu",
                                      "aria-expanded": nZ,
                                      onClick: () => {
                                        JZ(!nZ)
                                      },
                                      children: (0, vZ.jsx)(qZ, {
                                        name: nZ ? "cross" : "menu"
                                      })
                                    }), (0, vZ.jsxs)(pZ.b, {
                                      to: Ef(fZ, Sf(tZ.landingPageId)),
                                      className: "DocsBrand",
                                      children: [(0, vZ.jsx)("img", {
                                        src: "/favicon.svg",
                                        alt: "",
                                        width: 28,
                                        height: 28
                                      }), (0, vZ.jsx)("span", {
                                        className: "DocsBrandName",
                                        children: "Bloxd"
                                      }), (0, vZ.jsx)("span", {
                                        className: "DocsBrandTag",
                                        children: tZ.name
                                      })]
                                    }), (0, vZ.jsxs)("button", {
                                      type: "button",
                                      className: "DocsSearchTrigger",
                                      onClick: () => {
                                        bZ(!0)
                                      },
                                      children: [(0, vZ.jsx)(qZ, {
                                        name: "magnifying-glass"
                                      }), (0, vZ.jsx)("span", {
                                        className: "DocsSearchTriggerLabel",
                                        children: "Search docs"
                                      }), (0, vZ.jsxs)("kbd", {
                                        children: [Ny ? "\u2318" : "Ctrl", " K"]
                                      })]
                                    }), (0, vZ.jsxs)("div", {
                                      className: "DocsTopBarLinks",
                                      children: [(0, vZ.jsxs)("a", {
                                        href: yy,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, vZ.jsx)(qZ, {
                                          name: "discord"
                                        }), (0, vZ.jsx)("span", {
                                          children: "Discord"
                                        })]
                                      }), "codeApi" === CZ.section && (0, vZ.jsxs)("a", {
                                        href: py,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className: "DocsTopBarLink",
                                        children: [(0, vZ.jsx)(qZ, {
                                          name: "external-link"
                                        }), (0, vZ.jsx)("span", {
                                          children: "GitHub"
                                        })]
                                      }), !QZ && (0, vZ.jsxs)(pZ.b, {
                                        to: "/",
                                        className: "DocsTopBarLink DocsPlayLink",
                                        children: [(0, vZ.jsx)(qZ, {
                                          name: "play"
                                        }), (0, vZ.jsx)("span", {
                                          children: "Play Bloxd"
                                        })]
                                      }), (0, vZ.jsx)(Gy, {
                                        theme: uZ,
                                        onChange: zZ
                                      })]
                                    })]
                                  }), (0, vZ.jsxs)("div", {
                                    className: "DocsSiteBody",
                                    children: [(0, vZ.jsx)("aside", {
                                      className: "DocsSidebar",
                                      children: (0, vZ.jsx)(gy, {
                                        basePath: fZ,
                                        activePage: CZ,
                                        embedded: QZ,
                                        onNavigate: MZ
                                      })
                                    }), (0, vZ.jsx)("div", {
                                      className: "DocsNavScrim",
                                      onClick: MZ
                                    }), (0, vZ.jsxs)(EZ, {
                                      className: "DocsMain",
                                      children: [(0, vZ.jsx)(pQ.Provider, {
                                        value: CZ.section,
                                        children: (0, vZ.jsx)(tp, {
                                          page: CZ,
                                          onTocChange: WZ
                                        }, CZ.id)
                                      }), (0, vZ.jsx)(Iy, {
                                        basePath: fZ,
                                        page: CZ
                                      })]
                                    }), (0, vZ.jsx)("aside", {
                                      className: GZ()("DocsToc", {
                                        Timeline: "changelog" === CZ.layout
                                      }),
                                      "aria-label": "On this page",
                                      children: (0, vZ.jsx)(Up, {
                                        isChangelog: "changelog" === CZ.layout,
                                        toc: AZ,
                                        activeAnchor: SZ,
                                        onNavigate: XZ
                                      })
                                    })]
                                  }), (0, vZ.jsx)(fy, {}), cZ && (0, vZ.jsx)(Bp, {
                                    basePath: fZ,
                                    section: CZ.section,
                                    onClose: () => {
                                      bZ(!1)
                                    }
                                  })]
                                })
                              })
                            })
                          }
                        }, 8399: (ZZ, fZ, QZ) => {
                          QZ.d(fZ, {
                            d: () => GZ
                          });
                          var aZ = QZ(74);
                          let sZ = null;

                          function GZ() {
                            const [ZZ, fZ] = (0, aZ.useState)(null);
                            return (0, aZ.useEffect)((() => {
                              let ZZ = !1;
                              return sZ ??= Promise.all([QZ.e(101), QZ.e(103), QZ.e(102), QZ.e(104), QZ.e(100), QZ.e(39), QZ.e(178)]).then((() => QZ(43537))), sZ.then((QZ => {
                                ZZ || fZ(QZ)
                              }), (ZZ => {
                                console.error("Could not load the default textures", ZZ), sZ = null
                              })), () => {
                                ZZ = !0
                              }
                            }), []), ZZ
                          }
                        }, 8443: (ZZ, fZ, QZ) => {
                          QZ.d(fZ, {
                            d: () => gZ,
                            f: () => IZ
                          });
                          var aZ = QZ(8451),
                            sZ = QZ(20);
                          const GZ = .25,
                            pZ = .85,
                            yZ = .02,
                            rZ = .01;

                          function NZ(ZZ, fZ, QZ, aZ, sZ, GZ, yZ) {
                            const {
                              waveform: rZ,
                              pitchHz: NZ,
                              attackMs: gZ,
                              releaseMs: IZ,
                              lowpassHz: CZ
                            } = QZ, KZ = sZ + aZ.durationMs / 1e3, vZ = NZ * 2 ** (aZ.semitones / 12), uZ = ZZ.createOscillator();
                            uZ.type = rZ, uZ.frequency.setValueAtTime(vZ, sZ), uZ.frequency.exponentialRampToValueAtTime(vZ * 2 ** (aZ.glideSemitones / 12), KZ);
                            const qZ = sZ + Math.min(gZ, aZ.durationMs) / 1e3,
                              zZ = ZZ.createGain();
                            zZ.gain.setValueAtTime(0, sZ), zZ.gain.linearRampToValueAtTime(GZ, qZ), zZ.gain.linearRampToValueAtTime(GZ * pZ, Math.max(qZ, KZ - IZ / 1e3)), zZ.gain.linearRampToValueAtTime(0, KZ);
                            const hZ = [uZ];
                            if (null !== CZ) {
                              const fZ = ZZ.createBiquadFilter();
                              fZ.type = "lowpass", fZ.frequency.value = CZ, hZ.push(fZ)
                            }
                            hZ.push(zZ, fZ);
                            for (let pZ = 1; pZ < hZ.length; pZ++) hZ[pZ - 1].connect(hZ[pZ]);
                            return uZ.onended = () => {
                              for (const ZZ of hZ.slice(0, -1)) ZZ.disconnect();
                              yZ()
                            }, uZ.start(sZ), uZ.stop(KZ), uZ
                          }

                          function gZ(ZZ, fZ, QZ, aZ, sZ, pZ) {
                            if (0 === aZ.length) return pZ(), () => {};
                            const gZ = GZ * QZ.volume * sZ,
                              IZ = ZZ.createGain();
                            IZ.connect(fZ);
                            const CZ = ZZ.currentTime + yZ,
                              KZ = new Set;
                            for (const GZ of aZ) {
                              const fZ = NZ(ZZ, IZ, QZ, GZ, CZ + GZ.atMs / 1e3, gZ * GZ.level, (() => {
                                KZ.delete(fZ), 0 === KZ.size && (IZ.disconnect(), pZ())
                              }));
                              KZ.add(fZ)
                            }
                            return () => {
                              const fZ = ZZ.currentTime;
                              IZ.gain.setTargetAtTime(0, fZ, rZ);
                              for (const ZZ of KZ) try {
                                ZZ.stop(fZ + 5 * rZ)
                              } catch {}
                            }
                          }

                          function IZ(ZZ, fZ) {
                            var QZ;
                            const GZ = aZ.Howler.ctx,
                              pZ = aZ.Howler.masterGain;
                            if (!GZ || !pZ || !sZ.e.get("soundOnFromAd")) return () => {};
                            const yZ = aZ.Howler;
                            return null === (QZ = yZ._autoResume) || void 0 === QZ || QZ.call(yZ), gZ(GZ, pZ, ZZ, fZ, sZ.e.get("soundVolume"), (() => {
                              var ZZ;
                              null === (ZZ = yZ._autoSuspend) || void 0 === ZZ || ZZ.call(yZ)
                            }))
                          }
                        }, 8403: (ZZ, fZ, QZ) => {
                          QZ.d(fZ, {
                            d: () => yZ,
                            f: () => sZ,
                            j: () => rZ,
                            k: () => pZ,
                            n: () => GZ
                          });
                          var aZ = QZ(2048);
                          const sZ = {
                              name: "ChatGPT",
                              url: "https://chatgpt.com/?hints=search&q="
                            },
                            GZ = {
                              name: "Claude",
                              url: "https://claude.ai/new?q="
                            },
                            pZ = `${aZ.k} lists every page of the Bloxd Code API docs.`;

                          function yZ(ZZ, fZ) {
                            return `${ZZ.url}${encodeURIComponent(fZ.toWellFormed())}`
                          }

                          function rZ(ZZ) {
                            const fZ = yZ(sZ, ZZ);
                            return fZ.length <= 3e4 ? {
                              url: fZ,
                              sendsPrompt: !0
                            } : {
                              url: new URL(sZ.url).origin,
                              sendsPrompt: !1
                            }
                          }
                        }, 8405: (ZZ, fZ, QZ) => {
                          function aZ(ZZ) {
                            return `#${[0,1,2].map((fZ=>Math.round(Math.min(255,Math.max(0,ZZ[fZ]))).toString(16).padStart(2,"0"))).join("")}`
                          }

                          function sZ(ZZ) {
                            return [parseInt(ZZ.slice(1, 3), 16), parseInt(ZZ.slice(3, 5), 16), parseInt(ZZ.slice(5, 7), 16)]
                          }
                          QZ.d(fZ, {
                            b: () => sZ,
                            d: () => aZ
                          })
                        }, 8451: (ZZ, fZ, QZ) => {
                          QZ.r(fZ), QZ.d(fZ, {
                            Howl: () => sZ.Howl,
                            Howler: () => sZ.Howler,
                            howlerOutput: () => rZ,
                            howlerResumed: () => bZ,
                            musicOutput: () => nZ,
                            readyAudioContext: () => WZ,
                            resumeHowler: () => cZ,
                            whenAudioOutput: () => qZ
                          });
                          var aZ, sZ = QZ(8455),
                            GZ = QZ(1173),
                            pZ = QZ(7631);
                          const yZ = sZ.Howler,
                            rZ = yZ;

                          function NZ() {
                            var ZZ, fZ;
                            if (yZ.ctx || !yZ.usingWebAudio || "undefined" === typeof AudioContext || !(0, pZ.j)()) return;
                            const QZ = navigator.audioSession;
                            let aZ;
                            "auto" === (null === QZ || void 0 === QZ ? void 0 : QZ.type) && (QZ.type = "ambient");
                            try {
                              aZ = new AudioContext({
                                sampleRate: 44100
                              })
                            } catch {
                              return
                            }
                            const sZ = aZ.createGain();
                            sZ.gain.setValueAtTime(yZ._muted ? 0 : null !== (ZZ = yZ._volume) && void 0 !== ZZ ? ZZ : 1, aZ.currentTime), sZ.connect(aZ.destination), yZ.ctx = aZ, yZ.masterGain = sZ, null === (fZ = yZ._setup) || void 0 === fZ || fZ.call(yZ)
                          }
                          yZ._mobileUnloaded = !0;
                          const gZ = yZ.volume.bind(sZ.Howler);
                          yZ.volume = function() {
                            return NZ(), gZ(...arguments)
                          };
                          const IZ = yZ.mute.bind(sZ.Howler);
                          yZ.mute = ZZ => (NZ(), IZ(ZZ));
                          const CZ = sZ.Howl.prototype,
                            KZ = CZ.init;
                          CZ.init = function(ZZ) {
                            return NZ(), KZ.call(this, ZZ)
                          };
                          let vZ = [];
                          const uZ = yZ._setup;

                          function qZ(ZZ) {
                            yZ.ctx && yZ.masterGain ? ZZ() : vZ.push(ZZ)
                          }

                          function zZ() {
                            for (; yZ._html5AudioPool.length < yZ.html5PoolSize;) {
                              const ZZ = new Audio;
                              ZZ._unlocked = !0, yZ._releaseHtml5Audio(ZZ)
                            }
                            for (const fZ of yZ._howls)
                              if (!fZ._webAudio)
                                for (const QZ of fZ._getSoundIds()) {
                                  var ZZ;
                                  const aZ = null === (ZZ = fZ._soundById(QZ)) || void 0 === ZZ ? void 0 : ZZ._node;
                                  aZ && !aZ._unlocked && (aZ._unlocked = !0, aZ.load())
                                }
                          }
                          yZ._setup = function() {
                            if (null === uZ || void 0 === uZ || uZ.call(this), yZ.ctx && yZ.masterGain && vZ.length > 0) {
                              const fZ = vZ;
                              vZ = [];
                              for (const QZ of fZ) try {
                                QZ()
                              } catch (ZZ) {
                                console.error("Audio output waiter failed", ZZ)
                              }
                            }
                          }, (0, pZ.j)() && (yZ._unlockAudio = () => {
                            const ZZ = yZ.ctx;
                            if (yZ._audioUnlocked || !ZZ) return;
                            yZ.autoUnlock = !1;
                            const fZ = ZZ.createBuffer(1, 1, 22050);
                            yZ._scratchBuffer = fZ;
                            const QZ = new AbortController;
                            let aZ = "afterPaint";
                            const sZ = () => {
                                var aZ;
                                if (yZ._audioUnlocked) return;
                                null === (aZ = yZ._autoResume) || void 0 === aZ || aZ.call(yZ);
                                const sZ = ZZ.createBufferSource();
                                sZ.buffer = fZ, sZ.connect(ZZ.destination), sZ.start(0), ZZ.resume().catch((() => {})), sZ.onended = () => {
                                  sZ.disconnect(0), yZ._audioUnlocked = !0, QZ.abort();
                                  for (const ZZ of yZ._howls) ZZ._emit("unlock")
                                }
                              },
                              rZ = () => {
                                zZ(), sZ()
                              },
                              NZ = fZ => {
                                if (zZ(), "inTap" === aZ) {
                                  if ("running" === ZZ.state) return;
                                  console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), sZ()
                                } else "afterPaint" === aZ && (aZ = "queued", (0, GZ.b)(fZ.timeStamp, (() => {
                                  aZ = "inTap", sZ()
                                })))
                              };
                            for (const GZ of ["touchstart", "touchend"]) document.addEventListener(GZ, rZ, {
                              capture: !0,
                              signal: QZ.signal
                            });
                            for (const GZ of pZ.b) document.addEventListener(GZ, NZ, {
                              capture: !0,
                              signal: QZ.signal
                            })
                          });
                          let hZ = 0;
                          const oZ = null === (aZ = yZ._autoSuspend) || void 0 === aZ ? void 0 : aZ.bind(sZ.Howler);

                          function nZ() {
                            WZ();
                            const {
                              ctx: ZZ,
                              masterGain: fZ
                            } = yZ;
                            return ZZ && fZ ? {
                              ctx: ZZ,
                              destination: fZ,
                              holdAwake: ZZ => {
                                var fZ, QZ;
                                (hZ += ZZ ? 1 : -1, ZZ) ? null === (fZ = yZ._autoResume) || void 0 === fZ || fZ.call(yZ): null === (QZ = yZ._autoSuspend) || void 0 === QZ || QZ.call(yZ)
                              },
                              sleep: () => {
                                var fZ;
                                if (hZ > 0 || "suspending" === yZ.state || "running" !== ZZ.state) return;
                                JZ(), null === (fZ = yZ._autoSuspend) || void 0 === fZ || fZ.call(yZ);
                                const QZ = yZ._suspendTimer;
                                if (null === QZ || void 0 === QZ) return;
                                clearTimeout(QZ), yZ._suspendTimer = null, yZ.state = "suspending";
                                const aZ = () => {
                                  var ZZ, fZ;
                                  (yZ.state = "suspended", yZ._resumeAfterSuspend) && (delete yZ._resumeAfterSuspend, null === (ZZ = yZ._autoResume) || void 0 === ZZ || ZZ.call(yZ), null === (fZ = yZ._autoSuspend) || void 0 === fZ || fZ.call(yZ))
                                };
                                ZZ.suspend().then(aZ, aZ)
                              },
                              wake: cZ
                            } : null
                          }

                          function JZ() {
                            yZ._suspendTimer && (clearTimeout(yZ._suspendTimer), yZ._suspendTimer = null)
                          }

                          function cZ() {
                            const ZZ = yZ.ctx;
                            if (ZZ && "running" !== ZZ.state) {
                              if ("suspending" === yZ.state) return yZ._resumeAfterSuspend = !0, void ZZ.resume().catch((() => {}));
                              JZ(), ZZ.resume().then(AZ, (() => {}))
                            }
                          }

                          function bZ() {
                            "suspending" !== yZ.state ? AZ() : yZ._resumeAfterSuspend = !0
                          }

                          function AZ() {
                            var ZZ;
                            yZ.state = "running";
                            for (const fZ of yZ._howls) fZ._emit("resume");
                            null === (ZZ = yZ._autoSuspend) || void 0 === ZZ || ZZ.call(yZ)
                          }

                          function WZ() {
                            var ZZ;
                            (yZ.volume(), yZ.ctx && yZ.autoUnlock) && (null === (ZZ = yZ._unlockAudio) || void 0 === ZZ || ZZ.call(yZ))
                          }
                          oZ && (yZ._autoSuspend = () => hZ > 0 ? sZ.Howler : oZ()), Promise.all([QZ.e(263), QZ.e(262)]).then((() => QZ(13955))).catch((ZZ => {
                            console.error("Button click sound failed to load", ZZ)
                          }))
                        }, 8385: (ZZ, fZ, QZ) => {
                          QZ.d(fZ, {
                            $: () => yZ,
                            $b: () => wZ,
                            Ab: () => SZ,
                            Bc: () => UZ,
                            C: () => zZ,
                            Cb: () => WZ,
                            Dc: () => kZ,
                            Eb: () => YZ,
                            F: () => dZ,
                            H: () => yf,
                            Hb: () => FZ,
                            Hc: () => Gf,
                            Ib: () => TZ,
                            Kb: () => OZ,
                            Kc: () => sZ,
                            L: () => vZ,
                            Nb: () => RZ,
                            Nc: () => Nf,
                            P: () => PZ,
                            Qb: () => sf,
                            R: () => pf,
                            Sb: () => Qf,
                            U: () => qZ,
                            W: () => HZ,
                            Wb: () => BZ,
                            Y: () => iZ,
                            Yb: () => mZ,
                            _: () => pZ,
                            bb: () => aZ,
                            d: () => AZ,
                            dc: () => lZ,
                            e: () => bZ,
                            f: () => JZ,
                            fb: () => GZ,
                            g: () => cZ,
                            gc: () => LZ,
                            h: () => oZ,
                            hb: () => EZ,
                            ic: () => eZ,
                            kc: () => DZ,
                            l: () => nZ,
                            lb: () => gf,
                            mb: () => CZ,
                            mc: () => VZ,
                            nb: () => KZ,
                            o: () => uZ,
                            ob: () => IZ,
                            pc: () => xZ,
                            q: () => XZ,
                            rb: () => gZ,
                            sb: () => rZ,
                            sc: () => af,
                            t: () => MZ,
                            uc: () => jZ,
                            vb: () => tZ,
                            vc: () => Zf,
                            w: () => rf,
                            wb: () => NZ,
                            yc: () => ff,
                            z: () => hZ
                          });
                          const aZ = 38,
                            sZ = 33.333333333333336,
                            GZ = {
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
                            pZ = {
                              NotYet: 0,
                              Drawn: 1,
                              Backstop: 2,
                              HeldBackstop: 3
                            },
                            yZ = {
                              NotDrawn: 0,
                              Drawn: 1,
                              Paced: 2
                            },
                            rZ = {
                              Refused: 0,
                              Drawn: 1,
                              Paced: 2,
                              NotDrawn: 3
                            },
                            NZ = {
                              AheadMask: 15,
                              Defaulted: 128,
                              LagsShift: 8,
                              CountMask: 4095
                            },
                            gZ = {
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
                            IZ = {
                              PlayerBound: 32,
                              JoinPreload: 64
                            },
                            CZ = 20,
                            KZ = {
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
                              OldestRequestMs: 19
                            },
                            vZ = {
                              Look: 0,
                              Remesh: 1,
                              CameraSet: 2,
                              Break: 3
                            },
                            uZ = {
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
                            qZ = {
                              Default: 0,
                              Cell: 1,
                              Area: 2,
                              Type: 3
                            },
                            zZ = {
                              Length: 1,
                              NotFinite: 2,
                              ZeroDirection: 3,
                              OutOfRange: 4,
                              UnknownKind: 5
                            },
                            hZ = {
                              SetCamDir: 1,
                              SetCameraZoom: 2,
                              PlayerZoom: 3,
                              ForcedDirection: 4,
                              ScriptedPose: 449
                            },
                            oZ = {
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
                            nZ = {
                              LabLow: 0,
                              Default: 1,
                              High: 2,
                              LowPack: 3,
                              Phone: 4,
                              PhoneLowPack: 5
                            },
                            JZ = {
                              LowPack: 0,
                              Phone: 0,
                              PhoneLowPack: 0
                            },
                            cZ = 16,
                            bZ = 524288,
                            AZ = 1048576,
                            WZ = 8,
                            SZ = 1,
                            LZ = {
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
                            eZ = {
                              Empty: 1,
                              OldGeneration: 2,
                              Waiting: 4,
                              KeptLast: 8
                            },
                            MZ = 6,
                            XZ = 1,
                            dZ = {
                              SetCamDir: 0,
                              Forced: 1,
                              ScriptedTake: 2,
                              ScriptedPose: 3,
                              ScriptedRelease: 4
                            },
                            EZ = {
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
                            tZ = {
                              Frame: 1,
                              Open: 2,
                              Close: 3
                            },
                            iZ = {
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
                            HZ = {
                              EntityInfo: 1,
                              EntityTable: 2,
                              CoreErrors: 4,
                              Other: 8,
                              NetSession: 16,
                              ItemsUi: 32,
                              PlayerHud: 64,
                              GameCalls: 128
                            },
                            PZ = 4,
                            UZ = 4,
                            kZ = 65535,
                            VZ = {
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
                            DZ = {
                              Busy: 0,
                              Range: 1,
                              OtherBody: 2,
                              TooLarge: 3,
                              Corrupt: 4,
                              Ended: 5
                            },
                            YZ = 88,
                            OZ = 0,
                            FZ = 24,
                            TZ = 48,
                            RZ = 80,
                            mZ = {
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
                            lZ = {
                              ToggleRecording: 0,
                              SaveClip: 1,
                              ViewerOpened: 2,
                              ViewerClosed: 3
                            },
                            xZ = {
                              Clip: 0,
                              Recording: 1,
                              Edited: 2
                            },
                            wZ = {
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
                            jZ = {
                              Cleared: 0,
                              Text: 1,
                              Int: 2,
                              Double: 3
                            },
                            BZ = 65535,
                            Zf = {
                              FlyingText: 1,
                              PlayerKilled: 2,
                              Killfeed: 3
                            },
                            ff = {
                              None: 0,
                              Paused: 1,
                              Playing: 2,
                              Cropping: 3,
                              Loading: 4
                            },
                            Qf = 2,
                            af = {
                              UiText: 0,
                              Environment: 6,
                              Hud: 12,
                              Count: 19
                            },
                            sf = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
                            Gf = {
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
                            pf = {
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
                            yf = {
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
                            rf = 8,
                            Nf = {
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
                            gf = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
                        }, 8367: (ZZ, fZ, QZ) => {
                          QZ.d(fZ, {
                            B: () => LZ,
                            F: () => eZ,
                            J: () => hZ,
                            K: () => pZ,
                            N: () => yZ,
                            P: () => WZ,
                            c: () => AZ,
                            e: () => nZ,
                            f: () => XZ,
                            j: () => MZ,
                            l: () => zZ,
                            n: () => cZ,
                            p: () => oZ,
                            t: () => JZ,
                            x: () => SZ
                          });
                          var aZ = QZ(8376);
                          const sZ = {
                            lockPointer: () => !1,
                            unlockPointer: () => {},
                            leaveGame: () => {}
                          };
                          let GZ = sZ;

                          function pZ(ZZ) {
                            GZ = null !== ZZ && void 0 !== ZZ ? ZZ : sZ
                          }

                          function yZ() {
                            return GZ
                          }
                          const rZ = new Set,
                            NZ = new Set;
                          let gZ = -1;
                          const IZ = new Set,
                            CZ = new Set;
                          let KZ = 0,
                            vZ = 0;
                          const uZ = new Set,
                            qZ = new Set;

                          function zZ(ZZ) {
                            return rZ.add(ZZ), () => {
                              rZ.delete(ZZ)
                            }
                          }

                          function hZ(ZZ, fZ) {
                            for (const aZ of rZ) try {
                              aZ(ZZ)
                            } catch (QZ) {
                              fZ(QZ)
                            }
                          }

                          function oZ(ZZ) {
                            return NZ.add(ZZ), () => {
                              NZ.delete(ZZ)
                            }
                          }

                          function nZ(ZZ, fZ) {
                            const QZ = gZ < 0 ? 0 : ZZ - gZ;
                            gZ = ZZ;
                            for (const sZ of NZ) try {
                              sZ(QZ)
                            } catch (aZ) {
                              fZ(aZ)
                            }
                          }

                          function JZ(ZZ) {
                            return IZ.add(ZZ), () => {
                              IZ.delete(ZZ)
                            }
                          }

                          function cZ(ZZ) {
                            return CZ.add(ZZ), () => {
                              CZ.delete(ZZ)
                            }
                          }
                          let bZ = 0;

                          function AZ(ZZ) {
                            bZ += ZZ
                          }

                          function WZ() {
                            const ZZ = bZ;
                            return bZ = 0, ZZ
                          }

                          function SZ(ZZ) {
                            return uZ.add(ZZ), () => {
                              uZ.delete(ZZ)
                            }
                          }

                          function LZ(ZZ) {
                            return qZ.add(ZZ), () => {
                              qZ.delete(ZZ)
                            }
                          }

                          function eZ() {
                            KZ = 0, vZ = 0, gZ = -1
                          }

                          function MZ(ZZ, fZ) {
                            if ("paced" === ZZ) return vZ += fZ, null;
                            if ("drawn" !== ZZ && "skipped" !== ZZ) return null;
                            const QZ = fZ + vZ;
                            return vZ = 0, QZ
                          }

                          function XZ(ZZ, fZ, QZ, sZ) {
                            const GZ = (0, aZ.f)(fZ),
                              pZ = ZZ > 0 ? performance.now() : 0;
                            for (let aZ = 0; aZ < ZZ; aZ++)
                              for (const ZZ of uZ) try {
                                ZZ()
                              } catch (yZ) {
                                sZ(yZ)
                              }
                            if (ZZ > 0 && AZ(performance.now() - pZ), null !== QZ) {
                              for (const ZZ of IZ) try {
                                ZZ(QZ)
                              } catch (yZ) {
                                sZ(yZ)
                              }
                              KZ += QZ
                            }
                            if ("drawn" === fZ) {
                              const ZZ = KZ;
                              KZ = 0;
                              for (const fZ of CZ) try {
                                fZ(ZZ)
                              } catch (yZ) {
                                sZ(yZ)
                              }
                            }
                            for (const aZ of qZ) try {
                              aZ(ZZ, GZ)
                            } catch (yZ) {
                              sZ(yZ)
                            }
                          }
                        }, 8389: (ZZ, fZ, QZ) => {
                          QZ.d(fZ, {
                            b: () => rZ,
                            d: () => GZ,
                            h: () => yZ
                          });
                          var aZ = QZ(4543),
                            sZ = QZ(8393);

                          function GZ(ZZ) {
                            let {
                              action: fZ,
                              flags: QZ
                            } = ZZ;
                            return "mid-fire" === fZ && 0 !== (QZ & aZ.e.AltLeftClick)
                          }
                          const pZ = new Set;

                          function yZ(ZZ) {
                            return pZ.add(ZZ), () => {
                              pZ.delete(ZZ)
                            }
                          }

                          function rZ(ZZ) {
                            const fZ = sZ.d[255 & ZZ];
                            if (void 0 === fZ) return;
                            const QZ = ZZ >>> 8 & 255,
                              GZ = {
                                action: fZ,
                                down: 0 !== (QZ & aZ.e.Down),
                                flags: QZ,
                                press: ZZ >>> 16
                              };
                            for (const aZ of pZ) aZ(GZ)
                          }
                        }, 8393: (ZZ, fZ, QZ) => {
                          QZ.d(fZ, {
                            d: () => sZ,
                            h: () => GZ,
                            j: () => pZ,
                            l: () => aZ,
                            p: () => yZ
                          });
                          const aZ = {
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
                            sZ = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
                            GZ = {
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
                            pZ = {
                              jump: [188],
                              crouch: [189],
                              SwapCameraZoom: [190],
                              Zoom: [191],
                              "primary-fire": [195],
                              "alt-fire": [196]
                            },
                            yZ = [16]
                        }, 8169: (ZZ, fZ, QZ) => {
                          QZ.d(fZ, {
                            b: () => yZ,
                            d: () => pZ,
                            e: () => NZ
                          });
                          var aZ = QZ(4543),
                            sZ = QZ(4548);
                          const GZ = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

                          function pZ(ZZ) {
                            return ZZ instanceof HTMLElement && (!!(ZZ.isContentEditable || ZZ instanceof HTMLTextAreaElement || ZZ instanceof HTMLSelectElement) || ZZ instanceof HTMLInputElement && !GZ.has(ZZ.type))
                          }

                          function yZ(ZZ) {
                            let fZ = null;
                            const QZ = QZ => {
                                const sZ = pZ(QZ);
                                sZ !== fZ && (fZ = sZ, ZZ(aZ.l.UiCapture, aZ.B.Keyboard, 0, 0, sZ ? aZ.B.Keyboard : 0))
                              },
                              sZ = ZZ => {
                                QZ(ZZ.target)
                              },
                              GZ = ZZ => {
                                QZ(ZZ.relatedTarget)
                              },
                              yZ = () => {
                                QZ(document.activeElement)
                              },
                              rZ = {
                                capture: !0,
                                passive: !0
                              };
                            return document.addEventListener("focusin", sZ, rZ), document.addEventListener("focusout", GZ, rZ), document.addEventListener("keydown", yZ, rZ), QZ(document.activeElement), () => {
                              document.removeEventListener("focusin", sZ, rZ), document.removeEventListener("focusout", GZ, rZ), document.removeEventListener("keydown", yZ, rZ)
                            }
                          }
                          const rZ = new Map;

                          function NZ(ZZ, fZ) {
                            var QZ;
                            let aZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
                            rZ.set(aZ, (null !== (QZ = rZ.get(aZ)) && void 0 !== QZ ? QZ : 0) & ~ZZ | fZ & ZZ);
                            let GZ = 0;
                            for (const sZ of rZ.values()) GZ |= sZ;
                            return (0, sZ.u)(ZZ, GZ & ZZ)
                          }
                        }, 8460: (ZZ, fZ, QZ) => {
                          function aZ(ZZ) {
                            return {
                              notAfter: ZZ
                            }
                          }
                          QZ.d(fZ, {
                            e: () => rZ,
                            h: () => NZ,
                            j: () => yZ,
                            k: () => aZ,
                            o: () => sZ,
                            p: () => GZ,
                            q: () => pZ,
                            s: () => gZ,
                            t: () => IZ
                          });
                          const sZ = aZ("\\w$."),
                            GZ = aZ("\\w.,");

                          function pZ(ZZ) {
                            return fZ => rZ(fZ, ZZ)
                          }

                          function yZ(ZZ) {
                            return fZ => !ZZ.test(fZ.input.slice(0, fZ.index))
                          }

                          function rZ(ZZ, fZ) {
                            return ZZ.index > 0 && new RegExp(`[${fZ}]`).test(ZZ.input[ZZ.index - 1])
                          }

                          function NZ(ZZ, fZ, QZ) {
                            return function(ZZ) {
                              return void 0 !== ZZ && "function" !== typeof ZZ
                            }(QZ) ? function(ZZ, fZ, QZ) {
                              const aZ = fZ.flags.replace(/[gy]/g, ""),
                                sZ = new RegExp(`[^${QZ}](?:${fZ.source})`, `${aZ}g`),
                                GZ = [],
                                pZ = QZ => {
                                  const aZ = QZ.index + QZ[0].length;
                                  return ("" === QZ[0] ? CZ(ZZ, fZ, aZ) : aZ) - 1
                                },
                                yZ = new RegExp(`(?:${fZ.source})`, `${aZ}y`).exec(ZZ);
                              if (yZ) {
                                if (GZ.push(yZ), !fZ.global) return GZ;
                                sZ.lastIndex = pZ(yZ)
                              }
                              for (let rZ = sZ.exec(ZZ); rZ; rZ = sZ.exec(ZZ)) {
                                const QZ = CZ(ZZ, fZ, rZ.index) - rZ.index;
                                if (rZ[0] = rZ[0].slice(QZ), rZ.index += QZ, GZ.push(rZ), !fZ.global) break;
                                sZ.lastIndex = pZ(rZ)
                              }
                              return GZ
                            }(ZZ, fZ, QZ.notAfter) : function(ZZ, fZ, QZ) {
                              const aZ = new RegExp(fZ.source, `${fZ.flags.replace(/[gy]/g,"")}g`),
                                sZ = [];
                              for (let GZ = aZ.exec(ZZ); GZ; GZ = aZ.exec(ZZ))
                                if (!QZ || QZ(GZ)) {
                                  if (sZ.push(GZ), !fZ.global) break;
                                  "" === GZ[0] && (aZ.lastIndex = CZ(ZZ, fZ, aZ.lastIndex))
                                } else aZ.lastIndex = CZ(ZZ, fZ, GZ.index);
                              return sZ
                            }(ZZ, fZ, QZ)
                          }

                          function gZ(ZZ, fZ, QZ, aZ) {
                            let sZ = "",
                              GZ = 0;
                            for (const pZ of NZ(ZZ, fZ, QZ)) sZ += ZZ.slice(GZ, pZ.index) + aZ(pZ), GZ = pZ.index + pZ[0].length;
                            return sZ + ZZ.slice(GZ)
                          }

                          function IZ(ZZ, fZ, QZ) {
                            const aZ = [];
                            let sZ = 0;
                            for (const GZ of NZ(ZZ, fZ, QZ)) aZ.push(ZZ.slice(sZ, GZ.index)), sZ = GZ.index + GZ[0].length;
                            return [...aZ, ZZ.slice(sZ)]
                          }

                          function CZ(ZZ, fZ, QZ) {
                            var aZ;
                            return QZ + (fZ.unicode && (null !== (aZ = ZZ.codePointAt(QZ)) && void 0 !== aZ ? aZ : 0) > 65535 ? 2 : 1)
                          }
                        }, 8407: (ZZ, fZ, QZ) => {
                          QZ.d(fZ, {
                            b: () => aZ
                          });
                          const aZ = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
                        }, 8329: ZZ => {
                          ZZ.exports = "// The Bloxd shader pack API, apiVersion 5. Read-only, prepended to all packs.\n\n// Engine-defined only. Can be checked with #ifdef/#ifndef BLOXD_* ... #endif.\n#define BLOXD_STRICT      // Defined in strict games, which enforce visibility.\n#define BLOXD_ALPHA       // Defined for liquids and non-strict games.\n#define BLOXD_SCENE_DEPTH // Defined for liquids, enabling bloxdOpaqueBehind().\n\nconst bloxdPi: f32 = 3.1415926535898;\nconst bloxdTau: f32 = 6.2831853071796;\n\n// Blocks along each side of a chunk.\nconst bloxdChunkSize: i32 = 32;\n\n// These functions return the same value for the entire frame.\n\n// The camera's render position.\nfn bloxdEyePosition() -> vec3f { ... }\n\n// Integer distance, in blocks: render position + this offset = world position.\n// Changes as the player travels, so render positions stay close to 0,0,0.\n// See bloxdWorldPosition for one way to use it.\nfn bloxdRenderOffset() -> vec3i { ... }\n\n// The unit vector towards the sun, in world orientation; 0 when there's no sun.\n// It's below the horizon (y < 0) at night. The moon is always opposite it.\nfn bloxdSunDirection() -> vec3f { ... }\n\n// The unit vector pointing away from bloxdShadow's light, in world orientation.\n// From the sun by day (or skybox), and the moon by night. Never points upwards.\nfn bloxdShadowDirection() -> vec3f { ... }\n\n// Seconds since the page loaded. As an f32, it has sub-millisecond precision\n// for the first 4.5 hours. Get a recurring timer using bloxdSeconds() % period.\nfn bloxdSeconds() -> f32 { ... }\n\n// Whether block and sky lighting is on. When it's off, BloxdLightIn's\n// blockLight and heldLight are 0, and its skyLight and light colours are 1.\nfn bloxdLit() -> bool { ... }\n\n// What kind of block, item or lifeform a face is. Any number of flags may be\n// set, possibly even none. For example, sandstone is sand and rock.\nstruct BloxdFlags {\n    opaque: bool,     // Opaque blocks, i.e. full cubes with no gaps or holes.\n    emissive: bool,   // Blocks that emit light, e.g. lava and glowing ores.\n    vegetation: bool, // Leaves, grass blocks and leafy plants, e.g. tall grass.\n    dirt: bool,       // Soil, grass blocks included. Rocky Dirt is rock too.\n    sand: bool,       // Sand, Red Sand and every sandstone, which is rock too.\n    rock: bool,       // Stone variants, and more, e.g. gravel, ores and magma.\n\n    // Drawn as block models, so never part of terrain or flagged as opaque.\n    slab: bool,       // Half blocks.\n    stairs: bool,     // Stairs and corner stairs.\n    flat: bool,       // Planes, e.g. tall grass, flowers, crops and cobwebs.\n\n    placed: bool,     // Blocks placed as part of chunks. Not items or vehicles.\n    held: bool,       // Items in a hand, in first or third person.\n    dropped: bool,    // Dropped items, on the ground, on a belt or in a pipe.\n    thrown: bool,     // Items in flight, e.g. snowballs, arrows and rockets.\n\n    lifeform: bool,   // Players, mobs and NPCs. Includes armour and cosmetics.\n\n    flowing: bool,    // Flowing or falling water and lava.\n}\n\n// Convert a render position to a world position, with possible f32 inaccuracy.\nfn bloxdWorldPosition(position: vec3f) -> vec3f {\n    return position + vec3f(bloxdRenderOffset());\n}\n\n// Smooth value noise: 4 independent channels, each 0-1, equal to\n// bloxdValueNoise2dLattice at integer coordinates. Repeats every 256 in x and\n// y. It blends in 1/256 steps, so stretching a small range of it shows bands.\nfn bloxdValueNoise2d(p: vec2f) -> vec4f { ... }\n\n// Random values at integer coordinates, the same in every frame and program:\n// 4 independent channels, each 0-1 in 256 levels. Repeats every 256 in x and\n// y. A cheap hash, e.g. a random value per block.\nfn bloxdValueNoise2dLattice(point: vec2i) -> vec4f { ... }\n\n// Smooth value noise in 3D: 4 independent channels, each 0-1. Repeats every\n// 256 along x, y and z, though slanted cuts and volumes wider than about 43\n// can show shifted copies, as can a 2D picture with time as z.\nfn bloxdValueNoise3d(p: vec3f) -> vec4f {\n    let z = floor(p.z);\n    let t = p.z - z;\n    let shift = vec2f(37.0, 81.0);\n    // Integer shifts wrapped to 0-255, exact for |z| < 65536.\n    let low = fract(z * shift / 256.0) * 256.0;\n    let high = fract((z + 1.0) * shift / 256.0) * 256.0;\n    let blend = t * t * (3.0 - 2.0 * t);\n    let lower = bloxdValueNoise2d(p.xy + low);\n    let upper = bloxdValueNoise2d(p.xy + high);\n    return mix(lower, upper, blend);\n}\n\n// bloxdValueNoise2d(p).x and its slope, as (value, d/dx, d/dy), in one read,\n// e.g. for a surface's tilt. Its value is within 2/255 of bloxdValueNoise2d's,\n// without its 1/256 steps. d/dx is 0 at integer x, and d/dy at integer y.\nfn bloxdValueNoise2dSlope(p: vec2f) -> vec3f { ... }\n\n// Smooth gradient noise (simplex): one channel, 0-1, centred on 0.5 and\n// mostly within 0.2-0.8. Repeats every 209 along three slanted directions.\nfn bloxdGradientNoise2d(p: vec2f) -> f32 {\n    let s = floor(p + dot(p, vec2f(0.366025403784439)));\n    let x0 = p - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    let g0 = bloxdValueNoise2dLattice(c).xy * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(c + vec2i(i1)).xy * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(c + 1).xy * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let n = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 2D that tiles every period (both > 0): 2\n// independent channels, each 0-1, centred on 0.5, with features about 0.7\n// across, stretched to fit whole grid cells into each period. Periods up to\n// 100 each way don't repeat within. For periods 1-64, seeds at least twice\n// the larger period apart (mod 256) give unrelated noise; closer ones can\n// give shifted copies.\nfn bloxdGradientNoise2dPeriodic(p: vec2f, period: vec2f, seed: vec2i) -> vec2f {\n    let steps = max(round(period * vec2f(1.2247449, 0.70710678)), vec2f(1.0));\n    // Wrapped to one period first, so far out only this division rounds.\n    let r = p / period;\n    let ab = (r - floor(r)) * steps * vec2f(0.577350269189626, 1.0);\n    let q = vec2f(ab.x + ab.y, ab.x - ab.y);\n    let s = floor(q + dot(q, vec2f(0.366025403784439)));\n    let x0 = q - s + dot(s, vec2f(0.211324865405187));\n    let i1 = select(vec2f(0.0, 1.0), vec2f(1.0, 0.0), x0.x > x0.y);\n    let x1 = x0 - i1 + 0.211324865405187;\n    let x2 = x0 - 0.577350269189626;\n    let c = vec2i(s);\n    // Corners wrap to the period as i + j and i - j do: the first by its\n    // remainder, the others 0-2 steps on along i + j and -1-1 along i - j.\n    let wrap = vec2i(steps);\n    let span = 2 * wrap;\n    let m = (vec2i(c.x + c.y, c.x - c.y) + wrap) % span;\n    let first = select(m, m + span, m < vec2i(0)) - wrap;\n    var u = first.x + vec3i(0, 1, 2);\n    var v = first.y + vec3i(0, i32(i1.x) - i32(i1.y), 0);\n    u = select(u, u - span.x, u >= vec3i(wrap.x));\n    v = select(v, v - span.y, v >= vec3i(wrap.y));\n    v = select(v, v + span.y, v < vec3i(-wrap.y));\n    // u + v is even, so the shifts halve exactly.\n    let tx = ((u + v) >> vec3u(1u)) + seed.x;\n    let ty = ((u - v) >> vec3u(1u)) + seed.y;\n    let g0 = bloxdValueNoise2dLattice(vec2i(tx.x, ty.x)) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(vec2i(tx.y, ty.y)) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(vec2i(tx.z, ty.z)) * 2.0 - 1.0;\n    let d = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let nx = vec3f(dot(g0.xy, x0), dot(g1.xy, x1), dot(g2.xy, x2));\n    let ny = vec3f(dot(g0.zw, x0), dot(g1.zw, x1), dot(g2.zw, x2));\n    var w = max(0.5 - d, vec3f(0.0));\n    w = w * w;\n    return saturate(0.5 + 36.0 * vec2f(dot(w * w, nx), dot(w * w, ny)));\n}\n\n// Smooth gradient noise (simplex) in 3D: one channel, 0-1, centred on 0.5\n// and mostly within 0.25-0.75; 0.5 at its grid's corners, e.g. at integer\n// coordinates that sum to a multiple of 3. Repeats along slanted directions,\n// the shortest about 34; a plane of constant z only every 362.\nfn bloxdGradientNoise3d(p: vec3f) -> f32 {\n    let s = floor(p + dot(p, vec3f(1.0 / 3.0)));\n    let x0 = p - s + dot(s, vec3f(1.0 / 6.0));\n    // One strict test, so ties (as at every integer p) step along x, then y.\n    let e = vec3f(step(x0.yz, x0.xy), select(0.0, 1.0, x0.z > x0.x));\n    let i1 = e * (1.0 - e.zxy);\n    let i2 = 1.0 - e.zxy * (1.0 - e);\n    let x1 = x0 - i1 + 1.0 / 6.0;\n    let x2 = x0 - i2 + 1.0 / 3.0;\n    let x3 = x0 - 0.5;\n    let k = vec2i(15, 109);\n    let c = vec3i(s);\n    let a = c.xy + c.z * k;\n    let o1 = vec3i(i1);\n    let o2 = vec3i(i2);\n    let g0 = bloxdValueNoise2dLattice(a).xyz * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1.xy + o1.z * k).xyz * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2.xy + o2.z * k).xyz * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + 1 + k).xyz * 2.0 - 1.0;\n    let d = vec4f(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3));\n    let n = vec4f(dot(g0, x0), dot(g1, x1), dot(g2, x2), dot(g3, x3));\n    var w = max(0.5 - d, vec4f(0.0));\n    w = w * w;\n    return saturate(0.5 + 33.0 * dot(w * w, n));\n}\n\n// Smooth gradient noise (simplex) in 4D: one channel, 0-1, centred on 0.5\n// and mostly within 0.3-0.7. Repeats along slanted directions, the shortest\n// about 14; a 3D cut of constant w only every 362. E.g. for seamless 2D loops,\n// with time on a circle in z and w.\nfn bloxdGradientNoise4d(p: vec4f) -> f32 {\n    let s = floor(p + dot(p, vec4f(0.309016994374947)));\n    let x0 = p - s + dot(s, vec4f(0.138196601125011));\n    // Each axis's rank by offset: corners step along the largest first.\n    let isX = step(x0.yzw, x0.xxx);\n    let isYZ = step(x0.zww, x0.yyz);\n    let rank = vec4f(isX.x + isX.y + isX.z, 1.0 - isX.x + isYZ.x + isYZ.y,\n        2.0 - isX.y - isYZ.x + isYZ.z, 3.0 - isX.z - isYZ.y - isYZ.z);\n    let i1 = saturate(rank - 2.0);\n    let i2 = saturate(rank - 1.0);\n    let i3 = saturate(rank);\n    let x1 = x0 - i1 + 0.138196601125011;\n    let x2 = x0 - i2 + 0.276393202250021;\n    let x3 = x0 - i3 + 0.414589803375032;\n    let x4 = x0 - 0.447213595499958;\n    let kz = vec2i(15, 109);\n    let kw = vec2i(195, 223);\n    let c = vec4i(s);\n    let a = c.xy + c.z * kz + c.w * kw;\n    let j1 = vec4i(i1);\n    let j2 = vec4i(i2);\n    let j3 = vec4i(i3);\n    let o1 = j1.xy + j1.z * kz + j1.w * kw;\n    let o2 = j2.xy + j2.z * kz + j2.w * kw;\n    let o3 = j3.xy + j3.z * kz + j3.w * kw;\n    let g0 = bloxdValueNoise2dLattice(a) * 2.0 - 1.0;\n    let g1 = bloxdValueNoise2dLattice(a + o1) * 2.0 - 1.0;\n    let g2 = bloxdValueNoise2dLattice(a + o2) * 2.0 - 1.0;\n    let g3 = bloxdValueNoise2dLattice(a + o3) * 2.0 - 1.0;\n    let g4 = bloxdValueNoise2dLattice(a + 1 + kz + kw) * 2.0 - 1.0;\n    let d0 = vec3f(dot(x0, x0), dot(x1, x1), dot(x2, x2));\n    let d1 = vec2f(dot(x3, x3), dot(x4, x4));\n    let n0 = vec3f(dot(g0, x0), dot(g1, x1), dot(g2, x2));\n    let n1 = vec2f(dot(g3, x3), dot(g4, x4));\n    var w0 = max(0.5 - d0, vec3f(0.0));\n    var w1 = max(0.5 - d1, vec2f(0.0));\n    w0 = w0 * w0;\n    w1 = w1 * w1;\n    return saturate(0.5 + 32.0 * (dot(w0 * w0, n0) + dot(w1 * w1, n1)));\n}\n\n// Texels along each side of the cloud texture.\nconst bloxdCloudTextureSize: i32 = 512;\n\n// The value the pack's bloxdCloudTexture hook gave this texel of the cloud\n// texture, which wraps. It's baked once: to move a pattern, offset the texels\n// you read. For no seam, the hook must repeat every bloxdCloudTextureSize too.\nfn bloxdCloudTexel(texel: vec2i) -> f32 { ... }\n\n// The signed distance, in texels, from a texel to the nearest of the other\n// kind (bloxdCloudTexture's values above 0 are one kind, the rest the other;\n// NaN may count as either), as the larger of |dx| and |dy|: negative from a\n// texel above 0, -1 or 1 beside an edge, capped at 16 either way. 0 where the\n// engine couldn't work it out.\nfn bloxdCloudSignedDistance(texel: vec2i) -> f32 { ... }\n\n// bloxdCloudSignedDistance counting only the texels ahead: those in the\n// quadrant the signs of direction point into, its edges along x and y included\n// (a 0 in direction counts as negative). From a texel where it's r, a march\n// that way, one texel along x or y at a time, can skip its next |r| - 1 steps.\nfn bloxdCloudSignedDistanceAhead(texel: vec2i, direction: vec2f) -> f32 { ... }\n\n// Using a fragment's position and normal, identify the block's world position.\n// Terrain looks half a block behind the face, and models 1/64 behind. Where\n// that point is inside a placed block model's own block, it gives that block.\nfn bloxdFragmentBlockPosition(position: vec3f, normal: vec3f) -> vec3i { ... }\n\nstruct BloxdVertexIn {\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n}\n\nstruct BloxdVertex {\n    position: vec3f,      // The render position output. Normals don't change.\n}\n\nstruct BloxdSurfaceIn {\n    colour: vec3f,        // RGB colour = texture * tint * ambient occlusion.\n    alpha: f32,           // Opacity.\n\n    // Enchanted items and armour only, all 0 for anything else.\n    enchantTier: u32,     // 1-5 for Tier 1-5.\n    enchantColour: vec4f, // RGB enchant colour, and its animated alpha.\n    enchantSpeed: f32,    // How fast the pattern moves, faster at higher tiers.\n\n    // Players and mobs only, 0 for anything else: RGB overlay colour, e.g. the\n    // red flash when hurt, and its alpha. bloxdLitColour mixes it into colour.\n    overlayColour: vec4f,\n\n    // These mean the same as in BloxdVertexIn, after the vertex hook.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n\n    // These are all 0 if the face has no texture. Most models use textureId 0.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\n// Each textureId has a name: bloxdTextureId followed by its texture pack file\n// name, e.g. bloxdTextureIdGrassTop for grass_top.png. For animated textures,\n// skip the frame number, e.g. bloxdTextureIdLava for lava0.png to lava7.png.\n// After bloxdTextureId, case and underscores don't matter.\n// See BLOCK_TEXTURES.md for a list of textureId names.\n\n// Raw RGBA colour of textureId at the given uv coordinates and round(mipLevel).\n// For animated textures, it takes the current animation frame into account.\n// Before tint and ambient occlusion. White if the face has no texture.\n// Faces with a texture of their own rather than an atlas one (players, mobs,\n// plants and other models) read it with textureId 0; other IDs read white.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexel(textureId: u32, uv: vec2f, mipLevel: f32) -> vec4f { ... }\n\n// Texel width and height of the textures bloxdTexel reads for round(mipLevel):\n// atlas textures, which all share the same size, or a face's own texture, e.g.\n// one player's skin. 1 by 1 for faces without any texture.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTextureSize(mipLevel: f32) -> vec2u { ... }\n\n// The 3x3 texels around uv, as bloxdTexel reads them at round(mipLevel): entry\n// (dy + 1) * 3 + dx + 1 is dx texels along u and dy along v, so [4] is uv's.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdTexelNeighbourhood(textureId: u32, uv: vec2f, mipLevel: f32) -> array<vec4f, 9> { ... }\n\nstruct BloxdSurface {\n    colour: vec3f,        // RGB colour output.\n#ifdef BLOXD_ALPHA\n    alpha: f32,           // Opacity output.\n#endif\n    emission: vec3f,      // Emissive RGB, added after lighting, before fog.\n    enchantColour: vec4f, // Enchant output, mixed in by bloxdLitColour.\n    overlayColour: vec4f, // Overlay output, mixed in by bloxdLitColour.\n}\n\n// blockLight, skyLight and heldLight are 0-1, from the 0-15 light levels on an\n// ease-out curve, e.g. 6->0.45, 12->0.92. They all exclude ambientLightColour.\n// bloxdLitColour lights a surface from these as the engine does.\nstruct BloxdLightIn {\n    litColour: vec3f,  // Lit and enchanted RGB colour, before emission and fog.\n    directional: f32,  // Summed Lambert from directional lights; 0 if none.\n    diffuse: vec3f,    // The material's RGB response to directional light.\n    emissive: vec3f,   // The material's RGB glow, added to directional light.\n    ambient: vec3f,    // RGB ambient colour, added to directional light.\n    blockLight: vec3f, // RGB block light; 0 when !bloxdLit().\n    skyLight: f32,     // Sky light; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n    skyLightColour: vec3f, // RGB colour of skyLight; 1 when !bloxdLit().\n    heldLight: vec3f,  // RGB held light; 0 when !bloxdLit() or no light held.\n    fogColour: vec3f,  // The game's RGB fog colour; 0 when the game has no fog.\n    fogAlpha: f32,     // 0 = no fog, 1 = only fogColour.\n\n    // These are the same as in BloxdSurfaceIn.\n    position: vec3f,      // Render position.\n    normal: vec3f,        // Unit vector pointing away from the face.\n    localPosition: vec3f, // A model's local coordinates. 0 for terrain/liquid.\n    flags: BloxdFlags,    // What kind of block, item or lifeform.\n    textureId: u32,       // This face's texture. Compare with bloxdTextureId*.\n    textureRotation: u32, // Quarter turns clockwise, which bloxdTexel applies.\n    uv: vec2f,            // The texture spans 0-1. fract(uv) is drawn.\n    mipLevel: f32,        // Texture mipmap level. 0 = full size, 1 = half, etc.\n}\n\nstruct BloxdLight {\n    colour: vec3f, // Final RGB colour, emission and fog included.\n}\n\n// Sunlight or moonlight reaching this fragment, along bloxdShadowDirection():\n// 0 in shadow, 1 lit. Falls as the sun or moon sets, and as faces turn away.\n// 1 on flags.emissive faces.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdShadow() -> f32 { ... }\n\n// Like bloxdShadow, but at a point between the camera (t = 0) and the fragment\n// (t = 1), t clamped. Blurred to whole blocks; players, mobs, items cast none.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadow(t: f32) -> f32 { ... }\n\n// The mean of bloxdAirShadow((i + offset) / count) for i = 0 to count - 1, in\n// one call. offset is clamped to 0-1, and count to 1 to 2^24.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdAirShadowSteps(offset: f32, count: u32) -> f32 { ... }\n\n#ifdef BLOXD_SCENE_DEPTH\n// The nearest opaque surface behind this fragment.\n// Only valid in surface and light hooks, and in functions those hooks call.\nfn bloxdOpaqueBehind() -> BloxdOpaqueBehind { ... }\n#endif\n\nstruct BloxdOpaqueBehind {\n    hit: bool,       // False where nothing opaque is behind (sky).\n    position: vec3f, // The render position; 0 when !hit.\n    distance: f32,   // From the camera; 0 when !hit.\n}\n\n// The sky's colour in a direction, e.g. for reflections: what bloxdSkyLight\n// returns, or the skybox's in games with one. It has the Earth sky's small sun\n// disc, but not the fog or the day/night cycle's stars, sun and moon drawn over\n// the sky; in UI previews, one daytime colour. Where bloxdSkyLight discards,\n// so does the caller. Only valid in surface and light hooks other than\n// bloxdSkyLight, and in functions those hooks call.\nfn bloxdSky(direction: vec3f) -> vec3f { ... }\n\n// The Earth sky's colour at sky.position, as the engine draws it from sky's\n// luminance, turbidity, rayleigh, yCameraOffset and tint. For a sky of your\n// own, start from it and overwrite the colour.\nfn bloxdDefaultSkyLight(sky: BloxdSkyIn) -> BloxdSky { ... }\n\n// Sets how much of this sky pixel is covered, from 0 (clear, the default) to\n// 1; the last call counts. The stars, sun and moon show only through the share\n// left clear. Only the sky hook can use it; through bloxdSky it does nothing.\nfn bloxdSetCloudCover(cover: f32) { ... }\n\nstruct BloxdSkyIn {\n    position: vec3f,       // A render position on the Earth sky, far away.\n    direction: vec3f,      // Unit vector from the camera towards position.\n    screenPosition: vec2f, // This pixel, in pixels from the top left.\n\n    // The game's settings for the Earth sky, which bloxdDefaultSkyLight reads.\n    luminance: f32,        // Exposure, above 0: lower is brighter.\n    turbidity: f32,        // Haze: higher is hazier.\n    rayleigh: f32,         // Air scattering: higher is more saturated.\n    yCameraOffset: f32,    // Blocks below the camera the sky is seen from.\n    tint: vec3f,           // RGB colour the sky is multiplied by.\n\n    // Drawn over the sky after this hook, in order: fog, then the day/night\n    // cycle's stars, then its sun and moon. Opacities are 0 when hidden.\n    fogColour: vec3f,      // The game's RGB fog colour; 0 when it has no fog.\n    fogAlpha: f32,         // 0 = no fog, 1 = only fogColour.\n    sunOpacity: f32,\n    moonOpacity: f32,\n    starOpacity: f32,\n\n    // The game's light colours, as BloxdLightIn has them on lit blocks.\n    skyLightColour: vec3f,     // RGB colour of skyLight; 1 when !bloxdLit().\n    ambientLightColour: vec3f, // Minimum RGB light; 1 when !bloxdLit().\n}\n\nstruct BloxdSky {\n    colour: vec3f, // RGB colour output, before fog and dithering.\n}\n\nfn bloxdDefaultVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return BloxdVertex(vertex.position);\n}\n\nfn bloxdDefaultSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return BloxdSurface(\n        surface.colour,\n#ifdef BLOXD_ALPHA\n        surface.alpha,\n#endif\n        vec3f(0.0),\n        surface.enchantColour,\n        surface.overlayColour,\n    );\n}\n\n// Apply this fragment's fog to colour, as the engine does.\nfn bloxdApplyFog(colour: vec3f, light: BloxdLightIn) -> vec3f {\n    return mix(colour, light.fogColour, light.fogAlpha);\n}\n\n// How the face's material and angle light it: directional light on its\n// diffuse colour, plus its emissive and ambient terms, clamped to 0-1.\nfn bloxdShading(light: BloxdLightIn) -> vec3f {\n    let diffuse = light.directional * light.diffuse;\n    return saturate(diffuse + light.emissive + light.ambient);\n}\n\n// The world's light at this fragment: the brightest of block, sky and held\n// light, none below ambientLightColour.\nfn bloxdWorldLight(light: BloxdLightIn) -> vec3f {\n    let ambientLight = light.ambientLightColour;\n    let blockLight = ambientLight + light.blockLight * (1.0 - ambientLight);\n    let skyLight = mix(ambientLight, light.skyLightColour, light.skyLight);\n    let heldLight = ambientLight + light.heldLight * (1.0 - ambientLight);\n    return max(max(blockLight, skyLight), heldLight);\n}\n\n// The surface's colour lit as the engine does, before emission and fog:\n// mixed with overlayColour, then bloxdShading, then mixed with\n// enchantColour, then bloxdWorldLight.\nfn bloxdLitColour(surface: BloxdSurface, light: BloxdLightIn) -> vec3f {\n    let overlay = surface.overlayColour;\n    let overlaid = mix(surface.colour, overlay.rgb, overlay.a);\n    let shaded = bloxdShading(light) * overlaid;\n    let enchant = surface.enchantColour;\n    let enchanted = mix(shaded, enchant.rgb, enchant.a);\n    return max(enchanted * bloxdWorldLight(light), vec3f(0.0));\n}\n\nfn bloxdDefaultLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    let lit = bloxdLitColour(surface, light);\n    return BloxdLight(bloxdApplyFog(lit + surface.emission, light));\n}\n\n// If you want to override the default hooks, define some in your pack.\n// Each program only runs its own hooks: liquids use bloxdLiquid*; models,\n// such as block models, items, players and mobs, use bloxdModel*; terrain\n// uses bloxdTerrain*; and the Earth sky uses bloxdSkyLight. Skyboxes and\n// the sun, moon and stars don't use hooks.\n// To run the same code in more than one, call one function from each.\n// bloxdCloudTexel, bloxdCloudSignedDistance and bloxdCloudSignedDistanceAhead\n// need bloxdCloudTexture, which runs once per texel outside any draw: it can\n// call the noise functions, but no other function above, derivative or discard.\n\n// fn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex\n// fn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface\n// fn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight\n// fn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky\n// fn bloxdCloudTexture(texel: vec2i) -> f32\n"
                        }, 8333: ZZ => {
                          ZZ.exports = "// Every hook here returns its engine default. Modify the return values to start\n// building a shader pack. If you delete a hook, the default is used instead.\n\n// All blocks but water and block models use terrain hooks.\n#ifndef BLOXD_STRICT\n// Strict games keep terrain where it is. Without the #ifndef, this hook would\n// turn the whole shader pack off there.\nfn bloxdTerrainVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdTerrainLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Water uses liquid hooks. To share code with another hook, define a function\n// and call it from both places.\n#ifndef BLOXD_STRICT\nfn bloxdLiquidVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdLiquidSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdLiquidLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// Models: block models such as slabs and plants, items, players and mobs.\n#ifndef BLOXD_STRICT\nfn bloxdModelVertex(vertex: BloxdVertexIn) -> BloxdVertex {\n    return bloxdDefaultVertex(vertex);\n}\n#endif\n\nfn bloxdModelSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    return bloxdDefaultSurface(surface);\n}\n\nfn bloxdModelLight(surface: BloxdSurface, light: BloxdLightIn) -> BloxdLight {\n    return bloxdDefaultLight(surface, light);\n}\n\n// The Earth sky, which most games show, uses the sky hook. Skyboxes and the\n// sun, moon and stars don't use hooks.\nfn bloxdSkyLight(sky: BloxdSkyIn) -> BloxdSky {\n    return bloxdDefaultSkyLight(sky);\n}\n"
                        }, 8331: ZZ => {
                          ZZ.exports = "// WGSL's functions and types, as packs can use them. For reference only. Every\n// detail is in the WGSL spec (https://www.w3.org/TR/WGSL/#builtin-functions).\n\n// Not WGSL: these names say which types or sizes functions take and return.\n// Each is the same throughout a call: max(v, vec3f(0.0)), not max(v, 0.0).\n// ANY:     any scalar or vector, bool included.\n// NUMERIC: any non-bool scalar or vector.\n// FLOAT:   floating point NUMERIC types: f32, vec2f, vec3f or vec4f.\n// INT:     integer NUMERIC types: i32 or u32, or a vector of these.\n// SCALAR:  scalar NUMERIC types: i32, u32 or f32.\n// N/C/R:   any vector or matrix size: 2, 3 or 4.\n\n// Types:\n// Scalars: bool, i32, u32, f32.\n// Vectors: vecN<scalar>, or vecNf, vecNi and vecNu for f32, i32, u32.\n// Matrices: matCxR<f32>, C columns of R rows, or matCxRf for f32.\n// Arrays: array<type, length>, where length is a constant.\n// Pointers: ptr<function, type> and ptr<private, type>.\n// Constructors convert: f32(i), vec3f(0.5), vec4f(colour, 1.0), vec3i(normal).\n\n// With vectors, a function returning NUMERIC, FLOAT or INT works per component.\n// Outside its domain, such as sqrt(x) with x < 0, a function's result is\n// indeterminate, and can differ between GPUs. If constant arguments yield an\n// indeterminate result, as in sqrt(-1.0), the pack won't compile.\n\n// Firefox won't allow consts to call the following: mix, smoothstep, reflect,\n// refract, faceForward, transpose, determinant, quantizeToF16, modf, frexp,\n// ldexp, extractBits, insertBits, bitcast, pack* or unpack*. The same goes for\n// a var's starting value outside a function, and a switch case: use a let in a\n// function, or a literal or an if. In a let, give mix, smoothstep, transpose\n// or determinant one typed argument if all are plain numbers or consts made of\n// them, as in smoothstep(0.2f, 0.8, 0.5).\n\n// Absolute value, i.e. the value with positive sign and equal magnitude.\n// The most negative i32, -2147483648, is returned unchanged.\nfn abs(e: NUMERIC) -> NUMERIC { ... }\n\n// Keep e between low and high. Expects low to be no greater than high.\nfn clamp(e: NUMERIC, low: NUMERIC, high: NUMERIC) -> NUMERIC {\n    return min(max(e, low), high);\n}\n\n// The larger of e1 and e2.\nfn max(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e1 < e2);\n}\n\n// The smaller of e1 and e2.\nfn min(e1: NUMERIC, e2: NUMERIC) -> NUMERIC {\n    return select(e1, e2, e2 < e1);\n}\n\n// -1 for negative e. 1 for positive e. 0 otherwise. Rejects unsigned e (u32).\nfn sign(e: NUMERIC) -> NUMERIC {\n    return NUMERIC(e > NUMERIC(0)) - NUMERIC(e < NUMERIC(0));\n}\n\n// Inverse cosine (cos() -> e), in radians from 0 to bloxdPi.\n// Expects abs(e) <= 1.\nfn acos(e: FLOAT) -> FLOAT {\n    return atan2(sqrt(1.0 - e * e), e);\n}\n\n// Inverse hyperbolic cosine (cosh() -> e), at least 0. Expects e >= 1.\nfn acosh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e - 1.0));\n}\n\n// Inverse sine (sin() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\n// Expects abs(e) <= 1.\nfn asin(e: FLOAT) -> FLOAT {\n    return atan2(e, sqrt(1.0 - e * e));\n}\n\n// Inverse hyperbolic sine (sinh() -> e).\nfn asinh(e: FLOAT) -> FLOAT {\n    return log(e + sqrt(e * e + 1.0));\n}\n\n// Inverse tangent (tan() -> e), in radians from -bloxdPi/2 to bloxdPi/2.\nfn atan(e: FLOAT) -> FLOAT { ... }\n\n// Inverse tangent (tan() -> y/x), in radians from -bloxdPi to bloxdPi.\n// The signs of y and x determine the correct quadrant.\nfn atan2(y: FLOAT, x: FLOAT) -> FLOAT { ... }\n\n// Inverse hyperbolic tangent (tanh() -> e). Expects abs(e) < 1.\nfn atanh(e: FLOAT) -> FLOAT {\n    return log((1.0 + e) / (1.0 - e)) * 0.5;\n}\n\n// Round e up to a whole number: ceil(-1.5) gives -1.0.\nfn ceil(e: FLOAT) -> FLOAT { ... }\n\n// Cosine of e, an angle in radians.\nfn cos(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic cosine of e.\nfn cosh(e: FLOAT) -> FLOAT {\n    return (exp(e) + exp(-e)) * 0.5;\n}\n\n// Radians to degrees.\nfn degrees(e: FLOAT) -> FLOAT {\n    return e * 57.295779513082322865;\n}\n\n// 2.71828 to the power of e (log() -> e).\nfn exp(e: FLOAT) -> FLOAT { ... }\n\n// 2 to the power of e (log2() -> e).\nfn exp2(e: FLOAT) -> FLOAT { ... }\n\n// Round e down to a whole number: floor(-1.5) gives -2.0.\nfn floor(e: FLOAT) -> FLOAT { ... }\n\n// Multiply e1 by e2, then add e3. Offers better numeric precision on some GPUs.\nfn fma(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * e2 + e3;\n}\n\n// How far e is above floor(e), from 0 to 1: fract(-1.25) gives 0.75.\nfn fract(e: FLOAT) -> FLOAT {\n    return e - floor(e);\n}\n\n// 1 divided by sqrt(e). Expects e > 0.\nfn inverseSqrt(e: FLOAT) -> FLOAT {\n    return 1.0 / sqrt(e);\n}\n\n// Reverse frexp: e1 times the e2-th power of 2, e.g. ldexp(0.75, 1) gives 1.5.\nfn ldexp(e1: f32, e2: i32) -> f32 {\n    return e1 * exp2(f32(e2));\n}\n\nfn ldexp(e1: vecNf, e2: vecNi) -> vecNf {\n    return e1 * exp2(vecNf(e2));\n}\n\n// Natural logarithm (exp() -> e). Expects e > 0.\nfn log(e: FLOAT) -> FLOAT { ... }\n\n// Base 2 logarithm (exp2() -> e). Expects e > 0.\nfn log2(e: FLOAT) -> FLOAT { ... }\n\n// Linear interpolation (lerp) between e1 and e2 using interpolation factor e3,\n// which can be an f32 even when FLOAT is a vector.\nfn mix(e1: FLOAT, e2: FLOAT, e3: FLOAT) -> FLOAT {\n    return e1 * (1.0 - e3) + e2 * e3;\n}\n\n// Raise e1 to the power of e2. Expects e1 >= 0.\nfn pow(e1: FLOAT, e2: FLOAT) -> FLOAT {\n    return exp2(e2 * log2(e1));\n}\n\n// Round e to f16 precision, keeping it an f32. Expects abs(e) <= 65504.\nfn quantizeToF16(e: FLOAT) -> FLOAT { ... }\n\n// Degrees to radians.\nfn radians(e: FLOAT) -> FLOAT {\n    return e * 0.017453292519943295474;\n}\n\n// Round e to the nearest whole number. Halves go to even: 2.5 gives 2.0.\nfn round(e: FLOAT) -> FLOAT { ... }\n\n// Keep e between 0 and 1.\nfn saturate(e: FLOAT) -> FLOAT {\n    return clamp(e, FLOAT(0.0), FLOAT(1.0));\n}\n\n// Sine of e, an angle in radians.\nfn sin(e: FLOAT) -> FLOAT { ... }\n\n// Hyperbolic sine of e.\nfn sinh(e: FLOAT) -> FLOAT {\n    return (exp(e) - exp(-e)) * 0.5;\n}\n\n// A smooth step(): 0 at edge0, 1 at edge1, flat beyond and curved between.\nfn smoothstep(edge0: FLOAT, edge1: FLOAT, x: FLOAT) -> FLOAT {\n    let t = saturate((x - edge0) / (edge1 - edge0));\n    return t * t * (3.0 - 2.0 * t);\n}\n\n// Square root. Expects e >= 0.\nfn sqrt(e: FLOAT) -> FLOAT { ... }\n\n// 1 when x >= edge, else 0.\nfn step(edge: FLOAT, x: FLOAT) -> FLOAT {\n    return select(FLOAT(0.0), FLOAT(1.0), edge <= x);\n}\n\n// Tangent of e, an angle in radians.\nfn tan(e: FLOAT) -> FLOAT {\n    return sin(e) / cos(e);\n}\n\n// Hyperbolic tangent of e.\nfn tanh(e: FLOAT) -> FLOAT {\n    return sinh(e) / cosh(e);\n}\n\n// Round e towards 0: trunc(-1.5) gives -1.0.\nfn trunc(e: FLOAT) -> FLOAT { ... }\n\n// There's no mod(): x % y truncates, keeping x's sign.\n// For GLSL's mod(x, y), use x - y * floor(x / y).\n\n// For each float, separate the fractional part from the whole-number part.\n// Shaders can't name the return types, so use let result = modf(e).\n// Then result.whole is trunc(e), and result.fract is e - result.whole.\nfn modf(e: FLOAT) -> struct { fract: FLOAT, whole: FLOAT } { ... }\n\n// For each float, separate the fraction (mantissa) from the integer exponent.\n// .fract * exp2(.exp) = e, with abs(.fract) at least 0.5, but less than 1.0, so\n// frexp(1.5) gives .fract 0.75 and .exp 1. For 0.0, .fract is 0.0, .exp is 0.\n// Shaders can't name the return types, so use let result = frexp(e).\n// Then result.fract is the mantissa and result.exp is the integer exponent.\nfn frexp(e: f32) -> struct { fract: f32, exp: i32 } { ... }\nfn frexp(e: vecNf) -> struct { fract: vecNf, exp: vecNi } { ... }\n\n// Cross product: a vector at right angles to both e1 and e2, or 0 when they're\n// parallel.\nfn cross(e1: vec3f, e2: vec3f) -> vec3f {\n    return vec3f(\n        e1.y * e2.z - e1.z * e2.y,\n        e1.z * e2.x - e1.x * e2.z,\n        e1.x * e2.y - e1.y * e2.x,\n    );\n}\n\n// The distance between points e1 and e2.\nfn distance(e1: FLOAT, e2: FLOAT) -> f32 {\n    return length(e1 - e2);\n}\n\n// Dot product: the sum of e1[i] * e2[i]. With unit vectors, it's the cosine\n// of the angle between them.\nfn dot(e1: vecN<SCALAR>, e2: vecN<SCALAR>) -> SCALAR {\n    var sum = SCALAR(0);\n    for (var i = 0; i < N; i++) {\n        sum += e1[i] * e2[i];\n    }\n    return sum;\n}\n\n// e1 if dot(e2, e3) < 0, else -e1. faceForward(n, d, n) turns a normal n to\n// face against a direction d.\nfn faceForward(e1: vecNf, e2: vecNf, e3: vecNf) -> vecNf {\n    return select(-e1, e1, dot(e2, e3) < 0.0);\n}\n\n// The length of e, its distance from 0.\nfn length(e: vecNf) -> f32 {\n    return sqrt(dot(e, e));\n}\n\nfn length(e: f32) -> f32 {\n    return abs(e);\n}\n\n// Scale e to length 1, keeping its direction. Expects length(e) > 0.\nfn normalize(e: vecNf) -> vecNf {\n    return e / length(e);\n}\n\n// Direction e1 reflected off a surface with normal e2. Expects e2 to have\n// length 1.\nfn reflect(e1: vecNf, e2: vecNf) -> vecNf {\n    return e1 - 2.0 * dot(e2, e1) * e2;\n}\n\n// Direction e1 bent through a surface with normal e2, where e3 is the ratio\n// of refractive indices, e.g. 1.0/1.33 from air into water. 0 where it\n// reflects instead. Expects e1 and e2 to have length 1.\nfn refract(e1: vecNf, e2: vecNf, e3: f32) -> vecNf {\n    let k = 1.0 - e3 * e3 * (1.0 - dot(e2, e1) * dot(e2, e1));\n    if (k < 0.0) {\n        return vecNf(0.0);\n    }\n    return e3 * e1 - (e3 * dot(e2, e1) + sqrt(k)) * e2;\n}\n\n// How much e scales area or volume, negative if it flips. There's no inverse().\nfn determinant(e: matNxN<f32>) -> f32 { ... }\n\n// e with its rows and columns swapped.\nfn transpose(e: matCxR<f32>) -> matRxC<f32> {\n    var t: matRxC<f32>;\n    for (var col = 0; col < C; col++) {\n        for (var row = 0; row < R; row++) {\n            t[row][col] = e[col][row];\n        }\n    }\n    return t;\n}\n\n// Bit 0 is the lowest.\n\n// The number of 0 bits above the highest 1 bit: 32 when e is 0.\nfn countLeadingZeros(e: INT) -> INT { ... }\n\n// The number of 1 bits.\nfn countOneBits(e: INT) -> INT { ... }\n\n// The number of 0 bits below the lowest 1 bit: 32 when e is 0.\nfn countTrailingZeros(e: INT) -> INT { ... }\n\n// e's bits in reverse order: bit 0 swaps with bit 31, bit 1 with 30, etc.\nfn reverseBits(e: INT) -> INT { ... }\n\n// The count bits of e starting at bit offset, moved down to bit 0. For i32,\n// the highest of them also fills every bit above. Expects offset + count <= 32.\nfn extractBits(e: INT, offset: u32, count: u32) -> INT { ... }\n\n// e with count bits starting at bit offset replaced by the lowest count bits\n// of newbits. Expects offset + count <= 32.\nfn insertBits(e: INT, newbits: INT, offset: u32, count: u32) -> INT { ... }\n\n// The index of the highest 1 bit, or for a negative i32 the highest 0 bit.\n// All bits set (-1 as i32) when there's no such bit.\nfn firstLeadingBit(e: INT) -> INT { ... }\n\n// The index of the lowest 1 bit. All bits set (-1 as i32) when e is 0.\nfn firstTrailingBit(e: INT) -> INT { ... }\n\n// Whether every component of e is true.\nfn all(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (!e[i]) {\n            return false;\n        }\n    }\n    return true;\n}\n\n// Whether any component of e is true.\nfn any(e: vecN<bool>) -> bool {\n    for (var i = 0; i < N; i++) {\n        if (e[i]) {\n            return true;\n        }\n    }\n    return false;\n}\n\n// Choose between f and t based on cond. The argument order may surprise you.\n// WGSL has no ternary operator (cond ? t : f). All arguments are evaluated.\n// When ANY is a vector, cond can be a vecN<bool>.\nfn select(f: ANY, t: ANY, cond: bool) -> ANY {\n    if (cond) {\n        return t;\n    }\n    return f;\n}\n\n// Read the bits of e as type TO, e.g. bitcast<u32>(x) for hashing.\n// TO and FROM are NUMERIC types of the same size.\nfn bitcast<TO>(e: FROM) -> TO { ... }\n\n// Floats packed into a u32's bits, and unpacked. The spec rounds halves up;\n// some GPUs round them to even.\n\n// Pack four floats, clamped to -1 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8snorm(e: vec4f) -> u32 {\n    let v = vec4i(floor(0.5 + 127.0 * clamp(e, vec4f(-1.0), vec4f(1.0))));\n    let bytes = bitcast<vec4u>(v) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack four floats, clamped to 0 to 1, into a u32: e.x in bits 0-7, etc.\nfn pack4x8unorm(e: vec4f) -> u32 {\n    let bytes = vec4u(floor(0.5 + 255.0 * saturate(e)));\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Pack two floats, clamped to -1 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16snorm(e: vec2f) -> u32 {\n    let v = vec2i(floor(0.5 + 32767.0 * clamp(e, vec2f(-1.0), vec2f(1.0))));\n    let halves = bitcast<vec2u>(v) & vec2u(0xffff);\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats, clamped to 0 to 1, into a u32: e.x in bits 0-15, e.y above.\nfn pack2x16unorm(e: vec2f) -> u32 {\n    let halves = vec2u(floor(0.5 + 65535.0 * saturate(e)));\n    return halves.x | (halves.y << 16);\n}\n\n// Pack two floats into a u32 as f16s: e.x in bits 0-15, e.y above.\n// Expects abs(e) <= 65504.\nfn pack2x16float(e: vec2f) -> u32 { ... }\n\n// Reverse pack4x8snorm: four floats from -1 to 1.\nfn unpack4x8snorm(e: u32) -> vec4f {\n    let v = bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n    return max(vec4f(v) / 127.0, vec4f(-1.0));\n}\n\n// Reverse pack4x8unorm: four floats from 0 to 1.\nfn unpack4x8unorm(e: u32) -> vec4f {\n    let v = (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n    return vec4f(v) / 255.0;\n}\n\n// Reverse pack2x16snorm: two floats from -1 to 1.\nfn unpack2x16snorm(e: u32) -> vec2f {\n    let v = bitcast<vec2i>(vec2u(e) << vec2u(16, 0)) >> vec2u(16);\n    return max(vec2f(v) / 32767.0, vec2f(-1.0));\n}\n\n// Reverse pack2x16unorm: two floats from 0 to 1.\nfn unpack2x16unorm(e: u32) -> vec2f {\n    let v = (vec2u(e) >> vec2u(0, 16)) & vec2u(0xffff);\n    return vec2f(v) / 65535.0;\n}\n\n// Reverse pack2x16float.\nfn unpack2x16float(e: u32) -> vec2f { ... }\n\n// Four 8-bit integers in a u32. These come from a WGSL language extension that\n// Chrome and Edge have had since version 123, and Firefox and Safari since\n// their first WebGPU release; a pack calling one won't compile in an older\n// browser.\n\n// Pack the lowest 8 bits of each of e's i32s into a u32: e.x in bits 0-7, etc.\nfn pack4xI8(e: vec4i) -> u32 {\n    let bytes = bitcast<vec4u>(e) & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// Like pack4xI8, for u32s.\nfn pack4xU8(e: vec4u) -> u32 {\n    let bytes = e & vec4u(0xff);\n    return bytes.x | (bytes.y << 8) | (bytes.z << 16) | (bytes.w << 24);\n}\n\n// pack4xI8, with e clamped to -128 to 127 first.\nfn pack4xI8Clamp(e: vec4i) -> u32 {\n    return pack4xI8(clamp(e, vec4i(-128), vec4i(127)));\n}\n\n// pack4xU8, with e clamped to 0 to 255 first.\nfn pack4xU8Clamp(e: vec4u) -> u32 {\n    return pack4xU8(clamp(e, vec4u(0), vec4u(255)));\n}\n\n// Reverse pack4xI8: four i32s from -128 to 127.\nfn unpack4xI8(e: u32) -> vec4i {\n    return bitcast<vec4i>(vec4u(e) << vec4u(24, 16, 8, 0)) >> vec4u(24);\n}\n\n// Reverse pack4xU8: four u32s from 0 to 255.\nfn unpack4xU8(e: u32) -> vec4u {\n    return (vec4u(e) >> vec4u(0, 8, 16, 24)) & vec4u(0xff);\n}\n\n// dot() of the 4 i32s in e1 and e2, as unpack4xI8 reads them.\nfn dot4I8Packed(e1: u32, e2: u32) -> i32 {\n    return dot(unpack4xI8(e1), unpack4xI8(e2));\n}\n\n// dot() of the 4 u32s in e1 and e2, as unpack4xU8 reads them.\nfn dot4U8Packed(e1: u32, e2: u32) -> u32 {\n    return dot(unpack4xU8(e1), unpack4xU8(e2));\n}\n\n// Derivatives: how much e changes from one pixel to the next. Only in code a\n// surface or light hook reaches, and not where a per-fragment value, such as\n// a hook input, decides whether the call runs:\n// - inside an if, loop or switch that tests one\n// - after an early return under such a test\n// - right of a && or || that starts with one\n// Coarse versions can share one value across each 2x2 block of pixels; Fine\n// versions can't. The plain names might be either, chosen by the GPU.\n\n// The change in e from this pixel to the one on its right.\nfn dpdx(e: FLOAT) -> FLOAT { ... }\nfn dpdxCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdxFine(e: FLOAT) -> FLOAT { ... }\n\n// The change in e from this pixel to the one above it, same behaviour as GLSL.\n// Normally in WGSL, dpdy looks at the one below, so the engine negates it.\nfn dpdy(e: FLOAT) -> FLOAT { ... }\nfn dpdyCoarse(e: FLOAT) -> FLOAT { ... }\nfn dpdyFine(e: FLOAT) -> FLOAT { ... }\n\n// The total magnitude of changes in e to the right and above.\nfn fwidth(e: FLOAT) -> FLOAT {\n    return abs(dpdx(e)) + abs(dpdy(e));\n}\n\n// fwidth, from the Coarse derivatives.\nfn fwidthCoarse(e: FLOAT) -> FLOAT {\n    return abs(dpdxCoarse(e)) + abs(dpdyCoarse(e));\n}\n\n// fwidth, from the Fine derivatives.\nfn fwidthFine(e: FLOAT) -> FLOAT {\n    return abs(dpdxFine(e)) + abs(dpdyFine(e));\n}\n\n// Not available in packs, and what to use instead:\n// - f16: use f32. quantizeToF16 rounds to f16 precision, and pack2x16float\n//   stores two f16s in a u32.\n// - Textures, samplers and texture*: surface and light hooks can read atlas\n//   textures with bloxdTexel, bloxdTexelNeighbourhood and bloxdTextureSize,\n//   and any hook can read a built-in noise texture through the noise\n//   functions (bloxdValueNoise* and bloxdGradientNoise*).\n// - Buffers, buffer* and arrayLength: put data in a const array<type, length>.\n// - Atomics, atomic*, storageBarrier, textureBarrier, workgroupBarrier and\n//   workgroupUniformLoad: use a var. Each vertex and pixel gets its own.\n// - subgroup* and quad*: dpdx and dpdy give changes from one pixel to the next.\n"
                        }
                      }; Object.freeze(modules);
                      for (const ZZ in modules) Object.freeze(modules[ZZ]);