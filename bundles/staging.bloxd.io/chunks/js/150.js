export const id = 150;
export const ids = [150];
export const modules = {
  38957: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => nt,
      f: () => Mt
    });
    var kt = Bt(69),
      St = Bt(1781),
      Nt = Bt(1452),
      gt = Bt(1912),
      Lt = Bt(6609),
      Yt = Bt(8220),
      Dt = Bt(1540),
      dt = Bt(1577),
      xt = Bt(1338);

    function nt(tt) {
      let {
        loading: rt,
        schematics: Bt,
        onSchematicPicked: kt,
        selectedSchematicIdList: St = [],
        disableAutoExport: Yt
      } = tt;
      const {
        t: Dt
      } = (0, Nt.B)();
      return (0, xt.jsxs)("div", {
        className: "SchematicList",
        children: [rt && (0, xt.jsx)(gt.c, {}), !rt && 0 === Bt.length && (0, xt.jsx)("div", {
          className: "NoSchematicsText",
          children: Dt("worldBuilder:noSavedSchematic")
        }), !rt && Bt.map((tt => (0, xt.jsx)(Lt.i, {
          source: {
            type: "schematic",
            schematic: tt
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            kt(tt)
          },
          isSelected: St.includes(tt.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: tt.isAutoExported && Yt,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, tt.schematicId)))]
      })
    }

    function Ut(tt) {
      let {
        ownedSchematics: rt,
        currentWorldSchematicId: Bt,
        onClose: St
      } = tt;
      const {
        t: gt
      } = (0, Nt.B)(), [Lt, Ut] = (0, kt.useState)(null);
      return (0, xt.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === Lt && (0, xt.jsxs)(xt.Fragment, {
          children: [(0, xt.jsx)(dt.e, {
            role: "heading",
            "aria-level": 1,
            children: gt("worldBuilder:schematicList")
          }), (0, xt.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, xt.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: gt("worldBuilder:clickSchematicForOptions")
            }), (0, xt.jsx)(Dt.d, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, xt.jsx)(nt, {
                loading: !1,
                schematics: rt,
                onSchematicPicked: tt => {
                  Ut(tt)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== Lt && (0, xt.jsx)(Yt.j, {
          schematic: Lt,
          inSourceWorld: Lt.schematicId === Bt,
          onSchematicUpdate: tt => {
            Ut(tt)
          },
          onClose: () => {
            Ut(null), St()
          }
        })]
      })
    }

    function Mt(tt) {
      let {
        ownedSchematics: rt,
        currentWorldSchematicId: Bt,
        onClose: kt
      } = tt;
      St.NotificationProvider.showCustomPopup({
        body: tt => (0, xt.jsx)(Ut, {
          ownedSchematics: rt,
          currentWorldSchematicId: Bt,
          onClose: tt
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: kt,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  8199: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => nt
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(1815),
      gt = Bt(1912),
      Lt = Bt(5407),
      Yt = Bt(855),
      Dt = Bt(5314),
      dt = Bt(6635),
      xt = Bt(1338);

    function nt(tt) {
      let {
        game: rt
      } = tt;
      const Bt = (0, Yt.is99NightsCrazyGamesBundle)() ? "large" : "small",
        kt = (0, Dt.g)(rt, Bt),
        nt = (0, Lt.c)(kt),
        Ut = void 0 !== nt.blurhash;
      return (0, xt.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [nt.isLoading && !Ut && (0, xt.jsx)(gt.c, {
          loaderType: "Secondary"
        }), !nt.failed && (null !== nt.src || Ut) && (0, xt.jsx)("div", {
          className: St()("SchematicImage", dt.h, {
            SchematicImageFadeIn: nt.fadeIn && !Ut
          }),
          style: (0, dt.g)(nt),
          children: (0, xt.jsx)(dt.c, {
            image: nt
          })
        }), nt.failed && (0, xt.jsx)("div", {
          className: "SchematicImageError",
          children: (0, xt.jsx)(Nt.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8312: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Wt
    });
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(8263),
      Lt = Bt(1912),
      Yt = Bt(1452),
      Dt = Bt(6307),
      dt = Bt(6451),
      xt = Bt(1815),
      nt = Bt(6309),
      Ut = Bt(8321),
      Mt = Bt(8336),
      it = Bt(1338);

    function Wt(tt) {
      let {
        folderName: rt,
        onTexturePackUpdated: St,
        disabled: Wt = !1,
        maxFileSizeMb: ft,
        packOwner: Kt
      } = tt;
      const {
        t: Zt
      } = (0, Yt.B)(), [Xt, Qt] = (0, kt.useState)(!1), [wt, ht] = (0, kt.useState)(null), [Ot, jt] = (0, kt.useState)([]), Pt = (0, kt.useRef)(null);
      async function ct(tt) {
        Qt(!0), jt([]), Pt.current = null;
        try {
          const {
            texturePackJson: rt,
            warnings: kt
          } = await (0, Dt.j)(tt);
          if ("customGame" === Kt && (0, dt.o)(rt)) return void ht(Zt(dt.e));
          if (void 0 !== ft) {
            const tt = JSON.stringify(rt).length / 1048576;
            if (tt > ft) return void ht(Zt("customTexturePack:packTooBig", {
              size: tt.toFixed(1),
              max: ft
            }))
          }
          ht(null);
          const Nt = kt.map((tt => {
            let {
              translationKey: rt,
              params: Bt
            } = tt;
            return (0, Ut.l)(Zt, rt, Bt)
          }));
          jt(Nt), St(rt), Pt.current = rt,
            function(tt, rt) {
              const kt = tt.modelOverrides;
              kt && Bt.e(298).then((() => Bt(39605))).then((Bt => {
                let {
                  packDisplayName: St,
                  refusedPackModels: Nt,
                  packModelSummary: gt
                } = Bt;
                const Lt = St(tt.metaData),
                  Yt = gt(Lt, Nt(Lt, kt, !1));
                Yt && rt(Yt)
              })).catch((tt => {
                console.error("Checking the texture pack's models failed:", tt)
              }))
            }(rt, (tt => {
              Pt.current === rt && jt([...Nt, tt])
            }))
        } catch (rt) {
          if (rt instanceof nt.e) {
            const tt = "customTexturePack:invalidPack" !== rt.translationKey || (0, Mt.g)() ? rt.translationKey : "customTexturePack:invalidPackZip";
            ht((0, Ut.l)(Zt, tt, rt.params))
          } else console.error("Couldn't read the texture pack", rt), ht(Zt("customTexturePack:errorTitle"))
        } finally {
          Qt(!1)
        }
      }
      const {
        getRootProps: bt,
        getInputProps: mt,
        isDragActive: yt,
        open: Ft
      } = (0, gt.b)({
        onDrop: ct,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Wt
      });
      return (0, it.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, it.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [Zt("settingsMenu:customTextureWarning"), ".", (0, it.jsx)("br", {}), Zt("settingsMenu:viewDocumentation"), ":", " ", (0, it.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), wt && (0, it.jsxs)("div", {
          className: "CustomTextureError",
          children: [Zt("general:error"), ": ", wt]
        }), Ot.length > 0 && (0, it.jsxs)("div", {
          className: "CustomTexturePackWarnings",
          children: [(0, it.jsx)("div", {
            children: Zt("customTexturePack:loadedWithSkips")
          }), Ot.map((tt => (0, it.jsx)("div", {
            children: tt
          }, tt)))]
        }), (0, it.jsxs)("div", {
          ...bt({
            className: Nt()("CustomTextureFolderUpload", {
              ActiveDrag: yt,
              Disabled: Wt
            })
          }),
          children: [(0, it.jsx)("input", {
            ...mt({
              webkitdirectory: "true"
            })
          }), Xt && (0, it.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, it.jsx)(Lt.c, {})
          }), !Xt && !yt && rt && (0, it.jsxs)(it.Fragment, {
            children: [(0, it.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, it.jsx)(xt.b, {
                name: "folder-image"
              })
            }), (0, it.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: rt
            })]
          }), !Xt && (yt || !rt) && (0, it.jsxs)(it.Fragment, {
            children: [(0, it.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, it.jsx)(xt.b, {
                name: "up-from-bracket"
              })
            }), (0, it.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: Zt((0, Mt.g)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !Xt && (0, it.jsx)(Mt.c, {
            disabled: Wt,
            openFolderPicker: Ft,
            onFiles: tt => {
              ct(tt)
            }
          })]
        })]
      })
    }
  },
  8336: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => dt,
      g: () => Dt
    });
    var kt = Bt(69),
      St = Bt(1902),
      Nt = Bt(1452),
      gt = Bt(112),
      Lt = Bt(6236),
      Yt = Bt(1338);

    function Dt() {
      return !(0, gt.isMobile)()
    }

    function dt(tt) {
      let {
        disabled: rt,
        openFolderPicker: Bt,
        onFiles: gt
      } = tt;
      const {
        t: dt
      } = (0, Nt.B)(), xt = (0, kt.useRef)(null);
      return (0, Yt.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, Yt.jsx)("input", {
          ref: xt,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(tt) {
            const rt = Array.from(tt.target.files);
            tt.target.value = "", gt(rt)
          }
        }), Dt() && (0, Yt.jsx)(St.g, {
          disabled: rt,
          onClick: Bt,
          children: dt("general:chooseFolder")
        }), (0, Yt.jsx)(St.g, {
          disabled: rt,
          onClick: () => {
            (0, Lt.e)(xt.current)
          },
          children: dt("general:chooseZip")
        })]
      })
    }
  },
  8304: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => it,
      f: () => Wt
    });
    var kt = Bt(6307),
      St = Bt(3013),
      Nt = Bt(69),
      gt = Bt(1313),
      Lt = Bt.n(gt),
      Yt = Bt(1540),
      Dt = Bt(1912),
      dt = Bt(6299),
      xt = Bt(1781),
      nt = Bt(8312),
      Ut = Bt(8341),
      Mt = Bt(1338);

    function it() {
      var tt;
      const [, rt] = (0, Nt.useReducer)((tt => tt + 1), 0);

      function Bt(tt) {
        dt.b.setFromJson(tt, "player");
        const Bt = dt.b.saveTexturePack(),
          kt = dt.b.toJson();
        Bt.then((tt => {
          tt && (0, Ut.c)(kt)
        })), rt()
      }
      async function gt(tt) {
        if (dt.b.getId() !== tt.metaData.id) {
          if (dt.b.getId() === St.t.CUSTOM && dt.b.getFromFolderName()) {
            const tt = xt.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await tt.getResult()) return
          }
          Bt(tt)
        }
      }
      const Lt = kt.b,
        Yt = [Lt, ...Object.values(St.t).filter((tt => tt !== Lt))];
      return (0, Mt.jsx)(Mt.Fragment, {
        children: (0, Mt.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, Mt.jsx)("div", {
            className: "TexturePackList",
            children: Yt.map((tt => (0, Mt.jsx)(Wt, {
              id: tt,
              isSelected: tt === dt.b.getId(),
              setSelected: gt
            }, tt)))
          }), dt.b.getId() === St.t.CUSTOM && (0, Mt.jsx)(nt.c, {
            folderName: null !== (tt = dt.b.getFromFolderName()) && void 0 !== tt ? tt : null,
            onTexturePackUpdated: function(tt) {
              Bt(tt)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function Wt(tt) {
      let {
        id: rt,
        isSelected: Bt,
        setSelected: gt,
        disabled: dt = !1
      } = tt;
      const [xt, nt] = (0, Nt.useState)(!0), [Ut, it] = (0, Nt.useState)(""), [Wt, ft] = (0, Nt.useState)(""), [Kt, Zt] = (0, Nt.useState)(""), Xt = (0, Nt.useRef)({});
      return (0, Nt.useEffect)((() => {
        (0, kt.g)(rt).then((tt => {
          var rt;
          tt && (Xt.current = tt, nt(!1), it(Xt.current.metaData.name), ft(Xt.current.metaData.author), Zt(null !== (rt = Xt.current.metaData.previewImage) && void 0 !== rt ? rt : ""))
        })).catch((tt => {
          console.warn(`Failed to fetch texture pack ${rt}`, tt)
        }))
      }), [rt]), (0, Mt.jsxs)(Yt.d, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": dt || void 0,
        className: Lt()("TexturePack", {
          Selected: Bt,
          Custom: rt === St.t.CUSTOM,
          Disabled: dt
        }),
        onClick: () => {
          xt || dt || gt(Xt.current)
        },
        children: [(0, Mt.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: Kt ? `url(${Kt})` : void 0
          }
        }), xt && (0, Mt.jsx)("div", {
          className: "TexturePackName",
          children: (0, Mt.jsx)(Dt.c, {})
        }), !xt && Ut && (0, Mt.jsx)("div", {
          className: "TexturePackName",
          children: Ut
        }), !xt && Wt && (0, Mt.jsx)("div", {
          className: "TexturePackAuthor",
          children: Wt
        })]
      })
    }
  },
  8321: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Lt,
      i: () => gt,
      l: () => Nt
    });
    var kt = Bt(8330);
    const St = [tt => tt.strict ? "strict" : "nonStrict", tt => tt.program];

    function Nt(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const kt = {};
      for (const St in Bt) kt[St] = `\0${St}\0`;
      return tt(rt, kt).replace(/\0(\w+)\0/g, ((tt, rt) => Bt[rt]))
    }

    function gt(tt) {
      return null === tt.file ? null : tt.line > 0 ? `${tt.file}:${tt.line}` : tt.file
    }

    function Lt(tt) {
      const rt = new Map(tt.map((tt => [Yt(tt).join("."), tt])));
      if (0 === rt.size) return [];
      const Bt = dt([...rt.values()]);
      return 0 === Bt[0].length ? [] : Bt
    }

    function Yt(tt) {
      return St.map((rt => rt(tt)))
    }
    const Dt = St.map((tt => new Set(kt.f.map(tt)).size));

    function dt(tt) {
      const rt = St.map((rt => new Set(tt.map(rt)))),
        Bt = rt.reduce(((tt, rt) => tt * rt.size), 1),
        kt = rt.every(((tt, rt) => 1 === tt.size || tt.size === Dt[rt]));
      if (Bt === tt.length && kt) return [St.filter(((tt, Bt) => 1 === rt[Bt].size)).map((rt => rt(tt[0])))];
      let Nt = null;
      for (let gt = 0; gt < St.length; gt++) {
        if (1 === rt[gt].size) continue;
        const Bt = xt(tt, St[gt]).flatMap(dt);
        (null === Nt || Bt.length < Nt.length) && (Nt = Bt)
      }
      return Nt
    }

    function xt(tt, rt) {
      const Bt = new Map;
      for (const St of tt) {
        var kt;
        const tt = rt(St);
        Bt.set(tt, [...null !== (kt = Bt.get(tt)) && void 0 !== kt ? kt : [], St])
      }
      return [...Bt.values()]
    }
  },
  54996: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      runClientGameMessage: () => Jt
    });
    var kt = Bt(3330),
      St = Bt(153),
      Nt = Bt(3371),
      gt = Bt(1759),
      Lt = Bt(38957),
      Yt = Bt(8263),
      Dt = Bt(1313),
      dt = Bt.n(Dt),
      xt = Bt(69),
      nt = Bt(1781),
      Ut = Bt(1902),
      Mt = Bt(155),
      it = Bt(1452),
      Wt = Bt(1815),
      ft = Bt(1540),
      Kt = Bt(1577),
      Zt = Bt(1338);

    function Xt(tt) {
      let {
        onFilePicked: rt
      } = tt;
      const {
        t: Bt
      } = (0, it.B)(), [kt, St] = (0, xt.useState)(null), {
        getRootProps: Nt,
        getInputProps: gt,
        isDragActive: Lt
      } = (0, Yt.b)({
        onDrop: tt => {
          tt.length > 0 && St(tt[0])
        },
        useFsAccessApi: !1
      }), Dt = kt && kt.size > 1024 * Mt.Gc;
      return (0, Zt.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, Zt.jsxs)("div", {
          ...Nt({
            className: dt()("SchematicUpload", {
              ActiveDrag: Lt
            })
          }),
          children: [(0, Zt.jsx)("input", {
            ...gt({
              accept: ".bloxdschem"
            })
          }), !Lt && kt ? (0, Zt.jsxs)(Zt.Fragment, {
            children: [(0, Zt.jsx)("div", {
              className: dt()("SchematicUploadIcon", "Active", {
                TooBig: Dt
              }),
              children: (0, Zt.jsx)(Wt.b, {
                name: "file-lines"
              })
            }), (0, Zt.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: kt.name
            })]
          }) : (0, Zt.jsxs)(Zt.Fragment, {
            children: [(0, Zt.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, Zt.jsx)(Wt.b, {
                name: "up-from-bracket"
              })
            }), (0, Zt.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: Bt("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, Zt.jsx)(Ut.l, {
          disabled: Dt || !kt,
          className: "SchematicUploadButton",
          onClick: () => {
            !Dt && kt && rt(kt)
          },
          children: Dt ? Bt("worldBuilder:fileTooBig", {
            maxSizeKb: Mt.Gc
          }) : Bt("worldBuilder:upload")
        })]
      })
    }

    function Qt(tt) {
      let {
        ownedSchematics: rt,
        onClose: Bt,
        onChosenPreset: kt,
        onChosenFile: St
      } = tt;
      const {
        t: Nt
      } = (0, it.B)();
      return (0, Zt.jsxs)(Zt.Fragment, {
        children: [(0, Zt.jsx)(Kt.e, {
          role: "heading",
          "aria-level": 1,
          children: Nt("worldBuilder:loadSchematic")
        }), (0, Zt.jsxs)("div", {
          className: "SchematicPopupBody",
          children: [(0, Zt.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: Nt("worldBuilder:chooseOneOfYourSchematics")
          }), (0, Zt.jsx)(ft.d, {
            level: 2,
            className: "SchematicPopupSchematicListContainer",
            children: (0, Zt.jsx)(Lt.d, {
              schematics: rt,
              onSchematicPicked: tt => {
                kt(tt.schematicId), Bt()
              },
              loading: !1,
              disableAutoExport: !0
            })
          }), (0, Zt.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: Nt("worldBuilder:uploadNewSchematic")
          }), (0, Zt.jsx)(Xt, {
            onFilePicked: async tt => {
              try {
                await St(tt)
              } catch (rt) {
                console.warn("Schematic upload failed", rt)
              } finally {
                Bt()
              }
            }
          })]
        })]
      })
    }
    var wt = Bt(8220),
      ht = Bt(2241),
      Ot = Bt(6920),
      jt = Bt(778);

    function Pt(tt) {
      var rt;
      let {
        ownedSchematics: Bt,
        onClose: kt,
        onChosenEdit: St,
        onChosenNew: Nt,
        onChosenDownload: gt
      } = tt;
      const {
        t: Yt
      } = (0, it.B)(), [Dt, dt] = (0, xt.useState)("choose"), [nt, Mt] = (0, xt.useState)(null), [Wt, Xt] = (0, xt.useState)(null);
      return (0, Zt.jsxs)(Zt.Fragment, {
        children: [(0, Zt.jsx)(Kt.e, {
          role: "heading",
          "aria-level": 1,
          children: Yt("worldBuilder:saveSchematic")
        }), (0, Zt.jsxs)("div", {
          className: "SchematicPopupBody",
          children: ["choose" === Dt && (0, Zt.jsxs)(Zt.Fragment, {
            children: [(0, Zt.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: Yt("worldBuilder:overwriteOneOfYourSchematics")
            }), (0, Zt.jsx)(ft.d, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, Zt.jsx)(Lt.d, {
                schematics: Bt,
                onSchematicPicked: tt => {
                  Mt(tt.schematicId), Xt("existing"), dt("save")
                },
                loading: !1,
                disableAutoExport: !1
              })
            }), (0, Zt.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: Yt("general:otherOptions")
            }), (0, Zt.jsxs)("div", {
              className: "OtherOptions",
              children: [(0, Zt.jsx)(Ut.l, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  Xt("new"), dt("save")
                },
                children: Yt("worldBuilder:saveAsNewSchematic")
              }), (0, Zt.jsx)(Ut.g, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  Xt("file"), dt("save")
                },
                children: Yt("worldBuilder:downloadSchematic")
              })]
            })]
          }), "choose" !== Dt && (0, Zt.jsx)(ct, {
            type: Wt,
            ownedSchematics: Bt,
            onSubmit: (tt, rt, Bt) => {
              "file" === Wt ? gt(rt, tt) : "new" === Wt ? Nt(rt, Bt, tt) : St(nt, rt, Bt, tt), kt()
            },
            onBack: () => {
              dt("choose")
            },
            prepopName: "existing" === Wt ? null === (rt = Bt.find((tt => tt.schematicId === nt))) || void 0 === rt ? void 0 : rt.name : null
          })]
        })]
      })
    }

    function ct(tt) {
      let {
        type: rt,
        prepopName: Bt,
        ownedSchematics: kt,
        onSubmit: St,
        onBack: Nt
      } = tt;
      const {
        t: gt
      } = (0, it.B)(), [Lt, Yt] = (0, xt.useState)(""), [Dt, nt] = (0, xt.useState)(""), [Mt, Wt] = (0, xt.useState)(null), [ft, Kt] = (0, xt.useState)(!0), Xt = tt => {
        var St;
        tt = null !== (St = tt) && void 0 !== St ? St : Lt;
        const Nt = (0, jt.tb)(tt, "new" === rt || "existing" === rt && tt !== Bt);
        return Nt ? (Wt(gt(Nt.translationKey, Nt.params)), !1) : "new" === rt && kt.find((rt => rt.name === tt)) ? (Wt(gt("worldBuilder:schematicAlreadyExists")), !1) : (Wt(null), !0)
      };
      return (0, Zt.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, Zt.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: gt("general:name")
        }), (0, Zt.jsx)(ht.e, {
          className: dt()("SaveSchematicName", {
            Error: Mt
          }),
          forcedText: Bt,
          onValueChange: tt => {
            Yt(tt), Xt(tt)
          },
          placeholderText: gt("worldBuilder:schematicNamePlaceholder"),
          maxLength: jt.jb
        }), (0, Zt.jsx)("h2", {
          className: dt()("SaveSchematicError", {
            Hidden: !Mt
          }),
          children: Mt
        }), (0, Zt.jsx)("h2", {
          className: dt()("SchematicPopupSubtitle", {
            Hidden: "file" === rt
          }),
          children: gt("general:description")
        }), (0, Zt.jsx)(ht.e, {
          className: dt()("SaveSchematicDescription", {
            Hidden: "file" === rt
          }),
          onValueChange: nt,
          placeholderText: gt("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: jt.hb,
          useTextarea: !0
        }), (0, Zt.jsxs)("div", {
          className: dt()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === rt
          }),
          children: [(0, Zt.jsx)(Ot.e, {
            checked: ft,
            onChange: tt => {
              Kt(tt.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, Zt.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: gt("existing" === rt ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === rt && (0, Zt.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: gt("worldBuilder:lobbyCodeWarning")
        }), (0, Zt.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, Zt.jsx)(Ut.l, {
            className: "SaveSchematicButton",
            onClick: () => {
              Xt() && St(ft, Lt, Dt)
            },
            children: gt("file" === rt ? "general:download" : "general:save")
          }), (0, Zt.jsx)(Ut.R, {
            className: "SaveSchematicButton",
            onClick: Nt,
            children: gt("general:cancel")
          })]
        })]
      })
    }
    var bt = Bt(1960),
      mt = Bt(1503),
      yt = Bt(1375);
    async function Ft(tt) {
      var rt;
      let Bt;
      try {
        const rt = await yt.userContextManager.getCurrentUserContext();
        Bt = await bt.e.makeSocialApiRequest("/social/get-custom-game-live-counts", rt, {
          schematicId: tt
        })
      } catch (Nt) {
        return console.warn("Couldn't count a custom game's players before saving over it", Nt), !0
      }
      if (!((null === (rt = Bt) || void 0 === rt ? void 0 : rt.players) >= 1)) return !0;
      const kt = function(tt) {
          let {
            lobbies: rt,
            players: Bt
          } = tt;
          return rt > 1 ? "worldBuilder:gameUpdateRestartsLobbies" : Bt > 1 ? "worldBuilder:gameUpdateRestartsOneLobby" : "worldBuilder:gameUpdateRestartsOneLobbyOnePlayer"
        }(Bt),
        St = (0, it.m)(mt.d.get().getCurrentLanguageCode(), kt);
      return !0 === await nt.NotificationProvider.showPromptPopup({
        icon: "rocket-launch",
        title: kt,
        textOpts: {
          title: {
            lobbies: Bt.lobbies.toLocaleString(St),
            players: Bt.players.toLocaleString(St)
          }
        },
        confirmText: "general:save",
        cancelText: "general:cancel",
        tone: "destructive",
        unlockPointerKey: "gameUpdatePrompt",
        middleScreenPopupContainerClassName: "GameUpdatePrompt"
      }).getResult()
    }
    var pt = Bt(2571),
      st = Bt(1465),
      Ct = Bt(2320),
      Vt = Bt(42579);
    let Tt = null;

    function ut(tt) {
      pt.gameBridge.send("sendChatMessage", {
        Lx: `//export ${tt}`,
        channelName: null
      })
    }

    function Jt(tt, rt) {
      if ("devDownloadJson" !== tt) ! function(tt, rt) {
        const Bt = st.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, gt.b)().websocketUrl);
        let Yt = !1;
        const Dt = async (tt, rt) => {
          if (Yt) return;
          Yt = !0;
          const {
            gameNameWithVariation: kt,
            lobbyName: St
          } = (0, gt.b)(), Lt = {
            gameNameWithVariation: kt,
            lobbyName: St
          };
          return await (0, yt.postJsonWithMetricsCookiesAndJsonResponse)(`${Bt}/schematic/${tt}`, Nt.k[tt].toBuffer({
            ...Lt,
            ...rt
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === tt) {
          let tt = !1;
          ! function(tt) {
            let {
              ownedSchematics: rt,
              onChosenDownload: Bt,
              onChosenEdit: kt,
              onChosenNew: St,
              onClose: Nt
            } = tt;
            nt.NotificationProvider.showCustomPopup({
              body: tt => (0, Zt.jsx)(Pt, {
                ownedSchematics: rt,
                onChosenDownload: Bt,
                onChosenEdit: kt,
                onChosenNew: St,
                onClose: tt
              }),
              middleScreenPopupClassName: "SchematicPopup",
              onClose: Nt,
              unlockPointerKey: "schematicSaverPopup"
            })
          }({
            ownedSchematics: rt,
            onChosenDownload: (tt, rt) => {
              Dt("download-schematic", {
                name: tt,
                includeLobbyCode: rt
              }).then((rt => {
                let {
                  buffer: {
                    data: Bt
                  }
                } = rt;
                const St = kt.Cx.from(Bt);
                (0, Ct.downloadBlob)(new Blob([St], {
                  type: "application/octet-stream"
                }), `${tt}.bloxdschem`)
              }))
            },
            onClose: () => {
              if (tt) return;
              Dt("cancel", {})
            },
            onChosenEdit: (rt, Bt, kt, St) => {
              const Nt = {
                schematicId: rt,
                name: Bt,
                description: kt,
                includeLobbyCode: St
              };
              tt = !0, Ft(rt).then((tt => {
                if (tt) Dt("save-to-profile", Nt);
                else {
                  Dt("cancel", {})
                }
              }))
            },
            onChosenNew: (tt, rt, Bt) => {
              Dt("save-to-profile", {
                schematicId: null,
                name: tt,
                description: rt,
                includeLobbyCode: Bt
              })
            }
          })
        } else if ("Plugin|WorldBuilder|LoadSchematic" === tt) ! function(tt) {
          let {
            ownedSchematics: rt,
            onChosenFile: Bt,
            onChosenPreset: kt,
            onClose: St
          } = tt;
          nt.NotificationProvider.showCustomPopup({
            body: tt => (0, Zt.jsx)(Qt, {
              ownedSchematics: rt,
              onChosenFile: Bt,
              onChosenPreset: kt,
              onClose: tt
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: St,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: rt,
          onChosenFile: async tt => {
            const rt = kt.Cx.from(await tt.arrayBuffer()),
              {
                gameNameWithVariation: St,
                lobbyName: Lt
              } = (0, gt.b)();
            await (0, yt.postBinaryWithMetricsCookiesAndCustomResponse)(`${Bt}/schematic/upload-schematic`, Nt.k["upload-schematic"].toBuffer({
              gameNameWithVariation: St,
              lobbyName: Lt,
              schematic: rt
            }), {
              retries: 1
            }, yt.HttpPayloadType.json)
          },
          onChosenPreset: tt => {
            Dt("load-from-profile", {
              schematicId: tt
            })
          },
          onClose: () => {
            Dt("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === tt)(0, Lt.f)({
          ownedSchematics: Array.isArray(rt) ? rt : rt.schematics,
          currentWorldSchematicId: Array.isArray(rt) ? null : rt.currentWorldSchematicId,
          onClose: () => {
            Dt("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === tt) {
          var dt;
          const tt = null !== (dt = rt.schematic) && void 0 !== dt ? dt : rt;
          (0, wt.l)({
            schematic: tt,
            inSourceWorld: tt.schematicId === rt.currentWorldSchematicId,
            presetGameCategory: (0, Vt.j)(),
            onClose: () => {
              Dt("cancel", {})
            }
          })
        } else if ("Plugin|WorldBuilder|ConfirmGameUpdate" === tt) {
          var xt;
          if (!Array.isArray(rt) || "string" !== typeof rt[0] || "string" !== typeof rt[1]) return;
          const [tt, Bt] = rt;
          if ((null === (xt = Tt) || void 0 === xt ? void 0 : xt.token) === Bt) return void(null !== Tt.answer && ut(Tt.answer));
          const kt = {
            token: Bt,
            answer: null
          };
          Tt = kt, Ft(tt).then((tt => {
            kt.answer = `${tt?St.q:St.n}${Bt}`, ut(kt.answer)
          }))
        } else console.error(`Unknown plugin message type ${tt}`)
      }(tt, rt);
      else {
        const tt = JSON.stringify(rt.data, null, 2);
        (0, Ct.downloadBlob)(new Blob([tt], {
          type: "application/json"
        }), rt.filename)
      }
    }
  },
  8344: (tt, rt, Bt) => {
    function kt(tt, rt) {
      return gt(tt, rt)
    }

    function St(tt, rt) {
      return gt(Nt(tt), Nt(rt))
    }

    function Nt(tt) {
      var rt, Bt, kt, St, Nt;
      return {
        textureOverrides: null !== (rt = tt.textureOverrides) && void 0 !== rt ? rt : {},
        modelOverrides: null !== (Bt = tt.modelOverrides) && void 0 !== Bt ? Bt : {},
        skyBoxes: null !== (kt = tt.skyBoxes) && void 0 !== kt ? kt : {},
        customCss: null !== (St = tt.customCss) && void 0 !== St ? St : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Nt = tt.animations) && void 0 !== Nt ? Nt : {}
      }
    }

    function gt(tt, rt) {
      if (tt === rt) return !0;
      if ("object" !== typeof tt || "object" !== typeof rt || null === tt || null === rt || Array.isArray(tt) !== Array.isArray(rt)) return !1;
      const Bt = tt,
        kt = rt,
        St = Object.keys(Bt);
      return St.length === Object.keys(kt).length && St.every((tt => Object.prototype.hasOwnProperty.call(kt, tt) && gt(Bt[tt], kt[tt])))
    }
    Bt.d(rt, {
      b: () => St,
      f: () => kt
    })
  },
  8341: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => gt,
      d: () => Lt
    });
    var kt = Bt(3013),
      St = Bt(8344);
    let Nt = null;

    function gt(tt) {
      Nt = {
        pack: tt.metaData.id === kt.d ? null : tt
      }
    }

    function Lt(tt) {
      return !(null === Nt || !(0, St.f)(Nt.pack, tt)) && (Nt = null, !0)
    }
  },
  8279: (tt, rt, Bt) => {
    var kt = Bt(8287);

    function St() {}

    function Nt() {}
    Nt.resetWarningCache = St, tt.exports = function() {
      function tt(tt, rt, Bt, St, Nt, gt) {
        if (gt !== kt) {
          var Lt = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Lt.name = "Invariant Violation", Lt
        }
      }

      function rt() {
        return tt
      }
      tt.isRequired = tt;
      var Bt = {
        array: tt,
        bigint: tt,
        bool: tt,
        func: tt,
        number: tt,
        object: tt,
        string: tt,
        symbol: tt,
        any: tt,
        arrayOf: rt,
        element: tt,
        elementType: tt,
        instanceOf: rt,
        node: tt,
        objectOf: rt,
        oneOf: rt,
        oneOfType: rt,
        shape: rt,
        exact: rt,
        checkPropTypes: Nt,
        resetWarningCache: St
      };
      return Bt.PropTypes = Bt, Bt
    }
  },
  8271: (tt, rt, Bt) => {
    tt.exports = Bt(8279)()
  },
  8287: tt => {
    tt.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);