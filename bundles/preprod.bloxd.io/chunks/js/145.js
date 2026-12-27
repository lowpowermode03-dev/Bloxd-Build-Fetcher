export const id = 145;
export const ids = [145, 149];
export const modules = {
  39455: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => CZ,
      h: () => vZ
    });
    var aZ = QZ(74),
      sZ = QZ(1782),
      GZ = QZ(1509),
      pZ = QZ(1923),
      yZ = QZ(6908),
      rZ = QZ(8501),
      NZ = QZ(1581),
      gZ = QZ(1599),
      IZ = QZ(1395);

    function CZ(ZZ) {
      let {
        loading: fZ,
        schematics: QZ,
        onSchematicPicked: aZ,
        selectedSchematicIdList: sZ = [],
        disableAutoExport: rZ
      } = ZZ;
      const {
        t: NZ
      } = (0, GZ.J)();
      return (0, IZ.jsxs)("div", {
        className: "SchematicList",
        children: [fZ && (0, IZ.jsx)(pZ.d, {}), !fZ && 0 === QZ.length && (0, IZ.jsx)("div", {
          className: "NoSchematicsText",
          children: NZ("worldBuilder:noSavedSchematic")
        }), !fZ && QZ.map((ZZ => (0, IZ.jsx)(yZ.f, {
          source: {
            type: "schematic",
            schematic: ZZ
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            aZ(ZZ)
          },
          isSelected: sZ.includes(ZZ.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: ZZ.isAutoExported && rZ,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, ZZ.schematicId)))]
      })
    }

    function KZ(ZZ) {
      let {
        ownedSchematics: fZ,
        currentWorldSchematicId: QZ,
        onClose: sZ
      } = ZZ;
      const {
        t: pZ
      } = (0, GZ.J)(), [yZ, KZ] = (0, aZ.useState)(null);
      return (0, IZ.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === yZ && (0, IZ.jsxs)(IZ.Fragment, {
          children: [(0, IZ.jsx)(gZ.d, {
            role: "heading",
            "aria-level": 1,
            children: pZ("worldBuilder:schematicList")
          }), (0, IZ.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, IZ.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: pZ("worldBuilder:clickSchematicForOptions")
            }), (0, IZ.jsx)(NZ.d, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, IZ.jsx)(CZ, {
                loading: !1,
                schematics: fZ,
                onSchematicPicked: ZZ => {
                  KZ(ZZ)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== yZ && (0, IZ.jsx)(rZ.e, {
          schematic: yZ,
          inSourceWorld: yZ.schematicId === QZ,
          onSchematicUpdate: ZZ => {
            KZ(ZZ)
          },
          onClose: () => {
            KZ(null), sZ()
          }
        })]
      })
    }

    function vZ(ZZ) {
      let {
        ownedSchematics: fZ,
        currentWorldSchematicId: QZ,
        onClose: aZ
      } = ZZ;
      sZ.NotificationProvider.showCustomPopup({
        body: ZZ => (0, IZ.jsx)(KZ, {
          ownedSchematics: fZ,
          currentWorldSchematicId: QZ,
          onClose: ZZ
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: aZ,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  8475: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => CZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(1829),
      pZ = QZ(1923),
      yZ = QZ(5619),
      rZ = QZ(826),
      NZ = QZ(5596),
      gZ = QZ(6945),
      IZ = QZ(1395);

    function CZ(ZZ) {
      let {
        game: fZ
      } = ZZ;
      const QZ = (0, rZ.is99NightsCrazyGamesBundle)() ? "large" : "small",
        aZ = (0, NZ.d)(fZ, QZ),
        CZ = (0, yZ.g)(aZ),
        KZ = void 0 !== CZ.blurhash;
      return (0, IZ.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [CZ.isLoading && !KZ && (0, IZ.jsx)(pZ.d, {
          loaderType: "Secondary"
        }), !CZ.failed && (null !== CZ.src || KZ) && (0, IZ.jsx)("div", {
          className: sZ()("SchematicImage", gZ.i, {
            SchematicImageFadeIn: CZ.fadeIn && !KZ
          }),
          style: (0, gZ.e)(CZ),
          children: (0, IZ.jsx)(gZ.c, {
            image: CZ
          })
        }), CZ.failed && (0, IZ.jsx)("div", {
          className: "SchematicImageError",
          children: (0, IZ.jsx)(GZ.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8587: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => qZ
    });
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(8552),
      yZ = QZ(1923),
      rZ = QZ(1509),
      NZ = QZ(6565),
      gZ = QZ(6719),
      IZ = QZ(1829),
      CZ = QZ(6574),
      KZ = QZ(8596),
      vZ = QZ(8610),
      uZ = QZ(1395);

    function qZ(ZZ) {
      let {
        folderName: fZ,
        onTexturePackUpdated: sZ,
        disabled: qZ = !1,
        maxFileSizeMb: zZ,
        packOwner: hZ
      } = ZZ;
      const {
        t: oZ
      } = (0, rZ.J)(), [nZ, JZ] = (0, aZ.useState)(!1), [cZ, bZ] = (0, aZ.useState)(null), [AZ, WZ] = (0, aZ.useState)([]), SZ = (0, aZ.useRef)(null);
      async function LZ(ZZ) {
        JZ(!0), WZ([]), SZ.current = null;
        try {
          const {
            texturePackJson: fZ,
            warnings: aZ
          } = await (0, NZ.n)(ZZ);
          if ("customGame" === hZ && (0, gZ.g)(fZ)) return void bZ(oZ(gZ.b));
          if (void 0 !== zZ) {
            const ZZ = JSON.stringify(fZ).length / 1048576;
            if (ZZ > zZ) return void bZ(oZ("customTexturePack:packTooBig", {
              size: ZZ.toFixed(1),
              max: zZ
            }))
          }
          bZ(null);
          const GZ = aZ.map((ZZ => {
            let {
              translationKey: fZ,
              params: QZ
            } = ZZ;
            return (0, KZ.h)(oZ, fZ, QZ)
          }));
          WZ(GZ), sZ(fZ), SZ.current = fZ,
            function(ZZ, fZ) {
              const aZ = ZZ.modelOverrides;
              aZ && QZ.e(299).then((() => QZ(40076))).then((QZ => {
                let {
                  packDisplayName: sZ,
                  refusedPackModels: GZ,
                  packModelSummary: pZ
                } = QZ;
                const yZ = sZ(ZZ.metaData),
                  rZ = pZ(yZ, GZ(yZ, aZ, !1));
                rZ && fZ(rZ)
              })).catch((ZZ => {
                console.error("Checking the texture pack's models failed:", ZZ)
              }))
            }(fZ, (ZZ => {
              SZ.current === fZ && WZ([...GZ, ZZ])
            }))
        } catch (fZ) {
          if (fZ instanceof CZ.e) {
            const ZZ = "customTexturePack:invalidPack" !== fZ.translationKey || (0, vZ.e)() ? fZ.translationKey : "customTexturePack:invalidPackZip";
            bZ((0, KZ.h)(oZ, ZZ, fZ.params))
          } else console.error("Couldn't read the texture pack", fZ), bZ(oZ("customTexturePack:errorTitle"))
        } finally {
          JZ(!1)
        }
      }
      const {
        getRootProps: eZ,
        getInputProps: MZ,
        isDragActive: XZ,
        open: dZ
      } = (0, pZ.c)({
        onDrop: LZ,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: qZ
      });
      return (0, uZ.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, uZ.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [oZ("settingsMenu:customTextureWarning"), ".", (0, uZ.jsx)("br", {}), oZ("settingsMenu:viewDocumentation"), ":", " ", (0, uZ.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), cZ && (0, uZ.jsxs)("div", {
          className: "CustomTextureError",
          children: [oZ("general:error"), ": ", cZ]
        }), AZ.length > 0 && (0, uZ.jsxs)("div", {
          className: "CustomTexturePackWarnings",
          children: [(0, uZ.jsx)("div", {
            children: oZ("customTexturePack:loadedWithSkips")
          }), AZ.map((ZZ => (0, uZ.jsx)("div", {
            children: ZZ
          }, ZZ)))]
        }), (0, uZ.jsxs)("div", {
          ...eZ({
            className: GZ()("CustomTextureFolderUpload", {
              ActiveDrag: XZ,
              Disabled: qZ
            })
          }),
          children: [(0, uZ.jsx)("input", {
            ...MZ({
              webkitdirectory: "true"
            })
          }), nZ && (0, uZ.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, uZ.jsx)(yZ.d, {})
          }), !nZ && !XZ && fZ && (0, uZ.jsxs)(uZ.Fragment, {
            children: [(0, uZ.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, uZ.jsx)(IZ.d, {
                name: "folder-image"
              })
            }), (0, uZ.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: fZ
            })]
          }), !nZ && (XZ || !fZ) && (0, uZ.jsxs)(uZ.Fragment, {
            children: [(0, uZ.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, uZ.jsx)(IZ.d, {
                name: "up-from-bracket"
              })
            }), (0, uZ.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: oZ((0, vZ.e)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !nZ && (0, uZ.jsx)(vZ.c, {
            disabled: qZ,
            openFolderPicker: dZ,
            onFiles: ZZ => {
              LZ(ZZ)
            }
          })]
        })]
      })
    }
  },
  8610: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => gZ,
      e: () => NZ
    });
    var aZ = QZ(74),
      sZ = QZ(1909),
      GZ = QZ(1509),
      pZ = QZ(116),
      yZ = QZ(6489),
      rZ = QZ(1395);

    function NZ() {
      return !(0, pZ.isMobile)()
    }

    function gZ(ZZ) {
      let {
        disabled: fZ,
        openFolderPicker: QZ,
        onFiles: pZ
      } = ZZ;
      const {
        t: gZ
      } = (0, GZ.J)(), IZ = (0, aZ.useRef)(null);
      return (0, rZ.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, rZ.jsx)("input", {
          ref: IZ,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(ZZ) {
            const fZ = Array.from(ZZ.target.files);
            ZZ.target.value = "", pZ(fZ)
          }
        }), NZ() && (0, rZ.jsx)(sZ.d, {
          disabled: fZ,
          onClick: QZ,
          children: gZ("general:chooseFolder")
        }), (0, rZ.jsx)(sZ.d, {
          disabled: fZ,
          onClick: () => {
            (0, yZ.d)(IZ.current)
          },
          children: gZ("general:chooseZip")
        })]
      })
    }
  },
  8585: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => uZ,
      c: () => qZ
    });
    var aZ = QZ(6565),
      sZ = QZ(3085),
      GZ = QZ(74),
      pZ = QZ(1360),
      yZ = QZ.n(pZ),
      rZ = QZ(1581),
      NZ = QZ(1923),
      gZ = QZ(6557),
      IZ = QZ(1782),
      CZ = QZ(8587),
      KZ = QZ(8618),
      vZ = QZ(1395);

    function uZ() {
      var ZZ;
      const [, fZ] = (0, GZ.useReducer)((ZZ => ZZ + 1), 0);

      function QZ(ZZ) {
        gZ.e.setFromJson(ZZ, "player");
        const QZ = gZ.e.saveTexturePack(),
          aZ = gZ.e.toJson();
        QZ.then((ZZ => {
          ZZ && (0, KZ.d)(aZ)
        })), fZ()
      }
      async function pZ(ZZ) {
        if (gZ.e.getId() !== ZZ.metaData.id) {
          if (gZ.e.getId() === sZ.r.CUSTOM && gZ.e.getFromFolderName()) {
            const ZZ = IZ.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await ZZ.getResult()) return
          }
          QZ(ZZ)
        }
      }
      const yZ = aZ.e,
        rZ = [yZ, ...Object.values(sZ.r).filter((ZZ => ZZ !== yZ))];
      return (0, vZ.jsx)(vZ.Fragment, {
        children: (0, vZ.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, vZ.jsx)("div", {
            className: "TexturePackList",
            children: rZ.map((ZZ => (0, vZ.jsx)(qZ, {
              id: ZZ,
              isSelected: ZZ === gZ.e.getId(),
              setSelected: pZ
            }, ZZ)))
          }), gZ.e.getId() === sZ.r.CUSTOM && (0, vZ.jsx)(CZ.b, {
            folderName: null !== (ZZ = gZ.e.getFromFolderName()) && void 0 !== ZZ ? ZZ : null,
            onTexturePackUpdated: function(ZZ) {
              QZ(ZZ)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function qZ(ZZ) {
      let {
        id: fZ,
        isSelected: QZ,
        setSelected: pZ,
        disabled: gZ = !1
      } = ZZ;
      const [IZ, CZ] = (0, GZ.useState)(!0), [KZ, uZ] = (0, GZ.useState)(""), [qZ, zZ] = (0, GZ.useState)(""), [hZ, oZ] = (0, GZ.useState)(""), nZ = (0, GZ.useRef)({});
      return (0, GZ.useEffect)((() => {
        (0, aZ.k)(fZ).then((ZZ => {
          var fZ;
          ZZ && (nZ.current = ZZ, CZ(!1), uZ(nZ.current.metaData.name), zZ(nZ.current.metaData.author), oZ(null !== (fZ = nZ.current.metaData.previewImage) && void 0 !== fZ ? fZ : ""))
        })).catch((ZZ => {
          console.warn(`Failed to fetch texture pack ${fZ}`, ZZ)
        }))
      }), [fZ]), (0, vZ.jsxs)(rZ.d, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": gZ || void 0,
        className: yZ()("TexturePack", {
          Selected: QZ,
          Custom: fZ === sZ.r.CUSTOM,
          Disabled: gZ
        }),
        onClick: () => {
          IZ || gZ || pZ(nZ.current)
        },
        children: [(0, vZ.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: hZ ? `url(${hZ})` : void 0
          }
        }), IZ && (0, vZ.jsx)("div", {
          className: "TexturePackName",
          children: (0, vZ.jsx)(NZ.d, {})
        }), !IZ && KZ && (0, vZ.jsx)("div", {
          className: "TexturePackName",
          children: KZ
        }), !IZ && qZ && (0, vZ.jsx)("div", {
          className: "TexturePackAuthor",
          children: qZ
        })]
      })
    }
  },
  8596: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => yZ,
      e: () => pZ,
      h: () => GZ
    });
    var aZ = QZ(8598);
    const sZ = [ZZ => ZZ.strict ? "strict" : "nonStrict", ZZ => ZZ.program];

    function GZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const aZ = {};
      for (const sZ in QZ) aZ[sZ] = `\0${sZ}\0`;
      return ZZ(fZ, aZ).replace(/\0(\w+)\0/g, ((ZZ, fZ) => QZ[fZ]))
    }

    function pZ(ZZ) {
      return null === ZZ.file ? null : ZZ.line > 0 ? `${ZZ.file}:${ZZ.line}` : ZZ.file
    }

    function yZ(ZZ) {
      const fZ = new Map(ZZ.map((ZZ => [rZ(ZZ).join("."), ZZ])));
      if (0 === fZ.size) return [];
      const QZ = gZ([...fZ.values()]);
      return 0 === QZ[0].length ? [] : QZ
    }

    function rZ(ZZ) {
      return sZ.map((fZ => fZ(ZZ)))
    }
    const NZ = sZ.map((ZZ => new Set(aZ.h.map(ZZ)).size));

    function gZ(ZZ) {
      const fZ = sZ.map((fZ => new Set(ZZ.map(fZ)))),
        QZ = fZ.reduce(((ZZ, fZ) => ZZ * fZ.size), 1),
        aZ = fZ.every(((ZZ, fZ) => 1 === ZZ.size || ZZ.size === NZ[fZ]));
      if (QZ === ZZ.length && aZ) return [sZ.filter(((ZZ, QZ) => 1 === fZ[QZ].size)).map((fZ => fZ(ZZ[0])))];
      let GZ = null;
      for (let pZ = 0; pZ < sZ.length; pZ++) {
        if (1 === fZ[pZ].size) continue;
        const QZ = IZ(ZZ, sZ[pZ]).flatMap(gZ);
        (null === GZ || QZ.length < GZ.length) && (GZ = QZ)
      }
      return GZ
    }

    function IZ(ZZ, fZ) {
      const QZ = new Map;
      for (const sZ of ZZ) {
        var aZ;
        const ZZ = fZ(sZ);
        QZ.set(ZZ, [...null !== (aZ = QZ.get(ZZ)) && void 0 !== aZ ? aZ : [], sZ])
      }
      return [...QZ.values()]
    }
  },
  55492: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      runClientGameMessage: () => kZ
    });
    var aZ = QZ(3455),
      sZ = QZ(164),
      GZ = QZ(3493),
      pZ = QZ(1756),
      yZ = QZ(39455),
      rZ = QZ(8552),
      NZ = QZ(1360),
      gZ = QZ.n(NZ),
      IZ = QZ(74),
      CZ = QZ(1782),
      KZ = QZ(1909),
      vZ = QZ(167),
      uZ = QZ(1509),
      qZ = QZ(1829),
      zZ = QZ(1581),
      hZ = QZ(1599),
      oZ = QZ(1395);

    function nZ(ZZ) {
      let {
        onFilePicked: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, uZ.J)(), [aZ, sZ] = (0, IZ.useState)(null), {
        getRootProps: GZ,
        getInputProps: pZ,
        isDragActive: yZ
      } = (0, rZ.c)({
        onDrop: ZZ => {
          ZZ.length > 0 && sZ(ZZ[0])
        },
        useFsAccessApi: !1
      }), NZ = aZ && aZ.size > 1024 * vZ.Lc;
      return (0, oZ.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, oZ.jsxs)("div", {
          ...GZ({
            className: gZ()("SchematicUpload", {
              ActiveDrag: yZ
            })
          }),
          children: [(0, oZ.jsx)("input", {
            ...pZ({
              accept: ".bloxdschem"
            })
          }), !yZ && aZ ? (0, oZ.jsxs)(oZ.Fragment, {
            children: [(0, oZ.jsx)("div", {
              className: gZ()("SchematicUploadIcon", "Active", {
                TooBig: NZ
              }),
              children: (0, oZ.jsx)(qZ.d, {
                name: "file-lines"
              })
            }), (0, oZ.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: aZ.name
            })]
          }) : (0, oZ.jsxs)(oZ.Fragment, {
            children: [(0, oZ.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, oZ.jsx)(qZ.d, {
                name: "up-from-bracket"
              })
            }), (0, oZ.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: QZ("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, oZ.jsx)(KZ.k, {
          disabled: NZ || !aZ,
          className: "SchematicUploadButton",
          onClick: () => {
            !NZ && aZ && fZ(aZ)
          },
          children: NZ ? QZ("worldBuilder:fileTooBig", {
            maxSizeKb: vZ.Lc
          }) : QZ("worldBuilder:upload")
        })]
      })
    }

    function JZ(ZZ) {
      let {
        ownedSchematics: fZ,
        onClose: QZ,
        onChosenPreset: aZ,
        onChosenFile: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, uZ.J)();
      return (0, oZ.jsxs)(oZ.Fragment, {
        children: [(0, oZ.jsx)(hZ.d, {
          role: "heading",
          "aria-level": 1,
          children: GZ("worldBuilder:loadSchematic")
        }), (0, oZ.jsxs)("div", {
          className: "SchematicPopupBody",
          children: [(0, oZ.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: GZ("worldBuilder:chooseOneOfYourSchematics")
          }), (0, oZ.jsx)(zZ.d, {
            level: 2,
            className: "SchematicPopupSchematicListContainer",
            children: (0, oZ.jsx)(yZ.e, {
              schematics: fZ,
              onSchematicPicked: ZZ => {
                aZ(ZZ.schematicId), QZ()
              },
              loading: !1,
              disableAutoExport: !0
            })
          }), (0, oZ.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: GZ("worldBuilder:uploadNewSchematic")
          }), (0, oZ.jsx)(nZ, {
            onFilePicked: async ZZ => {
              try {
                await sZ(ZZ)
              } catch (fZ) {
                console.warn("Schematic upload failed", fZ)
              } finally {
                QZ()
              }
            }
          })]
        })]
      })
    }
    var cZ = QZ(8501),
      bZ = QZ(2253),
      AZ = QZ(7242),
      WZ = QZ(746);

    function SZ(ZZ) {
      var fZ;
      let {
        ownedSchematics: QZ,
        onClose: aZ,
        onChosenEdit: sZ,
        onChosenNew: GZ,
        onChosenDownload: pZ
      } = ZZ;
      const {
        t: rZ
      } = (0, uZ.J)(), [NZ, gZ] = (0, IZ.useState)("choose"), [CZ, vZ] = (0, IZ.useState)(null), [qZ, nZ] = (0, IZ.useState)(null);
      return (0, oZ.jsxs)(oZ.Fragment, {
        children: [(0, oZ.jsx)(hZ.d, {
          role: "heading",
          "aria-level": 1,
          children: rZ("worldBuilder:saveSchematic")
        }), (0, oZ.jsxs)("div", {
          className: "SchematicPopupBody",
          children: ["choose" === NZ && (0, oZ.jsxs)(oZ.Fragment, {
            children: [(0, oZ.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: rZ("worldBuilder:overwriteOneOfYourSchematics")
            }), (0, oZ.jsx)(zZ.d, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, oZ.jsx)(yZ.e, {
                schematics: QZ,
                onSchematicPicked: ZZ => {
                  vZ(ZZ.schematicId), nZ("existing"), gZ("save")
                },
                loading: !1,
                disableAutoExport: !1
              })
            }), (0, oZ.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: rZ("general:otherOptions")
            }), (0, oZ.jsxs)("div", {
              className: "OtherOptions",
              children: [(0, oZ.jsx)(KZ.k, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  nZ("new"), gZ("save")
                },
                children: rZ("worldBuilder:saveAsNewSchematic")
              }), (0, oZ.jsx)(KZ.d, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  nZ("file"), gZ("save")
                },
                children: rZ("worldBuilder:downloadSchematic")
              })]
            })]
          }), "choose" !== NZ && (0, oZ.jsx)(LZ, {
            type: qZ,
            ownedSchematics: QZ,
            onSubmit: (ZZ, fZ, QZ) => {
              "file" === qZ ? pZ(fZ, ZZ) : "new" === qZ ? GZ(fZ, QZ, ZZ) : sZ(CZ, fZ, QZ, ZZ), aZ()
            },
            onBack: () => {
              gZ("choose")
            },
            prepopName: "existing" === qZ ? null === (fZ = QZ.find((ZZ => ZZ.schematicId === CZ))) || void 0 === fZ ? void 0 : fZ.name : null
          })]
        })]
      })
    }

    function LZ(ZZ) {
      let {
        type: fZ,
        prepopName: QZ,
        ownedSchematics: aZ,
        onSubmit: sZ,
        onBack: GZ
      } = ZZ;
      const {
        t: pZ
      } = (0, uZ.J)(), [yZ, rZ] = (0, IZ.useState)(""), [NZ, CZ] = (0, IZ.useState)(""), [vZ, qZ] = (0, IZ.useState)(null), [zZ, hZ] = (0, IZ.useState)(!0), nZ = ZZ => {
        var sZ;
        ZZ = null !== (sZ = ZZ) && void 0 !== sZ ? sZ : yZ;
        const GZ = (0, WZ.nb)(ZZ, "new" === fZ || "existing" === fZ && ZZ !== QZ);
        return GZ ? (qZ(pZ(GZ.translationKey, GZ.params)), !1) : "new" === fZ && aZ.find((fZ => fZ.name === ZZ)) ? (qZ(pZ("worldBuilder:schematicAlreadyExists")), !1) : (qZ(null), !0)
      };
      return (0, oZ.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, oZ.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: pZ("general:name")
        }), (0, oZ.jsx)(bZ.e, {
          className: gZ()("SaveSchematicName", {
            Error: vZ
          }),
          forcedText: QZ,
          onValueChange: ZZ => {
            rZ(ZZ), nZ(ZZ)
          },
          placeholderText: pZ("worldBuilder:schematicNamePlaceholder"),
          maxLength: WZ.fb
        }), (0, oZ.jsx)("h2", {
          className: gZ()("SaveSchematicError", {
            Hidden: !vZ
          }),
          children: vZ
        }), (0, oZ.jsx)("h2", {
          className: gZ()("SchematicPopupSubtitle", {
            Hidden: "file" === fZ
          }),
          children: pZ("general:description")
        }), (0, oZ.jsx)(bZ.e, {
          className: gZ()("SaveSchematicDescription", {
            Hidden: "file" === fZ
          }),
          onValueChange: CZ,
          placeholderText: pZ("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: WZ.db,
          useTextarea: !0
        }), (0, oZ.jsxs)("div", {
          className: gZ()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === fZ
          }),
          children: [(0, oZ.jsx)(AZ.c, {
            checked: zZ,
            onChange: ZZ => {
              hZ(ZZ.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, oZ.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: pZ("existing" === fZ ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === fZ && (0, oZ.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: pZ("worldBuilder:lobbyCodeWarning")
        }), (0, oZ.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, oZ.jsx)(KZ.k, {
            className: "SaveSchematicButton",
            onClick: () => {
              nZ() && sZ(zZ, yZ, NZ)
            },
            children: pZ("file" === fZ ? "general:download" : "general:save")
          }), (0, oZ.jsx)(KZ.M, {
            className: "SaveSchematicButton",
            onClick: GZ,
            children: pZ("general:cancel")
          })]
        })]
      })
    }
    var eZ = QZ(1957),
      MZ = QZ(1559),
      XZ = QZ(1428);
    async function dZ(ZZ) {
      var fZ;
      let QZ;
      try {
        const fZ = await XZ.userContextManager.getCurrentUserContext();
        QZ = await eZ.c.makeSocialApiRequest("/social/get-custom-game-live-counts", fZ, {
          schematicId: ZZ
        })
      } catch (GZ) {
        return console.warn("Couldn't count a custom game's players before saving over it", GZ), !0
      }
      if (!((null === (fZ = QZ) || void 0 === fZ ? void 0 : fZ.players) >= 1)) return !0;
      const aZ = function(ZZ) {
          let {
            lobbies: fZ,
            players: QZ
          } = ZZ;
          return fZ > 1 ? "worldBuilder:gameUpdateRestartsLobbies" : QZ > 1 ? "worldBuilder:gameUpdateRestartsOneLobby" : "worldBuilder:gameUpdateRestartsOneLobbyOnePlayer"
        }(QZ),
        sZ = (0, uZ.r)(MZ.f.get().getCurrentLanguageCode(), aZ);
      return !0 === await CZ.NotificationProvider.showPromptPopup({
        icon: "rocket-launch",
        title: aZ,
        textOpts: {
          title: {
            lobbies: QZ.lobbies.toLocaleString(sZ),
            players: QZ.players.toLocaleString(sZ)
          }
        },
        confirmText: "general:save",
        cancelText: "general:cancel",
        tone: "destructive",
        unlockPointerKey: "gameUpdatePrompt",
        middleScreenPopupContainerClassName: "GameUpdatePrompt"
      }).getResult()
    }
    var EZ = QZ(2637),
      tZ = QZ(1514),
      iZ = QZ(2333),
      HZ = QZ(43028);
    let PZ = null;

    function UZ(ZZ) {
      EZ.gameBridge.send("sendChatMessage", {
        hg: `//export ${ZZ}`,
        channelName: null
      })
    }

    function kZ(ZZ, fZ) {
      if ("devDownloadJson" !== ZZ) ! function(ZZ, fZ) {
        const QZ = tZ.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, pZ.e)().websocketUrl);
        let rZ = !1;
        const NZ = async (ZZ, fZ) => {
          if (rZ) return;
          rZ = !0;
          const {
            gameNameWithVariation: aZ,
            lobbyName: sZ
          } = (0, pZ.e)(), yZ = {
            gameNameWithVariation: aZ,
            lobbyName: sZ
          };
          return await (0, XZ.postJsonWithMetricsCookiesAndJsonResponse)(`${QZ}/schematic/${ZZ}`, GZ.n[ZZ].toBuffer({
            ...yZ,
            ...fZ
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === ZZ) {
          let ZZ = !1;
          ! function(ZZ) {
            let {
              ownedSchematics: fZ,
              onChosenDownload: QZ,
              onChosenEdit: aZ,
              onChosenNew: sZ,
              onClose: GZ
            } = ZZ;
            CZ.NotificationProvider.showCustomPopup({
              body: ZZ => (0, oZ.jsx)(SZ, {
                ownedSchematics: fZ,
                onChosenDownload: QZ,
                onChosenEdit: aZ,
                onChosenNew: sZ,
                onClose: ZZ
              }),
              middleScreenPopupClassName: "SchematicPopup",
              onClose: GZ,
              unlockPointerKey: "schematicSaverPopup"
            })
          }({
            ownedSchematics: fZ,
            onChosenDownload: (ZZ, fZ) => {
              NZ("download-schematic", {
                name: ZZ,
                includeLobbyCode: fZ
              }).then((fZ => {
                let {
                  buffer: {
                    data: QZ
                  }
                } = fZ;
                const sZ = aZ.BI.from(QZ);
                (0, iZ.downloadBlob)(new Blob([sZ], {
                  type: "application/octet-stream"
                }), `${ZZ}.bloxdschem`)
              }))
            },
            onClose: () => {
              if (ZZ) return;
              NZ("cancel", {})
            },
            onChosenEdit: (fZ, QZ, aZ, sZ) => {
              const GZ = {
                schematicId: fZ,
                name: QZ,
                description: aZ,
                includeLobbyCode: sZ
              };
              ZZ = !0, dZ(fZ).then((ZZ => {
                if (ZZ) NZ("save-to-profile", GZ);
                else {
                  NZ("cancel", {})
                }
              }))
            },
            onChosenNew: (ZZ, fZ, QZ) => {
              NZ("save-to-profile", {
                schematicId: null,
                name: ZZ,
                description: fZ,
                includeLobbyCode: QZ
              })
            }
          })
        } else if ("Plugin|WorldBuilder|LoadSchematic" === ZZ) ! function(ZZ) {
          let {
            ownedSchematics: fZ,
            onChosenFile: QZ,
            onChosenPreset: aZ,
            onClose: sZ
          } = ZZ;
          CZ.NotificationProvider.showCustomPopup({
            body: ZZ => (0, oZ.jsx)(JZ, {
              ownedSchematics: fZ,
              onChosenFile: QZ,
              onChosenPreset: aZ,
              onClose: ZZ
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: sZ,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: fZ,
          onChosenFile: async ZZ => {
            const fZ = aZ.BI.from(await ZZ.arrayBuffer()),
              {
                gameNameWithVariation: sZ,
                lobbyName: yZ
              } = (0, pZ.e)();
            await (0, XZ.postBinaryWithMetricsCookiesAndCustomResponse)(`${QZ}/schematic/upload-schematic`, GZ.n["upload-schematic"].toBuffer({
              gameNameWithVariation: sZ,
              lobbyName: yZ,
              schematic: fZ
            }), {
              retries: 1
            }, XZ.HttpPayloadType.json)
          },
          onChosenPreset: ZZ => {
            NZ("load-from-profile", {
              schematicId: ZZ
            })
          },
          onClose: () => {
            NZ("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === ZZ)(0, yZ.h)({
          ownedSchematics: Array.isArray(fZ) ? fZ : fZ.schematics,
          currentWorldSchematicId: Array.isArray(fZ) ? null : fZ.currentWorldSchematicId,
          onClose: () => {
            NZ("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === ZZ) {
          var gZ;
          const ZZ = null !== (gZ = fZ.schematic) && void 0 !== gZ ? gZ : fZ;
          (0, cZ.i)({
            schematic: ZZ,
            inSourceWorld: ZZ.schematicId === fZ.currentWorldSchematicId,
            presetGameCategory: (0, HZ.l)(),
            onClose: () => {
              NZ("cancel", {})
            }
          })
        } else if ("Plugin|WorldBuilder|ConfirmGameUpdate" === ZZ) {
          var IZ;
          if (!Array.isArray(fZ) || "string" !== typeof fZ[0] || "string" !== typeof fZ[1]) return;
          const [ZZ, QZ] = fZ;
          if ((null === (IZ = PZ) || void 0 === IZ ? void 0 : IZ.token) === QZ) return void(null !== PZ.answer && UZ(PZ.answer));
          const aZ = {
            token: QZ,
            answer: null
          };
          PZ = aZ, dZ(ZZ).then((ZZ => {
            aZ.answer = `${ZZ?sZ.p:sZ.o}${QZ}`, UZ(aZ.answer)
          }))
        } else console.error(`Unknown plugin message type ${ZZ}`)
      }(ZZ, fZ);
      else {
        const ZZ = JSON.stringify(fZ.data, null, 2);
        (0, iZ.downloadBlob)(new Blob([ZZ], {
          type: "application/json"
        }), fZ.filename)
      }
    }
  },
  8626: (ZZ, fZ, QZ) => {
    function aZ(ZZ, fZ) {
      return pZ(ZZ, fZ)
    }

    function sZ(ZZ, fZ) {
      return pZ(GZ(ZZ), GZ(fZ))
    }

    function GZ(ZZ) {
      var fZ, QZ, aZ, sZ, GZ;
      return {
        textureOverrides: null !== (fZ = ZZ.textureOverrides) && void 0 !== fZ ? fZ : {},
        modelOverrides: null !== (QZ = ZZ.modelOverrides) && void 0 !== QZ ? QZ : {},
        skyBoxes: null !== (aZ = ZZ.skyBoxes) && void 0 !== aZ ? aZ : {},
        customCss: null !== (sZ = ZZ.customCss) && void 0 !== sZ ? sZ : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (GZ = ZZ.animations) && void 0 !== GZ ? GZ : {}
      }
    }

    function pZ(ZZ, fZ) {
      if (ZZ === fZ) return !0;
      if ("object" !== typeof ZZ || "object" !== typeof fZ || null === ZZ || null === fZ || Array.isArray(ZZ) !== Array.isArray(fZ)) return !1;
      const QZ = ZZ,
        aZ = fZ,
        sZ = Object.keys(QZ);
      return sZ.length === Object.keys(aZ).length && sZ.every((ZZ => Object.prototype.hasOwnProperty.call(aZ, ZZ) && pZ(QZ[ZZ], aZ[ZZ])))
    }
    QZ.d(fZ, {
      d: () => sZ,
      e: () => aZ
    })
  },
  8618: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ,
      f: () => yZ
    });
    var aZ = QZ(3085),
      sZ = QZ(8626);
    let GZ = null;

    function pZ(ZZ) {
      GZ = {
        pack: ZZ.metaData.id === aZ.e ? null : ZZ
      }
    }

    function yZ(ZZ) {
      return !(null === GZ || !(0, sZ.e)(GZ.pack, ZZ)) && (GZ = null, !0)
    }
  },
  8518: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      B: () => NZ,
      d: () => pZ,
      e: () => sZ,
      g: () => IZ,
      i: () => CZ,
      j: () => qZ,
      m: () => rZ,
      n: () => aZ,
      p: () => KZ,
      q: () => vZ,
      s: () => uZ,
      w: () => GZ,
      x: () => yZ
    });
    const aZ = ["public", "unlisted", "private"],
      sZ = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      GZ = 20,
      pZ = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      yZ = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      rZ = ["default", "customSchematic"],
      NZ = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      gZ = ["survival", "peaceful", "creative"],
      IZ = ["default", "flat", "twoDimensions", "skyGrid"],
      CZ = ["dayNight", "fallDamage", "survivalGuns"],
      KZ = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function vZ(ZZ) {
      return gZ.includes(ZZ)
    }

    function uZ(ZZ) {
      return IZ.includes(ZZ)
    }
    const qZ = ["global", "perLobby", "none"]
  },
  8564: (ZZ, fZ, QZ) => {
    var aZ = QZ(8567);

    function sZ() {}

    function GZ() {}
    GZ.resetWarningCache = sZ, ZZ.exports = function() {
      function ZZ(ZZ, fZ, QZ, sZ, GZ, pZ) {
        if (pZ !== aZ) {
          var yZ = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw yZ.name = "Invariant Violation", yZ
        }
      }

      function fZ() {
        return ZZ
      }
      ZZ.isRequired = ZZ;
      var QZ = {
        array: ZZ,
        bigint: ZZ,
        bool: ZZ,
        func: ZZ,
        number: ZZ,
        object: ZZ,
        string: ZZ,
        symbol: ZZ,
        any: ZZ,
        arrayOf: fZ,
        element: ZZ,
        elementType: ZZ,
        instanceOf: fZ,
        node: ZZ,
        objectOf: fZ,
        oneOf: fZ,
        oneOfType: fZ,
        shape: fZ,
        exact: fZ,
        checkPropTypes: GZ,
        resetWarningCache: sZ
      };
      return QZ.PropTypes = QZ, QZ
    }
  },
  8558: (ZZ, fZ, QZ) => {
    ZZ.exports = QZ(8564)()
  },
  8567: ZZ => {
    ZZ.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);