export const id = 265;
export const ids = [265];
export const modules = {
  42170: (II, LI, eI) => {
    eI.d(LI, {
      c: () => FI
    });
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(5506),
      SI = eI(29),
      fI = eI(3072),
      GI = eI(5285),
      uI = eI(2584),
      yI = eI(26),
      TI = eI(2492),
      HI = eI(42172),
      vI = eI(3921),
      cI = eI(5423),
      JI = eI(4835),
      BI = eI(4821),
      hI = eI(4812),
      pI = eI(6420),
      zI = eI(42181),
      dI = eI(3054),
      CI = eI(2593),
      wI = eI(42196);
    const mI = 15e3,
      UI = 6e4;
    eI(42205);
    var sI = eI(1336);

    function WI(II) {
      for (let eI = II.length - 1; eI >= 0; eI--) {
        const AI = "string" === typeof(LI = II[eI]) ? LI : "str" in LI && "string" === typeof LI.str ? LI.str : "";
        if ("" !== AI.trim()) return AI
      }
      var LI;
      return ""
    }

    function FI(II) {
      let {
        messages: LI,
        reportedPlayers: eI,
        linesLimited: XI = !1
      } = II;
      const aI = function(II, LI) {
        const [eI, XI] = (0, AI.useState)(null), [aI, KI] = (0, AI.useState)(0);
        (0, AI.useEffect)((() => {
          if (LI) return (0, wI.m)((() => {
            XI(performance.now())
          }))
        }), [LI]);
        const SI = performance.now(),
          fI = null !== eI && SI - eI < UI,
          GI = Math.min(fI ? 6 : 3, II.length);
        let uI = 0;
        for (; uI < GI && SI - II[uI].receivedAt < mI;) uI++;
        const yI = uI > 0 ? II[uI - 1].receivedAt + mI : 1 / 0,
          TI = Math.min(yI, fI ? eI + UI : 1 / 0);
        return (0, AI.useEffect)((() => {
          if (!LI || TI === 1 / 0) return;
          const II = setTimeout((() => {
            KI((II => II + 1))
          }), Math.max(0, Math.ceil(TI - performance.now())));
          return () => {
            clearTimeout(II)
          }
        }), [LI, TI, aI]), LI ? uI : void 0
      }(LI, XI);
      return (0, sI.jsx)(sI.Fragment, {
        children: LI.map(((II, LI) => (0, sI.jsx)(lI, {
          message: II,
          reportedPlayers: eI,
          hidden: void 0 !== aI && LI >= aI
        }, II.clientChatMsgId)))
      })
    }
    const lI = (0, AI.memo)((function(II) {
      var LI;
      let {
        message: eI,
        reportedPlayers: XI,
        hidden: wI
      } = II;
      const mI = (0, AI.useRef)(null),
        [UI] = (0, AI.useState)(dI.g),
        FI = (0, AI.useRef)(!1);
      FI.current ||= wI;
      const {
        author: lI
      } = eI, nI = null === lI || void 0 === lI ? void 0 : lI.id, DI = null !== (LI = null === lI || void 0 === lI ? void 0 : lI.name) && void 0 !== LI ? LI : void 0, OI = (0, uI.d)(DI), MI = null !== lI && void 0 !== lI && lI.profileEffect ? vI.c[lI.profileEffect] : void 0, NI = null !== lI && !lI.local, {
        worldCodeLineId: ZI
      } = eI, jI = (0, CI.i)("hiddenPlayerNames", (II => (0, cI.n)(NI, DI, II))), QI = null === eI.serverChatMsgId || null === lI ? null : {
        text: WI(eI.content),
        hiddenFromReplay: eI.hiddenFromReplay,
        serverChatMsgId: eI.serverChatMsgId,
        authorId: lI.id
      }, iI = (0, GI.j)(NI && null !== DI && void 0 !== DI ? DI : null), VI = (0, hI.h)(mI);
      (0, AI.useEffect)((() => () => {
        hI.c.closeIfOwner(mI)
      }), []);
      const EI = null !== lI && null !== ZI,
        xI = [];
      NI && null !== QI && !XI.includes(nI) && xI.push({
        icon: "flag",
        text: EI ? "general:reportPlayer" : "general:report",
        onClick: () => {
          SI.i.zy("OpenReportMenu", {
            playerEId: nI,
            playerName: DI,
            Xy: QI,
            serverChatMsgId: QI.serverChatMsgId
          })
        }
      }), null !== ZI && xI.push({
        icon: "flag",
        text: EI ? "general:reportGameMessage" : "general:report",
        onClick: () => {
          SI.i.zy("OpenReportMenu", {
            playerEId: null,
            playerName: void 0,
            Xy: {
              text: (0, KI.i)(eI.content),
              hiddenFromReplay: eI.hiddenFromReplay
            },
            serverChatMsgId: ZI
          })
        }
      });
      const YI = NI && void 0 !== DI ? (0, pI.c)(iI, DI, QI) : [];
      return (0, sI.jsxs)("div", {
        ref: mI,
        className: aI()("MessageWrapper", {
          ChatMsgSelectWrapper: nI,
          Still: UI || FI.current,
          HiddenLine: wI
        }),
        "data-replay-hidden": eI.hiddenFromReplay ? "" : void 0,
        onContextMenu: jI ? II => {
          (0, JI.f)(mI, II, {
            ...(0, cI.l)(nI, DI),
            showLocation: !1,
            status: null,
            extraActions: xI,
            moderationActions: (0, zI.c)(DI),
            friendRequestSource: "chat"
          }, yI.e.get("isTouchScreen"))
        } : void 0,
        onPointerDown: jI ? II => {
          (0, BI.c)(II, (() => (0, cI.l)(nI, DI).playerSocialPreview))
        } : void 0,
        children: [MI && (0, sI.jsx)(MI, {
          className: "ChatMessageBackground",
          simple: !0
        }), (NI || null !== ZI) && !VI && (0, sI.jsx)(HI.d, {
          className: "ChatFloatingActions",
          triggerElementRef: mI,
          options: [...xI.map((II => {
            let {
              icon: LI,
              text: eI,
              onClick: AI
            } = II;
            return {
              icon: LI,
              text: eI,
              onPointerDown: AI
            }
          })), ...YI, {
            icon: "user-plus",
            text: "socialBar:sendFriendRequest",
            onPointerDown: II => {
              (0, fI.i)(DI, "chat")
            },
            analyticsClick: {
              id: "social.add_friend",
              value: "chat"
            },
            show: jI && "blocked" !== iI
          }]
        }), (0, sI.jsx)(TI.b, {
          text: eI.content,
          friendBadgeFor: OI ? DI : void 0
        }, eI.clientChatMsgId)]
      }, eI.clientChatMsgId)
    }))
  },
  42499: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      CodeEditor: () => KX
    });
    var AI = eI(73),
      XI = eI(29),
      aI = eI(1840),
      KI = eI(435),
      SI = eI(2532),
      fI = eI(42505),
      GI = eI(42532),
      uI = eI(2593),
      yI = eI(3333),
      TI = eI(1374),
      HI = eI(1533),
      vI = eI(6828),
      cI = eI(4126),
      JI = eI(1853),
      BI = eI(121),
      hI = eI(2502),
      pI = eI(1864),
      zI = eI(1309),
      dI = eI.n(zI),
      CI = eI(1438),
      wI = eI(424),
      mI = eI(757),
      UI = eI(4122),
      sI = eI(42546),
      WI = eI(733),
      FI = eI(41590),
      lI = eI(441),
      nI = eI(1771),
      DI = eI(1743),
      OI = eI(1736),
      MI = eI(4081),
      NI = eI(1336);

    function ZI(II) {
      let {
        peers: LI
      } = II;
      const [eI, XI] = (0, AI.useState)(null), aI = (0, uI.m)("players"), KI = (0, AI.useRef)(LI);
      LI.length > 0 && (KI.current = LI);
      const SI = KI.current;
      return 0 === SI.length ? null : (0, NI.jsx)("div", {
        className: "CodeEditorPresence",
        children: SI.map((II => {
          var LI, AI;
          const KI = null !== (LI = null === (AI = aI.byId[II.playerId]) || void 0 === AI ? void 0 : AI.cosmetics) && void 0 !== LI ? LI : {};
          return (0, NI.jsxs)("div", {
            className: dI()("PresenceIcon", {
              Viewer: !II.isEditor
            }),
            style: {
              backgroundColor: II.colour
            },
            onMouseEnter: () => {
              XI(II.playerId)
            },
            onMouseLeave: () => {
              XI(null)
            },
            children: [(0, NI.jsx)(MI.c, {
              cosmetics: KI
            }), eI === II.playerId && (0, NI.jsx)("div", {
              className: "PresenceTooltip",
              style: {
                backgroundColor: II.colour
              },
              children: II.playerName
            })]
          }, II.playerId)
        }))
      })
    }
    var jI = eI(1091),
      QI = eI(42534),
      iI = eI(42172),
      VI = eI(42548);

    function EI(II) {
      const LI = II.split("/"),
        eI = [];
      for (let AI = 1; AI < LI.length; AI++) eI.push(LI.slice(0, AI).join("/"));
      return eI
    }

    function xI(II) {
      return II.slice(II.lastIndexOf("/") + 1)
    }
    var YI = eI(42539);
    const rI = (0, AI.memo)((function(II) {
      var LI;
      let {
        files: eI,
        activePath: XI,
        canEdit: aI,
        directoryLinked: KI,
        pluginNames: SI,
        activePluginName: fI,
        activePluginFile: GI,
        onSelect: uI,
        onSelectPlugin: yI,
        onCreate: TI,
        onRename: HI,
        onRenameFolder: vI,
        onDelete: cI,
        onToggleDirectorySync: BI,
        schematics: hI,
        onManageSchematic: pI
      } = II;
      const {
        t: zI
      } = (0, CI.C)(), dI = null !== (LI = (0, sI.d)(eI)) && void 0 !== LI ? LI : mI.d, wI = Object.keys(eI), [WI, lI] = (0, AI.useState)((() => new Set)), DI = function(II, LI, eI) {
        const AI = {
          folders: new Map,
          files: []
        };
        for (const KI of II) {
          if (KI === LI) continue;
          let II = AI;
          for (const LI of EI(KI)) {
            let eI = II.folders.get(LI);
            eI || (eI = {
              folders: new Map,
              files: []
            }, II.folders.set(LI, eI)), II = eI
          }
          II.files.push(KI)
        }
        const XI = [];
        II.includes(LI) && XI.push({
          kind: "file",
          path: LI,
          name: xI(LI),
          depth: 0
        });
        const aI = (II, LI) => {
          const AI = [...II.folders.entries()].sort(((II, LI) => {
            let [eI] = II, [AI] = LI;
            return eI.localeCompare(AI)
          }));
          for (const [KI, SI] of AI) {
            const II = eI.has(KI);
            XI.push({
              kind: "folder",
              path: KI,
              name: xI(KI),
              depth: LI,
              collapsed: II
            }), II || aI(SI, LI + 1)
          }
          II.files.sort(((II, LI) => II.localeCompare(LI)));
          for (const eI of II.files) XI.push({
            kind: "file",
            path: eI,
            name: xI(eI),
            depth: LI
          })
        };
        return aI(AI, 0), XI
      }(wI, dI, WI);
      (0, AI.useEffect)((() => {
        lI((II => {
          const LI = new Set(II);
          let eI = !1;
          for (const AI of EI(XI)) eI = LI.delete(AI) || eI;
          return eI ? LI : II
        }))
      }), [XI]);
      const MI = wI.length >= FI.H,
        ZI = (II, LI) => {
          if (II.length > UI.y) return `Path must be at most ${UI.y} characters`;
          if (!(0, UI.u)(II)) return "Use a relative .js, .ts, or .d.ts path, e.g. lib/util.js";
          if ("index.d.ts" === II) return "index.d.ts cannot be the world-code entry";
          const AI = !!LI && (0, sI.f)(LI, II);
          if (LI && (0, sI.g)(LI) && !AI) return `Cannot rename ${LI} (only swapping ${mI.d} and ${mI.f} is allowed)`;
          if (II in eI) return "A file with that path already exists";
          if ((0, sI.g)(II) && !AI) {
            if ((II === mI.d ? mI.f : mI.d) in eI) return `World code cannot have both ${mI.d} and ${mI.f}`
          }
          return null
        },
        jI = II => {
          OI.NotificationProvider.showInputPopup({
            title: "codeEditor:newFile",
            subtitle: "codeEditor:newFilePathHint",
            placeholderText: "lib/util.js",
            initialValue: void 0 === II ? void 0 : `${II}/`,
            submitText: "general:create",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${YI.b}`,
            validate: II => ZI(II)
          }).getResult().then((II => {
            "notificationTornDown" !== II && null !== II && "submit" === II.type && TI(II.value)
          }))
        },
        iI = II => {
          OI.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFile",
            subtitle: "codeEditor:newFilePathHint",
            initialValue: II,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${YI.b}`,
            validate: LI => LI === II ? "That is already the file's path" : ZI(LI, II)
          }).getResult().then((LI => {
            "notificationTornDown" !== LI && null !== LI && "submit" === LI.type && HI(II, LI.value)
          }))
        },
        rI = II => {
          const LI = II => II.replace(/\/+$/, "");
          OI.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFolder",
            subtitle: "codeEditor:renameFolderHint",
            initialValue: II,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${YI.b}`,
            validate: eI => {
              const AI = LI(eI);
              if (AI === II) return "That is already the folder's path";
              for (const [LI, XI] of(0, sI.j)(wI, II, AI)) {
                const II = ZI(XI, LI);
                if (null !== II) return II
              }
              return null
            }
          }).getResult().then((eI => {
            "notificationTornDown" !== eI && null !== eI && "submit" === eI.type && vI(II, LI(eI.value))
          }))
        },
        RI = II => {
          OI.NotificationProvider.showPromptPopup({
            title: "codeEditor:deleteFile",
            subtitle: "codeEditor:deleteFileConfirm",
            textOpts: {
              subtitle: {
                path: II
              }
            },
            confirmText: "general:delete",
            tone: "destructive",
            cancelText: "general:cancel",
            middleScreenPopupContainerClassName: YI.b
          }).getResult().then((LI => {
            !0 === LI && cI(II)
          }))
        };
      return (0, NI.jsxs)("div", {
        className: "CodeEditorFileTree",
        children: [(0, NI.jsxs)("div", {
          className: "FileTreeHeader",
          children: [(0, NI.jsx)("span", {
            children: "Files"
          }), aI && !MI && (0, NI.jsx)(JI.n, {
            className: "FileTreeHeaderButton",
            onClick: () => {
              jI()
            },
            children: (0, NI.jsx)(nI.d, {
              name: "plus"
            })
          })]
        }), (0, NI.jsxs)("div", {
          className: "FileTreeList",
          children: [DI.map((II => {
            const LI = II.path;
            if ("folder" === II.kind) return (0, NI.jsx)(tI, {
              path: LI,
              name: II.name,
              depth: II.depth,
              collapsed: II.collapsed,
              onToggle: () => {
                var II;
                II = LI, lI((LI => {
                  const eI = new Set(LI);
                  return eI.delete(II) || eI.add(II), eI
                }))
              },
              canCreate: aI && !MI,
              canRename: aI,
              onCreate: jI,
              onRename: rI
            }, `folder:${LI}`);
            const AI = (0, sI.g)(LI),
              KI = mI.d in eI && mI.f in eI,
              SI = !AI || KI,
              GI = null === fI && LI === XI;
            return (0, NI.jsx)(PI, {
              path: LI,
              label: II.name,
              depth: II.depth,
              isActive: GI,
              canRename: aI,
              onSelect: uI,
              onRename: iI,
              onDelete: RI,
              canDelete: SI && aI
            }, LI)
          })), (0, NI.jsxs)("div", {
            className: "FileTreeHeader Secondary",
            children: [(0, NI.jsxs)("span", {
              children: ["Schematics (", Object.keys(hI).length, "/", VI.d, ")"]
            }), aI && (0, NI.jsx)(JI.n, {
              className: "FileTreeHeaderButton",
              disabled: Object.keys(hI).length >= VI.d,
              onClick: () => {
                pI("")
              },
              children: (0, NI.jsx)(nI.d, {
                name: "plus"
              })
            })]
          }), Object.keys(hI).sort().map((II => (0, NI.jsx)(PI, {
            path: II,
            isActive: !1,
            canRename: !1,
            canDelete: !1,
            onSelect: pI
          }, II))), SI.length > 0 && (0, NI.jsxs)(NI.Fragment, {
            children: [(0, NI.jsx)("div", {
              className: "FileTreeHeader Secondary",
              children: (0, NI.jsx)("span", {
                children: "Plugins"
              })
            }), SI.map((II => {
              var LI;
              const eI = QI.e[II],
                AI = Object.keys(null !== (LI = null === eI || void 0 === eI ? void 0 : eI.files) && void 0 !== LI ? LI : {
                  "index.ts": ""
                }).sort(((II, LI) => "index.ts" === II ? -1 : "index.ts" === LI ? 1 : II.localeCompare(LI)));
              return (0, NI.jsxs)("div", {
                children: [(0, NI.jsx)("div", {
                  className: "FileTreePluginName",
                  children: (0, sI.t)(II)
                }), AI.map((LI => (0, NI.jsx)(PI, {
                  path: LI,
                  nested: !0,
                  isActive: fI === II && GI === LI,
                  canRename: !1,
                  onSelect: () => {
                    yI(II, LI)
                  },
                  canDelete: !1
                }, LI)))]
              }, II)
            }))]
          })]
        }), (0, NI.jsx)("div", {
          className: "FileTreeFooter",
          children: (0, NI.jsx)(JI.f, {
            className: "FileTreeFooterButton",
            onClick: BI,
            children: zI(KI ? "codeEditor:directorySyncUnlink" : "codeEditor:directorySyncLink")
          })
        })]
      })
    }));

    function RI(II) {
      return II > 0 ? {
        className: "Indented",
        style: {
          "--tree-depth": II
        }
      } : {
        className: void 0,
        style: void 0
      }
    }

    function qI(II) {
      let {
        depth: LI
      } = II;
      return (0, NI.jsx)(NI.Fragment, {
        children: Array.from({
          length: LI
        }, ((II, LI) => (0, NI.jsx)("span", {
          className: "FileTreeIndentGuide",
          style: {
            "--guide-level": LI
          }
        }, LI)))
      })
    }

    function tI(II) {
      let {
        path: LI,
        name: eI,
        depth: AI,
        collapsed: XI,
        onToggle: aI,
        canCreate: KI,
        canRename: SI,
        onCreate: fI,
        onRename: GI
      } = II;
      const uI = [];
      KI && uI.push({
        icon: "plus",
        text: "codeEditor:newFile",
        onPointerDown: () => {
          fI(LI)
        }
      }), SI && uI.push({
        icon: "pen",
        text: "codeEditor:renameFolder",
        onPointerDown: () => {
          GI(LI)
        }
      });
      const yI = RI(AI);
      return (0, NI.jsxs)("div", {
        className: dI()("FileTreeItem FileTreeFolder", yI.className),
        style: yI.style,
        children: [(0, NI.jsx)(qI, {
          depth: AI
        }), (0, NI.jsxs)("button", {
          type: "button",
          className: "FileTreeItemName",
          "aria-expanded": !XI,
          onClick: aI,
          children: [(0, NI.jsx)(nI.d, {
            className: "FileTreeFolderCaret",
            name: XI ? "caret-right" : "caret-down"
          }), (0, NI.jsx)(nI.d, {
            className: "FileTreeFolderIcon",
            name: XI ? "folder" : "folder-open"
          }), eI]
        }), (0, NI.jsx)(gI, {
          path: LI,
          actions: uI
        })]
      })
    }

    function gI(II) {
      let {
        path: LI,
        actions: eI
      } = II;
      const XI = (0, AI.useRef)(null);
      return 0 === eI.length ? null : (0, NI.jsxs)("div", {
        ref: XI,
        className: "FileTreeItemActions",
        children: [(0, NI.jsx)("button", {
          type: "button",
          className: "FileTreeActionMenuButton",
          "aria-label": `Actions for ${LI}`,
          children: (0, NI.jsx)(nI.d, {
            name: "ellipsis"
          })
        }), (0, NI.jsx)(iI.d, {
          triggerElementRef: XI,
          options: eI
        })]
      })
    }

    function PI(II) {
      let {
        path: LI,
        label: eI = LI,
        depth: AI = 0,
        isActive: XI,
        canRename: aI,
        onSelect: KI,
        onRename: SI,
        onDelete: fI,
        canDelete: GI,
        nested: uI
      } = II;
      const yI = [];
      aI && SI && yI.push({
        icon: "pen",
        text: "codeEditor:rename",
        onPointerDown: () => {
          SI(LI)
        }
      }), GI && fI && yI.push({
        icon: "xmark",
        text: "general:delete",
        onPointerDown: () => {
          fI(LI)
        }
      });
      const TI = RI(AI);
      return (0, NI.jsxs)("div", {
        className: dI()("FileTreeItem", TI.className, {
          Active: XI,
          Nested: uI
        }),
        style: TI.style,
        children: [(0, NI.jsx)(qI, {
          depth: AI
        }), (0, NI.jsx)("button", {
          type: "button",
          className: "FileTreeItemName",
          title: eI === LI ? void 0 : LI,
          onClick: () => {
            KI(LI)
          },
          children: eI
        }), (0, NI.jsx)(gI, {
          path: LI,
          actions: yI
        })]
      })
    }
    async function bI(II) {
      const LI = (0, sI.d)(II);
      if (!LI || "" === II[LI].trim()) return [];
      const {
        collectImportedWorldCodePluginNames: AI
      } = await Promise.all([eI.e(362), eI.e(363)]).then((() => eI(55062)));
      return (0, QI.b)(AI(II))
    }
    var kI = eI(42551),
      oI = eI(725),
      IL = eI(1559);

    function LL(II, LI) {
      const eI = Object.keys(II),
        AI = Object.keys(LI);
      if (eI.length !== AI.length) return !1;
      for (const XI of eI)
        if (!(XI in LI) || II[XI] !== LI[XI]) return !1;
      return !0
    }

    function eL(II, LI) {
      const eI = [],
        AI = [],
        XI = [];
      for (const aI of Object.keys(LI)) aI in II ? II[aI] !== LI[aI] && XI.push(aI) : eI.push(aI);
      for (const aI of Object.keys(II)) aI in LI || AI.push(aI);
      return eI.sort(), AI.sort(), XI.sort(), {
        creates: eI,
        deletes: AI,
        updates: XI
      }
    }

    function AL(II, LI) {
      var eI;
      const AI = {
          ...II
        },
        XI = (0, sI.d)(LI),
        aI = (0, sI.d)(AI);
      if (mI.d in AI && mI.f in AI) {
        const II = null !== XI && void 0 !== XI ? XI : mI.f,
          eI = II === mI.d ? mI.f : mI.d;
        var KI;
        if (!(II in AI)) AI[II] = null !== (KI = LI[II]) && void 0 !== KI ? KI : "";
        return delete AI[eI], AI
      }
      var SI;
      return XI && !(XI in AI) ? (aI || (AI[XI] = null !== (SI = LI[XI]) && void 0 !== SI ? SI : ""), AI) : (aI || XI || (AI[mI.d] = null !== (eI = AI[mI.d]) && void 0 !== eI ? eI : "", delete AI[mI.f]), AI)
    }

    function XL(II, LI) {
      const eI = (0, sI.d)(LI),
        AI = mI.d in LI && mI.f in LI;
      return II.filter((II => !(0, sI.g)(II) || (!!AI || eI !== II)))
    }
    async function aL(II, LI, AI) {
      const XI = II.getLobbyFiles(),
        aI = (0, FI.o)(AI, (0, sI.l)(XI, LI)),
        KI = await II.ensureJoined(LI),
        fI = (0, UI.C)(KI.docKey);
      if (KI.doc === aI) return;
      for (let eI = 0; eI < 100; eI++) {
        const eI = II.getCollabSnapshot();
        if (eI && (0, UI.C)(eI.docKey) === fI && II.getActivePath() === LI) {
          if (II.replaceActiveDoc(fI, aI)) return;
          await (0, oI.L)(40)
        } else await (0, oI.L)(40)
      }
      const {
        ChangeSet: GI
      } = await eI.e(359).then((() => eI(54678))), uI = II.getCollabSnapshot(), HI = uI && (0, UI.C)(uI.docKey) === fI ? uI : KI;
      await async function(II, LI, eI, AI) {
        const XI = II.of({
            from: 0,
            to: eI.length,
            insert: AI
          }, eI.length),
          aI = JSON.stringify([{
            clientID: LI.clientID,
            changes: XI.toJSON()
          }]),
          KI = (0, UI.C)(LI.docKey);
        aI.length <= UI.k ? SI.gameBridge.send("sendCodeCollab", {
          rL: UI.e.Push,
          RL: KI,
          qL: LI.version,
          PL: aI
        }) : await (0, TI.postJsonWithMetricsCookiesAndJsonResponse)(`${LI.httpConfig.gsUrl}/code/collab-push`, yI.k["collab-push"].toBuffer({
          gameNameWithVariation: LI.httpConfig.gameNameWithVariation,
          lobbyName: LI.httpConfig.lobbyName,
          docKey: KI,
          version: LI.version,
          updates: aI
        }), {
          retries: 0
        })
      }(GI, HI, HI.doc, aI)
    }
    class KL {
      constructor(II) {
        this.handle = null, this.lastSynced = {}, this.lastLobbySeen = null, this.pendingDocText = new Map, this.flushingDocText = !1, this.recheckingDisk = !1, this.stopWatch = null, this.lobbyPollTimer = null, this.running = !1, this.applying = !1, this.reconcileSettled = !1, this.reconcileInFlight = !1, this.linked = !1, this.scaffoldedPluginNamesKey = null, this.scaffoldingLocalTypes = Promise.resolve(), this.bridge = void 0, this.bridge = II
      }
      async writeLobbyFiles(II) {
        const LI = {
            ...this.bridge.getLobbyFiles()
          },
          eI = {
            ...LI
          };
        for (const {
            path: aI,
            text: KI
          }
          of II) eI[aI] = KI;
        if (!II.every((II => {
            let {
              path: LI,
              text: AI
            } = II;
            return (0, FI.o)(AI, (0, sI.l)(eI, LI)) === AI
          }))) return !1;
        const AI = [];
        try {
          for (const {
              path: LI,
              text: eI
            }
            of II) AI.push(LI), LI in this.bridge.getLobbyFiles() || (this.bridge.createFile(LI, {
            focus: !1
          }), await this.bridge.waitForLobbyPath(LI, !0)), await aL(this.bridge, LI, eI)
        } catch (XI) {
          for (const II of AI) II in LI ? await aL(this.bridge, II, LI[II]).catch((LI => {
            console.error("World Code AI: couldn't put back", II, LI)
          })) : this.bridge.deleteFile(II);
          throw XI
        }
        return !0
      }
      isLinked() {
        return this.linked
      }
      async linkFolder() {
        if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), !1;
        const II = await (0, kI.r)(this.bridge.getStorageKey());
        return !!II && (this.handle = II, this.linked = !0, this.reconcileSettled = !1, await this.scaffoldLocalTypes(II), !0)
      }
      async unlinkFolder() {
        const II = this.bridge.getStorageKey();
        this.pendingDocText.clear(), this.stopContinuousSync(), this.handle = null, this.linked = !1, this.reconcileSettled = !1, this.lastSynced = {}, this.lastLobbySeen = null, this.scaffoldedPluginNamesKey = null, await (0, kI.d)(II), this.bridge.onUnlinked()
      }
      async tryRestoreHandle() {
        const II = this.bridge.getStorageKey(),
          LI = await (0, kI.o)(II);
        return !!LI && (!!await (0, kI.f)(LI, "readwrite") && (this.handle = LI, this.linked = !0, await (0, kI.y)(II, LI), await this.scaffoldLocalTypes(LI), !0))
      }
      scaffoldLocalTypes(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.bridge.getLobbyFiles();
        return this.scaffoldingLocalTypes = this.scaffoldingLocalTypes.then((async () => {
          try {
            const AI = (await bI(LI)).map((II => QI.e[II])),
              XI = AI.map((II => {
                var LI;
                return `${II.name}:${Object.keys(null!==(LI=null===II||void 0===II?void 0:II.files)&&void 0!==LI?LI:{}).sort().join(",")}`
              })).join("\0");
            if (this.scaffoldedPluginNamesKey === XI) return;
            const {
              ensureLocalBloxdTypes: aI
            } = await Promise.all([eI.e(117), eI.e(360), eI.e(367)]).then((() => eI(55068)));
            await aI(II, AI), this.scaffoldedPluginNamesKey = XI
          } catch (AI) {
            console.error("[WorldCodeDirectorySync] Failed to scaffold local @bloxd types", AI)
          }
        })), this.scaffoldingLocalTypes
      }
      async startWhenReady() {
        this.linked && this.handle && !this.running && !this.reconcileInFlight && this.bridge.getCollabSnapshot() && (this.reconcileSettled ? this.beginWatch() : await this.runInitialReconcileAndSync())
      }
      stopContinuousSync() {
        this.flushDocTextToDisk(), this.running = !1, this.stopWatch && (this.stopWatch(), this.stopWatch = null), this.lobbyPollTimer && (clearInterval(this.lobbyPollTimer), this.lobbyPollTimer = null)
      }
      async onLobbyFilesChanged(II) {
        this.handle && await this.scaffoldLocalTypes(this.handle, II), this.running && this.handle && !this.applying && await this.applyRemoteTreeToDisk(II)
      }
      async onDocTextChanged(II, LI) {
        if (!this.handle) return;
        const eI = [this.scaffoldLocalTypes(this.handle, {
          ...this.bridge.getLobbyFiles(),
          [II]: LI
        })];
        this.running && (this.pendingDocText.set(II, LI), eI.push(this.flushDocTextToDisk())), await Promise.all(eI)
      }
      async flushDocTextToDisk() {
        if (this.flushingDocText || this.applying || !this.handle || 0 === this.pendingDocText.size) return;
        const II = this.handle;
        this.flushingDocText = !0, this.applying = !0;
        try {
          for (; this.pendingDocText.size > 0;) {
            const LI = [...this.pendingDocText];
            this.pendingDocText.clear();
            for (const [eI, AI] of LI) this.lastSynced[eI] !== AI && (await (0, kI.I)(II, eI, AI), this.lastSynced = {
              ...this.lastSynced,
              [eI]: AI
            })
          }
        } catch (LI) {
          console.error("[WorldCodeDirectorySync] Failed to write remote doc to disk", LI), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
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
            await this.onDiskFilesChanged(await (0, kI.s)(this.handle))
          } catch (II) {
            console.error("[WorldCodeDirectorySync] Failed to re-check disk after sync", II)
          } finally {
            this.recheckingDisk = !1
          }
        }
      }
      async runInitialReconcileAndSync() {
        if (this.handle && !this.reconcileInFlight) {
          this.reconcileInFlight = !0;
          try {
            if (!await (0, kI.f)(this.handle, "readwrite")) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncPermissionDenied"), "warning"), void(this.reconcileSettled = !0);
            await this.bridge.pullLobbyFiles();
            const LI = this.bridge.getLobbyFiles(),
              eI = await (0, kI.s)(this.handle);
            for (const II of Object.keys(LI).filter(VI.c)) {
              if (eI[II] === kI.i) return void this.bridge.setMessage(`Move ${II} outside the linked folder before syncing its placeholder.`, "warning");
              eI[II] = VI.k
            }
            if (LL(eI, LI)) {
              for (const II of Object.keys(LI).filter(VI.c)) await (0, kI.I)(this.handle, II, VI.k);
              return this.lastSynced = {
                ...eI
              }, void this.beginWatch()
            }
            const AI = await this.promptReconcile(function(II) {
              return null !== (0, sI.d)(II)
            }(eI));
            if ("unlink" === AI) return void await this.unlinkFolder();
            if ("dismissed" === AI) return void(this.reconcileSettled = !0);
            this.applying = !0;
            try {
              if ("local" === AI) {
                if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), void(this.reconcileSettled = !0);
                await this.applyLocalTreeToLobby(eI);
                for (const II of Object.keys(LI).filter(VI.c)) await (0, kI.I)(this.handle, II, VI.k);
                this.lastSynced = {
                  ...await (0, kI.s)(this.handle)
                }
              } else await (0, kI.K)(this.handle, LI), this.lastSynced = {
                ...LI
              }
            } catch (II) {
              return console.error("[WorldCodeDirectorySync] Reconcile failed", II), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning"), void(this.reconcileSettled = !0)
            } finally {
              this.applying = !1, this.settleAfterApplying()
            }
            this.beginWatch()
          } finally {
            this.reconcileInFlight = !1
          }
        }
      }
      async promptReconcile(II) {
        return await new Promise((LI => {
          const eI = [{
              choice: "local",
              Button: JI.f,
              labelKey: "directorySyncUseLocal",
              descriptionKey: "directorySyncUseLocalDescription"
            }, {
              choice: "live",
              Button: JI.f,
              labelKey: "directorySyncUseLive",
              descriptionKey: "directorySyncUseLiveDescription"
            }, {
              choice: "unlink",
              Button: JI.f,
              labelKey: "directorySyncUseUnlink",
              descriptionKey: "directorySyncUseUnlinkDescription"
            }],
            AI = (0, NI.jsxs)("div", {
              className: "CodeEditorDirectorySyncPrompt",
              children: [(0, NI.jsx)(IL.c, {
                children: this.bridge.t("codeEditor:directorySyncDifferTitle")
              }), (0, NI.jsx)("div", {
                className: "CodeEditorDirectorySyncPromptBody",
                children: II ? this.bridge.t("codeEditor:directorySyncDifferBody") : this.bridge.t("codeEditor:directorySyncLocalInvalidEntry")
              }), (0, NI.jsx)("div", {
                className: "CodeEditorDirectorySyncOptions",
                children: eI.filter((LI => "local" !== LI.choice || II)).map((II => {
                  let {
                    choice: eI,
                    Button: AI,
                    labelKey: aI,
                    descriptionKey: KI
                  } = II;
                  return (0, NI.jsxs)("div", {
                    className: "CodeEditorDirectorySyncOption",
                    children: [(0, NI.jsx)(AI, {
                      className: "CodeEditorButton",
                      onClick: () => {
                        (II => {
                          XI.tearDownNotification(), LI(II)
                        })(eI)
                      },
                      children: this.bridge.t(`codeEditor:${aI}`)
                    }), (0, NI.jsx)("div", {
                      className: "CodeEditorDirectorySyncOptionDescription",
                      children: this.bridge.t(`codeEditor:${KI}`)
                    })]
                  }, eI)
                }))
              })]
            }),
            XI = OI.NotificationProvider.showCustomPopup({
              body: AI,
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "worldCodeDirectorySync",
              middleScreenPopupContainerClassName: YI.b
            });
          XI.getResult().then((II => {
            "notificationTornDown" === II && LI("dismissed")
          }))
        }))
      }
      beginWatch() {
        this.handle && (this.stopContinuousSync(), this.reconcileSettled = !0, this.running = !0, this.stopWatch = (0, kI.B)(this.handle, (II => {
          this.onDiskFilesChanged(II)
        })), this.lobbyPollTimer = setInterval((() => {
          this.pollRemoteLobbyFiles()
        }), 2e3))
      }
      async pollRemoteLobbyFiles() {
        if (this.running && !this.applying) try {
          await this.bridge.pullLobbyFiles()
        } catch (II) {
          console.error("[WorldCodeDirectorySync] Lobby poll failed", II)
        }
      }
      async onDiskFilesChanged(II) {
        if (!this.running || !this.handle || this.applying) return;
        if (!this.bridge.canEditCode()) return;
        const LI = this.bridge.getLobbyFiles();
        let eI = AL(II, this.lastSynced);
        for (const aI in LI)
          if ((0, VI.c)(aI) && eI[aI] === kI.i) return void this.bridge.setMessage("Move binary schematic files outside the linked folder. Add them through the Code Editor.", "warning");
        const AI = Object.keys(eI).filter((II => (0, VI.c)(II) && !(II in LI)));
        AI.length > 0 && this.bridge.setMessage("Add or rename schematics in the Code Editor. Unknown local schematic files are not uploaded.", "warning");
        for (const aI of Object.keys(LI).filter(VI.c))(aI in eI || AI.length > 0 || !(aI in this.lastSynced)) && (eI[aI] = VI.k);
        if (!LL(eI, II)) {
          this.applying = !0;
          try {
            await this.persistEntryRepair(II, eI), eI = AL(await (0, kI.s)(this.handle), this.lastSynced)
          } finally {
            this.applying = !1
          }
        }
        if (!LL(eI, this.lastSynced)) {
          this.applying = !0;
          try {
            const II = eL(this.lastSynced, eI);
            if (await this.pushDiskDeltaToLobby(eI, LI), null !== this.lastLobbySeen)
              for (const eI of [...II.creates, ...II.updates, ...II.deletes])(0, VI.c)(eI) || (eI in LI ? this.lastLobbySeen[eI] = LI[eI] : delete this.lastLobbySeen[eI]);
            this.lastSynced = {
              ...eI
            }
          } catch (XI) {
            console.error("[WorldCodeDirectorySync] Disk\u2192lobby sync failed", XI), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async persistEntryRepair(II, LI) {
        if (this.handle) {
          for (const eI of Object.keys(II)) eI in LI || await (0, kI.t)(this.handle, eI);
          for (const [eI, AI] of Object.entries(LI)) II[eI] !== AI && await (0, kI.I)(this.handle, eI, AI)
        }
      }
      async applyRemoteTreeToDisk(II) {
        if (!this.handle) return;
        const LI = this.lastLobbySeen;
        if (null === LI) return void(this.lastLobbySeen = {
          ...II
        });
        const eI = Object.keys(II).filter((eI => LI[eI] !== II[eI])),
          AI = Object.keys(LI).filter((LI => !(LI in II)));
        if (0 !== eI.length || 0 !== AI.length) {
          this.applying = !0;
          try {
            for (const LI of [...AI, ...eI]) try {
              if (LI in II) await (0, kI.I)(this.handle, LI, II[LI]), this.lastSynced = {
                ...this.lastSynced,
                [LI]: II[LI]
              }, this.lastLobbySeen = {
                ...this.lastLobbySeen,
                [LI]: II[LI]
              };
              else {
                await (0, kI.t)(this.handle, LI);
                const II = {
                  ...this.lastSynced
                };
                delete II[LI], this.lastSynced = II;
                const eI = {
                  ...this.lastLobbySeen
                };
                delete eI[LI], this.lastLobbySeen = eI
              }
            } catch (XI) {
              console.error("[WorldCodeDirectorySync] Lobby\u2192disk sync failed", XI), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
            }
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async renameLobbyEntryIfSwitched(II, LI) {
        const eI = function(II, LI) {
          const eI = (0, sI.d)(II),
            AI = (0, sI.d)(LI);
          return eI && AI && eI !== AI ? {
            from: eI,
            to: AI
          } : null
        }(II, LI);
        return !!eI && (this.bridge.renameFile(eI.from, eI.to), await this.bridge.waitForLobbyPath(eI.to, !0), !0)
      }
      async applyLocalTreeToLobby(II) {
        var LI;
        const eI = this.bridge.getActivePath();
        await this.renameLobbyEntryIfSwitched(this.bridge.getLobbyFiles(), II);
        const AI = this.bridge.getLobbyFiles(),
          XI = eL(AI, II),
          aI = XL(XI.deletes, AI);
        for (const GI of XI.creates)(0, VI.c)(GI) || (this.bridge.createFile(GI, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(GI, !0));
        for (const GI of aI)(0, VI.c)(GI) || (this.bridge.deleteFile(GI), await this.bridge.waitForLobbyPath(GI, !1));
        if (!(0, sI.d)(this.bridge.getLobbyFiles()) && !(0, sI.d)(II)) {
          if (this.bridge.createFile(mI.d, {
              focus: !1
            }), await this.bridge.waitForLobbyPath(mI.d, !0), !this.handle) return;
          await (0, kI.I)(this.handle, mI.d, ""), II = {
            ...II,
            [mI.d]: ""
          }
        }
        const KI = this.bridge.getLobbyFiles();
        for (const GI of Object.keys(II))(0, VI.c)(GI) || KI[GI] !== II[GI] && await aL(this.bridge, GI, II[GI]);
        const SI = this.bridge.getLobbyFiles(),
          fI = eI in SI ? eI : null !== (LI = (0, sI.d)(SI)) && void 0 !== LI ? LI : mI.d;
        await this.bridge.ensureJoined(fI)
      }
      async pushDiskDeltaToLobby(II, LI) {
        const eI = this.bridge.getActivePath(),
          AI = await this.renameLobbyEntryIfSwitched(LI, II) ? this.bridge.getLobbyFiles() : LI,
          XI = eL(this.lastSynced, II),
          aI = XL(XI.deletes, AI).filter((II => II in AI));
        for (const KI of XI.creates)(0, VI.c)(KI) || (KI in this.bridge.getLobbyFiles() || (this.bridge.createFile(KI, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(KI, !0)), await aL(this.bridge, KI, II[KI]));
        for (const KI of aI)(0, VI.c)(KI) ? await this.bridge.deleteSchematic(KI) : (this.bridge.deleteFile(KI), await this.bridge.waitForLobbyPath(KI, !1));
        for (const KI of XI.updates)(0, VI.c)(KI) || await aL(this.bridge, KI, II[KI]);
        eI in this.bridge.getLobbyFiles() && this.bridge.getActivePath() !== eI && await this.bridge.ensureJoined(eI)
      }
    }
    var SL = eI(1451);

    function fL() {
      const {
        websocketUrl: II,
        gameNameWithVariation: LI,
        lobbyName: eI
      } = SI.gameBridge.latest("connectedGame");
      return {
        gsUrl: SL.clientSideServerUrls.getHttpUrlFromWebSocketUrl(II),
        gameNameWithVariation: LI,
        lobbyName: eI
      }
    }
    async function GL(II) {
      const {
        gsUrl: LI,
        gameNameWithVariation: eI,
        lobbyName: AI
      } = fL();
      return await (0, TI.postBinaryWithMetricsCookiesAndCustomResponse)(`${LI}/code/schematics`, yI.Sb.schematics.toBuffer({
        gameNameWithVariation: eI,
        lobbyName: AI,
        request: JSON.stringify(II)
      }), {
        retries: 0
      }, TI.HttpPayloadType.json)
    }
    var uL = eI(707),
      yL = eI(2203),
      TL = eI(38787);

    function HL(II) {
      let {
        path: LI,
        revision: eI
      } = II;
      const [XI, aI] = (0, AI.useState)(""), [KI, SI] = (0, AI.useState)(!1), [fI, GI] = (0, AI.useState)(0);
      return (0, AI.useEffect)((() => {
        let II = !1;
        return aI(""), SI(!1), GL({
          action: "preview",
          path: LI
        }).then((LI => {
          II || aI(`data:image/webp;base64,${LI.previewBase64}`)
        })).catch((LI => {
          console.error("Could not load schematic preview", LI), II || SI(!0)
        })), () => {
          II = !0
        }
      }), [LI, eI, fI]), (0, NI.jsxs)("div", {
        className: "SchematicPreview",
        children: [XI && (0, NI.jsx)("img", {
          src: XI,
          alt: `Preview of ${LI}`
        }), !XI && !KI && (0, NI.jsx)(pI.e, {
          loaderType: "Secondary"
        }), KI && (0, NI.jsxs)(NI.Fragment, {
          children: [(0, NI.jsx)("div", {
            className: "SmallTextLight",
            role: "status",
            children: "Preview unavailable."
          }), (0, NI.jsx)(JI.f, {
            onClick: () => {
              GI(fI + 1)
            },
            children: "Retry preview"
          })]
        })]
      })
    }
    var vL = eI(5923);

    function cL(II) {
      var LI;
      let {
        initialPath: eI,
        onChanged: XI,
        onClose: aI
      } = II;
      const KI = "" === eI,
        [SI, fI] = (0, AI.useState)(null),
        [GI, uI] = (0, AI.useState)(eI),
        [yI, HI] = (0, AI.useState)(!1),
        [vI, cI] = (0, AI.useState)(!1),
        [BI, hI] = (0, AI.useState)(null),
        [pI, zI] = (0, AI.useState)(!1),
        [dI, CI] = (0, AI.useState)(""),
        wI = (0, AI.useRef)(null),
        mI = (0, AI.useRef)(!1),
        UI = (0, AI.useRef)(!0);
      (0, AI.useEffect)((() => (UI.current = !0, GL({
        action: "state"
      }).then((II => {
        UI.current && fI(II)
      })).catch((II => {
        console.error("Could not load schematic assets", II), UI.current && CI("Could not load schematics. Reopen this panel to retry.")
      })), () => {
        UI.current = !1
      })), []);
      const sI = null === SI || void 0 === SI ? void 0 : SI.assets[eI],
        WI = Object.keys(null !== (LI = null === SI || void 0 === SI ? void 0 : SI.assets) && void 0 !== LI ? LI : {}).length,
        FI = GI.trim(),
        lI = FI ? (0, VI.c)(FI) ? null !== SI && void 0 !== SI && SI.assets[FI] && (KI || FI !== eI) ? "A schematic already uses that path." : "" : "Use a relative path ending in .bloxdschem." : "",
        nI = !!FI && !lI && (KI ? WI < VI.d : FI !== eI),
        DI = pI || !SI;
      async function OI(II) {
        if (!mI.current && UI.current) {
          mI.current = !0, zI(!0), CI("");
          try {
            const LI = await GL({
              ...II,
              expectedRevision: SI.revision
            });
            XI(LI), UI.current && aI()
          } catch (eI) {
            var LI;
            if (console.error("Schematic asset operation failed", eI), UI.current) CI(eI instanceof uL.d ? null !== (LI = eI.errorMessageForUser) && void 0 !== LI ? LI : eI.message : String(eI));
            try {
              const II = await GL({
                action: "state"
              });
              XI(II), UI.current && fI(II)
            } catch (AI) {
              console.error("Could not refresh schematic assets", AI)
            }
          } finally {
            mI.current = !1, UI.current && zI(!1)
          }
        }
      }
      return (0, NI.jsxs)("div", {
        className: "WorldCodeSchematicPanel InputGenericPopup PromptGenericPopup FileTreePathPopup",
        children: [(0, NI.jsx)(IL.c, {
          children: KI ? "New schematic" : yI ? "Rename schematic" : "Schematic"
        }), dI && (0, NI.jsx)("div", {
          className: "InputGenericPopupError SmallTextLight",
          role: "alert",
          children: dI
        }), !SI && !dI && (0, NI.jsx)("div", {
          className: "SmallTextLight",
          children: "Loading schematic\u2026"
        }), (0, NI.jsxs)("fieldset", {
          disabled: DI,
          children: [KI || yI ? (0, NI.jsxs)("label", {
            className: "SchematicField",
            children: [(0, NI.jsx)("span", {
              className: "SmallTextBold",
              children: "Project path"
            }), (0, NI.jsx)("div", {
              className: "InputGenericPopupInputRow",
              children: (0, NI.jsx)(yL.c, {
                className: "InputGenericPopupInput",
                defaultValue: eI,
                placeholderText: "maps/arena.bloxdschem",
                maxLength: 64,
                onValueChange: uI
              }, yI ? "rename" : "create")
            })]
          }) : (0, NI.jsx)("div", {
            className: "SchematicPath SmallTextBold",
            children: eI
          }), (KI || yI) && lI && (0, NI.jsx)("div", {
            className: "InputGenericPopupError SmallTextLight",
            role: "alert",
            children: lI
          }), KI ? (0, NI.jsxs)(NI.Fragment, {
            children: [WI >= VI.d && (0, NI.jsxs)("div", {
              className: "SmallTextLight",
              children: ["Delete a schematic before adding another (", VI.d, " maximum)."]
            }), vI ? (0, NI.jsxs)(NI.Fragment, {
              children: [(0, NI.jsx)("div", {
                className: "SmallTextBold",
                children: "Choose from profile"
              }), (0, NI.jsx)("div", {
                className: "SchematicProfilePicker",
                "aria-disabled": DI || !nI,
                children: (0, NI.jsx)(TL.c, {
                  loading: null === BI,
                  schematics: null !== BI && void 0 !== BI ? BI : [],
                  disableAutoExport: !0,
                  onSchematicPicked: II => {
                    !DI && nI && OI({
                      action: "profile",
                      path: FI,
                      schematicId: II.schematicId
                    })
                  }
                })
              }), (0, NI.jsx)("div", {
                className: "InputGenericPopupButtons",
                children: (0, NI.jsx)(JI.f, {
                  className: "InputGenericPopupButton",
                  disabled: DI,
                  onClick: () => {
                    cI(!1)
                  },
                  children: "Back"
                })
              })]
            }) : (0, NI.jsxs)("div", {
              className: "InputGenericPopupButtons",
              children: [(0, NI.jsx)(JI.f, {
                className: "InputGenericPopupButton",
                disabled: DI || !nI,
                onClick: () => {
                  (0, vL.c)(wI.current)
                },
                children: "Upload Schematic"
              }), (0, NI.jsx)(JI.f, {
                className: "InputGenericPopupButton",
                disabled: DI || !nI,
                onClick: () => {
                  !async function() {
                    if (cI(!0), CI(""), !BI) try {
                      const II = await (0, TI.postJsonWithMetricsCookiesAndJsonResponse)(`${SL.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
                        retries: 0,
                        minTimeout: 3e3
                      });
                      UI.current && hI(II)
                    } catch (II) {
                      console.error("Could not load profile schematics", II), UI.current && (cI(!1), CI("Could not load your schematics. Try again."))
                    }
                  }()
                },
                children: "Choose from profile"
              })]
            }), (0, NI.jsx)("input", {
              ref: wI,
              type: "file",
              accept: ".bloxdschem",
              hidden: !0,
              onChange: II => {
                var LI;
                const eI = null === (LI = II.target.files) || void 0 === LI ? void 0 : LI[0];
                if (II.target.value = "", !eI) return;
                if (eI.size > VI.e) return void CI("The schematic file is too large.");
                const AI = FI;
                zI(!0);
                const XI = new FileReader;
                XI.onload = () => {
                  OI({
                    action: "upload",
                    path: AI,
                    base64: String(XI.result).split(",")[1]
                  })
                }, XI.onerror = () => {
                  console.error("Could not read schematic file", XI.error), UI.current && (zI(!1), CI("Could not read the selected file."))
                }, XI.readAsDataURL(eI)
              }
            })]
          }) : sI ? (0, NI.jsxs)(NI.Fragment, {
            children: [!yI && (0, NI.jsx)(HL, {
              path: eI,
              revision: SI.revision
            }), !yI && (0, NI.jsxs)("p", {
              className: "SchematicDetails SmallTextLight",
              children: [Math.ceil(sI.byteSize / 1024), " KB \xb7 ", sI.dimensions.join(" \xd7 "), " blocks"]
            }), (0, NI.jsx)("div", {
              className: "InputGenericPopupButtons",
              children: yI ? (0, NI.jsxs)(NI.Fragment, {
                children: [(0, NI.jsx)(JI.f, {
                  className: "InputGenericPopupButton",
                  disabled: DI || !nI,
                  onClick: () => {
                    OI({
                      action: "rename",
                      path: eI,
                      newPath: FI
                    })
                  },
                  children: "Rename"
                }), (0, NI.jsx)(JI.f, {
                  className: "InputGenericPopupButton",
                  disabled: DI,
                  onClick: () => {
                    HI(!1), uI(eI)
                  },
                  children: "Cancel"
                })]
              }) : (0, NI.jsxs)(NI.Fragment, {
                children: [(0, NI.jsx)(JI.f, {
                  className: "InputGenericPopupButton",
                  disabled: DI,
                  onClick: () => {
                    HI(!0)
                  },
                  children: "Rename"
                }), (0, NI.jsx)(JI.N, {
                  className: "InputGenericPopupButton",
                  disabled: DI,
                  onClick: () => {
                    OI({
                      action: "remove",
                      path: eI
                    })
                  },
                  children: "Delete"
                })]
              })
            })]
          }) : SI && (0, NI.jsx)("div", {
            className: "SmallTextLight",
            children: "This schematic is no longer in the project."
          })]
        })]
      })
    }

    function JL(II) {
      if ("string" !== typeof II) return null;
      try {
        const LI = JSON.parse(II);
        return (0, sI.h)(null === LI || void 0 === LI ? void 0 : LI.worldCodeEngine) && "boolean" === typeof LI.engineLocked && function(II) {
          if (null === II) return !0;
          const LI = null === II || void 0 === II ? void 0 : II.location;
          return "string" === typeof(null === II || void 0 === II ? void 0 : II.reason) && (null === LI || "string" === typeof(null === LI || void 0 === LI ? void 0 : LI.path) && Number.isInteger(LI.line))
        }(LI.fallback) ? LI : (console.error("[CodeCollab] Malformed engine settings", II), null)
      } catch (LI) {
        return console.error("[CodeCollab] Failed to parse engine settings", LI), null
      }
    }

    function BL(II) {
      let {
        length: LI,
        worldCodeOtherFilesLength: eI
      } = II;
      const {
        t: AI,
        selectedLanguage: XI
      } = (0, CI.C)(), aI = void 0 !== eI, KI = aI ? (fI = eI, (SI = LI) >= (0, FI.E)(fI) ? "full" : SI + fI >= 48e4 ? "counter" : "none") : function(II) {
        return II >= FI.h ? "full" : II >= 3e4 ? "counter" : "none"
      }(LI);
      var SI, fI;
      const GI = "full" === KI ? aI ? "codeEditor:worldCodeFull" : "codeEditor:codeBlockFull" : "codeEditor:codeBlockLength",
        uI = (0, CI.o)(XI.code, GI),
        yI = (aI ? FI.J : FI.h).toLocaleString(uI),
        TI = aI ? LI + eI : LI;
      return (0, NI.jsxs)(NI.Fragment, {
        children: ["counter" === KI && (0, NI.jsx)("div", {
          className: "CodeEditorLengthNotice CodeEditorLengthCounter",
          children: AI(GI, {
            length: TI.toLocaleString(uI),
            max: yI
          })
        }), (0, NI.jsx)("div", {
          className: "full" === KI ? "CodeEditorLengthNotice" : void 0,
          role: "status",
          children: "full" === KI && AI(GI, {
            max: yI
          })
        })]
      })
    }

    function hL(II) {
      let {
        fallback: LI,
        onGoToLine: eI
      } = II;
      const {
        t: AI
      } = (0, CI.C)(), {
        location: XI
      } = LI;
      return (0, NI.jsxs)("div", {
        className: "CodeEditorEngineNotice",
        children: [AI("codeEditorEngine:notice", {
          reason: LI.reason
        }), XI && (0, NI.jsxs)(NI.Fragment, {
          children: [" ", (0, NI.jsx)("button", {
            type: "button",
            className: "CodeEditorEngineNoticeLink",
            onClick: () => {
              eI(XI.path, XI.line)
            },
            children: AI("codeEditorEngine:goToLine", {
              line: String(XI.line)
            })
          })]
        })]
      })
    }
    var pL = eI(42514),
      zL = eI(7823),
      dL = eI(42553),
      CL = eI(6636),
      wL = eI(42560),
      mL = eI(42565),
      UL = eI(42577),
      sL = eI(42581),
      WL = eI(97),
      FL = eI(1114),
      lL = eI(42587);
    const nL = ["chat", "console", "worldView", "docs", "ai"],
      DL = {
        chat: "codeEditorChat:title",
        console: "codeEditorConsole:title",
        worldView: "codeEditorWorld:title",
        docs: "general:docs",
        ai: "codeEditorWorld:aiPane"
      },
      OL = {
        chat: "comment-dots",
        console: "terminal",
        worldView: "globe",
        docs: "file-lines",
        ai: "sparkle"
      },
      ML = ["left", "right", "top", "bottom"];

    function NL(II) {
      return {
        ids: [II],
        active: II
      }
    }
    const ZL = {
      left: [NL("chat")],
      right: [NL("worldView"), NL("docs"), NL("ai")],
      top: [],
      bottom: [NL("console")]
    };

    function jL(II) {
      return "left" === II || "right" === II
    }

    function QL(II, LI) {
      return ML.find((eI => II[eI].some((II => II.ids.includes(LI)))))
    }

    function iL(II, LI) {
      return II[QL(II, LI)].find((II => II.ids.includes(LI)))
    }

    function VL(II, LI) {
      return Object.fromEntries(ML.map((eI => [eI, II[eI].map(LI).filter((II => II.ids.length > 0))])))
    }

    function EL(II, LI) {
      const eI = II.ids.indexOf(LI);
      if (-1 === eI) return II;
      const AI = II.ids.filter((II => II !== LI));
      return {
        ids: AI,
        active: II.active === LI ? AI[Math.min(eI, AI.length - 1)] : II.active
      }
    }

    function xL(II, LI, eI) {
      if ("join" in eI) return eI.join === LI ? II : VL(II, (II => {
        const AI = EL(II, LI);
        return AI.ids.includes(eI.join) ? {
          ids: [...AI.ids, LI],
          active: LI
        } : AI
      }));
      const AI = VL(II, (II => EL(II, LI)));
      return AI[eI.dock].push(NL(LI)), AI
    }

    function YL(II, LI) {
      return iL(II, LI).active === LI ? II : VL(II, (II => II.ids.includes(LI) ? {
        ...II,
        active: LI
      } : II))
    }

    function rL(II, LI) {
      return VL(II, (II => {
        const eI = II.ids.filter((II => LI.includes(II)));
        return {
          ids: eI,
          active: eI.includes(II.active) ? II.active : eI[0]
        }
      }))
    }

    function RL(II, LI) {
      return ML.every((eI => II[eI].length === LI[eI].length && II[eI].every(((II, AI) => {
        const XI = LI[eI][AI];
        return II.active === XI.active && II.ids.length === XI.ids.length && II.ids.every(((II, LI) => XI.ids[LI] === II))
      }))))
    }
    const qL = new UL.b("codeEditorPanelDocks", ZL, (function(II) {
      if ("object" !== typeof II || null === II) return null;
      const LI = new Set,
        eI = Object.fromEntries(ML.map((eI => {
          const AI = II[eI],
            XI = (Array.isArray(AI) ? AI : []).flatMap((II => {
              if ("object" !== typeof II || null === II) return [];
              const {
                ids: eI,
                active: AI
              } = II, XI = (Array.isArray(eI) ? eI : []).filter((II => !(!nL.includes(II) || LI.has(II)) && (LI.add(II), !0)));
              return 0 === XI.length ? [] : [{
                ids: XI,
                active: XI.includes(AI) ? AI : XI[0]
              }]
            }));
          return [eI, XI]
        })));
      for (const AI of nL) LI.has(AI) || eI[QL(ZL, AI)].push(NL(AI));
      return eI
    }));

    function tL(II) {
      qL.set(YL(qL.get(), II))
    }

    function gL(II) {
      let {
        ids: LI,
        front: eI,
        closers: AI,
        activate: XI,
        onPress: aI,
        consumeClick: KI
      } = II;
      const {
        t: SI
      } = (0, CI.C)();
      return (0, NI.jsx)("div", {
        className: "PanelTabStrip",
        role: "tablist",
        "data-pad-tabs": "2",
        children: LI.map((II => {
          const LI = SI(DL[II]),
            fI = AI[II],
            GI = "worldView" === II && II !== eI;
          return (0, NI.jsxs)("div", {
            className: dI()("PanelTab", {
              Front: II === eI,
              Closable: !!fI,
              Paused: GI
            }),
            children: [(0, NI.jsxs)("button", {
              type: "button",
              className: "PanelTabButton",
              role: "tab",
              "aria-selected": II === eI,
              "data-pad-tab": !0,
              "data-pad-selected": II === eI ? "true" : "false",
              "data-pad-key": `panelTab-${II}`,
              onPointerDown: aI && (LI => {
                aI(II, LI)
              }),
              onClick: () => {
                KI() || XI(II)
              },
              children: [aI && (0, NI.jsx)(nI.d, {
                name: "grip-dots-vertical",
                className: "PanelTabGrip"
              }), (0, NI.jsx)(nI.d, {
                name: GI ? "pause" : OL[II]
              }), (0, NI.jsx)("span", {
                className: "PanelTabTitle",
                children: GI ? SI("codeEditorPanels:worldPaused") : LI
              })]
            }), fI && (0, NI.jsx)("button", {
              type: "button",
              className: "PanelTabClose",
              "aria-label": SI("codeEditorPanels:closeTab", {
                panel: LI
              }),
              onClick: fI,
              children: (0, NI.jsx)(nI.d, {
                name: "xmark"
              })
            })]
          }, II)
        }))
      })
    }
    const PL = [
        ["worldView", "max(18rem, 40%)"],
        ["docs", "40%"],
        ["ai", "max(18rem, 36%)"],
        ["console", "max(18rem, 28%)"],
        ["chat", "max(16rem, 24%)"]
      ],
      bL = ["ai", "docs"];

    function kL(II) {
      return II.includes("console") ? "max(10rem, 45%)" : II.some((II => bL.includes(II))) ? "max(18rem, 38%)" : "max(12rem, 30%)"
    }

    function oL(II) {
      let {
        id: LI,
        host: eI,
        front: XI
      } = II;
      const aI = (0, AI.useRef)(null);
      return (0, AI.useLayoutEffect)((() => {
        const II = aI.current;
        return II.appendChild(eI), () => {
          II.removeChild(eI)
        }
      }), [eI]), (0, NI.jsx)("div", {
        ref: aI,
        className: dI()("CodeEditorPanelSlot", {
          Behind: !XI
        }),
        "data-panel-id": LI
      })
    }

    function Ie(II) {
      let {
        dock: LI,
        groups: eI,
        groupKey: AI,
        size: XI,
        hostFor: aI,
        closers: KI,
        worldExpanded: SI,
        movable: fI,
        onPress: GI,
        consumeClick: uI,
        activate: yI,
        hint: TI
      } = II;
      const vI = jL(LI),
        cI = eI.some((II => "worldView" === II.active)),
        JI = cI && SI,
        BI = II => eI.some((LI => LI.ids.includes(II)));
      return (0, NI.jsx)(lL.b, {
        side: LI,
        defaultSize: XI,
        covers: JI ? "always" : BI("worldView") || BI("ai") ? "narrow" : void 0,
        className: dI()({
          HoldsWorld: BI("worldView")
        }),
        children: (0, NI.jsx)("div", {
          className: dI()("CodeEditorDock", vI ? "Vertical" : "Horizontal", {
            WorldInFront: cI,
            WorldExpanded: JI,
            Movable: fI
          }),
          "data-dock": LI,
          children: eI.map(((II, LI) => {
            const XI = LI === eI.length - 1,
              SI = II.active,
              cI = II.ids.length > 1,
              JI = "worldView" === SI && !cI && vI ? void 0 : 100 / eI.length + "%";
            return (0, NI.jsx)(lL.b, {
              side: XI ? void 0 : vI ? "top" : "left",
              defaultSize: XI ? void 0 : JI,
              onClose: cI ? void 0 : KI[SI],
              className: dI()("CodeEditorDockedPanel", {
                DockedWorld: "worldView" === SI,
                Tabbed: cI
              }),
              children: (0, NI.jsxs)("div", {
                className: "CodeEditorPanelGroup",
                "data-group-front": SI,
                children: [cI && (0, NI.jsx)(gL, {
                  ids: II.ids,
                  front: SI,
                  closers: KI,
                  activate: yI,
                  onPress: fI ? GI : void 0,
                  consumeClick: uI
                }), (0, NI.jsx)("div", {
                  className: "CodeEditorPanelGroupBody",
                  "data-pad-tab-panel": !0,
                  children: II.ids.map((II => (0, NI.jsx)(oL, {
                    id: II,
                    host: aI(II),
                    front: II === SI
                  }, II)))
                }), (null === TI || void 0 === TI ? void 0 : TI.front) === SI && (0, NI.jsx)(HI.b, {
                  level: 2,
                  className: "CodeEditorPanelGroupHint",
                  children: TI.content
                })]
              })
            }, AI(II))
          }))
        })
      })
    }
    const Le = 40,
      ee = {
        left: [-1, 0],
        right: [1, 0],
        top: [0, -1],
        bottom: [0, 1]
      };

    function Ae(II) {
      return [II.left + II.width / 2, II.top + II.height / 2]
    }

    function Xe(II) {
      const [LI, eI] = Ae(II);
      return {
        left: LI - 70,
        top: eI - 70,
        width: 140,
        height: 140
      }
    }

    function ae(II, LI) {
      const {
        left: eI,
        top: AI,
        width: XI,
        height: aI
      } = II;
      return LI ? {
        left: eI,
        top: AI + aI / 2,
        width: XI,
        height: aI / 2
      } : {
        left: eI + XI / 2,
        top: AI,
        width: XI / 2,
        height: aI
      }
    }

    function Ke(II, LI) {
      let {
        main: eI,
        centre: AI
      } = LI;
      if (jL(II)) {
        const LI = .3 * AI.width;
        return {
          left: "left" === II ? AI.left : AI.left + AI.width - LI,
          top: eI.top,
          width: LI,
          height: eI.height
        }
      }
      const XI = .3 * AI.height;
      return {
        left: AI.left,
        top: "top" === II ? AI.top : AI.top + AI.height - XI,
        width: AI.width,
        height: XI
      }
    }

    function Se(II, LI, eI, AI) {
      return jL(II) ? eI.codeWidth + AI - LI.width < 280 : eI.code.height + AI - LI.height < 160
    }

    function fe(II, LI, eI) {
      const [AI, XI] = Ae(LI), aI = II.filter((II => "worldView" !== II));
      let KI = null,
        SI = 1 / 0;
      for (const fI of aI.length > 0 ? aI : II) {
        const II = eI.groups[fI];
        if (II) {
          const [LI, eI] = Ae(II), aI = Math.hypot(LI - AI, eI - XI);
          aI < SI && (KI = fI, SI = aI)
        }
      }
      return KI
    }

    function Ge(II, LI, eI, AI) {
      const XI = rL(II, LI),
        aI = ML.flatMap((II => XI[II].filter((II => !II.ids.includes(eI))).map((II => II.active)))),
        KI = II => XI[II].filter((II => II.ids.some((II => II !== eI)))).length + 1,
        SI = QL(II, eI),
        fI = 1 === XI[SI].length && 1 === XI[SI][0].ids.length && !!AI.docks[SI],
        GI = II => fI && jL(II) === jL(SI) ? jL(II) ? AI.docks[SI].width : AI.docks[SI].height : 0,
        uI = XI[SI].some((II => 1 === II.ids.length && II.ids[0] === eI)),
        yI = II => {
          const LI = AI.docks[II];
          if (!LI || II === SI && uI) return !1;
          const aI = ((II, LI) => {
            const aI = XI[II].findIndex((II => II.ids.includes("worldView"))),
              KI = XI[II][aI],
              SI = null === KI || void 0 === KI ? void 0 : KI.ids.filter((II => II !== eI));
            return jL(II) && "worldView" !== eI && "worldView" === (null === SI || void 0 === SI ? void 0 : SI.join()) ? 1 === KI.ids.length && aI < XI[II].length - 1 ? AI.groups.worldView.height : Math.min(9 * LI.width / 16, LI.height / 2) : 0
          })(II, LI);
          return ((jL(II) ? LI.height : LI.width) - aI) / (KI(II) - (aI > 0 ? 1 : 0)) < 160
        },
        TI = [],
        HI = (aI, KI) => {
          var SI;
          KI ? TI.push({
            ...aI,
            place: {
              join: KI
            },
            preview: AI.groups[KI],
            keepsCodeRoom: !0
          }) : (SI = aI.place, RL(rL(xL(II, eI, SI), LI), XI) || TI.push({
            ...aI,
            keepsCodeRoom: !1
          }))
        },
        [vI, cI] = Ae(AI.main),
        [JI, BI] = Ae(AI.code),
        hI = {
          left: [AI.main.left + 10 + 20, cI],
          right: [AI.main.left + AI.main.width - 10 - 20, cI],
          top: [vI, AI.main.top + 10 + 20],
          bottom: [vI, AI.main.top + AI.main.height - 10 - 20]
        };
      for (const pI of ML) {
        const II = {
            dock: pI
          },
          LI = AI.docks[pI],
          eI = KI(pI) > 1 && LI ? ae(LI, jL(pI)) : Ke(pI, AI),
          SI = (0 === XI[pI].length ? Se(pI, eI, AI, GI(pI)) : yI(pI)) ? fe(aI, eI, AI) : null,
          [fI, uI] = ee[pI];
        HI({
          key: `edge-${pI}`,
          kind: "edge",
          arrow: pI,
          x: hI[pI][0],
          y: hI[pI][1],
          place: II,
          preview: eI
        }, SI), HI({
          key: `compass-${pI}`,
          kind: "compass",
          arrow: pI,
          x: JI + 44 * fI,
          y: BI + 44 * uI,
          place: II,
          preview: eI
        }, SI)
      }
      for (const pI of aI) {
        const II = AI.groups[pI];
        if (II) {
          const [LI, eI] = Ae(II);
          TI.push({
            key: `tab-${pI}`,
            kind: "tab",
            arrow: null,
            x: LI,
            y: eI,
            place: {
              join: pI
            },
            preview: II,
            keepsCodeRoom: !1
          })
        }
      }
      return TI
    }

    function ue(II, LI, eI) {
      var AI, XI;
      return null !== (AI = null !== (XI = II.find((II => Math.abs(LI - II.x) <= 20 && Math.abs(eI - II.y) <= 20))) && void 0 !== XI ? XI : II.find((II => "tab" === II.kind && (II => {
        let {
          left: AI,
          top: XI,
          width: aI,
          height: KI
        } = II;
        return LI >= AI && LI <= AI + aI && eI >= XI && eI <= XI + KI
      })(II.preview)))) && void 0 !== AI ? AI : null
    }
    const ye = {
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

    function Te(II) {
      let {
        drag: LI
      } = II;
      const {
        t: eI
      } = (0, CI.C)(), {
        main: AI,
        guides: XI,
        target: aI
      } = LI, KI = II => ({
        left: II.left - AI.left,
        top: II.top - AI.top,
        width: II.width,
        height: II.height
      }), SI = XI.some((II => "compass" === II.kind)), fI = LI.x - AI.left > AI.width - 200;
      return (0, NI.jsxs)("div", {
        className: "PanelDockGuides",
        children: [aI && (0, NI.jsx)("div", {
          className: "PanelDockPreview",
          style: KI(aI.preview)
        }), SI && (0, NI.jsx)(HI.b, {
          level: 2,
          className: "PanelDockCompassPlate",
          style: KI(Xe(LI.code))
        }), XI.map((II => {
          const LI = II.arrow && ye[II.arrow];
          return (0, NI.jsxs)("div", {
            className: dI()("PanelDockGuide", `PanelDockGuide-${II.kind}`, {
              Targeted: II === aI
            }),
            style: KI({
              left: II.x - 20,
              top: II.y - 20,
              width: Le,
              height: Le
            }),
            children: [LI && (0, NI.jsx)(nI.d, {
              name: LI.name,
              flip: LI.flip
            }), !LI && (0, NI.jsx)(nI.d, {
              name: "layer-group"
            })]
          }, II.key)
        })), (0, NI.jsxs)(HI.b, {
          level: 2,
          className: dI()("PanelDockDragLabel", {
            Left: fI
          }),
          style: {
            left: LI.x - AI.left,
            top: LI.y - AI.top
          },
          children: [eI(DL[LI.id]), aI && "join" in aI.place && (0, NI.jsx)("div", {
            className: "PanelDockDragNote",
            children: eI(aI.keepsCodeRoom ? "codeEditorPanels:joinsForCode" : "codeEditorPanels:joins", {
              group: eI(DL[aI.place.join])
            })
          })]
        })]
      })
    }
    var He = eI(61),
      ve = eI(2089),
      ce = eI(2294);

    function Je(II, LI) {
      (0, AI.useEffect)((() => {
        if (!II) return;
        const eI = II => {
          if ("Escape" === II.key) {
            if (!(0, ve.D)(LI)) return;
            II.stopPropagation(), II.preventDefault(), LI()
          } else eI = II.code, Object.entries(hI.y).some((II => {
            let [LI, AI] = II;
            const XI = He.e[LI];
            return XI.includes("ui") && !XI.includes("core") && AI.includes(eI)
          })) && !(0, ce.isTextEntry)(II.target) && II.preventDefault();
          var eI
        };
        window.addEventListener("keydown", eI, !0);
        const AI = (0, ve.t)(LI);
        return () => {
          window.removeEventListener("keydown", eI, !0), AI()
        }
      }), [II, LI])
    }

    function Be(II) {
      const {
        left: LI,
        top: eI,
        width: AI,
        height: XI
      } = II.getBoundingClientRect();
      return {
        left: LI,
        top: eI,
        width: AI,
        height: XI
      }
    }

    function he(II) {
      var LI, eI;
      const AI = Be(II.querySelector(".CodeEditorCentreRow")),
        XI = {
          main: Be(II),
          centre: Be(II.querySelector(".CodeEditorCentre")),
          code: AI,
          codeWidth: AI.width - (null !== (LI = null === (eI = II.querySelector(".CodeEditorCentreRow > .CodeEditorFileTree")) || void 0 === eI ? void 0 : eI.getBoundingClientRect().width) && void 0 !== LI ? LI : 0),
          docks: {},
          groups: {}
        };
      for (const aI of II.querySelectorAll("[data-dock]")) XI.docks[aI.dataset.dock] = Be(aI);
      for (const aI of II.querySelectorAll("[data-group-front]")) XI.groups[aI.dataset.groupFront] = Be(aI);
      return XI
    }

    function pe(II, LI, eI) {
      const [XI, aI] = (0, AI.useState)(null), KI = (0, AI.useRef)({
        layout: II,
        shown: LI,
        onDrop: eI
      });
      KI.current = {
        layout: II,
        shown: LI,
        onDrop: eI
      };
      const SI = (0, AI.useRef)(null),
        fI = (0, AI.useRef)(!1);
      Je(null !== XI, (0, AI.useCallback)((() => {
        var II;
        null === (II = SI.current) || void 0 === II || II.call(SI)
      }), []));
      const GI = (0, AI.useCallback)(((II, LI) => {
        if (0 !== LI.button || SI.current) return;
        LI.preventDefault();
        const eI = LI.currentTarget,
          AI = eI.closest(".CodeEditorMainArea"),
          {
            pointerId: XI,
            clientX: GI,
            clientY: uI
          } = LI;
        let yI = null;
        fI.current = !1;
        const TI = LI => {
            if (LI.pointerId === XI) {
              if (!yI) {
                if (Math.hypot(LI.clientX - GI, LI.clientY - uI) < 6) return;
                const {
                  layout: eI,
                  shown: XI
                } = KI.current, aI = he(AI);
                yI = {
                  id: II,
                  x: 0,
                  y: 0,
                  main: aI.main,
                  code: aI.code,
                  guides: Ge(eI, XI, II, aI),
                  target: null
                }, fI.current = !0
              }
              LI.preventDefault(), yI = {
                ...yI,
                x: LI.clientX,
                y: LI.clientY,
                target: ue(yI.guides, LI.clientX, LI.clientY)
              }, aI(yI)
            }
          },
          HI = LI => {
            if (LI.pointerId !== XI) return;
            const eI = yI && ue(yI.guides, LI.clientX, LI.clientY);
            JI(), cI(), eI && KI.current.onDrop(II, eI.place, eI.keepsCodeRoom)
          },
          vI = II => {
            II.pointerId === XI && BI()
          },
          cI = () => {
            setTimeout((() => {
              fI.current = !1
            }))
          },
          JI = () => {
            SI.current = null, window.removeEventListener("pointermove", TI), window.removeEventListener("pointerup", HI), window.removeEventListener("lostpointercapture", vI), eI.isConnected && eI.hasPointerCapture(XI) && eI.releasePointerCapture(XI), aI(null)
          },
          BI = () => {
            JI(), fI.current && window.addEventListener("pointerup", cI, {
              once: !0
            })
          };
        SI.current = BI, eI.setPointerCapture(XI), window.addEventListener("pointermove", TI), window.addEventListener("pointerup", HI), window.addEventListener("lostpointercapture", vI)
      }), []);
      return {
        drag: XI,
        press: GI,
        consumeClick: (0, AI.useCallback)((() => fI.current), [])
      }
    }

    function ze() {
      const II = (0, FL.m)(lL.d),
        [LI, eI] = (0, UL.r)(qL),
        AI = II ? ZL : LI,
        XI = RL(AI, ZL) ? null : () => {
          eI(ZL)
        };
      return {
        narrow: II,
        layout: AI,
        setLayout: eI,
        reset: XI
      }
    }

    function de(II) {
      const {
        layout: LI
      } = ze();
      return function(II, LI) {
        const eI = rL(II, LI);
        return ML.flatMap((II => eI[II].map((II => II.active))))
      }(LI, II)
    }

    function Ce(II) {
      let {
        panels: LI,
        worldExpanded: eI,
        children: XI
      } = II;
      const {
        t: aI
      } = (0, CI.C)(), {
        narrow: KI,
        layout: SI,
        setLayout: fI
      } = ze(), GI = !KI && !eI, uI = nL.filter((II => !1 !== LI[II])), yI = II => LI[II], [TI] = (0, AI.useState)((() => new Map)), HI = (0, AI.useRef)(SI), vI = (0, AI.useRef)(null);
      RL(HI.current, SI) || (vI.current ??= function(II) {
        const LI = [],
          eI = document.activeElement;
        let AI = null;
        for (const XI of II) {
          for (const II of XI.querySelectorAll("*")) 0 === II.scrollTop && 0 === II.scrollLeft || LI.push([II, II.scrollTop, II.scrollLeft]);
          eI instanceof HTMLElement && XI.contains(eI) && (AI = () => eI)
        }
        return () => {
          var II, eI;
          for (const [AI, XI, aI] of LI) AI.scrollTop = XI, AI.scrollLeft = aI;
          null === (II = AI) || void 0 === II || null === (eI = II()) || void 0 === eI || eI.focus({
            preventScroll: !0
          })
        }
      }(TI.values())), (0, AI.useLayoutEffect)((() => {
        var II;
        HI.current = SI, null === (II = vI.current) || void 0 === II || II.call(vI), vI.current = null
      }), [SI]);
      const [cI, JI] = (0, AI.useState)(null);
      (0, AI.useEffect)((() => {
        if (!cI) return;
        const II = setTimeout((() => {
          JI(null)
        }), 5e3);
        return () => {
          clearTimeout(II)
        }
      }), [cI]);
      const BI = (0, AI.useCallback)(((II, LI) => {
          JI({
            front: II,
            content: aI("codeEditorPanels:joinedForCode", {
              panel: aI(DL[II]),
              group: aI(DL[LI])
            })
          })
        }), [aI]),
        hI = (0, AI.useCallback)(((II, LI, eI) => {
          fI(xL(qL.get(), II, LI)), eI && "join" in LI && BI(II, LI.join)
        }), [fI, BI]),
        {
          drag: pI,
          press: zI,
          consumeClick: wI
        } = pe(SI, uI, hI),
        mI = (0, AI.useRef)(null);
      mI.current = (II, LI) => {
        const eI = LI.target;
        GI && eI.closest("[data-panel-drag]") && !eI.closest("button, a, input, textarea, select, label, [role='button'], [data-pad-focusable]") && zI(II, LI)
      };
      const UI = II => {
          let LI = TI.get(II);
          return LI || (LI = document.createElement("div"), LI.className = "CodeEditorPanelHost", LI.addEventListener("pointerdown", (LI => {
            mI.current(II, LI)
          })), TI.set(II, LI)), LI
        },
        sI = (II, LI) => {
          const eI = function(II, LI, eI, AI) {
            const XI = QL(II, eI),
              aI = rL(II, LI)[XI],
              KI = AI.groups[eI];
            if (!aI.some((II => 1 === II.ids.length && II.ids[0] === eI)) || !KI) return null;
            const SI = jL(XI);
            return (aI.length > 1 ? (SI ? KI.height : KI.width) < 160 : SI ? AI.codeWidth < 280 : AI.code.height < 160) ? fe(Object.keys(AI.groups).filter((II => II !== eI)), KI, AI) : null
          }(LI, uI, II, he(UI(II).closest(".CodeEditorMainArea")));
          return eI ? (BI(II, eI), xL(LI, II, {
            join: eI
          })) : LI
        },
        WI = (0, AI.useRef)(null),
        FI = uI.join();
      (0, AI.useLayoutEffect)((() => {
        const II = WI.current;
        WI.current = uI;
        const LI = uI.filter((LI => II && !II.includes(LI)));
        if (KI || 0 === LI.length) return;
        const eI = qL.get(),
          AI = LI.reduce(YL, eI),
          XI = 1 === LI.length ? sI(LI[0], AI) : AI;
        RL(XI, eI) || fI(XI)
      }), [FI, KI]);
      const lI = Object.fromEntries(uI.map((II => [II, yI(II).close]))),
        nI = rL(SI, uI),
        DI = II => iL(SI, II.ids[0]).ids[0],
        OI = function(II) {
          const LI = LI => II[LI].flatMap((II => II.ids)),
            eI = II => {
              const eI = LI(II);
              return eI.length > 0 ? PL.find((II => {
                let [LI] = II;
                return eI.includes(LI)
              }))[1] : "0px"
            },
            AI = LI("left").some((II => "chat" !== II));
          return {
            left: eI("left"),
            right: AI ? `min(${eI("right")}, calc(70% - ${eI("left")}))` : eI("right"),
            top: kL(LI("top")),
            bottom: kL(LI("bottom"))
          }
        }(nI),
        MI = II => nI[II].length > 0 && (0, NI.jsx)(Ie, {
          dock: II,
          groups: nI[II],
          groupKey: DI,
          size: OI[II],
          hostFor: UI,
          closers: lI,
          worldExpanded: eI,
          movable: GI,
          onPress: zI,
          consumeClick: wI,
          activate: tL,
          hint: cI
        });
      return (0, NI.jsxs)(NI.Fragment, {
        children: [MI("left"), (0, NI.jsxs)("div", {
          className: dI()("CodeEditorCentre", {
            HoldsWorld: [...nI.top, ...nI.bottom].some((II => II.ids.includes("worldView")))
          }),
          children: [MI("top"), (0, NI.jsx)("div", {
            className: "CodeEditorCentreRow",
            children: XI
          }), MI("bottom")]
        }), MI("right"), pI && (0, NI.jsx)(Te, {
          drag: pI
        }), uI.map((II => (0, WL.createPortal)(yI(II).content, UI(II), II)))]
      })
    }

    function we(II) {
      let {
        label: LI,
        hint: eI
      } = II;
      return (0, NI.jsxs)("span", {
        className: "CodeEditorOptionText",
        children: [(0, NI.jsx)("span", {
          children: LI
        }), (0, NI.jsx)("span", {
          className: "CodeEditorOptionHint",
          children: eI
        })]
      })
    }

    function me(II) {
      let {
        label: LI,
        hint: eI,
        checked: AI,
        onChange: XI
      } = II;
      return (0, NI.jsxs)("label", {
        className: "CodeEditorMoreOptionsRow CodeEditorOptionSwitch",
        children: [(0, NI.jsx)(we, {
          label: LI,
          hint: eI
        }), (0, NI.jsx)(CL.e, {
          checked: AI,
          onChange: II => {
            XI(II.target.checked)
          }
        })]
      })
    }

    function Ue(II) {
      let {
        setting: LI,
        label: eI,
        hint: AI
      } = II;
      const [XI, aI] = (0, UL.r)(LI);
      return (0, NI.jsx)(me, {
        label: eI,
        hint: AI,
        checked: XI,
        onChange: aI
      })
    }

    function se() {
      const {
        t: II
      } = (0, CI.C)(), LI = (0, dL.b)(), eI = (0, dL.f)();
      return LI ? (0, NI.jsx)(NI.Fragment, {
        children: ["logs", "errors"].map((AI => {
          var XI;
          const aI = pL.t[AI],
            KI = LI.state.rules.find((II => II.key === aI));
          return KI ? (0, NI.jsx)(me, {
            label: II("logs" === AI ? "codeEditorConsole:logsInChat" : "codeEditorConsole:errorsInChat"),
            hint: II("codeEditorConsole:inChatHint"),
            checked: null !== (XI = eI.get(aI)) && void 0 !== XI ? XI : !0 === KI.value,
            onChange: II => {
              eI.hold(aI, II, LI.send({
                type: "setRule",
                key: aI,
                value: II
              }, `rule:${aI}`))
            }
          }, aI) : null
        }))
      }) : null
    }

    function We() {
      const {
        t: II
      } = (0, CI.C)(), {
        reset: LI
      } = ze();
      return LI ? (0, NI.jsxs)("div", {
        className: "CodeEditorMoreOptionsRow",
        children: [(0, NI.jsx)(we, {
          label: II("codeEditorPanels:panelLayout"),
          hint: II("codeEditorPanels:panelLayoutHint")
        }), (0, NI.jsx)(JI.g, {
          className: "CodeEditorButton",
          onClick: LI,
          children: II("codeEditorPanels:resetLayout")
        })]
      }) : null
    }

    function Fe(II) {
      let {
        engine: LI,
        onSetEngine: eI,
        aiHints: AI,
        isWorldCode: XI,
        variation: aI
      } = II;
      const {
        t: KI
      } = (0, CI.C)(), [SI] = (0, UL.r)(UL.g), {
        answer: fI,
        hasPlayer: GI
      } = (0, mL.d)(wL.h);
      return (0, NI.jsxs)("div", {
        className: "CodeEditorMoreOptions",
        children: [(0, NI.jsx)(IL.c, {
          children: KI("codeEditor:moreOptions")
        }), LI && (0, NI.jsx)(me, {
          label: KI("codeEditorEngine:toggle"),
          hint: KI("codeEditorEngine:toggleHint"),
          checked: "ses" === LI,
          onChange: II => {
            eI(II ? "ses" : "quickjs")
          }
        }), AI && (0, NI.jsx)(me, {
          label: KI("codeEditorAiHints:toggle"),
          hint: KI("codeEditorAiHints:toggleHint"),
          checked: AI.shown,
          onChange: AI.setShown
        }), AI && GI && (0, NI.jsx)(me, {
          label: KI("aiHelperSafetyCheck:toggle"),
          hint: KI("aiHelperSafetyCheck:toggleHint"),
          checked: !0 === fI,
          onChange: sL.i
        }), AI && UL.g.canChange && (0, NI.jsx)(me, {
          label: KI("codeEditorAiKeySafetyCheck:toggle"),
          hint: KI("codeEditorAiKeySafetyCheck:toggleHint"),
          checked: SI,
          onChange: sL.e
        }), (0, NI.jsx)(Ue, {
          setting: UL.m,
          label: KI("codeEditorConsole:errorNotes"),
          hint: KI("codeEditorConsole:errorNotesHint")
        }), (0, NI.jsx)(Ue, {
          setting: UL.p,
          label: KI("codeEditorConsole:logNotes"),
          hint: KI("codeEditorConsole:logNotesHint")
        }), XI && (0, NI.jsx)(Ue, {
          setting: UL.q,
          label: KI("codeEditorWhatRan:toggle"),
          hint: KI("codeEditorWhatRan:toggleHint")
        }), (0, NI.jsx)(se, {}), (0, NI.jsx)(We, {}), aI && (0, NI.jsxs)("div", {
          className: "CodeEditorMoreOptionsRow",
          children: [(0, NI.jsx)(zL.e, {
            label: "codeEditor:variationLabel",
            children: (0, NI.jsx)(yL.c, {
              className: "CodeEditorVariationInput",
              maxLength: 32,
              defaultValue: aI.name,
              onValueChange: aI.setName,
              onEnter: aI.reload
            })
          }), (0, NI.jsx)(JI.z, {
            className: "CodeEditorButton",
            onClick: aI.reload,
            children: KI("codeEditor:reloadAsVariation")
          })]
        })]
      })
    }
    var le = eI(1745),
      ne = eI(38957),
      De = eI(38961);

    function Oe(II) {
      let {
        close: LI
      } = II;
      const {
        t: eI
      } = (0, CI.C)(), AI = [{
        name: eI("codeEditor:welcomeTutorial"),
        tutorial: "welcome"
      }, {
        name: eI("codeEditor:docsOverviewTutorial"),
        tutorial: "docsOverview"
      }, {
        name: eI("codeEditorAiTutorial:tutorialName"),
        tutorial: "aiHelperOverview"
      }];
      return (0, NI.jsxs)("div", {
        className: "PromptGenericPopup CodeEditorTutorialsPopup",
        children: [(0, NI.jsx)(IL.c, {
          children: eI("codeEditor:tutorialsTitle")
        }), (0, NI.jsx)("div", {
          className: "CodeEditorTutorialsList",
          children: AI.map((II => (0, NI.jsx)(JI.f, {
            className: "CodeEditorTutorialsListButton",
            onClick: () => {
              LI(), (0, De.E)(II.tutorial)
            },
            children: II.name
          }, II.tutorial)))
        })]
      })
    }
    var Me = eI(42);

    function Ne() {
      const {
        t: II
      } = (0, CI.C)();
      return (0, NI.jsxs)("div", {
        className: "WinterGameJamDescription",
        children: [(0, NI.jsx)("p", {
          children: II("winterGameJam:enter")
        }), (0, NI.jsx)("p", {
          children: II("winterGameJam:prize")
        })]
      })
    }
    const Ze = "winterGameJamPopupShown",
      je = ["welcome", "docsOverview", "aiHelperOverview"];

    function Qe(II) {
      let {
        onExport: LI
      } = II;
      const {
        t: eI
      } = (0, CI.C)(), XI = (0, AI.useRef)(null), aI = (0, AI.useRef)(LI);
      aI.current = LI;
      const KI = () => {
        Me.g.setItem(Ze, !0), XI.current = function(II) {
          let {
            onPublish: LI
          } = II;
          return OI.NotificationProvider.showCustomPopup({
            body: II => (0, NI.jsx)(DI.m, {
              className: "WinterGameJamPopup",
              title: "winterGameJam:title",
              subtitle: (0, NI.jsx)(Ne, {}),
              confirm: {
                text: "winterGameJam:publish",
                onClick: () => {
                  II(), LI()
                }
              }
            }),
            unlockPointerKey: "winterGameJam",
            middleScreenPopupContainerClassName: YI.b
          })
        }({
          onPublish: () => {
            aI.current("Holiday")
          }
        })
      };
      return (0, AI.useEffect)((() => {
        const II = () => {
          !0 === Me.g.getItem(Ze) || je.some((II => null !== (0, De.m)(II))) || OI.NotificationProvider.hasPopup() || KI()
        };
        let LI = setTimeout(II, 0);
        const eI = () => {
            clearTimeout(LI), LI = setTimeout(II, 0)
          },
          AI = (0, De.F)(eI),
          aI = OI.NotificationProvider.subscribePopupChanges(eI);
        return () => {
          var II;
          clearTimeout(LI), AI(), aI(), null === (II = XI.current) || void 0 === II || II.tearDownNotification()
        }
      }), []), (0, NI.jsxs)(JI.f, {
        className: "CodeEditorButton WinterGameJamButton",
        ariaLabel: eI("winterGameJam:button"),
        onClick: KI,
        children: [(0, NI.jsx)(nI.d, {
          name: "snowflake"
        }), (0, NI.jsx)("span", {
          className: "WinterGameJamButtonLabel",
          children: eI("winterGameJam:button")
        })]
      })
    }
    var ie = eI(767),
      Ve = eI(2492),
      Ee = eI(42170),
      xe = eI(5497);
    const Ye = (0, AI.forwardRef)((function(II, LI) {
      let {
        value: eI,
        onChange: AI,
        onSubmit: XI,
        placeholder: aI,
        maxLength: KI,
        rows: SI = 2,
        allowNewLines: fI = !1,
        onKeyDown: GI,
        before: uI
      } = II;
      const {
        t: yI
      } = (0, CI.C)(), TI = "" !== eI.trim(), HI = () => {
        TI && XI()
      };
      return (0, NI.jsxs)("div", {
        className: "PanelPromptInputRow",
        children: [uI, (0, NI.jsx)("textarea", {
          ref: LI,
          className: "PanelPromptInput",
          value: eI,
          maxLength: KI,
          rows: SI,
          placeholder: aI,
          spellCheck: !1,
          autoComplete: "off",
          onChange: II => {
            AI(fI ? II.target.value : II.target.value.replace(/\r?\n/g, " "))
          },
          onKeyDown: II => {
            II.nativeEvent.isComposing || 229 === II.nativeEvent.keyCode ? II.stopPropagation() : "Escape" !== II.key && (II.stopPropagation(), null === GI || void 0 === GI || GI(II), II.defaultPrevented || "Enter" !== II.key || fI && II.shiftKey || (II.preventDefault(), HI()))
          }
        }), (0, NI.jsx)(JI.f, {
          className: "PanelPromptSend",
          disabled: !TI,
          onClick: HI,
          ariaLabel: yI("codeEditorPanels:send"),
          children: (0, NI.jsx)(nI.d, {
            name: "arrow-up"
          })
        })]
      })
    }));

    function re(II) {
      let {
        inputRef: LI
      } = II;
      const {
        t: eI
      } = (0, CI.C)(), {
        messages: XI,
        reportedPlayers: aI,
        channel: KI
      } = (0, xe.l)(), [SI, fI] = (0, AI.useState)(""), GI = (0, AI.useRef)({
        stepsBack: 0,
        text: ""
      });
      return (0, NI.jsxs)("div", {
        className: "CodeEditorChatPanel",
        "data-replay-redact": !0,
        children: [(0, NI.jsx)("div", {
          className: "CodeEditorChatHeader",
          "data-panel-drag": !0,
          children: (0, NI.jsx)("span", {
            className: "CodeEditorChatTitle",
            children: eI("codeEditorChat:title")
          })
        }), 0 === XI.length ? (0, NI.jsx)("div", {
          className: "CodeEditorChatEmpty",
          children: eI("codeEditorChat:empty")
        }) : (0, NI.jsx)("div", {
          className: "ChatMessages CodeEditorChatMessages",
          children: (0, NI.jsx)(Ee.c, {
            messages: XI,
            reportedPlayers: aI
          })
        }), (0, NI.jsx)(Ye, {
          ref: LI,
          value: SI,
          onChange: fI,
          onSubmit: () => {
            (0, xe.j)(SI), fI(""), GI.current = {
              stepsBack: 0,
              text: ""
            }
          },
          maxLength: lI.Gc,
          rows: 1,
          placeholder: KI ? eI("touchOnly" === (0, ie.d)() ? "codeEditorChat:channelPlaceholderTouch" : "codeEditorChat:channelPlaceholder", {
            channel: KI.channelName
          }) : eI("codeEditorChat:placeholder"),
          before: KI && (0, NI.jsx)("button", {
            type: "button",
            className: "CodeEditorChatChannel",
            style: {
              backgroundColor: KI.elementBgColor
            },
            onClick: () => {
              xe.c.selectNextChannel(), LI.current.focus()
            },
            children: (0, NI.jsx)(Ve.b, {
              text: KI.elementContent
            })
          }),
          onKeyDown: II => {
            const LI = SI === GI.current.text;
            if ("ArrowUp" !== II.key && "ArrowDown" !== II.key || !LI && "" !== SI) "Tab" === II.key && !II.shiftKey && KI && (II.preventDefault(), xe.c.selectNextChannel());
            else {
              II.preventDefault();
              const eI = LI ? GI.current.stepsBack : 0;
              GI.current = (0, xe.g)(eI + ("ArrowUp" === II.key ? 1 : -1)), fI(GI.current.text)
            }
          }
        })]
      })
    }
    var Re = eI(26),
      qe = eI(2494),
      te = eI(1576);
    class ge {
      constructor(II, LI, eI) {
        this.measure = II, this.apply = LI, this.now = eI, this.last = null, this.resizedAt = -1 / 0, this.resizing = !1, this.stretchedAt = null
      }
      get rect() {
        var II, LI;
        return null !== (II = null === (LI = this.last) || void 0 === LI ? void 0 : LI.rect) && void 0 !== II ? II : null
      }
      sync() {
        const II = function(II) {
          const LI = Math.round(II.left),
            eI = Math.round(II.top);
          return {
            left: LI,
            top: eI,
            width: Math.round(II.right) - LI,
            height: Math.round(II.bottom) - eI
          }
        }(this.measure());
        if (II.width <= 0 || II.height <= 0) return;
        const LI = this.now(),
          eI = this.last;
        let AI = {
          width: II.width,
          height: II.height
        };
        null === eI || II.width === eI.rect.width && II.height === eI.rect.height || (this.resizing = LI - this.resizedAt < 100, this.resizedAt = LI);
        const XI = null !== eI && this.resizing && LI - this.resizedAt < 100 && (II.width !== eI.bufferSize.width || II.height !== eI.bufferSize.height);
        XI && (this.stretchedAt ??= LI), XI && LI - this.stretchedAt < 250 ? AI = eI.bufferSize : this.stretchedAt = null;
        const aI = {
          rect: II,
          bufferSize: AI
        };
        var KI, SI;
        null !== eI && (SI = aI, (KI = eI).rect.left === SI.rect.left && KI.rect.top === SI.rect.top && KI.rect.width === SI.rect.width && KI.rect.height === SI.rect.height && KI.bufferSize.width === SI.bufferSize.width && KI.bufferSize.height === SI.bufferSize.height) || (this.last = aI, this.apply(aI))
      }
      stop() {
        null !== this.last && (this.last = null, this.apply(null))
      }
    }

    function Pe(II) {
      const {
        style: LI
      } = document.documentElement;
      for (const [eI, AI] of [
          ["--worldViewLeft", null === II || void 0 === II ? void 0 : II.left],
          ["--worldViewTop", null === II || void 0 === II ? void 0 : II.top],
          ["--worldViewWidth", null === II || void 0 === II ? void 0 : II.width],
          ["--worldViewHeight", null === II || void 0 === II ? void 0 : II.height]
        ]) void 0 === AI ? LI.removeProperty(eI) : LI.setProperty(eI, `${AI}px`)
    }
    var be = eI(1565);

    function ke(II) {
      return (0, be.s)().some((LI => LI !== II))
    }

    function oe(II, LI) {
      return II.map((II => LI ? String(II) : II.toFixed(1))).join(", ")
    }

    function IA(II) {
      let {
        freeCamera: LI,
        picking: eI,
        hovered: XI
      } = II;
      const {
        t: aI
      } = (0, CI.C)(), KI = (0, AI.useRef)(null), fI = (0, AI.useRef)(null);
      return (0, AI.useEffect)((() => {
        const II = (II, LI) => {
            II.textContent !== LI && (II.textContent = LI)
          },
          eI = () => {
            const eI = LI ? SI.gameBridge.lookup("freeCameraPos", null) : null;
            II(KI.current, oe(null !== eI && void 0 !== eI ? eI : SI.gameBridge.lookup("localPos", null), !1));
            const AI = SI.gameBridge.lookup("targetedBlockPos", null);
            II(fI.current, AI ? oe(AI, !0) : "-")
          };
        return eI(), (0, te.fb)(eI)
      }), [LI]), (0, NI.jsxs)("div", {
        className: "WorldPanelCoordinates",
        children: [(0, NI.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: aI(LI ? "codeEditorWorld:camera" : "codeEditorWorld:position")
        }), (0, NI.jsx)("span", {
          ref: KI
        }), (0, NI.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: aI("codeEditorWorld:lookingAt")
        }), (0, NI.jsx)("span", {
          ref: fI,
          hidden: eI
        }), eI && (0, NI.jsxs)(NI.Fragment, {
          children: [(0, NI.jsx)("span", {
            children: XI ? oe(XI.pos, !0) : "-"
          }), XI && (0, NI.jsx)("span", {
            className: "WorldPanelCoordsName",
            children: XI.name
          })]
        })]
      })
    }
    var LA = eI(42591),
      eA = eI(1880);

    function AA(II) {
      const LI = II.currentTarget.getBoundingClientRect();
      return {
        x: (II.clientX - LI.left) / LI.width,
        y: (II.clientY - LI.top) / LI.height
      }
    }

    function XA(II) {
      const [LI, eI] = (0, AI.useState)(!1), [XI, aI] = (0, AI.useState)(null), KI = (0, AI.useRef)(null);
      (0, AI.useEffect)((() => {
        if (!LI) return;
        let II = null,
          eI = null,
          AI = 1 / 0;
        const XI = (0, te.ab)((LI => {
          AI += LI;
          const XI = KI.current;
          if (XI === eI && AI < 100) return;
          eI = XI, AI = 0;
          const fI = XI && SI.gameBridge.lookup("blockAtViewPoint", XI);
          var GI, uI;
          (GI = fI) === (uI = II) || null !== GI && null !== uI && GI.name === uI.name && (0, LA.g)(GI.pos, uI.pos) && (0, LA.g)(GI.normal, uI.normal) || (II = fI, aI(fI), SI.gameBridge.send("setBlockHighlight", fI))
        }));
        return () => {
          XI(), null !== II && SI.gameBridge.send("setBlockHighlight", null), aI(null)
        }
      }), [LI]);
      const fI = (0, AI.useCallback)((() => {
        eI(!1)
      }), []);
      Je(LI, fI);
      const GI = AI => {
          if (!LI) return;
          const XI = SI.gameBridge.lookup("blockAtViewPoint", AA(AI));
          null !== XI && (eI(!1), II(XI.pos))
        },
        uI = LI ? (0, eA.c)(GI, "pointerup") : null,
        yI = {
          onPointerDown: II => {
            null === uI || void 0 === uI || uI.onPointerDown(II)
          },
          onPointerMove: II => {
            KI.current = AA(II)
          },
          onPointerLeave: () => {
            KI.current = null
          },
          onPointerUp: null === uI || void 0 === uI ? void 0 : uI.onPointerUp,
          onClick: II => {
            "pointerType" in II.nativeEvent && "touch" === II.nativeEvent.pointerType || GI(II)
          }
        };
      return {
        picking: LI,
        setPicking: eI,
        hovered: XI,
        slotHandlers: yI
      }
    }

    function aA(II) {
      SI.gameBridge.send("setFreeCameraMovesFly", II)
    }

    function KA(II) {
      let {
        shown: LI,
        inView: eI,
        setShown: KI,
        canInsertCode: SI,
        unlock: fI
      } = II;
      const {
        t: GI
      } = (0, CI.C)(), {
        isTouchScreen: yI
      } = (0, Re.n)(["isTouchScreen"]), TI = (0, AI.useRef)(null), HI = (0, AI.useCallback)((() => {
        var II;
        null === (II = TI.current.closest(".CodeEditorBg").querySelector(".cm-content")) || void 0 === II || II.focus()
      }), []), {
        control: vI,
        take: BI,
        release: hI,
        blocked: pI
      } = function(II, LI) {
        const [eI, XI] = (0, AI.useState)("none"), KI = (0, AI.useRef)("none"), [SI, fI] = (0, AI.useState)(!1), GI = II => {
          KI.current = II, XI(II)
        }, uI = (0, AI.useCallback)((() => {
          const eI = KI.current;
          "none" !== eI && (GI("none"), (0, be.x)(LI.request), "mouse" === eI && II())
        }), [II, LI]), yI = (0, AI.useCallback)((II => {
          ke(LI.request) ? fI(!0) : (GI("mouse" === II && "touchOnly" !== (0, ie.d)() ? "mouse" : "touch"), (0, be.v)(LI.request))
        }), [LI]);
        return (0, aI.i)("pointerLockUpdate", (II => {
          II && "touch" === KI.current && "touchOnly" !== (0, ie.d)() ? GI("mouse") : II || "mouse" !== KI.current || uI()
        })), (0, AI.useEffect)((() => {
          if (!SI) return;
          const II = () => {
            ke(LI.request) || fI(!1)
          };
          return II(), (0, be.m)(II)
        }), [SI, LI]), Je("none" !== eI, uI), (0, AI.useEffect)((() => {
          if ("none" === eI) return;
          const II = II => {
            (0, ce.isTextEntry)(II.target) && uI()
          };
          return document.addEventListener("focusin", II), () => {
            document.removeEventListener("focusin", II)
          }
        }), [eI, uI]), (0, AI.useEffect)((() => (document.addEventListener("pointerlockerror", uI), () => {
          document.removeEventListener("pointerlockerror", uI)
        })), [uI]), (0, AI.useEffect)((() => () => {
          "none" !== KI.current && LI.wanted() && (0, be.x)(LI.request)
        }), [LI]), {
          control: eI,
          take: yI,
          release: uI,
          blocked: SI
        }
      }(HI, fI), zI = (0, FL.m)(lL.d);
      (0, AI.useEffect)((() => {
        "touch" !== vI || "shown" !== LI || zI ? "none" === vI && "expanded" === LI && KI("shown") : KI("expanded")
      }), [vI, zI]),
      function(II, LI, eI) {
        const XI = (0, AI.useRef)(LI);
        XI.current = LI;
        const aI = (0, AI.useRef)(null);
        (0, AI.useLayoutEffect)((() => {
          if (!eI) return;
          const LI = new ge((() => II.current.getBoundingClientRect()), (II => {
            var LI;
            "none" !== XI.current && Pe(null !== (LI = null === II || void 0 === II ? void 0 : II.rect) && void 0 !== LI ? LI : null), (0, te.lb)().setGameView(II)
          }), (() => performance.now()));
          aI.current = LI, LI.sync();
          const AI = (0, te.Y)((() => {
            LI.sync()
          }));
          return () => {
            AI(), Re.e.set({
              worldPanelHud: null
            }), LI.stop(), aI.current = null
          }
        }), [II, eI]), (0, AI.useLayoutEffect)((() => {
          const II = aI.current;
          II && (II.sync(), Pe("none" === LI ? null : II.rect), Re.e.set({
            worldPanelHud: LI
          }))
        }), [LI, eI])
      }(TI, "touch" === vI ? "touchControls" : "none", eI), (0, AI.useEffect)((() => {
        eI || hI()
      }), [eI, hI]);
      const {
        picking: wI,
        setPicking: mI,
        hovered: UI,
        slotHandlers: {
          onPointerDown: sI,
          ...WI
        }
      } = XA((II => {
        XI.i.zy("CodeEditorInsertText", {
          text: `[${II.join(", ")}]`,
          focus: !yI
        }), (0, lL.d)() && KI("hidden")
      })), FI = function() {
        const {
          allowed: II,
          movesFly: LI
        } = (0, uI.m)("freeCamera"), eI = (0, AI.useRef)(LI), XI = (0, AI.useRef)(LI);
        return XI.current !== LI && (XI.current = LI, eI.current = LI), (0, AI.useEffect)((() => () => {
          eI.current && aA(!1)
        }), []), {
          allowed: II,
          on: LI,
          toggle: () => {
            eI.current = !LI, aA(!LI)
          }
        }
      }(), lI = (0, cI.j)("hideCoordinates"), DI = (0, uI.m)("localPlayerAlive"), OI = !DI || pI;
      (0, AI.useEffect)((() => {
        DI || hI()
      }), [DI, hI]), (0, AI.useEffect)((() => {
        !OI && SI && eI || mI(!1)
      }), [OI, SI, eI, mI]);
      const MI = FI.on ? JI.k : JI.f,
        ZI = wI ? JI.k : JI.f;
      return (0, NI.jsxs)("div", {
        className: "WorldPanel",
        children: [(0, NI.jsxs)("div", {
          className: "WorldPanelHeader",
          "data-panel-drag": !0,
          children: [(0, NI.jsx)("span", {
            className: "WorldPanelTitle",
            children: GI("codeEditorWorld:title")
          }), "touch" === vI && !zI && (0, NI.jsx)(JI.f, {
            className: "WorldPanelButton",
            onClick: hI,
            children: GI("codeEditorWorld:backToCode")
          }), !OI && FI.allowed && !yI && (0, NI.jsx)(le.c, {
            tooltipInner: GI("codeEditorWorld:freeCameraTooltip"),
            hoverOnly: !0,
            children: (0, NI.jsx)(MI, {
              className: "WorldPanelButton",
              ariaPressed: FI.on,
              ariaLabel: GI("codeEditorWorld:freeCamera"),
              onClick: FI.toggle,
              children: (0, NI.jsx)(nI.d, {
                name: "video"
              })
            })
          }), !OI && SI && (0, NI.jsx)(le.c, {
            tooltipInner: GI("codeEditorWorld:pickTooltip"),
            hoverOnly: !0,
            children: (0, NI.jsxs)(ZI, {
              className: "WorldPanelButton",
              ariaPressed: wI,
              onClick: () => {
                hI(), mI(!wI)
              },
              children: [(0, NI.jsx)(nI.d, {
                name: "crosshairs"
              }), GI("codeEditorWorld:pick")]
            })
          })]
        }), !lI && (0, NI.jsx)(IA, {
          freeCamera: FI.on,
          picking: wI,
          hovered: UI
        }), (0, NI.jsxs)("div", {
          ref: TI,
          className: dI()("WorldPanelSlot", {
            TouchControl: "touch" === vI,
            Picking: wI
          }),
          onPointerDown: II => {
            0 !== II.button || OI || wI || BI(II.pointerType), sI(II)
          },
          ...WI,
          children: [!OI && !wI && (0, NI.jsx)("div", {
            className: "WorldPanelCrosshair",
            children: "+"
          }), !OI && "touch" !== vI && (0, NI.jsxs)("div", {
            className: "WorldPanelHint",
            children: [wI && GI(yI ? "codeEditorWorld:tapToPick" : "codeEditorWorld:clickToPick"), !wI && "none" === vI && !FI.on && GI(yI ? "codeEditorWorld:tapToPlay" : "codeEditorWorld:clickToPlay"), !wI && "none" === vI && FI.on && GI("codeEditorWorld:clickToFly"), "mouse" === vI && (0, NI.jsxs)(NI.Fragment, {
              children: [(0, NI.jsx)(qe.d, {
                noaAction: "OpenLobbyLeaderboard"
              }), GI("codeEditorWorld:backToCode")]
            })]
          }), OI && (0, NI.jsxs)("div", {
            className: "WorldPanelWaiting",
            children: [(0, NI.jsx)("span", {
              children: GI(DI ? "codeEditorWorld:gameWaiting" : "codeEditorWorld:died")
            }), (0, NI.jsx)(JI.f, {
              onClick: ve.l,
              children: GI("codeEditorWorld:toGame")
            })]
          })]
        })]
      })
    }
    var SA = eI(4953),
      fA = eI(4686),
      GA = eI(42596),
      uA = eI(42598);

    function yA(II) {
      return "notStarted" === II.verdict || "failed" === II.verdict || "notRun" === II.verdict
    }

    function TA(II, LI) {
      return "pending" === LI.verdict ? II("codeEditorConsole:blockRunPending", {
        n: LI.id
      }) : "failed" === LI.verdict ? II("codeEditorConsole:blockRunFailed", {
        n: LI.id
      }) : "notRun" === LI.verdict ? void 0 === LI.reason ? II("codeEditorConsole:blockRunNotRun", {
        n: LI.id
      }) : II("codeEditorConsole:blockRunNotRunBecause", {
        n: LI.id,
        reason: LI.reason
      }) : II("codeEditorConsole:blockRunRan", {
        n: LI.id
      })
    }

    function HA(II, LI) {
      return "pending" === LI.verdict ? II("codeEditorConsole:runPending", {
        n: LI.id
      }) : yA(LI) ? II("failed" === LI.verdict ? "codeEditorConsole:runFailed" : "codeEditorConsole:runNotStarted", {
        n: LI.id
      }) : "unchanged" === LI.verdict ? II("codeEditorConsole:runUnchanged", {
        n: LI.id
      }) : LI.callbacks.length > 0 ? II("codeEditorConsole:runRunning", {
        n: LI.id,
        callbacks: LI.callbacks.join(", ")
      }) : II("codeEditorConsole:runRunningNoCallbacks", {
        n: LI.id
      })
    }
    const vA = (0, AI.memo)((function(II) {
      let {
        entry: LI,
        goToLine: eI
      } = II;
      const {
        t: XI
      } = (0, CI.C)(), [aI, KI] = (0, AI.useState)(!1), SI = (0, pL.q)(LI.kind), {
        location: fI
      } = LI;
      return (0, NI.jsxs)("div", {
        className: dI()("ConsoleRow", {
          ConsoleRowError: SI,
          ConsoleRowNotice: "notice" === LI.kind,
          ConsoleRowResult: "result" === LI.kind
        }),
        children: [(0, NI.jsxs)("div", {
          className: "ConsoleRowMain",
          children: [void 0 !== LI.callback && (0, NI.jsx)("span", {
            className: "ConsoleRowCallback",
            children: LI.callback
          }), (0, NI.jsx)("span", {
            className: "ConsoleRowText",
            children: SI ? (0, GA.d)(LI.text, void 0, void 0 === LI.callback).text : LI.text
          }), LI.count > 1 && (0, NI.jsxs)("span", {
            className: "ConsoleRowCount",
            "aria-label": XI("codeEditorConsole:repeats", {
              count: LI.count
            }),
            children: ["\xd7", LI.count]
          }), fI && (0, NI.jsx)("button", {
            type: "button",
            className: "ConsoleRowLine",
            "aria-label": LI.codeBlock ? XI("codeEditorConsole:goToBlockLine", {
              line: fI.line
            }) : XI("codeEditorConsole:goToLine", {
              path: fI.path,
              line: fI.line
            }),
            onClick: () => {
              eI(fI)
            },
            children: LI.codeBlock ? XI("codeEditorConsole:blockLine", {
              line: fI.line
            }) : `${fI.path}:${fI.line}`
          }), SI && (0, NI.jsx)("button", {
            type: "button",
            className: "ConsoleRowDetails",
            "aria-expanded": aI,
            onClick: () => {
              KI(!aI)
            },
            children: XI(aI ? "codeEditorConsole:hideDetails" : "codeEditorConsole:showDetails")
          })]
        }), aI && (0, NI.jsx)("pre", {
          className: "ConsoleRowRaw",
          children: LI.text
        })]
      })
    }));

    function cA(II) {
      var LI;
      let {
        state: eI,
        filter: XI,
        codeBlock: aI,
        goToLine: KI
      } = II;
      const {
        t: SI
      } = (0, CI.C)(), fI = (0, AI.useRef)(null), GI = (0, AI.useRef)(!0), uI = (0, AI.useRef)(0);
      (0, AI.useLayoutEffect)((() => {
        const II = fI.current;
        GI.current && (II.scrollTop = II.scrollHeight)
      }), [eI.entries, eI.runs, XI]), (0, AI.useEffect)((() => {
        const II = fI.current,
          LI = new ResizeObserver((() => {
            GI.current && (II.scrollTop = II.scrollHeight)
          }));
        return LI.observe(II), () => {
          LI.disconnect()
        }
      }), []);
      const yI = new Map;
      for (const AI of eI.entries) {
        if (!(0, uA.d)(AI, XI)) continue;
        const II = yI.get(AI.runId);
        II ? II.push(AI) : yI.set(AI.runId, [AI])
      }
      const TI = II => (0, NI.jsx)(vA, {
        entry: II,
        goToLine: KI
      }, II.id);
      return (0, NI.jsx)("div", {
        className: "ConsoleListView",
        children: (0, NI.jsxs)("div", {
          ref: fI,
          className: "ConsoleList",
          onScroll: II => {
            const LI = II.currentTarget,
              eI = LI.scrollTop < uI.current;
            uI.current = LI.scrollTop, GI.current = LI.scrollHeight - LI.scrollTop - LI.clientHeight < 8 || GI.current && !eI
          },
          children: [(null !== (LI = yI.get(0)) && void 0 !== LI ? LI : []).map(TI), eI.runs.map((II => {
            var LI;
            return (0, NI.jsxs)(AI.Fragment, {
              children: [(0, NI.jsx)("div", {
                className: dI()("ConsoleRunDivider", {
                  ConsoleRunFailed: yA(II)
                }),
                children: aI ? TA(SI, II) : HA(SI, II)
              }), (null !== (LI = yI.get(II.id)) && void 0 !== LI ? LI : []).map(TI)]
            }, II.id)
          }))]
        })
      })
    }

    function JA(II) {
      let {
        store: LI,
        codeBlock: eI,
        run: XI,
        goToLine: aI
      } = II;
      const {
        t: KI
      } = (0, CI.C)(), SI = (0, fA.d)(LI), [fI, GI] = (0, AI.useState)("all"), uI = 0 === SI.entries.length && 0 === SI.runs.length;
      return (0, NI.jsxs)("div", {
        className: "CodeEditorConsolePanel",
        "data-replay-redact": !0,
        children: [(0, NI.jsxs)("div", {
          className: "CodeEditorConsoleHeader",
          "data-panel-drag": !0,
          children: [(0, NI.jsx)("span", {
            className: "CodeEditorConsoleTitle",
            children: KI("codeEditorConsole:title")
          }), XI && (0, NI.jsx)(le.c, {
            tooltipInner: KI(eI ? "codeEditorConsole:blockRunTooltip" : "codeEditorConsole:runTooltip"),
            hoverOnly: !0,
            children: (0, NI.jsxs)(JI.k, {
              className: "CodeEditorConsoleButton",
              onClick: XI,
              children: [(0, NI.jsx)(nI.d, {
                name: "play"
              }), KI("codeEditorConsole:run")]
            })
          }), (0, NI.jsx)(le.c, {
            tooltipInner: KI("codeEditorConsole:clearTooltip"),
            hoverOnly: !0,
            children: (0, NI.jsx)(JI.f, {
              className: "CodeEditorConsoleButton",
              ariaLabel: KI("codeEditorConsole:clear"),
              onClick: () => {
                LI.clear()
              },
              children: (0, NI.jsx)(nI.d, {
                name: "trash-can"
              })
            })
          })]
        }), (0, NI.jsx)("div", {
          className: "CodeEditorConsoleFilters",
          children: (0, NI.jsx)(SA.b, {
            options: [{
              value: "all",
              label: KI("codeEditorConsole:filterAll")
            }, {
              value: "errors",
              label: KI("codeEditorConsole:filterErrors")
            }, {
              value: "logs",
              label: KI("codeEditorConsole:filterLogs")
            }],
            value: fI,
            onChange: GI,
            ariaLabel: KI("codeEditorConsole:filterLabel"),
            keepsFocus: !0
          })
        }), uI && (0, NI.jsx)("div", {
          className: "CodeEditorConsoleEmpty",
          children: KI(XI ? eI ? "codeEditorConsole:blockEmpty" : "codeEditorConsole:empty" : "codeEditorConsole:emptyViewOnly")
        }), !uI && (0, NI.jsx)(cA, {
          state: SI,
          filter: fI,
          codeBlock: eI,
          goToLine: aI
        })]
      })
    }
    var BA = eI(42604);

    function hA(II) {
      let {
        store: LI,
        codeBlock: eI,
        run: XI,
        goToLine: aI
      } = II;
      const [KI, SI] = (0, UL.r)(UL.i), fI = null !== LI && KI, GI = (0, AI.useCallback)((() => {
        SI(!0), tL("console")
      }), [SI]), uI = (0, AI.useCallback)((() => {
        SI(!1)
      }), [SI]), yI = (0, AI.useCallback)((() => {
        KI ? uI() : GI()
      }), [KI, uI, GI]);
      (0, AI.useEffect)((() => {
        if (null !== LI) return function(II, LI, eI) {
          var AI, XI;
          if (!LI) {
            let II = 0;
            return BA.h.subscribeErrors((LI => {
              let {
                mine: AI,
                runId: XI
              } = LI;
              AI && XI !== II && !(0, lL.d)() && (II = XI, eI())
            }))
          }
          let aI = null !== (AI = null === (XI = II.getState().runs.at(-1)) || void 0 === XI ? void 0 : XI.id) && void 0 !== AI ? AI : 0;
          return II.subscribe((() => {
            const LI = II.getState().runs.at(-1);
            "failed" !== (null === LI || void 0 === LI ? void 0 : LI.verdict) || LI.id === aI || (0, lL.d)() || (aI = LI.id, eI())
          }))
        }(LI, eI, GI)
      }), [LI, eI, GI]);
      const TI = (0, AI.useCallback)((II => {
        let {
          path: LI,
          line: eI,
          column: AI
        } = II;
        aI(LI, eI, void 0 === AI ? void 0 : AI - 1)
      }), [aI]);
      return {
        shown: fI,
        toggle: yI,
        close: uI,
        render: () => LI && (0, NI.jsx)(JA, {
          store: LI,
          codeBlock: eI,
          run: XI,
          goToLine: TI
        })
      }
    }
    var pA = eI(5506),
      zA = eI(42139),
      dA = eI(42623),
      CA = eI(42610),
      wA = eI(42617);

    function mA(II) {
      return II.join(",")
    }
    const UA = {
      entries: [],
      runs: [],
      activity: null
    };
    class sA {
      constructor() {
        this.state = UA, this.nextRunId = 1, this.merger = new CA.e, this.listeners = new Set, this.getState = () => this.state, this.subscribe = II => (this.listeners.add(II), () => {
          this.listeners.delete(II)
        }), this.clear = () => {
          this.merger.forgetRepeats();
          const II = this.state.runs.at(-1);
          this.setState({
            ...this.state,
            entries: [],
            runs: this.state.runs.filter((LI => LI === II || (0, uA.g)(LI)))
          })
        }
      }
      startRun(II) {
        this.merger.forgetRepeats();
        const LI = {
            id: this.nextRunId++,
            startedAt: II,
            verdict: "pending",
            callbacks: [],
            mine: !0
          },
          eI = [...this.state.runs, LI],
          AI = eI.length > 50 ? eI[0].id : null;
        return this.setState({
          ...this.state,
          runs: null === AI ? eI : eI.slice(1),
          entries: null === AI ? this.state.entries : this.state.entries.filter((II => II.runId > AI))
        }), LI
      }
      settle(II, LI) {
        const eI = this.state.runs.find((LI => {
          let {
            id: eI
          } = LI;
          return eI === II
        }));
        eI && (0, uA.g)(eI) && this.setState({
          ...this.state,
          runs: this.state.runs.map((II => II === eI ? {
            ...II,
            ...LI
          } : II))
        })
      }
      addLine(II, LI, eI) {
        var AI, XI, aI;
        const KI = null === (AI = LI.codeBlock) || void 0 === AI ? void 0 : AI.line,
          SI = void 0 === KI ? LI : {
            ...LI,
            location: {
              path: dA.b,
              line: KI
            }
          },
          fI = null !== (XI = null === (aI = this.state.runs.at(-1)) || void 0 === aI ? void 0 : aI.id) && void 0 !== XI ? XI : 0,
          {
            entries: GI,
            runs: uI
          } = this.merger.add(this.state.entries, this.state.runs, SI, II, fI, eI);
        this.setState({
          ...this.state,
          entries: GI,
          runs: uI
        })
      }
      setState(II) {
        this.state = II;
        for (const LI of this.listeners) LI()
      }
    }
    const WA = new class {
      constructor(II) {
        this.deps = II, this.blocks = new Map, this.leaveArmed = !1, II.source.subscribeChat((II => {
          this.addLine(II)
        })), II.source.subscribeRuns((II => {
          this.settleRun(II)
        }))
      }
      forBlock(II) {
        return this.blockAt(II)
      }
      startRun(II) {
        const LI = this.blockAt(II),
          eI = LI.startRun(this.deps.now());
        return this.deps.setTimeout((() => {
          LI.settle(eI.id, {
            verdict: "notRun"
          })
        }), BA.d), eI.id
      }
      blockAt(II) {
        this.armLeave();
        const LI = mA(II);
        let eI = this.blocks.get(LI);
        return eI || (eI = new sA, this.blocks.set(LI, eI)), eI
      }
      armLeave() {
        this.leaveArmed || (this.leaveArmed = !0, this.deps.onNextLeave((() => {
          this.leaveArmed = !1, this.blocks.clear()
        })))
      }
      settleRun(II) {
        var LI;
        null === (LI = this.blocks.get(mA(II.pos))) || void 0 === LI || LI.settle(II.runId, {
          verdict: II.verdict,
          ..."notRun" === II.verdict && null !== II.reason ? {
            reason: II.reason
          } : {}
        })
      }
      addLine(II) {
        let {
          content: LI,
          worldCodeOutput: eI
        } = II;
        var AI;
        null !== eI && void 0 !== eI && eI.codeBlock && (null === (AI = this.blocks.get(mA(eI.codeBlock.pos))) || void 0 === AI || AI.addLine((0, pA.i)(LI), eI, this.deps.now()))
      }
    }({
      source: new wA.c,
      onNextLeave: zA.b,
      now: Date.now,
      setTimeout: (II, LI) => {
        window.setTimeout(II, LI)
      }
    });

    function FA(II) {
      let {
        IT: LI,
        setWorld: eI,
        toggleWorld: AI,
        aiShown: XI,
        closeAi: aI
      } = II;
      const {
        t: KI
      } = (0, CI.C)(), SI = XI ? "ai" : "hidden" !== LI ? "world" : "code", fI = [{
        value: "code",
        label: KI("codeEditorWorld:codePane")
      }, {
        value: "world",
        label: KI("codeEditorWorld:title")
      }];
      XI && fI.push({
        value: "ai",
        label: KI("codeEditorWorld:aiPane")
      });
      return (0, NI.jsx)("div", {
        className: "CodeEditorPaneSwitch",
        children: (0, NI.jsx)(SA.b, {
          options: fI,
          value: SI,
          onChange: II => {
            "world" !== II ? (XI && aI(), eI("hidden")) : "hidden" === LI ? AI() : aI()
          },
          ariaLabel: KI("codeEditorWorld:panes"),
          keepsFocus: !0
        })
      })
    }
    var lA = eI(1543),
      nA = eI(2843);

    function DA(II) {
      let {
        forceOpen: LI,
        children: eI
      } = II;
      const {
        t: XI
      } = (0, CI.C)(), [aI, KI] = (0, AI.useState)(!1), SI = aI || LI, fI = (0, AI.useRef)(null), GI = (0, AI.useRef)(null), uI = (0, AI.useCallback)((() => {
        KI(!1)
      }), []);
      return (0, nA.b)(fI, uI), Je(aI, uI), (0, lA.p)("popup", GI, uI, SI), (0, NI.jsxs)("div", {
        ref: fI,
        className: "CodeEditorWindowsMenu",
        children: [(0, NI.jsx)(le.c, {
          tooltipInner: XI("codeEditorPanels:windowsTooltip"),
          placement: "top",
          hideTooltip: SI,
          children: (0, NI.jsxs)(JI.z, {
            className: "CodeEditorButton",
            ariaExpanded: SI,
            onClick: () => {
              KI(!aI)
            },
            children: [XI("codeEditorPanels:windows"), (0, NI.jsx)(nI.d, {
              name: "caret-up",
              className: "CodeEditorWindowsCaret"
            })]
          })
        }), SI && (0, NI.jsx)(HI.b, {
          level: 3,
          surface: "raised",
          ref: GI,
          className: "CodeEditorWindowsList",
          children: eI
        })]
      })
    }
    const OA = (0, AI.forwardRef)((function(II, LI) {
      let {
        id: eI,
        shown: AI,
        toggle: XI,
        className: aI
      } = II;
      const {
        t: KI
      } = (0, CI.C)();
      return (0, NI.jsxs)("label", {
        ref: LI,
        className: dI()("CodeEditorWindowEntry", aI),
        "data-pad-focusable": !0,
        children: [(0, NI.jsx)(nI.d, {
          name: OL[eI]
        }), (0, NI.jsx)("span", {
          className: "CodeEditorWindowName",
          children: KI(DL[eI])
        }), (0, NI.jsx)(CL.e, {
          checked: AI,
          onChange: XI
        })]
      })
    }));
    var MA = eI(39076),
      NA = eI(6327),
      ZA = eI(1315),
      jA = eI(1326),
      QA = eI(39001),
      iA = eI(38995);
    const VA = {
        request: be.b,
        wanted: () => (0, jA.f)(ZA.h.stack())
      },
      EA = {
        request: be.e,
        wanted: () => null !== ZA.h.topDialog()
      };
    var xA = eI(1828),
      YA = eI(2299);

    function rA() {
      return (0, xA.m)({
        byPlayer: !0
      }), !0
    }

    function RA(II, LI) {
      const eI = (0, AI.useRef)(LI);
      eI.current = LI, (0, AI.useEffect)((() => {
        if (!II) return;
        const LI = II => {
          (0, ce.isTextEntry)(II.target) && !(0, YA.e)(II) && (0, hI.u)(II.code) && (II.stopPropagation(), II.preventDefault(), function(II) {
            const LI = eI => {
              eI.code === II && ("keyup" === eI.type ? (window.removeEventListener("keydown", LI, !0), window.removeEventListener("keyup", LI, !0)) : eI.repeat && eI.stopPropagation())
            };
            window.addEventListener("keydown", LI, !0), window.addEventListener("keyup", LI, !0)
          }(II.code), eI.current())
        };
        window.addEventListener("keydown", LI, !0);
        const AI = (0, ve.e)(rA);
        return () => {
          window.removeEventListener("keydown", LI, !0), AI()
        }
      }), [II])
    }
    var qA = eI(42625),
      tA = eI(1887),
      gA = eI(4116);
    const PA = (0, AI.lazy)((() => Promise.all([eI.e(362), eI.e(359), eI.e(361), eI.e(358), eI.e(117), eI.e(360), eI.e(135), eI.e(165), eI.e(357)]).then((() => eI(54672))))),
      bA = (0, AI.lazy)((() => Promise.all([eI.e(112), eI.e(114), eI.e(115), eI.e(113), eI.e(364)]).then((() => eI(54837))))),
      kA = (0, AI.lazy)((() => Promise.all([eI.e(362), eI.e(361), eI.e(117), eI.e(114), eI.e(115), eI.e(113), eI.e(360), eI.e(135), eI.e(124)]).then((() => eI(54846)))));

    function oA(II) {
      return SI.gameBridge.query("worldCodeAiChunk", II)
    }

    function IX() {
      return SI.gameBridge.query("worldCodeAiGameState", null)
    }

    function LX(II) {
      const {
        gsUrl: LI,
        gameNameWithVariation: eI,
        lobbyName: AI
      } = fL();
      return (0, TI.postJsonWithMetricsCookiesAndJsonResponse)(`${LI}/code/get-lobby-code`, yI.Sb["get-lobby-code"].toBuffer({
        gameNameWithVariation: eI,
        lobbyName: AI,
        path: II
      }), {
        retries: 1
      })
    }

    function eX(II) {
      void 0 !== II && (0, tA.reportAnalyticsClick)({
        id: "code_editor.open",
        value: II
      })
    }
    let AX = !1;
    const XX = [],
      aX = {
        message: "You do not have permission to view the code.",
        type: "warning"
      },
      KX = (0, AI.memo)((function(II) {
        var LI, eI, zI, MI;
        let {
          show: iI,
          onOpen: EI,
          onClose: xI,
          isLobbyCode: RI
        } = II;
        const qI = (0, AI.useRef)(""),
          [tI, gI] = (0, AI.useState)(null),
          PI = (0, AI.useRef)(RI),
          [IL, LL] = (0, AI.useState)({
            message: null,
            type: null
          }),
          [eL, AL] = (0, AI.useState)(""),
          XL = IL.message ? IL : {
            message: eL,
            type: "warning"
          },
          [aL, SL] = (0, AI.useState)(!0),
          [uL, yL] = (0, UL.r)(UL.o),
          [TL, HL] = (0, UL.r)(UL.c),
          [vL, pL] = (0, AI.useState)(!1),
          [zL, dL] = (0, AI.useState)(!1),
          CL = (0, AI.useRef)(null),
          wL = (0, AI.useRef)(!1);
        (0, AI.useEffect)((() => {
          var II;
          zL && wL.current && (wL.current = !1, null === (II = CL.current) || void 0 === II || II.focus())
        }), [zL]);
        const mL = (0, MA.g)(),
          sL = (0, AI.useRef)(null),
          WL = (0, AI.useRef)(null);
        (0, AI.useEffect)((() => {
          iI && (sL.current = null)
        }), [iI]);
        const {
          worldPanelHud: FL
        } = (0, Re.n)(["worldPanelHud"]), DL = (0, ZA.l)(), OL = II => {
          !iI || "report" === II && RI || (RI || (sL.current = II), Ge.current = !0)
        };
        (0, aI.i)("OpenReportMenu", (() => {
          OL("report")
        })), (0, aI.i)("OpenStoreFromCodeEditor", (() => {
          OL("store")
        })), (0, AI.useEffect)((() => {
          const II = sL.current,
            LI = (0, jA.t)(DL);
          null === II || "report" === II && ("makeReport" === LI || "makeDiscordReport" === LI) || "store" === II && DL.some((II => "page" === II.kind)) || (sL.current = null, DL.every((II => "pause" === II.kind)) ? XI.i.zy("EditCodeBlock", {
            pos: tI,
            canChangePos: PI.current
          }) : (0, De.w)())
        }), [DL, tI]);
        const ML = (0, AI.useRef)(!1);
        (0, AI.useEffect)((() => {
          RI && ((0, jA.i)(DL, KI.r.WORLD_CODE) ? iI ? ML.current && (ML.current = !1, WL.current = ke.current, XI.i.zy("EditLobbyCode", {
            pos: tI
          })) : ML.current = !0 : ML.current && (ML.current = !1, (0, De.w)()))
        }), [DL, iI, RI, tI]), (0, AI.useEffect)((() => {
          if (iI) return () => {
            WL.current = null
          }
        }), [iI]);
        const [NL, ZL] = function() {
          const [II, LI] = (0, AI.useState)(AX);
          return (0, aI.i)("CodeEditorAiHelperShown", (II => {
            LI(II)
          })), [II, (0, AI.useCallback)((II => {
            AX = II, XI.i.zy("CodeEditorAiHelperShown", II)
          }), [])]
        }(), [jL, QL] = (0, AI.useState)(null), [iL, VL] = (0, AI.useState)([]), [EL, xL] = (0, AI.useState)(0), [YL, rL] = (0, AI.useState)(0), [RL, qL] = (0, AI.useState)(""), gL = (0, AI.useRef)(null), [PL, bL] = (0, AI.useState)(RI ? qA.h : null), kL = RI || null !== tI, oL = (0, cI.j)("canEditCode"), Ie = (0, cI.j)("canUseDevCreativeItems"), Le = (0, ne.o)("welcome"), ee = (0, ne.o)("docsOverview"), Ae = ee ? "docsOverview" : "welcome", Xe = null !== ee && void 0 !== ee ? ee : Le, ae = !!oL && ("docsButton" === Xe || "hideDocsButton" === Xe), Ke = (0, ne.o)("aiHelperOverview"), Se = Ke ? "aiHelperOverview" : "welcome", fe = null !== Ke && void 0 !== Ke ? Ke : Le, Ge = (0, AI.useRef)(!1), ue = (0, AI.useRef)(!1), ye = (0, AI.useRef)(null), [Te, He] = (0, AI.useState)(""), [ce, Je] = (0, AI.useState)(!1), [Be, he] = (0, AI.useState)(null), pe = (0, uI.m)("connectedGame"), ze = RI && oL && "classic" === pe.gameNameWithVariation && !(0, wI.v)(pe.lobbyName), [we, me] = (0, AI.useState)(null), [Ue, se] = (0, AI.useState)({
          [mI.d]: ""
        }), [We, Me] = (0, AI.useState)(void 0), Ne = `${pe.gameNameWithVariation}/${pe.lobbyName}`;
        (0, AI.useEffect)((() => {
          Me(void 0)
        }), [Ne]);
        const [Ze, je] = (0, AI.useState)({
          assets: {},
          revision: 0
        }), ie = (0, AI.useRef)(Ze), Ve = (0, AI.useCallback)((II => {
          var LI;
          II.revision < ie.current.revision || (ie.current = II, je(II), AL(II.startupError ? `Schematics could not load: ${II.startupError}` : ""), null === (LI = yA.current) || void 0 === LI || LI.onLobbyFilesChanged({
            ...AA.current,
            ...(0, VI.g)(II.assets)
          }))
        }), []), [Ee, xe] = (0, AI.useState)(mI.d), [Ye, qe] = (0, AI.useState)(null), [te, ge] = (0, AI.useState)(null), Pe = (0, AI.useRef)(!1), be = (0, AI.useRef)(null), ke = (0, AI.useRef)(Ee);
        ke.current = Ee;
        const oe = (0, AI.useRef)(Ye);
        oe.current = Ye;
        const IA = Ye ? null : Be,
          LA = IA && !IA.engineLocked ? IA.worldCodeEngine : null,
          eA = (0, AI.useRef)(te);
        eA.current = te;
        const AA = (0, AI.useRef)(Ue);
        AA.current = Ue;
        const XA = (0, AI.useRef)(null),
          aA = (0, AI.useRef)(null),
          [SA, fA] = (0, AI.useState)(!1),
          GA = (0, kI.l)(),
          uA = (0, AI.useRef)([]),
          yA = (0, AI.useRef)(null),
          TA = (0, AI.useRef)(null),
          HA = (0, AI.useRef)(null);

        function vA(II) {
          LL(II), clearTimeout(ye.current), ye.current = setTimeout((() => {
            LL({
              message: null,
              type: null
            })
          }), 3e3)
        }
        const cA = (0, AI.useCallback)((function() {
            let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            Pe.current && be.current && (SI.gameBridge.send("sendCodeCollab", {
              rL: UI.e.Leave,
              RL: (0, UI.C)(be.current),
              uy: !!II || null
            }), Pe.current = !1, be.current = null), me(null)
          }), []),
          JA = (0, AI.useCallback)((II => {
            const LI = {
              kind: "lobby",
              path: II
            };
            be.current = LI, xe(II), qI.current = "", SI.gameBridge.send("sendCodeCollab", {
              rL: UI.e.Join,
              RL: (0, UI.C)(LI)
            }), Pe.current = !0
          }), []),
          pA = (0, AI.useCallback)((II => {
            var LI;
            const eI = null === (LI = TA.current) || void 0 === LI ? void 0 : LI.collabState;
            return eI && "lobby" === eI.docKey.kind && eI.docKey.path === II && ke.current === II ? Promise.resolve({
              doc: eI.doc,
              version: eI.version,
              clientID: eI.clientID,
              docKey: eI.docKey,
              httpConfig: eI.httpConfig
            }) : new Promise(((LI, eI) => {
              const AI = setTimeout((() => {
                  uA.current = uA.current.filter((II => II !== XI)), eI(new Error(`Timed out joining ${II}`))
                }), 15e3),
                XI = eI => {
                  "lobby" === eI.docKey.kind && eI.docKey.path === II && (clearTimeout(AI), uA.current = uA.current.filter((II => II !== XI)), LI(eI))
                };
              uA.current.push(XI), ke.current !== II ? (cA(!0), JA(II)) : Pe.current || JA(II)
            }))
          }), [JA, cA]),
          zA = (0, AI.useCallback)((async function(II, LI) {
            let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1e4;
            const AI = Date.now();
            let XI = II in AA.current;
            for (; XI !== LI;) {
              if (Date.now() - AI > eI) throw new Error(`Timed out waiting for lobby path ${II} present=${LI}`);
              await (0, oI.L)(50), XI = II in AA.current
            }
          }), []),
          CA = (0, AI.useCallback)((II => {
            const LI = AA.current,
              eI = mI.d in LI && mI.f in LI;
            if (!(0, sI.g)(II) || eI) {
              if (ke.current === II) {
                var AI;
                const XI = eI && (0, sI.g)(II) ? II === mI.d ? mI.f : mI.d : null !== (AI = (0, sI.d)(LI)) && void 0 !== AI ? AI : mI.d;
                aA.current = {
                  fromPath: II,
                  toPath: XI
                }, xe(XI)
              }
              SI.gameBridge.send("sendCodeCollab", {
                rL: UI.e.DeleteFile,
                RL: (0, UI.C)({
                  kind: "lobby",
                  path: ke.current
                }),
                yy: II
              })
            }
          }), []),
          wA = (0, AI.useCallback)((II => {
            WL.current = null, qe(null), ge(null), !RI || II === ke.current && Pe.current || (cA(!0), JA(II))
          }), [RI, cA, JA]),
          mA = (0, AI.useCallback)(((II, LI) => {
            const eI = QI.e[II],
              AI = eI && LI in eI.files ? LI : "index.ts";
            if (II !== oe.current || AI !== eA.current) {
              var XI;
              if (II !== oe.current) null === (XI = yA.current) || void 0 === XI || XI.stopContinuousSync(), cA(!0);
              qe(II), ge(AI)
            }
          }), [cA]),
          UA = (0, AI.useCallback)((II => {
            var LI;
            const eI = ke.current,
              AI = AA.current[eI],
              XI = Pe.current && !oe.current && eI in II && void 0 !== AI ? {
                ...II,
                [eI]: AI
              } : II;
            se(XI);
            const aI = XA.current;
            if (aI && aI in II) XA.current = null, aI !== ke.current && wA(aI);
            else if (!(ke.current in II) && Pe.current && !oe.current) {
              var KI;
              wA(null !== (KI = (0, sI.d)(II)) && void 0 !== KI ? KI : mI.d)
            }
            null === (LI = yA.current) || void 0 === LI || LI.onLobbyFilesChanged({
              ...XI,
              ...(0, VI.g)(ie.current.assets)
            })
          }), [wA]),
          sA = (0, AI.useCallback)((() => LX(ke.current).then((async II => {
            if (!Pe.current || !II.files) return null;
            UA(II.files);
            const LI = await GL({
              action: "state"
            });
            return Ve(LI), {
              ...II.files,
              ...(0, VI.g)(LI.assets)
            }
          })).catch((II => (console.error("[CodeCollab] Failed to fetch lobby files via HTTP", II), vA({
            message: "Could not refresh the file list",
            type: "warning"
          }), null)))), [UA, Ve]),
          lA = () => {
            xI()
          },
          nA = iI && (0, gA.i)(DL);
        RA(nA, lA), (0, AI.useEffect)((() => {
          if (AL(""), !iI || !RI) return;
          let II = !1;
          return ie.current = {
            assets: {},
            revision: 0
          }, je(ie.current), GL({
            action: "state"
          }).then((LI => {
            II || Ve(LI)
          })).catch((LI => {
            console.error("Could not load project schematics", LI), II || AL("Could not load schematics. Reopen the Code Editor to retry.")
          })), () => {
            II = !0
          }
        }), [iI, RI, Ve]);
        const xA = (0, AI.useCallback)((function() {
            let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            be.current && ("lobby" === be.current.kind && BA.h.startRun(), SI.gameBridge.send("sendCodeCollab", {
              rL: UI.e.Submit,
              RL: (0, UI.C)(be.current),
              ...II ? {
                PL: "keepOpen"
              } : {}
            }))
          }), []),
          YA = function() {
            let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
            "exportButton" === Le && ((0, De.f)("exportButton"), Ge.current = !0), (0, fI.j)(II), ue.current = !0, lA()
          },
          tA = (0, AI.useCallback)((() => {
            if (!be.current || "lobby" !== be.current.kind) return;
            const II = Te.trim();
            (0, WI.A)(II) ? (SI.gameBridge.send("sendCodeCollab", {
              rL: UI.e.ReloadAsVariation,
              RL: (0, UI.C)(be.current),
              PL: II
            }), Je(!1)) : vA({
              message: "Variation must be 1-32 characters: A-Z, a-z, 0-9, _, -",
              type: "warning"
            })
          }), [Te]),
          KX = (0, AI.useCallback)((II => {
            SI.gameBridge.send("sendCodeCollab", {
              rL: UI.e.SetEngine,
              RL: (0, UI.C)({
                kind: "lobby",
                path: ke.current
              }),
              PL: II
            })
          }), []),
          SX = (0, AI.useCallback)((II => {
            if (!oe.current && oL && (PI.current || RI)) {
              if (RI) {
                var LI;
                const eI = (0, sI.l)(AA.current, ke.current),
                  AI = (0, FI.o)(II, eI);
                return qI.current = AI, se((II => ({
                  ...II,
                  [ke.current]: AI
                }))), void(null === (LI = yA.current) || void 0 === LI || LI.onDocTextChanged(ke.current, AI))
              }
              qI.current = II, qL(II)
            }
          }), [oL, RI]);
        (0, aI.i)("EditLobbyCode", (II => {
          var LI;
          let {
            pos: eI,
            source: AI
          } = II;
          BI.featureFlags.canSeePlayerWrittenText && RI && (cA(), gI(eI), qI.current = "", se({
            [mI.d]: ""
          }), he(null), xe(mI.d), qe(null), ge(null), XA.current = null, aA.current = null, null === (LI = yA.current) || void 0 === LI || LI.stopContinuousSync(), (0, jA.i)(ZA.h.stack(), KI.r.WORLD_CODE) || EI(), eX(AI), JA(mI.d))
        })), (0, aI.i)("EditCodeBlock", (II => {
          let {
            pos: LI,
            canChangePos: eI,
            source: AI
          } = II;
          if (BI.featureFlags.canSeePlayerWrittenText && !RI)
            if (cA(), null !== LI && (LI = [...LI]), gI(LI), PI.current = eI, null !== LI) {
              var XI;
              qI.current = "", qL(""), EI(), "codeEditor" === (null === (XI = ZA.h.topDialog()) || void 0 === XI ? void 0 : XI.menu) && eX(AI);
              const II = {
                  kind: "codeBlock",
                  pos: LI
                },
                aI = (0, UI.C)(II);
              gL.current !== aI && (gL.current = aI, VL([]), rL(EL)), bL((0, qA.d)(aI, [LI[0], LI[1], LI[2]], !!eI)), be.current = II, SI.gameBridge.send("sendCodeCollab", {
                rL: UI.e.Join,
                RL: (0, UI.C)(II)
              }), Pe.current = !0
            } else iI && xI()
        })), (0, aI.i)("codeCollabRejoin", (II => {
          const LI = be.current ? (0, UI.C)(be.current) : null;
          LI && II.docKey === LI && (qI.current = II.doc, RI || qL(II.doc), me((LI => LI ? {
            ...LI,
            doc: II.doc,
            version: II.version,
            clientID: (0, jI.e)()
          } : LI)))
        })), (0, aI.i)("codeCollab", (II => {
          var LI;
          const eI = be.current ? (0, UI.C)(be.current) : null;
          if (II.type === UI.i.LobbyFilesChanged && RI) {
            if ("string" !== typeof II.files) return void sA();
            try {
              UA(JSON.parse(II.files))
            } catch (fI) {
              console.error("[CodeCollab] Failed to parse lobby files", fI), sA()
            }
            return
          }
          if (II.type === UI.i.EngineSettings && RI) return void he(JL(II.engineSettings));
          const AI = II.type === UI.i.Joined ? (0, UI.o)(II.docKey) : null,
            aI = RI && "lobby" === (null === (LI = be.current) || void 0 === LI ? void 0 : LI.kind) && (0, sI.g)(be.current.path) && "lobby" === (null === AI || void 0 === AI ? void 0 : AI.kind) && (0, sI.g)(AI.path);
          if (!eI || II.docKey === eI || aI)
            if (II.type !== UI.i.ForceClose) {
              if (iI)
                if (II.type === UI.i.Joined) {
                  var KI;
                  const GI = JSON.parse(II.peers),
                    uI = II.existingCursors ? JSON.parse(II.existingCursors) : [],
                    HI = (0, jI.e)(),
                    vI = fL(),
                    {
                      gsUrl: cI,
                      gameNameWithVariation: JI,
                      lobbyName: BI
                    } = vI,
                    hI = null !== (KI = (0, UI.o)(II.docKey)) && void 0 !== KI ? KI : be.current;
                  hI && (be.current = hI, "lobby" === hI.kind && (xe(hI.path), ke.current = hI.path));
                  const pI = hI || (RI ? {
                    kind: "lobby",
                    path: ke.current
                  } : {
                    kind: "codeBlock",
                    pos: tI
                  });

                  function zI(LI) {
                    var eI, AI;
                    if (LI.schematicId && Me(LI.schematicId), !Pe.current) return;
                    const XI = null !== (eI = LI.code) && void 0 !== eI ? eI : "",
                      aI = null !== (AI = LI.collabVersion) && void 0 !== AI ? AI : 0;
                    qI.current = XI, RI || qL(XI), RI && LI.files ? se(LI.files) : RI && se((II => ({
                      ...II,
                      [ke.current]: XI
                    })));
                    const KI = {
                      doc: XI,
                      version: aI,
                      clientID: HI,
                      docKey: pI,
                      peers: GI,
                      editorCount: II.editorCount,
                      existingCursors: uI,
                      httpConfig: vI
                    };
                    if (me(KI), "lobby" === pI.kind) {
                      var SI;
                      const II = {
                        doc: XI,
                        version: aI,
                        clientID: HI,
                        docKey: pI,
                        httpConfig: vI
                      };
                      for (const LI of [...uA.current]) LI(II);
                      null === (SI = yA.current) || void 0 === SI || SI.startWhenReady()
                    }
                    LI.canSeeCode ? (clearTimeout(ye.current), LL({
                      message: null,
                      type: null
                    })) : function(II) {
                      clearTimeout(ye.current), LL(II)
                    }(aX);
                    const fI = WL.current;
                    WL.current = null, RI && fI && LI.files && fI in LI.files && fI !== ke.current && wA(fI)
                  }
                  RI ? LX(ke.current).then(zI).catch((II => {
                    console.error("[CodeCollab] Failed to fetch lobby code via HTTP", II), cA()
                  })) : (0, TI.postJsonWithMetricsCookiesAndJsonResponse)(`${cI}/code/get-code-block`, yI.Sb["get-code-block"].toBuffer({
                    gameNameWithVariation: JI,
                    lobbyName: BI,
                    pos: tI
                  }), {
                    retries: 1
                  }).then(zI).catch((II => {
                    console.error("[CodeCollab] Failed to fetch code block via HTTP", II), cA()
                  }))
                } else if (II.type === UI.i.Presence) {
                if (!eI) return;
                const dI = JSON.parse(II.peers);
                me((LI => LI ? {
                  ...LI,
                  peers: dI,
                  editorCount: II.editorCount
                } : LI))
              }
            } else {
              var SI;
              if (!eI) return;
              iI && RI && "keptOpen" === II.updates && XI.i.zy("CodeEditorKeepEdits");
              const CI = be.current;
              Pe.current = !1, be.current = null, me(null);
              if (!RI || "close" === II.updates) return (0, NA.k)(), void(iI && xI());
              if (!iI) return;
              const wI = AA.current,
                WI = aA.current;
              aA.current = null;
              const FI = "lobby" === (null === CI || void 0 === CI ? void 0 : CI.kind) && CI.path === (null === WI || void 0 === WI ? void 0 : WI.fromPath),
                lI = WI && (FI || WI.toPath in wI || (0, sI.g)(WI.toPath)) ? WI.toPath : ke.current in wI ? ke.current : null !== (SI = (0, sI.d)(wI)) && void 0 !== SI ? SI : mI.d;
              JA(lI)
            }
        })), (0, aI.i)("WorldLinkedSchematic", (II => {
          Me(II)
        })), (0, aI.i)("refetchCode", (() => {
          BI.featureFlags.canSeePlayerWrittenText && iI && Pe.current && (oL || (cA(), RI ? XI.i.zy("EditLobbyCode", {
            pos: tI
          }) : XI.i.zy("EditCodeBlock", {
            pos: tI,
            canChangePos: PI.current
          })))
        }));
        const fX = (0, AI.useCallback)((() => {
            iI && (pL(!1), window.open("/docs", "_blank", "popup=yes,width=1200,height=800"))
          }), [iI]),
          GX = (0, AI.useCallback)((() => {
            pL(!1)
          }), []);
        (0, AI.useEffect)((() => {
          iI && oL && ("docsButton" === Xe && vL ? (0, De.f)("docsButton") : Xe && De.h.includes(Xe) && !vL && (pL(!0), ZL(!1)))
        }), [iI, oL, Xe, vL, ZL]);
        const uX = (0, AI.useCallback)((() => {
          ZL(!1)
        }), [ZL]);
        (0, AI.useEffect)((() => {
          iI && oL && kL && ("aiHelperButton" === fe && NL ? (0, De.f)("aiHelperButton") : fe && De.b.includes(fe) && !NL && (ZL(!0), pL(!1)))
        }), [iI, oL, kL, fe, NL, ZL]), (0, AI.useEffect)((() => {
          if (!nA || !oL) return;
          const II = RI ? "worldCode" : "codeBlock";
          return (0, De.A)(II, !0), () => {
            (0, De.A)(II, !1)
          }
        }), [nA, oL, RI]), (0, AI.useEffect)((() => {
          if (iI) return () => {
            Ge.current ? Ge.current = !1 : (0, De.w)()
          }
        }), [iI]), (0, AI.useEffect)((() => {
          (0, De.B)("exportButton", !!Ie)
        }), [Ie]);
        const {
          t: yX
        } = (0, CI.C)(), TX = !NL && EL > YL, HX = TX ? JI.N : JI.z, vX = (0, AI.useCallback)(((II, LI, eI) => {
          XI.i.zy("CodeEditorGoToLine", {
            path: II,
            line: LI,
            column: eI
          }), RI && wA(II)
        }), [RI, wA]), cX = (0, AI.useMemo)((() => RI ? BA.h : tI && WA.forBlock(tI)), [RI, tI]), JX = (0, AI.useCallback)((() => {
          const II = be.current;
          "codeBlock" === (null === II || void 0 === II ? void 0 : II.kind) ? XI.i.zy("codeCollabRun", {
            docKey: (0, UI.C)(II),
            runId: WA.startRun(II.pos)
          }): xA(!0)
        }), [xA]), BX = !!oL && (RI || !!PI.current), hX = hA({
          store: cX,
          codeBlock: !RI,
          run: BX ? JX : null,
          goToLine: vX
        }), pX = (0, AI.useCallback)((II => {
          HA.current = II
        }), []), zX = function(II, LI) {
          const [eI, XI] = (0, AI.useState)(null);
          return (0, AI.useEffect)((() => {
            if (!LI) return void XI(null);
            let eI = !1;
            return bI(II).then((II => {
              eI || XI(II)
            }), (II => {
              console.error("[CodeEditor] could not collect the imported plugins", II), eI || XI(null)
            })), () => {
              eI = !0
            }
          }), [II, LI]), eI
        }(Ue, iI);
        (0, AI.useEffect)((() => {
          zX && Ye && !zX.includes(Ye) && (qe(null), ge(null), RI && !Pe.current && JA(ke.current))
        }), [Ye, zX, RI, JA]), TA.current = {
          collabState: we,
          ensureJoinedPath: pA,
          waitForLobbyPath: zA,
          pullLobbyFiles: sA,
          t: yX,
          canEditCode: !!oL
        }, yA.current || (yA.current = new KL({
          getLobbyFiles: () => ({
            ...AA.current,
            ...(0, VI.g)(ie.current.assets)
          }),
          deleteSchematic: async II => {
            const LI = await GL({
              action: "remove",
              path: II,
              expectedRevision: ie.current.revision
            });
            Ve(LI)
          },
          getActivePath: () => ke.current,
          getCollabSnapshot: () => {
            var II;
            if (oe.current) return null;
            const LI = null === (II = TA.current) || void 0 === II ? void 0 : II.collabState;
            return LI ? {
              doc: LI.doc,
              version: LI.version,
              clientID: LI.clientID,
              docKey: LI.docKey,
              httpConfig: LI.httpConfig
            } : null
          },
          replaceActiveDoc: (II, LI) => {
            var eI, AI;
            return null !== (eI = null === (AI = HA.current) || void 0 === AI ? void 0 : AI.call(HA, II, LI)) && void 0 !== eI && eI
          },
          ensureJoined: II => TA.current.ensureJoinedPath(II),
          createFile: (II, LI) => {
            !1 !== (null === LI || void 0 === LI ? void 0 : LI.focus) && (XA.current = II), SI.gameBridge.send("sendCodeCollab", {
              rL: UI.e.CreateFile,
              RL: (0, UI.C)({
                kind: "lobby",
                path: ke.current
              }),
              yy: II
            })
          },
          renameFile: (II, LI) => {
            const eI = (0, UI.C)({
              kind: "lobby",
              path: ke.current
            });
            ke.current === II && (aA.current = {
              fromPath: II,
              toPath: LI
            }, xe(LI)), SI.gameBridge.send("sendCodeCollab", {
              rL: UI.e.RenameFile,
              RL: eI,
              yy: II,
              Ty: LI
            })
          },
          deleteFile: II => {
            CA(II)
          },
          waitForLobbyPath: (II, LI, eI) => TA.current.waitForLobbyPath(II, LI, eI),
          pullLobbyFiles: () => TA.current.pullLobbyFiles(),
          setMessage: (II, LI) => {
            vA({
              message: II,
              type: LI
            })
          },
          onUnlinked: () => {
            fA(!1)
          },
          t: II => TA.current.t(II),
          canEditCode: () => TA.current.canEditCode,
          getStorageKey: () => {
            const {
              gameNameWithVariation: II,
              lobbyName: LI
            } = SI.gameBridge.latest("connectedGame");
            return (0, kI.e)(II, LI)
          }
        }));
        const dX = (0, AI.useCallback)((async II => {
            const LI = yA.current;
            if (!LI) return !1;
            try {
              return await LI.writeLobbyFiles(II)
            } catch (eI) {
              return console.error("World Code AI: couldn't write the change", eI), !1
            }
          }), []),
          CX = (0, AI.useCallback)((async II => {
            var LI, eI;
            const AI = null === (LI = II.find((II => II.path === dA.b))) || void 0 === LI ? void 0 : LI.text,
              XI = be.current;
            return void 0 !== AI && "codeBlock" === (null === XI || void 0 === XI ? void 0 : XI.kind) && (!(null === (eI = HA.current) || void 0 === eI || !eI.call(HA, (0, UI.C)(XI), AI)) && (qI.current = AI, qL(AI), !0))
          }), []),
          wX = (0, AI.useCallback)((async () => {
            try {
              var II, LI;
              const eI = await LX(mI.d);
              return !1 === eI.canSeeCode ? null : null !== (II = eI.files) && void 0 !== II ? II : {
                [mI.d]: null !== (LI = eI.code) && void 0 !== LI ? LI : ""
              }
            } catch (eI) {
              return console.error("World Code AI: couldn't read World Code for a code block", eI), null
            }
          }), []),
          mX = (0, AI.useMemo)((() => ({
            [dA.b]: RL
          })), [RL]),
          UX = (0, AI.useCallback)(((II, LI) => {
            XI.i.zy("CodeEditorGoToLine", {
              path: dA.b,
              line: LI
            })
          }), []);
        (0, AI.useEffect)((() => {
          NL && iI && rL(EL)
        }), [NL, iI, EL]);
        const sX = (0, AI.useCallback)((() => {
            var II, LI;
            xA();
            const eI = (0, BI.isTouchscreen)() ? "open World Code again" : `press ${null!==(II=null===(LI=hI.y.OpenCodeEditor)||void 0===LI?void 0:LI[0])&&void 0!==II?II:"F8"}`,
              AI = RI ? `\ud83e\udd16 Try out your change, then ${eI} to tell the AI Helper how it went.` : "\ud83e\udd16 Click the code block to try your change, then open it again to tell the AI Helper how it went.";
            XI.i.zy("chat", {
              content: [{
                str: AI,
                style: {
                  color: lI.x.cyanUiText
                }
              }]
            })
          }), [xA, RI]),
          WX = (0, AI.useCallback)((II => {
            const LI = tI,
              eI = PI.current;
            RI || !LI || SI.gameBridge.lookup("codeBlockClickable", LI) ? (0, NA.o)(II, {
              submit: () => {
                xA(), XI.i.zy("chat", {
                  content: [{
                    str: "\ud83e\udd16 Testing your change. The AI Helper comes back in a moment.",
                    style: {
                      color: lI.x.cyanUiText
                    }
                  }]
                }), !RI && LI && setTimeout((() => {
                  SI.gameBridge.send("clickCodeBlock", LI)
                }), 1e3)
              },
              reopen: () => {
                (0, ve.x)() || (RI ? XI.i.zy("EditLobbyCode", {
                  pos: LI
                }) : XI.i.zy("EditCodeBlock", {
                  pos: LI,
                  canChangePos: eI
                }))
              }
            }) : sX()
          }), [xA, RI, tI, sX]),
          FX = (0, AI.useCallback)((() => {
            ZL(!1)
          }), [ZL]),
          lX = (0, AI.useRef)(lA);
        lX.current = lA;
        const nX = (0, AI.useCallback)((function(II) {
            let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            XI.i.zy("WorldCodeAiDraft", {
              text: II,
              send: LI
            }), XI.i.zy("EditLobbyCode", {
              pos: tI
            })
          }), [tI]),
          DX = (0, AI.useCallback)((II => {
            II.codeBlock && !RI && lX.current(), II.codeBlock ? XI.i.zy("EditCodeBlock", {
              pos: [...II.pos],
              canChangePos: II.canChangePos
            }) : XI.i.zy("EditLobbyCode", {
              pos: tI
            })
          }), [tI, RI]);
        (0, aI.i)("WorldCodeAiDraft", (II => {
          RI && (QL(II), ZL(!0))
        }));
        const OX = !!oL && !!Xe && De.h.includes(Xe),
          MX = !!oL && !!fe && De.b.includes(fe);
        (0, AI.useEffect)((() => {
          iI && NL && kL && !OX && pL(!1)
        }), [iI, NL, kL, OX]);
        const NX = (0, AI.useCallback)((() => {
            ZL(!1), pL(!1)
          }), [ZL]),
          {
            IT: ZX,
            setWorld: jX,
            toggleWorld: QX
          } = function(II) {
            let {
              showAi: LI,
              showDocs: eI,
              showChat: XI,
              showConsole: aI,
              hideOtherRightPanels: KI
            } = II;
            const [SI, fI] = (0, AI.useState)("hidden"), GI = (0, AI.useRef)(null), uI = (0, AI.useCallback)((() => {
              GI.current = null, fI((II => "hidden" === II ? II : (0, lL.d)() ? "hidden" : "shown"))
            }), []);
            (0, AI.useEffect)((() => {
              (LI || eI) && uI()
            }), [LI, eI, uI]), (0, AI.useEffect)((() => {
              XI && uI()
            }), [XI, uI]), (0, AI.useEffect)((() => {
              aI && uI()
            }), [aI, uI]);
            const yI = "hidden" !== SI && (0, lL.d)();
            (0, AI.useLayoutEffect)((() => {
              if (yI) {
                const II = document.activeElement;
                II instanceof HTMLElement && II.closest(".cm-content") && (GI.current = II, II.blur())
              } else {
                var II;
                null === (II = GI.current) || void 0 === II || II.focus(), GI.current = null
              }
            }), [yI]);
            const TI = (0, AI.useCallback)((() => {
              "hidden" === SI ? (fI("shown"), (0, lL.d)() && KI()) : fI("hidden")
            }), [SI, KI]);
            return {
              IT: SI,
              setWorld: fI,
              toggleWorld: TI
            }
          }({
            showAi: NL,
            showDocs: vL,
            showChat: zL,
            showConsole: hX.shown,
            hideOtherRightPanels: NX
          }),
          iX = (0, AI.useCallback)((() => {
            jX("hidden")
          }), [jX]),
          VX = (0, AI.useCallback)((() => {
            dL(!1)
          }), []),
          EX = NL && null !== PL && kL,
          xX = (0, AI.useCallback)((() => {
            QL(null)
          }), []),
          [YX, rX] = (0, AI.useState)(null);
        (0, aI.i)("WorldCodeAiSelection", (II => {
          iI && (rX(II), ZL(!0), pL(!1))
        }));
        const RX = (0, AI.useCallback)((() => {
          rX(null)
        }), []);
        (0, AI.useEffect)((() => BA.h.subscribeErrors((II => {
          let {
            text: LI
          } = II;
          (RI || null !== gL.current) && (VL((II => [...II, LI].slice(-10))), xL((II => II + 1)), (0, NA.h)(LI))
        }))), [RI]), (0, AI.useEffect)((() => {
          if (!iI || !RI || !GA) return;
          let II = !1;
          return (async (LI, eI) => {
            const AI = await (null === (LI = yA.current) || void 0 === LI ? void 0 : LI.tryRestoreHandle());
            !II && AI && (fA(!0), null === (eI = yA.current) || void 0 === eI || eI.startWhenReady())
          })(), () => {
            II = !0
          }
        }), [iI, RI, GA]), (0, AI.useEffect)((() => {
          var II;
          iI || (null === (II = yA.current) || void 0 === II || II.stopContinuousSync(), cA(!1), ue.current && (ue.current = !1, (0, GI.c)()))
        }), [iI, cA]);
        const qX = (0, AI.useCallback)((async () => {
            if (GA && yA.current) try {
              if (!await yA.current.linkFolder()) return;
              fA(!0), await yA.current.startWhenReady()
            } catch (II) {
              console.error("[WorldCodeDirectorySync] Link failed", II), vA({
                message: yX("codeEditor:directorySyncError"),
                type: "warning"
              })
            }
          }), [GA, yX]),
          tX = (0, AI.useCallback)((async () => {
            yA.current && await yA.current.unlinkFolder()
          }), []),
          gX = (0, AI.useCallback)((() => {
            GA ? SA ? tX() : qX() : OI.NotificationProvider.showAlertPopup({
              title: "codeEditor:directorySyncUnsupported",
              subtitle: "codeEditor:directorySyncUnsupportedBody",
              confirmText: "general:ok",
              middleScreenPopupContainerClassName: YI.b
            })
          }), [GA, SA, qX, tX]),
          PX = {
            chat: zL && mL,
            console: hX.shown,
            worldView: "hidden" !== ZX,
            docs: vL,
            ai: EX
          },
          bX = de(nL.filter((II => PX[II]))),
          kX = II => bX.includes(II),
          oX = kX("worldView") && !(RI && null !== (0, jA.C)(DL)),
          Ia = II => PX[II] && !kX(II),
          La = (II, LI) => () => {
            Ia(II) ? tL(II) : LI()
          },
          ea = OX && Ia("docs") ? "docs" : MX && Ia("ai") && "ai";
        (0, AI.useEffect)((() => {
          ea && tL(ea)
        }), [ea]);
        const Aa = (0, NI.jsx)(KA, {
            shown: ZX,
            inView: oX,
            setShown: jX,
            canInsertCode: !!oL && !Ye,
            unlock: RI ? VA : EA
          }),
          Xa = (0, NI.jsx)(AI.Suspense, {
            fallback: (0, NI.jsx)("div", {
              className: "DocsPanel",
              children: (0, NI.jsx)(pI.e, {})
            }),
            children: (0, NI.jsx)(bA, {
              popOutDocs: fX,
              hideDocs: GX,
              tutorialEnabled: !!oL
            })
          }),
          aa = EX && (0, NI.jsx)(AI.Suspense, {
            fallback: (0, NI.jsx)("div", {
              className: "CodeEditorPanelLoading",
              children: (0, NI.jsx)(pI.e, {})
            }),
            children: (0, NI.jsx)(kA, {
              target: PL,
              chatKey: `${pe.gameNameWithVariation}/${pe.lobbyName}/aiHelper`,
              historyKey: `${pe.gameNameWithVariation}/${pe.lobbyName}/${PL.key}`,
              schematicId: We,
              files: PL.codeBlock ? mX : Ue,
              activePath: PL.codeBlock ? dA.b : Ee,
              canEdit: !!oL && (PL.codeBlock ? !!PI.current : !Ye),
              isLoaded: null !== we,
              errors: iL,
              errorCount: EL,
              applyFiles: PL.codeBlock ? CX : dX,
              submit: sX,
              testRun: WX,
              close: FX,
              goToLine: PL.codeBlock ? UX : vX,
              openWorldCode: PL.codeBlock ? nX : void 0,
              readWorldCode: PL.codeBlock ? wX : void 0,
              viewChunk: oA,
              viewGameState: IX,
              openTarget: oL ? DX : void 0,
              draft: jL,
              onDraftUsed: xX,
              selection: YX,
              onSelectionUsed: RX
            }, PL.key)
          }),
          Ka = RI && "hidden" !== ZX,
          Sa = {
            CodeEditorLight: uL,
            WorldShown: oX,
            WorldTouchControl: "touchControls" === FL
          },
          fa = (0, NI.jsxs)(NI.Fragment, {
            children: [(0, NI.jsx)(le.c, {
              tooltipInner: yX(Ie ? "codeEditor:exportTooltip" : "codeEditor:exportOwnerOnly"),
              delayShow: Ie ? void 0 : 0,
              hideTooltip: "exportButton" === Le,
              children: (0, NI.jsx)(ne.m, {
                tutorial: "welcome",
                step: "exportButton",
                text: yX("codeEditor:tutorialExport"),
                enabled: !!oL,
                children: (0, NI.jsx)(JI.k, {
                  className: "CodeEditorButton",
                  disabled: !Ie,
                  onClick: () => {
                    YA()
                  },
                  padDestructive: !0,
                  children: yX("codeEditor:exportWorld")
                })
              })
            }), Ie && Date.now() < Date.UTC(2027, 0, 1) && (0, NI.jsx)(Qe, {
              onExport: YA
            }), (0, NI.jsx)(FA, {
              IT: ZX,
              setWorld: jX,
              toggleWorld: QX,
              aiShown: EX,
              closeAi: FX
            })]
          }),
          Ga = oL && (0, NI.jsx)(le.c, {
            tooltipInner: yX("codeEditor:helpTooltip"),
            hideTooltip: "helpButton" === Le,
            children: (0, NI.jsx)(ne.m, {
              tutorial: "welcome",
              step: "helpButton",
              text: yX("codeEditor:tutorialHelpButton"),
              placement: "bottom",
              children: (0, NI.jsx)(JI.f, {
                className: "CodeEditorHelpButton",
                ariaLabel: yX("codeEditor:helpTooltip"),
                onClick: () => {
                  (0, De.f)("helpButton"), OI.NotificationProvider.showCustomPopup({
                    body: II => (0, NI.jsx)(Oe, {
                      close: II
                    }),
                    unlockPointerKey: "codeEditorTutorials",
                    middleScreenPopupContainerClassName: YI.b
                  })
                },
                children: (0, NI.jsx)("div", {
                  className: "CodeEditorHelpButtonInner",
                  children: (0, NI.jsx)(nI.d, {
                    name: "circle-question"
                  })
                })
              })
            })
          }),
          ua = (0, NI.jsxs)(NI.Fragment, {
            children: [(0, NI.jsx)(ne.e, {
              tutorial: "welcome",
              step: "codeBlockIntro",
              text: yX("codeEditor:tutorialCodeBlockIntro"),
              enabled: !!oL && !RI
            }), (0, NI.jsx)(ne.e, {
              tutorial: "welcome",
              step: "worldCodeIntro",
              text: (0, NI.jsxs)(NI.Fragment, {
                children: [(0, NI.jsx)("p", {
                  children: yX("codeEditor:tutorialWorldCodeWelcome")
                }), (0, NI.jsxs)("ul", {
                  className: "TutorialStepList",
                  children: [(0, NI.jsx)("li", {
                    children: yX("codeEditor:tutorialWorldCodeUseSetUp")
                  }), (0, NI.jsx)("li", {
                    children: yX("codeEditor:tutorialWorldCodeUseReact")
                  }), (0, NI.jsx)("li", {
                    children: yX("codeEditor:tutorialWorldCodeUseRun")
                  })]
                })]
              }),
              enabled: !!oL && RI
            }), (0, NI.jsx)(ZI, {
              peers: null !== (LI = null === we || void 0 === we ? void 0 : we.peers) && void 0 !== LI ? LI : []
            }), (0, NI.jsxs)("div", {
              className: dI()("CodeEditorMainArea", {
                WorldCovers: oX && "expanded" === ZX,
                WorldCoversWhenNarrow: oX && "shown" === ZX
              }),
              children: [(0, NI.jsxs)(Ce, {
                panels: {
                  chat: PX.chat && {
                    content: (0, NI.jsx)(re, {
                      inputRef: CL
                    }),
                    close: VX
                  },
                  console: PX.console && {
                    content: hX.render(),
                    close: hX.close
                  },
                  worldView: PX.worldView && {
                    content: Aa,
                    close: iX
                  },
                  docs: PX.docs && {
                    content: Xa,
                    close: OX ? void 0 : GX
                  },
                  ai: PX.ai && {
                    content: aa,
                    close: MX ? void 0 : FX
                  }
                },
                worldExpanded: "expanded" === ZX,
                children: [RI && (0, NI.jsx)(rI, {
                  schematics: Ze.assets,
                  onManageSchematic: II => {
                    oL && OI.NotificationProvider.showCustomPopup({
                      body: LI => (0, NI.jsx)(cL, {
                        initialPath: II,
                        onChanged: Ve,
                        onClose: LI
                      }),
                      unlockPointerKey: "worldCodeSchematics",
                      middleScreenPopupContainerClassName: YI.b
                    })
                  },
                  files: Ue,
                  activePath: Ee,
                  canEdit: !!oL,
                  directoryLinked: SA,
                  pluginNames: null !== zX && void 0 !== zX ? zX : XX,
                  activePluginName: Ye,
                  activePluginFile: te,
                  onSelect: wA,
                  onSelectPlugin: mA,
                  onToggleDirectorySync: gX,
                  onCreate: II => {
                    XA.current = II, SI.gameBridge.send("sendCodeCollab", {
                      rL: UI.e.CreateFile,
                      RL: (0, UI.C)({
                        kind: "lobby",
                        path: ke.current
                      }),
                      yy: II
                    })
                  },
                  onRename: (II, LI) => {
                    ke.current === II && (aA.current = {
                      fromPath: II,
                      toPath: LI
                    }, xe(LI)), SI.gameBridge.send("sendCodeCollab", {
                      rL: UI.e.RenameFile,
                      RL: (0, UI.C)({
                        kind: "lobby",
                        path: ke.current
                      }),
                      yy: II,
                      Ty: LI
                    })
                  },
                  onRenameFolder: (II, LI) => {
                    const [eI] = (0, sI.j)([ke.current], II, LI);
                    eI && (aA.current = {
                      fromPath: eI[0],
                      toPath: eI[1]
                    }, xe(eI[1])), SI.gameBridge.send("sendCodeCollab", {
                      rL: UI.e.RenameFolder,
                      RL: (0, UI.C)({
                        kind: "lobby",
                        path: ke.current
                      }),
                      yy: II,
                      Ty: LI
                    })
                  },
                  onDelete: CA
                }), (0, NI.jsx)(AI.Suspense, {
                  fallback: (0, NI.jsx)("div", {
                    className: "CodeEditorContent",
                    children: (0, NI.jsx)(pI.e, {})
                  }),
                  children: (0, NI.jsx)(PA, {
                    isLobbyCode: RI,
                    code: we ? we.doc : qI.current,
                    files: RI ? Ue : void 0,
                    activePath: RI ? Ee : void 0,
                    pluginName: Ye,
                    pluginFile: te,
                    pluginSource: Ye && te ? null === (eI = QI.e[Ye]) || void 0 === eI ? void 0 : eI.files[te] : void 0,
                    onChange: SX,
                    canEditCode: oL,
                    setTemporaryMessage: vA,
                    onEscape: rA,
                    showTooltips: aL,
                    lightMode: uL,
                    collabState: we,
                    setActiveDocReplacer: pX,
                    showAiHints: kL && TL,
                    canAiChangeCode: BX,
                    consoleStore: cX,
                    onRemoteDocChange: II => {
                      var LI;
                      (qI.current = II, RI) ? (se((LI => ({
                        ...LI,
                        [ke.current]: II
                      }))), null === (LI = yA.current) || void 0 === LI || LI.onDocTextChanged(ke.current, II)) : qL(II)
                    }
                  })
                })]
              }), (0, NI.jsx)("div", {
                className: dI()("CodeEditorMessage", {
                  CodeEditorMessageHidden: !XL.message,
                  CodeEditorMessageSuccess: "success" === XL.type
                }),
                children: XL.message && (0, NI.jsx)(HI.b, {
                  level: 2,
                  className: "CodeEditorMessageText",
                  children: XL.message
                })
              })]
            }), !RI && oL && PI.current && (0, NI.jsx)(BL, {
              length: RL.length
            }), RI && oL && !Ye && (0, NI.jsx)(BL, {
              length: null !== (zI = null === (MI = Ue[Ee]) || void 0 === MI ? void 0 : MI.length) && void 0 !== zI ? zI : 0,
              worldCodeOtherFilesLength: (0, sI.l)(Ue, Ee)
            }), (null === IA || void 0 === IA ? void 0 : IA.fallback) && (0, NI.jsx)(hL, {
              fallback: IA.fallback,
              onGoToLine: vX
            }), (0, NI.jsxs)("div", {
              className: "CodeEditorButtons",
              "data-pad-hint-bar-avoid": !0,
              children: [(0, NI.jsx)(le.c, {
                tooltipInner: yX(uL ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                placement: "top",
                children: (0, NI.jsx)(JI.f, {
                  className: "CodeEditorButton CodeEditorThemeButton",
                  ariaLabel: yX(uL ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                  onClick: () => {
                    yL(!uL)
                  },
                  children: (0, NI.jsx)(nI.d, {
                    name: uL ? "moon" : "sun-bright"
                  })
                })
              }), (0, NI.jsx)(le.c, {
                tooltipInner: yX(Ka ? "codeEditorWorld:submitCodeTooltip" : "codeEditor:submitCodeTooltip"),
                placement: "top",
                children: (0, NI.jsx)(JI.k, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    xA(Ka), Ka && tL("worldView")
                  },
                  padDefaultFocus: !0,
                  children: yX("codeEditor:submitCode")
                })
              }), (0, NI.jsxs)(DA, {
                forceOpen: ae,
                children: [(0, NI.jsx)(ne.m, {
                  tutorial: Ae,
                  step: vL ? "hideDocsButton" : "docsButton",
                  text: yX(vL ? "codeEditor:tutorialHideDocs" : "codeEditor:tutorialDocs"),
                  enabled: !!oL,
                  placement: "top",
                  waitForClick: !0,
                  onPrevious: vL && "welcome" === Ae ? GX : void 0,
                  children: (0, NI.jsx)(OA, {
                    id: "docs",
                    shown: kX("docs"),
                    toggle: La("docs", (() => {
                      (0, De.f)(vL ? "hideDocsButton" : "docsButton"), pL(!vL), ZL(!1)
                    }))
                  })
                }), mL && (0, NI.jsx)(OA, {
                  id: "chat",
                  shown: kX("chat"),
                  toggle: La("chat", (() => {
                    wL.current = !zL, dL(!zL)
                  }))
                }), cX && (0, NI.jsx)(OA, {
                  id: "console",
                  shown: kX("console"),
                  toggle: La("console", hX.toggle)
                }), (0, NI.jsx)(OA, {
                  id: "worldView",
                  className: "CodeEditorWorldEntry",
                  shown: oX,
                  toggle: La("worldView", QX)
                })]
              }), kL && (0, NI.jsx)(ne.m, {
                tutorial: Se,
                step: NL ? "hideAiHelperButton" : "aiHelperButton",
                text: yX(NL ? "codeEditorAiTutorial:hideAiHelperButton" : "welcome" === Se ? "codeEditorAiTutorial:welcomeAiHelperButton" : "codeEditorAiTutorial:aiHelperButton"),
                enabled: !!oL,
                placement: "top",
                waitForClick: !0,
                onPrevious: NL && "welcome" === Se ? uX : void 0,
                children: (0, NI.jsx)(HX, {
                  className: "CodeEditorButton",
                  onClick: La("ai", (() => {
                    (0, De.f)(NL ? "hideAiHelperButton" : "aiHelperButton"), ZL(!NL), pL(!1)
                  })),
                  children: NL && !Ia("ai") ? "Hide AI Helper" : TX ? "Fix error with AI" : "AI Helper"
                })
              }), (0, NI.jsx)(le.c, {
                tooltipInner: yX("codeEditor:formatCodeTooltip"),
                placement: "top",
                children: (0, NI.jsx)(JI.f, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    XI.i.zy("FormatCode")
                  },
                  children: yX("codeEditor:formatCode")
                })
              }), (0, NI.jsx)(le.c, {
                tooltipInner: yX("codeEditor:copyCodeTooltip"),
                placement: "top",
                children: (0, NI.jsx)(JI.f, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    navigator.clipboard.writeText(qI.current).then((() => {
                      vA({
                        message: "Successfully copied code to clipboard",
                        type: "success"
                      })
                    })).catch((() => {
                      vA({
                        message: "Failed to copy code to clipboard",
                        type: "warning"
                      })
                    }))
                  },
                  children: yX("codeEditor:copyCode")
                })
              }), (0, NI.jsx)(le.c, {
                tooltipInner: yX(aL ? "codeEditor:hideTooltipsTooltip" : "codeEditor:showTooltipsTooltip"),
                placement: "top",
                children: (0, NI.jsx)(JI.f, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    SL(!aL)
                  },
                  children: yX(aL ? "codeEditor:hideTooltips" : "codeEditor:showTooltips")
                })
              }), !RI && (0, NI.jsx)(le.c, {
                tooltipInner: yX("codeEditor:worldCodeTooltip"),
                placement: "top",
                hideTooltip: "worldCodeButton" === Le,
                children: (0, NI.jsx)(ne.m, {
                  tutorial: "welcome",
                  step: "worldCodeButton",
                  text: yX("codeEditor:tutorialWorldCodeButton"),
                  enabled: !!oL,
                  placement: "top",
                  waitForClick: !0,
                  children: (0, NI.jsx)(JI.z, {
                    className: "CodeEditorButton",
                    onClick: () => {
                      "worldCodeButton" === Le && ((0, De.f)("worldCodeButton"), Ge.current = !0), XI.i.zy("EditLobbyCode", {
                        pos: tI
                      })
                    },
                    children: yX("codeEditor:worldCode")
                  })
                })
              }), (RI || LA || kL) && (0, NI.jsx)(le.c, {
                tooltipInner: yX("codeEditor:moreOptionsTooltip"),
                placement: "top",
                children: (0, NI.jsx)(JI.f, {
                  className: "CodeEditorButton CodeEditorMoreButton",
                  onClick: () => {
                    Je(!0)
                  },
                  children: (0, NI.jsx)(nI.d, {
                    name: "ellipsis"
                  })
                })
              })]
            }), ce && (0, NI.jsx)(DI.d, {
              middleScreenPopupContainerClassName: "CodeEditorMoreOptionsPopup",
              close: () => {
                Je(!1)
              },
              body: (0, NI.jsx)(Fe, {
                engine: LA,
                onSetEngine: KX,
                aiHints: kL ? {
                  shown: TL,
                  setShown: HL
                } : null,
                isWorldCode: RI,
                variation: ze ? {
                  name: Te,
                  setName: He,
                  reload: tA
                } : null
              })
            })]
          });
        return RI ? iI && (0, NI.jsxs)(QA.b, {
          className: dI()("CodeEditorBg", Sa),
          bleed: !0,
          "data-taps-while-playing": "",
          children: [(0, NI.jsx)(iA.f, {
            children: (0, NI.jsxs)("div", {
              className: "CodeEditorBarControls",
              children: [fa, Ga]
            })
          }), ua]
        }) : (0, NI.jsxs)(vI.b, {
          className: dI()("CodeEditorBg", Sa),
          close: lA,
          escDoesExit: !1,
          show: iI,
          togglePointerLock: !1,
          tapsWhilePlaying: !0,
          globallyUniqueKey: "CodeBlockEditor",
          children: [(0, NI.jsx)("div", {
            className: "CodeEditorTitle",
            children: "Code Block"
          }), (0, NI.jsxs)("div", {
            className: "CodeEditorTopBar",
            children: [(0, NI.jsx)("div", {
              className: "CodeEditorTopLeft",
              children: fa
            }), (0, NI.jsxs)("div", {
              className: "CodeEditorTopRight",
              children: [Ga, (0, NI.jsx)(le.c, {
                tooltipInner: yX("codeEditor:closeTooltip"),
                children: (0, NI.jsx)("div", {
                  className: "CodeEditorCloseButtonClickZone",
                  onClick: () => {
                    lA()
                  },
                  children: (0, NI.jsx)(JI.i, {
                    className: "CodeEditorCloseButton"
                  })
                })
              })]
            })]
          }), ua]
        })
      }))
  },
  42587: (II, LI, eI) => {
    eI.d(LI, {
      b: () => yI,
      d: () => uI
    });
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(1853),
      SI = eI(1336);
    const fI = 200,
      GI = 160;

    function uI() {
      return window.matchMedia("(max-width: 900px)").matches
    }

    function yI(II) {
      let {
        side: LI,
        defaultSize: eI,
        covers: XI,
        onClose: uI,
        className: yI,
        children: TI
      } = II;
      const HI = (0, AI.useRef)(null),
        [vI, cI] = (0, AI.useState)(null),
        [JI, BI] = (0, AI.useState)(eI);
      JI !== eI && (BI(eI), cI(null));
      const hI = (0, AI.useRef)(null),
        pI = "top" === LI || "bottom" === LI,
        zI = II => pI ? II.clientY : II.clientX,
        dI = () => {
          hI.current = null
        };
      return (0, SI.jsxs)("div", {
        ref: HI,
        className: aI()("ResizableSidePanel", LI && `ResizableSidePanel-${LI}`, yI, {
          Covers: "always" === XI,
          CoversWhenNarrow: "narrow" === XI,
          Dragged: null !== vI
        }),
        style: {
          [pI ? "height" : "width"]: null !== vI && void 0 !== vI ? vI : eI
        },
        children: [TI, LI && (0, SI.jsx)("div", {
          className: "ResizableSidePanelHandle",
          role: "separator",
          "aria-orientation": pI ? "horizontal" : "vertical",
          onPointerDown: II => {
            if (0 !== II.button) return;
            II.preventDefault();
            const LI = HI.current,
              eI = Array.from(LI.parentElement.children).reduce(((II, eI) => {
                const AI = getComputedStyle(eI);
                if (eI === LI || "0" === AI.flexGrow) return II;
                const XI = pI ? AI.minHeight : AI.minWidth,
                  aI = parseFloat(XI);
                "auto" === XI || XI.endsWith("px") || console.warn(`ResizableSidePanel: a neighbour's minimum ${XI} isn't a length, so it may be squeezed`);
                const KI = Math.max(GI, aI || 0);
                return II + Math.max(0, (II => pI ? II.clientHeight : II.clientWidth)(eI) - KI)
              }), 0),
              AI = pI ? LI.offsetHeight : LI.offsetWidth,
              XI = Math.min(fI, AI),
              aI = Math.max(XI, AI + eI);
            hI.current = {
              start: zI(II),
              startSize: AI,
              minSize: XI,
              maxSize: aI
            }, II.currentTarget.setPointerCapture(II.pointerId)
          },
          onPointerMove: II => {
            const eI = hI.current;
            if (!eI) return;
            const AI = "right" === LI || "bottom" === LI ? eI.start - zI(II) : zI(II) - eI.start;
            cI(Math.min(eI.maxSize, Math.max(eI.minSize, eI.startSize + AI)))
          },
          onPointerUp: dI,
          onPointerCancel: dI,
          onLostPointerCapture: dI
        }), uI && (0, SI.jsx)(KI.i, {
          className: "ResizableSidePanelClose",
          onClick: uI
        })]
      })
    }
  },
  42596: (II, LI, eI) => {
    eI.d(LI, {
      d: () => XI
    });
    var AI = eI(42514);

    function XI(II, LI) {
      var eI;
      const AI = aI(II, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]),
        XI = null === (eI = /^([\w$.]+) (?:needs|couldn't|didn't|isn't a function)/.exec(AI)) || void 0 === eI ? void 0 : eI[1],
        KI = XI && void 0 !== LI ? function(II, LI) {
          const eI = LI.replace(/[$.]/g, "\\$&"),
            AI = new RegExp(`(^|[^\\w$.])${eI}\\s*\\(`),
            XI = II.split("\n").flatMap(((II, LI) => AI.test(II) ? [LI + 1] : []));
          return 1 === XI.length ? XI[0] : void 0
        }(LI, XI) : void 0;
      return KI ? {
        text: aI(II, !1),
        line: KI
      } : {
        text: AI
      }
    }

    function aI(II, LI) {
      const eI = II.replace(AI.m, ""),
        [XI, ...aI] = eI.split("\n"),
        {
          when: KI,
          rest: SI
        } = function(II) {
          const LI = /^Error in world code init:\s*/.exec(II);
          if (LI) return {
            when: "when your world started",
            rest: II.slice(LI[0].length)
          };
          const eI = /^World code (?:error|could not start):\s*/.exec(II);
          if (eI) return {
            when: "",
            rest: II.slice(eI[0].length)
          };
          const AI = /^World code (\w+):\s*/.exec(II);
          return AI ? {
            when: `in ${AI[1]}`,
            rest: II.slice(AI[0].length)
          } : {
            when: "",
            rest: II
          }
        }(XI.trim()),
        fI = KI && LI ? ` ${KI}` : "",
        GI = /(?:ApiError:\s*)?(\w+) didn't work/.exec(SI);
      if (GI) {
        var uI, yI, TI, HI, vI;
        const II = /^Invalid argument #(\d+)(?:\s*\(([^)]*)\))?:?\s*(.*)$/.exec(null !== (uI = null === (yI = aI[0]) || void 0 === yI ? void 0 : yI.trim()) && void 0 !== uI ? uI : ""),
          LI = null === (TI = /^Expected(?: type)?:?\s*(.*)$/.exec(null !== (HI = null === (vI = aI[1]) || void 0 === vI ? void 0 : vI.trim()) && void 0 !== HI ? HI : "")) || void 0 === TI ? void 0 : TI[1],
          eI = LI ? function(II) {
            const LI = II.split(/\s+or\s+/)[0].trim();
            return /^(a|an|the)\s/i.test(LI) || !/^[a-z]/i.test(LI) ? LI : `${/^[aeiou]/i.test(LI)?"an":"a"} ${LI}`
          }(LI) : void 0;
        return eI && null !== II && void 0 !== II && II[3] ? `api.${GI[1]} needs ${eI}, but it got ${II[3]}${fI}.` : II ? `api.${GI[1]} couldn't use its ${cI=Number(II[1]),1===cI?"first":2===cI?"second":3===cI?"third":4===cI?"fourth":`#${cI}`} argument${fI}.${eI?` It needs ${eI}.`:""}` : `api.${GI[1]} didn't work${fI}.`
      }
      var cI;
      const JI = /TypeError:\s*(?:(.+?) is )?not a function/.exec(SI);
      if (JI) return JI[1] ? `${JI[1]} isn't a function${fI}. Check its name is spelt exactly right.` : `Your code called something that isn't a function${fI}. Check each name it calls is spelt exactly right.`;
      const BI = /ReferenceError:\s*'?([^'\s]+)'? is not defined/.exec(SI);
      if (BI) return `${BI[1]} isn't defined${fI}. Check the spelling, or create it before using it.`;
      const hI = /TypeError:\s*[Cc]annot read propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(reading '([^']+)'\))?/.exec(SI);
      if (hI) {
        var pI;
        const II = null !== (pI = hI[1]) && void 0 !== pI ? pI : hI[3];
        return `Your code tried to read${II?` .${II}`:" something"} from ${hI[2]}${fI}: a value it expected wasn't there.`
      }
      const zI = /TypeError:\s*[Cc]annot set propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(setting '([^']+)'\))?/.exec(SI);
      if (zI) {
        var dI;
        const II = null !== (dI = zI[1]) && void 0 !== dI ? dI : zI[3];
        return `Your code tried to set ${II?`.${II}`:"something"} on ${zI[2]}${fI}: a value it expected wasn't there.`
      }
      const CI = /TypeError:\s*[Cc]annot create property '([^']+)' on (number|string|boolean|bigint) '(.*)'/.exec(SI);
      if (CI) {
        const [, II, LI, eI] = CI, {
          thing: AI,
          kind: XI
        } = function(II, LI) {
          return "string" === II ? {
            thing: `the text "${LI}"`,
            kind: "text"
          } : "boolean" === II ? {
            thing: `the value ${LI}`,
            kind: "true or false"
          } : {
            thing: `the number ${LI}`,
            kind: "a number"
          }
        }(LI, eI);
        return `Your code tried to give ${AI} a .${II}${fI}, but ${XI} can't hold anything.`
      }
      return /RangeError:\s*Maximum call stack size exceeded|InternalError:\s*stack overflow/.test(SI) ? `A function kept calling itself and never stopped${fI}.` : `Your code hit an error${fI}: ${SI.replace(/^\w*Error:\s*/,"")}`
    }
  },
  42560: (II, LI, eI) => {
    eI.d(LI, {
      c: () => fI,
      e: () => SI,
      h: () => KI
    });
    var AI = eI(42565),
      XI = eI(42573),
      aI = eI(1336);
    const KI = new AI.b("aiHelperMistralSafetyCheck"),
      SI = new XI.b((() => {
        KI.set(!0)
      }), {
        title: "aiHelperSafetyCheck:title",
        confirmText: "aiHelperSafetyCheck:turnOn",
        notice: async () => {
          const {
            WorldCodeAiMistralNotice: II
          } = await eI.e(192).then((() => eI(10030)));
          return (0, aI.jsx)(II, {})
        },
        optOut: {
          cancelText: "aiHelperSafetyCheck:noThanks",
          decline: () => {
            KI.set(!1)
          }
        }
      });
    async function fI() {
      return null !== await KI.refresh() ? KI.get() : null === KI.getPlayer() ? (console.warn("AI Helper: the safety check was asked about while no login was settled"), null) : (await SI.ask(), KI.get())
    }
  },
  42573: (II, LI, eI) => {
    eI.d(LI, {
      b: () => XI
    });
    var AI = eI(42539);
    class XI {
      constructor(II, LI) {
        this.accept = II, this.popup = LI, this.isAsking = !1, this.closePopup = null
      }
      async ask() {
        if (this.isAsking) return !1;
        this.isAsking = !0;
        try {
          var II, LI;
          const [{
            NotificationProvider: aI
          }, KI] = await Promise.all([Promise.resolve().then((() => eI(1736))), this.popup.notice()]), SI = aI.showPromptPopup({
            title: this.popup.title,
            subtitle: KI,
            confirmText: this.popup.confirmText,
            cancelText: null !== (II = null === (LI = this.popup.optOut) || void 0 === LI ? void 0 : LI.cancelText) && void 0 !== II ? II : "general:cancel",
            tone: void 0 === this.popup.optOut ? "default" : "neutral",
            disablePressBackgroundToClose: void 0 !== this.popup.optOut,
            middleScreenPopupContainerClassName: AI.b
          });
          this.closePopup = SI.tearDownNotification;
          const fI = await SI.getResult();
          if (!0 === fI) this.accept();
          else if (!1 === fI) {
            var XI;
            null === (XI = this.popup.optOut) || void 0 === XI || XI.decline()
          }
          return !0 === fI
        } finally {
          this.isAsking = !1, this.closePopup = null
        }
      }
      close() {
        return !!this.closePopup && (this.closePopup(), !0)
      }
    }
  },
  42625: (II, LI, eI) => {
    eI.d(LI, {
      d: () => XI,
      h: () => AI
    });
    const AI = {
      key: "worldCode",
      label: "World Code",
      codeBlock: !1
    };

    function XI(II, LI, eI) {
      return {
        key: II,
        label: `Code block at ${LI.join(", ")}`,
        codeBlock: !0,
        pos: LI,
        canChangePos: eI
      }
    }
  },
  42623: (II, LI, eI) => {
    eI.d(LI, {
      b: () => AI,
      d: () => aI,
      h: () => KI,
      k: () => XI
    });
    const AI = "code block",
      XI = "World Code/";

    function aI(II) {
      return II.trim().toLowerCase().startsWith(XI.toLowerCase())
    }

    function KI(II) {
      return II.trim().slice(XI.length).replace(/^\.?\//, "")
    }
  },
  42565: (II, LI, eI) => {
    eI.d(LI, {
      b: () => fI,
      d: () => uI
    });
    var AI = eI(73),
      XI = eI(29),
      aI = eI(42);
    let KI = null;
    async function SI() {
      var II, LI;
      return KI ??= Promise.resolve().then((() => eI(1374))).then((II => II.userContextManager)), null !== (II = null === (LI = (await KI).peekCurrentUserContextOwner()) || void 0 === LI ? void 0 : LI.whamm) && void 0 !== II ? II : null
    }
    class fI {
      constructor(II) {
        this.storageKey = II, this.player = null, this.accountChanges = 0, this.unsaved = new Map, this.listeners = new Set, this.listening = !1, this.subscribe = II => (this.listen(), this.listeners.add(II), () => {
          this.listeners.delete(II)
        })
      }
      get() {
        var II, LI;
        return null === this.player ? null : null !== (II = null !== (LI = this.unsaved.get(this.player)) && void 0 !== LI ? LI : this.readAnswers()[this.player]) && void 0 !== II ? II : null
      }
      getPlayer() {
        return this.player
      }
      async refresh() {
        this.listen();
        const II = this.accountChanges,
          LI = await SI().catch((II => (console.error(`AI Helper: couldn't look up the player for ${this.storageKey}`, II), null)));
        return null !== LI && LI !== this.player && II === this.accountChanges && (this.player = LI, this.notify()), this.get()
      }
      set(II) {
        null !== this.player ? (aI.g.setItem(this.storageKey, {
          ...this.readAnswers(),
          [this.player]: II
        }) ? this.unsaved.delete(this.player) : this.unsaved.set(this.player, II), this.notify()) : console.warn(`AI Helper: ${this.storageKey} answered before the player was known`)
      }
      readAnswers() {
        const II = aI.g.getItem(this.storageKey);
        return null !== II && "object" === typeof II ? II : {}
      }
      listen() {
        this.listening || (this.listening = !0, window.addEventListener("storage", (() => {
          this.notify()
        })), XI.i.subscribe("userContextUpdated", (() => {
          this.accountChanges++, null !== this.player && (this.player = null, this.notify()), this.refresh()
        })))
      }
      notify() {
        for (const II of this.listeners) II()
      }
    }

    function GI(II) {
      return {
        answer: II.get(),
        hasPlayer: null !== II.getPlayer()
      }
    }

    function uI(II) {
      const [LI, eI] = (0, AI.useState)((() => GI(II)));
      return (0, AI.useEffect)((() => {
        const LI = II.subscribe((() => {
          eI(GI(II))
        }));
        return II.refresh(), LI
      }), [II]), LI
    }
  },
  42577: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI,
      c: () => GI,
      g: () => uI,
      i: () => vI,
      m: () => yI,
      o: () => fI,
      p: () => TI,
      q: () => HI,
      r: () => cI
    });
    var AI = eI(73),
      XI = eI(42),
      aI = eI(121);
    class KI {
      constructor(II, LI, eI) {
        let AI = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this.storageKey = II, this.defaultValue = LI, this.parse = eI, this.canChange = AI, this.value = null, this.listeners = new Set, this.get = () => {
          if (!this.canChange) return this.defaultValue;
          var II;
          null === this.value && (this.value = null !== (II = this.parse(XI.g.getItem(this.storageKey))) && void 0 !== II ? II : this.defaultValue);
          return this.value
        }, this.set = II => {
          this.value = II, XI.g.setItem(this.storageKey, II);
          for (const LI of this.listeners) LI(II)
        }
      }
      subscribe(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
    }

    function SI(II) {
      return "boolean" === typeof II ? II : null
    }
    const fI = new KI("codeEditorLightMode", !1, SI),
      GI = new KI("codeEditorAiHints", !0, SI),
      uI = new KI("codeEditorAiKeySafetyCheck", !0, SI, aI.featureFlags.isOwnTopLevelSite),
      yI = new KI("codeEditorErrorNotes", !0, SI),
      TI = new KI("codeEditorLogNotes", !1, SI),
      HI = new KI("codeEditorWhatRan", !1, SI),
      vI = new KI("codeEditorConsoleShown", !0, SI);

    function cI(II) {
      const [LI, eI] = (0, AI.useState)(II.get);
      return (0, AI.useEffect)((() => {
        const LI = II.subscribe(eI);
        return eI(II.get()), LI
      }), [II]), [LI, II.set]
    }
  },
  42539: (II, LI, eI) => {
    eI.d(LI, {
      b: () => AI
    });
    const AI = "CodeEditorPopup"
  },
  42581: (II, LI, eI) => {
    eI.d(LI, {
      e: () => GI,
      i: () => fI
    });
    var AI = eI(1736),
      XI = eI(42560),
      aI = eI(42577),
      KI = eI(42539);

    function SI(II, LI, eI) {
      II ? eI(!0) : AI.NotificationProvider.showPromptPopup({
        title: LI,
        confirmText: "general:yes",
        tone: "destructive",
        cancelText: "general:no",
        middleScreenPopupContainerClassName: KI.b
      }).getResult().then((II => {
        !0 === II && eI(!1)
      }))
    }

    function fI(II) {
      SI(II, "aiHelperSafetyCheck:offWarning", (II => {
        XI.h.set(II)
      }))
    }

    function GI(II) {
      SI(II, "codeEditorAiKeySafetyCheck:offWarning", aI.g.set)
    }
  },
  42598: (II, LI, eI) => {
    eI.d(LI, {
      d: () => XI,
      g: () => aI,
      k: () => KI
    });
    var AI = eI(42514);

    function XI(II, LI) {
      return "errors" === LI ? (0, AI.q)(II.kind) : "logs" !== LI || ("log" === II.kind || "result" === II.kind)
    }

    function aI(II) {
      return "pending" === II.verdict
    }

    function KI(II) {
      return II.findLast((II => !aI(II)))
    }
  },
  42610: (II, LI, eI) => {
    eI.d(LI, {
      e: () => aI
    });
    var AI = eI(42514);

    function XI(II) {
      var LI;
      let {
        kind: eI,
        text: AI,
        callback: XI,
        codeBlock: aI,
        location: KI
      } = II;
      return JSON.stringify([eI, null !== XI && void 0 !== XI ? XI : null, null !== aI && void 0 !== aI ? aI : null, KI ? [KI.path, KI.line, null !== (LI = KI.column) && void 0 !== LI ? LI : null] : null, AI])
    }
    class aI {
      constructor() {
        this.nextEntryId = 1, this.outputRunEntryIds = new Map
      }
      forgetRepeats() {
        this.outputRunEntryIds.clear()
      }
      add(II, LI, eI, aI, KI, SI) {
        var fI, GI;
        const uI = function(II, LI) {
            return "log" === II ? LI.replace(/^Log: /, "") : "error" === II ? LI.replace(AI.m, "") : LI
          }(eI.kind, aI),
          yI = null !== (fI = eI.repeats) && void 0 !== fI ? fI : 1,
          TI = null === (GI = eI.codeBlock) || void 0 === GI ? void 0 : GI.pos,
          HI = XI({
            kind: eI.kind,
            text: uI,
            callback: eI.callback,
            codeBlock: TI,
            location: eI.location
          }),
          vI = this.outputRunEntryIds.get(HI),
          cI = void 0 === vI ? -1 : II.findIndex((II => II.id === vI));
        if (-1 !== cI) {
          const eI = {
            ...II[cI],
            count: II[cI].count + yI,
            lastAt: SI
          };
          return {
            entries: [...II.slice(0, cI), eI, ...II.slice(cI + 1)],
            runs: LI
          }
        }
        const JI = {
          id: this.nextEntryId++,
          kind: eI.kind,
          text: uI,
          ...void 0 !== eI.callback ? {
            callback: eI.callback
          } : {},
          ...TI ? {
            codeBlock: TI
          } : {},
          ...eI.location ? {
            location: eI.location
          } : {},
          count: yI,
          lastAt: SI,
          runId: KI
        };
        if (this.outputRunEntryIds.set(HI, JI.id), II.length < 500) return {
          entries: [...II, JI],
          runs: LI
        };
        const BI = [...II, JI],
          hI = BI.findIndex((II => {
            let {
              kind: LI
            } = II;
            return !(0, AI.q)(LI)
          })),
          pI = -1 === hI ? 0 : hI,
          zI = BI[pI],
          dI = [...BI.slice(0, pI), ...BI.slice(pI + 1)],
          CI = XI(zI);
        return this.outputRunEntryIds.get(CI) === zI.id && this.outputRunEntryIds.delete(CI), {
          entries: dI,
          runs: LI.filter((II => II.id >= dI[0].runId))
        }
      }
    }
  },
  42604: (II, LI, eI) => {
    eI.d(LI, {
      d: () => GI,
      h: () => uI
    });
    var AI = eI(42514),
      XI = eI(5506),
      aI = eI(42139),
      KI = eI(42610),
      SI = eI(42598),
      fI = eI(42617);
    const GI = 2e4;
    const uI = new class {
      constructor(II) {
        this.deps = II, this.state = {
          entries: [],
          runs: [],
          activity: null
        }, this.listeners = new Set, this.errorListeners = new Set, this.stopListening = [], this.nextRunId = 1, this.entryMerger = new KI.e, this.outputLoad = null, this.lateRunId = null, this.leaveArmed = !1, this.getState = () => this.state, this.subscribe = II => (this.listeners.add(II), this.listen(), () => {
          this.listeners.delete(II), this.stopIfUnheard()
        }), this.subscribeErrors = II => (this.errorListeners.add(II), this.listen(), () => {
          this.errorListeners.delete(II), this.stopIfUnheard()
        })
      }
      startRun() {
        this.addRun("pending", !0), this.deps.setTimeout((() => {
          this.settleUnansweredRuns()
        }), GI)
      }
      clear() {
        var II, LI;
        this.entryMerger.forgetRepeats();
        const eI = null !== (II = null === (LI = (0, SI.k)(this.state.runs)) || void 0 === LI ? void 0 : LI.id) && void 0 !== II ? II : 0,
          AI = this.state.runs.filter((II => II.id >= eI));
        this.setState({
          ...this.state,
          entries: [],
          runs: AI
        })
      }
      listen() {
        this.stopListening.length > 0 || (this.stopListening = [this.deps.source.subscribeChat((II => {
          this.addLine(II)
        })), this.deps.source.subscribeActivity((II => {
          this.addActivity(II)
        }))])
      }
      stopIfUnheard() {
        if (!(this.listeners.size > 0 || this.errorListeners.size > 0)) {
          for (const II of this.stopListening) II();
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
      withoutEmptyRuns(II) {
        const LI = (0, SI.k)(this.state.runs),
          eI = new Set(this.state.entries.map((II => II.runId)));
        return II.filter((II => (0, SI.g)(II) || II === LI || eI.has(II.id)))
      }
      addRun(II, LI) {
        this.armLeave();
        const eI = "pending" === II,
          AI = this.withoutEmptyRuns(this.state.runs),
          XI = AI.findIndex(SI.g),
          aI = eI || -1 === XI ? AI.length : XI,
          KI = aI === AI.length ? this.nextRunId : AI[aI].id;
        this.nextRunId++;
        const fI = {
            id: KI,
            startedAt: this.deps.now(),
            verdict: II,
            callbacks: [],
            mine: LI
          },
          GI = AI.slice(aI).map((II => ({
            ...II,
            id: II.id + 1
          }))),
          uI = [...AI.slice(0, aI), fI, ...GI];
        return eI ? this.setState({
          ...this.state,
          runs: uI
        }) : this.beginOutputRun(uI, II), KI
      }
      beginOutputRun(II, LI) {
        this.entryMerger.forgetRepeats(), this.setState({
          ...this.state,
          runs: II,
          activity: "notStarted" === LI ? this.state.activity : null
        })
      }
      updateRun(II, LI) {
        const eI = this.state.runs.map((eI => eI.id === II ? {
          ...eI,
          ...LI
        } : eI));
        this.setState({
          ...this.state,
          runs: eI
        })
      }
      answerRun(II) {
        var LI, eI, AI;
        const XI = this.state.runs.at(-1),
          aI = (null === XI || void 0 === XI ? void 0 : XI.id) === this.lateRunId && "unchanged" === XI.verdict && this.deps.now() - XI.startedAt < 6e4,
          KI = null !== (LI = this.state.runs.findLast(SI.g)) && void 0 !== LI ? LI : aI ? XI : void 0;
        if (!KI) return null;
        this.lateRunId = null;
        const fI = null !== (eI = null === (AI = (0, SI.k)(this.state.runs)) || void 0 === AI ? void 0 : AI.callbacks) && void 0 !== eI ? eI : [];
        return this.beginOutputRun(this.state.runs.map((LI => LI === KI ? {
          ...LI,
          verdict: II,
          callbacks: []
        } : (0, SI.g)(LI) ? {
          ...LI,
          verdict: "unchanged",
          callbacks: fI
        } : LI)), II), KI.id
      }
      settleUnansweredRuns() {
        var II, LI;
        const eI = this.deps.now(),
          AI = this.state.runs.filter((II => (0, SI.g)(II) && eI - II.startedAt >= GI));
        if (0 === AI.length) {
          const II = this.state.runs.find(SI.g);
          return void(II && this.deps.setTimeout((() => {
            this.settleUnansweredRuns()
          }), II.startedAt + GI - eI))
        }
        const XI = null !== (II = null === (LI = (0, SI.k)(this.state.runs)) || void 0 === LI ? void 0 : LI.callbacks) && void 0 !== II ? II : [];
        this.entryMerger.forgetRepeats(), this.lateRunId = AI[AI.length - 1].id;
        const aI = this.state.runs.map((II => AI.includes(II) ? {
          ...II,
          verdict: "unchanged",
          callbacks: XI
        } : II));
        this.setState({
          ...this.state,
          runs: aI
        })
      }
      followLoad(II, LI) {
        var eI;
        const AI = this.outputLoad;
        if (null !== AI && II <= AI.load && (null !== AI.runId || !LI)) return this.outputLoad = {
          ...AI,
          started: AI.started || LI
        }, this.outputLoad;
        const XI = null === AI && !LI && !this.state.runs.some(SI.g) ? null : null !== (eI = this.answerRun("running")) && void 0 !== eI ? eI : this.addRun("running", !1);
        return this.outputLoad = {
          load: II,
          runId: XI,
          started: LI
        }, this.outputLoad
      }
      addLine(II) {
        var LI;
        let {
          content: eI,
          worldCodeOutput: aI
        } = II;
        if (!aI) return;
        this.armLeave();
        const KI = void 0 === aI.load ? null : this.followLoad(aI.load, "started" === aI.kind);
        if ("started" === aI.kind) {
          var fI;
          if (KI && null !== KI.runId) this.updateRun(KI.runId, {
            verdict: "running",
            callbacks: null !== (fI = aI.callbacks) && void 0 !== fI ? fI : [],
            mine: !0 === aI.submittedByYou
          });
          return
        }
        const GI = "notStarted" === aI.kind || "error" === aI.kind && aI.callback === AI.k;
        KI && null !== KI.runId && GI && !KI.started ? this.updateRun(KI.runId, {
          verdict: "failed",
          callbacks: []
        }) : "notStarted" !== aI.kind || null !== (null === KI || void 0 === KI ? void 0 : KI.runId) && (KI || null !== this.answerRun("notStarted")) || this.addRun("notStarted", !1);
        const uI = (0, XI.i)(eI),
          yI = (0, SI.k)(this.state.runs),
          TI = null !== (LI = null === yI || void 0 === yI ? void 0 : yI.id) && void 0 !== LI ? LI : 0,
          HI = (0, AI.q)(aI.kind),
          {
            entries: vI,
            runs: cI
          } = this.entryMerger.add(this.state.entries, this.state.runs, aI, uI, TI, this.deps.now());
        if (this.setState({
            ...this.state,
            entries: vI,
            runs: cI
          }), HI) {
          var JI;
          const II = {
            text: uI,
            runId: TI,
            mine: null !== (JI = null === yI || void 0 === yI ? void 0 : yI.mine) && void 0 !== JI && JI
          };
          for (const LI of this.errorListeners) LI(II)
        }
      }
      addActivity(II) {
        let {
          load: LI,
          windowMs: eI,
          callbacks: AI
        } = II;
        if (this.armLeave(), this.followLoad(LI, !1).load !== LI) return;
        const XI = this.deps.now(),
          aI = {
            windowMs: eI,
            callbacks: AI.map((II => {
              let {
                callback: LI,
                runs: eI,
                recentRuns: AI,
                errors: aI,
                ms: KI,
                lastRanMsAgo: SI
              } = II;
              return {
                callback: LI,
                runs: eI,
                recentRuns: AI,
                errors: aI,
                ms: KI,
                lastRanAt: null === SI ? null : XI - SI
              }
            })).sort(((II, LI) => II.callback.localeCompare(LI.callback)))
          };
        this.setState({
          ...this.state,
          activity: aI
        })
      }
      setState(II) {
        this.state = II;
        for (const LI of this.listeners) LI()
      }
    }({
      source: new fI.c,
      onNextLeave: aI.b,
      now: Date.now,
      setTimeout: (II, LI) => {
        window.setTimeout(II, LI)
      }
    })
  },
  42617: (II, LI, eI) => {
    eI.d(LI, {
      c: () => XI
    });
    var AI = eI(29);
    class XI {
      subscribeChat(II) {
        return (0, AI.j)("chat", II)
      }
      subscribeActivity(II) {
        return (0, AI.j)("worldCodeCallbackActivity", II)
      }
      subscribeRuns(II) {
        return (0, AI.j)("codeBlockRun", II)
      }
    }
  },
  42551: (II, LI, eI) => {
    eI.d(LI, {
      B: () => OI,
      E: () => mI,
      I: () => UI,
      K: () => DI,
      d: () => vI,
      e: () => fI,
      f: () => cI,
      g: () => WI,
      i: () => SI,
      l: () => uI,
      o: () => HI,
      r: () => JI,
      s: () => zI,
      t: () => FI,
      w: () => sI,
      y: () => TI
    });
    var AI = eI(4122),
      XI = eI(42548);
    const aI = "bloxd-world-code-directory-sync",
      KI = "handles",
      SI = "[INVALID SCHEMATIC PLACEHOLDER]";

    function fI(II, LI) {
      return `${II}::${LI}`
    }
    const GI = new Set(["node_modules", ".git"]);

    function uI() {
      return "undefined" !== typeof window && "function" === typeof window.showDirectoryPicker
    }

    function yI() {
      return new Promise(((II, LI) => {
        const eI = indexedDB.open(aI, 1);
        eI.onupgradeneeded = () => {
          const II = eI.result;
          II.objectStoreNames.contains(KI) || II.createObjectStore(KI)
        }, eI.onsuccess = () => {
          II(eI.result)
        }, eI.onerror = () => {
          var II;
          LI(null !== (II = eI.error) && void 0 !== II ? II : new Error("Failed to open directory sync IndexedDB"))
        }
      }))
    }
    async function TI(II, LI) {
      const eI = await yI();
      try {
        await new Promise(((AI, XI) => {
          const aI = eI.transaction(KI, "readwrite");
          aI.objectStore(KI).put(LI, II), aI.oncomplete = () => {
            AI()
          }, aI.onerror = () => {
            var II;
            XI(null !== (II = aI.error) && void 0 !== II ? II : new Error("Failed to store directory handle"))
          }
        }))
      } finally {
        eI.close()
      }
    }
    async function HI(II) {
      const LI = await yI();
      try {
        return await new Promise(((eI, AI) => {
          const XI = LI.transaction(KI, "readonly").objectStore(KI).get(II);
          XI.onsuccess = () => {
            var II;
            eI(null !== (II = XI.result) && void 0 !== II ? II : null)
          }, XI.onerror = () => {
            var II;
            AI(null !== (II = XI.error) && void 0 !== II ? II : new Error("Failed to load directory handle"))
          }
        }))
      } finally {
        LI.close()
      }
    }
    async function vI(II) {
      const LI = await yI();
      try {
        await new Promise(((eI, AI) => {
          const XI = LI.transaction(KI, "readwrite");
          XI.objectStore(KI).delete(II), XI.oncomplete = () => {
            eI()
          }, XI.onerror = () => {
            var II;
            AI(null !== (II = XI.error) && void 0 !== II ? II : new Error("Failed to clear directory handle"))
          }
        }))
      } finally {
        LI.close()
      }
    }
    async function cI(II) {
      const LI = {
        mode: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "readwrite"
      };
      return "granted" === await II.queryPermission(LI) || "granted" === await II.requestPermission(LI)
    }
    async function JI(II) {
      if (!uI()) return null;
      try {
        const LI = await window.showDirectoryPicker({
          mode: "readwrite"
        });
        return await TI(II, LI), LI
      } catch (LI) {
        if (function(II) {
            return II instanceof DOMException && "AbortError" === II.name
          }(LI)) return null;
        throw LI
      }
    }

    function BI(II) {
      return II.startsWith(".") || GI.has(II)
    }

    function hI(II) {
      if (!II) return !0;
      const LI = II.split("/");
      for (const eI of LI)
        if ("" === eI || "." === eI || ".." === eI) return !1;
      return !0
    }
    async function pI(II, LI, eI) {
      for await (const [aI, KI] of II.entries()) {
        if ("directory" === KI.kind) {
          if (BI(aI)) continue;
          const II = LI ? `${LI}/${aI}` : aI;
          if (!hI(II)) continue;
          await pI(KI, II, eI);
          continue
        }
        const II = LI ? `${LI}/${aI}` : aI;
        if (!(0, AI.u)(II) && !(0, XI.c)(II)) continue;
        const SI = await KI.getFile();
        eI[II] = (0, XI.c)(II) ? await lI(SI) : await SI.text()
      }
    }
    async function zI(II) {
      const LI = {};
      return await pI(II, "", LI), LI
    }

    function dI(II) {
      return !(!II || II !== II.trim() || II.startsWith("/") || II.includes("\\") || II.includes("\0")) && hI(II)
    }
    async function CI(II, LI, eI) {
      const AI = LI.split("/"),
        XI = AI[AI.length - 1];
      let aI = II;
      for (let KI = 0; KI < AI.length - 1; KI++) aI = await aI.getDirectoryHandle(AI[KI], {
        create: eI
      });
      return {
        dir: aI,
        fileName: XI
      }
    }
    async function wI(II, LI, eI) {
      if (!dI(LI)) throw new Error(`Refusing to write unsafe path: ${LI}`);
      const {
        dir: AI,
        fileName: XI
      } = await CI(II, LI, !0), aI = await AI.getFileHandle(XI, {
        create: !0
      }), KI = await aI.createWritable();
      await KI.write(eI), await KI.close()
    }
    async function mI(II, LI, eI) {
      const AI = await async function(II, LI) {
        if (!dI(LI)) return null;
        try {
          const {
            dir: eI,
            fileName: AI
          } = await CI(II, LI, !1), XI = await eI.getFileHandle(AI), aI = await XI.getFile();
          return await aI.text()
        } catch (eI) {
          if (eI instanceof DOMException && ("NotFoundError" === eI.name || "NotAllowedError" === eI.name)) return null;
          throw eI
        }
      }(II, LI);
      AI !== eI && await wI(II, LI, eI)
    }
    async function UI(II, LI, eI) {
      if (!(0, AI.u)(LI) && !(0, XI.c)(LI)) throw new Error(`Refusing to write non-allowlisted path: ${LI}`);
      if ((0, XI.c)(LI)) {
        if (await nI(II, LI) === SI) throw new Error(`Move the binary schematic ${LI} outside the linked folder before syncing its placeholder`)
      }
      await wI(II, LI, eI)
    }
    async function sI(II, LI) {
      if (!dI(LI)) throw new Error(`Refusing to remove unsafe path: ${LI}`);
      try {
        const {
          dir: eI,
          fileName: AI
        } = await CI(II, LI, !1);
        await eI.removeEntry(AI)
      } catch (eI) {
        if (eI instanceof DOMException && ("NotFoundError" === eI.name || "NotAllowedError" === eI.name)) return;
        throw eI
      }
    }
    async function WI(II, LI) {
      if (!dI(LI)) return null;
      try {
        const eI = LI.split("/");
        let AI = II;
        for (const II of eI) AI = await AI.getDirectoryHandle(II);
        return AI
      } catch (eI) {
        if (eI instanceof DOMException && ("NotFoundError" === eI.name || "NotAllowedError" === eI.name)) return null;
        throw eI
      }
    }
    async function FI(II, LI) {
      if ((0, AI.u)(LI) || (0, XI.c)(LI)) {
        if ((0, XI.c)(LI)) {
          if (await nI(II, LI) === SI) throw new Error(`Refusing to remove a binary schematic: ${LI}`)
        }
        await sI(II, LI)
      }
    }
    async function lI(II) {
      if (II.size > 64) return SI;
      const LI = await II.text();
      return Array.from(LI).some((II => {
        const LI = II.charCodeAt(0);
        return LI < 9 || LI > 13 && LI < 32 || 65533 === LI
      })) ? SI : LI
    }
    async function nI(II, LI) {
      try {
        const {
          dir: eI,
          fileName: AI
        } = await CI(II, LI, !1);
        return await lI(await (await eI.getFileHandle(AI)).getFile())
      } catch (eI) {
        if (eI instanceof DOMException && "NotFoundError" === eI.name) return null;
        throw eI
      }
    }
    async function DI(II, LI) {
      const eI = await zI(II);
      for (const AI of Object.keys(eI)) AI in LI || (0, XI.c)(AI) || await FI(II, AI);
      for (const [aI, KI] of Object.entries(LI))((0, AI.u)(aI) || (0, XI.c)(aI)) && await UI(II, aI, KI)
    }

    function OI(II, LI) {
      var eI, AI;
      let XI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const aI = null !== (eI = XI.debounceMs) && void 0 !== eI ? eI : 300,
        KI = null !== (AI = XI.pollMs) && void 0 !== AI ? AI : 1e3;
      let SI = !1,
        fI = null,
        GI = null,
        uI = null;
      const yI = () => {
          SI || (fI && clearTimeout(fI), fI = setTimeout((() => {
            fI = null, TI()
          }), aI))
        },
        TI = async () => {
          if (!SI) try {
            if (!await cI(II, "readwrite")) return;
            const eI = await zI(II);
            SI || LI(eI)
          } catch (eI) {
            console.error("[WorldCodeDirectorySync] Failed to read watched directory", eI)
          }
        };
      TI();
      const HI = window.FileSystemObserver;
      if (HI) try {
        uI = new HI((() => {
          yI()
        })), uI.observe(II, {
          recursive: !0
        })
      } catch (vI) {
        console.warn("[WorldCodeDirectorySync] FileSystemObserver unavailable, falling back to polling", vI), uI = null
      }
      return uI || (GI = setInterval((() => {
        yI()
      }), KI)), () => {
        SI = !0, fI && clearTimeout(fI), GI && clearInterval(GI), uI && uI.disconnect()
      }
    }
  },
  42172: (II, LI, eI) => {
    eI.d(LI, {
      d: () => hI
    });
    var AI = eI(1533),
      XI = eI(73),
      aI = eI(97),
      KI = eI(1438),
      SI = eI(1309),
      fI = eI.n(SI),
      GI = eI(2294),
      uI = eI(1771),
      yI = eI(1543),
      TI = eI(1887),
      HI = eI(2191),
      vI = eI(1880),
      cI = eI(1848),
      JI = eI(1336);
    const BI = 14;

    function hI(II) {
      let {
        className: LI,
        triggerElementRef: eI,
        options: SI
      } = II;
      const {
        t: hI
      } = (0, KI.C)(), [pI, zI] = (0, XI.useState)(!1), [dI, CI] = (0, XI.useState)({
        x: 0,
        y: 0
      }), wI = (0, XI.useRef)(null);
      (0, XI.useEffect)((() => {
        let II = null;
        const LI = LI => {
            II = {
              x: LI.clientX,
              y: LI.clientY
            }
          },
          AI = LI => {
            if (null === II || !(0, vI.b)(II, LI)) return;
            II = null;
            const eI = BI * (0, GI.getRemInPx)();
            CI({
              x: Math.min(LI.clientX, window.innerWidth - eI - 5),
              y: LI.clientY
            }), zI((II => !II))
          },
          XI = II => {
            var LI;
            null !== (LI = wI.current) && void 0 !== LI && LI.contains(II.relatedTarget) || zI(!1)
          },
          aI = eI.current;
        return aI.addEventListener("pointerdown", LI), aI.addEventListener("pointerup", AI), aI.addEventListener("mouseleave", XI), () => {
          aI.removeEventListener("pointerdown", LI), aI.removeEventListener("pointerup", AI), aI.removeEventListener("mouseleave", XI)
        }
      }), [eI]), (0, XI.useEffect)((() => {
        if (pI) return (0, HI.d)("pointerdown", (II => {
          !wI.current || wI.current.contains(II.target) || eI.current.contains(II.target) || zI(!1)
        }))
      }), [pI, eI]), (0, XI.useLayoutEffect)((() => {
        if (!pI || !wI.current) return;
        const II = wI.current.getBoundingClientRect().height,
          LI = Math.max(5, window.innerHeight - II - 5);
        dI.y > LI && CI({
          x: dI.x,
          y: LI
        })
      }), [pI, dI]), (0, yI.p)("popup", wI, (() => {
        zI(!1)
      }), pI);
      const mI = SI.filter((II => !1 !== II.show));
      return pI && 0 !== mI.length ? (0, aI.createPortal)((0, JI.jsx)(AI.b, {
        level: 3,
        surface: "raised",
        ref: wI,
        className: fI()("FloatingActions", {
          [LI]: LI
        }),
        style: {
          width: `${BI}rem`,
          top: dI.y,
          left: dI.x
        },
        children: mI.map((II => {
          let {
            icon: LI,
            text: eI,
            onPointerDown: AI,
            analyticsClick: XI
          } = II;
          return (0, JI.jsxs)("div", {
            className: "FloatingAction",
            "data-pad-focusable": !0,
            onPointerUp: II => {
              void 0 !== XI && (0, TI.reportAnalyticsClick)(XI), AI(II), zI(!1), II.stopPropagation()
            },
            children: [(0, JI.jsx)(uI.d, {
              name: LI
            }), (0, JI.jsx)("div", {
              children: hI(eI)
            })]
          }, eI)
        }))
      }), (0, cI.e)()) : null
    }
  },
  42181: (II, LI, eI) => {
    eI.d(LI, {
      c: () => yI
    });
    var AI = eI(2562),
      XI = eI(4146),
      aI = eI(42184),
      KI = eI(42190);
    const SI = {
      kick: "lobbyManageEntry:kicked",
      ban: "lobbyManageEntry:banned",
      unban: "lobbyManageEntry:unbanned"
    };

    function fI(II, LI) {
      return async () => function(II, LI, eI) {
        return null === LI ? {
          message: {
            key: "lobbyManageEntry:noAnswer"
          },
          next: null
        } : LI.ok ? {
          message: {
            key: SI[II.type]
          },
          next: eI
        } : {
          message: {
            fromServer: LI.message
          },
          next: null
        }
      }(II, await (0, aI.h)(II), LI())
    }

    function GI(II) {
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
        run: fI({
          type: "ban",
          name: II
        }, (() => function(II) {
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
            run: fI({
              type: "unban",
              name: II
            }, (() => null))
          }
        }(II)))
      }
    }

    function uI(II, LI) {
      if (null === II) return [];
      const eI = [],
        AI = function(II, LI) {
          var eI, AI;
          return null !== (eI = null !== (AI = II.here.find((II => II.name === LI))) && void 0 !== AI ? AI : II.away.find((II => II.name === LI))) && void 0 !== eI ? eI : null
        }(II, LI);
      var aI, SI;
      null !== AI && void 0 !== AI && AI.can.kick && eI.push((aI = LI, SI = AI.can.ban, {
        kind: "act",
        icon: "person-falling-burst",
        text: "lobbyManageEntry:kick",
        destructive: !1,
        confirm: null,
        analyticsClick: {
          id: "lobby_manage.kick",
          value: "profile_card"
        },
        run: fI({
          type: "kick",
          name: aI
        }, (() => SI ? GI(aI) : null))
      })), null !== AI && void 0 !== AI && AI.can.ban && eI.push(GI(LI));
      const uI = null !== AI && (0, KI.m)(AI).length > 0;
      let yI = "lobbyManageEntry:manageLobby";
      return uI && (yI = "none" === AI.role ? "lobbyManageEntry:giveRole" : "lobbyManageEntry:changeRole"), eI.push({
        kind: "leave",
        icon: "users-gear",
        text: yI,
        destructive: !1,
        onClick: () => {
          (0, XI.e)({
            page: "players",
            focusName: LI,
            source: uI ? "profile_card_role" : "profile_card"
          })
        }
      }), eI
    }

    function yI(II) {
      var LI;
      return uI(null !== (LI = AI.c.get("lobbyManage")) && void 0 !== LI ? LI : null, II)
    }
  },
  42184: (II, LI, eI) => {
    eI.d(LI, {
      e: () => uI,
      h: () => fI
    });
    var AI = eI(1887),
      XI = eI(2562),
      aI = eI(2532);
    const KI = 1e4;
    let SI = 0;

    function fI(II) {
      const LI = ++SI;
      return new Promise((eI => {
        const SI = LI => {
            fI(), clearTimeout(GI), !1 === (null === LI || void 0 === LI ? void 0 : LI.ok) && (0, AI.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: II.type
            }), eI(LI)
          },
          fI = XI.c.subscribe("lobbyManage", (II => {
            const eI = function(II, LI) {
              var eI;
              return null !== (eI = null === II || void 0 === II ? void 0 : II.results.find((II => II.requestId === LI))) && void 0 !== eI ? eI : null
            }(II, LI);
            null !== eI && SI(eI)
          })),
          GI = setTimeout((() => {
            SI(null)
          }), KI);
        aI.gameBridge.send("lobbyManage", {
          ...II,
          requestId: LI
        })
      }))
    }
    const GI = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class uI {
      constructor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fI;
        this.onChange = II, this.sendAction = LI, this.pending = new Map, this.statuses = new Map
      }
      send(II, LI, eI) {
        var AI;
        return this.statuses.delete(LI), this.pending.set(LI, (null !== (AI = this.pending.get(LI)) && void 0 !== AI ? AI : 0) + 1), this.sendAction(II).then((II => {
          var AI;
          const XI = null !== II && void 0 !== II ? II : {
              requestId: -1,
              ok: !1,
              message: GI
            },
            aI = (null !== (AI = this.pending.get(LI)) && void 0 !== AI ? AI : 1) - 1;
          aI > 0 ? this.pending.set(LI, aI) : this.pending.delete(LI);
          const KI = !XI.ok || XI.message.length > 0 ? XI.message : null === eI ? null : [eI];
          return null !== KI && this.statuses.set(LI, {
            ok: XI.ok,
            text: KI,
            until: Date.now() + 4e3
          }), this.onChange(), XI
        }))
      }
      show(II, LI) {
        this.statuses.set(II, {
          ...LI,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(II) {
        for (const [LI, eI] of this.statuses) eI.until <= II && this.statuses.delete(LI)
      }
      nextDeadline() {
        let II = null;
        for (const eI of this.statuses.values()) {
          var LI;
          II = Math.min(null !== (LI = II) && void 0 !== LI ? LI : 1 / 0, eI.until)
        }
        return II
      }
      statusOf(II, LI) {
        const eI = this.statuses.get(II);
        return !eI || eI.until <= LI ? null : {
          ok: eI.ok,
          text: eI.text
        }
      }
      isPending(II) {
        return this.pending.has(II)
      }
    }
  },
  42190: (II, LI, eI) => {
    eI.d(LI, {
      c: () => SI,
      g: () => yI,
      i: () => uI,
      m: () => GI,
      o: () => KI,
      s: () => AI,
      v: () => aI
    });
    const AI = 2;

    function XI(II, LI, eI) {
      const AI = II.filter((II => II.name !== LI)),
        XI = AI.filter((II => "none" === II.role)).sort(((II, LI) => LI.at - II.at)),
        aI = AI.filter((II => "none" !== II.role)).sort(((II, LI) => eI.indexOf(II.role) - eI.indexOf(LI.role) || LI.at - II.at));
      return [...II.some((II => II.name === LI)) && null !== LI ? [LI] : [], ...[...XI, ...aI].map((II => II.name))]
    }

    function aI(II, LI) {
      const eI = II.banned.map((II => II.name)),
        AI = new Set(eI);
      return {
        here: XI(II.here, LI, II.roles.map((II => II.role))),
        away: II.away.filter((II => !AI.has(II.name))).map((II => II.name)),
        banned: eI
      }
    }

    function KI(II, LI, eI) {
      const AI = new Set([...II.here, ...II.away, ...II.banned]),
        XI = aI(LI, eI),
        KI = LI => {
          const eI = XI[LI].filter((II => !AI.has(II)));
          for (const II of eI) AI.add(II);
          return [...II[LI], ...eI]
        };
      return {
        here: KI("here"),
        away: KI("away"),
        banned: KI("banned")
      }
    }

    function SI(II, LI) {
      const eI = II.here.find((II => II.name === LI));
      if (eI) return {
        section: "here",
        player: eI
      };
      const AI = II.banned.find((II => II.name === LI));
      if (AI) return {
        section: "banned",
        bannedAt: AI.at
      };
      const XI = II.away.find((II => II.name === LI));
      return XI ? {
        section: "away",
        player: XI
      } : {
        section: "gone"
      }
    }
    const fI = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function GI(II) {
      const LI = II.can.roles.filter((LI => "none" !== LI || "none" !== II.role));
      return LI.some((LI => LI !== II.role)) ? LI : []
    }

    function uI(II, LI) {
      if ("banned" === II.section) return {
        ...fI,
        unban: !0
      };
      if ("gone" === II.section) return fI;
      const {
        player: eI
      } = II, AI = "here" === II.section, XI = GI(eI), aI = AI && LI && null !== eI.gamemode && eI.can.gamemode;
      return {
        gamemode: aI,
        roles: XI,
        fixedRole: 0 !== XI.length || "none" === eI.role && !aI ? null : eI.role,
        kick: AI && eI.can.kick,
        ban: eI.can.ban,
        unban: !1
      }
    }

    function yI(II, LI) {
      return II.here.filter((II => II.name !== LI && "none" === II.role && II.can.kick)).length
    }
  },
  42553: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI,
      f: () => SI
    });
    var AI = eI(73),
      XI = eI(4126),
      aI = eI(42184);

    function KI() {
      const II = (0, XI.j)("lobbyManage"),
        [LI, eI] = (0, AI.useReducer)((II => II + 1), 0),
        [KI] = (0, AI.useState)((() => new aI.e(eI)));
      return (0, AI.useEffect)((() => {
        const II = KI.nextDeadline();
        if (null === II) return;
        const LI = setTimeout((() => {
          KI.expire(Date.now()), eI()
        }), Math.max(0, II - Date.now()));
        return () => {
          clearTimeout(LI)
        }
      })), (0, AI.useMemo)((() => null === II ? null : {
        state: II,
        send: (II, LI, AI) => {
          const XI = KI.send(II, LI, null !== AI && void 0 !== AI ? AI : null);
          return eI(), XI
        },
        statusOf: II => KI.statusOf(II, Date.now()),
        showStatus: (II, LI) => {
          KI.show(II, LI)
        },
        isPending: II => KI.isPending(II)
      }), [II, LI, KI])
    }

    function SI() {
      const [II, LI] = (0, AI.useState)(new Map);
      return {
        get: LI => II.get(LI),
        hold: (0, AI.useCallback)(((II, eI, AI) => {
          LI((LI => new Map(LI).set(II, eI))), AI.then((() => {
            LI((LI => {
              const eI = new Map(LI);
              return eI.delete(II), eI
            }))
          }))
        }), [])
      }
    }
  },
  38787: (II, LI, eI) => {
    eI.d(LI, {
      c: () => TI,
      g: () => vI
    });
    var AI = eI(73),
      XI = eI(1736),
      aI = eI(1438),
      KI = eI(1864),
      SI = eI(6332),
      fI = eI(7815),
      GI = eI(1533),
      uI = eI(1559),
      yI = eI(1336);

    function TI(II) {
      let {
        loading: LI,
        schematics: eI,
        onSchematicPicked: AI,
        selectedSchematicIdList: XI = [],
        disableAutoExport: fI
      } = II;
      const {
        t: GI
      } = (0, aI.C)();
      return (0, yI.jsxs)("div", {
        className: "SchematicList",
        children: [LI && (0, yI.jsx)(KI.e, {}), !LI && 0 === eI.length && (0, yI.jsx)("div", {
          className: "NoSchematicsText",
          children: GI("worldBuilder:noSavedSchematic")
        }), !LI && eI.map((II => (0, yI.jsx)(SI.e, {
          source: {
            type: "schematic",
            schematic: II
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            AI(II)
          },
          isSelected: XI.includes(II.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: II.isAutoExported && fI,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, II.schematicId)))]
      })
    }

    function HI(II) {
      let {
        ownedSchematics: LI,
        currentWorldSchematicId: eI,
        onClose: XI
      } = II;
      const {
        t: KI
      } = (0, aI.C)(), [SI, HI] = (0, AI.useState)(null);
      return (0, yI.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === SI && (0, yI.jsxs)(yI.Fragment, {
          children: [(0, yI.jsx)(uI.c, {
            role: "heading",
            "aria-level": 1,
            children: KI("worldBuilder:schematicList")
          }), (0, yI.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, yI.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: KI("worldBuilder:clickSchematicForOptions")
            }), (0, yI.jsx)(GI.b, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, yI.jsx)(TI, {
                loading: !1,
                schematics: LI,
                onSchematicPicked: II => {
                  HI(II)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== SI && (0, yI.jsx)(fI.i, {
          schematic: SI,
          inSourceWorld: SI.schematicId === eI,
          onSchematicUpdate: II => {
            HI(II)
          },
          onClose: () => {
            HI(null), XI()
          }
        })]
      })
    }

    function vI(II) {
      let {
        ownedSchematics: LI,
        currentWorldSchematicId: eI,
        onClose: AI
      } = II;
      XI.NotificationProvider.showCustomPopup({
        body: II => (0, yI.jsx)(HI, {
          ownedSchematics: LI,
          currentWorldSchematicId: eI,
          onClose: II
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: AI,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  38957: (II, LI, eI) => {
    eI.d(LI, {
      e: () => mI,
      i: () => CI,
      m: () => wI,
      o: () => vI
    });
    var AI = eI(1309),
      XI = eI.n(AI),
      aI = eI(73),
      KI = eI(97),
      SI = eI(1750),
      fI = eI(1853),
      GI = eI(1745),
      uI = eI(1543),
      yI = eI(1438),
      TI = eI(38961),
      HI = eI(1336);

    function vI(II) {
      const [LI, eI] = (0, aI.useState)((() => (0, TI.m)(II)));
      return (0, aI.useEffect)((() => (eI((0, TI.m)(II)), (0, TI.F)((() => {
        eI((0, TI.m)(II))
      })))), [II]), LI
    }

    function cI(II, LI) {
      "function" === typeof II ? II(LI) : II && (II.current = LI)
    }

    function JI(II) {
      let {
        tutorial: LI,
        step: eI,
        enabled: AI = !0
      } = II;
      const XI = vI(LI);
      return AI && XI === eI
    }

    function BI(II, LI) {
      const eI = (0, TI.o)(II),
        AI = eI.indexOf(LI);
      return !eI.slice(AI + 1).some((LI => (0, TI.t)(II, LI)))
    }

    function hI(II, LI, eI, AI) {
      let {
        tutorial: XI,
        step: aI,
        waitForClick: KI = !1,
        onPrevious: SI
      } = II;
      const fI = LI && (0, TI.r)(XI, aI),
        GI = LI && !BI(XI, aI),
        yI = KI ? AI : eI;
      let HI = null;
      fI ? HI = () => {
        null === SI || void 0 === SI || SI(), (0, TI.p)(XI, aI)
      } : GI && (HI = () => {
        (0, TI.l)(XI)
      }), (0, uI.p)("popup", null !== yI && void 0 !== yI ? yI : eI, HI, LI && null !== yI, null, fI ? void 0 : "controller:menusSkipTutorial")
    }

    function pI(II) {
      let {
        tutorial: LI,
        step: eI,
        text: AI,
        waitForClick: XI = !1,
        onPrevious: aI
      } = II;
      const {
        t: KI
      } = (0, yI.C)(), SI = BI(LI, eI);
      return (0, HI.jsxs)(HI.Fragment, {
        children: [(0, HI.jsx)("div", {
          className: "TutorialStepText",
          children: AI
        }), (0, HI.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, TI.r)(LI, eI) && (0, HI.jsx)(fI.g, {
            className: "TutorialStepButton",
            onClick: () => {
              null === aI || void 0 === aI || aI(), (0, TI.p)(LI, eI)
            },
            children: KI("tutorial:back")
          }), !XI && (0, HI.jsx)(fI.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, TI.f)(eI)
            },
            padDefaultFocus: !0,
            children: KI(SI ? "tutorial:done" : "tutorial:next")
          }), !SI && (0, HI.jsx)(fI.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, TI.l)(LI)
            },
            children: KI("tutorial:skip")
          })]
        })]
      })
    }
    const zI = 6;

    function dI(II) {
      let {
        rect: LI,
        margin: eI
      } = II;
      const AI = Math.max(0, LI.top - eI),
        XI = LI.bottom + eI,
        aI = Math.max(0, LI.left - eI),
        KI = LI.right + eI;
      return (0, HI.jsxs)(HI.Fragment, {
        children: [(0, HI.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: AI
          }
        }), (0, HI.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: XI,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, HI.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: AI,
            left: 0,
            width: aI,
            height: XI - AI
          }
        }), (0, HI.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: AI,
            left: KI,
            right: 0,
            height: XI - AI
          }
        })]
      })
    }

    function CI(II) {
      let {
        target: LI,
        placement: eI,
        boxRef: AI,
        className: fI,
        spotlight: uI = !0,
        spotlightMargin: yI = zI,
        children: TI
      } = II;
      const {
        getArrowProps: vI,
        getTooltipProps: cI,
        setTooltipRef: JI,
        setTriggerRef: BI,
        update: hI
      } = (0, SI.e)({
        placement: eI,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, yI]
      });
      (0, aI.useLayoutEffect)((() => {
        BI(LI)
      }), [LI, BI]);
      const pI = function(II, LI) {
        const [eI, AI] = (0, aI.useState)(null);
        return (0, aI.useEffect)((() => {
          if (!LI || !II) return void AI(null);
          let eI = 0,
            XI = null;
          const aI = () => {
            const LI = II.getBoundingClientRect();
            XI && LI.left === XI.left && LI.top === XI.top && LI.width === XI.width && LI.height === XI.height || (XI = LI, AI(LI)), eI = requestAnimationFrame(aI)
          };
          return aI(), () => {
            cancelAnimationFrame(eI)
          }
        }), [II, LI]), eI
      }(LI, uI);
      (0, aI.useEffect)((() => {
        null === hI || void 0 === hI || hI()
      }), [pI, hI]), (0, aI.useEffect)((() => {
        if (uI || !LI || !hI) return;
        const II = new ResizeObserver((() => {
          hI()
        }));
        return II.observe(LI), LI.parentElement && II.observe(LI.parentElement), () => {
          II.disconnect()
        }
      }), [LI, uI, hI]), (0, aI.useEffect)((() => {
        uI && (null === LI || void 0 === LI || LI.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [LI, uI]);
      const CI = (0, aI.useCallback)((II => {
        JI(II), AI && (AI.current = II)
      }), [JI, AI]);
      return (0, KI.createPortal)((0, HI.jsxs)(HI.Fragment, {
        children: [pI && (0, HI.jsx)(dI, {
          rect: pI,
          margin: yI
        }), (0, HI.jsxs)("div", {
          ref: CI,
          ...cI({
            className: XI()("tooltip-container SmallTextLight TutorialStep", fI)
          }),
          children: [TI, (0, HI.jsx)("div", {
            ...vI({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, GI.h)())
    }
    const wI = (0, aI.forwardRef)((function(II, LI) {
      let {
        placement: eI = "right",
        children: AI,
        ...XI
      } = II;
      const KI = JI(XI),
        SI = (0, aI.useRef)(null),
        fI = (0, aI.useRef)(null);
      hI(XI, KI, SI, fI);
      const [GI, uI] = (0, aI.useState)(null), yI = AI.ref, TI = (0, aI.useCallback)((II => {
        fI.current = II, uI(II), cI(LI, II), cI(yI, II)
      }), [LI, yI]);
      return (0, HI.jsxs)(HI.Fragment, {
        children: [(0, aI.cloneElement)(AI, {
          ref: TI
        }), KI && (0, HI.jsx)(CI, {
          target: GI,
          placement: eI,
          boxRef: SI,
          children: (0, HI.jsx)(pI, {
            ...XI
          })
        })]
      })
    }));

    function mI(II) {
      const LI = JI(II),
        eI = (0, aI.useRef)(null);
      return hI(II, LI, eI, null), LI ? (0, KI.createPortal)((0, HI.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, HI.jsx)("div", {
          ref: eI,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, HI.jsx)(pI, {
            ...II
          })
        })
      }), (0, GI.h)()) : null
    }
  },
  42196: (II, LI, eI) => {
    eI.d(LI, {
      e: () => fI,
      g: () => cI,
      k: () => uI,
      l: () => SI,
      m: () => yI,
      p: () => vI,
      q: () => KI,
      r: () => HI
    });
    var AI = eI(2294);
    let XI = !1;
    const aI = [];

    function KI(II) {
      if (II !== XI) {
        XI = II;
        for (const II of aI) II()
      }
    }

    function SI(II) {
      aI.push(II)
    }

    function fI() {
      return XI
    }
    const GI = new Set;

    function uI() {
      for (const II of GI) II()
    }

    function yI(II) {
      return GI.add(II), () => {
        GI.delete(II)
      }
    }
    let TI = null;

    function HI(II) {
      TI = II
    }

    function vI() {
      null !== TI ? TI() : console.warn("Chat button tapped with no chat box mounted")
    }

    function cI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return XI || (0, AI.isTextEntry)(II)
    }
  },
  42532: (II, LI, eI) => {
    eI.d(LI, {
      c: () => KI
    });
    var AI = eI(2565),
      XI = eI(2562),
      aI = eI(2532);

    function KI() {
      var II, LI;
      const eI = null === (II = XI.c.get("shopInfo")) || void 0 === II || null === (LI = II[AI.m]) || void 0 === LI ? void 0 : LI.items[AI.q];
      !eI || eI.hidden ? aI.gameBridge.send("sendChatMessage", {
        Xy: "//export",
        channelName: null
      }) : aI.gameBridge.send("buyShopItem", {
        categoryKey: AI.m,
        itemKey: AI.q,
        userInput: ""
      })
    }
  },
  38961: (II, LI, eI) => {
    eI.d(LI, {
      A: () => ZI,
      B: () => jI,
      E: () => MI,
      F: () => QI,
      b: () => fI,
      f: () => FI,
      h: () => SI,
      l: () => OI,
      m: () => sI,
      o: () => CI,
      p: () => DI,
      r: () => nI,
      t: () => UI,
      w: () => NI
    });
    var AI = eI(42);
    const XI = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      aI = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      KI = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      SI = aI.filter((II => "docsButton" !== II)),
      fI = KI.filter((II => "aiHelperButton" !== II)),
      GI = "codeEditorTutorials",
      uI = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      yI = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let TI = null,
      HI = null;
    const vI = new Set,
      cI = new Set;
    let JI = null;
    const BI = new Set,
      hI = new Set;

    function pI() {
      hI.forEach((II => {
        II()
      }))
    }

    function zI() {
      if (!TI) {
        const II = AI.g.getItem(GI);
        TI = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof II && null !== II ? II : {}
        }
      }
      return TI
    }

    function dI(II) {
      const LI = zI();
      LI[II] || (TI = {
        ...LI,
        [II]: !0
      }, AI.g.setItem(GI, TI))
    }

    function CI(II) {
      return "docsOverview" === II ? aI : "aiHelperOverview" === II ? KI : HI ? XI[HI] : []
    }

    function wI(II) {
      return ("worldCodeButton" !== II || !zI().worldCodeIntroShown) && !BI.has(II)
    }

    function mI(II) {
      var LI;
      return (null === (LI = JI) || void 0 === LI ? void 0 : LI.name) === II ? JI.stepsDone : vI
    }

    function UI(II, LI) {
      if (! function(II) {
          return JI ? JI.name === II : "welcome" === II
        }(II) || !wI(LI) || mI(II).has(LI)) return !1;
      if (JI) return !0;
      const eI = uI[LI];
      return eI ? !zI()[eI] || cI.has(LI) : !zI()[yI[II]]
    }

    function sI(II) {
      var LI;
      return null !== (LI = CI(II).find((LI => UI(II, LI)))) && void 0 !== LI ? LI : null
    }

    function WI(II) {
      var LI;
      dI(yI[II]), (null === (LI = JI) || void 0 === LI ? void 0 : LI.name) === II && (JI = null)
    }

    function FI(II) {
      const LI = (JI ? [JI.name] : ["welcome", "docsOverview"]).find((LI => sI(LI) === II));
      if (!LI) return;
      mI(LI).add(II);
      const eI = uI[II];
      eI && (dI(eI), JI || cI.add(II)), null === sI(LI) && WI(LI), pI()
    }

    function lI(II, LI) {
      const eI = CI(II),
        AI = mI(II);
      for (let XI = eI.indexOf(LI) - 1; XI >= 0; XI--)
        if (AI.has(eI[XI]) && wI(eI[XI])) return eI[XI];
      return null
    }

    function nI(II, LI) {
      return null !== lI(II, LI)
    }

    function DI(II, LI) {
      const eI = lI(II, LI);
      eI && (mI(II).delete(eI), pI())
    }

    function OI(II) {
      WI(II), "welcome" === II && CI("welcome").forEach((II => {
        const LI = uI[II];
        LI && dI(LI)
      })), pI()
    }

    function MI(II) {
      JI = {
        name: II,
        stepsDone: new Set
      }, pI()
    }

    function NI() {
      (JI || 0 !== vI.size || 0 !== cI.size) && (JI = null, vI.clear(), cI.clear(), pI())
    }

    function ZI(II, LI) {
      const eI = LI ? II : HI === II ? null : HI;
      eI !== HI && (HI = eI, pI())
    }

    function jI(II, LI) {
      BI.has(II) === LI && (LI ? BI.delete(II) : BI.add(II), pI())
    }

    function QI(II) {
      return hI.add(II), () => {
        hI.delete(II)
      }
    }
  },
  41590: (II, LI, eI) => {
    eI.d(LI, {
      B: () => uI,
      C: () => yI,
      E: () => pI,
      H: () => BI,
      J: () => hI,
      L: () => dI,
      e: () => XI,
      h: () => vI,
      l: () => KI,
      m: () => cI,
      o: () => zI,
      p: () => TI,
      t: () => CI,
      x: () => aI
    });
    var AI = eI(2487);
    const XI = [{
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

    function aI(II) {
      return (0, AI.j)(II.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function KI(II, LI) {
      const {
        numLines: eI,
        charsPerLine: AI
      } = XI[LI];
      return wI(II, eI, AI, !1)
    }
    const SI = 7 / 8,
      fI = .25,
      GI = 8;

    function uI(II, LI) {
      return {
        width: Math.min(II, GI) - 2 * fI,
        height: Math.min(LI, GI) - 2 * fI
      }
    }

    function yI(II, LI, eI) {
      const AI = uI(II, LI),
        {
          numLines: aI,
          charsPerLine: KI
        } = XI[eI];
      return {
        numLines: Math.max(1, Math.floor(aI / SI * AI.height)),
        charsPerLine: Math.max(1, Math.floor(KI * AI.width))
      }
    }

    function TI(II, LI, eI, AI) {
      const {
        numLines: XI,
        charsPerLine: aI
      } = yI(eI, AI, LI);
      return wI(II, XI, aI, !1)
    }
    const HI = Math.max(...XI.map(((II, LI) => {
        const {
          numLines: eI,
          charsPerLine: AI
        } = yI(GI, GI, LI);
        return eI * (3 * AI + 1)
      }))),
      vI = (Math.max(17e3, HI + 1e3), 32e3);

    function cI(II) {
      return II.slice(0, vI)
    }
    const JI = 512e3,
      BI = 64,
      hI = JI;

    function pI(II) {
      const LI = Math.max(0, hI - II);
      return Math.min(JI, LI)
    }

    function zI(II, LI) {
      return II.slice(0, pI(LI))
    }
    const dI = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      Ly: {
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

    function CI(II, LI) {
      const {
        numLines: eI,
        charsPerLine: AI
      } = dI[LI];
      return wI(II, eI, AI, !1)
    }

    function wI(II, LI, eI, AI, XI) {
      (XI || AI) && (II = II.slice(0, null !== XI && void 0 !== XI ? XI : LI * eI));
      const aI = II.split("\n");
      if (aI.length > LI && aI.splice(LI, aI.length - LI), !AI)
        for (let KI = 0; KI < aI.length; KI++) {
          const II = aI[KI];
          II.length > eI && (aI[KI] = II.substring(0, eI), aI.length < LI && aI.splice(KI + 1, 0, II.substring(eI)))
        }
      return aI.join("\n")
    }
  },
  42591: (II, LI, eI) => {
    function AI(II, LI) {
      return null === II || null === LI ? II === LI : II[0] === LI[0] && II[1] === LI[1] && II[2] === LI[2]
    }

    function XI(II) {
      return [II[0] + .5, II[1] + .5, II[2] + .5]
    }
    eI.d(LI, {
      e: () => XI,
      g: () => AI
    })
  },
  42534: (II, LI, eI) => {
    eI.d(LI, {
      b: () => fI,
      e: () => SI
    });
    const AI = {
        files: {
          "debugLog.ts": "export function debugLog(message: string): void {\n\tconsole.log(`[debug] ${message}`)\n}\n",
          "index.ts": 'import type { PlayerId } from "@bloxd"\nimport { debugLog } from "./debugLog"\n\nonPlayerJoin = (player: PlayerId) => {\n\tapi.log(`Player ${player} joined - Love from Debug Plugin!`)\n}\n\nexport { debugLog }\n'
        },
        dependencies: [],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  debugLog: () => debugLog\n});\nmodule.exports = __toCommonJS(index_exports);\n\n// world-code-plugin:debugLog.ts\nfunction debugLog(message) {\n  console.log(`[debug] ${message}`);\n}\n\n// world-code-plugin:index.ts\nonPlayerJoin = (player) => {\n  api.log(`Player ${player} joined - Love from Debug Plugin!`);\n};\n',
        types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
      },
      XI = {
        files: {
          "index.ts": 'import type { CustomTextStyling, DialogueText, PlayerId, SpeechVoice } from "@bloxd"\nimport { clearTimeout, setTimeout, TimeoutId } from "@plugins/helpers"\n\n/** Long enough to read most lines once they have appeared. */\nconst DEFAULT_DURATION_MS = 6000\n\nexport type DialogueOpts = {\n\t/** Shown above the line, such as a name. */\n\tspeakerName?: string | CustomTextStyling\n\t/** A preset such as "regular" or "gruff", or every synth parameter. Omit for a silent line. */\n\tvoice?: SpeechVoice\n\t/** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n\tdurationMs?: number\n}\n\nconst hideTimeouts: Record<PlayerId, TimeoutId> = {}\n\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item\'s icon inline\n * @param opts - The speaker\'s name, the voice that reads it out, and how long it stays up\n */\nexport function sayDialogue(playerId: PlayerId, text: DialogueText, opts: DialogueOpts = {}) {\n\tif (hideTimeouts[playerId] !== undefined) {\n\t\tclearTimeout(hideTimeouts[playerId])\n\t\t// Cleared first, so a line said again replays rather than matching the value already set\n\t\tapi.setClientOption(playerId, "dialogue", null)\n\t}\n\tapi.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice })\n\thideTimeouts[playerId] = setTimeout(\n\t\t() => {\n\t\t\tclearDialogue(playerId)\n\t\t},\n\t\topts.durationMs ?? DEFAULT_DURATION_MS,\n\t\tplayerId,\n\t)\n}\n\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\nexport function clearDialogue(playerId: PlayerId) {\n\tif (hideTimeouts[playerId] === undefined) {\n\t\treturn\n\t}\n\tclearTimeout(hideTimeouts[playerId])\n\tdelete hideTimeouts[playerId]\n\tapi.setClientOption(playerId, "dialogue", null)\n}\n\nonPlayerLeave = (playerId: PlayerId) => {\n\tdelete hideTimeouts[playerId]\n}\n'
        },
        dependencies: ["helpers"],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  clearDialogue: () => clearDialogue,\n  sayDialogue: () => sayDialogue\n});\nmodule.exports = __toCommonJS(index_exports);\nvar import_helpers = require("@plugins/helpers");\nvar DEFAULT_DURATION_MS = 6e3;\nvar hideTimeouts = {};\nfunction sayDialogue(playerId, text, opts = {}) {\n  if (hideTimeouts[playerId] !== void 0) {\n    (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n    api.setClientOption(playerId, "dialogue", null);\n  }\n  api.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice });\n  hideTimeouts[playerId] = (0, import_helpers.setTimeout)(\n    () => {\n      clearDialogue(playerId);\n    },\n    opts.durationMs ?? DEFAULT_DURATION_MS,\n    playerId\n  );\n}\nfunction clearDialogue(playerId) {\n  if (hideTimeouts[playerId] === void 0) {\n    return;\n  }\n  (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n  delete hideTimeouts[playerId];\n  api.setClientOption(playerId, "dialogue", null);\n}\nonPlayerLeave = (playerId) => {\n  delete hideTimeouts[playerId];\n};\n',
        types: "import { CustomTextStyling, SpeechVoice, PlayerId, DialogueText } from '@bloxd';\n\ntype DialogueOpts = {\n    /** Shown above the line, such as a name. */\n    speakerName?: string | CustomTextStyling;\n    /** A preset such as \"regular\" or \"gruff\", or every synth parameter. Omit for a silent line. */\n    voice?: SpeechVoice;\n    /** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n    durationMs?: number;\n};\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item's icon inline\n * @param opts - The speaker's name, the voice that reads it out, and how long it stays up\n */\ndeclare function sayDialogue(playerId: PlayerId, text: DialogueText, opts?: DialogueOpts): void;\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\ndeclare function clearDialogue(playerId: PlayerId): void;\n\nexport { clearDialogue, sayDialogue };\nexport type { DialogueOpts };\n"
      },
      aI = {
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
      KI = {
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
      SI = {
        debug: {
          name: "debug",
          specifier: "@plugins/debug",
          sourceVfsPath: "/node_modules/@plugins/debug/index.ts",
          typesVfsPath: "/node_modules/@plugins/debug/index.d.ts",
          files: AI.files,
          dependencies: AI.dependencies,
          bundledSource: AI.bundledSource,
          types: AI.types
        },
        dialogue: {
          name: "dialogue",
          specifier: "@plugins/dialogue",
          sourceVfsPath: "/node_modules/@plugins/dialogue/index.ts",
          typesVfsPath: "/node_modules/@plugins/dialogue/index.d.ts",
          files: XI.files,
          dependencies: XI.dependencies,
          bundledSource: XI.bundledSource,
          types: XI.types
        },
        helpers: {
          name: "helpers",
          specifier: "@plugins/helpers",
          sourceVfsPath: "/node_modules/@plugins/helpers/index.ts",
          typesVfsPath: "/node_modules/@plugins/helpers/index.d.ts",
          files: aI.files,
          dependencies: aI.dependencies,
          bundledSource: aI.bundledSource,
          types: aI.types
        },
        sessionBasedGame: {
          name: "sessionBasedGame",
          specifier: "@plugins/sessionBasedGame",
          sourceVfsPath: "/node_modules/@plugins/sessionBasedGame/index.ts",
          typesVfsPath: "/node_modules/@plugins/sessionBasedGame/index.d.ts",
          files: KI.files,
          dependencies: KI.dependencies,
          bundledSource: KI.bundledSource,
          types: KI.types
        }
      };

    function fI(II) {
      const LI = [],
        eI = new Set,
        AI = II => {
          if (eI.has(II)) return;
          const XI = SI[II];
          if (XI) {
            eI.add(II);
            for (const II of XI.dependencies) AI(II);
            LI.push(II)
          }
        };
      for (const XI of II) AI(XI);
      return LI
    }
  },
  42546: (II, LI, eI) => {
    eI.d(LI, {
      d: () => fI,
      f: () => SI,
      g: () => KI,
      h: () => aI,
      j: () => GI,
      l: () => uI,
      n: () => vI,
      r: () => HI,
      t: () => TI
    });
    var AI = eI(757);
    const XI = ["quickjs", "ses"];

    function aI(II) {
      return XI.includes(II)
    }

    function KI(II) {
      return II === AI.d || II === AI.f
    }

    function SI(II, LI) {
      return II === AI.d && LI === AI.f || II === AI.f && LI === AI.d
    }

    function fI(II) {
      const LI = AI.f in II,
        eI = AI.d in II;
      return LI && eI ? null : LI ? AI.f : eI ? AI.d : null
    }

    function GI(II, LI, eI) {
      const AI = `${LI}/`;
      return II.filter((II => II.startsWith(AI))).map((II => [II, `${eI}/${II.slice(AI.length)}`]))
    }

    function uI(II, LI) {
      let eI = 0;
      for (const [AI, XI] of Object.entries(II)) AI !== LI && (eI += XI.length);
      return eI
    }
    const yI = "@plugins/";

    function TI(II) {
      return `${yI}${II}`
    }

    function HI(II, LI) {
      return `/node_modules/@plugins/${II}/${LI}`
    }

    function vI(II) {
      if (!II.startsWith(yI)) return null;
      const LI = II.slice(yI.length);
      return function(II) {
        return /^[a-zA-Z][a-zA-Z0-9_-]*$/.test(II)
      }(LI) ? LI : null
    }
  },
  42548: (II, LI, eI) => {
    eI.d(LI, {
      c: () => SI,
      d: () => XI,
      e: () => KI,
      g: () => fI,
      k: () => aI
    });
    var AI = eI(4122);
    const XI = 5,
      aI = "[SCHEMATIC]",
      KI = 1024e4;

    function SI(II) {
      return II.endsWith(".bloxdschem") && (0, AI.u)(II.slice(0, -11) + ".ts") && II.length <= 64
    }

    function fI(II) {
      return Object.fromEntries(Object.keys(II).map((II => [II, aI])))
    }
  },
  42205: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);