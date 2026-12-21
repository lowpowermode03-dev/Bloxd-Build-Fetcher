export const id = 254;
export const ids = [254];
export const modules = {
  41756: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => SE
    });
    var uE = XE(86),
      OE = XE(1392),
      pE = XE.n(OE),
      lE = XE(5584),
      UE = XE(33),
      DE = XE(3137),
      qE = XE(5391),
      CE = XE(2680),
      IE = XE(25),
      cE = XE(2599),
      LE = XE(41764),
      ME = XE(4019),
      eE = XE(5513),
      AE = XE(4937),
      PE = XE(4924),
      oE = XE(4920),
      JE = XE(6613),
      TE = XE(41772),
      yE = XE(3107),
      bE = XE(2682),
      HE = XE(38548);
    const hE = 15e3,
      jE = 6e4;
    XE(41784);
    var zE = XE(1412);

    function QE(EE) {
      for (let XE = EE.length - 1; XE >= 0; XE--) {
        const uE = "string" === typeof(mE = EE[XE]) ? mE : "str" in mE && "string" === typeof mE.str ? mE.str : "";
        if ("" !== uE.trim()) return uE
      }
      var mE;
      return ""
    }

    function SE(EE) {
      let {
        messages: mE,
        reportedPlayers: XE,
        linesLimited: OE = !1
      } = EE;
      const pE = function(EE, mE) {
        const [XE, OE] = (0, uE.useState)(null), [pE, lE] = (0, uE.useState)(0);
        (0, uE.useEffect)((() => {
          if (mE) return (0, HE.p)((() => {
            OE(performance.now())
          }))
        }), [mE]);
        const UE = performance.now(),
          DE = null !== XE && UE - XE < jE,
          qE = Math.min(DE ? 6 : 3, EE.length);
        let CE = 0;
        for (; CE < qE && UE - EE[CE].receivedAt < hE;) CE++;
        const IE = CE > 0 ? EE[CE - 1].receivedAt + hE : 1 / 0,
          cE = Math.min(IE, DE ? XE + jE : 1 / 0);
        return (0, uE.useEffect)((() => {
          if (!mE || cE === 1 / 0) return;
          const EE = setTimeout((() => {
            lE((EE => EE + 1))
          }), Math.max(0, Math.ceil(cE - performance.now())));
          return () => {
            clearTimeout(EE)
          }
        }), [mE, cE, pE]), mE ? CE : void 0
      }(mE, OE);
      return (0, zE.jsx)(zE.Fragment, {
        children: mE.map(((EE, mE) => (0, zE.jsx)(iE, {
          message: EE,
          reportedPlayers: XE,
          hidden: void 0 !== pE && mE >= pE
        }, EE.clientChatMsgId)))
      })
    }
    const iE = (0, uE.memo)((function(EE) {
      var mE;
      let {
        message: XE,
        reportedPlayers: OE,
        hidden: HE
      } = EE;
      const hE = (0, uE.useRef)(null),
        [jE] = (0, uE.useState)(yE.j),
        SE = (0, uE.useRef)(!1);
      SE.current ||= HE;
      const {
        author: iE
      } = XE, sE = null === iE || void 0 === iE ? void 0 : iE.id, RE = null !== (mE = null === iE || void 0 === iE ? void 0 : iE.name) && void 0 !== mE ? mE : void 0, BE = (0, CE.b)(RE), fE = null !== iE && void 0 !== iE && iE.profileEffect ? ME.h[iE.profileEffect] : void 0, KE = null !== iE && !iE.local, {
        worldCodeLineId: gE
      } = XE, WE = (0, bE.j)("hiddenPlayerNames", (EE => (0, eE.k)(KE, RE, EE))), xE = null === XE.serverChatMsgId || null === iE ? null : {
        text: QE(XE.content),
        hiddenFromReplay: XE.hiddenFromReplay,
        serverChatMsgId: XE.serverChatMsgId,
        authorId: iE.id
      }, NE = (0, qE.j)(KE && null !== RE && void 0 !== RE ? RE : null), FE = (0, oE.j)(hE);
      (0, uE.useEffect)((() => () => {
        oE.d.closeIfOwner(hE)
      }), []);
      const wE = null !== iE && null !== gE,
        GE = [];
      KE && null !== xE && !OE.includes(sE) && GE.push({
        icon: "flag",
        text: wE ? "general:reportPlayer" : "general:report",
        onClick: () => {
          UE.n.DI("OpenReportMenu", {
            playerEId: sE,
            playerName: RE,
            iD: xE,
            serverChatMsgId: xE.serverChatMsgId
          })
        }
      }), null !== gE && GE.push({
        icon: "flag",
        text: wE ? "general:reportGameMessage" : "general:report",
        onClick: () => {
          UE.n.DI("OpenReportMenu", {
            playerEId: null,
            playerName: void 0,
            iD: {
              text: (0, lE.f)(XE.content),
              hiddenFromReplay: XE.hiddenFromReplay
            },
            serverChatMsgId: gE
          })
        }
      });
      const vE = KE && void 0 !== RE ? (0, JE.e)(NE, RE, xE) : [];
      return (0, zE.jsxs)("div", {
        ref: hE,
        className: pE()("MessageWrapper", {
          ChatMsgSelectWrapper: sE,
          Still: jE || SE.current,
          HiddenLine: HE
        }),
        "data-replay-hidden": XE.hiddenFromReplay ? "" : void 0,
        onContextMenu: WE ? EE => {
          (0, AE.d)(hE, EE, {
            ...(0, eE.i)(sE, RE),
            showLocation: !1,
            status: null,
            extraActions: GE,
            moderationActions: (0, TE.b)(RE),
            friendRequestSource: "chat"
          }, IE.e.get("isTouchScreen"))
        } : void 0,
        onPointerDown: WE ? EE => {
          (0, PE.b)(EE, (() => (0, eE.i)(sE, RE).playerSocialPreview))
        } : void 0,
        children: [fE && (0, zE.jsx)(fE, {
          className: "ChatMessageBackground",
          simple: !0
        }), (KE || null !== gE) && !FE && (0, zE.jsx)(LE.b, {
          className: "ChatFloatingActions",
          triggerElementRef: hE,
          options: [...GE.map((EE => {
            let {
              icon: mE,
              text: XE,
              onClick: uE
            } = EE;
            return {
              icon: mE,
              text: XE,
              onPointerDown: uE
            }
          })), ...vE, {
            icon: "user-plus",
            text: "socialBar:sendFriendRequest",
            onPointerDown: EE => {
              (0, DE.l)(RE, "chat")
            },
            analyticsClick: {
              id: "social.add_friend",
              value: "chat"
            },
            show: WE && "blocked" !== NE
          }]
        }), (0, zE.jsx)(cE.c, {
          text: XE.content,
          friendBadgeFor: BE ? RE : void 0
        }, XE.clientChatMsgId)]
      }, XE.clientChatMsgId)
    }))
  },
  42080: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      CodeEditor: () => UO
    });
    var uE = XE(86),
      OE = XE(33),
      pE = XE(1979),
      lE = XE(452),
      UE = XE(2630),
      DE = XE(42084),
      qE = XE(42106),
      CE = XE(2682),
      IE = XE(3448),
      cE = XE(1448),
      LE = XE(1607),
      ME = XE(7006),
      eE = XE(4247),
      AE = XE(1991),
      PE = XE(129),
      oE = XE(2605),
      JE = XE(2001),
      TE = XE(1392),
      yE = XE.n(TE),
      bE = XE(1530),
      HE = XE(441),
      hE = XE(787),
      jE = XE(4243),
      zE = XE(42124),
      QE = XE(769),
      SE = XE(41218),
      iE = XE(460),
      sE = XE(1897),
      RE = XE(1859),
      BE = XE(1850),
      fE = XE(4206),
      KE = XE(1412);

    function gE(EE) {
      let {
        peers: mE
      } = EE;
      const [XE, OE] = (0, uE.useState)(null), pE = (0, CE.k)("players"), lE = (0, uE.useRef)(mE);
      mE.length > 0 && (lE.current = mE);
      const UE = lE.current;
      return 0 === UE.length ? null : (0, KE.jsx)("div", {
        className: "CodeEditorPresence",
        children: UE.map((EE => {
          var mE, uE;
          const lE = null !== (mE = null === (uE = pE.byId[EE.playerId]) || void 0 === uE ? void 0 : uE.cosmetics) && void 0 !== mE ? mE : {};
          return (0, KE.jsxs)("div", {
            className: yE()("PresenceIcon", {
              Viewer: !EE.isEditor
            }),
            style: {
              backgroundColor: EE.colour
            },
            onMouseEnter: () => {
              OE(EE.playerId)
            },
            onMouseLeave: () => {
              OE(null)
            },
            children: [(0, KE.jsx)(fE.e, {
              cosmetics: lE
            }), XE === EE.playerId && (0, KE.jsx)("div", {
              className: "PresenceTooltip",
              style: {
                backgroundColor: EE.colour
              },
              children: EE.playerName
            })]
          }, EE.playerId)
        }))
      })
    }
    var WE = XE(1163),
      xE = XE(42113),
      NE = XE(41764),
      FE = XE(42128);

    function wE(EE) {
      const mE = EE.split("/"),
        XE = [];
      for (let uE = 1; uE < mE.length; uE++) XE.push(mE.slice(0, uE).join("/"));
      return XE
    }

    function GE(EE) {
      return EE.slice(EE.lastIndexOf("/") + 1)
    }
    var vE = XE(42118);
    const nE = (0, uE.memo)((function(EE) {
      var mE;
      let {
        files: XE,
        activePath: OE,
        canEdit: pE,
        directoryLinked: lE,
        pluginNames: UE,
        activePluginName: DE,
        activePluginFile: qE,
        onSelect: CE,
        onSelectPlugin: IE,
        onCreate: cE,
        onRename: LE,
        onRenameFolder: ME,
        onDelete: eE,
        onToggleDirectorySync: PE,
        schematics: oE,
        onManageSchematic: JE
      } = EE;
      const {
        t: TE
      } = (0, bE.F)(), yE = null !== (mE = (0, zE.c)(XE)) && void 0 !== mE ? mE : hE.i, HE = Object.keys(XE), [QE, iE] = (0, uE.useState)((() => new Set)), RE = function(EE, mE, XE) {
        const uE = {
          folders: new Map,
          files: []
        };
        for (const lE of EE) {
          if (lE === mE) continue;
          let EE = uE;
          for (const mE of wE(lE)) {
            let XE = EE.folders.get(mE);
            XE || (XE = {
              folders: new Map,
              files: []
            }, EE.folders.set(mE, XE)), EE = XE
          }
          EE.files.push(lE)
        }
        const OE = [];
        EE.includes(mE) && OE.push({
          kind: "file",
          path: mE,
          name: GE(mE),
          depth: 0
        });
        const pE = (EE, mE) => {
          const uE = [...EE.folders.entries()].sort(((EE, mE) => {
            let [XE] = EE, [uE] = mE;
            return XE.localeCompare(uE)
          }));
          for (const [lE, UE] of uE) {
            const EE = XE.has(lE);
            OE.push({
              kind: "folder",
              path: lE,
              name: GE(lE),
              depth: mE,
              collapsed: EE
            }), EE || pE(UE, mE + 1)
          }
          EE.files.sort(((EE, mE) => EE.localeCompare(mE)));
          for (const XE of EE.files) OE.push({
            kind: "file",
            path: XE,
            name: GE(XE),
            depth: mE
          })
        };
        return pE(uE, 0), OE
      }(HE, yE, QE);
      (0, uE.useEffect)((() => {
        iE((EE => {
          const mE = new Set(EE);
          let XE = !1;
          for (const uE of wE(OE)) XE = mE.delete(uE) || XE;
          return XE ? mE : EE
        }))
      }), [OE]);
      const fE = HE.length >= SE.E,
        gE = (EE, mE) => {
          if (EE.length > jE.u) return `Path must be at most ${jE.u} characters`;
          if (!(0, jE.s)(EE)) return "Use a relative .js, .ts, or .d.ts path, e.g. lib/util.js";
          if ("index.d.ts" === EE) return "index.d.ts cannot be the world-code entry";
          const uE = !!mE && (0, zE.f)(mE, EE);
          if (mE && (0, zE.j)(mE) && !uE) return `Cannot rename ${mE} (only swapping ${hE.i} and ${hE.m} is allowed)`;
          if (EE in XE) return "A file with that path already exists";
          if ((0, zE.j)(EE) && !uE) {
            if ((EE === hE.i ? hE.m : hE.i) in XE) return `World code cannot have both ${hE.i} and ${hE.m}`
          }
          return null
        },
        WE = EE => {
          BE.NotificationProvider.showInputPopup({
            title: "codeEditor:newFile",
            subtitle: "codeEditor:newFilePathHint",
            placeholderText: "lib/util.js",
            initialValue: void 0 === EE ? void 0 : `${EE}/`,
            submitText: "general:create",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${vE.d}`,
            validate: EE => gE(EE)
          }).getResult().then((EE => {
            "notificationTornDown" !== EE && null !== EE && "submit" === EE.type && cE(EE.value)
          }))
        },
        NE = EE => {
          BE.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFile",
            subtitle: "codeEditor:newFilePathHint",
            initialValue: EE,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${vE.d}`,
            validate: mE => mE === EE ? "That is already the file's path" : gE(mE, EE)
          }).getResult().then((mE => {
            "notificationTornDown" !== mE && null !== mE && "submit" === mE.type && LE(EE, mE.value)
          }))
        },
        nE = EE => {
          const mE = EE => EE.replace(/\/+$/, "");
          BE.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFolder",
            subtitle: "codeEditor:renameFolderHint",
            initialValue: EE,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${vE.d}`,
            validate: XE => {
              const uE = mE(XE);
              if (uE === EE) return "That is already the folder's path";
              for (const [mE, OE] of(0, zE.m)(HE, EE, uE)) {
                const EE = gE(OE, mE);
                if (null !== EE) return EE
              }
              return null
            }
          }).getResult().then((XE => {
            "notificationTornDown" !== XE && null !== XE && "submit" === XE.type && ME(EE, mE(XE.value))
          }))
        },
        VE = EE => {
          BE.NotificationProvider.showPromptPopup({
            title: "codeEditor:deleteFile",
            subtitle: "codeEditor:deleteFileConfirm",
            textOpts: {
              subtitle: {
                path: EE
              }
            },
            confirmText: "general:delete",
            tone: "destructive",
            cancelText: "general:cancel",
            middleScreenPopupContainerClassName: vE.d
          }).getResult().then((mE => {
            !0 === mE && eE(EE)
          }))
        };
      return (0, KE.jsxs)("div", {
        className: "CodeEditorFileTree",
        children: [(0, KE.jsxs)("div", {
          className: "FileTreeHeader",
          children: [(0, KE.jsx)("span", {
            children: "Files"
          }), pE && !fE && (0, KE.jsx)(AE.r, {
            className: "FileTreeHeaderButton",
            onClick: () => {
              WE()
            },
            children: (0, KE.jsx)(sE.d, {
              name: "plus"
            })
          })]
        }), (0, KE.jsxs)("div", {
          className: "FileTreeList",
          children: [RE.map((EE => {
            const mE = EE.path;
            if ("folder" === EE.kind) return (0, KE.jsx)(kE, {
              path: mE,
              name: EE.name,
              depth: EE.depth,
              collapsed: EE.collapsed,
              onToggle: () => {
                var EE;
                EE = mE, iE((mE => {
                  const XE = new Set(mE);
                  return XE.delete(EE) || XE.add(EE), XE
                }))
              },
              canCreate: pE && !fE,
              canRename: pE,
              onCreate: WE,
              onRename: nE
            }, `folder:${mE}`);
            const uE = (0, zE.j)(mE),
              lE = hE.i in XE && hE.m in XE,
              UE = !uE || lE,
              qE = null === DE && mE === OE;
            return (0, KE.jsx)(ZE, {
              path: mE,
              label: EE.name,
              depth: EE.depth,
              isActive: qE,
              canRename: pE,
              onSelect: CE,
              onRename: NE,
              onDelete: VE,
              canDelete: UE && pE
            }, mE)
          })), (0, KE.jsxs)("div", {
            className: "FileTreeHeader Secondary",
            children: [(0, KE.jsxs)("span", {
              children: ["Schematics (", Object.keys(oE).length, "/", FE.f, ")"]
            }), pE && (0, KE.jsx)(AE.r, {
              className: "FileTreeHeaderButton",
              disabled: Object.keys(oE).length >= FE.f,
              onClick: () => {
                JE("")
              },
              children: (0, KE.jsx)(sE.d, {
                name: "plus"
              })
            })]
          }), Object.keys(oE).sort().map((EE => (0, KE.jsx)(ZE, {
            path: EE,
            isActive: !1,
            canRename: !1,
            canDelete: !1,
            onSelect: JE
          }, EE))), UE.length > 0 && (0, KE.jsxs)(KE.Fragment, {
            children: [(0, KE.jsx)("div", {
              className: "FileTreeHeader Secondary",
              children: (0, KE.jsx)("span", {
                children: "Plugins"
              })
            }), UE.map((EE => {
              var mE;
              const XE = xE.h[EE],
                uE = Object.keys(null !== (mE = null === XE || void 0 === XE ? void 0 : XE.files) && void 0 !== mE ? mE : {
                  "index.ts": ""
                }).sort(((EE, mE) => "index.ts" === EE ? -1 : "index.ts" === mE ? 1 : EE.localeCompare(mE)));
              return (0, KE.jsxs)("div", {
                children: [(0, KE.jsx)("div", {
                  className: "FileTreePluginName",
                  children: (0, zE.w)(EE)
                }), uE.map((mE => (0, KE.jsx)(ZE, {
                  path: mE,
                  nested: !0,
                  isActive: DE === EE && qE === mE,
                  canRename: !1,
                  onSelect: () => {
                    IE(EE, mE)
                  },
                  canDelete: !1
                }, mE)))]
              }, EE)
            }))]
          })]
        }), (0, KE.jsx)("div", {
          className: "FileTreeFooter",
          children: (0, KE.jsx)(AE.f, {
            className: "FileTreeFooterButton",
            onClick: PE,
            children: TE(lE ? "codeEditor:directorySyncUnlink" : "codeEditor:directorySyncLink")
          })
        })]
      })
    }));

    function VE(EE) {
      return EE > 0 ? {
        className: "Indented",
        style: {
          "--tree-depth": EE
        }
      } : {
        className: void 0,
        style: void 0
      }
    }

    function YE(EE) {
      let {
        depth: mE
      } = EE;
      return (0, KE.jsx)(KE.Fragment, {
        children: Array.from({
          length: mE
        }, ((EE, mE) => (0, KE.jsx)("span", {
          className: "FileTreeIndentGuide",
          style: {
            "--guide-level": mE
          }
        }, mE)))
      })
    }

    function kE(EE) {
      let {
        path: mE,
        name: XE,
        depth: uE,
        collapsed: OE,
        onToggle: pE,
        canCreate: lE,
        canRename: UE,
        onCreate: DE,
        onRename: qE
      } = EE;
      const CE = [];
      lE && CE.push({
        icon: "plus",
        text: "codeEditor:newFile",
        onPointerDown: () => {
          DE(mE)
        }
      }), UE && CE.push({
        icon: "pen",
        text: "codeEditor:renameFolder",
        onPointerDown: () => {
          qE(mE)
        }
      });
      const IE = VE(uE);
      return (0, KE.jsxs)("div", {
        className: yE()("FileTreeItem FileTreeFolder", IE.className),
        style: IE.style,
        children: [(0, KE.jsx)(YE, {
          depth: uE
        }), (0, KE.jsxs)("button", {
          type: "button",
          className: "FileTreeItemName",
          "aria-expanded": !OE,
          onClick: pE,
          children: [(0, KE.jsx)(sE.d, {
            className: "FileTreeFolderCaret",
            name: OE ? "caret-right" : "caret-down"
          }), (0, KE.jsx)(sE.d, {
            className: "FileTreeFolderIcon",
            name: OE ? "folder" : "folder-open"
          }), XE]
        }), (0, KE.jsx)(rE, {
          path: mE,
          actions: CE
        })]
      })
    }

    function rE(EE) {
      let {
        path: mE,
        actions: XE
      } = EE;
      const OE = (0, uE.useRef)(null);
      return 0 === XE.length ? null : (0, KE.jsxs)("div", {
        ref: OE,
        className: "FileTreeItemActions",
        children: [(0, KE.jsx)("button", {
          type: "button",
          className: "FileTreeActionMenuButton",
          "aria-label": `Actions for ${mE}`,
          children: (0, KE.jsx)(sE.d, {
            name: "ellipsis"
          })
        }), (0, KE.jsx)(NE.b, {
          triggerElementRef: OE,
          options: XE
        })]
      })
    }

    function ZE(EE) {
      let {
        path: mE,
        label: XE = mE,
        depth: uE = 0,
        isActive: OE,
        canRename: pE,
        onSelect: lE,
        onRename: UE,
        onDelete: DE,
        canDelete: qE,
        nested: CE
      } = EE;
      const IE = [];
      pE && UE && IE.push({
        icon: "pen",
        text: "codeEditor:rename",
        onPointerDown: () => {
          UE(mE)
        }
      }), qE && DE && IE.push({
        icon: "xmark",
        text: "general:delete",
        onPointerDown: () => {
          DE(mE)
        }
      });
      const cE = VE(uE);
      return (0, KE.jsxs)("div", {
        className: yE()("FileTreeItem", cE.className, {
          Active: OE,
          Nested: CE
        }),
        style: cE.style,
        children: [(0, KE.jsx)(YE, {
          depth: uE
        }), (0, KE.jsx)("button", {
          type: "button",
          className: "FileTreeItemName",
          title: XE === mE ? void 0 : mE,
          onClick: () => {
            lE(mE)
          },
          children: XE
        }), (0, KE.jsx)(rE, {
          path: mE,
          actions: IE
        })]
      })
    }
    async function dE(EE) {
      const mE = (0, zE.c)(EE);
      if (!mE || "" === EE[mE].trim()) return [];
      const {
        collectImportedWorldCodePluginNames: uE
      } = await Promise.all([XE.e(355), XE.e(356)]).then((() => XE(54382)));
      return (0, xE.e)(uE(EE))
    }
    var aE = XE(42130),
      tE = XE(756),
      Em = XE(1640);

    function mm(EE, mE) {
      const XE = Object.keys(EE),
        uE = Object.keys(mE);
      if (XE.length !== uE.length) return !1;
      for (const OE of XE)
        if (!(OE in mE) || EE[OE] !== mE[OE]) return !1;
      return !0
    }

    function Xm(EE, mE) {
      const XE = [],
        uE = [],
        OE = [];
      for (const pE of Object.keys(mE)) pE in EE ? EE[pE] !== mE[pE] && OE.push(pE) : XE.push(pE);
      for (const pE of Object.keys(EE)) pE in mE || uE.push(pE);
      return XE.sort(), uE.sort(), OE.sort(), {
        creates: XE,
        deletes: uE,
        updates: OE
      }
    }

    function um(EE, mE) {
      var XE;
      const uE = {
          ...EE
        },
        OE = (0, zE.c)(mE),
        pE = (0, zE.c)(uE);
      if (hE.i in uE && hE.m in uE) {
        const EE = null !== OE && void 0 !== OE ? OE : hE.m,
          XE = EE === hE.i ? hE.m : hE.i;
        var lE;
        if (!(EE in uE)) uE[EE] = null !== (lE = mE[EE]) && void 0 !== lE ? lE : "";
        return delete uE[XE], uE
      }
      var UE;
      return OE && !(OE in uE) ? (pE || (uE[OE] = null !== (UE = mE[OE]) && void 0 !== UE ? UE : ""), uE) : (pE || OE || (uE[hE.i] = null !== (XE = uE[hE.i]) && void 0 !== XE ? XE : "", delete uE[hE.m]), uE)
    }

    function Om(EE, mE) {
      const XE = (0, zE.c)(mE),
        uE = hE.i in mE && hE.m in mE;
      return EE.filter((EE => !(0, zE.j)(EE) || (!!uE || XE !== EE)))
    }
    async function pm(EE, mE, uE) {
      const OE = EE.getLobbyFiles(),
        pE = (0, SE.j)(uE, (0, zE.p)(OE, mE)),
        lE = await EE.ensureJoined(mE),
        DE = (0, jE.w)(lE.docKey);
      if (lE.doc === pE) return;
      for (let XE = 0; XE < 100; XE++) {
        const XE = EE.getCollabSnapshot();
        if (XE && (0, jE.w)(XE.docKey) === DE && EE.getActivePath() === mE) {
          if (EE.replaceActiveDoc(DE, pE)) return;
          await (0, tE.N)(40)
        } else await (0, tE.N)(40)
      }
      const {
        ChangeSet: qE
      } = await XE.e(352).then((() => XE(53995))), CE = EE.getCollabSnapshot(), LE = CE && (0, jE.w)(CE.docKey) === DE ? CE : lE;
      await async function(EE, mE, XE, uE) {
        const OE = EE.of({
            from: 0,
            to: XE.length,
            insert: uE
          }, XE.length),
          pE = JSON.stringify([{
            clientID: mE.clientID,
            changes: OE.toJSON()
          }]),
          lE = (0, jE.w)(mE.docKey);
        pE.length <= jE.j ? UE.gameBridge.send("sendCodeCollab", {
          qE: jE.c.Push,
          CE: lE,
          IE: mE.version,
          ME: pE
        }) : await (0, cE.postJsonWithMetricsCookiesAndJsonResponse)(`${mE.httpConfig.gsUrl}/code/collab-push`, IE.l["collab-push"].toBuffer({
          gameNameWithVariation: mE.httpConfig.gameNameWithVariation,
          lobbyName: mE.httpConfig.lobbyName,
          docKey: lE,
          version: mE.version,
          updates: pE
        }), {
          retries: 0
        })
      }(qE, LE, LE.doc, pE)
    }
    class lm {
      constructor(EE) {
        this.handle = null, this.lastSynced = {}, this.lastLobbySeen = null, this.pendingDocText = new Map, this.flushingDocText = !1, this.recheckingDisk = !1, this.stopWatch = null, this.lobbyPollTimer = null, this.running = !1, this.applying = !1, this.reconcileSettled = !1, this.reconcileInFlight = !1, this.linked = !1, this.scaffoldedPluginNamesKey = null, this.scaffoldingLocalTypes = Promise.resolve(), this.bridge = void 0, this.bridge = EE
      }
      async writeLobbyFiles(EE) {
        const mE = {
            ...this.bridge.getLobbyFiles()
          },
          XE = {
            ...mE
          };
        for (const {
            path: pE,
            text: lE
          }
          of EE) XE[pE] = lE;
        if (!EE.every((EE => {
            let {
              path: mE,
              text: uE
            } = EE;
            return (0, SE.j)(uE, (0, zE.p)(XE, mE)) === uE
          }))) return !1;
        const uE = [];
        try {
          for (const {
              path: mE,
              text: XE
            }
            of EE) uE.push(mE), mE in this.bridge.getLobbyFiles() || (this.bridge.createFile(mE, {
            focus: !1
          }), await this.bridge.waitForLobbyPath(mE, !0)), await pm(this.bridge, mE, XE)
        } catch (OE) {
          for (const EE of uE) EE in mE ? await pm(this.bridge, EE, mE[EE]).catch((mE => {
            console.error("World Code AI: couldn't put back", EE, mE)
          })) : this.bridge.deleteFile(EE);
          throw OE
        }
        return !0
      }
      isLinked() {
        return this.linked
      }
      async linkFolder() {
        if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), !1;
        const EE = await (0, aE.t)(this.bridge.getStorageKey());
        return !!EE && (this.handle = EE, this.linked = !0, this.reconcileSettled = !1, await this.scaffoldLocalTypes(EE), !0)
      }
      async unlinkFolder() {
        const EE = this.bridge.getStorageKey();
        this.pendingDocText.clear(), this.stopContinuousSync(), this.handle = null, this.linked = !1, this.reconcileSettled = !1, this.lastSynced = {}, this.lastLobbySeen = null, this.scaffoldedPluginNamesKey = null, await (0, aE.b)(EE), this.bridge.onUnlinked()
      }
      async tryRestoreHandle() {
        const EE = this.bridge.getStorageKey(),
          mE = await (0, aE.q)(EE);
        return !!mE && (!!await (0, aE.g)(mE, "readwrite") && (this.handle = mE, this.linked = !0, await (0, aE.C)(EE, mE), await this.scaffoldLocalTypes(mE), !0))
      }
      scaffoldLocalTypes(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.bridge.getLobbyFiles();
        return this.scaffoldingLocalTypes = this.scaffoldingLocalTypes.then((async () => {
          try {
            const uE = (await dE(mE)).map((EE => xE.h[EE])),
              OE = uE.map((EE => {
                var mE;
                return `${EE.name}:${Object.keys(null!==(mE=null===EE||void 0===EE?void 0:EE.files)&&void 0!==mE?mE:{}).sort().join(",")}`
              })).join("\0");
            if (this.scaffoldedPluginNamesKey === OE) return;
            const {
              ensureLocalBloxdTypes: pE
            } = await Promise.all([XE.e(117), XE.e(353), XE.e(360)]).then((() => XE(54387)));
            await pE(EE, uE), this.scaffoldedPluginNamesKey = OE
          } catch (uE) {
            console.error("[WorldCodeDirectorySync] Failed to scaffold local @bloxd types", uE)
          }
        })), this.scaffoldingLocalTypes
      }
      async startWhenReady() {
        this.linked && this.handle && !this.running && !this.reconcileInFlight && this.bridge.getCollabSnapshot() && (this.reconcileSettled ? this.beginWatch() : await this.runInitialReconcileAndSync())
      }
      stopContinuousSync() {
        this.flushDocTextToDisk(), this.running = !1, this.stopWatch && (this.stopWatch(), this.stopWatch = null), this.lobbyPollTimer && (clearInterval(this.lobbyPollTimer), this.lobbyPollTimer = null)
      }
      async onLobbyFilesChanged(EE) {
        this.handle && await this.scaffoldLocalTypes(this.handle, EE), this.running && this.handle && !this.applying && await this.applyRemoteTreeToDisk(EE)
      }
      async onDocTextChanged(EE, mE) {
        if (!this.handle) return;
        const XE = [this.scaffoldLocalTypes(this.handle, {
          ...this.bridge.getLobbyFiles(),
          [EE]: mE
        })];
        this.running && (this.pendingDocText.set(EE, mE), XE.push(this.flushDocTextToDisk())), await Promise.all(XE)
      }
      async flushDocTextToDisk() {
        if (this.flushingDocText || this.applying || !this.handle || 0 === this.pendingDocText.size) return;
        const EE = this.handle;
        this.flushingDocText = !0, this.applying = !0;
        try {
          for (; this.pendingDocText.size > 0;) {
            const mE = [...this.pendingDocText];
            this.pendingDocText.clear();
            for (const [XE, uE] of mE) this.lastSynced[XE] !== uE && (await (0, aE.K)(EE, XE, uE), this.lastSynced = {
              ...this.lastSynced,
              [XE]: uE
            })
          }
        } catch (mE) {
          console.error("[WorldCodeDirectorySync] Failed to write remote doc to disk", mE), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
        } finally {
          this.flushingDocText = !1, this.applying = !1, this.settleAfterApplying()
        }
      }
      settleAfterApplying() {
        this.flushDocTextToDisk(), this.recheckDiskFiles()
      }
      async recheckDiskFiles() {
        if (this.running && this.handle && !this.applying && !this.recheckingDisk) {
          this.recheckingDisk = !0;
          try {
            await this.onDiskFilesChanged(await (0, aE.v)(this.handle))
          } catch (EE) {
            console.error("[WorldCodeDirectorySync] Failed to re-check disk after sync", EE)
          } finally {
            this.recheckingDisk = !1
          }
        }
      }
      async runInitialReconcileAndSync() {
        if (this.handle && !this.reconcileInFlight) {
          this.reconcileInFlight = !0;
          try {
            if (!await (0, aE.g)(this.handle, "readwrite")) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncPermissionDenied"), "warning"), void(this.reconcileSettled = !0);
            await this.bridge.pullLobbyFiles();
            const mE = this.bridge.getLobbyFiles(),
              XE = await (0, aE.v)(this.handle);
            for (const EE of Object.keys(mE).filter(FE.e)) {
              if (XE[EE] === aE.j) return void this.bridge.setMessage(`Move ${EE} outside the linked folder before syncing its placeholder.`, "warning");
              XE[EE] = FE.n
            }
            if (mm(XE, mE)) {
              for (const EE of Object.keys(mE).filter(FE.e)) await (0, aE.K)(this.handle, EE, FE.n);
              return this.lastSynced = {
                ...XE
              }, void this.beginWatch()
            }
            const uE = await this.promptReconcile(function(EE) {
              return null !== (0, zE.c)(EE)
            }(XE));
            if ("unlink" === uE) return void await this.unlinkFolder();
            if ("dismissed" === uE) return void(this.reconcileSettled = !0);
            this.applying = !0;
            try {
              if ("local" === uE) {
                if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), void(this.reconcileSettled = !0);
                await this.applyLocalTreeToLobby(XE);
                for (const EE of Object.keys(mE).filter(FE.e)) await (0, aE.K)(this.handle, EE, FE.n);
                this.lastSynced = {
                  ...await (0, aE.v)(this.handle)
                }
              } else await (0, aE.M)(this.handle, mE), this.lastSynced = {
                ...mE
              }
            } catch (EE) {
              return console.error("[WorldCodeDirectorySync] Reconcile failed", EE), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning"), void(this.reconcileSettled = !0)
            } finally {
              this.applying = !1, this.settleAfterApplying()
            }
            this.beginWatch()
          } finally {
            this.reconcileInFlight = !1
          }
        }
      }
      async promptReconcile(EE) {
        return await new Promise((mE => {
          const XE = [{
              choice: "local",
              Button: AE.f,
              labelKey: "directorySyncUseLocal",
              descriptionKey: "directorySyncUseLocalDescription"
            }, {
              choice: "live",
              Button: AE.f,
              labelKey: "directorySyncUseLive",
              descriptionKey: "directorySyncUseLiveDescription"
            }, {
              choice: "unlink",
              Button: AE.f,
              labelKey: "directorySyncUseUnlink",
              descriptionKey: "directorySyncUseUnlinkDescription"
            }],
            uE = (0, KE.jsxs)("div", {
              className: "CodeEditorDirectorySyncPrompt",
              children: [(0, KE.jsx)(Em.b, {
                children: this.bridge.t("codeEditor:directorySyncDifferTitle")
              }), (0, KE.jsx)("div", {
                className: "CodeEditorDirectorySyncPromptBody",
                children: EE ? this.bridge.t("codeEditor:directorySyncDifferBody") : this.bridge.t("codeEditor:directorySyncLocalInvalidEntry")
              }), (0, KE.jsx)("div", {
                className: "CodeEditorDirectorySyncOptions",
                children: XE.filter((mE => "local" !== mE.choice || EE)).map((EE => {
                  let {
                    choice: XE,
                    Button: uE,
                    labelKey: pE,
                    descriptionKey: lE
                  } = EE;
                  return (0, KE.jsxs)("div", {
                    className: "CodeEditorDirectorySyncOption",
                    children: [(0, KE.jsx)(uE, {
                      className: "CodeEditorButton",
                      onClick: () => {
                        (EE => {
                          OE.tearDownNotification(), mE(EE)
                        })(XE)
                      },
                      children: this.bridge.t(`codeEditor:${pE}`)
                    }), (0, KE.jsx)("div", {
                      className: "CodeEditorDirectorySyncOptionDescription",
                      children: this.bridge.t(`codeEditor:${lE}`)
                    })]
                  }, XE)
                }))
              })]
            }),
            OE = BE.NotificationProvider.showCustomPopup({
              body: uE,
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "worldCodeDirectorySync",
              middleScreenPopupContainerClassName: vE.d
            });
          OE.getResult().then((EE => {
            "notificationTornDown" === EE && mE("dismissed")
          }))
        }))
      }
      beginWatch() {
        this.handle && (this.stopContinuousSync(), this.reconcileSettled = !0, this.running = !0, this.stopWatch = (0, aE.F)(this.handle, (EE => {
          this.onDiskFilesChanged(EE)
        })), this.lobbyPollTimer = setInterval((() => {
          this.pollRemoteLobbyFiles()
        }), 2e3))
      }
      async pollRemoteLobbyFiles() {
        if (this.running && !this.applying) try {
          await this.bridge.pullLobbyFiles()
        } catch (EE) {
          console.error("[WorldCodeDirectorySync] Lobby poll failed", EE)
        }
      }
      async onDiskFilesChanged(EE) {
        if (!this.running || !this.handle || this.applying) return;
        if (!this.bridge.canEditCode()) return;
        const mE = this.bridge.getLobbyFiles();
        let XE = um(EE, this.lastSynced);
        for (const pE in mE)
          if ((0, FE.e)(pE) && XE[pE] === aE.j) return void this.bridge.setMessage("Move binary schematic files outside the linked folder. Add them through the Code Editor.", "warning");
        const uE = Object.keys(XE).filter((EE => (0, FE.e)(EE) && !(EE in mE)));
        uE.length > 0 && this.bridge.setMessage("Add or rename schematics in the Code Editor. Unknown local schematic files are not uploaded.", "warning");
        for (const pE of Object.keys(mE).filter(FE.e))(pE in XE || uE.length > 0 || !(pE in this.lastSynced)) && (XE[pE] = FE.n);
        if (!mm(XE, EE)) {
          this.applying = !0;
          try {
            await this.persistEntryRepair(EE, XE), XE = um(await (0, aE.v)(this.handle), this.lastSynced)
          } finally {
            this.applying = !1
          }
        }
        if (!mm(XE, this.lastSynced)) {
          this.applying = !0;
          try {
            const EE = Xm(this.lastSynced, XE);
            if (await this.pushDiskDeltaToLobby(XE, mE), null !== this.lastLobbySeen)
              for (const XE of [...EE.creates, ...EE.updates, ...EE.deletes])(0, FE.e)(XE) || (XE in mE ? this.lastLobbySeen[XE] = mE[XE] : delete this.lastLobbySeen[XE]);
            this.lastSynced = {
              ...XE
            }
          } catch (OE) {
            console.error("[WorldCodeDirectorySync] Disk\u2192lobby sync failed", OE), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async persistEntryRepair(EE, mE) {
        if (this.handle) {
          for (const XE of Object.keys(EE)) XE in mE || await (0, aE.y)(this.handle, XE);
          for (const [XE, uE] of Object.entries(mE)) EE[XE] !== uE && await (0, aE.K)(this.handle, XE, uE)
        }
      }
      async applyRemoteTreeToDisk(EE) {
        if (!this.handle) return;
        const mE = this.lastLobbySeen;
        if (null === mE) return void(this.lastLobbySeen = {
          ...EE
        });
        const XE = Object.keys(EE).filter((XE => mE[XE] !== EE[XE])),
          uE = Object.keys(mE).filter((mE => !(mE in EE)));
        if (0 !== XE.length || 0 !== uE.length) {
          this.applying = !0;
          try {
            for (const mE of [...uE, ...XE]) try {
              if (mE in EE) await (0, aE.K)(this.handle, mE, EE[mE]), this.lastSynced = {
                ...this.lastSynced,
                [mE]: EE[mE]
              }, this.lastLobbySeen = {
                ...this.lastLobbySeen,
                [mE]: EE[mE]
              };
              else {
                await (0, aE.y)(this.handle, mE);
                const EE = {
                  ...this.lastSynced
                };
                delete EE[mE], this.lastSynced = EE;
                const XE = {
                  ...this.lastLobbySeen
                };
                delete XE[mE], this.lastLobbySeen = XE
              }
            } catch (OE) {
              console.error("[WorldCodeDirectorySync] Lobby\u2192disk sync failed", OE), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
            }
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async renameLobbyEntryIfSwitched(EE, mE) {
        const XE = function(EE, mE) {
          const XE = (0, zE.c)(EE),
            uE = (0, zE.c)(mE);
          return XE && uE && XE !== uE ? {
            from: XE,
            to: uE
          } : null
        }(EE, mE);
        return !!XE && (this.bridge.renameFile(XE.from, XE.to), await this.bridge.waitForLobbyPath(XE.to, !0), !0)
      }
      async applyLocalTreeToLobby(EE) {
        var mE;
        const XE = this.bridge.getActivePath();
        await this.renameLobbyEntryIfSwitched(this.bridge.getLobbyFiles(), EE);
        const uE = this.bridge.getLobbyFiles(),
          OE = Xm(uE, EE),
          pE = Om(OE.deletes, uE);
        for (const qE of OE.creates)(0, FE.e)(qE) || (this.bridge.createFile(qE, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(qE, !0));
        for (const qE of pE)(0, FE.e)(qE) || (this.bridge.deleteFile(qE), await this.bridge.waitForLobbyPath(qE, !1));
        if (!(0, zE.c)(this.bridge.getLobbyFiles()) && !(0, zE.c)(EE)) {
          if (this.bridge.createFile(hE.i, {
              focus: !1
            }), await this.bridge.waitForLobbyPath(hE.i, !0), !this.handle) return;
          await (0, aE.K)(this.handle, hE.i, ""), EE = {
            ...EE,
            [hE.i]: ""
          }
        }
        const lE = this.bridge.getLobbyFiles();
        for (const qE of Object.keys(EE))(0, FE.e)(qE) || lE[qE] !== EE[qE] && await pm(this.bridge, qE, EE[qE]);
        const UE = this.bridge.getLobbyFiles(),
          DE = XE in UE ? XE : null !== (mE = (0, zE.c)(UE)) && void 0 !== mE ? mE : hE.i;
        await this.bridge.ensureJoined(DE)
      }
      async pushDiskDeltaToLobby(EE, mE) {
        const XE = this.bridge.getActivePath(),
          uE = await this.renameLobbyEntryIfSwitched(mE, EE) ? this.bridge.getLobbyFiles() : mE,
          OE = Xm(this.lastSynced, EE),
          pE = Om(OE.deletes, uE).filter((EE => EE in uE));
        for (const lE of OE.creates)(0, FE.e)(lE) || (lE in this.bridge.getLobbyFiles() || (this.bridge.createFile(lE, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(lE, !0)), await pm(this.bridge, lE, EE[lE]));
        for (const lE of pE)(0, FE.e)(lE) ? await this.bridge.deleteSchematic(lE) : (this.bridge.deleteFile(lE), await this.bridge.waitForLobbyPath(lE, !1));
        for (const lE of OE.updates)(0, FE.e)(lE) || await pm(this.bridge, lE, EE[lE]);
        XE in this.bridge.getLobbyFiles() && this.bridge.getActivePath() !== XE && await this.bridge.ensureJoined(XE)
      }
    }
    var Um = XE(1547);

    function Dm() {
      const {
        websocketUrl: EE,
        gameNameWithVariation: mE,
        lobbyName: XE
      } = UE.gameBridge.latest("connectedGame");
      return {
        gsUrl: Um.clientSideServerUrls.getHttpUrlFromWebSocketUrl(EE),
        gameNameWithVariation: mE,
        lobbyName: XE
      }
    }
    async function qm(EE) {
      const {
        gsUrl: mE,
        gameNameWithVariation: XE,
        lobbyName: uE
      } = Dm();
      return await (0, cE.postBinaryWithMetricsCookiesAndCustomResponse)(`${mE}/code/schematics`, IE.Xb.schematics.toBuffer({
        gameNameWithVariation: XE,
        lobbyName: uE,
        request: JSON.stringify(EE)
      }), {
        retries: 0
      }, cE.HttpPayloadType.json)
    }
    var Cm = XE(739),
      Im = XE(2306),
      cm = XE(38306);

    function Lm(EE) {
      let {
        path: mE,
        revision: XE
      } = EE;
      const [OE, pE] = (0, uE.useState)(""), [lE, UE] = (0, uE.useState)(!1), [DE, qE] = (0, uE.useState)(0);
      return (0, uE.useEffect)((() => {
        let EE = !1;
        return pE(""), UE(!1), qm({
          action: "preview",
          path: mE
        }).then((mE => {
          EE || pE(`data:image/webp;base64,${mE.previewBase64}`)
        })).catch((mE => {
          console.error("Could not load schematic preview", mE), EE || UE(!0)
        })), () => {
          EE = !0
        }
      }), [mE, XE, DE]), (0, KE.jsxs)("div", {
        className: "SchematicPreview",
        children: [OE && (0, KE.jsx)("img", {
          src: OE,
          alt: `Preview of ${mE}`
        }), !OE && !lE && (0, KE.jsx)(JE.b, {
          loaderType: "Secondary"
        }), lE && (0, KE.jsxs)(KE.Fragment, {
          children: [(0, KE.jsx)("div", {
            className: "SmallTextLight",
            role: "status",
            children: "Preview unavailable."
          }), (0, KE.jsx)(AE.f, {
            onClick: () => {
              qE(DE + 1)
            },
            children: "Retry preview"
          })]
        })]
      })
    }
    var Mm = XE(6125);

    function em(EE) {
      var mE;
      let {
        initialPath: XE,
        onChanged: OE,
        onClose: pE
      } = EE;
      const lE = "" === XE,
        [UE, DE] = (0, uE.useState)(null),
        [qE, CE] = (0, uE.useState)(XE),
        [IE, LE] = (0, uE.useState)(!1),
        [ME, eE] = (0, uE.useState)(!1),
        [PE, oE] = (0, uE.useState)(null),
        [JE, TE] = (0, uE.useState)(!1),
        [yE, bE] = (0, uE.useState)(""),
        HE = (0, uE.useRef)(null),
        hE = (0, uE.useRef)(!1),
        jE = (0, uE.useRef)(!0);
      (0, uE.useEffect)((() => (jE.current = !0, qm({
        action: "state"
      }).then((EE => {
        jE.current && DE(EE)
      })).catch((EE => {
        console.error("Could not load schematic assets", EE), jE.current && bE("Could not load schematics. Reopen this panel to retry.")
      })), () => {
        jE.current = !1
      })), []);
      const zE = null === UE || void 0 === UE ? void 0 : UE.assets[XE],
        QE = Object.keys(null !== (mE = null === UE || void 0 === UE ? void 0 : UE.assets) && void 0 !== mE ? mE : {}).length,
        SE = qE.trim(),
        iE = SE ? (0, FE.e)(SE) ? null !== UE && void 0 !== UE && UE.assets[SE] && (lE || SE !== XE) ? "A schematic already uses that path." : "" : "Use a relative path ending in .bloxdschem." : "",
        sE = !!SE && !iE && (lE ? QE < FE.f : SE !== XE),
        RE = JE || !UE;
      async function BE(EE) {
        if (!hE.current && jE.current) {
          hE.current = !0, TE(!0), bE("");
          try {
            const mE = await qm({
              ...EE,
              expectedRevision: UE.revision
            });
            OE(mE), jE.current && pE()
          } catch (XE) {
            var mE;
            if (console.error("Schematic asset operation failed", XE), jE.current) bE(XE instanceof Cm.d ? null !== (mE = XE.errorMessageForUser) && void 0 !== mE ? mE : XE.message : String(XE));
            try {
              const EE = await qm({
                action: "state"
              });
              OE(EE), jE.current && DE(EE)
            } catch (uE) {
              console.error("Could not refresh schematic assets", uE)
            }
          } finally {
            hE.current = !1, jE.current && TE(!1)
          }
        }
      }
      return (0, KE.jsxs)("div", {
        className: "WorldCodeSchematicPanel InputGenericPopup PromptGenericPopup FileTreePathPopup",
        children: [(0, KE.jsx)(Em.b, {
          children: lE ? "New schematic" : IE ? "Rename schematic" : "Schematic"
        }), yE && (0, KE.jsx)("div", {
          className: "InputGenericPopupError SmallTextLight",
          role: "alert",
          children: yE
        }), !UE && !yE && (0, KE.jsx)("div", {
          className: "SmallTextLight",
          children: "Loading schematic\u2026"
        }), (0, KE.jsxs)("fieldset", {
          disabled: RE,
          children: [lE || IE ? (0, KE.jsxs)("label", {
            className: "SchematicField",
            children: [(0, KE.jsx)("span", {
              className: "SmallTextBold",
              children: "Project path"
            }), (0, KE.jsx)("div", {
              className: "InputGenericPopupInputRow",
              children: (0, KE.jsx)(Im.e, {
                className: "InputGenericPopupInput",
                defaultValue: XE,
                placeholderText: "maps/arena.bloxdschem",
                maxLength: 64,
                onValueChange: CE
              }, IE ? "rename" : "create")
            })]
          }) : (0, KE.jsx)("div", {
            className: "SchematicPath SmallTextBold",
            children: XE
          }), (lE || IE) && iE && (0, KE.jsx)("div", {
            className: "InputGenericPopupError SmallTextLight",
            role: "alert",
            children: iE
          }), lE ? (0, KE.jsxs)(KE.Fragment, {
            children: [QE >= FE.f && (0, KE.jsxs)("div", {
              className: "SmallTextLight",
              children: ["Delete a schematic before adding another (", FE.f, " maximum)."]
            }), ME ? (0, KE.jsxs)(KE.Fragment, {
              children: [(0, KE.jsx)("div", {
                className: "SmallTextBold",
                children: "Choose from profile"
              }), (0, KE.jsx)("div", {
                className: "SchematicProfilePicker",
                "aria-disabled": RE || !sE,
                children: (0, KE.jsx)(cm.b, {
                  loading: null === PE,
                  schematics: null !== PE && void 0 !== PE ? PE : [],
                  disableAutoExport: !0,
                  onSchematicPicked: EE => {
                    !RE && sE && BE({
                      action: "profile",
                      path: SE,
                      schematicId: EE.schematicId
                    })
                  }
                })
              }), (0, KE.jsx)("div", {
                className: "InputGenericPopupButtons",
                children: (0, KE.jsx)(AE.f, {
                  className: "InputGenericPopupButton",
                  disabled: RE,
                  onClick: () => {
                    eE(!1)
                  },
                  children: "Back"
                })
              })]
            }) : (0, KE.jsxs)("div", {
              className: "InputGenericPopupButtons",
              children: [(0, KE.jsx)(AE.f, {
                className: "InputGenericPopupButton",
                disabled: RE || !sE,
                onClick: () => {
                  (0, Mm.h)(HE.current)
                },
                children: "Upload Schematic"
              }), (0, KE.jsx)(AE.f, {
                className: "InputGenericPopupButton",
                disabled: RE || !sE,
                onClick: () => {
                  !async function() {
                    if (eE(!0), bE(""), !PE) try {
                      const EE = await (0, cE.postJsonWithMetricsCookiesAndJsonResponse)(`${Um.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
                        retries: 0,
                        minTimeout: 3e3
                      });
                      jE.current && oE(EE)
                    } catch (EE) {
                      console.error("Could not load profile schematics", EE), jE.current && (eE(!1), bE("Could not load your schematics. Try again."))
                    }
                  }()
                },
                children: "Choose from profile"
              })]
            }), (0, KE.jsx)("input", {
              ref: HE,
              type: "file",
              accept: ".bloxdschem",
              hidden: !0,
              onChange: EE => {
                var mE;
                const XE = null === (mE = EE.target.files) || void 0 === mE ? void 0 : mE[0];
                if (EE.target.value = "", !XE) return;
                if (XE.size > FE.i) return void bE("The schematic file is too large.");
                const uE = SE;
                TE(!0);
                const OE = new FileReader;
                OE.onload = () => {
                  BE({
                    action: "upload",
                    path: uE,
                    base64: String(OE.result).split(",")[1]
                  })
                }, OE.onerror = () => {
                  console.error("Could not read schematic file", OE.error), jE.current && (TE(!1), bE("Could not read the selected file."))
                }, OE.readAsDataURL(XE)
              }
            })]
          }) : zE ? (0, KE.jsxs)(KE.Fragment, {
            children: [!IE && (0, KE.jsx)(Lm, {
              path: XE,
              revision: UE.revision
            }), !IE && (0, KE.jsxs)("p", {
              className: "SchematicDetails SmallTextLight",
              children: [Math.ceil(zE.byteSize / 1024), " KB \xb7 ", zE.dimensions.join(" \xd7 "), " blocks"]
            }), (0, KE.jsx)("div", {
              className: "InputGenericPopupButtons",
              children: IE ? (0, KE.jsxs)(KE.Fragment, {
                children: [(0, KE.jsx)(AE.f, {
                  className: "InputGenericPopupButton",
                  disabled: RE || !sE,
                  onClick: () => {
                    BE({
                      action: "rename",
                      path: XE,
                      newPath: SE
                    })
                  },
                  children: "Rename"
                }), (0, KE.jsx)(AE.f, {
                  className: "InputGenericPopupButton",
                  disabled: RE,
                  onClick: () => {
                    LE(!1), CE(XE)
                  },
                  children: "Cancel"
                })]
              }) : (0, KE.jsxs)(KE.Fragment, {
                children: [(0, KE.jsx)(AE.f, {
                  className: "InputGenericPopupButton",
                  disabled: RE,
                  onClick: () => {
                    LE(!0)
                  },
                  children: "Rename"
                }), (0, KE.jsx)(AE.P, {
                  className: "InputGenericPopupButton",
                  disabled: RE,
                  onClick: () => {
                    BE({
                      action: "remove",
                      path: XE
                    })
                  },
                  children: "Delete"
                })]
              })
            })]
          }) : UE && (0, KE.jsx)("div", {
            className: "SmallTextLight",
            children: "This schematic is no longer in the project."
          })]
        })]
      })
    }

    function Am(EE) {
      if ("string" !== typeof EE) return null;
      try {
        const mE = JSON.parse(EE);
        return (0, zE.k)(null === mE || void 0 === mE ? void 0 : mE.worldCodeEngine) && "boolean" === typeof mE.engineLocked && function(EE) {
          if (null === EE) return !0;
          const mE = null === EE || void 0 === EE ? void 0 : EE.location;
          return "string" === typeof(null === EE || void 0 === EE ? void 0 : EE.reason) && (null === mE || "string" === typeof(null === mE || void 0 === mE ? void 0 : mE.path) && Number.isInteger(mE.line))
        }(mE.fallback) ? mE : (console.error("[CodeCollab] Malformed engine settings", EE), null)
      } catch (mE) {
        return console.error("[CodeCollab] Failed to parse engine settings", mE), null
      }
    }

    function Pm(EE) {
      let {
        length: mE,
        worldCodeOtherFilesLength: XE
      } = EE;
      const {
        t: uE,
        selectedLanguage: OE
      } = (0, bE.F)(), pE = void 0 !== XE, lE = pE ? (DE = XE, (UE = mE) >= (0, SE.D)(DE) ? "full" : UE + DE >= 48e4 ? "counter" : "none") : function(EE) {
        return EE >= SE.c ? "full" : EE >= 3e4 ? "counter" : "none"
      }(mE);
      var UE, DE;
      const qE = "full" === lE ? pE ? "codeEditor:worldCodeFull" : "codeEditor:codeBlockFull" : "codeEditor:codeBlockLength",
        CE = (0, bE.q)(OE.code, qE),
        IE = (pE ? SE.I : SE.c).toLocaleString(CE),
        cE = pE ? mE + XE : mE;
      return (0, KE.jsxs)(KE.Fragment, {
        children: ["counter" === lE && (0, KE.jsx)("div", {
          className: "CodeEditorLengthNotice CodeEditorLengthCounter",
          children: uE(qE, {
            length: cE.toLocaleString(CE),
            max: IE
          })
        }), (0, KE.jsx)("div", {
          className: "full" === lE ? "CodeEditorLengthNotice" : void 0,
          role: "status",
          children: "full" === lE && uE(qE, {
            max: IE
          })
        })]
      })
    }

    function om(EE) {
      let {
        fallback: mE,
        onGoToLine: XE
      } = EE;
      const {
        t: uE
      } = (0, bE.F)(), {
        location: OE
      } = mE;
      return (0, KE.jsxs)("div", {
        className: "CodeEditorEngineNotice",
        children: [uE("codeEditorEngine:notice", {
          reason: mE.reason
        }), OE && (0, KE.jsxs)(KE.Fragment, {
          children: [" ", (0, KE.jsx)("button", {
            type: "button",
            className: "CodeEditorEngineNoticeLink",
            onClick: () => {
              XE(OE.path, OE.line)
            },
            children: uE("codeEditorEngine:goToLine", {
              line: String(OE.line)
            })
          })]
        })]
      })
    }
    var Jm = XE(42089),
      Tm = XE(8001),
      ym = XE(42139),
      bm = XE(6828),
      Hm = XE(42146),
      hm = XE(42149),
      jm = XE(42157),
      zm = XE(42166),
      Qm = XE(105),
      Sm = XE(1184),
      im = XE(42173);
    const sm = ["chat", "console", "worldView", "docs", "ai"],
      Rm = {
        chat: "codeEditorChat:title",
        console: "codeEditorConsole:title",
        worldView: "codeEditorWorld:title",
        docs: "general:docs",
        ai: "codeEditorWorld:aiPane"
      },
      Bm = {
        chat: "comment-dots",
        console: "terminal",
        worldView: "globe",
        docs: "file-lines",
        ai: "sparkle"
      },
      fm = ["left", "right", "top", "bottom"];

    function Km(EE) {
      return {
        ids: [EE],
        active: EE
      }
    }
    const gm = {
      left: [Km("chat")],
      right: [Km("worldView"), Km("docs"), Km("ai")],
      top: [],
      bottom: [Km("console")]
    };

    function Wm(EE) {
      return "left" === EE || "right" === EE
    }

    function xm(EE, mE) {
      return fm.find((XE => EE[XE].some((EE => EE.ids.includes(mE)))))
    }

    function Nm(EE, mE) {
      return EE[xm(EE, mE)].find((EE => EE.ids.includes(mE)))
    }

    function Fm(EE, mE) {
      return Object.fromEntries(fm.map((XE => [XE, EE[XE].map(mE).filter((EE => EE.ids.length > 0))])))
    }

    function wm(EE, mE) {
      const XE = EE.ids.indexOf(mE);
      if (-1 === XE) return EE;
      const uE = EE.ids.filter((EE => EE !== mE));
      return {
        ids: uE,
        active: EE.active === mE ? uE[Math.min(XE, uE.length - 1)] : EE.active
      }
    }

    function Gm(EE, mE, XE) {
      if ("join" in XE) return XE.join === mE ? EE : Fm(EE, (EE => {
        const uE = wm(EE, mE);
        return uE.ids.includes(XE.join) ? {
          ids: [...uE.ids, mE],
          active: mE
        } : uE
      }));
      const uE = Fm(EE, (EE => wm(EE, mE)));
      return uE[XE.dock].push(Km(mE)), uE
    }

    function nm(EE, mE) {
      return Nm(EE, mE).active === mE ? EE : Fm(EE, (EE => EE.ids.includes(mE) ? {
        ...EE,
        active: mE
      } : EE))
    }

    function Vm(EE, mE) {
      return Fm(EE, (EE => {
        const XE = EE.ids.filter((EE => mE.includes(EE)));
        return {
          ids: XE,
          active: XE.includes(EE.active) ? EE.active : XE[0]
        }
      }))
    }

    function Ym(EE, mE) {
      return fm.every((XE => EE[XE].length === mE[XE].length && EE[XE].every(((EE, uE) => {
        const OE = mE[XE][uE];
        return EE.active === OE.active && EE.ids.length === OE.ids.length && EE.ids.every(((EE, mE) => OE.ids[mE] === EE))
      }))))
    }
    const km = new jm.c("codeEditorPanelDocks", gm, (function(EE) {
      if ("object" !== typeof EE || null === EE) return null;
      const mE = new Set,
        XE = Object.fromEntries(fm.map((XE => {
          const uE = EE[XE],
            OE = (Array.isArray(uE) ? uE : []).flatMap((EE => {
              if ("object" !== typeof EE || null === EE) return [];
              const {
                ids: XE,
                active: uE
              } = EE, OE = (Array.isArray(XE) ? XE : []).filter((EE => !(!sm.includes(EE) || mE.has(EE)) && (mE.add(EE), !0)));
              return 0 === OE.length ? [] : [{
                ids: OE,
                active: OE.includes(uE) ? uE : OE[0]
              }]
            }));
          return [XE, OE]
        })));
      for (const uE of sm) mE.has(uE) || XE[xm(gm, uE)].push(Km(uE));
      return XE
    }));

    function rm(EE) {
      km.set(nm(km.get(), EE))
    }

    function Zm(EE) {
      let {
        ids: mE,
        front: XE,
        closers: uE,
        activate: OE,
        onPress: pE,
        consumeClick: lE
      } = EE;
      const {
        t: UE
      } = (0, bE.F)();
      return (0, KE.jsx)("div", {
        className: "PanelTabStrip",
        role: "tablist",
        "data-pad-tabs": "2",
        children: mE.map((EE => {
          const mE = UE(Rm[EE]),
            DE = uE[EE],
            qE = "worldView" === EE && EE !== XE;
          return (0, KE.jsxs)("div", {
            className: yE()("PanelTab", {
              Front: EE === XE,
              Closable: !!DE,
              Paused: qE
            }),
            children: [(0, KE.jsxs)("button", {
              type: "button",
              className: "PanelTabButton",
              role: "tab",
              "aria-selected": EE === XE,
              "data-pad-tab": !0,
              "data-pad-selected": EE === XE ? "true" : "false",
              "data-pad-key": `panelTab-${EE}`,
              onPointerDown: pE && (mE => {
                pE(EE, mE)
              }),
              onClick: () => {
                lE() || OE(EE)
              },
              children: [pE && (0, KE.jsx)(sE.d, {
                name: "grip-dots-vertical",
                className: "PanelTabGrip"
              }), (0, KE.jsx)(sE.d, {
                name: qE ? "pause" : Bm[EE]
              }), (0, KE.jsx)("span", {
                className: "PanelTabTitle",
                children: qE ? UE("codeEditorPanels:worldPaused") : mE
              })]
            }), DE && (0, KE.jsx)("button", {
              type: "button",
              className: "PanelTabClose",
              "aria-label": UE("codeEditorPanels:closeTab", {
                panel: mE
              }),
              onClick: DE,
              children: (0, KE.jsx)(sE.d, {
                name: "xmark"
              })
            })]
          }, EE)
        }))
      })
    }
    const dm = [
        ["worldView", "max(18rem, 40%)"],
        ["docs", "40%"],
        ["ai", "max(18rem, 36%)"],
        ["console", "max(18rem, 28%)"],
        ["chat", "max(16rem, 24%)"]
      ],
      am = ["ai", "docs"];

    function tm(EE) {
      return EE.includes("console") ? "max(10rem, 45%)" : EE.some((EE => am.includes(EE))) ? "max(18rem, 38%)" : "max(12rem, 30%)"
    }

    function EX(EE) {
      let {
        id: mE,
        host: XE,
        front: OE
      } = EE;
      const pE = (0, uE.useRef)(null);
      return (0, uE.useLayoutEffect)((() => {
        const EE = pE.current;
        return EE.appendChild(XE), () => {
          EE.removeChild(XE)
        }
      }), [XE]), (0, KE.jsx)("div", {
        ref: pE,
        className: yE()("CodeEditorPanelSlot", {
          Behind: !OE
        }),
        "data-panel-id": mE
      })
    }

    function mX(EE) {
      let {
        dock: mE,
        groups: XE,
        groupKey: uE,
        size: OE,
        hostFor: pE,
        closers: lE,
        worldExpanded: UE,
        movable: DE,
        onPress: qE,
        consumeClick: CE,
        activate: IE,
        hint: cE
      } = EE;
      const ME = Wm(mE),
        eE = XE.some((EE => "worldView" === EE.active)),
        AE = eE && UE,
        PE = EE => XE.some((mE => mE.ids.includes(EE)));
      return (0, KE.jsx)(im.e, {
        side: mE,
        defaultSize: OE,
        covers: AE ? "always" : PE("worldView") || PE("ai") ? "narrow" : void 0,
        className: yE()({
          HoldsWorld: PE("worldView")
        }),
        children: (0, KE.jsx)("div", {
          className: yE()("CodeEditorDock", ME ? "Vertical" : "Horizontal", {
            WorldInFront: eE,
            WorldExpanded: AE,
            Movable: DE
          }),
          "data-dock": mE,
          children: XE.map(((EE, mE) => {
            const OE = mE === XE.length - 1,
              UE = EE.active,
              eE = EE.ids.length > 1,
              AE = "worldView" === UE && !eE && ME ? void 0 : 100 / XE.length + "%";
            return (0, KE.jsx)(im.e, {
              side: OE ? void 0 : ME ? "top" : "left",
              defaultSize: OE ? void 0 : AE,
              onClose: eE ? void 0 : lE[UE],
              className: yE()("CodeEditorDockedPanel", {
                DockedWorld: "worldView" === UE,
                Tabbed: eE
              }),
              children: (0, KE.jsxs)("div", {
                className: "CodeEditorPanelGroup",
                "data-group-front": UE,
                children: [eE && (0, KE.jsx)(Zm, {
                  ids: EE.ids,
                  front: UE,
                  closers: lE,
                  activate: IE,
                  onPress: DE ? qE : void 0,
                  consumeClick: CE
                }), (0, KE.jsx)("div", {
                  className: "CodeEditorPanelGroupBody",
                  "data-pad-tab-panel": !0,
                  children: EE.ids.map((EE => (0, KE.jsx)(EX, {
                    id: EE,
                    host: pE(EE),
                    front: EE === UE
                  }, EE)))
                }), (null === cE || void 0 === cE ? void 0 : cE.front) === UE && (0, KE.jsx)(LE.e, {
                  level: 2,
                  className: "CodeEditorPanelGroupHint",
                  children: cE.content
                })]
              })
            }, uE(EE))
          }))
        })
      })
    }
    const XX = 40,
      uX = {
        left: [-1, 0],
        right: [1, 0],
        top: [0, -1],
        bottom: [0, 1]
      };

    function OX(EE) {
      return [EE.left + EE.width / 2, EE.top + EE.height / 2]
    }

    function pX(EE) {
      const [mE, XE] = OX(EE);
      return {
        left: mE - 70,
        top: XE - 70,
        width: 140,
        height: 140
      }
    }

    function lX(EE, mE) {
      const {
        left: XE,
        top: uE,
        width: OE,
        height: pE
      } = EE;
      return mE ? {
        left: XE,
        top: uE + pE / 2,
        width: OE,
        height: pE / 2
      } : {
        left: XE + OE / 2,
        top: uE,
        width: OE / 2,
        height: pE
      }
    }

    function UX(EE, mE) {
      let {
        main: XE,
        centre: uE
      } = mE;
      if (Wm(EE)) {
        const mE = .3 * uE.width;
        return {
          left: "left" === EE ? uE.left : uE.left + uE.width - mE,
          top: XE.top,
          width: mE,
          height: XE.height
        }
      }
      const OE = .3 * uE.height;
      return {
        left: uE.left,
        top: "top" === EE ? uE.top : uE.top + uE.height - OE,
        width: uE.width,
        height: OE
      }
    }

    function DX(EE, mE, XE, uE) {
      return Wm(EE) ? XE.codeWidth + uE - mE.width < 280 : XE.code.height + uE - mE.height < 160
    }

    function qX(EE, mE, XE) {
      const [uE, OE] = OX(mE), pE = EE.filter((EE => "worldView" !== EE));
      let lE = null,
        UE = 1 / 0;
      for (const DE of pE.length > 0 ? pE : EE) {
        const EE = XE.groups[DE];
        if (EE) {
          const [mE, XE] = OX(EE), pE = Math.hypot(mE - uE, XE - OE);
          pE < UE && (lE = DE, UE = pE)
        }
      }
      return lE
    }

    function CX(EE, mE, XE, uE) {
      const OE = Vm(EE, mE),
        pE = fm.flatMap((EE => OE[EE].filter((EE => !EE.ids.includes(XE))).map((EE => EE.active)))),
        lE = EE => OE[EE].filter((EE => EE.ids.some((EE => EE !== XE)))).length + 1,
        UE = xm(EE, XE),
        DE = 1 === OE[UE].length && 1 === OE[UE][0].ids.length && !!uE.docks[UE],
        qE = EE => DE && Wm(EE) === Wm(UE) ? Wm(EE) ? uE.docks[UE].width : uE.docks[UE].height : 0,
        CE = OE[UE].some((EE => 1 === EE.ids.length && EE.ids[0] === XE)),
        IE = EE => {
          const mE = uE.docks[EE];
          if (!mE || EE === UE && CE) return !1;
          const pE = ((EE, mE) => {
            const pE = OE[EE].findIndex((EE => EE.ids.includes("worldView"))),
              lE = OE[EE][pE],
              UE = null === lE || void 0 === lE ? void 0 : lE.ids.filter((EE => EE !== XE));
            return Wm(EE) && "worldView" !== XE && "worldView" === (null === UE || void 0 === UE ? void 0 : UE.join()) ? 1 === lE.ids.length && pE < OE[EE].length - 1 ? uE.groups.worldView.height : Math.min(9 * mE.width / 16, mE.height / 2) : 0
          })(EE, mE);
          return ((Wm(EE) ? mE.height : mE.width) - pE) / (lE(EE) - (pE > 0 ? 1 : 0)) < 160
        },
        cE = [],
        LE = (pE, lE) => {
          var UE;
          lE ? cE.push({
            ...pE,
            place: {
              join: lE
            },
            preview: uE.groups[lE],
            keepsCodeRoom: !0
          }) : (UE = pE.place, Ym(Vm(Gm(EE, XE, UE), mE), OE) || cE.push({
            ...pE,
            keepsCodeRoom: !1
          }))
        },
        [ME, eE] = OX(uE.main),
        [AE, PE] = OX(uE.code),
        oE = {
          left: [uE.main.left + 10 + 20, eE],
          right: [uE.main.left + uE.main.width - 10 - 20, eE],
          top: [ME, uE.main.top + 10 + 20],
          bottom: [ME, uE.main.top + uE.main.height - 10 - 20]
        };
      for (const JE of fm) {
        const EE = {
            dock: JE
          },
          mE = uE.docks[JE],
          XE = lE(JE) > 1 && mE ? lX(mE, Wm(JE)) : UX(JE, uE),
          UE = (0 === OE[JE].length ? DX(JE, XE, uE, qE(JE)) : IE(JE)) ? qX(pE, XE, uE) : null,
          [DE, CE] = uX[JE];
        LE({
          key: `edge-${JE}`,
          kind: "edge",
          arrow: JE,
          x: oE[JE][0],
          y: oE[JE][1],
          place: EE,
          preview: XE
        }, UE), LE({
          key: `compass-${JE}`,
          kind: "compass",
          arrow: JE,
          x: AE + 44 * DE,
          y: PE + 44 * CE,
          place: EE,
          preview: XE
        }, UE)
      }
      for (const JE of pE) {
        const EE = uE.groups[JE];
        if (EE) {
          const [mE, XE] = OX(EE);
          cE.push({
            key: `tab-${JE}`,
            kind: "tab",
            arrow: null,
            x: mE,
            y: XE,
            place: {
              join: JE
            },
            preview: EE,
            keepsCodeRoom: !1
          })
        }
      }
      return cE
    }

    function IX(EE, mE, XE) {
      var uE, OE;
      return null !== (uE = null !== (OE = EE.find((EE => Math.abs(mE - EE.x) <= 20 && Math.abs(XE - EE.y) <= 20))) && void 0 !== OE ? OE : EE.find((EE => "tab" === EE.kind && (EE => {
        let {
          left: uE,
          top: OE,
          width: pE,
          height: lE
        } = EE;
        return mE >= uE && mE <= uE + pE && XE >= OE && XE <= OE + lE
      })(EE.preview)))) && void 0 !== uE ? uE : null
    }
    const cX = {
      left: {
        name: "arrow-left"
      },
      right: {
        name: "arrow-left",
        flip: "horizontal"
      },
      top: {
        name: "arrow-up"
      },
      bottom: {
        name: "arrow-up",
        flip: "vertical"
      }
    };

    function LX(EE) {
      let {
        drag: mE
      } = EE;
      const {
        t: XE
      } = (0, bE.F)(), {
        main: uE,
        guides: OE,
        target: pE
      } = mE, lE = EE => ({
        left: EE.left - uE.left,
        top: EE.top - uE.top,
        width: EE.width,
        height: EE.height
      }), UE = OE.some((EE => "compass" === EE.kind)), DE = mE.x - uE.left > uE.width - 200;
      return (0, KE.jsxs)("div", {
        className: "PanelDockGuides",
        children: [pE && (0, KE.jsx)("div", {
          className: "PanelDockPreview",
          style: lE(pE.preview)
        }), UE && (0, KE.jsx)(LE.e, {
          level: 2,
          className: "PanelDockCompassPlate",
          style: lE(pX(mE.code))
        }), OE.map((EE => {
          const mE = EE.arrow && cX[EE.arrow];
          return (0, KE.jsxs)("div", {
            className: yE()("PanelDockGuide", `PanelDockGuide-${EE.kind}`, {
              Targeted: EE === pE
            }),
            style: lE({
              left: EE.x - 20,
              top: EE.y - 20,
              width: XX,
              height: XX
            }),
            children: [mE && (0, KE.jsx)(sE.d, {
              name: mE.name,
              flip: mE.flip
            }), !mE && (0, KE.jsx)(sE.d, {
              name: "layer-group"
            })]
          }, EE.key)
        })), (0, KE.jsxs)(LE.e, {
          level: 2,
          className: yE()("PanelDockDragLabel", {
            Left: DE
          }),
          style: {
            left: mE.x - uE.left,
            top: mE.y - uE.top
          },
          children: [XE(Rm[mE.id]), pE && "join" in pE.place && (0, KE.jsx)("div", {
            className: "PanelDockDragNote",
            children: XE(pE.keepsCodeRoom ? "codeEditorPanels:joinsForCode" : "codeEditorPanels:joins", {
              group: XE(Rm[pE.place.join])
            })
          })]
        })]
      })
    }
    var MX = XE(69),
      eX = XE(2200),
      AX = XE(2391);

    function PX(EE, mE) {
      (0, uE.useEffect)((() => {
        if (!EE) return;
        const XE = EE => {
          if ("Escape" === EE.key) {
            if (!(0, eX.B)(mE)) return;
            EE.stopPropagation(), EE.preventDefault(), mE()
          } else XE = EE.code, Object.entries(oE.v).some((EE => {
            let [mE, uE] = EE;
            const OE = MX.f[mE];
            return OE.includes("ui") && !OE.includes("core") && uE.includes(XE)
          })) && !(0, AX.isTextEntry)(EE.target) && EE.preventDefault();
          var XE
        };
        window.addEventListener("keydown", XE, !0);
        const uE = (0, eX.s)(mE);
        return () => {
          window.removeEventListener("keydown", XE, !0), uE()
        }
      }), [EE, mE])
    }

    function oX(EE) {
      const {
        left: mE,
        top: XE,
        width: uE,
        height: OE
      } = EE.getBoundingClientRect();
      return {
        left: mE,
        top: XE,
        width: uE,
        height: OE
      }
    }

    function JX(EE) {
      var mE, XE;
      const uE = oX(EE.querySelector(".CodeEditorCentreRow")),
        OE = {
          main: oX(EE),
          centre: oX(EE.querySelector(".CodeEditorCentre")),
          code: uE,
          codeWidth: uE.width - (null !== (mE = null === (XE = EE.querySelector(".CodeEditorCentreRow > .CodeEditorFileTree")) || void 0 === XE ? void 0 : XE.getBoundingClientRect().width) && void 0 !== mE ? mE : 0),
          docks: {},
          groups: {}
        };
      for (const pE of EE.querySelectorAll("[data-dock]")) OE.docks[pE.dataset.dock] = oX(pE);
      for (const pE of EE.querySelectorAll("[data-group-front]")) OE.groups[pE.dataset.groupFront] = oX(pE);
      return OE
    }

    function TX(EE, mE, XE) {
      const [OE, pE] = (0, uE.useState)(null), lE = (0, uE.useRef)({
        layout: EE,
        shown: mE,
        onDrop: XE
      });
      lE.current = {
        layout: EE,
        shown: mE,
        onDrop: XE
      };
      const UE = (0, uE.useRef)(null),
        DE = (0, uE.useRef)(!1);
      PX(null !== OE, (0, uE.useCallback)((() => {
        var EE;
        null === (EE = UE.current) || void 0 === EE || EE.call(UE)
      }), []));
      const qE = (0, uE.useCallback)(((EE, mE) => {
        if (0 !== mE.button || UE.current) return;
        mE.preventDefault();
        const XE = mE.currentTarget,
          uE = XE.closest(".CodeEditorMainArea"),
          {
            pointerId: OE,
            clientX: qE,
            clientY: CE
          } = mE;
        let IE = null;
        DE.current = !1;
        const cE = mE => {
            if (mE.pointerId === OE) {
              if (!IE) {
                if (Math.hypot(mE.clientX - qE, mE.clientY - CE) < 6) return;
                const {
                  layout: XE,
                  shown: OE
                } = lE.current, pE = JX(uE);
                IE = {
                  id: EE,
                  x: 0,
                  y: 0,
                  main: pE.main,
                  code: pE.code,
                  guides: CX(XE, OE, EE, pE),
                  target: null
                }, DE.current = !0
              }
              mE.preventDefault(), IE = {
                ...IE,
                x: mE.clientX,
                y: mE.clientY,
                target: IX(IE.guides, mE.clientX, mE.clientY)
              }, pE(IE)
            }
          },
          LE = mE => {
            if (mE.pointerId !== OE) return;
            const XE = IE && IX(IE.guides, mE.clientX, mE.clientY);
            AE(), eE(), XE && lE.current.onDrop(EE, XE.place, XE.keepsCodeRoom)
          },
          ME = EE => {
            EE.pointerId === OE && PE()
          },
          eE = () => {
            setTimeout((() => {
              DE.current = !1
            }))
          },
          AE = () => {
            UE.current = null, window.removeEventListener("pointermove", cE), window.removeEventListener("pointerup", LE), window.removeEventListener("lostpointercapture", ME), XE.isConnected && XE.hasPointerCapture(OE) && XE.releasePointerCapture(OE), pE(null)
          },
          PE = () => {
            AE(), DE.current && window.addEventListener("pointerup", eE, {
              once: !0
            })
          };
        UE.current = PE, XE.setPointerCapture(OE), window.addEventListener("pointermove", cE), window.addEventListener("pointerup", LE), window.addEventListener("lostpointercapture", ME)
      }), []);
      return {
        drag: OE,
        press: qE,
        consumeClick: (0, uE.useCallback)((() => DE.current), [])
      }
    }

    function yX() {
      const EE = (0, Sm.q)(im.g),
        [mE, XE] = (0, jm.x)(km),
        uE = EE ? gm : mE,
        OE = Ym(uE, gm) ? null : () => {
          XE(gm)
        };
      return {
        narrow: EE,
        layout: uE,
        setLayout: XE,
        reset: OE
      }
    }

    function bX(EE) {
      const {
        layout: mE
      } = yX();
      return function(EE, mE) {
        const XE = Vm(EE, mE);
        return fm.flatMap((EE => XE[EE].map((EE => EE.active))))
      }(mE, EE)
    }

    function HX(EE) {
      let {
        panels: mE,
        worldExpanded: XE,
        children: OE
      } = EE;
      const {
        t: pE
      } = (0, bE.F)(), {
        narrow: lE,
        layout: UE,
        setLayout: DE
      } = yX(), qE = !lE && !XE, CE = sm.filter((EE => !1 !== mE[EE])), IE = EE => mE[EE], [cE] = (0, uE.useState)((() => new Map)), LE = (0, uE.useRef)(UE), ME = (0, uE.useRef)(null);
      Ym(LE.current, UE) || (ME.current ??= function(EE) {
        const mE = [],
          XE = document.activeElement;
        let uE = null;
        for (const OE of EE) {
          for (const EE of OE.querySelectorAll("*")) 0 === EE.scrollTop && 0 === EE.scrollLeft || mE.push([EE, EE.scrollTop, EE.scrollLeft]);
          XE instanceof HTMLElement && OE.contains(XE) && (uE = () => XE)
        }
        return () => {
          var EE, XE;
          for (const [uE, OE, pE] of mE) uE.scrollTop = OE, uE.scrollLeft = pE;
          null === (EE = uE) || void 0 === EE || null === (XE = EE()) || void 0 === XE || XE.focus({
            preventScroll: !0
          })
        }
      }(cE.values())), (0, uE.useLayoutEffect)((() => {
        var EE;
        LE.current = UE, null === (EE = ME.current) || void 0 === EE || EE.call(ME), ME.current = null
      }), [UE]);
      const [eE, AE] = (0, uE.useState)(null);
      (0, uE.useEffect)((() => {
        if (!eE) return;
        const EE = setTimeout((() => {
          AE(null)
        }), 5e3);
        return () => {
          clearTimeout(EE)
        }
      }), [eE]);
      const PE = (0, uE.useCallback)(((EE, mE) => {
          AE({
            front: EE,
            content: pE("codeEditorPanels:joinedForCode", {
              panel: pE(Rm[EE]),
              group: pE(Rm[mE])
            })
          })
        }), [pE]),
        oE = (0, uE.useCallback)(((EE, mE, XE) => {
          DE(Gm(km.get(), EE, mE)), XE && "join" in mE && PE(EE, mE.join)
        }), [DE, PE]),
        {
          drag: JE,
          press: TE,
          consumeClick: HE
        } = TX(UE, CE, oE),
        hE = (0, uE.useRef)(null);
      hE.current = (EE, mE) => {
        const XE = mE.target;
        qE && XE.closest("[data-panel-drag]") && !XE.closest("button, a, input, textarea, select, label, [role='button'], [data-pad-focusable]") && TE(EE, mE)
      };
      const jE = EE => {
          let mE = cE.get(EE);
          return mE || (mE = document.createElement("div"), mE.className = "CodeEditorPanelHost", mE.addEventListener("pointerdown", (mE => {
            hE.current(EE, mE)
          })), cE.set(EE, mE)), mE
        },
        zE = (EE, mE) => {
          const XE = function(EE, mE, XE, uE) {
            const OE = xm(EE, XE),
              pE = Vm(EE, mE)[OE],
              lE = uE.groups[XE];
            if (!pE.some((EE => 1 === EE.ids.length && EE.ids[0] === XE)) || !lE) return null;
            const UE = Wm(OE);
            return (pE.length > 1 ? (UE ? lE.height : lE.width) < 160 : UE ? uE.codeWidth < 280 : uE.code.height < 160) ? qX(Object.keys(uE.groups).filter((EE => EE !== XE)), lE, uE) : null
          }(mE, CE, EE, JX(jE(EE).closest(".CodeEditorMainArea")));
          return XE ? (PE(EE, XE), Gm(mE, EE, {
            join: XE
          })) : mE
        },
        QE = (0, uE.useRef)(null),
        SE = CE.join();
      (0, uE.useLayoutEffect)((() => {
        const EE = QE.current;
        QE.current = CE;
        const mE = CE.filter((mE => EE && !EE.includes(mE)));
        if (lE || 0 === mE.length) return;
        const XE = km.get(),
          uE = mE.reduce(nm, XE),
          OE = 1 === mE.length ? zE(mE[0], uE) : uE;
        Ym(OE, XE) || DE(OE)
      }), [SE, lE]);
      const iE = Object.fromEntries(CE.map((EE => [EE, IE(EE).close]))),
        sE = Vm(UE, CE),
        RE = EE => Nm(UE, EE.ids[0]).ids[0],
        BE = function(EE) {
          const mE = mE => EE[mE].flatMap((EE => EE.ids)),
            XE = EE => {
              const XE = mE(EE);
              return XE.length > 0 ? dm.find((EE => {
                let [mE] = EE;
                return XE.includes(mE)
              }))[1] : "0px"
            },
            uE = mE("left").some((EE => "chat" !== EE));
          return {
            left: XE("left"),
            right: uE ? `min(${XE("right")}, calc(70% - ${XE("left")}))` : XE("right"),
            top: tm(mE("top")),
            bottom: tm(mE("bottom"))
          }
        }(sE),
        fE = EE => sE[EE].length > 0 && (0, KE.jsx)(mX, {
          dock: EE,
          groups: sE[EE],
          groupKey: RE,
          size: BE[EE],
          hostFor: jE,
          closers: iE,
          worldExpanded: XE,
          movable: qE,
          onPress: TE,
          consumeClick: HE,
          activate: rm,
          hint: eE
        });
      return (0, KE.jsxs)(KE.Fragment, {
        children: [fE("left"), (0, KE.jsxs)("div", {
          className: yE()("CodeEditorCentre", {
            HoldsWorld: [...sE.top, ...sE.bottom].some((EE => EE.ids.includes("worldView")))
          }),
          children: [fE("top"), (0, KE.jsx)("div", {
            className: "CodeEditorCentreRow",
            children: OE
          }), fE("bottom")]
        }), fE("right"), JE && (0, KE.jsx)(LX, {
          drag: JE
        }), CE.map((EE => (0, Qm.createPortal)(IE(EE).content, jE(EE), EE)))]
      })
    }

    function hX(EE) {
      let {
        label: mE,
        hint: XE
      } = EE;
      return (0, KE.jsxs)("span", {
        className: "CodeEditorOptionText",
        children: [(0, KE.jsx)("span", {
          children: mE
        }), (0, KE.jsx)("span", {
          className: "CodeEditorOptionHint",
          children: XE
        })]
      })
    }

    function jX(EE) {
      let {
        label: mE,
        hint: XE,
        checked: uE,
        onChange: OE
      } = EE;
      return (0, KE.jsxs)("label", {
        className: "CodeEditorMoreOptionsRow CodeEditorOptionSwitch",
        children: [(0, KE.jsx)(hX, {
          label: mE,
          hint: XE
        }), (0, KE.jsx)(bm.c, {
          checked: uE,
          onChange: EE => {
            OE(EE.target.checked)
          }
        })]
      })
    }

    function zX(EE) {
      let {
        setting: mE,
        label: XE,
        hint: uE
      } = EE;
      const [OE, pE] = (0, jm.x)(mE);
      return (0, KE.jsx)(jX, {
        label: XE,
        hint: uE,
        checked: OE,
        onChange: pE
      })
    }

    function QX() {
      const {
        t: EE
      } = (0, bE.F)(), mE = (0, ym.e)(), XE = (0, ym.i)();
      return mE ? (0, KE.jsx)(KE.Fragment, {
        children: ["logs", "errors"].map((uE => {
          var OE;
          const pE = Jm.o[uE],
            lE = mE.state.rules.find((EE => EE.key === pE));
          return lE ? (0, KE.jsx)(jX, {
            label: EE("logs" === uE ? "codeEditorConsole:logsInChat" : "codeEditorConsole:errorsInChat"),
            hint: EE("codeEditorConsole:inChatHint"),
            checked: null !== (OE = XE.get(pE)) && void 0 !== OE ? OE : !0 === lE.value,
            onChange: EE => {
              XE.hold(pE, EE, mE.send({
                type: "setRule",
                key: pE,
                value: EE
              }, `rule:${pE}`))
            }
          }, pE) : null
        }))
      }) : null
    }

    function SX() {
      const {
        t: EE
      } = (0, bE.F)(), {
        reset: mE
      } = yX();
      return mE ? (0, KE.jsxs)("div", {
        className: "CodeEditorMoreOptionsRow",
        children: [(0, KE.jsx)(hX, {
          label: EE("codeEditorPanels:panelLayout"),
          hint: EE("codeEditorPanels:panelLayoutHint")
        }), (0, KE.jsx)(AE.j, {
          className: "CodeEditorButton",
          onClick: mE,
          children: EE("codeEditorPanels:resetLayout")
        })]
      }) : null
    }

    function iX(EE) {
      let {
        engine: mE,
        onSetEngine: XE,
        aiHints: uE,
        isWorldCode: OE,
        variation: pE
      } = EE;
      const {
        t: lE
      } = (0, bE.F)(), [UE] = (0, jm.x)(jm.f), {
        answer: DE,
        hasPlayer: qE
      } = (0, hm.g)(Hm.k);
      return (0, KE.jsxs)("div", {
        className: "CodeEditorMoreOptions",
        children: [(0, KE.jsx)(Em.b, {
          children: lE("codeEditor:moreOptions")
        }), mE && (0, KE.jsx)(jX, {
          label: lE("codeEditorEngine:toggle"),
          hint: lE("codeEditorEngine:toggleHint"),
          checked: "ses" === mE,
          onChange: EE => {
            XE(EE ? "ses" : "quickjs")
          }
        }), uE && (0, KE.jsx)(jX, {
          label: lE("codeEditorAiHints:toggle"),
          hint: lE("codeEditorAiHints:toggleHint"),
          checked: uE.shown,
          onChange: uE.setShown
        }), uE && qE && (0, KE.jsx)(jX, {
          label: lE("aiHelperSafetyCheck:toggle"),
          hint: lE("aiHelperSafetyCheck:toggleHint"),
          checked: !0 === DE,
          onChange: zm.e
        }), uE && jm.f.canChange && (0, KE.jsx)(jX, {
          label: lE("codeEditorAiKeySafetyCheck:toggle"),
          hint: lE("codeEditorAiKeySafetyCheck:toggleHint"),
          checked: UE,
          onChange: zm.b
        }), (0, KE.jsx)(zX, {
          setting: jm.n,
          label: lE("codeEditorConsole:errorNotes"),
          hint: lE("codeEditorConsole:errorNotesHint")
        }), (0, KE.jsx)(zX, {
          setting: jm.s,
          label: lE("codeEditorConsole:logNotes"),
          hint: lE("codeEditorConsole:logNotesHint")
        }), OE && (0, KE.jsx)(zX, {
          setting: jm.u,
          label: lE("codeEditorWhatRan:toggle"),
          hint: lE("codeEditorWhatRan:toggleHint")
        }), (0, KE.jsx)(QX, {}), (0, KE.jsx)(SX, {}), pE && (0, KE.jsxs)("div", {
          className: "CodeEditorMoreOptionsRow",
          children: [(0, KE.jsx)(Tm.e, {
            label: "codeEditor:variationLabel",
            children: (0, KE.jsx)(Im.e, {
              className: "CodeEditorVariationInput",
              maxLength: 32,
              defaultValue: pE.name,
              onValueChange: pE.setName,
              onEnter: pE.reload
            })
          }), (0, KE.jsx)(AE.E, {
            className: "CodeEditorButton",
            onClick: pE.reload,
            children: lE("codeEditor:reloadAsVariation")
          })]
        })]
      })
    }
    var sX = XE(1865),
      RX = XE(38560),
      BX = XE(38564);

    function fX(EE) {
      let {
        close: mE
      } = EE;
      const {
        t: XE
      } = (0, bE.F)(), uE = [{
        name: XE("codeEditor:welcomeTutorial"),
        tutorial: "welcome"
      }, {
        name: XE("codeEditor:docsOverviewTutorial"),
        tutorial: "docsOverview"
      }, {
        name: XE("codeEditorAiTutorial:tutorialName"),
        tutorial: "aiHelperOverview"
      }];
      return (0, KE.jsxs)("div", {
        className: "PromptGenericPopup CodeEditorTutorialsPopup",
        children: [(0, KE.jsx)(Em.b, {
          children: XE("codeEditor:tutorialsTitle")
        }), (0, KE.jsx)("div", {
          className: "CodeEditorTutorialsList",
          children: uE.map((EE => (0, KE.jsx)(AE.f, {
            className: "CodeEditorTutorialsListButton",
            onClick: () => {
              mE(), (0, BX.G)(EE.tutorial)
            },
            children: EE.name
          }, EE.tutorial)))
        })]
      })
    }
    var KX = XE(51);

    function gX() {
      const {
        t: EE
      } = (0, bE.F)();
      return (0, KE.jsxs)("div", {
        className: "WinterGameJamDescription",
        children: [(0, KE.jsx)("p", {
          children: EE("winterGameJam:enter")
        }), (0, KE.jsx)("p", {
          children: EE("winterGameJam:prize")
        })]
      })
    }
    const WX = "winterGameJamPopupShown",
      xX = ["welcome", "docsOverview", "aiHelperOverview"];

    function NX(EE) {
      let {
        onExport: mE
      } = EE;
      const {
        t: XE
      } = (0, bE.F)(), OE = (0, uE.useRef)(null), pE = (0, uE.useRef)(mE);
      pE.current = mE;
      const lE = () => {
        KX.f.setItem(WX, !0), OE.current = function(EE) {
          let {
            onPublish: mE
          } = EE;
          return BE.NotificationProvider.showCustomPopup({
            body: EE => (0, KE.jsx)(RE.k, {
              className: "WinterGameJamPopup",
              title: "winterGameJam:title",
              subtitle: (0, KE.jsx)(gX, {}),
              confirm: {
                text: "winterGameJam:publish",
                onClick: () => {
                  EE(), mE()
                }
              }
            }),
            unlockPointerKey: "winterGameJam",
            middleScreenPopupContainerClassName: vE.d
          })
        }({
          onPublish: () => {
            pE.current("Holiday")
          }
        })
      };
      return (0, uE.useEffect)((() => {
        const EE = () => {
          !0 === KX.f.getItem(WX) || xX.some((EE => null !== (0, BX.p)(EE))) || BE.NotificationProvider.hasPopup() || lE()
        };
        let mE = setTimeout(EE, 0);
        const XE = () => {
            clearTimeout(mE), mE = setTimeout(EE, 0)
          },
          uE = (0, BX.H)(XE),
          pE = BE.NotificationProvider.subscribePopupChanges(XE);
        return () => {
          var EE;
          clearTimeout(mE), uE(), pE(), null === (EE = OE.current) || void 0 === EE || EE.tearDownNotification()
        }
      }), []), (0, KE.jsxs)(AE.f, {
        className: "CodeEditorButton WinterGameJamButton",
        ariaLabel: XE("winterGameJam:button"),
        onClick: lE,
        children: [(0, KE.jsx)(sE.d, {
          name: "snowflake"
        }), (0, KE.jsx)("span", {
          className: "WinterGameJamButtonLabel",
          children: XE("winterGameJam:button")
        })]
      })
    }
    var FX = XE(799),
      wX = XE(2599),
      GX = XE(41756),
      vX = XE(5582);
    const nX = (0, uE.forwardRef)((function(EE, mE) {
      let {
        value: XE,
        onChange: uE,
        onSubmit: OE,
        placeholder: pE,
        maxLength: lE,
        rows: UE = 2,
        allowNewLines: DE = !1,
        onKeyDown: qE,
        before: CE
      } = EE;
      const {
        t: IE
      } = (0, bE.F)(), cE = "" !== XE.trim(), LE = () => {
        cE && OE()
      };
      return (0, KE.jsxs)("div", {
        className: "PanelPromptInputRow",
        children: [CE, (0, KE.jsx)("textarea", {
          ref: mE,
          className: "PanelPromptInput",
          value: XE,
          maxLength: lE,
          rows: UE,
          placeholder: pE,
          spellCheck: !1,
          autoComplete: "off",
          onChange: EE => {
            uE(DE ? EE.target.value : EE.target.value.replace(/\r?\n/g, " "))
          },
          onKeyDown: EE => {
            EE.nativeEvent.isComposing || 229 === EE.nativeEvent.keyCode ? EE.stopPropagation() : "Escape" !== EE.key && (EE.stopPropagation(), null === qE || void 0 === qE || qE(EE), EE.defaultPrevented || "Enter" !== EE.key || DE && EE.shiftKey || (EE.preventDefault(), LE()))
          }
        }), (0, KE.jsx)(AE.f, {
          className: "PanelPromptSend",
          disabled: !cE,
          onClick: LE,
          ariaLabel: IE("codeEditorPanels:send"),
          children: (0, KE.jsx)(sE.d, {
            name: "arrow-up"
          })
        })]
      })
    }));

    function VX(EE) {
      let {
        inputRef: mE
      } = EE;
      const {
        t: XE
      } = (0, bE.F)(), {
        messages: OE,
        reportedPlayers: pE,
        channel: lE
      } = (0, vX.j)(), [UE, DE] = (0, uE.useState)(""), qE = (0, uE.useRef)({
        stepsBack: 0,
        text: ""
      });
      return (0, KE.jsxs)("div", {
        className: "CodeEditorChatPanel",
        "data-replay-redact": !0,
        children: [(0, KE.jsx)("div", {
          className: "CodeEditorChatHeader",
          "data-panel-drag": !0,
          children: (0, KE.jsx)("span", {
            className: "CodeEditorChatTitle",
            children: XE("codeEditorChat:title")
          })
        }), 0 === OE.length ? (0, KE.jsx)("div", {
          className: "CodeEditorChatEmpty",
          children: XE("codeEditorChat:empty")
        }) : (0, KE.jsx)("div", {
          className: "ChatMessages CodeEditorChatMessages",
          children: (0, KE.jsx)(GX.d, {
            messages: OE,
            reportedPlayers: pE
          })
        }), (0, KE.jsx)(nX, {
          ref: mE,
          value: UE,
          onChange: DE,
          onSubmit: () => {
            (0, vX.i)(UE), DE(""), qE.current = {
              stepsBack: 0,
              text: ""
            }
          },
          maxLength: iE.Dc,
          rows: 1,
          placeholder: lE ? XE("touchOnly" === (0, FX.d)() ? "codeEditorChat:channelPlaceholderTouch" : "codeEditorChat:channelPlaceholder", {
            channel: lE.channelName
          }) : XE("codeEditorChat:placeholder"),
          before: lE && (0, KE.jsx)("button", {
            type: "button",
            className: "CodeEditorChatChannel",
            style: {
              backgroundColor: lE.elementBgColor
            },
            onClick: () => {
              vX.b.selectNextChannel(), mE.current.focus()
            },
            children: (0, KE.jsx)(wX.c, {
              text: lE.elementContent
            })
          }),
          onKeyDown: EE => {
            const mE = UE === qE.current.text;
            if ("ArrowUp" !== EE.key && "ArrowDown" !== EE.key || !mE && "" !== UE) "Tab" === EE.key && !EE.shiftKey && lE && (EE.preventDefault(), vX.b.selectNextChannel());
            else {
              EE.preventDefault();
              const XE = mE ? qE.current.stepsBack : 0;
              qE.current = (0, vX.h)(XE + ("ArrowUp" === EE.key ? 1 : -1)), DE(qE.current.text)
            }
          }
        })]
      })
    }
    var YX = XE(25),
      kX = XE(2603),
      rX = XE(1661);
    class ZX {
      constructor(EE, mE, XE) {
        this.measure = EE, this.apply = mE, this.now = XE, this.last = null, this.resizedAt = -1 / 0, this.resizing = !1, this.stretchedAt = null
      }
      get rect() {
        var EE, mE;
        return null !== (EE = null === (mE = this.last) || void 0 === mE ? void 0 : mE.rect) && void 0 !== EE ? EE : null
      }
      sync() {
        const EE = function(EE) {
          const mE = Math.round(EE.left),
            XE = Math.round(EE.top);
          return {
            left: mE,
            top: XE,
            width: Math.round(EE.right) - mE,
            height: Math.round(EE.bottom) - XE
          }
        }(this.measure());
        if (EE.width <= 0 || EE.height <= 0) return;
        const mE = this.now(),
          XE = this.last;
        let uE = {
          width: EE.width,
          height: EE.height
        };
        null === XE || EE.width === XE.rect.width && EE.height === XE.rect.height || (this.resizing = mE - this.resizedAt < 100, this.resizedAt = mE);
        const OE = null !== XE && this.resizing && mE - this.resizedAt < 100 && (EE.width !== XE.bufferSize.width || EE.height !== XE.bufferSize.height);
        OE && (this.stretchedAt ??= mE), OE && mE - this.stretchedAt < 250 ? uE = XE.bufferSize : this.stretchedAt = null;
        const pE = {
          rect: EE,
          bufferSize: uE
        };
        var lE, UE;
        null !== XE && (UE = pE, (lE = XE).rect.left === UE.rect.left && lE.rect.top === UE.rect.top && lE.rect.width === UE.rect.width && lE.rect.height === UE.rect.height && lE.bufferSize.width === UE.bufferSize.width && lE.bufferSize.height === UE.bufferSize.height) || (this.last = pE, this.apply(pE))
      }
      stop() {
        null !== this.last && (this.last = null, this.apply(null))
      }
    }

    function dX(EE) {
      const {
        style: mE
      } = document.documentElement;
      for (const [XE, uE] of [
          ["--worldViewLeft", null === EE || void 0 === EE ? void 0 : EE.left],
          ["--worldViewTop", null === EE || void 0 === EE ? void 0 : EE.top],
          ["--worldViewWidth", null === EE || void 0 === EE ? void 0 : EE.width],
          ["--worldViewHeight", null === EE || void 0 === EE ? void 0 : EE.height]
        ]) void 0 === uE ? mE.removeProperty(XE) : mE.setProperty(XE, `${uE}px`)
    }
    var aX = XE(1649);

    function tX(EE) {
      return (0, aX.o)().some((mE => mE !== EE))
    }

    function Eu(EE, mE) {
      return EE.map((EE => mE ? String(EE) : EE.toFixed(1))).join(", ")
    }

    function mu(EE) {
      let {
        freeCamera: mE,
        picking: XE,
        hovered: OE
      } = EE;
      const {
        t: pE
      } = (0, bE.F)(), lE = (0, uE.useRef)(null), DE = (0, uE.useRef)(null);
      return (0, uE.useEffect)((() => {
        const EE = (EE, mE) => {
            EE.textContent !== mE && (EE.textContent = mE)
          },
          XE = () => {
            const XE = mE ? UE.gameBridge.lookup("freeCameraPos", null) : null;
            EE(lE.current, Eu(null !== XE && void 0 !== XE ? XE : UE.gameBridge.lookup("localPos", null), !1));
            const uE = UE.gameBridge.lookup("targetedBlockPos", null);
            EE(DE.current, uE ? Eu(uE, !0) : "-")
          };
        return XE(), (0, rX.$)(XE)
      }), [mE]), (0, KE.jsxs)("div", {
        className: "WorldPanelCoordinates",
        children: [(0, KE.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: pE(mE ? "codeEditorWorld:camera" : "codeEditorWorld:position")
        }), (0, KE.jsx)("span", {
          ref: lE
        }), (0, KE.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: pE("codeEditorWorld:lookingAt")
        }), (0, KE.jsx)("span", {
          ref: DE,
          hidden: XE
        }), XE && (0, KE.jsxs)(KE.Fragment, {
          children: [(0, KE.jsx)("span", {
            children: OE ? Eu(OE.pos, !0) : "-"
          }), OE && (0, KE.jsx)("span", {
            className: "WorldPanelCoordsName",
            children: OE.name
          })]
        })]
      })
    }
    var Xu = XE(42179),
      uu = XE(2015);

    function Ou(EE) {
      const mE = EE.currentTarget.getBoundingClientRect();
      return {
        x: (EE.clientX - mE.left) / mE.width,
        y: (EE.clientY - mE.top) / mE.height
      }
    }

    function pu(EE) {
      const [mE, XE] = (0, uE.useState)(!1), [OE, pE] = (0, uE.useState)(null), lE = (0, uE.useRef)(null);
      (0, uE.useEffect)((() => {
        if (!mE) return;
        let EE = null,
          XE = null,
          uE = 1 / 0;
        const OE = (0, rX.W)((mE => {
          uE += mE;
          const OE = lE.current;
          if (OE === XE && uE < 100) return;
          XE = OE, uE = 0;
          const DE = OE && UE.gameBridge.lookup("blockAtViewPoint", OE);
          var qE, CE;
          (qE = DE) === (CE = EE) || null !== qE && null !== CE && qE.name === CE.name && (0, Xu.f)(qE.pos, CE.pos) && (0, Xu.f)(qE.normal, CE.normal) || (EE = DE, pE(DE), UE.gameBridge.send("setBlockHighlight", DE))
        }));
        return () => {
          OE(), null !== EE && UE.gameBridge.send("setBlockHighlight", null), pE(null)
        }
      }), [mE]);
      const DE = (0, uE.useCallback)((() => {
        XE(!1)
      }), []);
      PX(mE, DE);
      const qE = uE => {
          if (!mE) return;
          const OE = UE.gameBridge.lookup("blockAtViewPoint", Ou(uE));
          null !== OE && (XE(!1), EE(OE.pos))
        },
        CE = mE ? (0, uu.c)(qE, "pointerup") : null,
        IE = {
          onPointerDown: EE => {
            null === CE || void 0 === CE || CE.onPointerDown(EE)
          },
          onPointerMove: EE => {
            lE.current = Ou(EE)
          },
          onPointerLeave: () => {
            lE.current = null
          },
          onPointerUp: null === CE || void 0 === CE ? void 0 : CE.onPointerUp,
          onClick: EE => {
            "pointerType" in EE.nativeEvent && "touch" === EE.nativeEvent.pointerType || qE(EE)
          }
        };
      return {
        picking: mE,
        setPicking: XE,
        hovered: OE,
        slotHandlers: IE
      }
    }

    function lu(EE) {
      UE.gameBridge.send("setFreeCameraMovesFly", EE)
    }

    function Uu(EE) {
      let {
        shown: mE,
        inView: XE,
        setShown: lE,
        canInsertCode: UE,
        unlock: DE
      } = EE;
      const {
        t: qE
      } = (0, bE.F)(), {
        isTouchScreen: IE
      } = (0, YX.m)(["isTouchScreen"]), cE = (0, uE.useRef)(null), LE = (0, uE.useCallback)((() => {
        var EE;
        null === (EE = cE.current.closest(".CodeEditorBg").querySelector(".cm-content")) || void 0 === EE || EE.focus()
      }), []), {
        control: ME,
        take: PE,
        release: oE,
        blocked: JE
      } = function(EE, mE) {
        const [XE, OE] = (0, uE.useState)("none"), lE = (0, uE.useRef)("none"), [UE, DE] = (0, uE.useState)(!1), qE = EE => {
          lE.current = EE, OE(EE)
        }, CE = (0, uE.useCallback)((() => {
          const XE = lE.current;
          "none" !== XE && (qE("none"), (0, aX.t)(mE.request), "mouse" === XE && EE())
        }), [EE, mE]), IE = (0, uE.useCallback)((EE => {
          tX(mE.request) ? DE(!0) : (qE("mouse" === EE && "touchOnly" !== (0, FX.d)() ? "mouse" : "touch"), (0, aX.p)(mE.request))
        }), [mE]);
        return (0, pE.c)("pointerLockUpdate", (EE => {
          EE && "touch" === lE.current && "touchOnly" !== (0, FX.d)() ? qE("mouse") : EE || "mouse" !== lE.current || CE()
        })), (0, uE.useEffect)((() => {
          if (!UE) return;
          const EE = () => {
            tX(mE.request) || DE(!1)
          };
          return EE(), (0, aX.l)(EE)
        }), [UE, mE]), PX("none" !== XE, CE), (0, uE.useEffect)((() => {
          if ("none" === XE) return;
          const EE = EE => {
            (0, AX.isTextEntry)(EE.target) && CE()
          };
          return document.addEventListener("focusin", EE), () => {
            document.removeEventListener("focusin", EE)
          }
        }), [XE, CE]), (0, uE.useEffect)((() => (document.addEventListener("pointerlockerror", CE), () => {
          document.removeEventListener("pointerlockerror", CE)
        })), [CE]), (0, uE.useEffect)((() => () => {
          "none" !== lE.current && mE.wanted() && (0, aX.t)(mE.request)
        }), [mE]), {
          control: XE,
          take: IE,
          release: CE,
          blocked: UE
        }
      }(LE, DE), TE = (0, Sm.q)(im.g);
      (0, uE.useEffect)((() => {
        "touch" !== ME || "shown" !== mE || TE ? "none" === ME && "expanded" === mE && lE("shown") : lE("expanded")
      }), [ME, TE]),
      function(EE, mE, XE) {
        const OE = (0, uE.useRef)(mE);
        OE.current = mE;
        const pE = (0, uE.useRef)(null);
        (0, uE.useLayoutEffect)((() => {
          if (!XE) return;
          const mE = new ZX((() => EE.current.getBoundingClientRect()), (EE => {
            var mE;
            "none" !== OE.current && dX(null !== (mE = null === EE || void 0 === EE ? void 0 : EE.rect) && void 0 !== mE ? mE : null), (0, rX.fb)().setGameView(EE)
          }), (() => performance.now()));
          pE.current = mE, mE.sync();
          const uE = (0, rX.V)((() => {
            mE.sync()
          }));
          return () => {
            uE(), YX.e.set({
              worldPanelHud: null
            }), mE.stop(), pE.current = null
          }
        }), [EE, XE]), (0, uE.useLayoutEffect)((() => {
          const EE = pE.current;
          EE && (EE.sync(), dX("none" === mE ? null : EE.rect), YX.e.set({
            worldPanelHud: mE
          }))
        }), [mE, XE])
      }(cE, "touch" === ME ? "touchControls" : "none", XE), (0, uE.useEffect)((() => {
        XE || oE()
      }), [XE, oE]);
      const {
        picking: HE,
        setPicking: hE,
        hovered: jE,
        slotHandlers: {
          onPointerDown: zE,
          ...QE
        }
      } = pu((EE => {
        OE.n.DI("CodeEditorInsertText", {
          text: `[${EE.join(", ")}]`,
          focus: !IE
        }), (0, im.g)() && lE("hidden")
      })), SE = function() {
        const {
          allowed: EE,
          movesFly: mE
        } = (0, CE.k)("freeCamera"), XE = (0, uE.useRef)(mE), OE = (0, uE.useRef)(mE);
        return OE.current !== mE && (OE.current = mE, XE.current = mE), (0, uE.useEffect)((() => () => {
          XE.current && lu(!1)
        }), []), {
          allowed: EE,
          on: mE,
          toggle: () => {
            XE.current = !mE, lu(!mE)
          }
        }
      }(), iE = (0, eE.l)("hideCoordinates"), RE = (0, CE.k)("localPlayerAlive"), BE = !RE || JE;
      (0, uE.useEffect)((() => {
        RE || oE()
      }), [RE, oE]), (0, uE.useEffect)((() => {
        !BE && UE && XE || hE(!1)
      }), [BE, UE, XE, hE]);
      const fE = SE.on ? AE.o : AE.f,
        gE = HE ? AE.o : AE.f;
      return (0, KE.jsxs)("div", {
        className: "WorldPanel",
        children: [(0, KE.jsxs)("div", {
          className: "WorldPanelHeader",
          "data-panel-drag": !0,
          children: [(0, KE.jsx)("span", {
            className: "WorldPanelTitle",
            children: qE("codeEditorWorld:title")
          }), "touch" === ME && !TE && (0, KE.jsx)(AE.f, {
            className: "WorldPanelButton",
            onClick: oE,
            children: qE("codeEditorWorld:backToCode")
          }), !BE && SE.allowed && !IE && (0, KE.jsx)(sX.g, {
            tooltipInner: qE("codeEditorWorld:freeCameraTooltip"),
            hoverOnly: !0,
            children: (0, KE.jsx)(fE, {
              className: "WorldPanelButton",
              ariaPressed: SE.on,
              ariaLabel: qE("codeEditorWorld:freeCamera"),
              onClick: SE.toggle,
              children: (0, KE.jsx)(sE.d, {
                name: "video"
              })
            })
          }), !BE && UE && (0, KE.jsx)(sX.g, {
            tooltipInner: qE("codeEditorWorld:pickTooltip"),
            hoverOnly: !0,
            children: (0, KE.jsxs)(gE, {
              className: "WorldPanelButton",
              ariaPressed: HE,
              onClick: () => {
                oE(), hE(!HE)
              },
              children: [(0, KE.jsx)(sE.d, {
                name: "crosshairs"
              }), qE("codeEditorWorld:pick")]
            })
          })]
        }), !iE && (0, KE.jsx)(mu, {
          freeCamera: SE.on,
          picking: HE,
          hovered: jE
        }), (0, KE.jsxs)("div", {
          ref: cE,
          className: yE()("WorldPanelSlot", {
            TouchControl: "touch" === ME,
            Picking: HE
          }),
          onPointerDown: EE => {
            0 !== EE.button || BE || HE || PE(EE.pointerType), zE(EE)
          },
          ...QE,
          children: [!BE && !HE && (0, KE.jsx)("div", {
            className: "WorldPanelCrosshair",
            children: "+"
          }), !BE && "touch" !== ME && (0, KE.jsxs)("div", {
            className: "WorldPanelHint",
            children: [HE && qE(IE ? "codeEditorWorld:tapToPick" : "codeEditorWorld:clickToPick"), !HE && "none" === ME && !SE.on && qE(IE ? "codeEditorWorld:tapToPlay" : "codeEditorWorld:clickToPlay"), !HE && "none" === ME && SE.on && qE("codeEditorWorld:clickToFly"), "mouse" === ME && (0, KE.jsxs)(KE.Fragment, {
              children: [(0, KE.jsx)(kX.c, {
                noaAction: "OpenLobbyLeaderboard"
              }), qE("codeEditorWorld:backToCode")]
            })]
          }), BE && (0, KE.jsxs)("div", {
            className: "WorldPanelWaiting",
            children: [(0, KE.jsx)("span", {
              children: qE(RE ? "codeEditorWorld:gameWaiting" : "codeEditorWorld:died")
            }), (0, KE.jsx)(AE.f, {
              onClick: eX.k,
              children: qE("codeEditorWorld:toGame")
            })]
          })]
        })]
      })
    }
    var Du = XE(5044),
      qu = XE(4778),
      Cu = XE(42183),
      Iu = XE(42192);

    function cu(EE) {
      return "notStarted" === EE.verdict || "failed" === EE.verdict || "notRun" === EE.verdict
    }

    function Lu(EE, mE) {
      return "pending" === mE.verdict ? EE("codeEditorConsole:blockRunPending", {
        n: mE.id
      }) : "failed" === mE.verdict ? EE("codeEditorConsole:blockRunFailed", {
        n: mE.id
      }) : "notRun" === mE.verdict ? void 0 === mE.reason ? EE("codeEditorConsole:blockRunNotRun", {
        n: mE.id
      }) : EE("codeEditorConsole:blockRunNotRunBecause", {
        n: mE.id,
        reason: mE.reason
      }) : EE("codeEditorConsole:blockRunRan", {
        n: mE.id
      })
    }

    function Mu(EE, mE) {
      return "pending" === mE.verdict ? EE("codeEditorConsole:runPending", {
        n: mE.id
      }) : cu(mE) ? EE("failed" === mE.verdict ? "codeEditorConsole:runFailed" : "codeEditorConsole:runNotStarted", {
        n: mE.id
      }) : "unchanged" === mE.verdict ? EE("codeEditorConsole:runUnchanged", {
        n: mE.id
      }) : mE.callbacks.length > 0 ? EE("codeEditorConsole:runRunning", {
        n: mE.id,
        callbacks: mE.callbacks.join(", ")
      }) : EE("codeEditorConsole:runRunningNoCallbacks", {
        n: mE.id
      })
    }
    const eu = (0, uE.memo)((function(EE) {
      let {
        entry: mE,
        goToLine: XE
      } = EE;
      const {
        t: OE
      } = (0, bE.F)(), [pE, lE] = (0, uE.useState)(!1), UE = (0, Jm.l)(mE.kind), {
        location: DE
      } = mE;
      return (0, KE.jsxs)("div", {
        className: yE()("ConsoleRow", {
          ConsoleRowError: UE,
          ConsoleRowNotice: "notice" === mE.kind,
          ConsoleRowResult: "result" === mE.kind
        }),
        children: [(0, KE.jsxs)("div", {
          className: "ConsoleRowMain",
          children: [void 0 !== mE.callback && (0, KE.jsx)("span", {
            className: "ConsoleRowCallback",
            children: mE.callback
          }), (0, KE.jsx)("span", {
            className: "ConsoleRowText",
            children: UE ? (0, Cu.e)(mE.text, void 0, void 0 === mE.callback).text : mE.text
          }), mE.count > 1 && (0, KE.jsxs)("span", {
            className: "ConsoleRowCount",
            "aria-label": OE("codeEditorConsole:repeats", {
              count: mE.count
            }),
            children: ["\xd7", mE.count]
          }), DE && (0, KE.jsx)("button", {
            type: "button",
            className: "ConsoleRowLine",
            "aria-label": mE.codeBlock ? OE("codeEditorConsole:goToBlockLine", {
              line: DE.line
            }) : OE("codeEditorConsole:goToLine", {
              path: DE.path,
              line: DE.line
            }),
            onClick: () => {
              XE(DE)
            },
            children: mE.codeBlock ? OE("codeEditorConsole:blockLine", {
              line: DE.line
            }) : `${DE.path}:${DE.line}`
          }), UE && (0, KE.jsx)("button", {
            type: "button",
            className: "ConsoleRowDetails",
            "aria-expanded": pE,
            onClick: () => {
              lE(!pE)
            },
            children: OE(pE ? "codeEditorConsole:hideDetails" : "codeEditorConsole:showDetails")
          })]
        }), pE && (0, KE.jsx)("pre", {
          className: "ConsoleRowRaw",
          children: mE.text
        })]
      })
    }));

    function Au(EE) {
      var mE;
      let {
        state: XE,
        filter: OE,
        codeBlock: pE,
        goToLine: lE
      } = EE;
      const {
        t: UE
      } = (0, bE.F)(), DE = (0, uE.useRef)(null), qE = (0, uE.useRef)(!0), CE = (0, uE.useRef)(0);
      (0, uE.useLayoutEffect)((() => {
        const EE = DE.current;
        qE.current && (EE.scrollTop = EE.scrollHeight)
      }), [XE.entries, XE.runs, OE]), (0, uE.useEffect)((() => {
        const EE = DE.current,
          mE = new ResizeObserver((() => {
            qE.current && (EE.scrollTop = EE.scrollHeight)
          }));
        return mE.observe(EE), () => {
          mE.disconnect()
        }
      }), []);
      const IE = new Map;
      for (const uE of XE.entries) {
        if (!(0, Iu.b)(uE, OE)) continue;
        const EE = IE.get(uE.runId);
        EE ? EE.push(uE) : IE.set(uE.runId, [uE])
      }
      const cE = EE => (0, KE.jsx)(eu, {
        entry: EE,
        goToLine: lE
      }, EE.id);
      return (0, KE.jsx)("div", {
        className: "ConsoleListView",
        children: (0, KE.jsxs)("div", {
          ref: DE,
          className: "ConsoleList",
          onScroll: EE => {
            const mE = EE.currentTarget,
              XE = mE.scrollTop < CE.current;
            CE.current = mE.scrollTop, qE.current = mE.scrollHeight - mE.scrollTop - mE.clientHeight < 8 || qE.current && !XE
          },
          children: [(null !== (mE = IE.get(0)) && void 0 !== mE ? mE : []).map(cE), XE.runs.map((EE => {
            var mE;
            return (0, KE.jsxs)(uE.Fragment, {
              children: [(0, KE.jsx)("div", {
                className: yE()("ConsoleRunDivider", {
                  ConsoleRunFailed: cu(EE)
                }),
                children: pE ? Lu(UE, EE) : Mu(UE, EE)
              }), (null !== (mE = IE.get(EE.id)) && void 0 !== mE ? mE : []).map(cE)]
            }, EE.id)
          }))]
        })
      })
    }

    function Pu(EE) {
      let {
        store: mE,
        codeBlock: XE,
        run: OE,
        goToLine: pE
      } = EE;
      const {
        t: lE
      } = (0, bE.F)(), UE = (0, qu.e)(mE), [DE, qE] = (0, uE.useState)("all"), CE = 0 === UE.entries.length && 0 === UE.runs.length;
      return (0, KE.jsxs)("div", {
        className: "CodeEditorConsolePanel",
        "data-replay-redact": !0,
        children: [(0, KE.jsxs)("div", {
          className: "CodeEditorConsoleHeader",
          "data-panel-drag": !0,
          children: [(0, KE.jsx)("span", {
            className: "CodeEditorConsoleTitle",
            children: lE("codeEditorConsole:title")
          }), OE && (0, KE.jsx)(sX.g, {
            tooltipInner: lE(XE ? "codeEditorConsole:blockRunTooltip" : "codeEditorConsole:runTooltip"),
            hoverOnly: !0,
            children: (0, KE.jsxs)(AE.o, {
              className: "CodeEditorConsoleButton",
              onClick: OE,
              children: [(0, KE.jsx)(sE.d, {
                name: "play"
              }), lE("codeEditorConsole:run")]
            })
          }), (0, KE.jsx)(sX.g, {
            tooltipInner: lE("codeEditorConsole:clearTooltip"),
            hoverOnly: !0,
            children: (0, KE.jsx)(AE.f, {
              className: "CodeEditorConsoleButton",
              ariaLabel: lE("codeEditorConsole:clear"),
              onClick: () => {
                mE.clear()
              },
              children: (0, KE.jsx)(sE.d, {
                name: "trash-can"
              })
            })
          })]
        }), (0, KE.jsx)("div", {
          className: "CodeEditorConsoleFilters",
          children: (0, KE.jsx)(Du.c, {
            options: [{
              value: "all",
              label: lE("codeEditorConsole:filterAll")
            }, {
              value: "errors",
              label: lE("codeEditorConsole:filterErrors")
            }, {
              value: "logs",
              label: lE("codeEditorConsole:filterLogs")
            }],
            value: DE,
            onChange: qE,
            ariaLabel: lE("codeEditorConsole:filterLabel"),
            keepsFocus: !0
          })
        }), CE && (0, KE.jsx)("div", {
          className: "CodeEditorConsoleEmpty",
          children: lE(OE ? XE ? "codeEditorConsole:blockEmpty" : "codeEditorConsole:empty" : "codeEditorConsole:emptyViewOnly")
        }), !CE && (0, KE.jsx)(Au, {
          state: UE,
          filter: DE,
          codeBlock: XE,
          goToLine: pE
        })]
      })
    }
    var ou = XE(42198);

    function Ju(EE) {
      let {
        store: mE,
        codeBlock: XE,
        run: OE,
        goToLine: pE
      } = EE;
      const [lE, UE] = (0, jm.x)(jm.j), DE = null !== mE && lE, qE = (0, uE.useCallback)((() => {
        UE(!0), rm("console")
      }), [UE]), CE = (0, uE.useCallback)((() => {
        UE(!1)
      }), [UE]), IE = (0, uE.useCallback)((() => {
        lE ? CE() : qE()
      }), [lE, CE, qE]);
      (0, uE.useEffect)((() => {
        if (null !== mE) return function(EE, mE, XE) {
          var uE, OE;
          if (!mE) {
            let EE = 0;
            return ou.e.subscribeErrors((mE => {
              let {
                mine: uE,
                runId: OE
              } = mE;
              uE && OE !== EE && !(0, im.g)() && (EE = OE, XE())
            }))
          }
          let pE = null !== (uE = null === (OE = EE.getState().runs.at(-1)) || void 0 === OE ? void 0 : OE.id) && void 0 !== uE ? uE : 0;
          return EE.subscribe((() => {
            const mE = EE.getState().runs.at(-1);
            "failed" !== (null === mE || void 0 === mE ? void 0 : mE.verdict) || mE.id === pE || (0, im.g)() || (pE = mE.id, XE())
          }))
        }(mE, XE, qE)
      }), [mE, XE, qE]);
      const cE = (0, uE.useCallback)((EE => {
        let {
          path: mE,
          line: XE,
          column: uE
        } = EE;
        pE(mE, XE, void 0 === uE ? void 0 : uE - 1)
      }), [pE]);
      return {
        shown: DE,
        toggle: IE,
        close: CE,
        render: () => mE && (0, KE.jsx)(Pu, {
          store: mE,
          codeBlock: XE,
          run: OE,
          goToLine: cE
        })
      }
    }
    var Tu = XE(5584),
      yu = XE(3406),
      bu = XE(42215),
      Hu = XE(42203),
      hu = XE(42208);

    function ju(EE) {
      return EE.join(",")
    }
    const zu = {
      entries: [],
      runs: [],
      activity: null
    };
    class Qu {
      constructor() {
        this.state = zu, this.nextRunId = 1, this.merger = new Hu.c, this.listeners = new Set, this.getState = () => this.state, this.subscribe = EE => (this.listeners.add(EE), () => {
          this.listeners.delete(EE)
        }), this.clear = () => {
          this.merger.forgetRepeats();
          const EE = this.state.runs.at(-1);
          this.setState({
            ...this.state,
            entries: [],
            runs: this.state.runs.filter((mE => mE === EE || (0, Iu.e)(mE)))
          })
        }
      }
      startRun(EE) {
        this.merger.forgetRepeats();
        const mE = {
            id: this.nextRunId++,
            startedAt: EE,
            verdict: "pending",
            callbacks: [],
            mine: !0
          },
          XE = [...this.state.runs, mE],
          uE = XE.length > 50 ? XE[0].id : null;
        return this.setState({
          ...this.state,
          runs: null === uE ? XE : XE.slice(1),
          entries: null === uE ? this.state.entries : this.state.entries.filter((EE => EE.runId > uE))
        }), mE
      }
      settle(EE, mE) {
        const XE = this.state.runs.find((mE => {
          let {
            id: XE
          } = mE;
          return XE === EE
        }));
        XE && (0, Iu.e)(XE) && this.setState({
          ...this.state,
          runs: this.state.runs.map((EE => EE === XE ? {
            ...EE,
            ...mE
          } : EE))
        })
      }
      addLine(EE, mE, XE) {
        var uE, OE, pE;
        const lE = null === (uE = mE.codeBlock) || void 0 === uE ? void 0 : uE.line,
          UE = void 0 === lE ? mE : {
            ...mE,
            location: {
              path: bu.e,
              line: lE
            }
          },
          DE = null !== (OE = null === (pE = this.state.runs.at(-1)) || void 0 === pE ? void 0 : pE.id) && void 0 !== OE ? OE : 0,
          {
            entries: qE,
            runs: CE
          } = this.merger.add(this.state.entries, this.state.runs, UE, EE, DE, XE);
        this.setState({
          ...this.state,
          entries: qE,
          runs: CE
        })
      }
      setState(EE) {
        this.state = EE;
        for (const mE of this.listeners) mE()
      }
    }
    const Su = new class {
      constructor(EE) {
        this.deps = EE, this.blocks = new Map, this.leaveArmed = !1, EE.source.subscribeChat((EE => {
          this.addLine(EE)
        })), EE.source.subscribeRuns((EE => {
          this.settleRun(EE)
        }))
      }
      forBlock(EE) {
        return this.blockAt(EE)
      }
      startRun(EE) {
        const mE = this.blockAt(EE),
          XE = mE.startRun(this.deps.now());
        return this.deps.setTimeout((() => {
          mE.settle(XE.id, {
            verdict: "notRun"
          })
        }), ou.b), XE.id
      }
      blockAt(EE) {
        this.armLeave();
        const mE = ju(EE);
        let XE = this.blocks.get(mE);
        return XE || (XE = new Qu, this.blocks.set(mE, XE)), XE
      }
      armLeave() {
        this.leaveArmed || (this.leaveArmed = !0, this.deps.onNextLeave((() => {
          this.leaveArmed = !1, this.blocks.clear()
        })))
      }
      settleRun(EE) {
        var mE;
        null === (mE = this.blocks.get(ju(EE.pos))) || void 0 === mE || mE.settle(EE.runId, {
          verdict: EE.verdict,
          ..."notRun" === EE.verdict && null !== EE.reason ? {
            reason: EE.reason
          } : {}
        })
      }
      addLine(EE) {
        let {
          content: mE,
          worldCodeOutput: XE
        } = EE;
        var uE;
        null !== XE && void 0 !== XE && XE.codeBlock && (null === (uE = this.blocks.get(ju(XE.codeBlock.pos))) || void 0 === uE || uE.addLine((0, Tu.f)(mE), XE, this.deps.now()))
      }
    }({
      source: new hu.b,
      onNextLeave: yu.e,
      now: Date.now,
      setTimeout: (EE, mE) => {
        window.setTimeout(EE, mE)
      }
    });

    function iu(EE) {
      let {
        NI: mE,
        setWorld: XE,
        toggleWorld: uE,
        aiShown: OE,
        closeAi: pE
      } = EE;
      const {
        t: lE
      } = (0, bE.F)(), UE = OE ? "ai" : "hidden" !== mE ? "world" : "code", DE = [{
        value: "code",
        label: lE("codeEditorWorld:codePane")
      }, {
        value: "world",
        label: lE("codeEditorWorld:title")
      }];
      OE && DE.push({
        value: "ai",
        label: lE("codeEditorWorld:aiPane")
      });
      return (0, KE.jsx)("div", {
        className: "CodeEditorPaneSwitch",
        children: (0, KE.jsx)(Du.c, {
          options: DE,
          value: UE,
          onChange: EE => {
            "world" !== EE ? (OE && pE(), XE("hidden")) : "hidden" === mE ? uE() : pE()
          },
          ariaLabel: lE("codeEditorWorld:panes"),
          keepsFocus: !0
        })
      })
    }
    var su = XE(1623),
      Ru = XE(2895);

    function Bu(EE) {
      let {
        forceOpen: mE,
        children: XE
      } = EE;
      const {
        t: OE
      } = (0, bE.F)(), [pE, lE] = (0, uE.useState)(!1), UE = pE || mE, DE = (0, uE.useRef)(null), qE = (0, uE.useRef)(null), CE = (0, uE.useCallback)((() => {
        lE(!1)
      }), []);
      return (0, Ru.c)(DE, CE), PX(pE, CE), (0, su.q)("popup", qE, CE, UE), (0, KE.jsxs)("div", {
        ref: DE,
        className: "CodeEditorWindowsMenu",
        children: [(0, KE.jsx)(sX.g, {
          tooltipInner: OE("codeEditorPanels:windowsTooltip"),
          placement: "top",
          hideTooltip: UE,
          children: (0, KE.jsxs)(AE.E, {
            className: "CodeEditorButton",
            ariaExpanded: UE,
            onClick: () => {
              lE(!pE)
            },
            children: [OE("codeEditorPanels:windows"), (0, KE.jsx)(sE.d, {
              name: "caret-up",
              className: "CodeEditorWindowsCaret"
            })]
          })
        }), UE && (0, KE.jsx)(LE.e, {
          level: 3,
          surface: "raised",
          ref: qE,
          className: "CodeEditorWindowsList",
          children: XE
        })]
      })
    }
    const fu = (0, uE.forwardRef)((function(EE, mE) {
      let {
        id: XE,
        shown: uE,
        toggle: OE,
        className: pE
      } = EE;
      const {
        t: lE
      } = (0, bE.F)();
      return (0, KE.jsxs)("label", {
        ref: mE,
        className: yE()("CodeEditorWindowEntry", pE),
        "data-pad-focusable": !0,
        children: [(0, KE.jsx)(sE.d, {
          name: Bm[XE]
        }), (0, KE.jsx)("span", {
          className: "CodeEditorWindowName",
          children: lE(Rm[XE])
        }), (0, KE.jsx)(bm.c, {
          checked: uE,
          onChange: OE
        })]
      })
    }));
    var Ku = XE(38685),
      gu = XE(6520),
      Wu = XE(1394),
      xu = XE(1401),
      Nu = XE(38592),
      Fu = XE(38587);
    const wu = {
        request: aX.c,
        wanted: () => (0, xu.h)(Wu.f.stack())
      },
      Gu = {
        request: aX.d,
        wanted: () => null !== Wu.f.topDialog()
      };
    var vu = XE(1968),
      nu = XE(2394);

    function Vu() {
      return (0, vu.k)({
        byPlayer: !0
      }), !0
    }

    function Yu(EE, mE) {
      const XE = (0, uE.useRef)(mE);
      XE.current = mE, (0, uE.useEffect)((() => {
        if (!EE) return;
        const mE = EE => {
          (0, AX.isTextEntry)(EE.target) && !(0, nu.d)(EE) && (0, oE.s)(EE.code) && (EE.stopPropagation(), EE.preventDefault(), function(EE) {
            const mE = XE => {
              XE.code === EE && ("keyup" === XE.type ? (window.removeEventListener("keydown", mE, !0), window.removeEventListener("keyup", mE, !0)) : XE.repeat && XE.stopPropagation())
            };
            window.addEventListener("keydown", mE, !0), window.addEventListener("keyup", mE, !0)
          }(EE.code), XE.current())
        };
        window.addEventListener("keydown", mE, !0);
        const uE = (0, eX.d)(Vu);
        return () => {
          window.removeEventListener("keydown", mE, !0), uE()
        }
      }), [EE])
    }
    var ku = XE(42220),
      ru = XE(2018),
      Zu = XE(4241);
    const du = (0, uE.lazy)((() => Promise.all([XE.e(355), XE.e(352), XE.e(354), XE.e(351), XE.e(117), XE.e(353), XE.e(132), XE.e(159), XE.e(350)]).then((() => XE(53982))))),
      au = (0, uE.lazy)((() => Promise.all([XE.e(112), XE.e(114), XE.e(115), XE.e(113), XE.e(357)]).then((() => XE(54160))))),
      tu = (0, uE.lazy)((() => Promise.all([XE.e(355), XE.e(354), XE.e(117), XE.e(114), XE.e(115), XE.e(113), XE.e(353), XE.e(132), XE.e(124)]).then((() => XE(54163)))));

    function EO(EE) {
      return UE.gameBridge.query("worldCodeAiChunk", EE)
    }

    function mO() {
      return UE.gameBridge.query("worldCodeAiGameState", null)
    }

    function XO(EE) {
      const {
        gsUrl: mE,
        gameNameWithVariation: XE,
        lobbyName: uE
      } = Dm();
      return (0, cE.postJsonWithMetricsCookiesAndJsonResponse)(`${mE}/code/get-lobby-code`, IE.Xb["get-lobby-code"].toBuffer({
        gameNameWithVariation: XE,
        lobbyName: uE,
        path: EE
      }), {
        retries: 1
      })
    }

    function uO(EE) {
      void 0 !== EE && (0, ru.reportAnalyticsClick)({
        id: "code_editor.open",
        value: EE
      })
    }
    let OO = !1;
    const pO = [],
      lO = {
        message: "You do not have permission to view the code.",
        type: "warning"
      },
      UO = (0, uE.memo)((function(EE) {
        var mE, XE, TE, fE;
        let {
          show: NE,
          onOpen: wE,
          onClose: GE,
          isLobbyCode: VE
        } = EE;
        const YE = (0, uE.useRef)(""),
          [kE, rE] = (0, uE.useState)(null),
          ZE = (0, uE.useRef)(VE),
          [Em, mm] = (0, uE.useState)({
            message: null,
            type: null
          }),
          [Xm, um] = (0, uE.useState)(""),
          Om = Em.message ? Em : {
            message: Xm,
            type: "warning"
          },
          [pm, Um] = (0, uE.useState)(!0),
          [Cm, Im] = (0, jm.x)(jm.p),
          [cm, Lm] = (0, jm.x)(jm.d),
          [Mm, Jm] = (0, uE.useState)(!1),
          [Tm, ym] = (0, uE.useState)(!1),
          bm = (0, uE.useRef)(null),
          Hm = (0, uE.useRef)(!1);
        (0, uE.useEffect)((() => {
          var EE;
          Tm && Hm.current && (Hm.current = !1, null === (EE = bm.current) || void 0 === EE || EE.focus())
        }), [Tm]);
        const hm = (0, Ku.f)(),
          zm = (0, uE.useRef)(null),
          Qm = (0, uE.useRef)(null);
        (0, uE.useEffect)((() => {
          NE && (zm.current = null)
        }), [NE]);
        const {
          worldPanelHud: Sm
        } = (0, YX.m)(["worldPanelHud"]), Rm = (0, Wu.j)(), Bm = EE => {
          !NE || "AI" === EE && VE || (VE || (zm.current = EE), CX.current = !0)
        };
        (0, pE.c)("OpenReportMenu", (() => {
          Bm("AI")
        })), (0, pE.c)("OpenStoreFromCodeEditor", (() => {
          Bm("store")
        })), (0, uE.useEffect)((() => {
          const EE = zm.current,
            mE = (0, xu.u)(Rm);
          null === EE || "AI" === EE && ("makeReport" === mE || "makeDiscordReport" === mE) || "store" === EE && Rm.some((EE => "page" === EE.kind)) || (zm.current = null, Rm.every((EE => "pause" === EE.kind)) ? OE.n.DI("EditCodeBlock", {
            pos: kE,
            canChangePos: ZE.current
          }) : (0, BX.A)())
        }), [Rm, kE]);
        const fm = (0, uE.useRef)(!1);
        (0, uE.useEffect)((() => {
          VE && ((0, xu.l)(Rm, lE.o.WORLD_CODE) ? NE ? fm.current && (fm.current = !1, Qm.current = tX.current, OE.n.DI("EditLobbyCode", {
            pos: kE
          })) : fm.current = !0 : fm.current && (fm.current = !1, (0, BX.A)()))
        }), [Rm, NE, VE, kE]), (0, uE.useEffect)((() => {
          if (NE) return () => {
            Qm.current = null
          }
        }), [NE]);
        const [Km, gm] = function() {
          const [EE, mE] = (0, uE.useState)(OO);
          return (0, pE.c)("CodeEditorAiHelperShown", (EE => {
            mE(EE)
          })), [EE, (0, uE.useCallback)((EE => {
            OO = EE, OE.n.DI("CodeEditorAiHelperShown", EE)
          }), [])]
        }(), [Wm, xm] = (0, uE.useState)(null), [Nm, Fm] = (0, uE.useState)([]), [wm, Gm] = (0, uE.useState)(0), [nm, Vm] = (0, uE.useState)(0), [Ym, km] = (0, uE.useState)(""), Zm = (0, uE.useRef)(null), [dm, am] = (0, uE.useState)(VE ? ku.e : null), tm = VE || null !== kE, EX = (0, eE.l)("canEditCode"), mX = (0, eE.l)("canUseDevCreativeItems"), XX = (0, RX.j)("welcome"), uX = (0, RX.j)("docsOverview"), OX = uX ? "docsOverview" : "welcome", pX = null !== uX && void 0 !== uX ? uX : XX, lX = !!EX && ("docsButton" === pX || "hideDocsButton" === pX), UX = (0, RX.j)("aiHelperOverview"), DX = UX ? "aiHelperOverview" : "welcome", qX = null !== UX && void 0 !== UX ? UX : XX, CX = (0, uE.useRef)(!1), IX = (0, uE.useRef)(!1), cX = (0, uE.useRef)(null), [LX, MX] = (0, uE.useState)(""), [AX, PX] = (0, uE.useState)(!1), [oX, JX] = (0, uE.useState)(null), TX = (0, CE.k)("connectedGame"), yX = VE && EX && "classic" === TX.gameNameWithVariation && !(0, HE.y)(TX.lobbyName), [hX, jX] = (0, uE.useState)(null), [zX, QX] = (0, uE.useState)({
          [hE.i]: ""
        }), [SX, KX] = (0, uE.useState)(void 0), gX = `${TX.gameNameWithVariation}/${TX.lobbyName}`;
        (0, uE.useEffect)((() => {
          KX(void 0)
        }), [gX]);
        const [WX, xX] = (0, uE.useState)({
          assets: {},
          revision: 0
        }), FX = (0, uE.useRef)(WX), wX = (0, uE.useCallback)((EE => {
          var mE;
          EE.revision < FX.current.revision || (FX.current = EE, xX(EE), um(EE.startupError ? `Schematics could not load: ${EE.startupError}` : ""), null === (mE = cu.current) || void 0 === mE || mE.onLobbyFilesChanged({
            ...Ou.current,
            ...(0, FE.k)(EE.assets)
          }))
        }), []), [GX, vX] = (0, uE.useState)(hE.i), [nX, kX] = (0, uE.useState)(null), [rX, ZX] = (0, uE.useState)(null), dX = (0, uE.useRef)(!1), aX = (0, uE.useRef)(null), tX = (0, uE.useRef)(GX);
        tX.current = GX;
        const Eu = (0, uE.useRef)(nX);
        Eu.current = nX;
        const mu = nX ? null : oX,
          Xu = mu && !mu.engineLocked ? mu.worldCodeEngine : null,
          uu = (0, uE.useRef)(rX);
        uu.current = rX;
        const Ou = (0, uE.useRef)(zX);
        Ou.current = zX;
        const pu = (0, uE.useRef)(null),
          lu = (0, uE.useRef)(null),
          [Du, qu] = (0, uE.useState)(!1),
          Cu = (0, aE.n)(),
          Iu = (0, uE.useRef)([]),
          cu = (0, uE.useRef)(null),
          Lu = (0, uE.useRef)(null),
          Mu = (0, uE.useRef)(null);

        function eu(EE) {
          mm(EE), clearTimeout(cX.current), cX.current = setTimeout((() => {
            mm({
              message: null,
              type: null
            })
          }), 3e3)
        }
        const Au = (0, uE.useCallback)((function() {
            let EE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            dX.current && aX.current && (UE.gameBridge.send("sendCodeCollab", {
              qE: jE.c.Leave,
              CE: (0, jE.w)(aX.current),
              jC: !!EE || null
            }), dX.current = !1, aX.current = null), jX(null)
          }), []),
          Pu = (0, uE.useCallback)((EE => {
            const mE = {
              kind: "lobby",
              path: EE
            };
            aX.current = mE, vX(EE), YE.current = "", UE.gameBridge.send("sendCodeCollab", {
              qE: jE.c.Join,
              CE: (0, jE.w)(mE)
            }), dX.current = !0
          }), []),
          Tu = (0, uE.useCallback)((EE => {
            var mE;
            const XE = null === (mE = Lu.current) || void 0 === mE ? void 0 : mE.collabState;
            return XE && "lobby" === XE.docKey.kind && XE.docKey.path === EE && tX.current === EE ? Promise.resolve({
              doc: XE.doc,
              version: XE.version,
              clientID: XE.clientID,
              docKey: XE.docKey,
              httpConfig: XE.httpConfig
            }) : new Promise(((mE, XE) => {
              const uE = setTimeout((() => {
                  Iu.current = Iu.current.filter((EE => EE !== OE)), XE(new Error(`Timed out joining ${EE}`))
                }), 15e3),
                OE = XE => {
                  "lobby" === XE.docKey.kind && XE.docKey.path === EE && (clearTimeout(uE), Iu.current = Iu.current.filter((EE => EE !== OE)), mE(XE))
                };
              Iu.current.push(OE), tX.current !== EE ? (Au(!0), Pu(EE)) : dX.current || Pu(EE)
            }))
          }), [Pu, Au]),
          yu = (0, uE.useCallback)((async function(EE, mE) {
            let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1e4;
            const uE = Date.now();
            let OE = EE in Ou.current;
            for (; OE !== mE;) {
              if (Date.now() - uE > XE) throw new Error(`Timed out waiting for lobby path ${EE} present=${mE}`);
              await (0, tE.N)(50), OE = EE in Ou.current
            }
          }), []),
          Hu = (0, uE.useCallback)((EE => {
            const mE = Ou.current,
              XE = hE.i in mE && hE.m in mE;
            if (!(0, zE.j)(EE) || XE) {
              if (tX.current === EE) {
                var uE;
                const OE = XE && (0, zE.j)(EE) ? EE === hE.i ? hE.m : hE.i : null !== (uE = (0, zE.c)(mE)) && void 0 !== uE ? uE : hE.i;
                lu.current = {
                  fromPath: EE,
                  toPath: OE
                }, vX(OE)
              }
              UE.gameBridge.send("sendCodeCollab", {
                qE: jE.c.DeleteFile,
                CE: (0, jE.w)({
                  kind: "lobby",
                  path: tX.current
                }),
                zC: EE
              })
            }
          }), []),
          hu = (0, uE.useCallback)((EE => {
            Qm.current = null, kX(null), ZX(null), !VE || EE === tX.current && dX.current || (Au(!0), Pu(EE))
          }), [VE, Au, Pu]),
          ju = (0, uE.useCallback)(((EE, mE) => {
            const XE = xE.h[EE],
              uE = XE && mE in XE.files ? mE : "index.ts";
            if (EE !== Eu.current || uE !== uu.current) {
              var OE;
              if (EE !== Eu.current) null === (OE = cu.current) || void 0 === OE || OE.stopContinuousSync(), Au(!0);
              kX(EE), ZX(uE)
            }
          }), [Au]),
          zu = (0, uE.useCallback)((EE => {
            var mE;
            const XE = tX.current,
              uE = Ou.current[XE],
              OE = dX.current && !Eu.current && XE in EE && void 0 !== uE ? {
                ...EE,
                [XE]: uE
              } : EE;
            QX(OE);
            const pE = pu.current;
            if (pE && pE in EE) pu.current = null, pE !== tX.current && hu(pE);
            else if (!(tX.current in EE) && dX.current && !Eu.current) {
              var lE;
              hu(null !== (lE = (0, zE.c)(EE)) && void 0 !== lE ? lE : hE.i)
            }
            null === (mE = cu.current) || void 0 === mE || mE.onLobbyFilesChanged({
              ...OE,
              ...(0, FE.k)(FX.current.assets)
            })
          }), [hu]),
          Qu = (0, uE.useCallback)((() => XO(tX.current).then((async EE => {
            if (!dX.current || !EE.files) return null;
            zu(EE.files);
            const mE = await qm({
              action: "state"
            });
            return wX(mE), {
              ...EE.files,
              ...(0, FE.k)(mE.assets)
            }
          })).catch((EE => (console.error("[CodeCollab] Failed to fetch lobby files via HTTP", EE), eu({
            message: "Could not refresh the file list",
            type: "warning"
          }), null)))), [zu, wX]),
          su = () => {
            GE()
          },
          Ru = NE && (0, Zu.k)(Rm);
        Yu(Ru, su), (0, uE.useEffect)((() => {
          if (um(""), !NE || !VE) return;
          let EE = !1;
          return FX.current = {
            assets: {},
            revision: 0
          }, xX(FX.current), qm({
            action: "state"
          }).then((mE => {
            EE || wX(mE)
          })).catch((mE => {
            console.error("Could not load project schematics", mE), EE || um("Could not load schematics. Reopen the Code Editor to retry.")
          })), () => {
            EE = !0
          }
        }), [NE, VE, wX]);
        const vu = (0, uE.useCallback)((function() {
            let EE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            aX.current && ("lobby" === aX.current.kind && ou.e.startRun(), UE.gameBridge.send("sendCodeCollab", {
              qE: jE.c.Submit,
              CE: (0, jE.w)(aX.current),
              ...EE ? {
                ME: "keepOpen"
              } : {}
            }))
          }), []),
          nu = function() {
            let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
            "exportButton" === XX && ((0, BX.f)("exportButton"), CX.current = !0), (0, DE.j)(EE), IX.current = !0, su()
          },
          ru = (0, uE.useCallback)((() => {
            if (!aX.current || "lobby" !== aX.current.kind) return;
            const EE = LX.trim();
            (0, QE.y)(EE) ? (UE.gameBridge.send("sendCodeCollab", {
              qE: jE.c.ReloadAsVariation,
              CE: (0, jE.w)(aX.current),
              ME: EE
            }), PX(!1)) : eu({
              message: "Variation must be 1-32 characters: A-Z, a-z, 0-9, _, -",
              type: "warning"
            })
          }), [LX]),
          UO = (0, uE.useCallback)((EE => {
            UE.gameBridge.send("sendCodeCollab", {
              qE: jE.c.SetEngine,
              CE: (0, jE.w)({
                kind: "lobby",
                path: tX.current
              }),
              ME: EE
            })
          }), []),
          DO = (0, uE.useCallback)((EE => {
            if (!Eu.current && EX && (ZE.current || VE)) {
              if (VE) {
                var mE;
                const XE = (0, zE.p)(Ou.current, tX.current),
                  uE = (0, SE.j)(EE, XE);
                return YE.current = uE, QX((EE => ({
                  ...EE,
                  [tX.current]: uE
                }))), void(null === (mE = cu.current) || void 0 === mE || mE.onDocTextChanged(tX.current, uE))
              }
              YE.current = EE, km(EE)
            }
          }), [EX, VE]);
        (0, pE.c)("EditLobbyCode", (EE => {
          var mE;
          let {
            pos: XE,
            source: uE
          } = EE;
          PE.featureFlags.canSeePlayerWrittenText && VE && (Au(), rE(XE), YE.current = "", QX({
            [hE.i]: ""
          }), JX(null), vX(hE.i), kX(null), ZX(null), pu.current = null, lu.current = null, null === (mE = cu.current) || void 0 === mE || mE.stopContinuousSync(), (0, xu.l)(Wu.f.stack(), lE.o.WORLD_CODE) || wE(), uO(uE), Pu(hE.i))
        })), (0, pE.c)("EditCodeBlock", (EE => {
          let {
            pos: mE,
            canChangePos: XE,
            source: uE
          } = EE;
          if (PE.featureFlags.canSeePlayerWrittenText && !VE)
            if (Au(), null !== mE && (mE = [...mE]), rE(mE), ZE.current = XE, null !== mE) {
              var OE;
              YE.current = "", km(""), wE(), "codeEditor" === (null === (OE = Wu.f.topDialog()) || void 0 === OE ? void 0 : OE.menu) && uO(uE);
              const EE = {
                  kind: "codeBlock",
                  pos: mE
                },
                pE = (0, jE.w)(EE);
              Zm.current !== pE && (Zm.current = pE, Fm([]), Vm(wm)), am((0, ku.b)(pE, [mE[0], mE[1], mE[2]], !!XE)), aX.current = EE, UE.gameBridge.send("sendCodeCollab", {
                qE: jE.c.Join,
                CE: (0, jE.w)(EE)
              }), dX.current = !0
            } else NE && GE()
        })), (0, pE.c)("codeCollabRejoin", (EE => {
          const mE = aX.current ? (0, jE.w)(aX.current) : null;
          mE && EE.docKey === mE && (YE.current = EE.doc, VE || km(EE.doc), jX((mE => mE ? {
            ...mE,
            doc: EE.doc,
            version: EE.version,
            clientID: (0, WE.f)()
          } : mE)))
        })), (0, pE.c)("codeCollab", (EE => {
          var mE;
          const XE = aX.current ? (0, jE.w)(aX.current) : null;
          if (EE.type === jE.g.LobbyFilesChanged && VE) {
            if ("string" !== typeof EE.files) return void Qu();
            try {
              zu(JSON.parse(EE.files))
            } catch (DE) {
              console.error("[CodeCollab] Failed to parse lobby files", DE), Qu()
            }
            return
          }
          if (EE.type === jE.g.EngineSettings && VE) return void JX(Am(EE.engineSettings));
          const uE = EE.type === jE.g.Joined ? (0, jE.l)(EE.docKey) : null,
            pE = VE && "lobby" === (null === (mE = aX.current) || void 0 === mE ? void 0 : mE.kind) && (0, zE.j)(aX.current.path) && "lobby" === (null === uE || void 0 === uE ? void 0 : uE.kind) && (0, zE.j)(uE.path);
          if (!XE || EE.docKey === XE || pE)
            if (EE.type !== jE.g.ForceClose) {
              if (NE)
                if (EE.type === jE.g.Joined) {
                  var lE;
                  const qE = JSON.parse(EE.peers),
                    CE = EE.existingCursors ? JSON.parse(EE.existingCursors) : [],
                    LE = (0, WE.f)(),
                    ME = Dm(),
                    {
                      gsUrl: eE,
                      gameNameWithVariation: AE,
                      lobbyName: PE
                    } = ME,
                    oE = null !== (lE = (0, jE.l)(EE.docKey)) && void 0 !== lE ? lE : aX.current;
                  oE && (aX.current = oE, "lobby" === oE.kind && (vX(oE.path), tX.current = oE.path));
                  const JE = oE || (VE ? {
                    kind: "lobby",
                    path: tX.current
                  } : {
                    kind: "codeBlock",
                    pos: kE
                  });

                  function TE(mE) {
                    var XE, uE;
                    if (mE.schematicId && KX(mE.schematicId), !dX.current) return;
                    const OE = null !== (XE = mE.code) && void 0 !== XE ? XE : "",
                      pE = null !== (uE = mE.collabVersion) && void 0 !== uE ? uE : 0;
                    YE.current = OE, VE || km(OE), VE && mE.files ? QX(mE.files) : VE && QX((EE => ({
                      ...EE,
                      [tX.current]: OE
                    })));
                    const lE = {
                      doc: OE,
                      version: pE,
                      clientID: LE,
                      docKey: JE,
                      peers: qE,
                      editorCount: EE.editorCount,
                      existingCursors: CE,
                      httpConfig: ME
                    };
                    if (jX(lE), "lobby" === JE.kind) {
                      var UE;
                      const EE = {
                        doc: OE,
                        version: pE,
                        clientID: LE,
                        docKey: JE,
                        httpConfig: ME
                      };
                      for (const mE of [...Iu.current]) mE(EE);
                      null === (UE = cu.current) || void 0 === UE || UE.startWhenReady()
                    }
                    mE.canSeeCode ? (clearTimeout(cX.current), mm({
                      message: null,
                      type: null
                    })) : function(EE) {
                      clearTimeout(cX.current), mm(EE)
                    }(lO);
                    const DE = Qm.current;
                    Qm.current = null, VE && DE && mE.files && DE in mE.files && DE !== tX.current && hu(DE)
                  }
                  VE ? XO(tX.current).then(TE).catch((EE => {
                    console.error("[CodeCollab] Failed to fetch lobby code via HTTP", EE), Au()
                  })) : (0, cE.postJsonWithMetricsCookiesAndJsonResponse)(`${eE}/code/get-code-block`, IE.Xb["get-code-block"].toBuffer({
                    gameNameWithVariation: AE,
                    lobbyName: PE,
                    pos: kE
                  }), {
                    retries: 1
                  }).then(TE).catch((EE => {
                    console.error("[CodeCollab] Failed to fetch code block via HTTP", EE), Au()
                  }))
                } else if (EE.type === jE.g.Presence) {
                if (!XE) return;
                const yE = JSON.parse(EE.peers);
                jX((mE => mE ? {
                  ...mE,
                  peers: yE,
                  editorCount: EE.editorCount
                } : mE))
              }
            } else {
              var UE;
              if (!XE) return;
              NE && VE && "keptOpen" === EE.updates && OE.n.DI("CodeEditorKeepEdits");
              const bE = aX.current;
              dX.current = !1, aX.current = null, jX(null);
              if (!VE || "close" === EE.updates) return (0, gu.h)(), void(NE && GE());
              if (!NE) return;
              const HE = Ou.current,
                QE = lu.current;
              lu.current = null;
              const SE = "lobby" === (null === bE || void 0 === bE ? void 0 : bE.kind) && bE.path === (null === QE || void 0 === QE ? void 0 : QE.fromPath),
                iE = QE && (SE || QE.toPath in HE || (0, zE.j)(QE.toPath)) ? QE.toPath : tX.current in HE ? tX.current : null !== (UE = (0, zE.c)(HE)) && void 0 !== UE ? UE : hE.i;
              Pu(iE)
            }
        })), (0, pE.c)("WorldLinkedSchematic", (EE => {
          KX(EE)
        })), (0, pE.c)("refetchCode", (() => {
          PE.featureFlags.canSeePlayerWrittenText && NE && dX.current && (EX || (Au(), VE ? OE.n.DI("EditLobbyCode", {
            pos: kE
          }) : OE.n.DI("EditCodeBlock", {
            pos: kE,
            canChangePos: ZE.current
          })))
        }));
        const qO = (0, uE.useCallback)((() => {
            NE && (Jm(!1), window.open("/docs", "_blank", "popup=yes,width=1200,height=800"))
          }), [NE]),
          CO = (0, uE.useCallback)((() => {
            Jm(!1)
          }), []);
        (0, uE.useEffect)((() => {
          NE && EX && ("docsButton" === pX && Mm ? (0, BX.f)("docsButton") : pX && BX.i.includes(pX) && !Mm && (Jm(!0), gm(!1)))
        }), [NE, EX, pX, Mm, gm]);
        const IO = (0, uE.useCallback)((() => {
          gm(!1)
        }), [gm]);
        (0, uE.useEffect)((() => {
          NE && EX && tm && ("aiHelperButton" === qX && Km ? (0, BX.f)("aiHelperButton") : qX && BX.b.includes(qX) && !Km && (gm(!0), Jm(!1)))
        }), [NE, EX, tm, qX, Km, gm]), (0, uE.useEffect)((() => {
          if (!Ru || !EX) return;
          const EE = VE ? "worldCode" : "codeBlock";
          return (0, BX.D)(EE, !0), () => {
            (0, BX.D)(EE, !1)
          }
        }), [Ru, EX, VE]), (0, uE.useEffect)((() => {
          if (NE) return () => {
            CX.current ? CX.current = !1 : (0, BX.A)()
          }
        }), [NE]), (0, uE.useEffect)((() => {
          (0, BX.F)("exportButton", !!mX)
        }), [mX]);
        const {
          t: cO
        } = (0, bE.F)(), LO = !Km && wm > nm, MO = LO ? AE.P : AE.E, eO = (0, uE.useCallback)(((EE, mE, XE) => {
          OE.n.DI("CodeEditorGoToLine", {
            path: EE,
            line: mE,
            column: XE
          }), VE && hu(EE)
        }), [VE, hu]), AO = (0, uE.useMemo)((() => VE ? ou.e : kE && Su.forBlock(kE)), [VE, kE]), PO = (0, uE.useCallback)((() => {
          const EE = aX.current;
          "codeBlock" === (null === EE || void 0 === EE ? void 0 : EE.kind) ? OE.n.DI("codeCollabRun", {
            docKey: (0, jE.w)(EE),
            runId: Su.startRun(EE.pos)
          }): vu(!0)
        }), [vu]), oO = !!EX && (VE || !!ZE.current), JO = Ju({
          store: AO,
          codeBlock: !VE,
          run: oO ? PO : null,
          goToLine: eO
        }), TO = (0, uE.useCallback)((EE => {
          Mu.current = EE
        }), []), yO = function(EE, mE) {
          const [XE, OE] = (0, uE.useState)(null);
          return (0, uE.useEffect)((() => {
            if (!mE) return void OE(null);
            let XE = !1;
            return dE(EE).then((EE => {
              XE || OE(EE)
            }), (EE => {
              console.error("[CodeEditor] could not collect the imported plugins", EE), XE || OE(null)
            })), () => {
              XE = !0
            }
          }), [EE, mE]), XE
        }(zX, NE);
        (0, uE.useEffect)((() => {
          yO && nX && !yO.includes(nX) && (kX(null), ZX(null), VE && !dX.current && Pu(tX.current))
        }), [nX, yO, VE, Pu]), Lu.current = {
          collabState: hX,
          ensureJoinedPath: Tu,
          waitForLobbyPath: yu,
          pullLobbyFiles: Qu,
          t: cO,
          canEditCode: !!EX
        }, cu.current || (cu.current = new lm({
          getLobbyFiles: () => ({
            ...Ou.current,
            ...(0, FE.k)(FX.current.assets)
          }),
          deleteSchematic: async EE => {
            const mE = await qm({
              action: "remove",
              path: EE,
              expectedRevision: FX.current.revision
            });
            wX(mE)
          },
          getActivePath: () => tX.current,
          getCollabSnapshot: () => {
            var EE;
            if (Eu.current) return null;
            const mE = null === (EE = Lu.current) || void 0 === EE ? void 0 : EE.collabState;
            return mE ? {
              doc: mE.doc,
              version: mE.version,
              clientID: mE.clientID,
              docKey: mE.docKey,
              httpConfig: mE.httpConfig
            } : null
          },
          replaceActiveDoc: (EE, mE) => {
            var XE, uE;
            return null !== (XE = null === (uE = Mu.current) || void 0 === uE ? void 0 : uE.call(Mu, EE, mE)) && void 0 !== XE && XE
          },
          ensureJoined: EE => Lu.current.ensureJoinedPath(EE),
          createFile: (EE, mE) => {
            !1 !== (null === mE || void 0 === mE ? void 0 : mE.focus) && (pu.current = EE), UE.gameBridge.send("sendCodeCollab", {
              qE: jE.c.CreateFile,
              CE: (0, jE.w)({
                kind: "lobby",
                path: tX.current
              }),
              zC: EE
            })
          },
          renameFile: (EE, mE) => {
            const XE = (0, jE.w)({
              kind: "lobby",
              path: tX.current
            });
            tX.current === EE && (lu.current = {
              fromPath: EE,
              toPath: mE
            }, vX(mE)), UE.gameBridge.send("sendCodeCollab", {
              qE: jE.c.RenameFile,
              CE: XE,
              zC: EE,
              QC: mE
            })
          },
          deleteFile: EE => {
            Hu(EE)
          },
          waitForLobbyPath: (EE, mE, XE) => Lu.current.waitForLobbyPath(EE, mE, XE),
          pullLobbyFiles: () => Lu.current.pullLobbyFiles(),
          setMessage: (EE, mE) => {
            eu({
              message: EE,
              type: mE
            })
          },
          onUnlinked: () => {
            qu(!1)
          },
          t: EE => Lu.current.t(EE),
          canEditCode: () => Lu.current.canEditCode,
          getStorageKey: () => {
            const {
              gameNameWithVariation: EE,
              lobbyName: mE
            } = UE.gameBridge.latest("connectedGame");
            return (0, aE.d)(EE, mE)
          }
        }));
        const bO = (0, uE.useCallback)((async EE => {
            const mE = cu.current;
            if (!mE) return !1;
            try {
              return await mE.writeLobbyFiles(EE)
            } catch (XE) {
              return console.error("World Code AI: couldn't write the change", XE), !1
            }
          }), []),
          HO = (0, uE.useCallback)((async EE => {
            var mE, XE;
            const uE = null === (mE = EE.find((EE => EE.path === bu.e))) || void 0 === mE ? void 0 : mE.text,
              OE = aX.current;
            return void 0 !== uE && "codeBlock" === (null === OE || void 0 === OE ? void 0 : OE.kind) && (!(null === (XE = Mu.current) || void 0 === XE || !XE.call(Mu, (0, jE.w)(OE), uE)) && (YE.current = uE, km(uE), !0))
          }), []),
          hO = (0, uE.useCallback)((async () => {
            try {
              var EE, mE;
              const XE = await XO(hE.i);
              return !1 === XE.canSeeCode ? null : null !== (EE = XE.files) && void 0 !== EE ? EE : {
                [hE.i]: null !== (mE = XE.code) && void 0 !== mE ? mE : ""
              }
            } catch (XE) {
              return console.error("World Code AI: couldn't read World Code for a code block", XE), null
            }
          }), []),
          jO = (0, uE.useMemo)((() => ({
            [bu.e]: Ym
          })), [Ym]),
          zO = (0, uE.useCallback)(((EE, mE) => {
            OE.n.DI("CodeEditorGoToLine", {
              path: bu.e,
              line: mE
            })
          }), []);
        (0, uE.useEffect)((() => {
          Km && NE && Vm(wm)
        }), [Km, NE, wm]);
        const QO = (0, uE.useCallback)((() => {
            var EE, mE;
            vu();
            const XE = (0, PE.isTouchscreen)() ? "open World Code again" : `press ${null!==(EE=null===(mE=oE.v.OpenCodeEditor)||void 0===mE?void 0:mE[0])&&void 0!==EE?EE:"F8"}`,
              uE = VE ? `\ud83e\udd16 Try out your change, then ${XE} to tell the AI Helper how it went.` : "\ud83e\udd16 Click the code block to try your change, then open it again to tell the AI Helper how it went.";
            OE.n.DI("chat", {
              content: [{
                str: uE,
                style: {
                  color: iE.r.cyanUiText
                }
              }]
            })
          }), [vu, VE]),
          SO = (0, uE.useCallback)((EE => {
            const mE = kE,
              XE = ZE.current;
            VE || !mE || UE.gameBridge.lookup("codeBlockClickable", mE) ? (0, gu.k)(EE, {
              submit: () => {
                vu(), OE.n.DI("chat", {
                  content: [{
                    str: "\ud83e\udd16 Testing your change. The AI Helper comes back in a moment.",
                    style: {
                      color: iE.r.cyanUiText
                    }
                  }]
                }), !VE && mE && setTimeout((() => {
                  UE.gameBridge.send("clickCodeBlock", mE)
                }), 1e3)
              },
              reopen: () => {
                (0, eX.v)() || (VE ? OE.n.DI("EditLobbyCode", {
                  pos: mE
                }) : OE.n.DI("EditCodeBlock", {
                  pos: mE,
                  canChangePos: XE
                }))
              }
            }) : QO()
          }), [vu, VE, kE, QO]),
          iO = (0, uE.useCallback)((() => {
            gm(!1)
          }), [gm]),
          sO = (0, uE.useRef)(su);
        sO.current = su;
        const RO = (0, uE.useCallback)((function(EE) {
            let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            OE.n.DI("WorldCodeAiDraft", {
              text: EE,
              send: mE
            }), OE.n.DI("EditLobbyCode", {
              pos: kE
            })
          }), [kE]),
          BO = (0, uE.useCallback)((EE => {
            EE.codeBlock && !VE && sO.current(), EE.codeBlock ? OE.n.DI("EditCodeBlock", {
              pos: [...EE.pos],
              canChangePos: EE.canChangePos
            }) : OE.n.DI("EditLobbyCode", {
              pos: kE
            })
          }), [kE, VE]);
        (0, pE.c)("WorldCodeAiDraft", (EE => {
          VE && (xm(EE), gm(!0))
        }));
        const fO = !!EX && !!pX && BX.i.includes(pX),
          KO = !!EX && !!qX && BX.b.includes(qX);
        (0, uE.useEffect)((() => {
          NE && Km && tm && !fO && Jm(!1)
        }), [NE, Km, tm, fO]);
        const gO = (0, uE.useCallback)((() => {
            gm(!1), Jm(!1)
          }), [gm]),
          {
            NI: WO,
            setWorld: xO,
            toggleWorld: NO
          } = function(EE) {
            let {
              showAi: mE,
              showDocs: XE,
              showChat: OE,
              showConsole: pE,
              hideOtherRightPanels: lE
            } = EE;
            const [UE, DE] = (0, uE.useState)("hidden"), qE = (0, uE.useRef)(null), CE = (0, uE.useCallback)((() => {
              qE.current = null, DE((EE => "hidden" === EE ? EE : (0, im.g)() ? "hidden" : "shown"))
            }), []);
            (0, uE.useEffect)((() => {
              (mE || XE) && CE()
            }), [mE, XE, CE]), (0, uE.useEffect)((() => {
              OE && CE()
            }), [OE, CE]), (0, uE.useEffect)((() => {
              pE && CE()
            }), [pE, CE]);
            const IE = "hidden" !== UE && (0, im.g)();
            (0, uE.useLayoutEffect)((() => {
              if (IE) {
                const EE = document.activeElement;
                EE instanceof HTMLElement && EE.closest(".cm-content") && (qE.current = EE, EE.blur())
              } else {
                var EE;
                null === (EE = qE.current) || void 0 === EE || EE.focus(), qE.current = null
              }
            }), [IE]);
            const cE = (0, uE.useCallback)((() => {
              "hidden" === UE ? (DE("shown"), (0, im.g)() && lE()) : DE("hidden")
            }), [UE, lE]);
            return {
              NI: UE,
              setWorld: DE,
              toggleWorld: cE
            }
          }({
            showAi: Km,
            showDocs: Mm,
            showChat: Tm,
            showConsole: JO.shown,
            hideOtherRightPanels: gO
          }),
          FO = (0, uE.useCallback)((() => {
            xO("hidden")
          }), [xO]),
          wO = (0, uE.useCallback)((() => {
            ym(!1)
          }), []),
          GO = Km && null !== dm && tm,
          vO = (0, uE.useCallback)((() => {
            xm(null)
          }), []),
          [nO, VO] = (0, uE.useState)(null);
        (0, pE.c)("WorldCodeAiSelection", (EE => {
          NE && (VO(EE), gm(!0), Jm(!1))
        }));
        const YO = (0, uE.useCallback)((() => {
          VO(null)
        }), []);
        (0, uE.useEffect)((() => ou.e.subscribeErrors((EE => {
          let {
            text: mE
          } = EE;
          (VE || null !== Zm.current) && (Fm((EE => [...EE, mE].slice(-10))), Gm((EE => EE + 1)), (0, gu.f)(mE))
        }))), [VE]), (0, uE.useEffect)((() => {
          if (!NE || !VE || !Cu) return;
          let EE = !1;
          return (async (mE, XE) => {
            const uE = await (null === (mE = cu.current) || void 0 === mE ? void 0 : mE.tryRestoreHandle());
            !EE && uE && (qu(!0), null === (XE = cu.current) || void 0 === XE || XE.startWhenReady())
          })(), () => {
            EE = !0
          }
        }), [NE, VE, Cu]), (0, uE.useEffect)((() => {
          var EE;
          NE || (null === (EE = cu.current) || void 0 === EE || EE.stopContinuousSync(), Au(!1), IX.current && (IX.current = !1, (0, qE.d)()))
        }), [NE, Au]);
        const kO = (0, uE.useCallback)((async () => {
            if (Cu && cu.current) try {
              if (!await cu.current.linkFolder()) return;
              qu(!0), await cu.current.startWhenReady()
            } catch (EE) {
              console.error("[WorldCodeDirectorySync] Link failed", EE), eu({
                message: cO("codeEditor:directorySyncError"),
                type: "warning"
              })
            }
          }), [Cu, cO]),
          rO = (0, uE.useCallback)((async () => {
            cu.current && await cu.current.unlinkFolder()
          }), []),
          ZO = (0, uE.useCallback)((() => {
            Cu ? Du ? rO() : kO() : BE.NotificationProvider.showAlertPopup({
              title: "codeEditor:directorySyncUnsupported",
              subtitle: "codeEditor:directorySyncUnsupportedBody",
              confirmText: "general:ok",
              middleScreenPopupContainerClassName: vE.d
            })
          }), [Cu, Du, kO, rO]),
          dO = {
            chat: Tm && hm,
            console: JO.shown,
            worldView: "hidden" !== WO,
            docs: Mm,
            ai: GO
          },
          aO = bX(sm.filter((EE => dO[EE]))),
          tO = EE => aO.includes(EE),
          Ep = tO("worldView") && !(VE && null !== (0, xu.J)(Rm)),
          mp = EE => dO[EE] && !tO(EE),
          Xp = (EE, mE) => () => {
            mp(EE) ? rm(EE) : mE()
          },
          Op = fO && mp("docs") ? "docs" : KO && mp("ai") && "ai";
        (0, uE.useEffect)((() => {
          Op && rm(Op)
        }), [Op]);
        const pp = (0, KE.jsx)(Uu, {
            shown: WO,
            inView: Ep,
            setShown: xO,
            canInsertCode: !!EX && !nX,
            unlock: VE ? wu : Gu
          }),
          lp = (0, KE.jsx)(uE.Suspense, {
            fallback: (0, KE.jsx)("div", {
              className: "DocsPanel",
              children: (0, KE.jsx)(JE.b, {})
            }),
            children: (0, KE.jsx)(au, {
              popOutDocs: qO,
              hideDocs: CO,
              tutorialEnabled: !!EX
            })
          }),
          Up = GO && (0, KE.jsx)(uE.Suspense, {
            fallback: (0, KE.jsx)("div", {
              className: "CodeEditorPanelLoading",
              children: (0, KE.jsx)(JE.b, {})
            }),
            children: (0, KE.jsx)(tu, {
              target: dm,
              chatKey: `${TX.gameNameWithVariation}/${TX.lobbyName}/aiHelper`,
              historyKey: `${TX.gameNameWithVariation}/${TX.lobbyName}/${dm.key}`,
              schematicId: SX,
              files: dm.codeBlock ? jO : zX,
              activePath: dm.codeBlock ? bu.e : GX,
              canEdit: !!EX && (dm.codeBlock ? !!ZE.current : !nX),
              isLoaded: null !== hX,
              errors: Nm,
              errorCount: wm,
              applyFiles: dm.codeBlock ? HO : bO,
              submit: QO,
              testRun: SO,
              close: iO,
              goToLine: dm.codeBlock ? zO : eO,
              openWorldCode: dm.codeBlock ? RO : void 0,
              readWorldCode: dm.codeBlock ? hO : void 0,
              viewChunk: EO,
              viewGameState: mO,
              openTarget: EX ? BO : void 0,
              draft: Wm,
              onDraftUsed: vO,
              selection: nO,
              onSelectionUsed: YO
            }, dm.key)
          }),
          Dp = VE && "hidden" !== WO,
          qp = {
            CodeEditorLight: Cm,
            WorldShown: Ep,
            WorldTouchControl: "touchControls" === Sm
          },
          Cp = (0, KE.jsxs)(KE.Fragment, {
            children: [(0, KE.jsx)(sX.g, {
              tooltipInner: cO(mX ? "codeEditor:exportTooltip" : "codeEditor:exportOwnerOnly"),
              delayShow: mX ? void 0 : 0,
              hideTooltip: "exportButton" === XX,
              children: (0, KE.jsx)(RX.f, {
                tutorial: "welcome",
                step: "exportButton",
                text: cO("codeEditor:tutorialExport"),
                enabled: !!EX,
                children: (0, KE.jsx)(AE.o, {
                  className: "CodeEditorButton",
                  disabled: !mX,
                  onClick: () => {
                    nu()
                  },
                  padDestructive: !0,
                  children: cO("codeEditor:exportWorld")
                })
              })
            }), mX && Date.now() < Date.UTC(2027, 0, 1) && (0, KE.jsx)(NX, {
              onExport: nu
            }), (0, KE.jsx)(iu, {
              NI: WO,
              setWorld: xO,
              toggleWorld: NO,
              aiShown: GO,
              closeAi: iO
            })]
          }),
          Ip = EX && (0, KE.jsx)(sX.g, {
            tooltipInner: cO("codeEditor:helpTooltip"),
            hideTooltip: "helpButton" === XX,
            children: (0, KE.jsx)(RX.f, {
              tutorial: "welcome",
              step: "helpButton",
              text: cO("codeEditor:tutorialHelpButton"),
              placement: "bottom",
              children: (0, KE.jsx)(AE.f, {
                className: "CodeEditorHelpButton",
                ariaLabel: cO("codeEditor:helpTooltip"),
                onClick: () => {
                  (0, BX.f)("helpButton"), BE.NotificationProvider.showCustomPopup({
                    body: EE => (0, KE.jsx)(fX, {
                      close: EE
                    }),
                    unlockPointerKey: "codeEditorTutorials",
                    middleScreenPopupContainerClassName: vE.d
                  })
                },
                children: (0, KE.jsx)("div", {
                  className: "CodeEditorHelpButtonInner",
                  children: (0, KE.jsx)(sE.d, {
                    name: "circle-question"
                  })
                })
              })
            })
          }),
          cp = (0, KE.jsxs)(KE.Fragment, {
            children: [(0, KE.jsx)(RX.b, {
              tutorial: "welcome",
              step: "codeBlockIntro",
              text: cO("codeEditor:tutorialCodeBlockIntro"),
              enabled: !!EX && !VE
            }), (0, KE.jsx)(RX.b, {
              tutorial: "welcome",
              step: "worldCodeIntro",
              text: (0, KE.jsxs)(KE.Fragment, {
                children: [(0, KE.jsx)("p", {
                  children: cO("codeEditor:tutorialWorldCodeWelcome")
                }), (0, KE.jsxs)("ul", {
                  className: "TutorialStepList",
                  children: [(0, KE.jsx)("li", {
                    children: cO("codeEditor:tutorialWorldCodeUseSetUp")
                  }), (0, KE.jsx)("li", {
                    children: cO("codeEditor:tutorialWorldCodeUseReact")
                  }), (0, KE.jsx)("li", {
                    children: cO("codeEditor:tutorialWorldCodeUseRun")
                  })]
                })]
              }),
              enabled: !!EX && VE
            }), (0, KE.jsx)(gE, {
              peers: null !== (mE = null === hX || void 0 === hX ? void 0 : hX.peers) && void 0 !== mE ? mE : []
            }), (0, KE.jsxs)("div", {
              className: yE()("CodeEditorMainArea", {
                WorldCovers: Ep && "expanded" === WO,
                WorldCoversWhenNarrow: Ep && "shown" === WO
              }),
              children: [(0, KE.jsxs)(HX, {
                panels: {
                  chat: dO.chat && {
                    content: (0, KE.jsx)(VX, {
                      inputRef: bm
                    }),
                    close: wO
                  },
                  console: dO.console && {
                    content: JO.render(),
                    close: JO.close
                  },
                  worldView: dO.worldView && {
                    content: pp,
                    close: FO
                  },
                  docs: dO.docs && {
                    content: lp,
                    close: fO ? void 0 : CO
                  },
                  ai: dO.ai && {
                    content: Up,
                    close: KO ? void 0 : iO
                  }
                },
                worldExpanded: "expanded" === WO,
                children: [VE && (0, KE.jsx)(nE, {
                  schematics: WX.assets,
                  onManageSchematic: EE => {
                    EX && BE.NotificationProvider.showCustomPopup({
                      body: mE => (0, KE.jsx)(em, {
                        initialPath: EE,
                        onChanged: wX,
                        onClose: mE
                      }),
                      unlockPointerKey: "worldCodeSchematics",
                      middleScreenPopupContainerClassName: vE.d
                    })
                  },
                  files: zX,
                  activePath: GX,
                  canEdit: !!EX,
                  directoryLinked: Du,
                  pluginNames: null !== yO && void 0 !== yO ? yO : pO,
                  activePluginName: nX,
                  activePluginFile: rX,
                  onSelect: hu,
                  onSelectPlugin: ju,
                  onToggleDirectorySync: ZO,
                  onCreate: EE => {
                    pu.current = EE, UE.gameBridge.send("sendCodeCollab", {
                      qE: jE.c.CreateFile,
                      CE: (0, jE.w)({
                        kind: "lobby",
                        path: tX.current
                      }),
                      zC: EE
                    })
                  },
                  onRename: (EE, mE) => {
                    tX.current === EE && (lu.current = {
                      fromPath: EE,
                      toPath: mE
                    }, vX(mE)), UE.gameBridge.send("sendCodeCollab", {
                      qE: jE.c.RenameFile,
                      CE: (0, jE.w)({
                        kind: "lobby",
                        path: tX.current
                      }),
                      zC: EE,
                      QC: mE
                    })
                  },
                  onRenameFolder: (EE, mE) => {
                    const [XE] = (0, zE.m)([tX.current], EE, mE);
                    XE && (lu.current = {
                      fromPath: XE[0],
                      toPath: XE[1]
                    }, vX(XE[1])), UE.gameBridge.send("sendCodeCollab", {
                      qE: jE.c.RenameFolder,
                      CE: (0, jE.w)({
                        kind: "lobby",
                        path: tX.current
                      }),
                      zC: EE,
                      QC: mE
                    })
                  },
                  onDelete: Hu
                }), (0, KE.jsx)(uE.Suspense, {
                  fallback: (0, KE.jsx)("div", {
                    className: "CodeEditorContent",
                    children: (0, KE.jsx)(JE.b, {})
                  }),
                  children: (0, KE.jsx)(du, {
                    isLobbyCode: VE,
                    code: hX ? hX.doc : YE.current,
                    files: VE ? zX : void 0,
                    activePath: VE ? GX : void 0,
                    pluginName: nX,
                    pluginFile: rX,
                    pluginSource: nX && rX ? null === (XE = xE.h[nX]) || void 0 === XE ? void 0 : XE.files[rX] : void 0,
                    onChange: DO,
                    canEditCode: EX,
                    setTemporaryMessage: eu,
                    onEscape: Vu,
                    showTooltips: pm,
                    lightMode: Cm,
                    collabState: hX,
                    setActiveDocReplacer: TO,
                    showAiHints: tm && cm,
                    canAiChangeCode: oO,
                    consoleStore: AO,
                    onRemoteDocChange: EE => {
                      var mE;
                      (YE.current = EE, VE) ? (QX((mE => ({
                        ...mE,
                        [tX.current]: EE
                      }))), null === (mE = cu.current) || void 0 === mE || mE.onDocTextChanged(tX.current, EE)) : km(EE)
                    }
                  })
                })]
              }), (0, KE.jsx)("div", {
                className: yE()("CodeEditorMessage", {
                  CodeEditorMessageHidden: !Om.message,
                  CodeEditorMessageSuccess: "success" === Om.type
                }),
                children: Om.message && (0, KE.jsx)(LE.e, {
                  level: 2,
                  className: "CodeEditorMessageText",
                  children: Om.message
                })
              })]
            }), !VE && EX && ZE.current && (0, KE.jsx)(Pm, {
              length: Ym.length
            }), VE && EX && !nX && (0, KE.jsx)(Pm, {
              length: null !== (TE = null === (fE = zX[GX]) || void 0 === fE ? void 0 : fE.length) && void 0 !== TE ? TE : 0,
              worldCodeOtherFilesLength: (0, zE.p)(zX, GX)
            }), (null === mu || void 0 === mu ? void 0 : mu.fallback) && (0, KE.jsx)(om, {
              fallback: mu.fallback,
              onGoToLine: eO
            }), (0, KE.jsxs)("div", {
              className: "CodeEditorButtons",
              "data-pad-hint-bar-avoid": !0,
              children: [(0, KE.jsx)(sX.g, {
                tooltipInner: cO(Cm ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                placement: "top",
                children: (0, KE.jsx)(AE.f, {
                  className: "CodeEditorButton CodeEditorThemeButton",
                  ariaLabel: cO(Cm ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                  onClick: () => {
                    Im(!Cm)
                  },
                  children: (0, KE.jsx)(sE.d, {
                    name: Cm ? "moon" : "sun-bright"
                  })
                })
              }), (0, KE.jsx)(sX.g, {
                tooltipInner: cO(Dp ? "codeEditorWorld:submitCodeTooltip" : "codeEditor:submitCodeTooltip"),
                placement: "top",
                children: (0, KE.jsx)(AE.o, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    vu(Dp), Dp && rm("worldView")
                  },
                  padDefaultFocus: !0,
                  children: cO("codeEditor:submitCode")
                })
              }), (0, KE.jsxs)(Bu, {
                forceOpen: lX,
                children: [(0, KE.jsx)(RX.f, {
                  tutorial: OX,
                  step: Mm ? "hideDocsButton" : "docsButton",
                  text: cO(Mm ? "codeEditor:tutorialHideDocs" : "codeEditor:tutorialDocs"),
                  enabled: !!EX,
                  placement: "top",
                  waitForClick: !0,
                  onPrevious: Mm && "welcome" === OX ? CO : void 0,
                  children: (0, KE.jsx)(fu, {
                    id: "docs",
                    shown: tO("docs"),
                    toggle: Xp("docs", (() => {
                      (0, BX.f)(Mm ? "hideDocsButton" : "docsButton"), Jm(!Mm), gm(!1)
                    }))
                  })
                }), hm && (0, KE.jsx)(fu, {
                  id: "chat",
                  shown: tO("chat"),
                  toggle: Xp("chat", (() => {
                    Hm.current = !Tm, ym(!Tm)
                  }))
                }), AO && (0, KE.jsx)(fu, {
                  id: "console",
                  shown: tO("console"),
                  toggle: Xp("console", JO.toggle)
                }), (0, KE.jsx)(fu, {
                  id: "worldView",
                  className: "CodeEditorWorldEntry",
                  shown: Ep,
                  toggle: Xp("worldView", NO)
                })]
              }), tm && (0, KE.jsx)(RX.f, {
                tutorial: DX,
                step: Km ? "hideAiHelperButton" : "aiHelperButton",
                text: cO(Km ? "codeEditorAiTutorial:hideAiHelperButton" : "welcome" === DX ? "codeEditorAiTutorial:welcomeAiHelperButton" : "codeEditorAiTutorial:aiHelperButton"),
                enabled: !!EX,
                placement: "top",
                waitForClick: !0,
                onPrevious: Km && "welcome" === DX ? IO : void 0,
                children: (0, KE.jsx)(MO, {
                  className: "CodeEditorButton",
                  onClick: Xp("ai", (() => {
                    (0, BX.f)(Km ? "hideAiHelperButton" : "aiHelperButton"), gm(!Km), Jm(!1)
                  })),
                  children: Km && !mp("ai") ? "Hide AI Helper" : LO ? "Fix error with AI" : "AI Helper"
                })
              }), (0, KE.jsx)(sX.g, {
                tooltipInner: cO("codeEditor:formatCodeTooltip"),
                placement: "top",
                children: (0, KE.jsx)(AE.f, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    OE.n.DI("FormatCode")
                  },
                  children: cO("codeEditor:formatCode")
                })
              }), (0, KE.jsx)(sX.g, {
                tooltipInner: cO("codeEditor:copyCodeTooltip"),
                placement: "top",
                children: (0, KE.jsx)(AE.f, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    navigator.clipboard.writeText(YE.current).then((() => {
                      eu({
                        message: "Successfully copied code to clipboard",
                        type: "success"
                      })
                    })).catch((() => {
                      eu({
                        message: "Failed to copy code to clipboard",
                        type: "warning"
                      })
                    }))
                  },
                  children: cO("codeEditor:copyCode")
                })
              }), (0, KE.jsx)(sX.g, {
                tooltipInner: cO(pm ? "codeEditor:hideTooltipsTooltip" : "codeEditor:showTooltipsTooltip"),
                placement: "top",
                children: (0, KE.jsx)(AE.f, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    Um(!pm)
                  },
                  children: cO(pm ? "codeEditor:hideTooltips" : "codeEditor:showTooltips")
                })
              }), !VE && (0, KE.jsx)(sX.g, {
                tooltipInner: cO("codeEditor:worldCodeTooltip"),
                placement: "top",
                hideTooltip: "worldCodeButton" === XX,
                children: (0, KE.jsx)(RX.f, {
                  tutorial: "welcome",
                  step: "worldCodeButton",
                  text: cO("codeEditor:tutorialWorldCodeButton"),
                  enabled: !!EX,
                  placement: "top",
                  waitForClick: !0,
                  children: (0, KE.jsx)(AE.E, {
                    className: "CodeEditorButton",
                    onClick: () => {
                      "worldCodeButton" === XX && ((0, BX.f)("worldCodeButton"), CX.current = !0), OE.n.DI("EditLobbyCode", {
                        pos: kE
                      })
                    },
                    children: cO("codeEditor:worldCode")
                  })
                })
              }), (VE || Xu || tm) && (0, KE.jsx)(sX.g, {
                tooltipInner: cO("codeEditor:moreOptionsTooltip"),
                placement: "top",
                children: (0, KE.jsx)(AE.f, {
                  className: "CodeEditorButton CodeEditorMoreButton",
                  onClick: () => {
                    PX(!0)
                  },
                  children: (0, KE.jsx)(sE.d, {
                    name: "ellipsis"
                  })
                })
              })]
            }), AX && (0, KE.jsx)(RE.d, {
              middleScreenPopupContainerClassName: "CodeEditorMoreOptionsPopup",
              close: () => {
                PX(!1)
              },
              body: (0, KE.jsx)(iX, {
                engine: Xu,
                onSetEngine: UO,
                aiHints: tm ? {
                  shown: cm,
                  setShown: Lm
                } : null,
                isWorldCode: VE,
                variation: yX ? {
                  name: LX,
                  setName: MX,
                  reload: ru
                } : null
              })
            })]
          });
        return VE ? NE && (0, KE.jsxs)(Nu.b, {
          className: yE()("CodeEditorBg", qp),
          bleed: !0,
          "data-taps-while-playing": "",
          children: [(0, KE.jsx)(Fu.c, {
            children: (0, KE.jsxs)("div", {
              className: "CodeEditorBarControls",
              children: [Cp, Ip]
            })
          }), cp]
        }) : (0, KE.jsxs)(ME.b, {
          className: yE()("CodeEditorBg", qp),
          close: su,
          escDoesExit: !1,
          show: NE,
          togglePointerLock: !1,
          tapsWhilePlaying: !0,
          globallyUniqueKey: "CodeBlockEditor",
          children: [(0, KE.jsx)("div", {
            className: "CodeEditorTitle",
            children: "Code Block"
          }), (0, KE.jsxs)("div", {
            className: "CodeEditorTopBar",
            children: [(0, KE.jsx)("div", {
              className: "CodeEditorTopLeft",
              children: Cp
            }), (0, KE.jsxs)("div", {
              className: "CodeEditorTopRight",
              children: [Ip, (0, KE.jsx)(sX.g, {
                tooltipInner: cO("codeEditor:closeTooltip"),
                children: (0, KE.jsx)("div", {
                  className: "CodeEditorCloseButtonClickZone",
                  onClick: () => {
                    su()
                  },
                  children: (0, KE.jsx)(AE.l, {
                    className: "CodeEditorCloseButton"
                  })
                })
              })]
            })]
          }), cp]
        })
      }))
  },
  42173: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => IE,
      g: () => CE
    });
    var uE = XE(86),
      OE = XE(1392),
      pE = XE.n(OE),
      lE = XE(1991),
      UE = XE(1412);
    const DE = 200,
      qE = 160;

    function CE() {
      return window.matchMedia("(max-width: 900px)").matches
    }

    function IE(EE) {
      let {
        side: mE,
        defaultSize: XE,
        covers: OE,
        onClose: CE,
        className: IE,
        children: cE
      } = EE;
      const LE = (0, uE.useRef)(null),
        [ME, eE] = (0, uE.useState)(null),
        [AE, PE] = (0, uE.useState)(XE);
      AE !== XE && (PE(XE), eE(null));
      const oE = (0, uE.useRef)(null),
        JE = "top" === mE || "bottom" === mE,
        TE = EE => JE ? EE.clientY : EE.clientX,
        yE = () => {
          oE.current = null
        };
      return (0, UE.jsxs)("div", {
        ref: LE,
        className: pE()("ResizableSidePanel", mE && `ResizableSidePanel-${mE}`, IE, {
          Covers: "always" === OE,
          CoversWhenNarrow: "narrow" === OE,
          Dragged: null !== ME
        }),
        style: {
          [JE ? "height" : "width"]: null !== ME && void 0 !== ME ? ME : XE
        },
        children: [cE, mE && (0, UE.jsx)("div", {
          className: "ResizableSidePanelHandle",
          role: "separator",
          "aria-orientation": JE ? "horizontal" : "vertical",
          onPointerDown: EE => {
            if (0 !== EE.button) return;
            EE.preventDefault();
            const mE = LE.current,
              XE = Array.from(mE.parentElement.children).reduce(((EE, XE) => {
                const uE = getComputedStyle(XE);
                if (XE === mE || "0" === uE.flexGrow) return EE;
                const OE = JE ? uE.minHeight : uE.minWidth,
                  pE = parseFloat(OE);
                "auto" === OE || OE.endsWith("px") || console.warn(`ResizableSidePanel: a neighbour's minimum ${OE} isn't a length, so it may be squeezed`);
                const lE = Math.max(qE, pE || 0);
                return EE + Math.max(0, (EE => JE ? EE.clientHeight : EE.clientWidth)(XE) - lE)
              }), 0),
              uE = JE ? mE.offsetHeight : mE.offsetWidth,
              OE = Math.min(DE, uE),
              pE = Math.max(OE, uE + XE);
            oE.current = {
              start: TE(EE),
              startSize: uE,
              minSize: OE,
              maxSize: pE
            }, EE.currentTarget.setPointerCapture(EE.pointerId)
          },
          onPointerMove: EE => {
            const XE = oE.current;
            if (!XE) return;
            const uE = "right" === mE || "bottom" === mE ? XE.start - TE(EE) : TE(EE) - XE.start;
            eE(Math.min(XE.maxSize, Math.max(XE.minSize, XE.startSize + uE)))
          },
          onPointerUp: yE,
          onPointerCancel: yE,
          onLostPointerCapture: yE
        }), CE && (0, UE.jsx)(lE.l, {
          className: "ResizableSidePanelClose",
          onClick: CE
        })]
      })
    }
  },
  42183: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => OE
    });
    var uE = XE(42089);

    function OE(EE, mE) {
      var XE;
      const uE = pE(EE, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]),
        OE = null === (XE = /^([\w$.]+) (?:needs|couldn't|didn't|isn't a function)/.exec(uE)) || void 0 === XE ? void 0 : XE[1],
        lE = OE && void 0 !== mE ? function(EE, mE) {
          const XE = mE.replace(/[$.]/g, "\\$&"),
            uE = new RegExp(`(^|[^\\w$.])${XE}\\s*\\(`),
            OE = EE.split("\n").flatMap(((EE, mE) => uE.test(EE) ? [mE + 1] : []));
          return 1 === OE.length ? OE[0] : void 0
        }(mE, OE) : void 0;
      return lE ? {
        text: pE(EE, !1),
        line: lE
      } : {
        text: uE
      }
    }

    function pE(EE, mE) {
      const XE = EE.replace(uE.k, ""),
        [OE, ...pE] = XE.split("\n"),
        {
          when: lE,
          rest: UE
        } = function(EE) {
          const mE = /^Error in world code init:\s*/.exec(EE);
          if (mE) return {
            when: "when your world started",
            rest: EE.slice(mE[0].length)
          };
          const XE = /^World code (?:error|could not start):\s*/.exec(EE);
          if (XE) return {
            when: "",
            rest: EE.slice(XE[0].length)
          };
          const uE = /^World code (\w+):\s*/.exec(EE);
          return uE ? {
            when: `in ${uE[1]}`,
            rest: EE.slice(uE[0].length)
          } : {
            when: "",
            rest: EE
          }
        }(OE.trim()),
        DE = lE && mE ? ` ${lE}` : "",
        qE = /(?:ApiError:\s*)?(\w+) didn't work/.exec(UE);
      if (qE) {
        var CE, IE, cE, LE, ME;
        const EE = /^Invalid argument #(\d+)(?:\s*\(([^)]*)\))?:?\s*(.*)$/.exec(null !== (CE = null === (IE = pE[0]) || void 0 === IE ? void 0 : IE.trim()) && void 0 !== CE ? CE : ""),
          mE = null === (cE = /^Expected(?: type)?:?\s*(.*)$/.exec(null !== (LE = null === (ME = pE[1]) || void 0 === ME ? void 0 : ME.trim()) && void 0 !== LE ? LE : "")) || void 0 === cE ? void 0 : cE[1],
          XE = mE ? function(EE) {
            const mE = EE.split(/\s+or\s+/)[0].trim();
            return /^(a|an|the)\s/i.test(mE) || !/^[a-z]/i.test(mE) ? mE : `${/^[aeiou]/i.test(mE)?"an":"a"} ${mE}`
          }(mE) : void 0;
        return XE && null !== EE && void 0 !== EE && EE[3] ? `api.${qE[1]} needs ${XE}, but it got ${EE[3]}${DE}.` : EE ? `api.${qE[1]} couldn't use its ${eE=Number(EE[1]),1===eE?"first":2===eE?"second":3===eE?"third":4===eE?"fourth":`#${eE}`} argument${DE}.${XE?` It needs ${XE}.`:""}` : `api.${qE[1]} didn't work${DE}.`
      }
      var eE;
      const AE = /TypeError:\s*(?:(.+?) is )?not a function/.exec(UE);
      if (AE) return AE[1] ? `${AE[1]} isn't a function${DE}. Check its name is spelt exactly right.` : `Your code called something that isn't a function${DE}. Check each name it calls is spelt exactly right.`;
      const PE = /ReferenceError:\s*'?([^'\s]+)'? is not defined/.exec(UE);
      if (PE) return `${PE[1]} isn't defined${DE}. Check the spelling, or create it before using it.`;
      const oE = /TypeError:\s*[Cc]annot read propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(reading '([^']+)'\))?/.exec(UE);
      if (oE) {
        var JE;
        const EE = null !== (JE = oE[1]) && void 0 !== JE ? JE : oE[3];
        return `Your code tried to read${EE?` .${EE}`:" something"} from ${oE[2]}${DE}: a value it expected wasn't there.`
      }
      const TE = /TypeError:\s*[Cc]annot set propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(setting '([^']+)'\))?/.exec(UE);
      if (TE) {
        var yE;
        const EE = null !== (yE = TE[1]) && void 0 !== yE ? yE : TE[3];
        return `Your code tried to set ${EE?`.${EE}`:"something"} on ${TE[2]}${DE}: a value it expected wasn't there.`
      }
      const bE = /TypeError:\s*[Cc]annot create property '([^']+)' on (number|string|boolean|bigint) '(.*)'/.exec(UE);
      if (bE) {
        const [, EE, mE, XE] = bE, {
          thing: uE,
          kind: OE
        } = function(EE, mE) {
          return "string" === EE ? {
            thing: `the text "${mE}"`,
            kind: "text"
          } : "boolean" === EE ? {
            thing: `the value ${mE}`,
            kind: "true or false"
          } : {
            thing: `the number ${mE}`,
            kind: "a number"
          }
        }(mE, XE);
        return `Your code tried to give ${uE} a .${EE}${DE}, but ${OE} can't hold anything.`
      }
      return /RangeError:\s*Maximum call stack size exceeded|InternalError:\s*stack overflow/.test(UE) ? `A function kept calling itself and never stopped${DE}.` : `Your code hit an error${DE}: ${UE.replace(/^\w*Error:\s*/,"")}`
    }
  },
  42146: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => DE,
      g: () => UE,
      k: () => lE
    });
    var uE = XE(42149),
      OE = XE(42152),
      pE = XE(1412);
    const lE = new uE.e("aiHelperMistralSafetyCheck"),
      UE = new OE.d((() => {
        lE.set(!0)
      }), {
        title: "aiHelperSafetyCheck:title",
        confirmText: "aiHelperSafetyCheck:turnOn",
        notice: async () => {
          const {
            WorldCodeAiMistralNotice: EE
          } = await XE.e(180).then((() => XE(10022)));
          return (0, pE.jsx)(EE, {})
        },
        optOut: {
          cancelText: "aiHelperSafetyCheck:noThanks",
          decline: () => {
            lE.set(!1)
          }
        }
      });
    async function DE() {
      return null !== await lE.refresh() ? lE.get() : null === lE.getPlayer() ? (console.warn("AI Helper: the safety check was asked about while no login was settled"), null) : (await UE.ask(), lE.get())
    }
  },
  42152: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => OE
    });
    var uE = XE(42118);
    class OE {
      constructor(EE, mE) {
        this.accept = EE, this.popup = mE, this.isAsking = !1, this.closePopup = null
      }
      async ask() {
        if (this.isAsking) return !1;
        this.isAsking = !0;
        try {
          var EE, mE;
          const [{
            NotificationProvider: pE
          }, lE] = await Promise.all([Promise.resolve().then((() => XE(1850))), this.popup.notice()]), UE = pE.showPromptPopup({
            title: this.popup.title,
            subtitle: lE,
            confirmText: this.popup.confirmText,
            cancelText: null !== (EE = null === (mE = this.popup.optOut) || void 0 === mE ? void 0 : mE.cancelText) && void 0 !== EE ? EE : "general:cancel",
            tone: void 0 === this.popup.optOut ? "default" : "neutral",
            disablePressBackgroundToClose: void 0 !== this.popup.optOut,
            middleScreenPopupContainerClassName: uE.d
          });
          this.closePopup = UE.tearDownNotification;
          const DE = await UE.getResult();
          if (!0 === DE) this.accept();
          else if (!1 === DE) {
            var OE;
            null === (OE = this.popup.optOut) || void 0 === OE || OE.decline()
          }
          return !0 === DE
        } finally {
          this.isAsking = !1, this.closePopup = null
        }
      }
      close() {
        return !!this.closePopup && (this.closePopup(), !0)
      }
    }
  },
  42220: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => OE,
      e: () => uE
    });
    const uE = {
      key: "worldCode",
      label: "World Code",
      codeBlock: !1
    };

    function OE(EE, mE, XE) {
      return {
        key: EE,
        label: `Code block at ${mE.join(", ")}`,
        codeBlock: !0,
        pos: mE,
        canChangePos: XE
      }
    }
  },
  42215: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => uE,
      g: () => pE,
      k: () => lE,
      o: () => OE
    });
    const uE = "code block",
      OE = "World Code/";

    function pE(EE) {
      return EE.trim().toLowerCase().startsWith(OE.toLowerCase())
    }

    function lE(EE) {
      return EE.trim().slice(OE.length).replace(/^\.?\//, "")
    }
  },
  42149: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => DE,
      g: () => CE
    });
    var uE = XE(86),
      OE = XE(33),
      pE = XE(51);
    let lE = null;
    async function UE() {
      var EE, mE;
      return lE ??= Promise.resolve().then((() => XE(1448))).then((EE => EE.userContextManager)), null !== (EE = null === (mE = (await lE).peekCurrentUserContextOwner()) || void 0 === mE ? void 0 : mE.whamm) && void 0 !== EE ? EE : null
    }
    class DE {
      constructor(EE) {
        this.storageKey = EE, this.player = null, this.accountChanges = 0, this.unsaved = new Map, this.listeners = new Set, this.listening = !1, this.subscribe = EE => (this.listen(), this.listeners.add(EE), () => {
          this.listeners.delete(EE)
        })
      }
      get() {
        var EE, mE;
        return null === this.player ? null : null !== (EE = null !== (mE = this.unsaved.get(this.player)) && void 0 !== mE ? mE : this.readAnswers()[this.player]) && void 0 !== EE ? EE : null
      }
      getPlayer() {
        return this.player
      }
      async refresh() {
        this.listen();
        const EE = this.accountChanges,
          mE = await UE().catch((EE => (console.error(`AI Helper: couldn't look up the player for ${this.storageKey}`, EE), null)));
        return null !== mE && mE !== this.player && EE === this.accountChanges && (this.player = mE, this.notify()), this.get()
      }
      set(EE) {
        null !== this.player ? (pE.f.setItem(this.storageKey, {
          ...this.readAnswers(),
          [this.player]: EE
        }) ? this.unsaved.delete(this.player) : this.unsaved.set(this.player, EE), this.notify()) : console.warn(`AI Helper: ${this.storageKey} answered before the player was known`)
      }
      readAnswers() {
        const EE = pE.f.getItem(this.storageKey);
        return null !== EE && "object" === typeof EE ? EE : {}
      }
      listen() {
        this.listening || (this.listening = !0, window.addEventListener("storage", (() => {
          this.notify()
        })), OE.n.subscribe("userContextUpdated", (() => {
          this.accountChanges++, null !== this.player && (this.player = null, this.notify()), this.refresh()
        })))
      }
      notify() {
        for (const EE of this.listeners) EE()
      }
    }

    function qE(EE) {
      return {
        answer: EE.get(),
        hasPlayer: null !== EE.getPlayer()
      }
    }

    function CE(EE) {
      const [mE, XE] = (0, uE.useState)((() => qE(EE)));
      return (0, uE.useEffect)((() => {
        const mE = EE.subscribe((() => {
          XE(qE(EE))
        }));
        return EE.refresh(), mE
      }), [EE]), mE
    }
  },
  42157: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => lE,
      d: () => qE,
      f: () => CE,
      j: () => ME,
      n: () => IE,
      p: () => DE,
      s: () => cE,
      u: () => LE,
      x: () => eE
    });
    var uE = XE(86),
      OE = XE(51),
      pE = XE(129);
    class lE {
      constructor(EE, mE, XE) {
        let uE = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this.storageKey = EE, this.defaultValue = mE, this.parse = XE, this.canChange = uE, this.value = null, this.listeners = new Set, this.get = () => {
          if (!this.canChange) return this.defaultValue;
          var EE;
          null === this.value && (this.value = null !== (EE = this.parse(OE.f.getItem(this.storageKey))) && void 0 !== EE ? EE : this.defaultValue);
          return this.value
        }, this.set = EE => {
          this.value = EE, OE.f.setItem(this.storageKey, EE);
          for (const mE of this.listeners) mE(EE)
        }
      }
      subscribe(EE) {
        return this.listeners.add(EE), () => {
          this.listeners.delete(EE)
        }
      }
    }

    function UE(EE) {
      return "boolean" === typeof EE ? EE : null
    }
    const DE = new lE("codeEditorLightMode", !1, UE),
      qE = new lE("codeEditorAiHints", !0, UE),
      CE = new lE("codeEditorAiKeySafetyCheck", !0, UE, pE.featureFlags.isOwnTopLevelSite),
      IE = new lE("codeEditorErrorNotes", !0, UE),
      cE = new lE("codeEditorLogNotes", !1, UE),
      LE = new lE("codeEditorWhatRan", !1, UE),
      ME = new lE("codeEditorConsoleShown", !0, UE);

    function eE(EE) {
      const [mE, XE] = (0, uE.useState)(EE.get);
      return (0, uE.useEffect)((() => {
        const mE = EE.subscribe(XE);
        return XE(EE.get()), mE
      }), [EE]), [mE, EE.set]
    }
  },
  42118: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => uE
    });
    const uE = "CodeEditorPopup"
  },
  42166: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => qE,
      e: () => DE
    });
    var uE = XE(1850),
      OE = XE(42146),
      pE = XE(42157),
      lE = XE(42118);

    function UE(EE, mE, XE) {
      EE ? XE(!0) : uE.NotificationProvider.showPromptPopup({
        title: mE,
        confirmText: "general:yes",
        tone: "destructive",
        cancelText: "general:no",
        middleScreenPopupContainerClassName: lE.d
      }).getResult().then((EE => {
        !0 === EE && XE(!1)
      }))
    }

    function DE(EE) {
      UE(EE, "aiHelperSafetyCheck:offWarning", (EE => {
        OE.k.set(EE)
      }))
    }

    function qE(EE) {
      UE(EE, "codeEditorAiKeySafetyCheck:offWarning", pE.f.set)
    }
  },
  42192: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => OE,
      e: () => pE,
      f: () => lE
    });
    var uE = XE(42089);

    function OE(EE, mE) {
      return "errors" === mE ? (0, uE.l)(EE.kind) : "logs" !== mE || ("log" === EE.kind || "result" === EE.kind)
    }

    function pE(EE) {
      return "pending" === EE.verdict
    }

    function lE(EE) {
      return EE.findLast((EE => !pE(EE)))
    }
  },
  42203: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => pE
    });
    var uE = XE(42089);

    function OE(EE) {
      var mE;
      let {
        kind: XE,
        text: uE,
        callback: OE,
        codeBlock: pE,
        location: lE
      } = EE;
      return JSON.stringify([XE, null !== OE && void 0 !== OE ? OE : null, null !== pE && void 0 !== pE ? pE : null, lE ? [lE.path, lE.line, null !== (mE = lE.column) && void 0 !== mE ? mE : null] : null, uE])
    }
    class pE {
      constructor() {
        this.nextEntryId = 1, this.outputRunEntryIds = new Map
      }
      forgetRepeats() {
        this.outputRunEntryIds.clear()
      }
      add(EE, mE, XE, pE, lE, UE) {
        var DE, qE;
        const CE = function(EE, mE) {
            return "log" === EE ? mE.replace(/^Log: /, "") : "error" === EE ? mE.replace(uE.k, "") : mE
          }(XE.kind, pE),
          IE = null !== (DE = XE.repeats) && void 0 !== DE ? DE : 1,
          cE = null === (qE = XE.codeBlock) || void 0 === qE ? void 0 : qE.pos,
          LE = OE({
            kind: XE.kind,
            text: CE,
            callback: XE.callback,
            codeBlock: cE,
            location: XE.location
          }),
          ME = this.outputRunEntryIds.get(LE),
          eE = void 0 === ME ? -1 : EE.findIndex((EE => EE.id === ME));
        if (-1 !== eE) {
          const XE = {
            ...EE[eE],
            count: EE[eE].count + IE,
            lastAt: UE
          };
          return {
            entries: [...EE.slice(0, eE), XE, ...EE.slice(eE + 1)],
            runs: mE
          }
        }
        const AE = {
          id: this.nextEntryId++,
          kind: XE.kind,
          text: CE,
          ...void 0 !== XE.callback ? {
            callback: XE.callback
          } : {},
          ...cE ? {
            codeBlock: cE
          } : {},
          ...XE.location ? {
            location: XE.location
          } : {},
          count: IE,
          lastAt: UE,
          runId: lE
        };
        if (this.outputRunEntryIds.set(LE, AE.id), EE.length < 500) return {
          entries: [...EE, AE],
          runs: mE
        };
        const PE = [...EE, AE],
          oE = PE.findIndex((EE => {
            let {
              kind: mE
            } = EE;
            return !(0, uE.l)(mE)
          })),
          JE = -1 === oE ? 0 : oE,
          TE = PE[JE],
          yE = [...PE.slice(0, JE), ...PE.slice(JE + 1)],
          bE = OE(TE);
        return this.outputRunEntryIds.get(bE) === TE.id && this.outputRunEntryIds.delete(bE), {
          entries: yE,
          runs: mE.filter((EE => EE.id >= yE[0].runId))
        }
      }
    }
  },
  42198: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => qE,
      e: () => CE
    });
    var uE = XE(42089),
      OE = XE(5584),
      pE = XE(3406),
      lE = XE(42203),
      UE = XE(42192),
      DE = XE(42208);
    const qE = 2e4;
    const CE = new class {
      constructor(EE) {
        this.deps = EE, this.state = {
          entries: [],
          runs: [],
          activity: null
        }, this.listeners = new Set, this.errorListeners = new Set, this.stopListening = [], this.nextRunId = 1, this.entryMerger = new lE.c, this.outputLoad = null, this.lateRunId = null, this.leaveArmed = !1, this.getState = () => this.state, this.subscribe = EE => (this.listeners.add(EE), this.listen(), () => {
          this.listeners.delete(EE), this.stopIfUnheard()
        }), this.subscribeErrors = EE => (this.errorListeners.add(EE), this.listen(), () => {
          this.errorListeners.delete(EE), this.stopIfUnheard()
        })
      }
      startRun() {
        this.addRun("pending", !0), this.deps.setTimeout((() => {
          this.settleUnansweredRuns()
        }), qE)
      }
      clear() {
        var EE, mE;
        this.entryMerger.forgetRepeats();
        const XE = null !== (EE = null === (mE = (0, UE.f)(this.state.runs)) || void 0 === mE ? void 0 : mE.id) && void 0 !== EE ? EE : 0,
          uE = this.state.runs.filter((EE => EE.id >= XE));
        this.setState({
          ...this.state,
          entries: [],
          runs: uE
        })
      }
      listen() {
        this.stopListening.length > 0 || (this.stopListening = [this.deps.source.subscribeChat((EE => {
          this.addLine(EE)
        })), this.deps.source.subscribeActivity((EE => {
          this.addActivity(EE)
        }))])
      }
      stopIfUnheard() {
        if (!(this.listeners.size > 0 || this.errorListeners.size > 0)) {
          for (const EE of this.stopListening) EE();
          this.stopListening = []
        }
      }
      armLeave() {
        this.leaveArmed || (this.leaveArmed = !0, this.deps.onNextLeave((() => {
          this.leaveArmed = !1, this.reset()
        })))
      }
      reset() {
        this.nextRunId = 1, this.entryMerger.forgetRepeats(), this.outputLoad = null, this.lateRunId = null, this.setState({
          entries: [],
          runs: [],
          activity: null
        })
      }
      withoutEmptyRuns(EE) {
        const mE = (0, UE.f)(this.state.runs),
          XE = new Set(this.state.entries.map((EE => EE.runId)));
        return EE.filter((EE => (0, UE.e)(EE) || EE === mE || XE.has(EE.id)))
      }
      addRun(EE, mE) {
        this.armLeave();
        const XE = "pending" === EE,
          uE = this.withoutEmptyRuns(this.state.runs),
          OE = uE.findIndex(UE.e),
          pE = XE || -1 === OE ? uE.length : OE,
          lE = pE === uE.length ? this.nextRunId : uE[pE].id;
        this.nextRunId++;
        const DE = {
            id: lE,
            startedAt: this.deps.now(),
            verdict: EE,
            callbacks: [],
            mine: mE
          },
          qE = uE.slice(pE).map((EE => ({
            ...EE,
            id: EE.id + 1
          }))),
          CE = [...uE.slice(0, pE), DE, ...qE];
        return XE ? this.setState({
          ...this.state,
          runs: CE
        }) : this.beginOutputRun(CE, EE), lE
      }
      beginOutputRun(EE, mE) {
        this.entryMerger.forgetRepeats(), this.setState({
          ...this.state,
          runs: EE,
          activity: "notStarted" === mE ? this.state.activity : null
        })
      }
      updateRun(EE, mE) {
        const XE = this.state.runs.map((XE => XE.id === EE ? {
          ...XE,
          ...mE
        } : XE));
        this.setState({
          ...this.state,
          runs: XE
        })
      }
      answerRun(EE) {
        var mE, XE, uE;
        const OE = this.state.runs.at(-1),
          pE = (null === OE || void 0 === OE ? void 0 : OE.id) === this.lateRunId && "unchanged" === OE.verdict && this.deps.now() - OE.startedAt < 6e4,
          lE = null !== (mE = this.state.runs.findLast(UE.e)) && void 0 !== mE ? mE : pE ? OE : void 0;
        if (!lE) return null;
        this.lateRunId = null;
        const DE = null !== (XE = null === (uE = (0, UE.f)(this.state.runs)) || void 0 === uE ? void 0 : uE.callbacks) && void 0 !== XE ? XE : [];
        return this.beginOutputRun(this.state.runs.map((mE => mE === lE ? {
          ...mE,
          verdict: EE,
          callbacks: []
        } : (0, UE.e)(mE) ? {
          ...mE,
          verdict: "unchanged",
          callbacks: DE
        } : mE)), EE), lE.id
      }
      settleUnansweredRuns() {
        var EE, mE;
        const XE = this.deps.now(),
          uE = this.state.runs.filter((EE => (0, UE.e)(EE) && XE - EE.startedAt >= qE));
        if (0 === uE.length) {
          const EE = this.state.runs.find(UE.e);
          return void(EE && this.deps.setTimeout((() => {
            this.settleUnansweredRuns()
          }), EE.startedAt + qE - XE))
        }
        const OE = null !== (EE = null === (mE = (0, UE.f)(this.state.runs)) || void 0 === mE ? void 0 : mE.callbacks) && void 0 !== EE ? EE : [];
        this.entryMerger.forgetRepeats(), this.lateRunId = uE[uE.length - 1].id;
        const pE = this.state.runs.map((EE => uE.includes(EE) ? {
          ...EE,
          verdict: "unchanged",
          callbacks: OE
        } : EE));
        this.setState({
          ...this.state,
          runs: pE
        })
      }
      followLoad(EE, mE) {
        var XE;
        const uE = this.outputLoad;
        if (null !== uE && EE <= uE.load && (null !== uE.runId || !mE)) return this.outputLoad = {
          ...uE,
          started: uE.started || mE
        }, this.outputLoad;
        const OE = null === uE && !mE && !this.state.runs.some(UE.e) ? null : null !== (XE = this.answerRun("running")) && void 0 !== XE ? XE : this.addRun("running", !1);
        return this.outputLoad = {
          load: EE,
          runId: OE,
          started: mE
        }, this.outputLoad
      }
      addLine(EE) {
        var mE;
        let {
          content: XE,
          worldCodeOutput: pE
        } = EE;
        if (!pE) return;
        this.armLeave();
        const lE = void 0 === pE.load ? null : this.followLoad(pE.load, "started" === pE.kind);
        if ("started" === pE.kind) {
          var DE;
          if (lE && null !== lE.runId) this.updateRun(lE.runId, {
            verdict: "running",
            callbacks: null !== (DE = pE.callbacks) && void 0 !== DE ? DE : [],
            mine: !0 === pE.submittedByYou
          });
          return
        }
        const qE = "notStarted" === pE.kind || "error" === pE.kind && pE.callback === uE.g;
        lE && null !== lE.runId && qE && !lE.started ? this.updateRun(lE.runId, {
          verdict: "failed",
          callbacks: []
        }) : "notStarted" !== pE.kind || null !== (null === lE || void 0 === lE ? void 0 : lE.runId) && (lE || null !== this.answerRun("notStarted")) || this.addRun("notStarted", !1);
        const CE = (0, OE.f)(XE),
          IE = (0, UE.f)(this.state.runs),
          cE = null !== (mE = null === IE || void 0 === IE ? void 0 : IE.id) && void 0 !== mE ? mE : 0,
          LE = (0, uE.l)(pE.kind),
          {
            entries: ME,
            runs: eE
          } = this.entryMerger.add(this.state.entries, this.state.runs, pE, CE, cE, this.deps.now());
        if (this.setState({
            ...this.state,
            entries: ME,
            runs: eE
          }), LE) {
          var AE;
          const EE = {
            text: CE,
            runId: cE,
            mine: null !== (AE = null === IE || void 0 === IE ? void 0 : IE.mine) && void 0 !== AE && AE
          };
          for (const mE of this.errorListeners) mE(EE)
        }
      }
      addActivity(EE) {
        let {
          load: mE,
          windowMs: XE,
          callbacks: uE
        } = EE;
        if (this.armLeave(), this.followLoad(mE, !1).load !== mE) return;
        const OE = this.deps.now(),
          pE = {
            windowMs: XE,
            callbacks: uE.map((EE => {
              let {
                callback: mE,
                runs: XE,
                recentRuns: uE,
                errors: pE,
                ms: lE,
                lastRanMsAgo: UE
              } = EE;
              return {
                callback: mE,
                runs: XE,
                recentRuns: uE,
                errors: pE,
                ms: lE,
                lastRanAt: null === UE ? null : OE - UE
              }
            })).sort(((EE, mE) => EE.callback.localeCompare(mE.callback)))
          };
        this.setState({
          ...this.state,
          activity: pE
        })
      }
      setState(EE) {
        this.state = EE;
        for (const mE of this.listeners) mE()
      }
    }({
      source: new DE.b,
      onNextLeave: pE.e,
      now: Date.now,
      setTimeout: (EE, mE) => {
        window.setTimeout(EE, mE)
      }
    })
  },
  42208: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => OE
    });
    var uE = XE(33);
    class OE {
      subscribeChat(EE) {
        return (0, uE.q)("chat", EE)
      }
      subscribeActivity(EE) {
        return (0, uE.q)("worldCodeCallbackActivity", EE)
      }
      subscribeRuns(EE) {
        return (0, uE.q)("codeBlockRun", EE)
      }
    }
  },
  42130: (EE, mE, XE) => {
    XE.d(mE, {
      B: () => zE,
      C: () => cE,
      F: () => BE,
      G: () => hE,
      K: () => jE,
      M: () => RE,
      b: () => ME,
      d: () => DE,
      g: () => eE,
      h: () => QE,
      j: () => UE,
      n: () => CE,
      q: () => LE,
      t: () => AE,
      v: () => TE,
      y: () => SE
    });
    var uE = XE(4243),
      OE = XE(42128);
    const pE = "bloxd-world-code-directory-sync",
      lE = "handles",
      UE = "[INVALID SCHEMATIC PLACEHOLDER]";

    function DE(EE, mE) {
      return `${EE}::${mE}`
    }
    const qE = new Set(["node_modules", ".git"]);

    function CE() {
      return "undefined" !== typeof window && "function" === typeof window.showDirectoryPicker
    }

    function IE() {
      return new Promise(((EE, mE) => {
        const XE = indexedDB.open(pE, 1);
        XE.onupgradeneeded = () => {
          const EE = XE.result;
          EE.objectStoreNames.contains(lE) || EE.createObjectStore(lE)
        }, XE.onsuccess = () => {
          EE(XE.result)
        }, XE.onerror = () => {
          var EE;
          mE(null !== (EE = XE.error) && void 0 !== EE ? EE : new Error("Failed to open directory sync IndexedDB"))
        }
      }))
    }
    async function cE(EE, mE) {
      const XE = await IE();
      try {
        await new Promise(((uE, OE) => {
          const pE = XE.transaction(lE, "readwrite");
          pE.objectStore(lE).put(mE, EE), pE.oncomplete = () => {
            uE()
          }, pE.onerror = () => {
            var EE;
            OE(null !== (EE = pE.error) && void 0 !== EE ? EE : new Error("Failed to store directory handle"))
          }
        }))
      } finally {
        XE.close()
      }
    }
    async function LE(EE) {
      const mE = await IE();
      try {
        return await new Promise(((XE, uE) => {
          const OE = mE.transaction(lE, "readonly").objectStore(lE).get(EE);
          OE.onsuccess = () => {
            var EE;
            XE(null !== (EE = OE.result) && void 0 !== EE ? EE : null)
          }, OE.onerror = () => {
            var EE;
            uE(null !== (EE = OE.error) && void 0 !== EE ? EE : new Error("Failed to load directory handle"))
          }
        }))
      } finally {
        mE.close()
      }
    }
    async function ME(EE) {
      const mE = await IE();
      try {
        await new Promise(((XE, uE) => {
          const OE = mE.transaction(lE, "readwrite");
          OE.objectStore(lE).delete(EE), OE.oncomplete = () => {
            XE()
          }, OE.onerror = () => {
            var EE;
            uE(null !== (EE = OE.error) && void 0 !== EE ? EE : new Error("Failed to clear directory handle"))
          }
        }))
      } finally {
        mE.close()
      }
    }
    async function eE(EE) {
      const mE = {
        mode: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "readwrite"
      };
      return "granted" === await EE.queryPermission(mE) || "granted" === await EE.requestPermission(mE)
    }
    async function AE(EE) {
      if (!CE()) return null;
      try {
        const mE = await window.showDirectoryPicker({
          mode: "readwrite"
        });
        return await cE(EE, mE), mE
      } catch (mE) {
        if (function(EE) {
            return EE instanceof DOMException && "AbortError" === EE.name
          }(mE)) return null;
        throw mE
      }
    }

    function PE(EE) {
      return EE.startsWith(".") || qE.has(EE)
    }

    function oE(EE) {
      if (!EE) return !0;
      const mE = EE.split("/");
      for (const XE of mE)
        if ("" === XE || "." === XE || ".." === XE) return !1;
      return !0
    }
    async function JE(EE, mE, XE) {
      for await (const [pE, lE] of EE.entries()) {
        if ("directory" === lE.kind) {
          if (PE(pE)) continue;
          const EE = mE ? `${mE}/${pE}` : pE;
          if (!oE(EE)) continue;
          await JE(lE, EE, XE);
          continue
        }
        const EE = mE ? `${mE}/${pE}` : pE;
        if (!(0, uE.s)(EE) && !(0, OE.e)(EE)) continue;
        const UE = await lE.getFile();
        XE[EE] = (0, OE.e)(EE) ? await iE(UE) : await UE.text()
      }
    }
    async function TE(EE) {
      const mE = {};
      return await JE(EE, "", mE), mE
    }

    function yE(EE) {
      return !(!EE || EE !== EE.trim() || EE.startsWith("/") || EE.includes("\\") || EE.includes("\0")) && oE(EE)
    }
    async function bE(EE, mE, XE) {
      const uE = mE.split("/"),
        OE = uE[uE.length - 1];
      let pE = EE;
      for (let lE = 0; lE < uE.length - 1; lE++) pE = await pE.getDirectoryHandle(uE[lE], {
        create: XE
      });
      return {
        dir: pE,
        fileName: OE
      }
    }
    async function HE(EE, mE, XE) {
      if (!yE(mE)) throw new Error(`Refusing to write unsafe path: ${mE}`);
      const {
        dir: uE,
        fileName: OE
      } = await bE(EE, mE, !0), pE = await uE.getFileHandle(OE, {
        create: !0
      }), lE = await pE.createWritable();
      await lE.write(XE), await lE.close()
    }
    async function hE(EE, mE, XE) {
      const uE = await async function(EE, mE) {
        if (!yE(mE)) return null;
        try {
          const {
            dir: XE,
            fileName: uE
          } = await bE(EE, mE, !1), OE = await XE.getFileHandle(uE), pE = await OE.getFile();
          return await pE.text()
        } catch (XE) {
          if (XE instanceof DOMException && ("NotFoundError" === XE.name || "NotAllowedError" === XE.name)) return null;
          throw XE
        }
      }(EE, mE);
      uE !== XE && await HE(EE, mE, XE)
    }
    async function jE(EE, mE, XE) {
      if (!(0, uE.s)(mE) && !(0, OE.e)(mE)) throw new Error(`Refusing to write non-allowlisted path: ${mE}`);
      if ((0, OE.e)(mE)) {
        if (await sE(EE, mE) === UE) throw new Error(`Move the binary schematic ${mE} outside the linked folder before syncing its placeholder`)
      }
      await HE(EE, mE, XE)
    }
    async function zE(EE, mE) {
      if (!yE(mE)) throw new Error(`Refusing to remove unsafe path: ${mE}`);
      try {
        const {
          dir: XE,
          fileName: uE
        } = await bE(EE, mE, !1);
        await XE.removeEntry(uE)
      } catch (XE) {
        if (XE instanceof DOMException && ("NotFoundError" === XE.name || "NotAllowedError" === XE.name)) return;
        throw XE
      }
    }
    async function QE(EE, mE) {
      if (!yE(mE)) return null;
      try {
        const XE = mE.split("/");
        let uE = EE;
        for (const EE of XE) uE = await uE.getDirectoryHandle(EE);
        return uE
      } catch (XE) {
        if (XE instanceof DOMException && ("NotFoundError" === XE.name || "NotAllowedError" === XE.name)) return null;
        throw XE
      }
    }
    async function SE(EE, mE) {
      if ((0, uE.s)(mE) || (0, OE.e)(mE)) {
        if ((0, OE.e)(mE)) {
          if (await sE(EE, mE) === UE) throw new Error(`Refusing to remove a binary schematic: ${mE}`)
        }
        await zE(EE, mE)
      }
    }
    async function iE(EE) {
      if (EE.size > 64) return UE;
      const mE = await EE.text();
      return Array.from(mE).some((EE => {
        const mE = EE.charCodeAt(0);
        return mE < 9 || mE > 13 && mE < 32 || 65533 === mE
      })) ? UE : mE
    }
    async function sE(EE, mE) {
      try {
        const {
          dir: XE,
          fileName: uE
        } = await bE(EE, mE, !1);
        return await iE(await (await XE.getFileHandle(uE)).getFile())
      } catch (XE) {
        if (XE instanceof DOMException && "NotFoundError" === XE.name) return null;
        throw XE
      }
    }
    async function RE(EE, mE) {
      const XE = await TE(EE);
      for (const uE of Object.keys(XE)) uE in mE || (0, OE.e)(uE) || await SE(EE, uE);
      for (const [pE, lE] of Object.entries(mE))((0, uE.s)(pE) || (0, OE.e)(pE)) && await jE(EE, pE, lE)
    }

    function BE(EE, mE) {
      var XE, uE;
      let OE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const pE = null !== (XE = OE.debounceMs) && void 0 !== XE ? XE : 300,
        lE = null !== (uE = OE.pollMs) && void 0 !== uE ? uE : 1e3;
      let UE = !1,
        DE = null,
        qE = null,
        CE = null;
      const IE = () => {
          UE || (DE && clearTimeout(DE), DE = setTimeout((() => {
            DE = null, cE()
          }), pE))
        },
        cE = async () => {
          if (!UE) try {
            if (!await eE(EE, "readwrite")) return;
            const XE = await TE(EE);
            UE || mE(XE)
          } catch (XE) {
            console.error("[WorldCodeDirectorySync] Failed to read watched directory", XE)
          }
        };
      cE();
      const LE = window.FileSystemObserver;
      if (LE) try {
        CE = new LE((() => {
          IE()
        })), CE.observe(EE, {
          recursive: !0
        })
      } catch (ME) {
        console.warn("[WorldCodeDirectorySync] FileSystemObserver unavailable, falling back to polling", ME), CE = null
      }
      return CE || (qE = setInterval((() => {
        IE()
      }), lE)), () => {
        UE = !0, DE && clearTimeout(DE), qE && clearInterval(qE), CE && CE.disconnect()
      }
    }
  },
  41764: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => oE
    });
    var uE = XE(1607),
      OE = XE(86),
      pE = XE(105),
      lE = XE(1530),
      UE = XE(1392),
      DE = XE.n(UE),
      qE = XE(2391),
      CE = XE(1897),
      IE = XE(1623),
      cE = XE(2018),
      LE = XE(2288),
      ME = XE(2015),
      eE = XE(1988),
      AE = XE(1412);
    const PE = 14;

    function oE(EE) {
      let {
        className: mE,
        triggerElementRef: XE,
        options: UE
      } = EE;
      const {
        t: oE
      } = (0, lE.F)(), [JE, TE] = (0, OE.useState)(!1), [yE, bE] = (0, OE.useState)({
        x: 0,
        y: 0
      }), HE = (0, OE.useRef)(null);
      (0, OE.useEffect)((() => {
        let EE = null;
        const mE = mE => {
            EE = {
              x: mE.clientX,
              y: mE.clientY
            }
          },
          uE = mE => {
            if (null === EE || !(0, ME.b)(EE, mE)) return;
            EE = null;
            const XE = PE * (0, qE.getRemInPx)();
            bE({
              x: Math.min(mE.clientX, window.innerWidth - XE - 5),
              y: mE.clientY
            }), TE((EE => !EE))
          },
          OE = EE => {
            var mE;
            null !== (mE = HE.current) && void 0 !== mE && mE.contains(EE.relatedTarget) || TE(!1)
          },
          pE = XE.current;
        return pE.addEventListener("pointerdown", mE), pE.addEventListener("pointerup", uE), pE.addEventListener("mouseleave", OE), () => {
          pE.removeEventListener("pointerdown", mE), pE.removeEventListener("pointerup", uE), pE.removeEventListener("mouseleave", OE)
        }
      }), [XE]), (0, OE.useEffect)((() => {
        if (JE) return (0, LE.c)("pointerdown", (EE => {
          !HE.current || HE.current.contains(EE.target) || XE.current.contains(EE.target) || TE(!1)
        }))
      }), [JE, XE]), (0, OE.useLayoutEffect)((() => {
        if (!JE || !HE.current) return;
        const EE = HE.current.getBoundingClientRect().height,
          mE = Math.max(5, window.innerHeight - EE - 5);
        yE.y > mE && bE({
          x: yE.x,
          y: mE
        })
      }), [JE, yE]), (0, IE.q)("popup", HE, (() => {
        TE(!1)
      }), JE);
      const hE = UE.filter((EE => !1 !== EE.show));
      return JE && 0 !== hE.length ? (0, pE.createPortal)((0, AE.jsx)(uE.e, {
        level: 3,
        surface: "raised",
        ref: HE,
        className: DE()("FloatingActions", {
          [mE]: mE
        }),
        style: {
          width: `${PE}rem`,
          top: yE.y,
          left: yE.x
        },
        children: hE.map((EE => {
          let {
            icon: mE,
            text: XE,
            onPointerDown: uE,
            analyticsClick: OE
          } = EE;
          return (0, AE.jsxs)("div", {
            className: "FloatingAction",
            "data-pad-focusable": !0,
            onPointerUp: EE => {
              void 0 !== OE && (0, cE.reportAnalyticsClick)(OE), uE(EE), TE(!1), EE.stopPropagation()
            },
            children: [(0, AE.jsx)(CE.d, {
              name: mE
            }), (0, AE.jsx)("div", {
              children: oE(XE)
            })]
          }, XE)
        }))
      }), (0, eE.b)()) : null
    }
  },
  41772: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => IE
    });
    var uE = XE(2656),
      OE = XE(4269),
      pE = XE(41775),
      lE = XE(41782);
    const UE = {
      kick: "lobbyManageEntry:kicked",
      ban: "lobbyManageEntry:banned",
      unban: "lobbyManageEntry:unbanned"
    };

    function DE(EE, mE) {
      return async () => function(EE, mE, XE) {
        return null === mE ? {
          message: {
            key: "lobbyManageEntry:noAnswer"
          },
          next: null
        } : mE.ok ? {
          message: {
            key: UE[EE.type]
          },
          next: XE
        } : {
          message: {
            fromServer: mE.message
          },
          next: null
        }
      }(EE, await (0, pE.f)(EE), mE())
    }

    function qE(EE) {
      return {
        kind: "act",
        icon: "gavel",
        text: "lobbyManageEntry:ban",
        destructive: !0,
        confirm: "lobbyManageEntry:banConfirm",
        analyticsClick: {
          id: "lobby_manage.ban",
          value: "profile_card"
        },
        run: DE({
          type: "ban",
          name: EE
        }, (() => function(EE) {
          return {
            kind: "act",
            icon: "user-unlock",
            text: "lobbyManageEntry:unban",
            destructive: !1,
            confirm: null,
            analyticsClick: {
              id: "lobby_manage.unban",
              value: "profile_card"
            },
            run: DE({
              type: "unban",
              name: EE
            }, (() => null))
          }
        }(EE)))
      }
    }

    function CE(EE, mE) {
      if (null === EE) return [];
      const XE = [],
        uE = function(EE, mE) {
          var XE, uE;
          return null !== (XE = null !== (uE = EE.here.find((EE => EE.name === mE))) && void 0 !== uE ? uE : EE.away.find((EE => EE.name === mE))) && void 0 !== XE ? XE : null
        }(EE, mE);
      var pE, UE;
      null !== uE && void 0 !== uE && uE.can.kick && XE.push((pE = mE, UE = uE.can.ban, {
        kind: "act",
        icon: "person-falling-burst",
        text: "lobbyManageEntry:kick",
        destructive: !1,
        confirm: null,
        analyticsClick: {
          id: "lobby_manage.kick",
          value: "profile_card"
        },
        run: DE({
          type: "kick",
          name: pE
        }, (() => UE ? qE(pE) : null))
      })), null !== uE && void 0 !== uE && uE.can.ban && XE.push(qE(mE));
      const CE = null !== uE && (0, lE.l)(uE).length > 0;
      let IE = "lobbyManageEntry:manageLobby";
      return CE && (IE = "none" === uE.role ? "lobbyManageEntry:giveRole" : "lobbyManageEntry:changeRole"), XE.push({
        kind: "leave",
        icon: "users-gear",
        text: IE,
        destructive: !1,
        onClick: () => {
          (0, OE.e)({
            page: "players",
            focusName: mE,
            source: CE ? "profile_card_role" : "profile_card"
          })
        }
      }), XE
    }

    function IE(EE) {
      var mE;
      return CE(null !== (mE = uE.d.get("lobbyManage")) && void 0 !== mE ? mE : null, EE)
    }
  },
  41775: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => CE,
      f: () => DE
    });
    var uE = XE(2018),
      OE = XE(2656),
      pE = XE(2630);
    const lE = 1e4;
    let UE = 0;

    function DE(EE) {
      const mE = ++UE;
      return new Promise((XE => {
        const UE = mE => {
            DE(), clearTimeout(qE), !1 === (null === mE || void 0 === mE ? void 0 : mE.ok) && (0, uE.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: EE.type
            }), XE(mE)
          },
          DE = OE.d.subscribe("lobbyManage", (EE => {
            const XE = function(EE, mE) {
              var XE;
              return null !== (XE = null === EE || void 0 === EE ? void 0 : EE.results.find((EE => EE.requestId === mE))) && void 0 !== XE ? XE : null
            }(EE, mE);
            null !== XE && UE(XE)
          })),
          qE = setTimeout((() => {
            UE(null)
          }), lE);
        pE.gameBridge.send("lobbyManage", {
          ...EE,
          requestId: mE
        })
      }))
    }
    const qE = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class CE {
      constructor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DE;
        this.onChange = EE, this.sendAction = mE, this.pending = new Map, this.statuses = new Map
      }
      send(EE, mE, XE) {
        var uE;
        return this.statuses.delete(mE), this.pending.set(mE, (null !== (uE = this.pending.get(mE)) && void 0 !== uE ? uE : 0) + 1), this.sendAction(EE).then((EE => {
          var uE;
          const OE = null !== EE && void 0 !== EE ? EE : {
              requestId: -1,
              ok: !1,
              message: qE
            },
            pE = (null !== (uE = this.pending.get(mE)) && void 0 !== uE ? uE : 1) - 1;
          pE > 0 ? this.pending.set(mE, pE) : this.pending.delete(mE);
          const lE = !OE.ok || OE.message.length > 0 ? OE.message : null === XE ? null : [XE];
          return null !== lE && this.statuses.set(mE, {
            ok: OE.ok,
            text: lE,
            until: Date.now() + 4e3
          }), this.onChange(), OE
        }))
      }
      show(EE, mE) {
        this.statuses.set(EE, {
          ...mE,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(EE) {
        for (const [mE, XE] of this.statuses) XE.until <= EE && this.statuses.delete(mE)
      }
      nextDeadline() {
        let EE = null;
        for (const XE of this.statuses.values()) {
          var mE;
          EE = Math.min(null !== (mE = EE) && void 0 !== mE ? mE : 1 / 0, XE.until)
        }
        return EE
      }
      statusOf(EE, mE) {
        const XE = this.statuses.get(EE);
        return !XE || XE.until <= mE ? null : {
          ok: XE.ok,
          text: XE.text
        }
      }
      isPending(EE) {
        return this.pending.has(EE)
      }
    }
  },
  41782: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => UE,
      f: () => IE,
      h: () => CE,
      l: () => qE,
      o: () => lE,
      p: () => uE,
      q: () => pE
    });
    const uE = 2;

    function OE(EE, mE, XE) {
      const uE = EE.filter((EE => EE.name !== mE)),
        OE = uE.filter((EE => "none" === EE.role)).sort(((EE, mE) => mE.at - EE.at)),
        pE = uE.filter((EE => "none" !== EE.role)).sort(((EE, mE) => XE.indexOf(EE.role) - XE.indexOf(mE.role) || mE.at - EE.at));
      return [...EE.some((EE => EE.name === mE)) && null !== mE ? [mE] : [], ...[...OE, ...pE].map((EE => EE.name))]
    }

    function pE(EE, mE) {
      const XE = EE.banned.map((EE => EE.name)),
        uE = new Set(XE);
      return {
        here: OE(EE.here, mE, EE.roles.map((EE => EE.role))),
        away: EE.away.filter((EE => !uE.has(EE.name))).map((EE => EE.name)),
        banned: XE
      }
    }

    function lE(EE, mE, XE) {
      const uE = new Set([...EE.here, ...EE.away, ...EE.banned]),
        OE = pE(mE, XE),
        lE = mE => {
          const XE = OE[mE].filter((EE => !uE.has(EE)));
          for (const EE of XE) uE.add(EE);
          return [...EE[mE], ...XE]
        };
      return {
        here: lE("here"),
        away: lE("away"),
        banned: lE("banned")
      }
    }

    function UE(EE, mE) {
      const XE = EE.here.find((EE => EE.name === mE));
      if (XE) return {
        section: "here",
        player: XE
      };
      const uE = EE.banned.find((EE => EE.name === mE));
      if (uE) return {
        section: "banned",
        bannedAt: uE.at
      };
      const OE = EE.away.find((EE => EE.name === mE));
      return OE ? {
        section: "away",
        player: OE
      } : {
        section: "gone"
      }
    }
    const DE = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function qE(EE) {
      const mE = EE.can.roles.filter((mE => "none" !== mE || "none" !== EE.role));
      return mE.some((mE => mE !== EE.role)) ? mE : []
    }

    function CE(EE, mE) {
      if ("banned" === EE.section) return {
        ...DE,
        unban: !0
      };
      if ("gone" === EE.section) return DE;
      const {
        player: XE
      } = EE, uE = "here" === EE.section, OE = qE(XE), pE = uE && mE && null !== XE.gamemode && XE.can.gamemode;
      return {
        gamemode: pE,
        roles: OE,
        fixedRole: 0 !== OE.length || "none" === XE.role && !pE ? null : XE.role,
        kick: uE && XE.can.kick,
        ban: XE.can.ban,
        unban: !1
      }
    }

    function IE(EE, mE) {
      return EE.here.filter((EE => EE.name !== mE && "none" === EE.role && EE.can.kick)).length
    }
  },
  42139: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => lE,
      i: () => UE
    });
    var uE = XE(86),
      OE = XE(4247),
      pE = XE(41775);

    function lE() {
      const EE = (0, OE.l)("lobbyManage"),
        [mE, XE] = (0, uE.useReducer)((EE => EE + 1), 0),
        [lE] = (0, uE.useState)((() => new pE.c(XE)));
      return (0, uE.useEffect)((() => {
        const EE = lE.nextDeadline();
        if (null === EE) return;
        const mE = setTimeout((() => {
          lE.expire(Date.now()), XE()
        }), Math.max(0, EE - Date.now()));
        return () => {
          clearTimeout(mE)
        }
      })), (0, uE.useMemo)((() => null === EE ? null : {
        state: EE,
        send: (EE, mE, uE) => {
          const OE = lE.send(EE, mE, null !== uE && void 0 !== uE ? uE : null);
          return XE(), OE
        },
        statusOf: EE => lE.statusOf(EE, Date.now()),
        showStatus: (EE, mE) => {
          lE.show(EE, mE)
        },
        isPending: EE => lE.isPending(EE)
      }), [EE, mE, lE])
    }

    function UE() {
      const [EE, mE] = (0, uE.useState)(new Map);
      return {
        get: mE => EE.get(mE),
        hold: (0, uE.useCallback)(((EE, XE, uE) => {
          mE((mE => new Map(mE).set(EE, XE))), uE.then((() => {
            mE((mE => {
              const XE = new Map(mE);
              return XE.delete(EE), XE
            }))
          }))
        }), [])
      }
    }
  },
  38306: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => cE,
      d: () => ME
    });
    var uE = XE(86),
      OE = XE(1850),
      pE = XE(1530),
      lE = XE(2001),
      UE = XE(6525),
      DE = XE(7992),
      qE = XE(1607),
      CE = XE(1640),
      IE = XE(1412);

    function cE(EE) {
      let {
        loading: mE,
        schematics: XE,
        onSchematicPicked: uE,
        selectedSchematicIdList: OE = [],
        disableAutoExport: DE
      } = EE;
      const {
        t: qE
      } = (0, pE.F)();
      return (0, IE.jsxs)("div", {
        className: "SchematicList",
        children: [mE && (0, IE.jsx)(lE.b, {}), !mE && 0 === XE.length && (0, IE.jsx)("div", {
          className: "NoSchematicsText",
          children: qE("worldBuilder:noSavedSchematic")
        }), !mE && XE.map((EE => (0, IE.jsx)(UE.f, {
          source: {
            type: "schematic",
            schematic: EE
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            uE(EE)
          },
          isSelected: OE.includes(EE.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: EE.isAutoExported && DE,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, EE.schematicId)))]
      })
    }

    function LE(EE) {
      let {
        ownedSchematics: mE,
        currentWorldSchematicId: XE,
        onClose: OE
      } = EE;
      const {
        t: lE
      } = (0, pE.F)(), [UE, LE] = (0, uE.useState)(null);
      return (0, IE.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === UE && (0, IE.jsxs)(IE.Fragment, {
          children: [(0, IE.jsx)(CE.b, {
            role: "heading",
            "aria-level": 1,
            children: lE("worldBuilder:schematicList")
          }), (0, IE.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, IE.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: lE("worldBuilder:clickSchematicForOptions")
            }), (0, IE.jsx)(qE.e, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, IE.jsx)(cE, {
                loading: !1,
                schematics: mE,
                onSchematicPicked: EE => {
                  LE(EE)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== UE && (0, IE.jsx)(DE.g, {
          schematic: UE,
          inSourceWorld: UE.schematicId === XE,
          onSchematicUpdate: EE => {
            LE(EE)
          },
          onClose: () => {
            LE(null), OE()
          }
        })]
      })
    }

    function ME(EE) {
      let {
        ownedSchematics: mE,
        currentWorldSchematicId: XE,
        onClose: uE
      } = EE;
      OE.NotificationProvider.showCustomPopup({
        body: EE => (0, IE.jsx)(LE, {
          ownedSchematics: mE,
          currentWorldSchematicId: XE,
          onClose: EE
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: uE,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  38560: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => hE,
      d: () => bE,
      f: () => HE,
      j: () => ME
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(86),
      lE = XE(105),
      UE = XE(1870),
      DE = XE(1991),
      qE = XE(1865),
      CE = XE(1623),
      IE = XE(1530),
      cE = XE(38564),
      LE = XE(1412);

    function ME(EE) {
      const [mE, XE] = (0, pE.useState)((() => (0, cE.p)(EE)));
      return (0, pE.useEffect)((() => (XE((0, cE.p)(EE)), (0, cE.H)((() => {
        XE((0, cE.p)(EE))
      })))), [EE]), mE
    }

    function eE(EE, mE) {
      "function" === typeof EE ? EE(mE) : EE && (EE.current = mE)
    }

    function AE(EE) {
      let {
        tutorial: mE,
        step: XE,
        enabled: uE = !0
      } = EE;
      const OE = ME(mE);
      return uE && OE === XE
    }

    function PE(EE, mE) {
      const XE = (0, cE.s)(EE),
        uE = XE.indexOf(mE);
      return !XE.slice(uE + 1).some((mE => (0, cE.y)(EE, mE)))
    }

    function oE(EE, mE, XE, uE) {
      let {
        tutorial: OE,
        step: pE,
        waitForClick: lE = !1,
        onPrevious: UE
      } = EE;
      const DE = mE && (0, cE.v)(OE, pE),
        qE = mE && !PE(OE, pE),
        IE = lE ? uE : XE;
      let LE = null;
      DE ? LE = () => {
        null === UE || void 0 === UE || UE(), (0, cE.t)(OE, pE)
      } : qE && (LE = () => {
        (0, cE.l)(OE)
      }), (0, CE.q)("popup", null !== IE && void 0 !== IE ? IE : XE, LE, mE && null !== IE, null, DE ? void 0 : "controller:menusSkipTutorial")
    }

    function JE(EE) {
      let {
        tutorial: mE,
        step: XE,
        text: uE,
        waitForClick: OE = !1,
        onPrevious: pE
      } = EE;
      const {
        t: lE
      } = (0, IE.F)(), UE = PE(mE, XE);
      return (0, LE.jsxs)(LE.Fragment, {
        children: [(0, LE.jsx)("div", {
          className: "TutorialStepText",
          children: uE
        }), (0, LE.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, cE.v)(mE, XE) && (0, LE.jsx)(DE.j, {
            className: "TutorialStepButton",
            onClick: () => {
              null === pE || void 0 === pE || pE(), (0, cE.t)(mE, XE)
            },
            children: lE("tutorial:back")
          }), !OE && (0, LE.jsx)(DE.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, cE.f)(XE)
            },
            padDefaultFocus: !0,
            children: lE(UE ? "tutorial:done" : "tutorial:next")
          }), !UE && (0, LE.jsx)(DE.j, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, cE.l)(mE)
            },
            children: lE("tutorial:skip")
          })]
        })]
      })
    }
    const TE = 6;

    function yE(EE) {
      let {
        rect: mE,
        margin: XE
      } = EE;
      const uE = Math.max(0, mE.top - XE),
        OE = mE.bottom + XE,
        pE = Math.max(0, mE.left - XE),
        lE = mE.right + XE;
      return (0, LE.jsxs)(LE.Fragment, {
        children: [(0, LE.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: uE
          }
        }), (0, LE.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: OE,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, LE.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: uE,
            left: 0,
            width: pE,
            height: OE - uE
          }
        }), (0, LE.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: uE,
            left: lE,
            right: 0,
            height: OE - uE
          }
        })]
      })
    }

    function bE(EE) {
      let {
        target: mE,
        placement: XE,
        boxRef: uE,
        className: DE,
        spotlight: CE = !0,
        spotlightMargin: IE = TE,
        children: cE
      } = EE;
      const {
        getArrowProps: ME,
        getTooltipProps: eE,
        setTooltipRef: AE,
        setTriggerRef: PE,
        update: oE
      } = (0, UE.c)({
        placement: XE,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, IE]
      });
      (0, pE.useLayoutEffect)((() => {
        PE(mE)
      }), [mE, PE]);
      const JE = function(EE, mE) {
        const [XE, uE] = (0, pE.useState)(null);
        return (0, pE.useEffect)((() => {
          if (!mE || !EE) return void uE(null);
          let XE = 0,
            OE = null;
          const pE = () => {
            const mE = EE.getBoundingClientRect();
            OE && mE.left === OE.left && mE.top === OE.top && mE.width === OE.width && mE.height === OE.height || (OE = mE, uE(mE)), XE = requestAnimationFrame(pE)
          };
          return pE(), () => {
            cancelAnimationFrame(XE)
          }
        }), [EE, mE]), XE
      }(mE, CE);
      (0, pE.useEffect)((() => {
        null === oE || void 0 === oE || oE()
      }), [JE, oE]), (0, pE.useEffect)((() => {
        if (CE || !mE || !oE) return;
        const EE = new ResizeObserver((() => {
          oE()
        }));
        return EE.observe(mE), mE.parentElement && EE.observe(mE.parentElement), () => {
          EE.disconnect()
        }
      }), [mE, CE, oE]), (0, pE.useEffect)((() => {
        CE && (null === mE || void 0 === mE || mE.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [mE, CE]);
      const bE = (0, pE.useCallback)((EE => {
        AE(EE), uE && (uE.current = EE)
      }), [AE, uE]);
      return (0, lE.createPortal)((0, LE.jsxs)(LE.Fragment, {
        children: [JE && (0, LE.jsx)(yE, {
          rect: JE,
          margin: IE
        }), (0, LE.jsxs)("div", {
          ref: bE,
          ...eE({
            className: OE()("tooltip-container SmallTextLight TutorialStep", DE)
          }),
          children: [cE, (0, LE.jsx)("div", {
            ...ME({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, qE.k)())
    }
    const HE = (0, pE.forwardRef)((function(EE, mE) {
      let {
        placement: XE = "right",
        children: uE,
        ...OE
      } = EE;
      const lE = AE(OE),
        UE = (0, pE.useRef)(null),
        DE = (0, pE.useRef)(null);
      oE(OE, lE, UE, DE);
      const [qE, CE] = (0, pE.useState)(null), IE = uE.ref, cE = (0, pE.useCallback)((EE => {
        DE.current = EE, CE(EE), eE(mE, EE), eE(IE, EE)
      }), [mE, IE]);
      return (0, LE.jsxs)(LE.Fragment, {
        children: [(0, pE.cloneElement)(uE, {
          ref: cE
        }), lE && (0, LE.jsx)(bE, {
          target: qE,
          placement: XE,
          boxRef: UE,
          children: (0, LE.jsx)(JE, {
            ...OE
          })
        })]
      })
    }));

    function hE(EE) {
      const mE = AE(EE),
        XE = (0, pE.useRef)(null);
      return oE(EE, mE, XE, null), mE ? (0, lE.createPortal)((0, LE.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, LE.jsx)("div", {
          ref: XE,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, LE.jsx)(JE, {
            ...EE
          })
        })
      }), (0, qE.k)()) : null
    }
  },
  38548: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => DE,
      h: () => eE,
      i: () => CE,
      m: () => UE,
      p: () => IE,
      q: () => ME,
      t: () => lE,
      x: () => LE
    });
    var uE = XE(2391);
    let OE = !1;
    const pE = [];

    function lE(EE) {
      if (EE !== OE) {
        OE = EE;
        for (const EE of pE) EE()
      }
    }

    function UE(EE) {
      pE.push(EE)
    }

    function DE() {
      return OE
    }
    const qE = new Set;

    function CE() {
      for (const EE of qE) EE()
    }

    function IE(EE) {
      return qE.add(EE), () => {
        qE.delete(EE)
      }
    }
    let cE = null;

    function LE(EE) {
      cE = EE
    }

    function ME() {
      null !== cE ? cE() : console.warn("Chat button tapped with no chat box mounted")
    }

    function eE() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return OE || (0, uE.isTextEntry)(EE)
    }
  },
  42106: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => lE
    });
    var uE = XE(2663),
      OE = XE(2656),
      pE = XE(2630);

    function lE() {
      var EE, mE;
      const XE = null === (EE = OE.d.get("shopInfo")) || void 0 === EE || null === (mE = EE[uE.i]) || void 0 === mE ? void 0 : mE.items[uE.l];
      !XE || XE.hidden ? pE.gameBridge.send("sendChatMessage", {
        iD: "//export",
        channelName: null
      }) : pE.gameBridge.send("buyShopItem", {
        categoryKey: uE.i,
        itemKey: uE.l,
        userInput: ""
      })
    }
  },
  38564: (EE, mE, XE) => {
    XE.d(mE, {
      A: () => KE,
      D: () => gE,
      F: () => WE,
      G: () => fE,
      H: () => xE,
      b: () => DE,
      f: () => SE,
      i: () => UE,
      l: () => BE,
      p: () => zE,
      s: () => bE,
      t: () => RE,
      v: () => sE,
      y: () => jE
    });
    var uE = XE(51);
    const OE = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      pE = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      lE = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      UE = pE.filter((EE => "docsButton" !== EE)),
      DE = lE.filter((EE => "aiHelperButton" !== EE)),
      qE = "codeEditorTutorials",
      CE = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      IE = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let cE = null,
      LE = null;
    const ME = new Set,
      eE = new Set;
    let AE = null;
    const PE = new Set,
      oE = new Set;

    function JE() {
      oE.forEach((EE => {
        EE()
      }))
    }

    function TE() {
      if (!cE) {
        const EE = uE.f.getItem(qE);
        cE = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof EE && null !== EE ? EE : {}
        }
      }
      return cE
    }

    function yE(EE) {
      const mE = TE();
      mE[EE] || (cE = {
        ...mE,
        [EE]: !0
      }, uE.f.setItem(qE, cE))
    }

    function bE(EE) {
      return "docsOverview" === EE ? pE : "aiHelperOverview" === EE ? lE : LE ? OE[LE] : []
    }

    function HE(EE) {
      return ("worldCodeButton" !== EE || !TE().worldCodeIntroShown) && !PE.has(EE)
    }

    function hE(EE) {
      var mE;
      return (null === (mE = AE) || void 0 === mE ? void 0 : mE.name) === EE ? AE.stepsDone : ME
    }

    function jE(EE, mE) {
      if (! function(EE) {
          return AE ? AE.name === EE : "welcome" === EE
        }(EE) || !HE(mE) || hE(EE).has(mE)) return !1;
      if (AE) return !0;
      const XE = CE[mE];
      return XE ? !TE()[XE] || eE.has(mE) : !TE()[IE[EE]]
    }

    function zE(EE) {
      var mE;
      return null !== (mE = bE(EE).find((mE => jE(EE, mE)))) && void 0 !== mE ? mE : null
    }

    function QE(EE) {
      var mE;
      yE(IE[EE]), (null === (mE = AE) || void 0 === mE ? void 0 : mE.name) === EE && (AE = null)
    }

    function SE(EE) {
      const mE = (AE ? [AE.name] : ["welcome", "docsOverview"]).find((mE => zE(mE) === EE));
      if (!mE) return;
      hE(mE).add(EE);
      const XE = CE[EE];
      XE && (yE(XE), AE || eE.add(EE)), null === zE(mE) && QE(mE), JE()
    }

    function iE(EE, mE) {
      const XE = bE(EE),
        uE = hE(EE);
      for (let OE = XE.indexOf(mE) - 1; OE >= 0; OE--)
        if (uE.has(XE[OE]) && HE(XE[OE])) return XE[OE];
      return null
    }

    function sE(EE, mE) {
      return null !== iE(EE, mE)
    }

    function RE(EE, mE) {
      const XE = iE(EE, mE);
      XE && (hE(EE).delete(XE), JE())
    }

    function BE(EE) {
      QE(EE), "welcome" === EE && bE("welcome").forEach((EE => {
        const mE = CE[EE];
        mE && yE(mE)
      })), JE()
    }

    function fE(EE) {
      AE = {
        name: EE,
        stepsDone: new Set
      }, JE()
    }

    function KE() {
      (AE || 0 !== ME.size || 0 !== eE.size) && (AE = null, ME.clear(), eE.clear(), JE())
    }

    function gE(EE, mE) {
      const XE = mE ? EE : LE === EE ? null : LE;
      XE !== LE && (LE = XE, JE())
    }

    function WE(EE, mE) {
      PE.has(EE) === mE && (mE ? PE.delete(EE) : PE.add(EE), JE())
    }

    function xE(EE) {
      return oE.add(EE), () => {
        oE.delete(EE)
      }
    }
  },
  41218: (EE, mE, XE) => {
    XE.d(mE, {
      D: () => JE,
      E: () => PE,
      I: () => oE,
      K: () => yE,
      b: () => OE,
      c: () => ME,
      f: () => lE,
      h: () => eE,
      j: () => TE,
      m: () => cE,
      p: () => bE,
      s: () => pE,
      v: () => CE,
      z: () => IE
    });
    var uE = XE(2595);
    const OE = [{
      numLines: 7,
      charsPerLine: 16,
      uiFontSize: 3.3,
      ingameFontSize: 25
    }, {
      numLines: 5,
      charsPerLine: 11,
      uiFontSize: 4.6,
      ingameFontSize: 36
    }, {
      numLines: 3,
      charsPerLine: 7,
      uiFontSize: 7.5,
      ingameFontSize: 58
    }];

    function pE(EE) {
      return (0, uE.o)(EE.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function lE(EE, mE) {
      const {
        numLines: XE,
        charsPerLine: uE
      } = OE[mE];
      return HE(EE, XE, uE, !1)
    }
    const UE = 7 / 8,
      DE = .25,
      qE = 8;

    function CE(EE, mE) {
      return {
        width: Math.min(EE, qE) - 2 * DE,
        height: Math.min(mE, qE) - 2 * DE
      }
    }

    function IE(EE, mE, XE) {
      const uE = CE(EE, mE),
        {
          numLines: pE,
          charsPerLine: lE
        } = OE[XE];
      return {
        numLines: Math.max(1, Math.floor(pE / UE * uE.height)),
        charsPerLine: Math.max(1, Math.floor(lE * uE.width))
      }
    }

    function cE(EE, mE, XE, uE) {
      const {
        numLines: OE,
        charsPerLine: pE
      } = IE(XE, uE, mE);
      return HE(EE, OE, pE, !1)
    }
    const LE = Math.max(...OE.map(((EE, mE) => {
        const {
          numLines: XE,
          charsPerLine: uE
        } = IE(qE, qE, mE);
        return XE * (3 * uE + 1)
      }))),
      ME = (Math.max(17e3, LE + 1e3), 32e3);

    function eE(EE) {
      return EE.slice(0, ME)
    }
    const AE = 512e3,
      PE = 64,
      oE = AE;

    function JE(EE) {
      const mE = Math.max(0, oE - EE);
      return Math.min(AE, mE)
    }

    function TE(EE, mE) {
      return EE.slice(0, JE(mE))
    }
    const yE = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      PD: {
        numLines: 1,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      nameTag: {
        numLines: 1,
        charsPerLine: 13,
        uiFontSize: 4.6
      }
    };

    function bE(EE, mE) {
      const {
        numLines: XE,
        charsPerLine: uE
      } = yE[mE];
      return HE(EE, XE, uE, !1)
    }

    function HE(EE, mE, XE, uE, OE) {
      (OE || uE) && (EE = EE.slice(0, null !== OE && void 0 !== OE ? OE : mE * XE));
      const pE = EE.split("\n");
      if (pE.length > mE && pE.splice(mE, pE.length - mE), !uE)
        for (let lE = 0; lE < pE.length; lE++) {
          const EE = pE[lE];
          EE.length > XE && (pE[lE] = EE.substring(0, XE), pE.length < mE && pE.splice(lE + 1, 0, EE.substring(XE)))
        }
      return pE.join("\n")
    }
  },
  42179: (EE, mE, XE) => {
    function uE(EE, mE) {
      return null === EE || null === mE ? EE === mE : EE[0] === mE[0] && EE[1] === mE[1] && EE[2] === mE[2]
    }

    function OE(EE) {
      return [EE[0] + .5, EE[1] + .5, EE[2] + .5]
    }
    XE.d(mE, {
      d: () => OE,
      f: () => uE
    })
  },
  42113: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => DE,
      h: () => UE
    });
    const uE = {
        files: {
          "debugLog.ts": "export function debugLog(message: string): void {\n\tconsole.log(`[debug] ${message}`)\n}\n",
          "index.ts": 'import type { PlayerId } from "@bloxd"\nimport { debugLog } from "./debugLog"\n\nonPlayerJoin = (player: PlayerId) => {\n\tapi.log(`Player ${player} joined - Love from Debug Plugin!`)\n}\n\nexport { debugLog }\n'
        },
        dependencies: [],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  debugLog: () => debugLog\n});\nmodule.exports = __toCommonJS(index_exports);\n\n// world-code-plugin:debugLog.ts\nfunction debugLog(message) {\n  console.log(`[debug] ${message}`);\n}\n\n// world-code-plugin:index.ts\nonPlayerJoin = (player) => {\n  api.log(`Player ${player} joined - Love from Debug Plugin!`);\n};\n',
        types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
      },
      OE = {
        files: {
          "index.ts": 'import type { CustomTextStyling, DialogueText, PlayerId, SpeechVoice } from "@bloxd"\nimport { clearTimeout, setTimeout, TimeoutId } from "@plugins/helpers"\n\n/** Long enough to read most lines once they have appeared. */\nconst DEFAULT_DURATION_MS = 6000\n\nexport type DialogueOpts = {\n\t/** Shown above the line, such as a name. */\n\tspeakerName?: string | CustomTextStyling\n\t/** A preset such as "regular" or "gruff", or every synth parameter. Omit for a silent line. */\n\tvoice?: SpeechVoice\n\t/** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n\tdurationMs?: number\n}\n\nconst hideTimeouts: Record<PlayerId, TimeoutId> = {}\n\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item\'s icon inline\n * @param opts - The speaker\'s name, the voice that reads it out, and how long it stays up\n */\nexport function sayDialogue(playerId: PlayerId, text: DialogueText, opts: DialogueOpts = {}) {\n\tif (hideTimeouts[playerId] !== undefined) {\n\t\tclearTimeout(hideTimeouts[playerId])\n\t\t// Cleared first, so a line said again replays rather than matching the value already set\n\t\tapi.setClientOption(playerId, "dialogue", null)\n\t}\n\tapi.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice })\n\thideTimeouts[playerId] = setTimeout(\n\t\t() => {\n\t\t\tclearDialogue(playerId)\n\t\t},\n\t\topts.durationMs ?? DEFAULT_DURATION_MS,\n\t\tplayerId,\n\t)\n}\n\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\nexport function clearDialogue(playerId: PlayerId) {\n\tif (hideTimeouts[playerId] === undefined) {\n\t\treturn\n\t}\n\tclearTimeout(hideTimeouts[playerId])\n\tdelete hideTimeouts[playerId]\n\tapi.setClientOption(playerId, "dialogue", null)\n}\n\nonPlayerLeave = (playerId: PlayerId) => {\n\tdelete hideTimeouts[playerId]\n}\n'
        },
        dependencies: ["helpers"],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  clearDialogue: () => clearDialogue,\n  sayDialogue: () => sayDialogue\n});\nmodule.exports = __toCommonJS(index_exports);\nvar import_helpers = require("@plugins/helpers");\nvar DEFAULT_DURATION_MS = 6e3;\nvar hideTimeouts = {};\nfunction sayDialogue(playerId, text, opts = {}) {\n  if (hideTimeouts[playerId] !== void 0) {\n    (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n    api.setClientOption(playerId, "dialogue", null);\n  }\n  api.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice });\n  hideTimeouts[playerId] = (0, import_helpers.setTimeout)(\n    () => {\n      clearDialogue(playerId);\n    },\n    opts.durationMs ?? DEFAULT_DURATION_MS,\n    playerId\n  );\n}\nfunction clearDialogue(playerId) {\n  if (hideTimeouts[playerId] === void 0) {\n    return;\n  }\n  (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n  delete hideTimeouts[playerId];\n  api.setClientOption(playerId, "dialogue", null);\n}\nonPlayerLeave = (playerId) => {\n  delete hideTimeouts[playerId];\n};\n',
        types: "import { CustomTextStyling, SpeechVoice, PlayerId, DialogueText } from '@bloxd';\n\ntype DialogueOpts = {\n    /** Shown above the line, such as a name. */\n    speakerName?: string | CustomTextStyling;\n    /** A preset such as \"regular\" or \"gruff\", or every synth parameter. Omit for a silent line. */\n    voice?: SpeechVoice;\n    /** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n    durationMs?: number;\n};\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item's icon inline\n * @param opts - The speaker's name, the voice that reads it out, and how long it stays up\n */\ndeclare function sayDialogue(playerId: PlayerId, text: DialogueText, opts?: DialogueOpts): void;\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\ndeclare function clearDialogue(playerId: PlayerId): void;\n\nexport { clearDialogue, sayDialogue };\nexport type { DialogueOpts };\n"
      },
      pE = {
        files: {
          "chunk.ts": 'import { setTimeout } from "./timers"\n\n/**\n * Forces a chunk to be loaded.\n * @param x - The x coordinate of the chunk\n * @param y - The y coordinate of the chunk\n * @param z - The z coordinate of the chunk\n * @param onLoaded - The function to call when the chunk is loaded\n */\nexport function forceLoadChunk(x: number, y: number, z: number, onLoaded: () => void) {\n\tconst block = api.getBlock(x, y, z)\n\tif (block !== "Unloaded") {\n\t\tonLoaded()\n\t\treturn\n\t}\n\n\tsetTimeout(() => {\n\t\tforceLoadChunk(x, y, z, onLoaded)\n\t}, 100)\n}\n',
          "index.ts": 'import { handleTimers } from "./timers"\n\ntick = () => {\n\thandleTimers()\n}\n\nexport { setTimeout, setInterval, clearTimeout, clearInterval } from "./timers"\nexport type { TimeoutId, IntervalId } from "./timers"\nexport { forceLoadChunk } from "./chunk"\nexport { randomInt, shuffleArray, getRandomItem } from "./random"\n',
          "random.ts": "/**\n * Generates a random integer between min and max, inclusive.\n * @param min - The minimum value.\n * @param max - The maximum value.\n * @param includeMax - Whether to include the max value in the range. Defaults to false.\n * @returns A random integer between min and max, inclusive.\n */\nexport function randomInt(min: number, max: number, includeMax: boolean = false): number {\n\treturn Math.floor(Math.random() * (max - min + (includeMax ? 1 : 0))) + min\n}\n\n/**\n * Shuffles an array in place.\n * @param array - The array to shuffle.\n * @returns The shuffled array.\n */\nexport function shuffleArray<T>(array: T[]): T[] {\n\tfor (let i = 0; i < array.length; i++) {\n\t\tconst j = randomInt(i, array.length)\n\t\t;[array[i], array[j]] = [array[j], array[i]]\n\t}\n\treturn array\n}\n\n/**\n * Gets a random item from an array.\n * @param array - The array to get a random item from.\n * @returns A random item from the array.\n */\nexport function getRandomItem<T extends readonly any[]>(array: T): T[number]\nexport function getRandomItem<T>(array: readonly T[] | T[]): T | undefined {\n\treturn array[randomInt(0, array.length)]\n}\n",
          "timers.ts": 'import { PlayerId } from "@bloxd"\n\ndeclare const __brand: unique symbol\ntype Branded<T, B> = T & { [__brand]: B }\nexport type TimeoutId = Branded<number, "TimeoutId">\nexport type IntervalId = Branded<number, "IntervalId">\n\nlet nextTimeoutId: number = 1\nlet nextIntervalId: number = 1\ntype Callback = {\n\tcallback: () => void\n\tcallAt: number\n\tinterval?: number\n\tplayerId?: PlayerId\n}\nconst timeouts: Record<TimeoutId, Callback> = {}\nconst intervals: Record<IntervalId, Callback> = {}\n\n/**\n * Registers a function to be called after a delay.\n * @param callback - The callback to call when the timeout expires\n * @param delay - The delay in milliseconds before the callback is called\n * @param playerId - Optional playerId to tie the timeout to. If the player leaves, this timeout will be cleared\n * @returns The timeout id\n */\nexport function setTimeout(callback: () => void, delay: number, playerId?: PlayerId): TimeoutId {\n\tconst id = nextTimeoutId++\n\ttimeouts[id] = { callback, callAt: api.now() + delay, playerId }\n\treturn id as TimeoutId\n}\n\n/**\n * Registers a function to be called repeatedly every interval.\n * @param callback - The callback to call when the interval expires\n * @param interval - The interval in milliseconds before the callback is called\n * @param playerId - Optional playerId to tie the interval to. If the player leaves, this interval will be stopped\n * @returns The interval id\n */\nexport function setInterval(callback: () => void, interval: number, playerId?: PlayerId): IntervalId {\n\tconst id = nextIntervalId++\n\tintervals[id] = { callback, callAt: api.now() + interval, interval, playerId }\n\treturn id as IntervalId\n}\n\n/**\n * Clears a timeout.\n * @param id - The id of the timeout to clear\n */\nexport function clearTimeout(id: TimeoutId) {\n\tdelete timeouts[id]\n}\n\n/**\n * Clears an interval.\n * @param id - The id of the interval to clear\n */\nexport function clearInterval(id: IntervalId) {\n\tdelete intervals[id]\n}\n\nexport function handleTimers() {\n\tconst now = api.now()\n\tfor (const timeoutId in timeouts) {\n\t\tconst callback = timeouts[timeoutId]\n\t\tif (callback.callAt <= now) {\n\t\t\tif (!callback.playerId || api.checkValid(callback.playerId)) {\n\t\t\t\ttry {\n\t\t\t\t\tcallback.callback()\n\t\t\t\t} catch (e) {\n\t\t\t\t\tapi.log(`Error in timeout callback ${timeoutId}: ${e}`)\n\t\t\t\t}\n\t\t\t}\n\t\t\tdelete timeouts[timeoutId]\n\t\t}\n\t}\n\tfor (const intervalId in intervals) {\n\t\tconst callback = intervals[intervalId]\n\t\tif (callback.callAt <= now) {\n\t\t\tif (callback.playerId && !api.checkValid(callback.playerId)) {\n\t\t\t\tdelete intervals[intervalId]\n\t\t\t\tcontinue\n\t\t\t}\n\n\t\t\ttry {\n\t\t\t\tcallback.callback()\n\t\t\t} catch (e) {\n\t\t\t\tapi.log(`Error in interval callback ${intervalId}: ${e}`)\n\t\t\t}\n\t\t\tcallback.callAt += callback.interval\n\t\t}\n\t}\n}\n'
        },
        dependencies: [],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  clearInterval: () => clearInterval,\n  clearTimeout: () => clearTimeout,\n  forceLoadChunk: () => forceLoadChunk,\n  getRandomItem: () => getRandomItem,\n  randomInt: () => randomInt,\n  setInterval: () => setInterval,\n  setTimeout: () => setTimeout,\n  shuffleArray: () => shuffleArray\n});\nmodule.exports = __toCommonJS(index_exports);\n\n// world-code-plugin:timers.ts\nvar nextTimeoutId = 1;\nvar nextIntervalId = 1;\nvar timeouts = {};\nvar intervals = {};\nfunction setTimeout(callback, delay, playerId) {\n  const id = nextTimeoutId++;\n  timeouts[id] = { callback, callAt: api.now() + delay, playerId };\n  return id;\n}\nfunction setInterval(callback, interval, playerId) {\n  const id = nextIntervalId++;\n  intervals[id] = { callback, callAt: api.now() + interval, interval, playerId };\n  return id;\n}\nfunction clearTimeout(id) {\n  delete timeouts[id];\n}\nfunction clearInterval(id) {\n  delete intervals[id];\n}\nfunction handleTimers() {\n  const now = api.now();\n  for (const timeoutId in timeouts) {\n    const callback = timeouts[timeoutId];\n    if (callback.callAt <= now) {\n      if (!callback.playerId || api.checkValid(callback.playerId)) {\n        try {\n          callback.callback();\n        } catch (e) {\n          api.log(`Error in timeout callback ${timeoutId}: ${e}`);\n        }\n      }\n      delete timeouts[timeoutId];\n    }\n  }\n  for (const intervalId in intervals) {\n    const callback = intervals[intervalId];\n    if (callback.callAt <= now) {\n      if (callback.playerId && !api.checkValid(callback.playerId)) {\n        delete intervals[intervalId];\n        continue;\n      }\n      try {\n        callback.callback();\n      } catch (e) {\n        api.log(`Error in interval callback ${intervalId}: ${e}`);\n      }\n      callback.callAt += callback.interval;\n    }\n  }\n}\n\n// world-code-plugin:chunk.ts\nfunction forceLoadChunk(x, y, z, onLoaded) {\n  const block = api.getBlock(x, y, z);\n  if (block !== "Unloaded") {\n    onLoaded();\n    return;\n  }\n  setTimeout(() => {\n    forceLoadChunk(x, y, z, onLoaded);\n  }, 100);\n}\n\n// world-code-plugin:random.ts\nfunction randomInt(min, max, includeMax = false) {\n  return Math.floor(Math.random() * (max - min + (includeMax ? 1 : 0))) + min;\n}\nfunction shuffleArray(array) {\n  for (let i = 0; i < array.length; i++) {\n    const j = randomInt(i, array.length);\n    [array[i], array[j]] = [array[j], array[i]];\n  }\n  return array;\n}\nfunction getRandomItem(array) {\n  return array[randomInt(0, array.length)];\n}\n\n// world-code-plugin:index.ts\ntick = () => {\n  handleTimers();\n};\n',
        types: 'import { PlayerId } from \'@bloxd\';\n\ndeclare const __brand: unique symbol;\ntype Branded<T, B> = T & {\n    [__brand]: B;\n};\ntype TimeoutId = Branded<number, "TimeoutId">;\ntype IntervalId = Branded<number, "IntervalId">;\n/**\n * Registers a function to be called after a delay.\n * @param callback - The callback to call when the timeout expires\n * @param delay - The delay in milliseconds before the callback is called\n * @param playerId - Optional playerId to tie the timeout to. If the player leaves, this timeout will be cleared\n * @returns The timeout id\n */\ndeclare function setTimeout(callback: () => void, delay: number, playerId?: PlayerId): TimeoutId;\n/**\n * Registers a function to be called repeatedly every interval.\n * @param callback - The callback to call when the interval expires\n * @param interval - The interval in milliseconds before the callback is called\n * @param playerId - Optional playerId to tie the interval to. If the player leaves, this interval will be stopped\n * @returns The interval id\n */\ndeclare function setInterval(callback: () => void, interval: number, playerId?: PlayerId): IntervalId;\n/**\n * Clears a timeout.\n * @param id - The id of the timeout to clear\n */\ndeclare function clearTimeout(id: TimeoutId): void;\n/**\n * Clears an interval.\n * @param id - The id of the interval to clear\n */\ndeclare function clearInterval(id: IntervalId): void;\n\n/**\n * Forces a chunk to be loaded.\n * @param x - The x coordinate of the chunk\n * @param y - The y coordinate of the chunk\n * @param z - The z coordinate of the chunk\n * @param onLoaded - The function to call when the chunk is loaded\n */\ndeclare function forceLoadChunk(x: number, y: number, z: number, onLoaded: () => void): void;\n\n/**\n * Generates a random integer between min and max, inclusive.\n * @param min - The minimum value.\n * @param max - The maximum value.\n * @param includeMax - Whether to include the max value in the range. Defaults to false.\n * @returns A random integer between min and max, inclusive.\n */\ndeclare function randomInt(min: number, max: number, includeMax?: boolean): number;\n/**\n * Shuffles an array in place.\n * @param array - The array to shuffle.\n * @returns The shuffled array.\n */\ndeclare function shuffleArray<T>(array: T[]): T[];\n/**\n * Gets a random item from an array.\n * @param array - The array to get a random item from.\n * @returns A random item from the array.\n */\ndeclare function getRandomItem<T extends readonly any[]>(array: T): T[number];\n\nexport { clearInterval, clearTimeout, forceLoadChunk, getRandomItem, randomInt, setInterval, setTimeout, shuffleArray };\nexport type { IntervalId, TimeoutId };\n'
      },
      lE = {
        files: {
          "MapVoter.ts": 'import { PlayerId } from "@bloxd"\nimport { BaseMapInfo, BaseTeamInfo } from "./types"\nimport { SessionBasedPlayer } from "./SessionBasedPlayer"\nimport { shuffleArray, getRandomItem, setTimeout } from "@plugins/helpers"\n\nconst MAP_VOTING_CATEGORY = "__SBG_MAP_VOTING__"\nconst MAP_VOTING_ITEM_PREFIX = "__SBG_MAP_"\n\nconst MAP_OPTION_COUNT = 4\n\nexport class MapVoter<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>> {\n\tprivate possibleMapOptions: MapInfo[] = []\n\tprivate mapVotes: Record<PlayerId, MapInfo["name"]> = {}\n\tprivate mapVotingActive: boolean = false\n\n\tconstructor(\n\t\treadonly maps: readonly MapInfo[],\n\t\treadonly players: Record<PlayerId, SessionBasedPlayer<TeamInfo, MapInfo>>,\n\t) {}\n\n\tcreateMapVoting(): void {\n\t\tif (this.mapVotingActive) {\n\t\t\treturn\n\t\t}\n\t\tthis.mapVotingActive = true\n\t\tapi.configureShopCategory(MAP_VOTING_CATEGORY, {\n\t\t\tcustomTitle: "Map Voting",\n\t\t\tsortPriority: 0.5,\n\t\t})\n\n\t\t// Delete previous map options\n\t\tfor (const map of this.possibleMapOptions) {\n\t\t\tapi.deleteShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`)\n\t\t}\n\n\t\tconst possibleOptions = this.maps.slice()\n\t\tshuffleArray(possibleOptions)\n\t\tthis.possibleMapOptions = possibleOptions.slice(0, MAP_OPTION_COUNT)\n\t\tfor (const map of this.possibleMapOptions) {\n\t\t\tapi.createShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`, {\n\t\t\t\timage: map.icon,\n\t\t\t\tcustomTitle: map.name,\n\t\t\t\tcanBuy: true,\n\t\t\t\tbuyButtonText: "Votes: 0",\n\t\t\t})\n\t\t}\n\n\t\tsetTimeout(() => {\n\t\t\tfor (const playerId in this.players) {\n\t\t\t\tapi.openShop(playerId, false, MAP_VOTING_CATEGORY)\n\t\t\t}\n\t\t}, 100)\n\t}\n\n\tonMapVote(playerId: PlayerId, categoryKey: string, shopItemKey: string) {\n\t\tif (categoryKey !== MAP_VOTING_CATEGORY) {\n\t\t\treturn\n\t\t}\n\t\tif (!this.mapVotingActive) {\n\t\t\treturn\n\t\t}\n\t\tif (!shopItemKey.startsWith(MAP_VOTING_ITEM_PREFIX)) {\n\t\t\treturn\n\t\t}\n\t\tconst mapName = shopItemKey.replace(MAP_VOTING_ITEM_PREFIX, "")\n\t\tif (\n\t\t\t!this.possibleMapOptions.some((map) => {\n\t\t\t\treturn map.name === mapName\n\t\t\t})\n\t\t) {\n\t\t\treturn\n\t\t}\n\t\tconst hadVotedBefore = !!this.mapVotes[playerId]\n\t\tthis.mapVotes[playerId] = mapName\n\t\tthis.updateMapVotingForPlayer(playerId)\n\t\tthis.updateMapCountsForEveryone()\n\t\tif (!hadVotedBefore) {\n\t\t\tapi.openShop(playerId, true)\n\t\t}\n\t}\n\n\tonPlayerJoin(playerId: PlayerId) {\n\t\tif (!this.mapVotingActive) {\n\t\t\treturn\n\t\t}\n\t\tthis.updateMapVotingForPlayer(playerId)\n\t\tsetTimeout(\n\t\t\t() => {\n\t\t\t\tapi.openShop(playerId, false, MAP_VOTING_CATEGORY)\n\t\t\t},\n\t\t\t100,\n\t\t\tplayerId,\n\t\t)\n\t}\n\n\tonPlayerLeave(playerId: PlayerId) {\n\t\tif (!this.mapVotingActive) {\n\t\t\treturn\n\t\t}\n\t\tdelete this.mapVotes[playerId]\n\t\tthis.updateMapCountsForEveryone()\n\t}\n\n\tprivate updateMapCountsForEveryone() {\n\t\tfor (const map of this.possibleMapOptions) {\n\t\t\tconst votes = Object.values(this.mapVotes).filter((v) => {\n\t\t\t\treturn v === map.name\n\t\t\t}).length\n\t\t\tapi.updateShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`, {\n\t\t\t\tbuyButtonText: `Votes: ${votes}`,\n\t\t\t})\n\t\t}\n\t}\n\tprivate updateMapVotingForPlayer(playerId: PlayerId) {\n\t\tapi.configureShopCategoryForPlayer(playerId, MAP_VOTING_CATEGORY, {\n\t\t\tredDot: !this.mapVotes[playerId],\n\t\t})\n\t\tfor (const map of this.possibleMapOptions) {\n\t\t\tapi.updateShopItemForPlayer(playerId, MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`, {\n\t\t\t\tcanBuy: this.mapVotes[playerId] !== map.name,\n\t\t\t\tisSelected: this.mapVotes[playerId] === map.name,\n\t\t\t})\n\t\t}\n\t}\n\n\tendMapVoting() {\n\t\tif (!this.mapVotingActive) {\n\t\t\treturn\n\t\t}\n\t\tthis.mapVotingActive = false\n\t\tfor (const map of this.possibleMapOptions) {\n\t\t\tapi.deleteShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`)\n\t\t}\n\t\tthis.possibleMapOptions = []\n\t\tthis.mapVotes = {}\n\t}\n\n\tchooseMap(): MapInfo {\n\t\tif (!this.mapVotingActive) {\n\t\t\treturn null\n\t\t}\n\t\tconst votedPlayers = Object.keys(this.mapVotes)\n\t\tif (votedPlayers.length === 0) {\n\t\t\treturn getRandomItem(this.possibleMapOptions)\n\t\t}\n\n\t\tconst randomPlayer = getRandomItem(votedPlayers)\n\t\tconst choice = this.mapVotes[randomPlayer]\n\t\treturn this.maps.find((map) => {\n\t\t\treturn map.name === choice\n\t\t})\n\t}\n}\n',
          "SessionBasedGame.ts": 'import { BaseTeamInfo, BaseMapInfo, SessionBasedGameSetupOptions, MapSource } from "./types"\nimport { SessionBasedPlayer } from "./SessionBasedPlayer"\nimport { BlockName, CustomTextStyling, PlayerId, Pos } from "@bloxd"\nimport { style, getDimensions, getLowHigh, displayMs, getSourceRect } from "./helpers"\nimport { forceLoadChunk, setInterval, setTimeout, shuffleArray, getRandomItem } from "@plugins/helpers"\nimport { MapVoter } from "./MapVoter"\n\nexport class SessionBasedGame<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>, Player extends SessionBasedPlayer<TeamInfo, MapInfo>> {\n\tgamePhase: "beforeGame" | "inGame" | "gameFinished" = "beforeGame"\n\tprivate startingRound = false\n\tprivate players: Record<PlayerId, Player> = {}\n\tmap: MapInfo | null = null\n\tprivate gameStartTime: number = 0\n\tprivate startGameAt: number = Infinity\n\tprivate endGameAt: number = Infinity\n\tprivate mapVoter: MapVoter<TeamInfo, MapInfo>\n\t/** Bumped by each loadMap, so a paste or clear still waiting on a chunk to load can\'t overwrite the next map */\n\tprivate mapLoadGeneration = 0\n\n\tmessageColours = {\n\t\terror: "#ff0000",\n\t\tsuccess: "#00ff00",\n\t\tinfo: "#ffffff",\n\t}\n\n\tprivate get playersForFullLobby() {\n\t\treturn this.gameOptions.teams.reduce((a, b) => {\n\t\t\treturn a + b.maxPlayers\n\t\t}, 0)\n\t}\n\n\tprivate get playerCount() {\n\t\treturn Object.keys(this.players).length\n\t}\n\n\tconstructor(readonly gameOptions: Required<SessionBasedGameSetupOptions<TeamInfo, MapInfo, Player>>) {\n\t\tthis.mapVoter = new MapVoter(this.gameOptions.maps, this.players)\n\t\tthis.resetGame(false)\n\t\tsetInterval(() => {\n\t\t\tthis.sendRightInfoText()\n\t\t}, 1000)\n\t}\n\n\t/**\n\t * Gets the player object for a given player ID.\n\t * @param playerId The player ID to get the player for\n\t */\n\tgetPlayer(playerId: PlayerId) {\n\t\treturn this.players[playerId]\n\t}\n\n\t/**\n\t * Gets all the players in the game, including spectators.\n\t * @returns An iterator of all the players in the game.\n\t */\n\t*getPlayers(): Generator<Player> {\n\t\tfor (const playerId in this.players) {\n\t\t\tyield this.players[playerId]\n\t\t}\n\t}\n\n\tgetStartingInText(): string | CustomTextStyling {\n\t\tif (this.gamePhase !== "beforeGame") {\n\t\t\treturn []\n\t\t}\n\t\tconst timeLeft = this.startGameAt - api.now()\n\t\tif (timeLeft < 0) {\n\t\t\treturn []\n\t\t}\n\t\treturn [\n\t\t\t...style({ translationKey: "sessionBasedGame:startingIn" }, this.messageColours.info),\n\t\t\t" ",\n\t\t\t...style(`${displayMs(timeLeft)}`, timeLeft < 10_000 ? this.messageColours.success : this.messageColours.info),\n\t\t]\n\t}\n\t/**\n\t * Gives all players coloured armour based on their team name. Spectators will get black armour.\n\t * If their team name is not a valid colour, they will be skipped.\n\t */\n\tgiveColouredArmourToEveryone() {\n\t\tfor (const playerId in this.players) {\n\t\t\tconst player = this.players[playerId]\n\t\t\tconst prefix = player.team ? player.team.name : "Black"\n\t\t\ttry {\n\t\t\t\tapi.setItemSlot(playerId, 46, `${prefix} Wood Helmet`)\n\t\t\t\tapi.setItemSlot(playerId, 47, `${prefix} Wood Chestplate`)\n\t\t\t\tapi.setItemSlot(playerId, 48, `${prefix} Wood Gauntlets`)\n\t\t\t\tapi.setItemSlot(playerId, 49, `${prefix} Wood Leggings`)\n\t\t\t\tapi.setItemSlot(playerId, 50, `${prefix} Wood Boots`)\n\t\t\t} catch (e) {\n\t\t\t\tapi.log(`Error giving coloured armour to player ${playerId}: ${e}`)\n\t\t\t}\n\t\t}\n\t}\n\n\tonPlayerJoin(playerId: PlayerId) {\n\t\tthis.players[playerId] = new this.gameOptions.playerConstructor(playerId, this)\n\t\tthis.mapVoter.onPlayerJoin(playerId)\n\t\tthis.updateTimeTillStart()\n\t}\n\n\tonPlayerLeave(playerId: PlayerId) {\n\t\tif (!this.players[playerId]) {\n\t\t\treturn\n\t\t}\n\t\tif (this.gamePhase === "beforeGame") {\n\t\t\tconst requestedTeam = this.players[playerId].requestedTeam\n\t\t\tif (requestedTeam) {\n\t\t\t\tthis.placeTeamPad(requestedTeam.name, false)\n\t\t\t}\n\t\t}\n\t\tdelete this.players[playerId]\n\t\tthis.checkWin()\n\t\tthis.mapVoter.onPlayerLeave(playerId)\n\t}\n\n\tonPlayerDie(playerId: PlayerId) {\n\t\tthis.checkWin()\n\t}\n\n\tcheckWin() {\n\t\tif (this.gamePhase !== "inGame") {\n\t\t\treturn\n\t\t}\n\t\tconst teamsAlive = this.getTeamsAlive()\n\t\tif (teamsAlive.length === 1) {\n\t\t\tthis.makeTeamWin(teamsAlive[0])\n\t\t}\n\t}\n\n\tonPlayerChat(playerId: PlayerId, message: string) {\n\t\treturn this.players[playerId].onMessage()\n\t}\n\n\tonPlayerBoughtShopItem(playerId: PlayerId, categoryKey: string, itemKey: string) {\n\t\tthis.mapVoter.onMapVote(playerId, categoryKey, itemKey)\n\t}\n\n\t/**\n\t * A match\'s spectators may not hit mobs: each new mob turns every player\'s canAttack on for it, so the spectator\'s own\n\t * canAttack settings can\'t stop them. Lobby players, who also carry isSpectating, still may.\n\t */\n\tonPlayerDamagingMob(playerId: PlayerId): "preventDamage" | undefined {\n\t\tif (this.gamePhase !== "beforeGame" && this.players[playerId]?.isSpectating) {\n\t\t\treturn "preventDamage"\n\t\t}\n\t\treturn undefined\n\t}\n\n\ttick() {\n\t\tthis.checkGameTransition()\n\t}\n\n\tprivate getTeamsAlive() {\n\t\tconst teamsAlive: TeamInfo[] = []\n\t\tfor (const playerId in this.players) {\n\t\t\tconst player = this.players[playerId]\n\t\t\tif (player.team && !teamsAlive.includes(player.team)) {\n\t\t\t\tteamsAlive.push(player.team)\n\t\t\t}\n\t\t}\n\t\treturn teamsAlive\n\t}\n\n\tprivate updateTimeTillStart() {\n\t\tif (this.gamePhase === "beforeGame" && this.playerCount >= this.playersForFullLobby) {\n\t\t\tthis.setStartGame(this.gameOptions.fullLobbyStartInSecs)\n\t\t}\n\t}\n\n\tprivate setStartGame(startInSecs: number) {\n\t\tconst newStartAt = api.now() + startInSecs * 1000\n\t\tthis.startGameAt = Math.min(this.startGameAt, newStartAt)\n\t\tapi.broadcastMessage(style(`Starting in ${startInSecs}s...`, this.messageColours.info))\n\t}\n\n\tprivate checkGameTransition() {\n\t\tif (this.gamePhase === "beforeGame") {\n\t\t\tconst timeLeft = this.startGameAt - api.now()\n\t\t\tif (timeLeft < 0) {\n\t\t\t\tif (this.playerCount < 2) {\n\t\t\t\t\tapi.broadcastMessage(style("Not enough players to start game", this.messageColours.error))\n\t\t\t\t\tthis.startGameAt = Infinity\n\t\t\t\t\tthis.setStartGame(this.gameOptions.emptyLobbyStartInSecs)\n\t\t\t\t} else {\n\t\t\t\t\tthis.startGame()\n\t\t\t\t}\n\t\t\t\treturn\n\t\t\t} else if (timeLeft < 5_000) {\n\t\t\t\tconst secsLeft = Math.ceil(timeLeft / 1000)\n\t\t\t\tfor (const playerId in this.players) {\n\t\t\t\t\tapi.setClientOption(playerId, "middleTextUpper", style(`Game starts in ${secsLeft} seconds`, this.messageColours.info))\n\t\t\t\t}\n\t\t\t} else {\n\t\t\t\tfor (const playerId in this.players) {\n\t\t\t\t\tapi.setClientOption(playerId, "middleTextUpper", [])\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t\tif (this.gamePhase === "gameFinished") {\n\t\t\tconst timeLeft = this.endGameAt - api.now()\n\t\t\tif (timeLeft < 0) {\n\t\t\t\tthis.resetGame(true)\n\t\t\t} else if (timeLeft < 5_000) {\n\t\t\t\tconst secsLeft = Math.ceil(timeLeft / 1000)\n\t\t\t\tfor (const playerId in this.players) {\n\t\t\t\t\tapi.setClientOption(playerId, "middleTextUpper", style(`Game ends in ${secsLeft} seconds`, this.messageColours.info))\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}\n\n\tprivate sendRightInfoText() {\n\t\tfor (const playerId in this.players) {\n\t\t\tconst rightInfoText = this.gameOptions.getRightInfoText(this.players[playerId])\n\t\t\tif (rightInfoText) {\n\t\t\t\tapi.setClientOption(playerId, "RightInfoText", rightInfoText)\n\t\t\t}\n\t\t}\n\t}\n\n\tprivate loadMap(source: MapSource) {\n\t\tconst rect = getSourceRect(source)\n\t\tconst mapDimensions = getDimensions(rect)\n\t\tconst { low: mapLow } = getLowHigh(rect)\n\n\t\tconst { low: playAreaLow, high: playAreaHigh } = getLowHigh(this.gameOptions.playAreaRect)\n\t\tconst generation = ++this.mapLoadGeneration\n\t\tconst isCurrent = () => {\n\t\t\treturn generation === this.mapLoadGeneration\n\t\t}\n\n\t\tfor (let x = 0; x < mapDimensions.l; x += 32) {\n\t\t\tfor (let y = 0; y < mapDimensions.w; y += 32) {\n\t\t\t\tfor (let z = 0; z < mapDimensions.h; z += 32) {\n\t\t\t\t\tconst mapChunkPos: Pos = [mapLow[0] + x, mapLow[1] + y, mapLow[2] + z]\n\t\t\t\t\tconst playAreaChunkPos: Pos = [playAreaLow[0] + x, playAreaLow[1] + y, playAreaLow[2] + z]\n\n\t\t\t\t\tif (source.schematic !== undefined) {\n\t\t\t\t\t\tapi.setChunkAsSchematic(source.schematic, mapChunkPos, playAreaChunkPos)\n\t\t\t\t\t} else {\n\t\t\t\t\t\tforceLoadChunk(mapChunkPos[0], mapChunkPos[1], mapChunkPos[2], () => {\n\t\t\t\t\t\t\tif (isCurrent()) {\n\t\t\t\t\t\t\t\tapi.copyChunk(mapChunkPos, playAreaChunkPos)\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t})\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\n\t\t// Replace the rest of the play area with air\n\t\tconst mapEnd: Pos = [playAreaLow[0] + mapDimensions.l, playAreaLow[1] + mapDimensions.w, playAreaLow[2] + mapDimensions.h]\n\t\tclearPlayAreaOutsideSource(playAreaLow, playAreaHigh, mapEnd, isCurrent)\n\t}\n\n\tprivate startGame() {\n\t\tapi.setMaxPlayers(1, this.playersForFullLobby + this.gameOptions.maxSpectators)\n\n\t\tthis.assignTeams()\n\n\t\tthis.map = null\n\t\tif (this.gameOptions.mapVotingEnabled) {\n\t\t\tthis.map = this.mapVoter.chooseMap()\n\t\t\tthis.mapVoter.endMapVoting()\n\t\t}\n\n\t\tif (!this.map) {\n\t\t\tthis.map = getRandomItem(this.gameOptions.maps)\n\t\t}\n\n\t\t// finally: a throw here leaves the game in beforeGame, and a startingRound stuck true\n\t\t// would fade every player in the lobby it resets to\n\t\tthis.startingRound = true\n\t\ttry {\n\t\t\tfor (const playerId in this.players) {\n\t\t\t\tapi.setClientOption(playerId, "middleTextUpper", [])\n\t\t\t\tif (this.players[playerId].team) {\n\t\t\t\t\tthis.players[playerId].startPlaying()\n\t\t\t\t} else {\n\t\t\t\t\tthis.players[playerId].startSpectating()\n\t\t\t\t}\n\t\t\t}\n\n\t\t\tthis.loadMap(this.map.source)\n\n\t\t\tthis.gameStartTime = api.now()\n\t\t\tthis.gamePhase = "inGame"\n\t\t} finally {\n\t\t\tthis.startingRound = false\n\t\t}\n\t\tthis.gameOptions.onStart()\n\t}\n\n\t/**\n\t * Whether spectators should render faded. gamePhase can\'t be read directly: it only flips to\n\t * "inGame" once startGame() has started every player, and the sit-out spectators it makes\n\t * along the way need fading too.\n\t */\n\tspectatorsAreFaded(): boolean {\n\t\treturn this.startingRound || this.gamePhase === "inGame"\n\t}\n\n\tprivate assignTeams() {\n\t\tconst teamCounts = Object.fromEntries(\n\t\t\tthis.gameOptions.teams.map((team) => {\n\t\t\t\treturn [team.name, 0]\n\t\t\t}),\n\t\t) as Record<string, number>\n\t\tconst requestedPlayers: PlayerId[] = []\n\t\tconst unrequestedPlayers: PlayerId[] = []\n\t\tfor (const playerId in this.players) {\n\t\t\tconst player = this.players[playerId]\n\t\t\tif (player.requestedTeam) {\n\t\t\t\trequestedPlayers.push(playerId)\n\t\t\t} else {\n\t\t\t\tunrequestedPlayers.push(playerId)\n\t\t\t}\n\t\t}\n\t\tshuffleArray(unrequestedPlayers)\n\t\tconst playerIds = [...requestedPlayers, ...unrequestedPlayers]\n\t\tfor (const playerId of playerIds) {\n\t\t\tconst player = this.players[playerId]\n\t\t\tif (player.requestedTeam) {\n\t\t\t\tplayer.team = player.requestedTeam\n\t\t\t\tteamCounts[player.requestedTeam.name]++\n\t\t\t\tcontinue\n\t\t\t}\n\t\t\tlet smallestTeamPlayers = Infinity\n\t\t\tlet smallestTeam: TeamInfo | null = null\n\t\t\tfor (const team of this.gameOptions.teams) {\n\t\t\t\tconst numOnTeam = teamCounts[team.name]\n\t\t\t\tif (numOnTeam < smallestTeamPlayers && numOnTeam < team.maxPlayers) {\n\t\t\t\t\tsmallestTeamPlayers = numOnTeam\n\t\t\t\t\tsmallestTeam = team\n\t\t\t\t}\n\t\t\t}\n\t\t\tif (smallestTeam === null) {\n\t\t\t\tcontinue\n\t\t\t}\n\t\t\tthis.players[playerId].team = smallestTeam\n\t\t\tteamCounts[smallestTeam.name]++\n\t\t}\n\t}\n\n\t/**\n\t * Manually sets a team to win the game. Will begin the game reset timer to restart the game.#\n\t * Automatically called when there is only one team left.\n\t * @param winningTeam - The team object that won the game.\n\t */\n\tmakeTeamWin(winningTeam: TeamInfo | null) {\n\t\tif (this.gamePhase !== "inGame") {\n\t\t\treturn\n\t\t}\n\t\tthis.gamePhase = "gameFinished"\n\t\tthis.gameOptions.onFinish(winningTeam)\n\t\tthis.endGameAt = api.now() + this.gameOptions.gameResetInSecs * 1000\n\t}\n\n\tprivate resetGame(restart: boolean) {\n\t\tthis.gamePhase = "beforeGame"\n\t\tthis.startGameAt = Infinity\n\t\tthis.endGameAt = Infinity\n\t\tfor (const playerId in this.players) {\n\t\t\tconst player = this.players[playerId]\n\t\t\tplayer.startSpectating()\n\t\t\tplayer.requestedTeam = null\n\t\t\tif (restart) {\n\t\t\t\tapi.killLifeform(playerId)\n\t\t\t}\n\t\t}\n\t\tapi.setMaxPlayers(this.playersForFullLobby, this.playersForFullLobby + this.gameOptions.maxSpectators)\n\t\tthis.loadMap(this.gameOptions.lobby.source)\n\t\tif (this.gameOptions.lobby.teamPads) {\n\t\t\tthis.placeTeamPads()\n\t\t}\n\t\tthis.setStartGame(this.gameOptions.emptyLobbyStartInSecs)\n\t\tif (this.gameOptions.mapVotingEnabled) {\n\t\t\tthis.mapVoter.createMapVoting()\n\t\t}\n\t}\n\n\tonBlockStandStart(playerId: PlayerId, x: number, y: number, z: number, blockName: BlockName) {\n\t\tif (!this.gameOptions.lobby.teamPads) {\n\t\t\treturn\n\t\t}\n\t\tif (this.gamePhase !== "beforeGame") {\n\t\t\treturn\n\t\t}\n\t\tconst player = this.players[playerId]\n\t\tlet team: TeamInfo | null = null\n\t\tconst { low: playAreaLow, high: playAreaHigh } = getLowHigh(this.gameOptions.playAreaRect)\n\t\tfor (const teamPadName in this.gameOptions.lobby.teamPads) {\n\t\t\tconst teamPadInfo = this.gameOptions.lobby.teamPads[teamPadName]\n\t\t\tconst { low: rectLow, high: rectHigh } = getLowHigh(teamPadInfo.rect)\n\t\t\trectLow[0] += playAreaLow[0]\n\t\t\trectLow[1] += playAreaLow[1]\n\t\t\trectLow[2] += playAreaLow[2]\n\t\t\trectHigh[0] += playAreaLow[0]\n\t\t\trectHigh[1] += playAreaLow[1]\n\t\t\trectHigh[2] += playAreaLow[2]\n\t\t\tif (api.isInsideRect([x, y, z], rectLow, rectHigh)) {\n\t\t\t\tteam = this.gameOptions.teams.find((team) => {\n\t\t\t\t\treturn team.name === teamPadName\n\t\t\t\t})\n\t\t\t\tbreak\n\t\t\t}\n\t\t}\n\t\tif (!team) {\n\t\t\treturn\n\t\t}\n\n\t\tconst oldTeam = player.requestedTeam\n\t\tif (oldTeam === team) {\n\t\t\treturn\n\t\t}\n\n\t\tlet requestCount = 0\n\t\tfor (const playerId in this.players) {\n\t\t\tconst player = this.players[playerId]\n\t\t\tif (player.requestedTeam === team) {\n\t\t\t\trequestCount++\n\t\t\t}\n\t\t}\n\n\t\tif (player.qTextId) {\n\t\t\tapi.removeFromQueue(player.qTextId)\n\t\t}\n\t\tif (requestCount >= team.maxPlayers) {\n\t\t\tif (player.requestedTeam !== team) {\n\t\t\t\tplayer.qTextId = api.queueMiddleTextLower(playerId, style(`${team.name} team is full`, this.messageColours.error), 1000)\n\t\t\t}\n\t\t\t// Unneeded, but nice sanity check\n\t\t\tthis.placeTeamPad(team.name, true)\n\t\t\treturn\n\t\t}\n\n\t\tplayer.requestedTeam = team\n\n\t\tplayer.qTextId = api.queueMiddleTextLower(playerId, style(`${team.name} team selected`, this.messageColours.success), 1000)\n\t\tif (oldTeam !== team) {\n\t\t\tif (oldTeam) {\n\t\t\t\tthis.placeTeamPad(oldTeam.name, false)\n\t\t\t}\n\t\t\tconst isFull = requestCount + 1 >= team.maxPlayers\n\t\t\tthis.placeTeamPad(team.name, isFull)\n\t\t}\n\t}\n\n\tprivate placeTeamPad(teamName: string, full: boolean) {\n\t\tconst { low: playAreaLow } = getLowHigh(this.gameOptions.playAreaRect)\n\t\tconst { rect, emptyBlock, fullBlock } = this.gameOptions.lobby.teamPads[teamName]\n\t\t// Only force load the first chunk - assumes the rest of the chunk is already loaded\n\t\tconst { low: rectLow, high: rectHigh } = getLowHigh(rect)\n\t\tfor (let x = rectLow[0] + playAreaLow[0]; x <= rectHigh[0] + playAreaLow[0]; x += 32) {\n\t\t\tfor (let y = rectLow[1] + playAreaLow[1]; y <= rectHigh[1] + playAreaLow[1]; y += 32) {\n\t\t\t\tfor (let z = rectLow[2] + playAreaLow[2]; z <= rectHigh[2] + playAreaLow[2]; z += 32) {\n\t\t\t\t\tforceLoadChunk(x, y, z, () => {\n\t\t\t\t\t\tconst endX = Math.min(x + 31, rectHigh[0] + playAreaLow[0])\n\t\t\t\t\t\tconst endY = Math.min(y + 31, rectHigh[1] + playAreaLow[1])\n\t\t\t\t\t\tconst endZ = Math.min(z + 31, rectHigh[2] + playAreaLow[2])\n\t\t\t\t\t\tfillBox([x, y, z], [endX, endY, endZ], full ? fullBlock : emptyBlock)\n\t\t\t\t\t})\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}\n\n\tprivate placeTeamPads() {\n\t\tfor (const teamName in this.gameOptions.lobby.teamPads) {\n\t\t\tthis.placeTeamPad(teamName, false)\n\t\t}\n\t}\n}\n\n/**\n * Empties the play area outside the pasted source\'s [low, sourceHigh): every chunk of the chunk-aligned [low, high), and the\n * far faces at high, which players may build on too (setCanChangeBlockRect is inclusive). Clears one such chunk block by\n * block and copies it over the rest, as filling every leftover chunk that way could pass World Code\'s init time limit.\n */\nfunction clearPlayAreaOutsideSource(low: Pos, high: Pos, sourceHigh: Pos, isCurrent: () => boolean) {\n\tif (!(low[0] < high[0] && low[1] < high[1] && low[2] < high[2])) {\n\t\treturn\n\t}\n\tfillBox([high[0], low[1], low[2]], [high[0], high[1], high[2]], "Air")\n\tfillBox([low[0], high[1], low[2]], [high[0] - 1, high[1], high[2]], "Air")\n\tfillBox([low[0], low[1], high[2]], [high[0] - 1, high[1] - 1, high[2]], "Air")\n\n\tconst chunks: Pos[] = []\n\tfor (let x = low[0]; x < high[0]; x += 32) {\n\t\tfor (let y = low[1]; y < high[1]; y += 32) {\n\t\t\tfor (let z = low[2]; z < high[2]; z += 32) {\n\t\t\t\tif (x < sourceHigh[0] && y < sourceHigh[1] && z < sourceHigh[2]) {\n\t\t\t\t\tcontinue\n\t\t\t\t}\n\t\t\t\tchunks.push([x, y, z])\n\t\t\t}\n\t\t}\n\t}\n\tif (chunks.length === 0) {\n\t\treturn\n\t}\n\tconst clear = () => {\n\t\tif (!isCurrent()) {\n\t\t\treturn\n\t\t}\n\t\t// copyChunk skips an unloaded source: clear a loaded chunk, or wait for one (copying into an unloaded chunk works)\n\t\tconst emptyChunk = chunks.find((chunk) => {\n\t\t\treturn api.getBlock(chunk[0], chunk[1], chunk[2]) !== "Unloaded"\n\t\t})\n\t\tif (!emptyChunk) {\n\t\t\tsetTimeout(clear, 100)\n\t\t\treturn\n\t\t}\n\t\tfillBox(emptyChunk, [emptyChunk[0] + 31, emptyChunk[1] + 31, emptyChunk[2] + 31], "Air")\n\t\tfor (const chunk of chunks) {\n\t\t\tif (chunk !== emptyChunk) {\n\t\t\t\tapi.copyChunk(emptyChunk, chunk)\n\t\t\t}\n\t\t}\n\t}\n\tclear()\n}\n\nfunction fillBox(pos1: Pos, pos2: Pos, block: BlockName) {\n\t// api.setBlockRect caps at 360 blocks; slice along Z, then Y, then X so each call stays under the cap.\n\tconst maxRectVol = 360\n\tconst {\n\t\tlow: [x1, y1, z1],\n\t\thigh: [x2, y2, z2],\n\t} = getLowHigh([pos1, pos2])\n\tconst zSizeFull = z2 - z1 + 1\n\tconst zStep = Math.min(zSizeFull, maxRectVol)\n\tfor (let z = z1; z <= z2; z += zStep) {\n\t\tconst zEnd = Math.min(z2, z + zStep - 1)\n\t\tconst zSize = zEnd - z + 1\n\t\tconst yStep = Math.max(1, Math.floor(maxRectVol / zSize))\n\t\tfor (let y = y1; y <= y2; y += yStep) {\n\t\t\tconst yEnd = Math.min(y2, y + yStep - 1)\n\t\t\tconst yz = (yEnd - y + 1) * zSize\n\t\t\tconst xStep = Math.max(1, Math.floor(maxRectVol / yz))\n\t\t\tfor (let x = x1; x <= x2; x += xStep) {\n\t\t\t\tconst xEnd = Math.min(x2, x + xStep - 1)\n\t\t\t\tapi.setBlockRect([x, y, z], [xEnd, yEnd, zEnd], block)\n\t\t\t}\n\t\t}\n\t}\n}\n',
          "SessionBasedPlayer.ts": 'import { BaseTeamInfo, BaseMapInfo } from "./types"\nimport { ChatTags, PlayerId, Pos, RecursiveReadonly } from "@bloxd"\nimport { SessionBasedGame } from "./SessionBasedGame"\nimport { style, getLowHigh } from "./helpers"\n\n/** Opacity a spectator renders at. Only other spectators can see them, and themselves in third person. */\nexport const SPECTATOR_OPACITY = 0.5\n\nexport class SessionBasedPlayer<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>> {\n\tisSpectating = true\n\tteam: TeamInfo | null = null\n\trequestedTeam: TeamInfo | null = null\n\tqTextId: string | null = null\n\n\tconstructor(\n\t\treadonly playerId: PlayerId,\n\t\treadonly game: SessionBasedGame<TeamInfo, MapInfo, SessionBasedPlayer<TeamInfo, MapInfo>>,\n\t) {\n\t\tapi.setPlayerGamemode(this.playerId, "survival")\n\t\tthis.startSpectating()\n\t\tthis.spawn()\n\t}\n\n\tprivate spawn() {\n\t\tconst spawnPosition = this.onRespawnRequest()\n\t\tif (spawnPosition) {\n\t\t\tapi.setPosition(this.playerId, spawnPosition)\n\t\t}\n\t}\n\n\t/**\n\t * Sets the player as playing the game, setting their health, shields, and other settings.\n\t * Automatically called at the start of a game for players assigned to a team.\n\t */\n\tstartPlaying() {\n\t\tthis.isSpectating = false\n\t\tconst maxHealth = api.getClientOption(this.playerId, "maxHealth")\n\t\tapi.setHealth(this.playerId, maxHealth)\n\t\tif (api.getHealth(this.playerId) !== null) {\n\t\t\tapi.setShieldAmount(this.playerId, api.getClientOption(this.playerId, "initialShield"))\n\t\t}\n\t\tapi.setClientOptions(this.playerId, {\n\t\t\tinitialHealth: maxHealth,\n\t\t\tcreative: false,\n\t\t\tcanAltAction: true,\n\t\t\tcanChange: false,\n\t\t\tuseFullInventory: true,\n\t\t\tcantBreakError: "",\n\t\t\tcantBuildError: [{ str: { translationKey: "general:cantBuildHere" } }],\n\t\t\tcanPickUpItems: true,\n\t\t\tautoRespawn: true,\n\t\t\tsecsToRespawn: 5,\n\t\t\trespawnButtonText: "sessionBasedGame:spectate",\n\t\t\tusePlayAgainButton: true,\n\t\t})\n\t\tthis.updateOtherEntitySettings(false)\n\t\tapi.setCanChangeBlockRect(this.playerId, ...this.game.gameOptions.playAreaRect)\n\n\t\tif (this.team) {\n\t\t\tapi.setTargetedPlayerSettingForEveryone(this.playerId, "killfeedColour", this.team.colour, true)\n\t\t\tapi.setTargetedPlayerSettingForEveryone(this.playerId, "colorInLobbyLeaderboard", this.team.colour, true)\n\t\t}\n\n\t\tthis.spawn()\n\t}\n\n\t/**\n\t * Sets the player as spectating the game, resetting their health, shields, and other settings.\n\t * Automatically called at the start of a game for players not assigned to a team.\n\t * Call this function to turn a player into a spectator (for example, once they die).\n\t */\n\tstartSpectating() {\n\t\tthis.isSpectating = true\n\t\tthis.team = null\n\t\tconst isBeforeGame = this.game.gamePhase === "beforeGame"\n\t\tapi.setClientOptions(this.playerId, {\n\t\t\tcreative: !isBeforeGame,\n\t\t\tuseFullInventory: false,\n\t\t\tcanAltAction: isBeforeGame,\n\t\t\tcanChange: false,\n\t\t\tcantBreakError: [\n\t\t\t\t{ str: { translationKey: "sessionBasedGame:cantChangeBlocksWhileSpectating" }, style: { colour: this.game.messageColours.error } },\n\t\t\t],\n\t\t\tcantBuildError: [\n\t\t\t\t{ str: { translationKey: "sessionBasedGame:cantChangeBlocksWhileSpectating" }, style: { colour: this.game.messageColours.error } },\n\t\t\t],\n\t\t\tcanPickUpItems: true,\n\t\t\tautoRespawn: false,\n\t\t\tsecsToRespawn: 3,\n\t\t\trespawnButtonText: isBeforeGame ? "general:respawn" : "sessionBasedGame:spectate",\n\t\t\tusePlayAgainButton: true,\n\t\t})\n\t\tapi.setEveryoneSettingForPlayer(this.playerId, "canSee", true)\n\t\tthis.updateOtherEntitySettings(true)\n\t\tapi.resetCanChangeBlockRect(this.playerId, ...this.game.gameOptions.playAreaRect)\n\n\t\tfor (const effect of api.getEffects(this.playerId)) {\n\t\t\tapi.removeEffect(this.playerId, effect)\n\t\t}\n\t\tapi.clearInventory(this.playerId)\n\n\t\tthis.game.checkWin()\n\t}\n\n\tprivate updateOtherEntitySettings(isSpectating: boolean) {\n\t\t// pass in isSpectating in case games set it after calling startPlaying()/startSpectating()\n\t\t// Lobby players all carry isSpectating, so fading there would grey out the whole lobby\n\t\tconst fadeSpectators = this.game.spectatorsAreFaded()\n\t\tfor (const player of this.game.getPlayers()) {\n\t\t\tconst canAttack = !isSpectating && !player.isSpectating && (this.playerId === player.playerId || this.team !== player.team)\n\t\t\tapi.setOtherEntitySetting(this.playerId, player.playerId, "canAttack", canAttack)\n\t\t\tapi.setOtherEntitySetting(player.playerId, this.playerId, "canAttack", canAttack)\n\n\t\t\tapi.setOtherEntitySetting(this.playerId, player.playerId, "canSee", isSpectating || !player.isSpectating)\n\t\t\tapi.setOtherEntitySetting(player.playerId, this.playerId, "canSee", player.isSpectating || !isSpectating)\n\n\t\t\t// Our own fade, and the only place it gets cleared again. Also covers the self pair.\n\t\t\tapi.setOtherEntitySetting(player.playerId, this.playerId, "opacity", fadeSpectators && isSpectating ? SPECTATOR_OPACITY : 1)\n\t\t\t// Others are only ever faded in, never cleared, so an opacity a game set for its own\n\t\t\t// effect survives until that player\'s own startPlaying clears it.\n\t\t\tif (player.playerId !== this.playerId && fadeSpectators && player.isSpectating) {\n\t\t\t\tapi.setOtherEntitySetting(this.playerId, player.playerId, "opacity", SPECTATOR_OPACITY)\n\t\t\t}\n\t\t}\n\t}\n\n\tonMessage(): ChatTags {\n\t\tif (this.game.gamePhase === "beforeGame") {\n\t\t\treturn undefined\n\t\t}\n\t\tconst team = this.team\n\t\tif (!team) {\n\t\t\treturn [\n\t\t\t\tstyle("[", this.game.messageColours.info),\n\t\t\t\tstyle({ translationKey: "sessionBasedGame:spectator" }, this.game.messageColours.info),\n\t\t\t\tstyle("]", this.game.messageColours.info),\n\t\t\t]\n\t\t}\n\n\t\treturn [style("[", team.colour), style(team.name, team.colour), style("]", team.colour)]\n\t}\n\n\tonRespawnRequest(): Pos | undefined {\n\t\tlet spawnArea: RecursiveReadonly<{ spawn: Pos; spawnFacing: Pos }> | undefined\n\t\tif (this.team && this.game.map?.teams[this.team.name]) {\n\t\t\tspawnArea = this.game.map.teams[this.team.name]\n\t\t} else if (this.game.gameOptions.lobby) {\n\t\t\tspawnArea = this.game.gameOptions.lobby\n\t\t} else {\n\t\t\treturn undefined\n\t\t}\n\n\t\tconst { spawn, spawnFacing } = spawnArea\n\t\tconst { low: playAreaLow } = getLowHigh(this.game.gameOptions.playAreaRect)\n\t\tconst playAreaSpawn: Pos = [playAreaLow[0] + spawn[0] + 0.5, playAreaLow[1] + spawn[1] + 0.5, playAreaLow[2] + spawn[2] + 0.5]\n\t\tapi.setVelocity(this.playerId, 0, 0, 0)\n\t\tapi.setCameraDirection(this.playerId, spawnFacing as Pos)\n\t\treturn playAreaSpawn\n\t}\n\n\t/**\n\t * Gets the position of the player relative to the play area.\n\t * @returns The position of the player relative to the play area.\n\t */\n\tgetPositionInPlayArea(): Pos {\n\t\tconst { low: playAreaLow } = getLowHigh(this.game.gameOptions.playAreaRect)\n\t\tconst position = api.getPosition(this.playerId)\n\t\treturn [position[0] - playAreaLow[0], position[1] - playAreaLow[1], position[2] - playAreaLow[2]]\n\t}\n}\n',
          "helpers.ts": 'import { CustomTextStyling, Pos, RecursiveReadonly, TranslatedText } from "@bloxd"\nimport { MapSource, MaybeRecursiveReadonly } from "./types"\n\nexport function style(msg: string | TranslatedText, colour: string): CustomTextStyling {\n\treturn [{ str: msg, style: { colour: colour } }]\n}\n\nexport function roundOutwardsToChunkBoundary(rect: RecursiveReadonly<[Pos, Pos]>): [Pos, Pos] {\n\tconst { low, high } = getLowHigh(rect)\n\treturn [\n\t\t[Math.floor(low[0] / 32) * 32, Math.floor(low[1] / 32) * 32, Math.floor(low[2] / 32) * 32],\n\t\t[Math.ceil(high[0] / 32) * 32, Math.ceil(high[1] / 32) * 32, Math.ceil(high[2] / 32) * 32],\n\t]\n}\n\nexport function getDimensions(rect: MaybeRecursiveReadonly<[Pos, Pos]>): { l: number; w: number; h: number } {\n\tconst [pos1, pos2] = rect\n\treturn {\n\t\tl: Math.abs(pos1[0] - pos2[0]),\n\t\tw: Math.abs(pos1[1] - pos2[1]),\n\t\th: Math.abs(pos1[2] - pos2[2]),\n\t}\n}\n\nexport function getLowHigh(rect: RecursiveReadonly<[Pos, Pos]>): { low: Pos; high: Pos } {\n\tconst [pos1, pos2] = rect\n\treturn {\n\t\tlow: [Math.min(pos1[0], pos2[0]), Math.min(pos1[1], pos2[1]), Math.min(pos1[2], pos2[2])],\n\t\thigh: [Math.max(pos1[0], pos2[0]), Math.max(pos1[1], pos2[1]), Math.max(pos1[2], pos2[2])],\n\t}\n}\n\nexport function getSourceRect(source: MapSource): [Pos, Pos] {\n\tif (source.schematic !== undefined) {\n\t\treturn roundOutwardsToChunkBoundary([[0, 0, 0], api.getSchematicDimensions(source.schematic)])\n\t}\n\treturn roundOutwardsToChunkBoundary(source.rect)\n}\n\nexport function preloadRect(rect: MaybeRecursiveReadonly<[Pos, Pos]>) {\n\t// Preloads the chunks in the rectangle to ensure they\'re loaded when the game starts\n\tconst { low: mapLow, high: mapHigh } = getLowHigh(rect)\n\tfor (let x = mapLow[0]; x < mapHigh[0]; x += 32) {\n\t\tfor (let y = mapLow[1]; y < mapHigh[1]; y += 32) {\n\t\t\tfor (let z = mapLow[2]; z < mapHigh[2]; z += 32) {\n\t\t\t\tapi.getBlock(x, y, z)\n\t\t\t}\n\t\t}\n\t}\n}\n\nfunction numToTwoDigStr(n: number) {\n\treturn (n < 10 ? "0" : "") + n\n}\n\n/**\n * Display ms in format mm:ss, or hh:mm:ss if hours > 0\n * ss is rounded up (i.e. if ms > 0 then ss always 01 or more)\n */\nexport function displayMs(ms: number): string {\n\tconst totalS = Math.ceil(ms / 1000) // Round up to nearest second\n\tconst hours = Math.floor(totalS / 3600)\n\tconst min = Math.floor((totalS % 3600) / 60)\n\tconst sec = Math.floor(totalS % 60)\n\tif (hours > 0) {\n\t\treturn `${hours}:${numToTwoDigStr(min)}:${numToTwoDigStr(sec)}`\n\t}\n\treturn `${min}:${numToTwoDigStr(sec)}`\n}\n',
          "index.ts": 'import { ChatTags, CustomTextStyling, EntityId, PlayerId, Pos, TranslatedText, RecursiveReadonly, BlockName } from "@bloxd"\nimport { BaseTeamInfo, BaseMapInfo, MapSource, SessionBasedGameSetupOptions } from "./types"\nimport { SessionBasedPlayer } from "./SessionBasedPlayer"\nimport { SessionBasedGame } from "./SessionBasedGame"\nimport { roundOutwardsToChunkBoundary, getDimensions, preloadRect, style, getSourceRect } from "./helpers"\n\nlet game: SessionBasedGame<any, any, SessionBasedPlayer<any, any>> | null = null\n\nonPlayerJoin = (playerId: PlayerId) => {\n\tgame?.onPlayerJoin(playerId)\n}\n\nonPlayerLeave = (playerId: PlayerId) => {\n\tgame?.onPlayerLeave(playerId)\n}\n\ntick = () => {\n\tgame?.tick()\n}\n\nonPlayerChat = (playerId: PlayerId, message: string) => {\n\treturn game?.onPlayerChat(playerId, message)\n}\n\nonMobKilledPlayer = (mobId: EntityId, playerId: PlayerId) => {\n\tgame?.onPlayerDie(playerId)\n}\n\nonPlayerKilledOtherPlayer = (killerId: PlayerId, victimId: PlayerId) => {\n\tgame?.onPlayerDie(victimId)\n}\n\nonRespawnRequest = (playerId: PlayerId) => {\n\treturn game?.getPlayer(playerId)?.onRespawnRequest()\n}\n\nonPlayerDamagingMob = (playerId: PlayerId) => {\n\treturn game?.onPlayerDamagingMob(playerId)\n}\n\nonPlayerBoughtShopItem = (playerId: PlayerId, categoryKey: string, itemKey: string) => {\n\tgame?.onPlayerBoughtShopItem(playerId, categoryKey, itemKey)\n}\n\nonBlockStandStart = (playerId: PlayerId, x: number, y: number, z: number, blockName: BlockName) => {\n\tgame?.onBlockStandStart(playerId, x, y, z, blockName)\n}\n\n/**\n * Create a new SessionBasedGame.\n * @param opts - The options for the game.\n * @param opts.teams - The teams for the game. This should include the team name, max players for this team, and hex colour.\n * @param opts.maps - The maps for the game. This should include the map name, source rectangle or schematic path, and the spawn positions for each team.\n * @param opts.lobby - The lobby area. This should include the source rectangle or schematic path, spawn info, and team pads for team choosing.\n * @param opts.playAreaRect - The play area rectangle. These will be rounded outwards to the nearest chunk boundary\n * @param opts.maxSpectators - The maximum number of spectators allowed in the game.\n * @param opts.emptyLobbyStartInSecs - The number of seconds to wait for the game to start when the lobby isn\'t full yet.\n * @param opts.fullLobbyStartInSecs - The number of seconds to wait for the game to start when the lobby is full.\n * @param opts.gameResetInSecs - The number of seconds to wait before resetting the game after the game finishes.\n * @param opts.mapVotingEnabled - Whether to enable map voting.\n * @param opts.onStart - The function to call when the game starts.\n * @param opts.onFinish - The function to call when the game finishes.\n * @param opts.getRightInfoText - The function to call to get the RightInfoText for the game.\n * @param opts.playerConstructor - The constructor for the player class. This should be a class that extends SessionBasedPlayer\n * @returns The game instance\n */\nexport function createGame<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>, Player extends SessionBasedPlayer<TeamInfo, MapInfo>>(\n\topts: SessionBasedGameSetupOptions<TeamInfo, MapInfo, Player>,\n): SessionBasedGame<TeamInfo, MapInfo, Player> {\n\tif (game) {\n\t\tthrow new Error("Game already setup")\n\t}\n\tif (opts.maps.length === 0) {\n\t\tthrow new Error("No maps provided")\n\t}\n\tif (opts.teams.length < 2) {\n\t\tthrow new Error(`At least 2 teams are required (got ${opts.teams.length})`)\n\t}\n\tfor (const team of opts.teams) {\n\t\tif (team.maxPlayers < 1) {\n\t\t\tthrow new Error(`Team ${team.name} max players must be at least 1`)\n\t\t}\n\t}\n\topts.playAreaRect = roundOutwardsToChunkBoundary(opts.playAreaRect)\n\tconst playAreaDimensions = getDimensions(opts.playAreaRect)\n\tpreloadRect(opts.playAreaRect)\n\n\tconst newMaps = []\n\tfor (const map of opts.maps) {\n\t\tconst newMap: MapInfo = {\n\t\t\t...map,\n\t\t\tsource: map.source.schematic !== undefined ? map.source : { ...map.source, rect: roundOutwardsToChunkBoundary(map.source.rect) },\n\t\t}\n\t\tconst mapDimensions = getDimensions(getSourceRect(newMap.source))\n\t\tif (mapDimensions.l > playAreaDimensions.l || mapDimensions.w > playAreaDimensions.w || mapDimensions.h > playAreaDimensions.h) {\n\t\t\tthrow new Error(`Map ${map.name} is too large for play area`)\n\t\t}\n\n\t\t// preload the map chunks\n\t\tif (newMap.source.schematic === undefined) {\n\t\t\tpreloadRect(newMap.source.rect)\n\t\t}\n\t\tnewMaps.push(newMap)\n\t}\n\topts.maps = newMaps\n\n\topts.lobby = {\n\t\t...opts.lobby,\n\t\tsource:\n\t\t\topts.lobby.source.schematic !== undefined\n\t\t\t\t? opts.lobby.source\n\t\t\t\t: ({ ...opts.lobby.source, rect: roundOutwardsToChunkBoundary(opts.lobby.source.rect) } as MapSource),\n\t}\n\tconst lobbyDimensions = getDimensions(getSourceRect(opts.lobby.source))\n\tif (lobbyDimensions.l > playAreaDimensions.l || lobbyDimensions.w > playAreaDimensions.w || lobbyDimensions.h > playAreaDimensions.h) {\n\t\tthrow new Error(`Lobby is too large for play area`)\n\t}\n\tif (opts.lobby.source.schematic === undefined) {\n\t\tpreloadRect(opts.lobby.source.rect)\n\t}\n\n\tconst newGame = new SessionBasedGame<TeamInfo, MapInfo, Player>({\n\t\t...defaultSessionBasedGameSetupOptions,\n\t\t...opts,\n\t} as Required<SessionBasedGameSetupOptions<TeamInfo, MapInfo, Player>>)\n\tgame = newGame\n\treturn newGame\n}\n\nconst defaultSessionBasedGameSetupOptions: Required<\n\tOmit<\n\t\tSessionBasedGameSetupOptions<BaseTeamInfo, BaseMapInfo<BaseTeamInfo>, SessionBasedPlayer<BaseTeamInfo, BaseMapInfo<BaseTeamInfo>>>,\n\t\t"teams" | "maps" | "playAreaRect" | "lobby"\n\t>\n> = {\n\tmaxSpectators: 10,\n\temptyLobbyStartInSecs: 60,\n\tfullLobbyStartInSecs: 10,\n\tgameResetInSecs: 10,\n\tmapVotingEnabled: false,\n\tonStart: () => {\n\t\tapi.broadcastMessage(style("Game started", game?.messageColours.success))\n\t},\n\tonFinish: (winningTeam: BaseTeamInfo) => {\n\t\tapi.broadcastMessage(style(`${winningTeam.name} won the game`, winningTeam.colour))\n\t},\n\tgetRightInfoText: (player: SessionBasedPlayer<BaseTeamInfo, BaseMapInfo<BaseTeamInfo>>) => {\n\t\treturn game?.getStartingInText()\n\t},\n\tplayerConstructor: SessionBasedPlayer,\n}\n\nexport { SessionBasedGame, SessionBasedPlayer, BaseTeamInfo, BaseMapInfo, SessionBasedGameSetupOptions }\n\nexport type { MapSource } from "./types"\n',
          "types.ts": 'import { BlockName, CustomTextStyling, Pos, RecursiveReadonly } from "@bloxd"\nimport { SessionBasedPlayer } from "./SessionBasedPlayer"\n\nexport type BaseTeamInfo = RecursiveReadonly<{\n\tname: string\n\tmaxPlayers: number\n\tcolour: string\n}>\n\n/** A world rectangle (rounded outwards to chunk boundaries), or a project schematic path. */\nexport type MapSource = RecursiveReadonly<{ rect: [Pos, Pos]; schematic?: never } | { schematic: string; rect?: never }>\n\nexport type BaseMapInfo<TeamInfo extends BaseTeamInfo> = RecursiveReadonly<{\n\t/** The name of the map */\n\tname: string\n\t/** The icon of the map - used in the Map Voting Shop UI */\n\ticon: string\n\tsource: MapSource\n}> & {\n\t// Kept out of the RecursiveReadonly above and made readonly explicitly: TypeScript can\'t index a\n\t// Record keyed by a still-generic type (TeamInfo["name"]) once RecursiveReadonly\'s recursive\n\t// conditional type has wrapped it.\n\treadonly teams: Record<\n\t\tTeamInfo["name"],\n\t\tRecursiveReadonly<{\n\t\t\tspawn: Pos // offset from the lowest corner of the map (after rounding outwards)\n\t\t\tspawnFacing: Pos\n\t\t}>\n\t>\n}\n\ntype Constructor<T> = new (...args: any[]) => T\n\nexport type TeamPadInfo = RecursiveReadonly<{\n\trect: [Pos, Pos]\n\temptyBlock: BlockName\n\tfullBlock: BlockName\n}>\n\nexport type SessionBasedGameSetupOptions<\n\tTeamInfo extends BaseTeamInfo,\n\tMapInfo extends BaseMapInfo<TeamInfo>,\n\tPlayer extends SessionBasedPlayer<TeamInfo, MapInfo>,\n> = {\n\tteams: readonly TeamInfo[]\n\tmaps: readonly MapInfo[]\n\t/** Lobby area information */\n\tlobby: RecursiveReadonly<{\n\t\tsource: MapSource\n\t\tspawn: Pos\n\t\tspawnFacing: Pos\n\t}> & {\n\t\t// Kept out of the RecursiveReadonly above: TeamPadInfo is already recursively readonly on its\n\t\t// own, and re-wrapping a Record keyed by a still-generic type (TeamInfo["name"]) breaks indexing.\n\t\t/** Block coordinates representing the start and the end of the team pads. Offset from the lowest corner of the map (after rounding outwards). If not provided, team choosing will be disabled. */\n\t\tteamPads?: Record<TeamInfo["name"], TeamPadInfo>\n\t}\n\t/** Block coordinates representing the start and the end of the play area. These will be rounded outwards to the nearest chunk boundary */\n\tplayAreaRect: readonly [Pos, Pos]\n\t/** Maximum number of spectators allowed in the game */\n\tmaxSpectators?: number\n\t/** The number of seconds to wait before resetting the game after the game finishes */\n\temptyLobbyStartInSecs?: number\n\t/** The number of seconds to wait before starting the game when the lobby is full */\n\tfullLobbyStartInSecs?: number\n\t/** The number of seconds to wait before resetting the game after the game finishes */\n\tgameResetInSecs?: number\n\t/** Enable Map Voting - If enabled, players will be able to vote for the next map to play. */\n\tmapVotingEnabled?: boolean\n\t/** Function to call when the game starts */\n\tonStart?: () => void\n\t/** Function to call when the game finishes */\n\tonFinish?: (winningTeam: TeamInfo) => void\n\t/** Function to get the RightInfoText for a player */\n\tgetRightInfoText?: (player: SessionBasedPlayer<TeamInfo, MapInfo>) => string | CustomTextStyling | null\n\t/** The constructor for the player class. This should be a class that extends SessionBasedPlayer */\n\tplayerConstructor?: Constructor<Player>\n}\n\nexport type MaybeRecursiveReadonly<T> = RecursiveReadonly<T> | T\n'
        },
        dependencies: ["helpers"],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\nvar __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  SessionBasedGame: () => SessionBasedGame2,\n  SessionBasedPlayer: () => SessionBasedPlayer,\n  createGame: () => createGame\n});\nmodule.exports = __toCommonJS(index_exports);\n\n// world-code-plugin:helpers.ts\nfunction style(msg, colour) {\n  return [{ str: msg, style: { colour } }];\n}\nfunction roundOutwardsToChunkBoundary(rect) {\n  const { low, high } = getLowHigh(rect);\n  return [\n    [Math.floor(low[0] / 32) * 32, Math.floor(low[1] / 32) * 32, Math.floor(low[2] / 32) * 32],\n    [Math.ceil(high[0] / 32) * 32, Math.ceil(high[1] / 32) * 32, Math.ceil(high[2] / 32) * 32]\n  ];\n}\nfunction getDimensions(rect) {\n  const [pos1, pos2] = rect;\n  return {\n    l: Math.abs(pos1[0] - pos2[0]),\n    w: Math.abs(pos1[1] - pos2[1]),\n    h: Math.abs(pos1[2] - pos2[2])\n  };\n}\nfunction getLowHigh(rect) {\n  const [pos1, pos2] = rect;\n  return {\n    low: [Math.min(pos1[0], pos2[0]), Math.min(pos1[1], pos2[1]), Math.min(pos1[2], pos2[2])],\n    high: [Math.max(pos1[0], pos2[0]), Math.max(pos1[1], pos2[1]), Math.max(pos1[2], pos2[2])]\n  };\n}\nfunction getSourceRect(source) {\n  if (source.schematic !== void 0) {\n    return roundOutwardsToChunkBoundary([[0, 0, 0], api.getSchematicDimensions(source.schematic)]);\n  }\n  return roundOutwardsToChunkBoundary(source.rect);\n}\nfunction preloadRect(rect) {\n  const { low: mapLow, high: mapHigh } = getLowHigh(rect);\n  for (let x = mapLow[0]; x < mapHigh[0]; x += 32) {\n    for (let y = mapLow[1]; y < mapHigh[1]; y += 32) {\n      for (let z = mapLow[2]; z < mapHigh[2]; z += 32) {\n        api.getBlock(x, y, z);\n      }\n    }\n  }\n}\nfunction numToTwoDigStr(n) {\n  return (n < 10 ? "0" : "") + n;\n}\nfunction displayMs(ms) {\n  const totalS = Math.ceil(ms / 1e3);\n  const hours = Math.floor(totalS / 3600);\n  const min = Math.floor(totalS % 3600 / 60);\n  const sec = Math.floor(totalS % 60);\n  if (hours > 0) {\n    return `${hours}:${numToTwoDigStr(min)}:${numToTwoDigStr(sec)}`;\n  }\n  return `${min}:${numToTwoDigStr(sec)}`;\n}\n\n// world-code-plugin:SessionBasedPlayer.ts\nvar SPECTATOR_OPACITY = 0.5;\nvar SessionBasedPlayer = class {\n  constructor(playerId, game2) {\n    __publicField(this, "playerId", playerId);\n    __publicField(this, "game", game2);\n    __publicField(this, "isSpectating", true);\n    __publicField(this, "team", null);\n    __publicField(this, "requestedTeam", null);\n    __publicField(this, "qTextId", null);\n    api.setPlayerGamemode(this.playerId, "survival");\n    this.startSpectating();\n    this.spawn();\n  }\n  spawn() {\n    const spawnPosition = this.onRespawnRequest();\n    if (spawnPosition) {\n      api.setPosition(this.playerId, spawnPosition);\n    }\n  }\n  /**\n   * Sets the player as playing the game, setting their health, shields, and other settings.\n   * Automatically called at the start of a game for players assigned to a team.\n   */\n  startPlaying() {\n    this.isSpectating = false;\n    const maxHealth = api.getClientOption(this.playerId, "maxHealth");\n    api.setHealth(this.playerId, maxHealth);\n    if (api.getHealth(this.playerId) !== null) {\n      api.setShieldAmount(this.playerId, api.getClientOption(this.playerId, "initialShield"));\n    }\n    api.setClientOptions(this.playerId, {\n      initialHealth: maxHealth,\n      creative: false,\n      canAltAction: true,\n      canChange: false,\n      useFullInventory: true,\n      cantBreakError: "",\n      cantBuildError: [{ str: { translationKey: "general:cantBuildHere" } }],\n      canPickUpItems: true,\n      autoRespawn: true,\n      secsToRespawn: 5,\n      respawnButtonText: "sessionBasedGame:spectate",\n      usePlayAgainButton: true\n    });\n    this.updateOtherEntitySettings(false);\n    api.setCanChangeBlockRect(this.playerId, ...this.game.gameOptions.playAreaRect);\n    if (this.team) {\n      api.setTargetedPlayerSettingForEveryone(this.playerId, "killfeedColour", this.team.colour, true);\n      api.setTargetedPlayerSettingForEveryone(this.playerId, "colorInLobbyLeaderboard", this.team.colour, true);\n    }\n    this.spawn();\n  }\n  /**\n   * Sets the player as spectating the game, resetting their health, shields, and other settings.\n   * Automatically called at the start of a game for players not assigned to a team.\n   * Call this function to turn a player into a spectator (for example, once they die).\n   */\n  startSpectating() {\n    this.isSpectating = true;\n    this.team = null;\n    const isBeforeGame = this.game.gamePhase === "beforeGame";\n    api.setClientOptions(this.playerId, {\n      creative: !isBeforeGame,\n      useFullInventory: false,\n      canAltAction: isBeforeGame,\n      canChange: false,\n      cantBreakError: [\n        { str: { translationKey: "sessionBasedGame:cantChangeBlocksWhileSpectating" }, style: { colour: this.game.messageColours.error } }\n      ],\n      cantBuildError: [\n        { str: { translationKey: "sessionBasedGame:cantChangeBlocksWhileSpectating" }, style: { colour: this.game.messageColours.error } }\n      ],\n      canPickUpItems: true,\n      autoRespawn: false,\n      secsToRespawn: 3,\n      respawnButtonText: isBeforeGame ? "general:respawn" : "sessionBasedGame:spectate",\n      usePlayAgainButton: true\n    });\n    api.setEveryoneSettingForPlayer(this.playerId, "canSee", true);\n    this.updateOtherEntitySettings(true);\n    api.resetCanChangeBlockRect(this.playerId, ...this.game.gameOptions.playAreaRect);\n    for (const effect of api.getEffects(this.playerId)) {\n      api.removeEffect(this.playerId, effect);\n    }\n    api.clearInventory(this.playerId);\n    this.game.checkWin();\n  }\n  updateOtherEntitySettings(isSpectating) {\n    const fadeSpectators = this.game.spectatorsAreFaded();\n    for (const player of this.game.getPlayers()) {\n      const canAttack = !isSpectating && !player.isSpectating && (this.playerId === player.playerId || this.team !== player.team);\n      api.setOtherEntitySetting(this.playerId, player.playerId, "canAttack", canAttack);\n      api.setOtherEntitySetting(player.playerId, this.playerId, "canAttack", canAttack);\n      api.setOtherEntitySetting(this.playerId, player.playerId, "canSee", isSpectating || !player.isSpectating);\n      api.setOtherEntitySetting(player.playerId, this.playerId, "canSee", player.isSpectating || !isSpectating);\n      api.setOtherEntitySetting(player.playerId, this.playerId, "opacity", fadeSpectators && isSpectating ? SPECTATOR_OPACITY : 1);\n      if (player.playerId !== this.playerId && fadeSpectators && player.isSpectating) {\n        api.setOtherEntitySetting(this.playerId, player.playerId, "opacity", SPECTATOR_OPACITY);\n      }\n    }\n  }\n  onMessage() {\n    if (this.game.gamePhase === "beforeGame") {\n      return void 0;\n    }\n    const team = this.team;\n    if (!team) {\n      return [\n        style("[", this.game.messageColours.info),\n        style({ translationKey: "sessionBasedGame:spectator" }, this.game.messageColours.info),\n        style("]", this.game.messageColours.info)\n      ];\n    }\n    return [style("[", team.colour), style(team.name, team.colour), style("]", team.colour)];\n  }\n  onRespawnRequest() {\n    let spawnArea;\n    if (this.team && this.game.map?.teams[this.team.name]) {\n      spawnArea = this.game.map.teams[this.team.name];\n    } else if (this.game.gameOptions.lobby) {\n      spawnArea = this.game.gameOptions.lobby;\n    } else {\n      return void 0;\n    }\n    const { spawn, spawnFacing } = spawnArea;\n    const { low: playAreaLow } = getLowHigh(this.game.gameOptions.playAreaRect);\n    const playAreaSpawn = [playAreaLow[0] + spawn[0] + 0.5, playAreaLow[1] + spawn[1] + 0.5, playAreaLow[2] + spawn[2] + 0.5];\n    api.setVelocity(this.playerId, 0, 0, 0);\n    api.setCameraDirection(this.playerId, spawnFacing);\n    return playAreaSpawn;\n  }\n  /**\n   * Gets the position of the player relative to the play area.\n   * @returns The position of the player relative to the play area.\n   */\n  getPositionInPlayArea() {\n    const { low: playAreaLow } = getLowHigh(this.game.gameOptions.playAreaRect);\n    const position = api.getPosition(this.playerId);\n    return [position[0] - playAreaLow[0], position[1] - playAreaLow[1], position[2] - playAreaLow[2]];\n  }\n};\n\n// world-code-plugin:MapVoter.ts\nvar import_helpers2 = require("@plugins/helpers");\nvar MAP_VOTING_CATEGORY = "__SBG_MAP_VOTING__";\nvar MAP_VOTING_ITEM_PREFIX = "__SBG_MAP_";\nvar MAP_OPTION_COUNT = 4;\nvar MapVoter = class {\n  constructor(maps, players) {\n    __publicField(this, "maps", maps);\n    __publicField(this, "players", players);\n    __publicField(this, "possibleMapOptions", []);\n    __publicField(this, "mapVotes", {});\n    __publicField(this, "mapVotingActive", false);\n  }\n  createMapVoting() {\n    if (this.mapVotingActive) {\n      return;\n    }\n    this.mapVotingActive = true;\n    api.configureShopCategory(MAP_VOTING_CATEGORY, {\n      customTitle: "Map Voting",\n      sortPriority: 0.5\n    });\n    for (const map of this.possibleMapOptions) {\n      api.deleteShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`);\n    }\n    const possibleOptions = this.maps.slice();\n    (0, import_helpers2.shuffleArray)(possibleOptions);\n    this.possibleMapOptions = possibleOptions.slice(0, MAP_OPTION_COUNT);\n    for (const map of this.possibleMapOptions) {\n      api.createShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`, {\n        image: map.icon,\n        customTitle: map.name,\n        canBuy: true,\n        buyButtonText: "Votes: 0"\n      });\n    }\n    (0, import_helpers2.setTimeout)(() => {\n      for (const playerId in this.players) {\n        api.openShop(playerId, false, MAP_VOTING_CATEGORY);\n      }\n    }, 100);\n  }\n  onMapVote(playerId, categoryKey, shopItemKey) {\n    if (categoryKey !== MAP_VOTING_CATEGORY) {\n      return;\n    }\n    if (!this.mapVotingActive) {\n      return;\n    }\n    if (!shopItemKey.startsWith(MAP_VOTING_ITEM_PREFIX)) {\n      return;\n    }\n    const mapName = shopItemKey.replace(MAP_VOTING_ITEM_PREFIX, "");\n    if (!this.possibleMapOptions.some((map) => {\n      return map.name === mapName;\n    })) {\n      return;\n    }\n    const hadVotedBefore = !!this.mapVotes[playerId];\n    this.mapVotes[playerId] = mapName;\n    this.updateMapVotingForPlayer(playerId);\n    this.updateMapCountsForEveryone();\n    if (!hadVotedBefore) {\n      api.openShop(playerId, true);\n    }\n  }\n  onPlayerJoin(playerId) {\n    if (!this.mapVotingActive) {\n      return;\n    }\n    this.updateMapVotingForPlayer(playerId);\n    (0, import_helpers2.setTimeout)(\n      () => {\n        api.openShop(playerId, false, MAP_VOTING_CATEGORY);\n      },\n      100,\n      playerId\n    );\n  }\n  onPlayerLeave(playerId) {\n    if (!this.mapVotingActive) {\n      return;\n    }\n    delete this.mapVotes[playerId];\n    this.updateMapCountsForEveryone();\n  }\n  updateMapCountsForEveryone() {\n    for (const map of this.possibleMapOptions) {\n      const votes = Object.values(this.mapVotes).filter((v) => {\n        return v === map.name;\n      }).length;\n      api.updateShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`, {\n        buyButtonText: `Votes: ${votes}`\n      });\n    }\n  }\n  updateMapVotingForPlayer(playerId) {\n    api.configureShopCategoryForPlayer(playerId, MAP_VOTING_CATEGORY, {\n      redDot: !this.mapVotes[playerId]\n    });\n    for (const map of this.possibleMapOptions) {\n      api.updateShopItemForPlayer(playerId, MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`, {\n        canBuy: this.mapVotes[playerId] !== map.name,\n        isSelected: this.mapVotes[playerId] === map.name\n      });\n    }\n  }\n  endMapVoting() {\n    if (!this.mapVotingActive) {\n      return;\n    }\n    this.mapVotingActive = false;\n    for (const map of this.possibleMapOptions) {\n      api.deleteShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`);\n    }\n    this.possibleMapOptions = [];\n    this.mapVotes = {};\n  }\n  chooseMap() {\n    if (!this.mapVotingActive) {\n      return null;\n    }\n    const votedPlayers = Object.keys(this.mapVotes);\n    if (votedPlayers.length === 0) {\n      return (0, import_helpers2.getRandomItem)(this.possibleMapOptions);\n    }\n    const randomPlayer = (0, import_helpers2.getRandomItem)(votedPlayers);\n    const choice = this.mapVotes[randomPlayer];\n    return this.maps.find((map) => {\n      return map.name === choice;\n    });\n  }\n};\n\n// world-code-plugin:SessionBasedGame.ts\nvar import_helpers4 = require("@plugins/helpers");\nvar SessionBasedGame2 = class {\n  constructor(gameOptions) {\n    __publicField(this, "gameOptions", gameOptions);\n    __publicField(this, "gamePhase", "beforeGame");\n    __publicField(this, "startingRound", false);\n    __publicField(this, "players", {});\n    __publicField(this, "map", null);\n    __publicField(this, "gameStartTime", 0);\n    __publicField(this, "startGameAt", Infinity);\n    __publicField(this, "endGameAt", Infinity);\n    __publicField(this, "mapVoter");\n    /** Bumped by each loadMap, so a paste or clear still waiting on a chunk to load can\'t overwrite the next map */\n    __publicField(this, "mapLoadGeneration", 0);\n    __publicField(this, "messageColours", {\n      error: "#ff0000",\n      success: "#00ff00",\n      info: "#ffffff"\n    });\n    this.mapVoter = new MapVoter(this.gameOptions.maps, this.players);\n    this.resetGame(false);\n    (0, import_helpers4.setInterval)(() => {\n      this.sendRightInfoText();\n    }, 1e3);\n  }\n  get playersForFullLobby() {\n    return this.gameOptions.teams.reduce((a, b) => {\n      return a + b.maxPlayers;\n    }, 0);\n  }\n  get playerCount() {\n    return Object.keys(this.players).length;\n  }\n  /**\n   * Gets the player object for a given player ID.\n   * @param playerId The player ID to get the player for\n   */\n  getPlayer(playerId) {\n    return this.players[playerId];\n  }\n  /**\n   * Gets all the players in the game, including spectators.\n   * @returns An iterator of all the players in the game.\n   */\n  *getPlayers() {\n    for (const playerId in this.players) {\n      yield this.players[playerId];\n    }\n  }\n  getStartingInText() {\n    if (this.gamePhase !== "beforeGame") {\n      return [];\n    }\n    const timeLeft = this.startGameAt - api.now();\n    if (timeLeft < 0) {\n      return [];\n    }\n    return [\n      ...style({ translationKey: "sessionBasedGame:startingIn" }, this.messageColours.info),\n      " ",\n      ...style(`${displayMs(timeLeft)}`, timeLeft < 1e4 ? this.messageColours.success : this.messageColours.info)\n    ];\n  }\n  /**\n   * Gives all players coloured armour based on their team name. Spectators will get black armour.\n   * If their team name is not a valid colour, they will be skipped.\n   */\n  giveColouredArmourToEveryone() {\n    for (const playerId in this.players) {\n      const player = this.players[playerId];\n      const prefix = player.team ? player.team.name : "Black";\n      try {\n        api.setItemSlot(playerId, 46, `${prefix} Wood Helmet`);\n        api.setItemSlot(playerId, 47, `${prefix} Wood Chestplate`);\n        api.setItemSlot(playerId, 48, `${prefix} Wood Gauntlets`);\n        api.setItemSlot(playerId, 49, `${prefix} Wood Leggings`);\n        api.setItemSlot(playerId, 50, `${prefix} Wood Boots`);\n      } catch (e) {\n        api.log(`Error giving coloured armour to player ${playerId}: ${e}`);\n      }\n    }\n  }\n  onPlayerJoin(playerId) {\n    this.players[playerId] = new this.gameOptions.playerConstructor(playerId, this);\n    this.mapVoter.onPlayerJoin(playerId);\n    this.updateTimeTillStart();\n  }\n  onPlayerLeave(playerId) {\n    if (!this.players[playerId]) {\n      return;\n    }\n    if (this.gamePhase === "beforeGame") {\n      const requestedTeam = this.players[playerId].requestedTeam;\n      if (requestedTeam) {\n        this.placeTeamPad(requestedTeam.name, false);\n      }\n    }\n    delete this.players[playerId];\n    this.checkWin();\n    this.mapVoter.onPlayerLeave(playerId);\n  }\n  onPlayerDie(playerId) {\n    this.checkWin();\n  }\n  checkWin() {\n    if (this.gamePhase !== "inGame") {\n      return;\n    }\n    const teamsAlive = this.getTeamsAlive();\n    if (teamsAlive.length === 1) {\n      this.makeTeamWin(teamsAlive[0]);\n    }\n  }\n  onPlayerChat(playerId, message) {\n    return this.players[playerId].onMessage();\n  }\n  onPlayerBoughtShopItem(playerId, categoryKey, itemKey) {\n    this.mapVoter.onMapVote(playerId, categoryKey, itemKey);\n  }\n  /**\n   * A match\'s spectators may not hit mobs: each new mob turns every player\'s canAttack on for it, so the spectator\'s own\n   * canAttack settings can\'t stop them. Lobby players, who also carry isSpectating, still may.\n   */\n  onPlayerDamagingMob(playerId) {\n    if (this.gamePhase !== "beforeGame" && this.players[playerId]?.isSpectating) {\n      return "preventDamage";\n    }\n    return void 0;\n  }\n  tick() {\n    this.checkGameTransition();\n  }\n  getTeamsAlive() {\n    const teamsAlive = [];\n    for (const playerId in this.players) {\n      const player = this.players[playerId];\n      if (player.team && !teamsAlive.includes(player.team)) {\n        teamsAlive.push(player.team);\n      }\n    }\n    return teamsAlive;\n  }\n  updateTimeTillStart() {\n    if (this.gamePhase === "beforeGame" && this.playerCount >= this.playersForFullLobby) {\n      this.setStartGame(this.gameOptions.fullLobbyStartInSecs);\n    }\n  }\n  setStartGame(startInSecs) {\n    const newStartAt = api.now() + startInSecs * 1e3;\n    this.startGameAt = Math.min(this.startGameAt, newStartAt);\n    api.broadcastMessage(style(`Starting in ${startInSecs}s...`, this.messageColours.info));\n  }\n  checkGameTransition() {\n    if (this.gamePhase === "beforeGame") {\n      const timeLeft = this.startGameAt - api.now();\n      if (timeLeft < 0) {\n        if (this.playerCount < 2) {\n          api.broadcastMessage(style("Not enough players to start game", this.messageColours.error));\n          this.startGameAt = Infinity;\n          this.setStartGame(this.gameOptions.emptyLobbyStartInSecs);\n        } else {\n          this.startGame();\n        }\n        return;\n      } else if (timeLeft < 5e3) {\n        const secsLeft = Math.ceil(timeLeft / 1e3);\n        for (const playerId in this.players) {\n          api.setClientOption(playerId, "middleTextUpper", style(`Game starts in ${secsLeft} seconds`, this.messageColours.info));\n        }\n      } else {\n        for (const playerId in this.players) {\n          api.setClientOption(playerId, "middleTextUpper", []);\n        }\n      }\n    }\n    if (this.gamePhase === "gameFinished") {\n      const timeLeft = this.endGameAt - api.now();\n      if (timeLeft < 0) {\n        this.resetGame(true);\n      } else if (timeLeft < 5e3) {\n        const secsLeft = Math.ceil(timeLeft / 1e3);\n        for (const playerId in this.players) {\n          api.setClientOption(playerId, "middleTextUpper", style(`Game ends in ${secsLeft} seconds`, this.messageColours.info));\n        }\n      }\n    }\n  }\n  sendRightInfoText() {\n    for (const playerId in this.players) {\n      const rightInfoText = this.gameOptions.getRightInfoText(this.players[playerId]);\n      if (rightInfoText) {\n        api.setClientOption(playerId, "RightInfoText", rightInfoText);\n      }\n    }\n  }\n  loadMap(source) {\n    const rect = getSourceRect(source);\n    const mapDimensions = getDimensions(rect);\n    const { low: mapLow } = getLowHigh(rect);\n    const { low: playAreaLow, high: playAreaHigh } = getLowHigh(this.gameOptions.playAreaRect);\n    const generation = ++this.mapLoadGeneration;\n    const isCurrent = () => {\n      return generation === this.mapLoadGeneration;\n    };\n    for (let x = 0; x < mapDimensions.l; x += 32) {\n      for (let y = 0; y < mapDimensions.w; y += 32) {\n        for (let z = 0; z < mapDimensions.h; z += 32) {\n          const mapChunkPos = [mapLow[0] + x, mapLow[1] + y, mapLow[2] + z];\n          const playAreaChunkPos = [playAreaLow[0] + x, playAreaLow[1] + y, playAreaLow[2] + z];\n          if (source.schematic !== void 0) {\n            api.setChunkAsSchematic(source.schematic, mapChunkPos, playAreaChunkPos);\n          } else {\n            (0, import_helpers4.forceLoadChunk)(mapChunkPos[0], mapChunkPos[1], mapChunkPos[2], () => {\n              if (isCurrent()) {\n                api.copyChunk(mapChunkPos, playAreaChunkPos);\n              }\n            });\n          }\n        }\n      }\n    }\n    const mapEnd = [playAreaLow[0] + mapDimensions.l, playAreaLow[1] + mapDimensions.w, playAreaLow[2] + mapDimensions.h];\n    clearPlayAreaOutsideSource(playAreaLow, playAreaHigh, mapEnd, isCurrent);\n  }\n  startGame() {\n    api.setMaxPlayers(1, this.playersForFullLobby + this.gameOptions.maxSpectators);\n    this.assignTeams();\n    this.map = null;\n    if (this.gameOptions.mapVotingEnabled) {\n      this.map = this.mapVoter.chooseMap();\n      this.mapVoter.endMapVoting();\n    }\n    if (!this.map) {\n      this.map = (0, import_helpers4.getRandomItem)(this.gameOptions.maps);\n    }\n    this.startingRound = true;\n    try {\n      for (const playerId in this.players) {\n        api.setClientOption(playerId, "middleTextUpper", []);\n        if (this.players[playerId].team) {\n          this.players[playerId].startPlaying();\n        } else {\n          this.players[playerId].startSpectating();\n        }\n      }\n      this.loadMap(this.map.source);\n      this.gameStartTime = api.now();\n      this.gamePhase = "inGame";\n    } finally {\n      this.startingRound = false;\n    }\n    this.gameOptions.onStart();\n  }\n  /**\n   * Whether spectators should render faded. gamePhase can\'t be read directly: it only flips to\n   * "inGame" once startGame() has started every player, and the sit-out spectators it makes\n   * along the way need fading too.\n   */\n  spectatorsAreFaded() {\n    return this.startingRound || this.gamePhase === "inGame";\n  }\n  assignTeams() {\n    const teamCounts = Object.fromEntries(\n      this.gameOptions.teams.map((team) => {\n        return [team.name, 0];\n      })\n    );\n    const requestedPlayers = [];\n    const unrequestedPlayers = [];\n    for (const playerId in this.players) {\n      const player = this.players[playerId];\n      if (player.requestedTeam) {\n        requestedPlayers.push(playerId);\n      } else {\n        unrequestedPlayers.push(playerId);\n      }\n    }\n    (0, import_helpers4.shuffleArray)(unrequestedPlayers);\n    const playerIds = [...requestedPlayers, ...unrequestedPlayers];\n    for (const playerId of playerIds) {\n      const player = this.players[playerId];\n      if (player.requestedTeam) {\n        player.team = player.requestedTeam;\n        teamCounts[player.requestedTeam.name]++;\n        continue;\n      }\n      let smallestTeamPlayers = Infinity;\n      let smallestTeam = null;\n      for (const team of this.gameOptions.teams) {\n        const numOnTeam = teamCounts[team.name];\n        if (numOnTeam < smallestTeamPlayers && numOnTeam < team.maxPlayers) {\n          smallestTeamPlayers = numOnTeam;\n          smallestTeam = team;\n        }\n      }\n      if (smallestTeam === null) {\n        continue;\n      }\n      this.players[playerId].team = smallestTeam;\n      teamCounts[smallestTeam.name]++;\n    }\n  }\n  /**\n   * Manually sets a team to win the game. Will begin the game reset timer to restart the game.#\n   * Automatically called when there is only one team left.\n   * @param winningTeam - The team object that won the game.\n   */\n  makeTeamWin(winningTeam) {\n    if (this.gamePhase !== "inGame") {\n      return;\n    }\n    this.gamePhase = "gameFinished";\n    this.gameOptions.onFinish(winningTeam);\n    this.endGameAt = api.now() + this.gameOptions.gameResetInSecs * 1e3;\n  }\n  resetGame(restart) {\n    this.gamePhase = "beforeGame";\n    this.startGameAt = Infinity;\n    this.endGameAt = Infinity;\n    for (const playerId in this.players) {\n      const player = this.players[playerId];\n      player.startSpectating();\n      player.requestedTeam = null;\n      if (restart) {\n        api.killLifeform(playerId);\n      }\n    }\n    api.setMaxPlayers(this.playersForFullLobby, this.playersForFullLobby + this.gameOptions.maxSpectators);\n    this.loadMap(this.gameOptions.lobby.source);\n    if (this.gameOptions.lobby.teamPads) {\n      this.placeTeamPads();\n    }\n    this.setStartGame(this.gameOptions.emptyLobbyStartInSecs);\n    if (this.gameOptions.mapVotingEnabled) {\n      this.mapVoter.createMapVoting();\n    }\n  }\n  onBlockStandStart(playerId, x, y, z, blockName) {\n    if (!this.gameOptions.lobby.teamPads) {\n      return;\n    }\n    if (this.gamePhase !== "beforeGame") {\n      return;\n    }\n    const player = this.players[playerId];\n    let team = null;\n    const { low: playAreaLow, high: playAreaHigh } = getLowHigh(this.gameOptions.playAreaRect);\n    for (const teamPadName in this.gameOptions.lobby.teamPads) {\n      const teamPadInfo = this.gameOptions.lobby.teamPads[teamPadName];\n      const { low: rectLow, high: rectHigh } = getLowHigh(teamPadInfo.rect);\n      rectLow[0] += playAreaLow[0];\n      rectLow[1] += playAreaLow[1];\n      rectLow[2] += playAreaLow[2];\n      rectHigh[0] += playAreaLow[0];\n      rectHigh[1] += playAreaLow[1];\n      rectHigh[2] += playAreaLow[2];\n      if (api.isInsideRect([x, y, z], rectLow, rectHigh)) {\n        team = this.gameOptions.teams.find((team2) => {\n          return team2.name === teamPadName;\n        });\n        break;\n      }\n    }\n    if (!team) {\n      return;\n    }\n    const oldTeam = player.requestedTeam;\n    if (oldTeam === team) {\n      return;\n    }\n    let requestCount = 0;\n    for (const playerId2 in this.players) {\n      const player2 = this.players[playerId2];\n      if (player2.requestedTeam === team) {\n        requestCount++;\n      }\n    }\n    if (player.qTextId) {\n      api.removeFromQueue(player.qTextId);\n    }\n    if (requestCount >= team.maxPlayers) {\n      if (player.requestedTeam !== team) {\n        player.qTextId = api.queueMiddleTextLower(playerId, style(`${team.name} team is full`, this.messageColours.error), 1e3);\n      }\n      this.placeTeamPad(team.name, true);\n      return;\n    }\n    player.requestedTeam = team;\n    player.qTextId = api.queueMiddleTextLower(playerId, style(`${team.name} team selected`, this.messageColours.success), 1e3);\n    if (oldTeam !== team) {\n      if (oldTeam) {\n        this.placeTeamPad(oldTeam.name, false);\n      }\n      const isFull = requestCount + 1 >= team.maxPlayers;\n      this.placeTeamPad(team.name, isFull);\n    }\n  }\n  placeTeamPad(teamName, full) {\n    const { low: playAreaLow } = getLowHigh(this.gameOptions.playAreaRect);\n    const { rect, emptyBlock, fullBlock } = this.gameOptions.lobby.teamPads[teamName];\n    const { low: rectLow, high: rectHigh } = getLowHigh(rect);\n    for (let x = rectLow[0] + playAreaLow[0]; x <= rectHigh[0] + playAreaLow[0]; x += 32) {\n      for (let y = rectLow[1] + playAreaLow[1]; y <= rectHigh[1] + playAreaLow[1]; y += 32) {\n        for (let z = rectLow[2] + playAreaLow[2]; z <= rectHigh[2] + playAreaLow[2]; z += 32) {\n          (0, import_helpers4.forceLoadChunk)(x, y, z, () => {\n            const endX = Math.min(x + 31, rectHigh[0] + playAreaLow[0]);\n            const endY = Math.min(y + 31, rectHigh[1] + playAreaLow[1]);\n            const endZ = Math.min(z + 31, rectHigh[2] + playAreaLow[2]);\n            fillBox([x, y, z], [endX, endY, endZ], full ? fullBlock : emptyBlock);\n          });\n        }\n      }\n    }\n  }\n  placeTeamPads() {\n    for (const teamName in this.gameOptions.lobby.teamPads) {\n      this.placeTeamPad(teamName, false);\n    }\n  }\n};\nfunction clearPlayAreaOutsideSource(low, high, sourceHigh, isCurrent) {\n  if (!(low[0] < high[0] && low[1] < high[1] && low[2] < high[2])) {\n    return;\n  }\n  fillBox([high[0], low[1], low[2]], [high[0], high[1], high[2]], "Air");\n  fillBox([low[0], high[1], low[2]], [high[0] - 1, high[1], high[2]], "Air");\n  fillBox([low[0], low[1], high[2]], [high[0] - 1, high[1] - 1, high[2]], "Air");\n  const chunks = [];\n  for (let x = low[0]; x < high[0]; x += 32) {\n    for (let y = low[1]; y < high[1]; y += 32) {\n      for (let z = low[2]; z < high[2]; z += 32) {\n        if (x < sourceHigh[0] && y < sourceHigh[1] && z < sourceHigh[2]) {\n          continue;\n        }\n        chunks.push([x, y, z]);\n      }\n    }\n  }\n  if (chunks.length === 0) {\n    return;\n  }\n  const clear = () => {\n    if (!isCurrent()) {\n      return;\n    }\n    const emptyChunk = chunks.find((chunk) => {\n      return api.getBlock(chunk[0], chunk[1], chunk[2]) !== "Unloaded";\n    });\n    if (!emptyChunk) {\n      (0, import_helpers4.setTimeout)(clear, 100);\n      return;\n    }\n    fillBox(emptyChunk, [emptyChunk[0] + 31, emptyChunk[1] + 31, emptyChunk[2] + 31], "Air");\n    for (const chunk of chunks) {\n      if (chunk !== emptyChunk) {\n        api.copyChunk(emptyChunk, chunk);\n      }\n    }\n  };\n  clear();\n}\nfunction fillBox(pos1, pos2, block) {\n  const maxRectVol = 360;\n  const {\n    low: [x1, y1, z1],\n    high: [x2, y2, z2]\n  } = getLowHigh([pos1, pos2]);\n  const zSizeFull = z2 - z1 + 1;\n  const zStep = Math.min(zSizeFull, maxRectVol);\n  for (let z = z1; z <= z2; z += zStep) {\n    const zEnd = Math.min(z2, z + zStep - 1);\n    const zSize = zEnd - z + 1;\n    const yStep = Math.max(1, Math.floor(maxRectVol / zSize));\n    for (let y = y1; y <= y2; y += yStep) {\n      const yEnd = Math.min(y2, y + yStep - 1);\n      const yz = (yEnd - y + 1) * zSize;\n      const xStep = Math.max(1, Math.floor(maxRectVol / yz));\n      for (let x = x1; x <= x2; x += xStep) {\n        const xEnd = Math.min(x2, x + xStep - 1);\n        api.setBlockRect([x, y, z], [xEnd, yEnd, zEnd], block);\n      }\n    }\n  }\n}\n\n// world-code-plugin:index.ts\nvar game = null;\nonPlayerJoin = (playerId) => {\n  game?.onPlayerJoin(playerId);\n};\nonPlayerLeave = (playerId) => {\n  game?.onPlayerLeave(playerId);\n};\ntick = () => {\n  game?.tick();\n};\nonPlayerChat = (playerId, message) => {\n  return game?.onPlayerChat(playerId, message);\n};\nonMobKilledPlayer = (mobId, playerId) => {\n  game?.onPlayerDie(playerId);\n};\nonPlayerKilledOtherPlayer = (killerId, victimId) => {\n  game?.onPlayerDie(victimId);\n};\nonRespawnRequest = (playerId) => {\n  return game?.getPlayer(playerId)?.onRespawnRequest();\n};\nonPlayerDamagingMob = (playerId) => {\n  return game?.onPlayerDamagingMob(playerId);\n};\nonPlayerBoughtShopItem = (playerId, categoryKey, itemKey) => {\n  game?.onPlayerBoughtShopItem(playerId, categoryKey, itemKey);\n};\nonBlockStandStart = (playerId, x, y, z, blockName) => {\n  game?.onBlockStandStart(playerId, x, y, z, blockName);\n};\nfunction createGame(opts) {\n  if (game) {\n    throw new Error("Game already setup");\n  }\n  if (opts.maps.length === 0) {\n    throw new Error("No maps provided");\n  }\n  if (opts.teams.length < 2) {\n    throw new Error(`At least 2 teams are required (got ${opts.teams.length})`);\n  }\n  for (const team of opts.teams) {\n    if (team.maxPlayers < 1) {\n      throw new Error(`Team ${team.name} max players must be at least 1`);\n    }\n  }\n  opts.playAreaRect = roundOutwardsToChunkBoundary(opts.playAreaRect);\n  const playAreaDimensions = getDimensions(opts.playAreaRect);\n  preloadRect(opts.playAreaRect);\n  const newMaps = [];\n  for (const map of opts.maps) {\n    const newMap = {\n      ...map,\n      source: map.source.schematic !== void 0 ? map.source : { ...map.source, rect: roundOutwardsToChunkBoundary(map.source.rect) }\n    };\n    const mapDimensions = getDimensions(getSourceRect(newMap.source));\n    if (mapDimensions.l > playAreaDimensions.l || mapDimensions.w > playAreaDimensions.w || mapDimensions.h > playAreaDimensions.h) {\n      throw new Error(`Map ${map.name} is too large for play area`);\n    }\n    if (newMap.source.schematic === void 0) {\n      preloadRect(newMap.source.rect);\n    }\n    newMaps.push(newMap);\n  }\n  opts.maps = newMaps;\n  opts.lobby = {\n    ...opts.lobby,\n    source: opts.lobby.source.schematic !== void 0 ? opts.lobby.source : { ...opts.lobby.source, rect: roundOutwardsToChunkBoundary(opts.lobby.source.rect) }\n  };\n  const lobbyDimensions = getDimensions(getSourceRect(opts.lobby.source));\n  if (lobbyDimensions.l > playAreaDimensions.l || lobbyDimensions.w > playAreaDimensions.w || lobbyDimensions.h > playAreaDimensions.h) {\n    throw new Error(`Lobby is too large for play area`);\n  }\n  if (opts.lobby.source.schematic === void 0) {\n    preloadRect(opts.lobby.source.rect);\n  }\n  const newGame = new SessionBasedGame2({\n    ...defaultSessionBasedGameSetupOptions,\n    ...opts\n  });\n  game = newGame;\n  return newGame;\n}\nvar defaultSessionBasedGameSetupOptions = {\n  maxSpectators: 10,\n  emptyLobbyStartInSecs: 60,\n  fullLobbyStartInSecs: 10,\n  gameResetInSecs: 10,\n  mapVotingEnabled: false,\n  onStart: () => {\n    api.broadcastMessage(style("Game started", game?.messageColours.success));\n  },\n  onFinish: (winningTeam) => {\n    api.broadcastMessage(style(`${winningTeam.name} won the game`, winningTeam.colour));\n  },\n  getRightInfoText: (player) => {\n    return game?.getStartingInText();\n  },\n  playerConstructor: SessionBasedPlayer\n};\n',
        types: 'import * as _bloxd from \'@bloxd\';\nimport { PlayerId, CustomTextStyling, BlockName, ChatTags, Pos, RecursiveReadonly } from \'@bloxd\';\n\ndeclare class SessionBasedGame<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>, Player extends SessionBasedPlayer<TeamInfo, MapInfo>> {\n    readonly gameOptions: Required<SessionBasedGameSetupOptions<TeamInfo, MapInfo, Player>>;\n    gamePhase: "beforeGame" | "inGame" | "gameFinished";\n    private startingRound;\n    private players;\n    map: MapInfo | null;\n    private gameStartTime;\n    private startGameAt;\n    private endGameAt;\n    private mapVoter;\n    /** Bumped by each loadMap, so a paste or clear still waiting on a chunk to load can\'t overwrite the next map */\n    private mapLoadGeneration;\n    messageColours: {\n        error: string;\n        success: string;\n        info: string;\n    };\n    private get playersForFullLobby();\n    private get playerCount();\n    constructor(gameOptions: Required<SessionBasedGameSetupOptions<TeamInfo, MapInfo, Player>>);\n    /**\n     * Gets the player object for a given player ID.\n     * @param playerId The player ID to get the player for\n     */\n    getPlayer(playerId: PlayerId): Player;\n    /**\n     * Gets all the players in the game, including spectators.\n     * @returns An iterator of all the players in the game.\n     */\n    getPlayers(): Generator<Player>;\n    getStartingInText(): string | CustomTextStyling;\n    /**\n     * Gives all players coloured armour based on their team name. Spectators will get black armour.\n     * If their team name is not a valid colour, they will be skipped.\n     */\n    giveColouredArmourToEveryone(): void;\n    onPlayerJoin(playerId: PlayerId): void;\n    onPlayerLeave(playerId: PlayerId): void;\n    onPlayerDie(playerId: PlayerId): void;\n    checkWin(): void;\n    onPlayerChat(playerId: PlayerId, message: string): _bloxd.ChatTags;\n    onPlayerBoughtShopItem(playerId: PlayerId, categoryKey: string, itemKey: string): void;\n    /**\n     * A match\'s spectators may not hit mobs: each new mob turns every player\'s canAttack on for it, so the spectator\'s own\n     * canAttack settings can\'t stop them. Lobby players, who also carry isSpectating, still may.\n     */\n    onPlayerDamagingMob(playerId: PlayerId): "preventDamage" | undefined;\n    tick(): void;\n    private getTeamsAlive;\n    private updateTimeTillStart;\n    private setStartGame;\n    private checkGameTransition;\n    private sendRightInfoText;\n    private loadMap;\n    private startGame;\n    /**\n     * Whether spectators should render faded. gamePhase can\'t be read directly: it only flips to\n     * "inGame" once startGame() has started every player, and the sit-out spectators it makes\n     * along the way need fading too.\n     */\n    spectatorsAreFaded(): boolean;\n    private assignTeams;\n    /**\n     * Manually sets a team to win the game. Will begin the game reset timer to restart the game.#\n     * Automatically called when there is only one team left.\n     * @param winningTeam - The team object that won the game.\n     */\n    makeTeamWin(winningTeam: TeamInfo | null): void;\n    private resetGame;\n    onBlockStandStart(playerId: PlayerId, x: number, y: number, z: number, blockName: BlockName): void;\n    private placeTeamPad;\n    private placeTeamPads;\n}\n\ndeclare class SessionBasedPlayer<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>> {\n    readonly playerId: PlayerId;\n    readonly game: SessionBasedGame<TeamInfo, MapInfo, SessionBasedPlayer<TeamInfo, MapInfo>>;\n    isSpectating: boolean;\n    team: TeamInfo | null;\n    requestedTeam: TeamInfo | null;\n    qTextId: string | null;\n    constructor(playerId: PlayerId, game: SessionBasedGame<TeamInfo, MapInfo, SessionBasedPlayer<TeamInfo, MapInfo>>);\n    private spawn;\n    /**\n     * Sets the player as playing the game, setting their health, shields, and other settings.\n     * Automatically called at the start of a game for players assigned to a team.\n     */\n    startPlaying(): void;\n    /**\n     * Sets the player as spectating the game, resetting their health, shields, and other settings.\n     * Automatically called at the start of a game for players not assigned to a team.\n     * Call this function to turn a player into a spectator (for example, once they die).\n     */\n    startSpectating(): void;\n    private updateOtherEntitySettings;\n    onMessage(): ChatTags;\n    onRespawnRequest(): Pos | undefined;\n    /**\n     * Gets the position of the player relative to the play area.\n     * @returns The position of the player relative to the play area.\n     */\n    getPositionInPlayArea(): Pos;\n}\n\ntype BaseTeamInfo = RecursiveReadonly<{\n    name: string;\n    maxPlayers: number;\n    colour: string;\n}>;\n/** A world rectangle (rounded outwards to chunk boundaries), or a project schematic path. */\ntype MapSource = RecursiveReadonly<{\n    rect: [Pos, Pos];\n    schematic?: never;\n} | {\n    schematic: string;\n    rect?: never;\n}>;\ntype BaseMapInfo<TeamInfo extends BaseTeamInfo> = RecursiveReadonly<{\n    /** The name of the map */\n    name: string;\n    /** The icon of the map - used in the Map Voting Shop UI */\n    icon: string;\n    source: MapSource;\n}> & {\n    readonly teams: Record<TeamInfo["name"], RecursiveReadonly<{\n        spawn: Pos;\n        spawnFacing: Pos;\n    }>>;\n};\ntype Constructor<T> = new (...args: any[]) => T;\ntype TeamPadInfo = RecursiveReadonly<{\n    rect: [Pos, Pos];\n    emptyBlock: BlockName;\n    fullBlock: BlockName;\n}>;\ntype SessionBasedGameSetupOptions<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>, Player extends SessionBasedPlayer<TeamInfo, MapInfo>> = {\n    teams: readonly TeamInfo[];\n    maps: readonly MapInfo[];\n    /** Lobby area information */\n    lobby: RecursiveReadonly<{\n        source: MapSource;\n        spawn: Pos;\n        spawnFacing: Pos;\n    }> & {\n        /** Block coordinates representing the start and the end of the team pads. Offset from the lowest corner of the map (after rounding outwards). If not provided, team choosing will be disabled. */\n        teamPads?: Record<TeamInfo["name"], TeamPadInfo>;\n    };\n    /** Block coordinates representing the start and the end of the play area. These will be rounded outwards to the nearest chunk boundary */\n    playAreaRect: readonly [Pos, Pos];\n    /** Maximum number of spectators allowed in the game */\n    maxSpectators?: number;\n    /** The number of seconds to wait before resetting the game after the game finishes */\n    emptyLobbyStartInSecs?: number;\n    /** The number of seconds to wait before starting the game when the lobby is full */\n    fullLobbyStartInSecs?: number;\n    /** The number of seconds to wait before resetting the game after the game finishes */\n    gameResetInSecs?: number;\n    /** Enable Map Voting - If enabled, players will be able to vote for the next map to play. */\n    mapVotingEnabled?: boolean;\n    /** Function to call when the game starts */\n    onStart?: () => void;\n    /** Function to call when the game finishes */\n    onFinish?: (winningTeam: TeamInfo) => void;\n    /** Function to get the RightInfoText for a player */\n    getRightInfoText?: (player: SessionBasedPlayer<TeamInfo, MapInfo>) => string | CustomTextStyling | null;\n    /** The constructor for the player class. This should be a class that extends SessionBasedPlayer */\n    playerConstructor?: Constructor<Player>;\n};\n\n/**\n * Create a new SessionBasedGame.\n * @param opts - The options for the game.\n * @param opts.teams - The teams for the game. This should include the team name, max players for this team, and hex colour.\n * @param opts.maps - The maps for the game. This should include the map name, source rectangle or schematic path, and the spawn positions for each team.\n * @param opts.lobby - The lobby area. This should include the source rectangle or schematic path, spawn info, and team pads for team choosing.\n * @param opts.playAreaRect - The play area rectangle. These will be rounded outwards to the nearest chunk boundary\n * @param opts.maxSpectators - The maximum number of spectators allowed in the game.\n * @param opts.emptyLobbyStartInSecs - The number of seconds to wait for the game to start when the lobby isn\'t full yet.\n * @param opts.fullLobbyStartInSecs - The number of seconds to wait for the game to start when the lobby is full.\n * @param opts.gameResetInSecs - The number of seconds to wait before resetting the game after the game finishes.\n * @param opts.mapVotingEnabled - Whether to enable map voting.\n * @param opts.onStart - The function to call when the game starts.\n * @param opts.onFinish - The function to call when the game finishes.\n * @param opts.getRightInfoText - The function to call to get the RightInfoText for the game.\n * @param opts.playerConstructor - The constructor for the player class. This should be a class that extends SessionBasedPlayer\n * @returns The game instance\n */\ndeclare function createGame<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>, Player extends SessionBasedPlayer<TeamInfo, MapInfo>>(opts: SessionBasedGameSetupOptions<TeamInfo, MapInfo, Player>): SessionBasedGame<TeamInfo, MapInfo, Player>;\n\nexport { SessionBasedGame, SessionBasedPlayer, createGame };\nexport type { BaseMapInfo, BaseTeamInfo, MapSource, SessionBasedGameSetupOptions };\n'
      },
      UE = {
        debug: {
          name: "debug",
          specifier: "@plugins/debug",
          sourceVfsPath: "/node_modules/@plugins/debug/index.ts",
          typesVfsPath: "/node_modules/@plugins/debug/index.d.ts",
          files: uE.files,
          dependencies: uE.dependencies,
          bundledSource: uE.bundledSource,
          types: uE.types
        },
        dialogue: {
          name: "dialogue",
          specifier: "@plugins/dialogue",
          sourceVfsPath: "/node_modules/@plugins/dialogue/index.ts",
          typesVfsPath: "/node_modules/@plugins/dialogue/index.d.ts",
          files: OE.files,
          dependencies: OE.dependencies,
          bundledSource: OE.bundledSource,
          types: OE.types
        },
        helpers: {
          name: "helpers",
          specifier: "@plugins/helpers",
          sourceVfsPath: "/node_modules/@plugins/helpers/index.ts",
          typesVfsPath: "/node_modules/@plugins/helpers/index.d.ts",
          files: pE.files,
          dependencies: pE.dependencies,
          bundledSource: pE.bundledSource,
          types: pE.types
        },
        sessionBasedGame: {
          name: "sessionBasedGame",
          specifier: "@plugins/sessionBasedGame",
          sourceVfsPath: "/node_modules/@plugins/sessionBasedGame/index.ts",
          typesVfsPath: "/node_modules/@plugins/sessionBasedGame/index.d.ts",
          files: lE.files,
          dependencies: lE.dependencies,
          bundledSource: lE.bundledSource,
          types: lE.types
        }
      };

    function DE(EE) {
      const mE = [],
        XE = new Set,
        uE = EE => {
          if (XE.has(EE)) return;
          const OE = UE[EE];
          if (OE) {
            XE.add(EE);
            for (const EE of OE.dependencies) uE(EE);
            mE.push(EE)
          }
        };
      for (const OE of EE) uE(OE);
      return mE
    }
  },
  42124: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => DE,
      f: () => UE,
      j: () => lE,
      k: () => pE,
      m: () => qE,
      p: () => CE,
      r: () => ME,
      t: () => LE,
      w: () => cE
    });
    var uE = XE(787);
    const OE = ["quickjs", "ses"];

    function pE(EE) {
      return OE.includes(EE)
    }

    function lE(EE) {
      return EE === uE.i || EE === uE.m
    }

    function UE(EE, mE) {
      return EE === uE.i && mE === uE.m || EE === uE.m && mE === uE.i
    }

    function DE(EE) {
      const mE = uE.m in EE,
        XE = uE.i in EE;
      return mE && XE ? null : mE ? uE.m : XE ? uE.i : null
    }

    function qE(EE, mE, XE) {
      const uE = `${mE}/`;
      return EE.filter((EE => EE.startsWith(uE))).map((EE => [EE, `${XE}/${EE.slice(uE.length)}`]))
    }

    function CE(EE, mE) {
      let XE = 0;
      for (const [uE, OE] of Object.entries(EE)) uE !== mE && (XE += OE.length);
      return XE
    }
    const IE = "@plugins/";

    function cE(EE) {
      return `${IE}${EE}`
    }

    function LE(EE, mE) {
      return `/node_modules/@plugins/${EE}/${mE}`
    }

    function ME(EE) {
      if (!EE.startsWith(IE)) return null;
      const mE = EE.slice(IE.length);
      return function(EE) {
        return /^[a-zA-Z][a-zA-Z0-9_-]*$/.test(EE)
      }(mE) ? mE : null
    }
  },
  42128: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => UE,
      f: () => OE,
      i: () => lE,
      k: () => DE,
      n: () => pE
    });
    var uE = XE(4243);
    const OE = 5,
      pE = "[SCHEMATIC]",
      lE = 1024e4;

    function UE(EE) {
      return EE.endsWith(".bloxdschem") && (0, uE.s)(EE.slice(0, -11) + ".ts") && EE.length <= 64
    }

    function DE(EE) {
      return Object.fromEntries(Object.keys(EE).map((EE => [EE, pE])))
    }
  },
  41784: () => {}
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);