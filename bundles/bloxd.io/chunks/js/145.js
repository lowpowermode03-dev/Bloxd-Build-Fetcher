export const id = 145;
export const ids = [145];
export const modules = {
  38878: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => AF,
      g: () => JF
    });
    var EF = yF(70),
      VF = yF(1789),
      UF = yF(1469),
      ZF = yF(1945),
      pF = yF(6469),
      uF = yF(7908),
      HF = yF(1546),
      NF = yF(1583),
      rF = yF(1343);

    function AF(FF) {
      let {
        loading: LF,
        schematics: yF,
        onSchematicPicked: EF,
        selectedSchematicIdList: VF = [],
        disableAutoExport: uF
      } = FF;
      const {
        t: HF
      } = (0, UF.H)();
      return (0, rF.jsxs)("div", {
        className: "SchematicList",
        children: [LF && (0, rF.jsx)(ZF.c, {}), !LF && 0 === yF.length && (0, rF.jsx)("div", {
          className: "NoSchematicsText",
          children: HF("worldBuilder:noSavedSchematic")
        }), !LF && yF.map((FF => (0, rF.jsx)(pF.g, {
          source: {
            type: "schematic",
            schematic: FF
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            EF(FF)
          },
          isSelected: VF.includes(FF.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: FF.isAutoExported && uF,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, FF.schematicId)))]
      })
    }

    function CF(FF) {
      let {
        ownedSchematics: LF,
        currentWorldSchematicId: yF,
        onClose: VF
      } = FF;
      const {
        t: ZF
      } = (0, UF.H)(), [pF, CF] = (0, EF.useState)(null);
      return (0, rF.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === pF && (0, rF.jsxs)(rF.Fragment, {
          children: [(0, rF.jsx)(NF.e, {
            role: "heading",
            "aria-level": 1,
            children: ZF("worldBuilder:schematicList")
          }), (0, rF.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, rF.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: ZF("worldBuilder:clickSchematicForOptions")
            }), (0, rF.jsx)(HF.d, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, rF.jsx)(AF, {
                loading: !1,
                schematics: LF,
                onSchematicPicked: FF => {
                  CF(FF)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== pF && (0, rF.jsx)(uF.h, {
          schematic: pF,
          inSourceWorld: pF.schematicId === yF,
          onSchematicUpdate: FF => {
            CF(FF)
          },
          onClose: () => {
            CF(null), VF()
          }
        })]
      })
    }

    function JF(FF) {
      let {
        ownedSchematics: LF,
        currentWorldSchematicId: yF,
        onClose: EF
      } = FF;
      VF.NotificationProvider.showCustomPopup({
        body: FF => (0, rF.jsx)(CF, {
          ownedSchematics: LF,
          currentWorldSchematicId: yF,
          onClose: FF
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: EF,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  7892: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => AF
    });
    var EF = yF(1302),
      VF = yF.n(EF),
      UF = yF(1824),
      ZF = yF(1945),
      pF = yF(5181),
      uF = yF(784),
      HF = yF(5126),
      NF = yF(6500),
      rF = yF(1343);

    function AF(FF) {
      let {
        game: LF
      } = FF;
      const yF = (0, uF.is99NightsCrazyGamesBundle)() ? "large" : "small",
        EF = (0, HF.e)(LF, yF),
        AF = (0, pF.e)(EF),
        CF = void 0 !== AF.blurhash;
      return (0, rF.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [AF.isLoading && !CF && (0, rF.jsx)(ZF.c, {
          loaderType: "Secondary"
        }), !AF.failed && (null !== AF.src || CF) && (0, rF.jsx)("div", {
          className: VF()("SchematicImage", NF.g, {
            SchematicImageFadeIn: AF.fadeIn && !CF
          }),
          style: (0, NF.e)(AF),
          children: (0, rF.jsx)(NF.d, {
            image: AF
          })
        }), AF.failed && (0, rF.jsx)("div", {
          className: "SchematicImageError",
          children: (0, rF.jsx)(UF.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7997: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => eF
    });
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(7965),
      pF = yF(1945),
      uF = yF(1469),
      HF = yF(6153),
      NF = yF(6296),
      rF = yF(1824),
      AF = yF(6156),
      CF = yF(8006),
      JF = yF(8028),
      GF = yF(1343);

    function eF(FF) {
      let {
        folderName: LF,
        onTexturePackUpdated: VF,
        disabled: eF = !1,
        maxFileSizeMb: bF,
        packOwner: vF
      } = FF;
      const {
        t: QF
      } = (0, uF.H)(), [MF, wF] = (0, EF.useState)(!1), [aF, RF] = (0, EF.useState)(null), [qF, gF] = (0, EF.useState)(null), fF = (0, EF.useRef)(null);
      async function tF(FF) {
        wF(!0);
        try {
          const LF = await (0, HF.q)(FF);
          if ("customGame" === vF && (0, NF.o)(LF)) return void RF(QF(NF.e));
          if (void 0 !== bF) {
            const FF = JSON.stringify(LF).length / 1048576;
            if (FF > bF) return void RF(QF("customTexturePack:packTooBig", {
              size: FF.toFixed(1),
              max: bF
            }))
          }
          RF(null), gF(null), VF(LF), fF.current = LF,
            function(FF, LF) {
              const EF = FF.modelOverrides;
              EF && yF.e(298).then((() => yF(39548))).then((yF => {
                let {
                  packDisplayName: VF,
                  refusedPackModels: UF,
                  packModelSummary: ZF
                } = yF;
                const pF = VF(FF.metaData);
                LF(ZF(pF, UF(pF, EF, !1)))
              })).catch((FF => {
                console.error("Checking the texture pack's models failed:", FF)
              }))
            }(LF, (FF => {
              fF.current === LF && gF(FF)
            }))
        } catch (LF) {
          if (LF instanceof AF.c) {
            const FF = "customTexturePack:invalidPack" !== LF.translationKey || (0, JF.c)() ? LF.translationKey : "customTexturePack:invalidPackZip";
            RF((0, CF.j)(QF, FF, LF.params))
          } else console.error("Couldn't read the texture pack", LF), RF(QF("customTexturePack:errorTitle"))
        } finally {
          wF(!1)
        }
      }
      const {
        getRootProps: XF,
        getInputProps: kF,
        isDragActive: PF,
        open: nF
      } = (0, ZF.d)({
        onDrop: tF,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: eF
      });
      return (0, GF.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, GF.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [QF("settingsMenu:customTextureWarning"), ".", (0, GF.jsx)("br", {}), QF("settingsMenu:viewDocumentation"), ":", " ", (0, GF.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), aF && (0, GF.jsxs)("div", {
          className: "CustomTextureError",
          children: [QF("general:error"), ": ", aF]
        }), qF && (0, GF.jsx)("div", {
          className: "CustomTextureError",
          children: qF
        }), (0, GF.jsxs)("div", {
          ...XF({
            className: UF()("CustomTextureFolderUpload", {
              ActiveDrag: PF,
              Disabled: eF
            })
          }),
          children: [(0, GF.jsx)("input", {
            ...kF({
              webkitdirectory: "true"
            })
          }), MF && (0, GF.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, GF.jsx)(pF.c, {})
          }), !MF && !PF && LF && (0, GF.jsxs)(GF.Fragment, {
            children: [(0, GF.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, GF.jsx)(rF.b, {
                name: "folder-image"
              })
            }), (0, GF.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: LF
            })]
          }), !MF && (PF || !LF) && (0, GF.jsxs)(GF.Fragment, {
            children: [(0, GF.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, GF.jsx)(rF.b, {
                name: "up-from-bracket"
              })
            }), (0, GF.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: QF((0, JF.c)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !MF && (0, GF.jsx)(JF.b, {
            disabled: eF,
            openFolderPicker: nF,
            onFiles: FF => {
              tF(FF)
            }
          })]
        })]
      })
    }
  },
  8028: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => NF,
      c: () => HF
    });
    var EF = yF(70),
      VF = yF(1936),
      UF = yF(1469),
      ZF = yF(104),
      pF = yF(6084),
      uF = yF(1343);

    function HF() {
      return !(0, ZF.isMobile)()
    }

    function NF(FF) {
      let {
        disabled: LF,
        openFolderPicker: yF,
        onFiles: ZF
      } = FF;
      const {
        t: NF
      } = (0, UF.H)(), rF = (0, EF.useRef)(null);
      return (0, uF.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, uF.jsx)("input", {
          ref: rF,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(FF) {
            const LF = Array.from(FF.target.files);
            FF.target.value = "", ZF(LF)
          }
        }), HF() && (0, uF.jsx)(VF.d, {
          disabled: LF,
          onClick: yF,
          children: NF("general:chooseFolder")
        }), (0, uF.jsx)(VF.d, {
          disabled: LF,
          onClick: () => {
            (0, pF.h)(rF.current)
          },
          children: NF("general:chooseZip")
        })]
      })
    }
  },
  7995: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => GF,
      i: () => eF
    });
    var EF = yF(6153),
      VF = yF(3029),
      UF = yF(70),
      ZF = yF(1302),
      pF = yF.n(ZF),
      uF = yF(1546),
      HF = yF(1945),
      NF = yF(6148),
      rF = yF(1789),
      AF = yF(7997),
      CF = yF(8032),
      JF = yF(1343);

    function GF() {
      var FF;
      const [, LF] = (0, UF.useReducer)((FF => FF + 1), 0);

      function yF(FF) {
        NF.d.setFromJson(FF, "player");
        const yF = NF.d.saveTexturePack(),
          EF = NF.d.toJson();
        yF.then((FF => {
          FF && (0, CF.d)(EF)
        })), LF()
      }
      async function ZF(FF) {
        if (NF.d.getId() !== FF.metaData.id) {
          if (NF.d.getId() === VF.n.CUSTOM && NF.d.getFromFolderName()) {
            const FF = rF.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await FF.getResult()) return
          }
          yF(FF)
        }
      }
      const pF = EF.d,
        uF = [pF, ...Object.values(VF.n).filter((FF => FF !== pF))];
      return (0, JF.jsx)(JF.Fragment, {
        children: (0, JF.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, JF.jsx)("div", {
            className: "TexturePackList",
            children: uF.map((FF => (0, JF.jsx)(eF, {
              id: FF,
              isSelected: FF === NF.d.getId(),
              setSelected: ZF
            }, FF)))
          }), NF.d.getId() === VF.n.CUSTOM && (0, JF.jsx)(AF.d, {
            folderName: null !== (FF = NF.d.getFromFolderName()) && void 0 !== FF ? FF : null,
            onTexturePackUpdated: function(FF) {
              yF(FF)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function eF(FF) {
      let {
        id: LF,
        isSelected: yF,
        setSelected: ZF,
        disabled: NF = !1
      } = FF;
      const [rF, AF] = (0, UF.useState)(!0), [CF, GF] = (0, UF.useState)(""), [eF, bF] = (0, UF.useState)(""), [vF, QF] = (0, UF.useState)(""), MF = (0, UF.useRef)({});
      return (0, UF.useEffect)((() => {
        (0, EF.p)(LF).then((FF => {
          var LF;
          FF && (MF.current = FF, AF(!1), GF(MF.current.metaData.name), bF(MF.current.metaData.author), QF(null !== (LF = MF.current.metaData.previewImage) && void 0 !== LF ? LF : ""))
        })).catch((FF => {
          console.warn(`Failed to fetch texture pack ${LF}`, FF)
        }))
      }), [LF]), (0, JF.jsxs)(uF.d, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": NF || void 0,
        className: pF()("TexturePack", {
          Selected: yF,
          Custom: LF === VF.n.CUSTOM,
          Disabled: NF
        }),
        onClick: () => {
          rF || NF || ZF(MF.current)
        },
        children: [(0, JF.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: vF ? `url(${vF})` : void 0
          }
        }), rF && (0, JF.jsx)("div", {
          className: "TexturePackName",
          children: (0, JF.jsx)(HF.c, {})
        }), !rF && CF && (0, JF.jsx)("div", {
          className: "TexturePackName",
          children: CF
        }), !rF && eF && (0, JF.jsx)("div", {
          className: "TexturePackAuthor",
          children: eF
        })]
      })
    }
  },
  8006: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => pF,
      g: () => ZF,
      j: () => UF
    });
    var EF = yF(8013);
    const VF = [FF => FF.strict ? "strict" : "nonStrict", FF => FF.program];

    function UF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const EF = {};
      for (const VF in yF) EF[VF] = `\0${VF}\0`;
      return FF(LF, EF).replace(/\0(\w+)\0/g, ((FF, LF) => yF[LF]))
    }

    function ZF(FF) {
      return null === FF.file ? null : FF.line > 0 ? `${FF.file}:${FF.line}` : FF.file
    }

    function pF(FF) {
      const LF = new Map(FF.map((FF => [uF(FF).join("."), FF])));
      if (0 === LF.size) return [];
      const yF = NF([...LF.values()]);
      return 0 === yF[0].length ? [] : yF
    }

    function uF(FF) {
      return VF.map((LF => LF(FF)))
    }
    const HF = VF.map((FF => new Set(EF.i.map(FF)).size));

    function NF(FF) {
      const LF = VF.map((LF => new Set(FF.map(LF)))),
        yF = LF.reduce(((FF, LF) => FF * LF.size), 1),
        EF = LF.every(((FF, LF) => 1 === FF.size || FF.size === HF[LF]));
      if (yF === FF.length && EF) return [VF.filter(((FF, yF) => 1 === LF[yF].size)).map((LF => LF(FF[0])))];
      let UF = null;
      for (let ZF = 0; ZF < VF.length; ZF++) {
        if (1 === LF[ZF].size) continue;
        const yF = rF(FF, VF[ZF]).flatMap(NF);
        (null === UF || yF.length < UF.length) && (UF = yF)
      }
      return UF
    }

    function rF(FF, LF) {
      const yF = new Map;
      for (const VF of FF) {
        var EF;
        const FF = LF(VF);
        yF.set(FF, [...null !== (EF = yF.get(FF)) && void 0 !== EF ? EF : [], VF])
      }
      return [...yF.values()]
    }
  },
  54967: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      runClientGameMessage: () => hF
    });
    var EF = yF(3400),
      VF = yF(713),
      UF = yF(3431),
      ZF = yF(1765),
      pF = yF(38878),
      uF = yF(7965),
      HF = yF(1302),
      NF = yF.n(HF),
      rF = yF(70),
      AF = yF(1789),
      CF = yF(1936),
      JF = yF(439),
      GF = yF(1469),
      eF = yF(1824),
      bF = yF(1546),
      vF = yF(1583),
      QF = yF(1343);

    function MF(FF) {
      let {
        onFilePicked: LF
      } = FF;
      const {
        t: yF
      } = (0, GF.H)(), [EF, VF] = (0, rF.useState)(null), {
        getRootProps: UF,
        getInputProps: ZF,
        isDragActive: pF
      } = (0, uF.d)({
        onDrop: FF => {
          FF.length > 0 && VF(FF[0])
        },
        useFsAccessApi: !1
      }), HF = EF && EF.size > 1024 * JF.Jc;
      return (0, QF.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, QF.jsxs)("div", {
          ...UF({
            className: NF()("SchematicUpload", {
              ActiveDrag: pF
            })
          }),
          children: [(0, QF.jsx)("input", {
            ...ZF({
              accept: ".bloxdschem"
            })
          }), !pF && EF ? (0, QF.jsxs)(QF.Fragment, {
            children: [(0, QF.jsx)("div", {
              className: NF()("SchematicUploadIcon", "Active", {
                TooBig: HF
              }),
              children: (0, QF.jsx)(eF.b, {
                name: "file-lines"
              })
            }), (0, QF.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: EF.name
            })]
          }) : (0, QF.jsxs)(QF.Fragment, {
            children: [(0, QF.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, QF.jsx)(eF.b, {
                name: "up-from-bracket"
              })
            }), (0, QF.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: yF("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, QF.jsx)(CF.i, {
          disabled: HF || !EF,
          className: "SchematicUploadButton",
          onClick: () => {
            !HF && EF && LF(EF)
          },
          children: HF ? yF("worldBuilder:fileTooBig", {
            maxSizeKb: JF.Jc
          }) : yF("worldBuilder:upload")
        })]
      })
    }

    function wF(FF) {
      let {
        ownedSchematics: LF,
        onClose: yF,
        onChosenPreset: EF,
        onChosenFile: VF
      } = FF;
      const {
        t: UF
      } = (0, GF.H)();
      return (0, QF.jsxs)(QF.Fragment, {
        children: [(0, QF.jsx)(vF.e, {
          role: "heading",
          "aria-level": 1,
          children: UF("worldBuilder:loadSchematic")
        }), (0, QF.jsxs)("div", {
          className: "SchematicPopupBody",
          children: [(0, QF.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: UF("worldBuilder:chooseOneOfYourSchematics")
          }), (0, QF.jsx)(bF.d, {
            level: 2,
            className: "SchematicPopupSchematicListContainer",
            children: (0, QF.jsx)(pF.d, {
              schematics: LF,
              onSchematicPicked: FF => {
                EF(FF.schematicId), yF()
              },
              loading: !1,
              disableAutoExport: !0
            })
          }), (0, QF.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: UF("worldBuilder:uploadNewSchematic")
          }), (0, QF.jsx)(MF, {
            onFilePicked: async FF => {
              try {
                await VF(FF)
              } catch (LF) {
                console.warn("Schematic upload failed", LF)
              } finally {
                yF()
              }
            }
          })]
        })]
      })
    }
    var aF = yF(7908),
      RF = yF(2289),
      qF = yF(6751),
      gF = yF(419);

    function fF(FF) {
      var LF;
      let {
        ownedSchematics: yF,
        onClose: EF,
        onChosenEdit: VF,
        onChosenNew: UF,
        onChosenDownload: ZF
      } = FF;
      const {
        t: uF
      } = (0, GF.H)(), [HF, NF] = (0, rF.useState)("choose"), [AF, JF] = (0, rF.useState)(null), [eF, MF] = (0, rF.useState)(null);
      return (0, QF.jsxs)(QF.Fragment, {
        children: [(0, QF.jsx)(vF.e, {
          role: "heading",
          "aria-level": 1,
          children: uF("worldBuilder:saveSchematic")
        }), (0, QF.jsxs)("div", {
          className: "SchematicPopupBody",
          children: ["choose" === HF && (0, QF.jsxs)(QF.Fragment, {
            children: [(0, QF.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: uF("worldBuilder:overwriteOneOfYourSchematics")
            }), (0, QF.jsx)(bF.d, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, QF.jsx)(pF.d, {
                schematics: yF,
                onSchematicPicked: FF => {
                  JF(FF.schematicId), MF("existing"), NF("save")
                },
                loading: !1,
                disableAutoExport: !1
              })
            }), (0, QF.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: uF("general:otherOptions")
            }), (0, QF.jsxs)("div", {
              className: "OtherOptions",
              children: [(0, QF.jsx)(CF.i, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  MF("new"), NF("save")
                },
                children: uF("worldBuilder:saveAsNewSchematic")
              }), (0, QF.jsx)(CF.d, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  MF("file"), NF("save")
                },
                children: uF("worldBuilder:downloadSchematic")
              })]
            })]
          }), "choose" !== HF && (0, QF.jsx)(tF, {
            type: eF,
            ownedSchematics: yF,
            onSubmit: (FF, LF, yF) => {
              "file" === eF ? ZF(LF, FF) : "new" === eF ? UF(LF, yF, FF) : VF(AF, LF, yF, FF), EF()
            },
            onBack: () => {
              NF("choose")
            },
            prepopName: "existing" === eF ? null === (LF = yF.find((FF => FF.schematicId === AF))) || void 0 === LF ? void 0 : LF.name : null
          })]
        })]
      })
    }

    function tF(FF) {
      let {
        type: LF,
        prepopName: yF,
        ownedSchematics: EF,
        onSubmit: VF,
        onBack: UF
      } = FF;
      const {
        t: ZF
      } = (0, GF.H)(), [pF, uF] = (0, rF.useState)(""), [HF, AF] = (0, rF.useState)(""), [JF, eF] = (0, rF.useState)(null), [bF, vF] = (0, rF.useState)(!0), MF = FF => {
        var VF;
        FF = null !== (VF = FF) && void 0 !== VF ? VF : pF;
        const UF = (0, gF.bb)(FF, "new" === LF || "existing" === LF && FF !== yF);
        return UF ? (eF(ZF(UF.translationKey, UF.params)), !1) : "new" === LF && EF.find((LF => LF.name === FF)) ? (eF(ZF("worldBuilder:schematicAlreadyExists")), !1) : (eF(null), !0)
      };
      return (0, QF.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, QF.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: ZF("general:name")
        }), (0, QF.jsx)(RF.e, {
          className: NF()("SaveSchematicName", {
            Error: JF
          }),
          forcedText: yF,
          onValueChange: FF => {
            uF(FF), MF(FF)
          },
          placeholderText: ZF("worldBuilder:schematicNamePlaceholder"),
          maxLength: gF.W
        }), (0, QF.jsx)("h2", {
          className: NF()("SaveSchematicError", {
            Hidden: !JF
          }),
          children: JF
        }), (0, QF.jsx)("h2", {
          className: NF()("SchematicPopupSubtitle", {
            Hidden: "file" === LF
          }),
          children: ZF("general:description")
        }), (0, QF.jsx)(RF.e, {
          className: NF()("SaveSchematicDescription", {
            Hidden: "file" === LF
          }),
          onValueChange: AF,
          placeholderText: ZF("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: gF.T,
          useTextarea: !0
        }), (0, QF.jsxs)("div", {
          className: NF()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === LF
          }),
          children: [(0, QF.jsx)(qF.e, {
            checked: bF,
            onChange: FF => {
              vF(FF.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, QF.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: ZF("existing" === LF ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === LF && (0, QF.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: ZF("worldBuilder:lobbyCodeWarning")
        }), (0, QF.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, QF.jsx)(CF.i, {
            className: "SaveSchematicButton",
            onClick: () => {
              MF() && VF(bF, pF, HF)
            },
            children: ZF("file" === LF ? "general:download" : "general:save")
          }), (0, QF.jsx)(CF.I, {
            className: "SaveSchematicButton",
            onClick: UF,
            children: ZF("general:cancel")
          })]
        })]
      })
    }
    var XF = yF(1984),
      kF = yF(1516),
      PF = yF(1379);
    async function nF(FF) {
      var LF;
      let yF;
      try {
        const LF = await PF.userContextManager.getCurrentUserContext();
        yF = await XF.b.makeSocialApiRequest("/social/get-custom-game-live-counts", LF, {
          schematicId: FF
        })
      } catch (UF) {
        return console.warn("Couldn't count a custom game's players before saving over it", UF), !0
      }
      if (!((null === (LF = yF) || void 0 === LF ? void 0 : LF.players) >= 1)) return !0;
      const EF = function(FF) {
          let {
            lobbies: LF,
            players: yF
          } = FF;
          return LF > 1 ? "worldBuilder:gameUpdateRestartsLobbies" : yF > 1 ? "worldBuilder:gameUpdateRestartsOneLobby" : "worldBuilder:gameUpdateRestartsOneLobbyOnePlayer"
        }(yF),
        VF = (0, GF.q)(kF.f.get().getCurrentLanguageCode(), EF);
      return !0 === await AF.NotificationProvider.showPromptPopup({
        icon: "rocket-launch",
        title: EF,
        textOpts: {
          title: {
            lobbies: yF.lobbies.toLocaleString(VF),
            players: yF.players.toLocaleString(VF)
          }
        },
        confirmText: "general:save",
        cancelText: "general:cancel",
        tone: "destructive",
        unlockPointerKey: "gameUpdatePrompt",
        middleScreenPopupContainerClassName: "GameUpdatePrompt"
      }).getResult()
    }
    var IF = yF(2639),
      DF = yF(1484),
      WF = yF(2378),
      KF = yF(42586);
    let cF = null;

    function mF(FF) {
      IF.gameBridge.send("sendChatMessage", {
        xN: `//export ${FF}`,
        channelName: null
      })
    }

    function hF(FF, LF) {
      if ("devDownloadJson" !== FF) ! function(FF, LF) {
        const yF = DF.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, ZF.b)().websocketUrl);
        let uF = !1;
        const HF = async (FF, LF) => {
          if (uF) return;
          uF = !0;
          const {
            gameNameWithVariation: EF,
            lobbyName: VF
          } = (0, ZF.b)(), pF = {
            gameNameWithVariation: EF,
            lobbyName: VF
          };
          return await (0, PF.postJsonWithMetricsCookiesAndJsonResponse)(`${yF}/schematic/${FF}`, UF.n[FF].toBuffer({
            ...pF,
            ...LF
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === FF) {
          let FF = !1;
          ! function(FF) {
            let {
              ownedSchematics: LF,
              onChosenDownload: yF,
              onChosenEdit: EF,
              onChosenNew: VF,
              onClose: UF
            } = FF;
            AF.NotificationProvider.showCustomPopup({
              body: FF => (0, QF.jsx)(fF, {
                ownedSchematics: LF,
                onChosenDownload: yF,
                onChosenEdit: EF,
                onChosenNew: VF,
                onClose: FF
              }),
              middleScreenPopupClassName: "SchematicPopup",
              onClose: UF,
              unlockPointerKey: "schematicSaverPopup"
            })
          }({
            ownedSchematics: LF,
            onChosenDownload: (FF, LF) => {
              HF("download-schematic", {
                name: FF,
                includeLobbyCode: LF
              }).then((LF => {
                let {
                  buffer: {
                    data: yF
                  }
                } = LF;
                const VF = EF.Nr.from(yF);
                (0, WF.downloadBlob)(new Blob([VF], {
                  type: "application/octet-stream"
                }), `${FF}.bloxdschem`)
              }))
            },
            onClose: () => {
              if (FF) return;
              HF("cancel", {})
            },
            onChosenEdit: (LF, yF, EF, VF) => {
              const UF = {
                schematicId: LF,
                name: yF,
                description: EF,
                includeLobbyCode: VF
              };
              FF = !0, nF(LF).then((FF => {
                if (FF) HF("save-to-profile", UF);
                else {
                  HF("cancel", {})
                }
              }))
            },
            onChosenNew: (FF, LF, yF) => {
              HF("save-to-profile", {
                schematicId: null,
                name: FF,
                description: LF,
                includeLobbyCode: yF
              })
            }
          })
        } else if ("Plugin|WorldBuilder|LoadSchematic" === FF) ! function(FF) {
          let {
            ownedSchematics: LF,
            onChosenFile: yF,
            onChosenPreset: EF,
            onClose: VF
          } = FF;
          AF.NotificationProvider.showCustomPopup({
            body: FF => (0, QF.jsx)(wF, {
              ownedSchematics: LF,
              onChosenFile: yF,
              onChosenPreset: EF,
              onClose: FF
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: VF,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: LF,
          onChosenFile: async FF => {
            const LF = EF.Nr.from(await FF.arrayBuffer()),
              {
                gameNameWithVariation: VF,
                lobbyName: pF
              } = (0, ZF.b)();
            await (0, PF.postBinaryWithMetricsCookiesAndCustomResponse)(`${yF}/schematic/upload-schematic`, UF.n["upload-schematic"].toBuffer({
              gameNameWithVariation: VF,
              lobbyName: pF,
              schematic: LF
            }), {
              retries: 1
            }, PF.HttpPayloadType.json)
          },
          onChosenPreset: FF => {
            HF("load-from-profile", {
              schematicId: FF
            })
          },
          onClose: () => {
            HF("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === FF)(0, pF.g)({
          ownedSchematics: Array.isArray(LF) ? LF : LF.schematics,
          currentWorldSchematicId: Array.isArray(LF) ? null : LF.currentWorldSchematicId,
          onClose: () => {
            HF("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === FF) {
          var NF;
          const FF = null !== (NF = LF.schematic) && void 0 !== NF ? NF : LF;
          (0, aF.j)({
            schematic: FF,
            inSourceWorld: FF.schematicId === LF.currentWorldSchematicId,
            presetGameCategory: (0, KF.n)(),
            onClose: () => {
              HF("cancel", {})
            }
          })
        } else if ("Plugin|WorldBuilder|ConfirmGameUpdate" === FF) {
          var rF;
          if (!Array.isArray(LF) || "string" !== typeof LF[0] || "string" !== typeof LF[1]) return;
          const [FF, yF] = LF;
          if ((null === (rF = cF) || void 0 === rF ? void 0 : rF.token) === yF) return void(null !== cF.answer && mF(cF.answer));
          const EF = {
            token: yF,
            answer: null
          };
          cF = EF, nF(FF).then((FF => {
            EF.answer = `${FF?VF.g:VF.f}${yF}`, mF(EF.answer)
          }))
        } else console.error(`Unknown plugin message type ${FF}`)
      }(FF, LF);
      else {
        const FF = JSON.stringify(LF.data, null, 2);
        (0, WF.downloadBlob)(new Blob([FF], {
          type: "application/json"
        }), LF.filename)
      }
    }
  },
  8041: (FF, LF, yF) => {
    function EF(FF, LF) {
      return ZF(FF, LF)
    }

    function VF(FF, LF) {
      return ZF(UF(FF), UF(LF))
    }

    function UF(FF) {
      var LF, yF, EF, VF, UF;
      return {
        textureOverrides: null !== (LF = FF.textureOverrides) && void 0 !== LF ? LF : {},
        modelOverrides: null !== (yF = FF.modelOverrides) && void 0 !== yF ? yF : {},
        skyBoxes: null !== (EF = FF.skyBoxes) && void 0 !== EF ? EF : {},
        customCss: null !== (VF = FF.customCss) && void 0 !== VF ? VF : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (UF = FF.animations) && void 0 !== UF ? UF : {}
      }
    }

    function ZF(FF, LF) {
      if (FF === LF) return !0;
      if ("object" !== typeof FF || "object" !== typeof LF || null === FF || null === LF || Array.isArray(FF) !== Array.isArray(LF)) return !1;
      const yF = FF,
        EF = LF,
        VF = Object.keys(yF);
      return VF.length === Object.keys(EF).length && VF.every((FF => Object.prototype.hasOwnProperty.call(EF, FF) && ZF(yF[FF], EF[FF])))
    }
    yF.d(LF, {
      b: () => VF,
      d: () => EF
    })
  },
  8032: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF,
      f: () => pF
    });
    var EF = yF(3029),
      VF = yF(8041);
    let UF = null;

    function ZF(FF) {
      UF = {
        pack: FF.metaData.id === EF.e ? null : FF
      }
    }

    function pF(FF) {
      return !(null === UF || !(0, VF.d)(UF.pack, FF)) && (UF = null, !0)
    }
  },
  7977: (FF, LF, yF) => {
    var EF = yF(7985);

    function VF() {}

    function UF() {}
    UF.resetWarningCache = VF, FF.exports = function() {
      function FF(FF, LF, yF, VF, UF, ZF) {
        if (ZF !== EF) {
          var pF = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw pF.name = "Invariant Violation", pF
        }
      }

      function LF() {
        return FF
      }
      FF.isRequired = FF;
      var yF = {
        array: FF,
        bigint: FF,
        bool: FF,
        func: FF,
        number: FF,
        object: FF,
        string: FF,
        symbol: FF,
        any: FF,
        arrayOf: LF,
        element: FF,
        elementType: FF,
        instanceOf: LF,
        node: FF,
        objectOf: LF,
        oneOf: LF,
        oneOfType: LF,
        shape: LF,
        exact: LF,
        checkPropTypes: UF,
        resetWarningCache: VF
      };
      return yF.PropTypes = yF, yF
    }
  },
  7971: (FF, LF, yF) => {
    FF.exports = yF(7977)()
  },
  7985: FF => {
    FF.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);