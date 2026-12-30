export const id = 146;
export const ids = [146, 150];
export const modules = {
  39428: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => vK,
      e: () => jK
    });
    var pK = iK(59),
      aK = iK(1854),
      AK = iK(1496),
      XK = iK(1988),
      VK = iK(7142),
      rK = iK(8751),
      QK = iK(1574),
      WK = iK(1606),
      UK = iK(1368);

    function vK(KK) {
      let {
        loading: wK,
        schematics: iK,
        onSchematicPicked: pK,
        selectedSchematicIdList: aK = [],
        disableAutoExport: rK
      } = KK;
      const {
        t: QK
      } = (0, AK.C)();
      return (0, UK.jsxs)("div", {
        className: "SchematicList",
        children: [wK && (0, UK.jsx)(XK.e, {}), !wK && 0 === iK.length && (0, UK.jsx)("div", {
          className: "NoSchematicsText",
          children: QK("worldBuilder:noSavedSchematic")
        }), !wK && iK.map((KK => (0, UK.jsx)(VK.i, {
          source: {
            type: "schematic",
            schematic: KK
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            pK(KK)
          },
          isSelected: aK.includes(KK.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: KK.isAutoExported && rK,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, KK.schematicId)))]
      })
    }

    function sK(KK) {
      let {
        ownedSchematics: wK,
        currentWorldSchematicId: iK,
        onClose: aK
      } = KK;
      const {
        t: XK
      } = (0, AK.C)(), [VK, sK] = (0, pK.useState)(null);
      return (0, UK.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === VK && (0, UK.jsxs)(UK.Fragment, {
          children: [(0, UK.jsx)(WK.d, {
            role: "heading",
            "aria-level": 1,
            children: XK("worldBuilder:schematicList")
          }), (0, UK.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, UK.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: XK("worldBuilder:clickSchematicForOptions")
            }), (0, UK.jsx)(QK.d, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, UK.jsx)(vK, {
                loading: !1,
                schematics: wK,
                onSchematicPicked: KK => {
                  sK(KK)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== VK && (0, UK.jsx)(rK.h, {
          schematic: VK,
          inSourceWorld: VK.schematicId === iK,
          onSchematicUpdate: KK => {
            sK(KK)
          },
          onClose: () => {
            sK(null), aK()
          }
        })]
      })
    }

    function jK(KK) {
      let {
        ownedSchematics: wK,
        currentWorldSchematicId: iK,
        onClose: pK
      } = KK;
      aK.NotificationProvider.showCustomPopup({
        body: KK => (0, UK.jsx)(sK, {
          ownedSchematics: wK,
          currentWorldSchematicId: iK,
          onClose: KK
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: pK,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  8732: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => vK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(1884),
      XK = iK(1988),
      VK = iK(5956),
      rK = iK(775),
      QK = iK(5933),
      WK = iK(7173),
      UK = iK(1368);

    function vK(KK) {
      let {
        game: wK,
        defer: iK = !1
      } = KK;
      const pK = (0, rK.is99NightsCrazyGamesBundle)() ? "large" : "small",
        vK = (0, QK.e)(wK, pK),
        sK = (0, VK.g)(vK, {
          defer: iK
        }),
        jK = void 0 !== sK.blurhash;
      return (0, UK.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [sK.isLoading && !jK && (0, UK.jsx)(XK.e, {
          loaderType: "Secondary"
        }), !sK.failed && (null !== sK.src || jK) && (0, UK.jsx)("div", {
          className: aK()("SchematicImage", WK.j, {
            SchematicImageFadeIn: sK.fadeIn && !jK
          }),
          style: (0, WK.i)(sK),
          children: (0, UK.jsx)(WK.e, {
            image: sK
          })
        }), sK.failed && (0, UK.jsx)("div", {
          className: "SchematicImageError",
          children: (0, UK.jsx)(AK.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8860: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => RK
    });
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(8810),
      VK = iK(1988),
      rK = iK(1496),
      QK = iK(6783),
      WK = iK(6931),
      UK = iK(1884),
      vK = iK(6786),
      sK = iK(8867),
      jK = iK(8883),
      tK = iK(1368);

    function RK(KK) {
      let {
        folderName: wK,
        onTexturePackUpdated: aK,
        disabled: RK = !1,
        maxFileSizeMb: cK,
        packOwner: PK
      } = KK;
      const {
        t: uK
      } = (0, rK.C)(), [YK, qK] = (0, pK.useState)(!1), [gK, IK] = (0, pK.useState)(null), [LK, HK] = (0, pK.useState)([]), hK = (0, pK.useRef)(null);
      async function NK(KK) {
        qK(!0), HK([]), hK.current = null;
        try {
          const {
            texturePackJson: wK,
            warnings: pK
          } = await (0, QK.o)(KK);
          if ("customGame" === PK && (0, WK.l)(wK)) return void IK(uK(WK.d));
          if (void 0 !== cK) {
            const KK = JSON.stringify(wK).length / 1048576;
            if (KK > cK) return void IK(uK("customTexturePack:packTooBig", {
              size: KK.toFixed(1),
              max: cK
            }))
          }
          IK(null);
          const AK = pK.map((KK => {
            let {
              translationKey: wK,
              params: iK
            } = KK;
            return (0, sK.f)(uK, wK, iK)
          }));
          HK(AK), aK(wK), hK.current = wK,
            function(KK, wK) {
              const pK = KK.modelOverrides;
              pK && iK.e(301).then((() => iK(40066))).then((iK => {
                let {
                  packDisplayName: aK,
                  refusedPackModels: AK,
                  packModelSummary: XK
                } = iK;
                const VK = aK(KK.metaData),
                  rK = XK(VK, AK(VK, pK, !1));
                rK && wK(rK)
              })).catch((KK => {
                console.error("Checking the texture pack's models failed:", KK)
              }))
            }(wK, (KK => {
              hK.current === wK && HK([...AK, KK])
            }))
        } catch (wK) {
          if (wK instanceof vK.c) {
            const KK = "customTexturePack:invalidPack" !== wK.translationKey || (0, jK.g)() ? wK.translationKey : "customTexturePack:invalidPackZip";
            IK((0, sK.f)(uK, KK, wK.params))
          } else console.error("Couldn't read the texture pack", wK), IK(uK("customTexturePack:errorTitle"))
        } finally {
          qK(!1)
        }
      }
      const {
        getRootProps: bK,
        getInputProps: CK,
        isDragActive: DK,
        open: JK
      } = (0, XK.d)({
        onDrop: NK,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: RK
      });
      return (0, tK.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, tK.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [uK("settingsMenu:customTextureWarning"), ".", (0, tK.jsx)("br", {}), uK("settingsMenu:viewDocumentation"), ":", " ", (0, tK.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), gK && (0, tK.jsxs)("div", {
          className: "CustomTextureError",
          children: [uK("general:error"), ": ", gK]
        }), LK.length > 0 && (0, tK.jsxs)("div", {
          className: "CustomTexturePackWarnings",
          children: [(0, tK.jsx)("div", {
            children: uK("customTexturePack:loadedWithSkips")
          }), LK.map((KK => (0, tK.jsx)("div", {
            children: KK
          }, KK)))]
        }), (0, tK.jsxs)("div", {
          ...bK({
            className: AK()("CustomTextureFolderUpload", {
              ActiveDrag: DK,
              Disabled: RK
            })
          }),
          children: [(0, tK.jsx)("input", {
            ...CK({
              webkitdirectory: "true"
            })
          }), YK && (0, tK.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, tK.jsx)(VK.e, {})
          }), !YK && !DK && wK && (0, tK.jsxs)(tK.Fragment, {
            children: [(0, tK.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, tK.jsx)(UK.b, {
                name: "folder-image"
              })
            }), (0, tK.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: wK
            })]
          }), !YK && (DK || !wK) && (0, tK.jsxs)(tK.Fragment, {
            children: [(0, tK.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, tK.jsx)(UK.b, {
                name: "up-from-bracket"
              })
            }), (0, tK.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: uK((0, jK.g)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !YK && (0, tK.jsx)(jK.d, {
            disabled: RK,
            openFolderPicker: JK,
            onFiles: KK => {
              NK(KK)
            }
          })]
        })]
      })
    }
  },
  8883: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => WK,
      g: () => QK
    });
    var pK = iK(59),
      aK = iK(1974),
      AK = iK(1496),
      XK = iK(96),
      VK = iK(6709),
      rK = iK(1368);

    function QK() {
      return !(0, XK.isMobile)()
    }

    function WK(KK) {
      let {
        disabled: wK,
        openFolderPicker: iK,
        onFiles: XK
      } = KK;
      const {
        t: WK
      } = (0, AK.C)(), UK = (0, pK.useRef)(null);
      return (0, rK.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, rK.jsx)("input", {
          ref: UK,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(KK) {
            const wK = Array.from(KK.target.files);
            KK.target.value = "", XK(wK)
          }
        }), QK() && (0, rK.jsx)(aK.f, {
          disabled: wK,
          onClick: iK,
          children: WK("general:chooseFolder")
        }), (0, rK.jsx)(aK.f, {
          disabled: wK,
          onClick: () => {
            (0, VK.c)(UK.current)
          },
          children: WK("general:chooseZip")
        })]
      })
    }
  },
  8851: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => tK,
      h: () => RK
    });
    var pK = iK(6783),
      aK = iK(3196),
      AK = iK(59),
      XK = iK(1340),
      VK = iK.n(XK),
      rK = iK(1574),
      QK = iK(1988),
      WK = iK(6776),
      UK = iK(1854),
      vK = iK(8860),
      sK = iK(8888),
      jK = iK(1368);

    function tK() {
      var KK;
      const [, wK] = (0, AK.useReducer)((KK => KK + 1), 0);

      function iK(KK) {
        WK.c.setFromJson(KK, "player");
        const iK = WK.c.saveTexturePack(),
          pK = WK.c.toJson();
        iK.then((KK => {
          KK && (0, sK.b)(pK)
        })), wK()
      }
      async function XK(KK) {
        if (WK.c.getId() !== KK.metaData.id) {
          if (WK.c.getId() === aK.n.CUSTOM && WK.c.getFromFolderName()) {
            const KK = UK.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await KK.getResult()) return
          }
          iK(KK)
        }
      }
      const VK = pK.e,
        rK = [VK, ...Object.values(aK.n).filter((KK => KK !== VK))];
      return (0, jK.jsx)(jK.Fragment, {
        children: (0, jK.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, jK.jsx)("div", {
            className: "TexturePackList",
            children: rK.map((KK => (0, jK.jsx)(RK, {
              id: KK,
              isSelected: KK === WK.c.getId(),
              setSelected: XK
            }, KK)))
          }), WK.c.getId() === aK.n.CUSTOM && (0, jK.jsx)(vK.e, {
            folderName: null !== (KK = WK.c.getFromFolderName()) && void 0 !== KK ? KK : null,
            onTexturePackUpdated: function(KK) {
              iK(KK)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function RK(KK) {
      let {
        id: wK,
        isSelected: iK,
        setSelected: XK,
        disabled: WK = !1
      } = KK;
      const [UK, vK] = (0, AK.useState)(!0), [sK, tK] = (0, AK.useState)(""), [RK, cK] = (0, AK.useState)(""), [PK, uK] = (0, AK.useState)(""), YK = (0, AK.useRef)({});
      return (0, AK.useEffect)((() => {
        (0, pK.n)(wK).then((KK => {
          var wK;
          KK && (YK.current = KK, vK(!1), tK(YK.current.metaData.name), cK(YK.current.metaData.author), uK(null !== (wK = YK.current.metaData.previewImage) && void 0 !== wK ? wK : ""))
        })).catch((KK => {
          console.warn(`Failed to fetch texture pack ${wK}`, KK)
        }))
      }), [wK]), (0, jK.jsxs)(rK.d, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": WK || void 0,
        className: VK()("TexturePack", {
          Selected: iK,
          Custom: wK === aK.n.CUSTOM,
          Disabled: WK
        }),
        onClick: () => {
          UK || WK || XK(YK.current)
        },
        children: [(0, jK.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: PK ? `url(${PK})` : void 0
          }
        }), UK && (0, jK.jsx)("div", {
          className: "TexturePackName",
          children: (0, jK.jsx)(QK.e, {})
        }), !UK && sK && (0, jK.jsx)("div", {
          className: "TexturePackName",
          children: sK
        }), !UK && RK && (0, jK.jsx)("div", {
          className: "TexturePackAuthor",
          children: RK
        })]
      })
    }
  },
  8867: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => VK,
      c: () => XK,
      f: () => AK
    });
    var pK = iK(8871);
    const aK = [KK => KK.strict ? "strict" : "nonStrict", KK => KK.program];

    function AK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const pK = {};
      for (const aK in iK) pK[aK] = `\0${aK}\0`;
      return KK(wK, pK).replace(/\0(\w+)\0/g, ((KK, wK) => iK[wK]))
    }

    function XK(KK) {
      return null === KK.file ? null : KK.line > 0 ? `${KK.file}:${KK.line}` : KK.file
    }

    function VK(KK) {
      const wK = new Map(KK.map((KK => [rK(KK).join("."), KK])));
      if (0 === wK.size) return [];
      const iK = WK([...wK.values()]);
      return 0 === iK[0].length ? [] : iK
    }

    function rK(KK) {
      return aK.map((wK => wK(KK)))
    }
    const QK = aK.map((KK => new Set(pK.e.map(KK)).size));

    function WK(KK) {
      const wK = aK.map((wK => new Set(KK.map(wK)))),
        iK = wK.reduce(((KK, wK) => KK * wK.size), 1),
        pK = wK.every(((KK, wK) => 1 === KK.size || KK.size === QK[wK]));
      if (iK === KK.length && pK) return [aK.filter(((KK, iK) => 1 === wK[iK].size)).map((wK => wK(KK[0])))];
      let AK = null;
      for (let XK = 0; XK < aK.length; XK++) {
        if (1 === wK[XK].size) continue;
        const iK = UK(KK, aK[XK]).flatMap(WK);
        (null === AK || iK.length < AK.length) && (AK = iK)
      }
      return AK
    }

    function UK(KK, wK) {
      const iK = new Map;
      for (const aK of KK) {
        var pK;
        const KK = wK(aK);
        iK.set(KK, [...null !== (pK = iK.get(KK)) && void 0 !== pK ? pK : [], aK])
      }
      return [...iK.values()]
    }
  },
  55673: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      runClientGameMessage: () => FK
    });
    var pK = iK(4184),
      aK = iK(140),
      AK = iK(4211),
      XK = iK(1787),
      VK = iK(39428),
      rK = iK(8810),
      QK = iK(1340),
      WK = iK.n(QK),
      UK = iK(59),
      vK = iK(1854),
      sK = iK(1974),
      jK = iK(146),
      tK = iK(1496),
      RK = iK(1884),
      cK = iK(1574),
      PK = iK(1606),
      uK = iK(1368);

    function YK(KK) {
      let {
        onFilePicked: wK
      } = KK;
      const {
        t: iK
      } = (0, tK.C)(), [pK, aK] = (0, UK.useState)(null), {
        getRootProps: AK,
        getInputProps: XK,
        isDragActive: VK
      } = (0, rK.d)({
        onDrop: KK => {
          KK.length > 0 && aK(KK[0])
        },
        useFsAccessApi: !1
      }), QK = pK && pK.size > 1024 * jK.xc;
      return (0, uK.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, uK.jsxs)("div", {
          ...AK({
            className: WK()("SchematicUpload", {
              ActiveDrag: VK
            })
          }),
          children: [(0, uK.jsx)("input", {
            ...XK({
              accept: ".bloxdschem"
            })
          }), !VK && pK ? (0, uK.jsxs)(uK.Fragment, {
            children: [(0, uK.jsx)("div", {
              className: WK()("SchematicUploadIcon", "Active", {
                TooBig: QK
              }),
              children: (0, uK.jsx)(RK.b, {
                name: "file-lines"
              })
            }), (0, uK.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: pK.name
            })]
          }) : (0, uK.jsxs)(uK.Fragment, {
            children: [(0, uK.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, uK.jsx)(RK.b, {
                name: "up-from-bracket"
              })
            }), (0, uK.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: iK("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, uK.jsx)(sK.k, {
          disabled: QK || !pK,
          className: "SchematicUploadButton",
          onClick: () => {
            !QK && pK && wK(pK)
          },
          children: QK ? iK("worldBuilder:fileTooBig", {
            maxSizeKb: jK.xc
          }) : iK("worldBuilder:upload")
        })]
      })
    }

    function qK(KK) {
      let {
        ownedSchematics: wK,
        onClose: iK,
        onChosenPreset: pK,
        onChosenFile: aK
      } = KK;
      const {
        t: AK
      } = (0, tK.C)();
      return (0, uK.jsxs)(uK.Fragment, {
        children: [(0, uK.jsx)(PK.d, {
          role: "heading",
          "aria-level": 1,
          children: AK("worldBuilder:loadSchematic")
        }), (0, uK.jsxs)("div", {
          className: "SchematicPopupBody",
          children: [(0, uK.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: AK("worldBuilder:chooseOneOfYourSchematics")
          }), (0, uK.jsx)(cK.d, {
            level: 2,
            className: "SchematicPopupSchematicListContainer",
            children: (0, uK.jsx)(VK.b, {
              schematics: wK,
              onSchematicPicked: KK => {
                pK(KK.schematicId), iK()
              },
              loading: !1,
              disableAutoExport: !0
            })
          }), (0, uK.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: AK("worldBuilder:uploadNewSchematic")
          }), (0, uK.jsx)(YK, {
            onFilePicked: async KK => {
              try {
                await aK(KK)
              } catch (wK) {
                console.warn("Schematic upload failed", wK)
              } finally {
                iK()
              }
            }
          })]
        })]
      })
    }
    var gK = iK(8751),
      IK = iK(2337),
      LK = iK(7487),
      HK = iK(710);

    function hK(KK) {
      var wK;
      let {
        ownedSchematics: iK,
        onClose: pK,
        onChosenEdit: aK,
        onChosenNew: AK,
        onChosenDownload: XK
      } = KK;
      const {
        t: rK
      } = (0, tK.C)(), [QK, WK] = (0, UK.useState)("choose"), [vK, jK] = (0, UK.useState)(null), [RK, YK] = (0, UK.useState)(null);
      return (0, uK.jsxs)(uK.Fragment, {
        children: [(0, uK.jsx)(PK.d, {
          role: "heading",
          "aria-level": 1,
          children: rK("worldBuilder:saveSchematic")
        }), (0, uK.jsxs)("div", {
          className: "SchematicPopupBody",
          children: ["choose" === QK && (0, uK.jsxs)(uK.Fragment, {
            children: [(0, uK.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: rK("worldBuilder:overwriteOneOfYourSchematics")
            }), (0, uK.jsx)(cK.d, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, uK.jsx)(VK.b, {
                schematics: iK,
                onSchematicPicked: KK => {
                  jK(KK.schematicId), YK("existing"), WK("save")
                },
                loading: !1,
                disableAutoExport: !1
              })
            }), (0, uK.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: rK("general:otherOptions")
            }), (0, uK.jsxs)("div", {
              className: "OtherOptions",
              children: [(0, uK.jsx)(sK.k, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  YK("new"), WK("save")
                },
                children: rK("worldBuilder:saveAsNewSchematic")
              }), (0, uK.jsx)(sK.f, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  YK("file"), WK("save")
                },
                children: rK("worldBuilder:downloadSchematic")
              })]
            })]
          }), "choose" !== QK && (0, uK.jsx)(NK, {
            type: RK,
            ownedSchematics: iK,
            onSubmit: (KK, wK, iK) => {
              "file" === RK ? XK(wK, KK) : "new" === RK ? AK(wK, iK, KK) : aK(vK, wK, iK, KK), pK()
            },
            onBack: () => {
              WK("choose")
            },
            prepopName: "existing" === RK ? null === (wK = iK.find((KK => KK.schematicId === vK))) || void 0 === wK ? void 0 : wK.name : null
          })]
        })]
      })
    }

    function NK(KK) {
      let {
        type: wK,
        prepopName: iK,
        ownedSchematics: pK,
        onSubmit: aK,
        onBack: AK
      } = KK;
      const {
        t: XK
      } = (0, tK.C)(), [VK, rK] = (0, UK.useState)(""), [QK, vK] = (0, UK.useState)(""), [jK, RK] = (0, UK.useState)(null), [cK, PK] = (0, UK.useState)(!0), YK = KK => {
        var aK;
        KK = null !== (aK = KK) && void 0 !== aK ? aK : VK;
        const AK = (0, HK.gb)(KK, "new" === wK || "existing" === wK && KK !== iK);
        return AK ? (RK(XK(AK.translationKey, AK.params)), !1) : "new" === wK && pK.find((wK => wK.name === KK)) ? (RK(XK("worldBuilder:schematicAlreadyExists")), !1) : (RK(null), !0)
      };
      return (0, uK.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, uK.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: XK("general:name")
        }), (0, uK.jsx)(IK.d, {
          className: WK()("SaveSchematicName", {
            Error: jK
          }),
          forcedText: iK,
          onValueChange: KK => {
            rK(KK), YK(KK)
          },
          placeholderText: XK("worldBuilder:schematicNamePlaceholder"),
          maxLength: HK.ab
        }), (0, uK.jsx)("h2", {
          className: WK()("SaveSchematicError", {
            Hidden: !jK
          }),
          children: jK
        }), (0, uK.jsx)("h2", {
          className: WK()("SchematicPopupSubtitle", {
            Hidden: "file" === wK
          }),
          children: XK("general:description")
        }), (0, uK.jsx)(IK.d, {
          className: WK()("SaveSchematicDescription", {
            Hidden: "file" === wK
          }),
          onValueChange: vK,
          placeholderText: XK("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: HK.Z,
          useTextarea: !0
        }), (0, uK.jsxs)("div", {
          className: WK()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === wK
          }),
          children: [(0, uK.jsx)(LK.d, {
            checked: cK,
            onChange: KK => {
              PK(KK.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, uK.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: XK("existing" === wK ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === wK && (0, uK.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: XK("worldBuilder:lobbyCodeWarning")
        }), (0, uK.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, uK.jsx)(sK.k, {
            className: "SaveSchematicButton",
            onClick: () => {
              YK() && aK(cK, VK, QK)
            },
            children: XK("file" === wK ? "general:download" : "general:save")
          }), (0, uK.jsx)(sK.R, {
            className: "SaveSchematicButton",
            onClick: AK,
            children: XK("general:cancel")
          })]
        })]
      })
    }
    var bK = iK(2018),
      CK = iK(1538),
      DK = iK(1403);
    async function JK(KK) {
      var wK;
      let iK;
      try {
        const wK = await DK.userContextManager.getCurrentUserContext();
        iK = await bK.e.makeSocialApiRequest("/social/get-custom-game-live-counts", wK, {
          schematicId: KK
        })
      } catch (AK) {
        return console.warn("Couldn't count a custom game's players before saving over it", AK), !0
      }
      if (!((null === (wK = iK) || void 0 === wK ? void 0 : wK.players) >= 1)) return !0;
      const pK = function(KK) {
          let {
            lobbies: wK,
            players: iK
          } = KK;
          return wK > 1 ? "worldBuilder:gameUpdateRestartsLobbies" : iK > 1 ? "worldBuilder:gameUpdateRestartsOneLobby" : "worldBuilder:gameUpdateRestartsOneLobbyOnePlayer"
        }(iK),
        aK = (0, tK.m)(CK.g.get().getCurrentLanguageCode(), pK);
      return !0 === await vK.NotificationProvider.showPromptPopup({
        icon: "rocket-launch",
        title: pK,
        textOpts: {
          title: {
            lobbies: iK.lobbies.toLocaleString(aK),
            players: iK.players.toLocaleString(aK)
          }
        },
        confirmText: "general:save",
        cancelText: "general:cancel",
        tone: "destructive",
        unlockPointerKey: "gameUpdatePrompt",
        middleScreenPopupContainerClassName: "GameUpdatePrompt"
      }).getResult()
    }
    var MK = iK(2742),
      OK = iK(1505),
      dK = iK(2477),
      fK = iK(42936);
    let eK = null;

    function oK(KK) {
      MK.gameBridge.send("sendChatMessage", {
        EX: `//export ${KK}`,
        channelName: null
      })
    }

    function FK(KK, wK) {
      if ("devDownloadJson" !== KK) ! function(KK, wK) {
        const iK = OK.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, XK.b)().websocketUrl);
        let rK = !1;
        const QK = async (KK, wK) => {
          if (rK) return;
          rK = !0;
          const {
            gameNameWithVariation: pK,
            lobbyName: aK
          } = (0, XK.b)(), VK = {
            gameNameWithVariation: pK,
            lobbyName: aK
          };
          return await (0, DK.postJsonWithMetricsCookiesAndJsonResponse)(`${iK}/schematic/${KK}`, AK.m[KK].toBuffer({
            ...VK,
            ...wK
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === KK) {
          let KK = !1;
          ! function(KK) {
            let {
              ownedSchematics: wK,
              onChosenDownload: iK,
              onChosenEdit: pK,
              onChosenNew: aK,
              onClose: AK
            } = KK;
            vK.NotificationProvider.showCustomPopup({
              body: KK => (0, uK.jsx)(hK, {
                ownedSchematics: wK,
                onChosenDownload: iK,
                onChosenEdit: pK,
                onChosenNew: aK,
                onClose: KK
              }),
              middleScreenPopupClassName: "SchematicPopup",
              onClose: AK,
              unlockPointerKey: "schematicSaverPopup"
            })
          }({
            ownedSchematics: wK,
            onChosenDownload: (KK, wK) => {
              QK("download-schematic", {
                name: KK,
                includeLobbyCode: wK
              }).then((wK => {
                let {
                  buffer: {
                    data: iK
                  }
                } = wK;
                const aK = pK.dU.from(iK);
                (0, dK.downloadBlob)(new Blob([aK], {
                  type: "application/octet-stream"
                }), `${KK}.bloxdschem`)
              }))
            },
            onClose: () => {
              if (KK) return;
              QK("cancel", {})
            },
            onChosenEdit: (wK, iK, pK, aK) => {
              const AK = {
                schematicId: wK,
                name: iK,
                description: pK,
                includeLobbyCode: aK
              };
              KK = !0, JK(wK).then((KK => {
                if (KK) QK("save-to-profile", AK);
                else {
                  QK("cancel", {})
                }
              }))
            },
            onChosenNew: (KK, wK, iK) => {
              QK("save-to-profile", {
                schematicId: null,
                name: KK,
                description: wK,
                includeLobbyCode: iK
              })
            }
          })
        } else if ("Plugin|WorldBuilder|LoadSchematic" === KK) ! function(KK) {
          let {
            ownedSchematics: wK,
            onChosenFile: iK,
            onChosenPreset: pK,
            onClose: aK
          } = KK;
          vK.NotificationProvider.showCustomPopup({
            body: KK => (0, uK.jsx)(qK, {
              ownedSchematics: wK,
              onChosenFile: iK,
              onChosenPreset: pK,
              onClose: KK
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: aK,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: wK,
          onChosenFile: async KK => {
            const wK = pK.dU.from(await KK.arrayBuffer()),
              {
                gameNameWithVariation: aK,
                lobbyName: VK
              } = (0, XK.b)();
            await (0, DK.postBinaryWithMetricsCookiesAndCustomResponse)(`${iK}/schematic/upload-schematic`, AK.m["upload-schematic"].toBuffer({
              gameNameWithVariation: aK,
              lobbyName: VK,
              schematic: wK
            }), {
              retries: 1
            }, DK.HttpPayloadType.json)
          },
          onChosenPreset: KK => {
            QK("load-from-profile", {
              schematicId: KK
            })
          },
          onClose: () => {
            QK("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === KK)(0, VK.e)({
          ownedSchematics: Array.isArray(wK) ? wK : wK.schematics,
          currentWorldSchematicId: Array.isArray(wK) ? null : wK.currentWorldSchematicId,
          onClose: () => {
            QK("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === KK) {
          var WK;
          const KK = null !== (WK = wK.schematic) && void 0 !== WK ? WK : wK;
          (0, gK.i)({
            schematic: KK,
            inSourceWorld: KK.schematicId === wK.currentWorldSchematicId,
            presetGameCategory: (0, fK.k)(),
            onClose: () => {
              QK("cancel", {})
            }
          })
        } else if ("Plugin|WorldBuilder|ConfirmGameUpdate" === KK) {
          var UK;
          if (!Array.isArray(wK) || "string" !== typeof wK[0] || "string" !== typeof wK[1]) return;
          const [KK, iK] = wK;
          if ((null === (UK = eK) || void 0 === UK ? void 0 : UK.token) === iK) return void(null !== eK.answer && oK(eK.answer));
          const pK = {
            token: iK,
            answer: null
          };
          eK = pK, JK(KK).then((KK => {
            pK.answer = `${KK?aK.r:aK.p}${iK}`, oK(pK.answer)
          }))
        } else console.error(`Unknown plugin message type ${KK}`)
      }(KK, wK);
      else {
        const KK = JSON.stringify(wK.data, null, 2);
        (0, dK.downloadBlob)(new Blob([KK], {
          type: "application/json"
        }), wK.filename)
      }
    }
  },
  8895: (KK, wK, iK) => {
    function pK(KK, wK) {
      return XK(KK, wK)
    }

    function aK(KK, wK) {
      return XK(AK(KK), AK(wK))
    }

    function AK(KK) {
      var wK, iK, pK, aK, AK;
      return {
        textureOverrides: null !== (wK = KK.textureOverrides) && void 0 !== wK ? wK : {},
        modelOverrides: null !== (iK = KK.modelOverrides) && void 0 !== iK ? iK : {},
        skyBoxes: null !== (pK = KK.skyBoxes) && void 0 !== pK ? pK : {},
        customCss: null !== (aK = KK.customCss) && void 0 !== aK ? aK : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (AK = KK.animations) && void 0 !== AK ? AK : {}
      }
    }

    function XK(KK, wK) {
      if (KK === wK) return !0;
      if ("object" !== typeof KK || "object" !== typeof wK || null === KK || null === wK || Array.isArray(KK) !== Array.isArray(wK)) return !1;
      const iK = KK,
        pK = wK,
        aK = Object.keys(iK);
      return aK.length === Object.keys(pK).length && aK.every((KK => Object.prototype.hasOwnProperty.call(pK, KK) && XK(iK[KK], pK[KK])))
    }
    iK.d(wK, {
      b: () => aK,
      d: () => pK
    })
  },
  8888: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => XK,
      c: () => VK
    });
    var pK = iK(3196),
      aK = iK(8895);
    let AK = null;

    function XK(KK) {
      AK = {
        pack: KK.metaData.id === pK.d ? null : KK
      }
    }

    function VK(KK) {
      return !(null === AK || !(0, aK.d)(AK.pack, KK)) && (AK = null, !0)
    }
  },
  8773: (KK, wK, iK) => {
    iK.d(wK, {
      A: () => jK,
      E: () => tK,
      I: () => AK,
      L: () => VK,
      P: () => QK,
      d: () => XK,
      g: () => aK,
      i: () => UK,
      m: () => vK,
      q: () => RK,
      s: () => rK,
      t: () => pK,
      x: () => sK
    });
    const pK = ["public", "unlisted", "private"],
      aK = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      AK = 20,
      XK = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      VK = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      rK = ["default", "customSchematic"],
      QK = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      WK = ["survival", "peaceful", "creative"],
      UK = ["default", "flat", "twoDimensions", "skyGrid"],
      vK = ["dayNight", "fallDamage", "survivalGuns"],
      sK = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function jK(KK) {
      return WK.includes(KK)
    }

    function tK(KK) {
      return UK.includes(KK)
    }
    const RK = ["global", "perLobby", "none"]
  },
  8823: (KK, wK, iK) => {
    var pK = iK(8829);

    function aK() {}

    function AK() {}
    AK.resetWarningCache = aK, KK.exports = function() {
      function KK(KK, wK, iK, aK, AK, XK) {
        if (XK !== pK) {
          var VK = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw VK.name = "Invariant Violation", VK
        }
      }

      function wK() {
        return KK
      }
      KK.isRequired = KK;
      var iK = {
        array: KK,
        bigint: KK,
        bool: KK,
        func: KK,
        number: KK,
        object: KK,
        string: KK,
        symbol: KK,
        any: KK,
        arrayOf: wK,
        element: KK,
        elementType: KK,
        instanceOf: wK,
        node: KK,
        objectOf: wK,
        oneOf: wK,
        oneOfType: wK,
        shape: wK,
        exact: wK,
        checkPropTypes: AK,
        resetWarningCache: aK
      };
      return iK.PropTypes = iK, iK
    }
  },
  8815: (KK, wK, iK) => {
    KK.exports = iK(8823)()
  },
  8829: KK => {
    KK.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);