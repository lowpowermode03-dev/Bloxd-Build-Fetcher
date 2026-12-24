export const id = 267;
export const ids = [267];
export const modules = {
  42288: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => ji
    });
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(5934),
      li = Ui(31),
      Gi = Ui(3165),
      Ii = Ui(5719),
      vi = Ui(2650),
      Si = Ui(22),
      Pi = Ui(2579),
      Di = Ui(42290),
      Zi = Ui(4056),
      Xi = Ui(5855),
      Qi = Ui(5209),
      zi = Ui(5201),
      Yi = Ui(5197),
      di = Ui(6882),
      si = Ui(42293),
      Oi = Ui(3137),
      ti = Ui(2659),
      Ti = Ui(42307);
    const qi = 15e3,
      gi = 6e4;
    Ui(42309);
    var ri = Ui(1366);

    function ki(ii) {
      for (let Ui = ii.length - 1; Ui >= 0; Ui--) {
        const ei = "string" === typeof(ui = ii[Ui]) ? ui : "str" in ui && "string" === typeof ui.str ? ui.str : "";
        if ("" !== ei.trim()) return ei
      }
      var ui;
      return ""
    }

    function ji(ii) {
      let {
        messages: ui,
        reportedPlayers: Ui,
        linesLimited: Ri = !1
      } = ii;
      const Wi = function(ii, ui) {
        const [Ui, Ri] = (0, ei.useState)(null), [Wi, mi] = (0, ei.useState)(0);
        (0, ei.useEffect)((() => {
          if (ui) return (0, Ti.h)((() => {
            Ri(performance.now())
          }))
        }), [ui]);
        const li = performance.now(),
          Gi = null !== Ui && li - Ui < gi,
          Ii = Math.min(Gi ? 6 : 3, ii.length);
        let vi = 0;
        for (; vi < Ii && li - ii[vi].receivedAt < qi;) vi++;
        const Si = vi > 0 ? ii[vi - 1].receivedAt + qi : 1 / 0,
          Pi = Math.min(Si, Gi ? Ui + gi : 1 / 0);
        return (0, ei.useEffect)((() => {
          if (!ui || Pi === 1 / 0) return;
          const ii = setTimeout((() => {
            mi((ii => ii + 1))
          }), Math.max(0, Math.ceil(Pi - performance.now())));
          return () => {
            clearTimeout(ii)
          }
        }), [ui, Pi, Wi]), ui ? vi : void 0
      }(ui, Ri);
      return (0, ri.jsx)(ri.Fragment, {
        children: ui.map(((ii, ui) => (0, ri.jsx)(ni, {
          message: ii,
          reportedPlayers: Ui,
          hidden: void 0 !== Wi && ui >= Wi
        }, ii.clientChatMsgId)))
      })
    }
    const ni = (0, ei.memo)((function(ii) {
      var ui;
      let {
        message: Ui,
        reportedPlayers: Ri,
        hidden: Ti
      } = ii;
      const qi = (0, ei.useRef)(null),
        [gi] = (0, ei.useState)(Oi.i),
        ji = (0, ei.useRef)(!1);
      ji.current ||= Ti;
      const {
        author: ni
      } = Ui, Vi = null === ni || void 0 === ni ? void 0 : ni.id, Hi = null !== (ui = null === ni || void 0 === ni ? void 0 : ni.name) && void 0 !== ui ? ui : void 0, Ei = (0, vi.d)(Hi), fi = null !== ni && void 0 !== ni && ni.profileEffect ? Zi.f[ni.profileEffect] : void 0, Ni = null !== ni && !ni.local, {
        worldCodeLineId: yi
      } = Ui, Ki = (0, ti.i)("hiddenPlayerNames", (ii => (0, Xi.o)(Ni, Hi, ii))), ci = null === Ui.serverChatMsgId || null === ni ? null : {
        text: ki(Ui.content),
        hiddenFromReplay: Ui.hiddenFromReplay,
        serverChatMsgId: Ui.serverChatMsgId,
        authorId: ni.id
      }, oi = (0, Ii.g)(Ni && null !== Hi && void 0 !== Hi ? Hi : null), Fi = (0, Yi.h)(qi);
      (0, ei.useEffect)((() => () => {
        Yi.c.closeIfOwner(qi)
      }), []);
      const xi = null !== ni && null !== yi,
        ai = [];
      Ni && null !== ci && !Ri.includes(Vi) && ai.push({
        icon: "flag",
        text: xi ? "general:reportPlayer" : "general:report",
        onClick: () => {
          li.h.dS("OpenReportMenu", {
            playerEId: Vi,
            playerName: Hi,
            Bv: ci,
            serverChatMsgId: ci.serverChatMsgId
          })
        }
      }), null !== yi && ai.push({
        icon: "flag",
        text: xi ? "general:reportGameMessage" : "general:report",
        onClick: () => {
          li.h.dS("OpenReportMenu", {
            playerEId: null,
            playerName: void 0,
            Bv: {
              text: (0, mi.i)(Ui.content),
              hiddenFromReplay: Ui.hiddenFromReplay
            },
            serverChatMsgId: yi
          })
        }
      });
      const Ai = Ni && void 0 !== Hi ? (0, di.e)(oi, Hi, ci) : [];
      return (0, ri.jsxs)("div", {
        ref: qi,
        className: Wi()("MessageWrapper", {
          ChatMsgSelectWrapper: Vi,
          Still: gi || ji.current,
          HiddenLine: Ti
        }),
        "data-replay-hidden": Ui.hiddenFromReplay ? "" : void 0,
        onContextMenu: Ki ? ii => {
          (0, Qi.d)(qi, ii, {
            ...(0, Xi.m)(Vi, Hi),
            showLocation: !1,
            status: null,
            extraActions: ai,
            moderationActions: (0, si.e)(Hi),
            friendRequestSource: "chat"
          }, Si.c.get("isTouchScreen"))
        } : void 0,
        onPointerDown: Ki ? ii => {
          (0, zi.d)(ii, (() => (0, Xi.m)(Vi, Hi).playerSocialPreview))
        } : void 0,
        children: [fi && (0, ri.jsx)(fi, {
          className: "ChatMessageBackground",
          simple: !0
        }), (Ni || null !== yi) && !Fi && (0, ri.jsx)(Di.d, {
          className: "ChatFloatingActions",
          triggerElementRef: qi,
          options: [...ai.map((ii => {
            let {
              icon: ui,
              text: Ui,
              onClick: ei
            } = ii;
            return {
              icon: ui,
              text: Ui,
              onPointerDown: ei
            }
          })), ...Ai, {
            icon: "user-plus",
            text: "socialBar:sendFriendRequest",
            onPointerDown: ii => {
              (0, Gi.h)(Hi, "chat")
            },
            analyticsClick: {
              id: "social.add_friend",
              value: "chat"
            },
            show: Ki && "blocked" !== oi
          }]
        }), (0, ri.jsx)(Pi.b, {
          text: Ui.content,
          friendBadgeFor: Ei ? Hi : void 0
        }, Ui.clientChatMsgId)]
      }, Ui.clientChatMsgId)
    }))
  },
  42465: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      CodeEditor: () => lR
    });
    var ei = Ui(80),
      Ri = Ui(31),
      Wi = Ui(1928),
      mi = Ui(476),
      li = Ui(2616),
      Gi = Ui(42471),
      Ii = Ui(42487),
      vi = Ui(2659),
      Si = Ui(3465),
      Pi = Ui(1399),
      Di = Ui(1557),
      Zi = Ui(7291),
      Xi = Ui(4538),
      Qi = Ui(1939),
      zi = Ui(121),
      Yi = Ui(2591),
      di = Ui(1956),
      si = Ui(1320),
      Oi = Ui.n(si),
      ti = Ui(1470),
      Ti = Ui(764),
      qi = Ui(780),
      gi = Ui(4533),
      ri = Ui(42495),
      ki = Ui(162),
      ji = Ui(41708),
      ni = Ui(171),
      Vi = Ui(1845),
      Hi = Ui(1807),
      Ei = Ui(1803),
      fi = Ui(4460),
      Ni = Ui(1366);

    function yi(ii) {
      let {
        peers: ui
      } = ii;
      const [Ui, Ri] = (0, ei.useState)(null), Wi = (0, vi.j)("players"), mi = (0, ei.useRef)(ui);
      ui.length > 0 && (mi.current = ui);
      const li = mi.current;
      return 0 === li.length ? null : (0, Ni.jsx)("div", {
        className: "CodeEditorPresence",
        children: li.map((ii => {
          var ui, ei;
          const mi = null !== (ui = null === (ei = Wi.byId[ii.playerId]) || void 0 === ei ? void 0 : ei.cosmetics) && void 0 !== ui ? ui : {};
          return (0, Ni.jsxs)("div", {
            className: Oi()("PresenceIcon", {
              Viewer: !ii.isEditor
            }),
            style: {
              backgroundColor: ii.colour
            },
            onMouseEnter: () => {
              Ri(ii.playerId)
            },
            onMouseLeave: () => {
              Ri(null)
            },
            children: [(0, Ni.jsx)(fi.b, {
              cosmetics: mi
            }), Ui === ii.playerId && (0, Ni.jsx)("div", {
              className: "PresenceTooltip",
              style: {
                backgroundColor: ii.colour
              },
              children: ii.playerName
            })]
          }, ii.playerId)
        }))
      })
    }
    var Ki = Ui(1125),
      ci = Ui(42491),
      oi = Ui(42290),
      Fi = Ui(42500);

    function xi(ii) {
      const ui = ii.split("/"),
        Ui = [];
      for (let ei = 1; ei < ui.length; ei++) Ui.push(ui.slice(0, ei).join("/"));
      return Ui
    }

    function ai(ii) {
      return ii.slice(ii.lastIndexOf("/") + 1)
    }
    var Ai = Ui(42493);
    const Mi = (0, ei.memo)((function(ii) {
      var ui;
      let {
        files: Ui,
        activePath: Ri,
        canEdit: Wi,
        directoryLinked: mi,
        pluginNames: li,
        activePluginName: Gi,
        activePluginFile: Ii,
        onSelect: vi,
        onSelectPlugin: Si,
        onCreate: Pi,
        onRename: Di,
        onRenameFolder: Zi,
        onDelete: Xi,
        onToggleDirectorySync: zi,
        schematics: Yi,
        onManageSchematic: di
      } = ii;
      const {
        t: si
      } = (0, ti.H)(), Oi = null !== (ui = (0, ri.c)(Ui)) && void 0 !== ui ? ui : qi.g, Ti = Object.keys(Ui), [ki, ni] = (0, ei.useState)((() => new Set)), Hi = function(ii, ui, Ui) {
        const ei = {
          folders: new Map,
          files: []
        };
        for (const mi of ii) {
          if (mi === ui) continue;
          let ii = ei;
          for (const ui of xi(mi)) {
            let Ui = ii.folders.get(ui);
            Ui || (Ui = {
              folders: new Map,
              files: []
            }, ii.folders.set(ui, Ui)), ii = Ui
          }
          ii.files.push(mi)
        }
        const Ri = [];
        ii.includes(ui) && Ri.push({
          kind: "file",
          path: ui,
          name: ai(ui),
          depth: 0
        });
        const Wi = (ii, ui) => {
          const ei = [...ii.folders.entries()].sort(((ii, ui) => {
            let [Ui] = ii, [ei] = ui;
            return Ui.localeCompare(ei)
          }));
          for (const [mi, li] of ei) {
            const ii = Ui.has(mi);
            Ri.push({
              kind: "folder",
              path: mi,
              name: ai(mi),
              depth: ui,
              collapsed: ii
            }), ii || Wi(li, ui + 1)
          }
          ii.files.sort(((ii, ui) => ii.localeCompare(ui)));
          for (const Ui of ii.files) Ri.push({
            kind: "file",
            path: Ui,
            name: ai(Ui),
            depth: ui
          })
        };
        return Wi(ei, 0), Ri
      }(Ti, Oi, ki);
      (0, ei.useEffect)((() => {
        ni((ii => {
          const ui = new Set(ii);
          let Ui = !1;
          for (const ei of xi(Ri)) Ui = ui.delete(ei) || Ui;
          return Ui ? ui : ii
        }))
      }), [Ri]);
      const fi = Ti.length >= ji.B,
        yi = (ii, ui) => {
          if (ii.length > gi.p) return `Path must be at most ${gi.p} characters`;
          if (!(0, gi.o)(ii)) return "Use a relative .js, .ts, or .d.ts path, e.g. lib/util.js";
          if ("index.d.ts" === ii) return "index.d.ts cannot be the world-code entry";
          const ei = !!ui && (0, ri.g)(ui, ii);
          if (ui && (0, ri.j)(ui) && !ei) return `Cannot rename ${ui} (only swapping ${qi.g} and ${qi.i} is allowed)`;
          if (ii in Ui) return "A file with that path already exists";
          if ((0, ri.j)(ii) && !ei) {
            if ((ii === qi.g ? qi.i : qi.g) in Ui) return `World code cannot have both ${qi.g} and ${qi.i}`
          }
          return null
        },
        Ki = ii => {
          Ei.NotificationProvider.showInputPopup({
            title: "codeEditor:newFile",
            subtitle: "codeEditor:newFilePathHint",
            placeholderText: "lib/util.js",
            initialValue: void 0 === ii ? void 0 : `${ii}/`,
            submitText: "general:create",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${Ai.e}`,
            validate: ii => yi(ii)
          }).getResult().then((ii => {
            "notificationTornDown" !== ii && null !== ii && "submit" === ii.type && Pi(ii.value)
          }))
        },
        oi = ii => {
          Ei.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFile",
            subtitle: "codeEditor:newFilePathHint",
            initialValue: ii,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${Ai.e}`,
            validate: ui => ui === ii ? "That is already the file's path" : yi(ui, ii)
          }).getResult().then((ui => {
            "notificationTornDown" !== ui && null !== ui && "submit" === ui.type && Di(ii, ui.value)
          }))
        },
        Mi = ii => {
          const ui = ii => ii.replace(/\/+$/, "");
          Ei.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFolder",
            subtitle: "codeEditor:renameFolderHint",
            initialValue: ii,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${Ai.e}`,
            validate: Ui => {
              const ei = ui(Ui);
              if (ei === ii) return "That is already the folder's path";
              for (const [ui, Ri] of(0, ri.o)(Ti, ii, ei)) {
                const ii = yi(Ri, ui);
                if (null !== ii) return ii
              }
              return null
            }
          }).getResult().then((Ui => {
            "notificationTornDown" !== Ui && null !== Ui && "submit" === Ui.type && Zi(ii, ui(Ui.value))
          }))
        },
        bi = ii => {
          Ei.NotificationProvider.showPromptPopup({
            title: "codeEditor:deleteFile",
            subtitle: "codeEditor:deleteFileConfirm",
            textOpts: {
              subtitle: {
                path: ii
              }
            },
            confirmText: "general:delete",
            tone: "destructive",
            cancelText: "general:cancel",
            middleScreenPopupContainerClassName: Ai.e
          }).getResult().then((ui => {
            !0 === ui && Xi(ii)
          }))
        };
      return (0, Ni.jsxs)("div", {
        className: "CodeEditorFileTree",
        children: [(0, Ni.jsxs)("div", {
          className: "FileTreeHeader",
          children: [(0, Ni.jsx)("span", {
            children: "Files"
          }), Wi && !fi && (0, Ni.jsx)(Qi.p, {
            className: "FileTreeHeaderButton",
            onClick: () => {
              Ki()
            },
            children: (0, Ni.jsx)(Vi.e, {
              name: "plus"
            })
          })]
        }), (0, Ni.jsxs)("div", {
          className: "FileTreeList",
          children: [Hi.map((ii => {
            const ui = ii.path;
            if ("folder" === ii.kind) return (0, Ni.jsx)(wi, {
              path: ui,
              name: ii.name,
              depth: ii.depth,
              collapsed: ii.collapsed,
              onToggle: () => {
                var ii;
                ii = ui, ni((ui => {
                  const Ui = new Set(ui);
                  return Ui.delete(ii) || Ui.add(ii), Ui
                }))
              },
              canCreate: Wi && !fi,
              canRename: Wi,
              onCreate: Ki,
              onRename: Mi
            }, `folder:${ui}`);
            const ei = (0, ri.j)(ui),
              mi = qi.g in Ui && qi.i in Ui,
              li = !ei || mi,
              Ii = null === Gi && ui === Ri;
            return (0, Ni.jsx)(Li, {
              path: ui,
              label: ii.name,
              depth: ii.depth,
              isActive: Ii,
              canRename: Wi,
              onSelect: vi,
              onRename: oi,
              onDelete: bi,
              canDelete: li && Wi
            }, ui)
          })), (0, Ni.jsxs)("div", {
            className: "FileTreeHeader Secondary",
            children: [(0, Ni.jsxs)("span", {
              children: ["Schematics (", Object.keys(Yi).length, "/", Fi.f, ")"]
            }), Wi && (0, Ni.jsx)(Qi.p, {
              className: "FileTreeHeaderButton",
              disabled: Object.keys(Yi).length >= Fi.f,
              onClick: () => {
                di("")
              },
              children: (0, Ni.jsx)(Vi.e, {
                name: "plus"
              })
            })]
          }), Object.keys(Yi).sort().map((ii => (0, Ni.jsx)(Li, {
            path: ii,
            isActive: !1,
            canRename: !1,
            canDelete: !1,
            onSelect: di
          }, ii))), li.length > 0 && (0, Ni.jsxs)(Ni.Fragment, {
            children: [(0, Ni.jsx)("div", {
              className: "FileTreeHeader Secondary",
              children: (0, Ni.jsx)("span", {
                children: "Plugins"
              })
            }), li.map((ii => {
              var ui;
              const Ui = ci.g[ii],
                ei = Object.keys(null !== (ui = null === Ui || void 0 === Ui ? void 0 : Ui.files) && void 0 !== ui ? ui : {
                  "index.ts": ""
                }).sort(((ii, ui) => "index.ts" === ii ? -1 : "index.ts" === ui ? 1 : ii.localeCompare(ui)));
              return (0, Ni.jsxs)("div", {
                children: [(0, Ni.jsx)("div", {
                  className: "FileTreePluginName",
                  children: (0, ri.v)(ii)
                }), ei.map((ui => (0, Ni.jsx)(Li, {
                  path: ui,
                  nested: !0,
                  isActive: Gi === ii && Ii === ui,
                  canRename: !1,
                  onSelect: () => {
                    Si(ii, ui)
                  },
                  canDelete: !1
                }, ui)))]
              }, ii)
            }))]
          })]
        }), (0, Ni.jsx)("div", {
          className: "FileTreeFooter",
          children: (0, Ni.jsx)(Qi.e, {
            className: "FileTreeFooterButton",
            onClick: zi,
            children: si(mi ? "codeEditor:directorySyncUnlink" : "codeEditor:directorySyncLink")
          })
        })]
      })
    }));

    function bi(ii) {
      return ii > 0 ? {
        className: "Indented",
        style: {
          "--tree-depth": ii
        }
      } : {
        className: void 0,
        style: void 0
      }
    }

    function Ji(ii) {
      let {
        depth: ui
      } = ii;
      return (0, Ni.jsx)(Ni.Fragment, {
        children: Array.from({
          length: ui
        }, ((ii, ui) => (0, Ni.jsx)("span", {
          className: "FileTreeIndentGuide",
          style: {
            "--guide-level": ui
          }
        }, ui)))
      })
    }

    function wi(ii) {
      let {
        path: ui,
        name: Ui,
        depth: ei,
        collapsed: Ri,
        onToggle: Wi,
        canCreate: mi,
        canRename: li,
        onCreate: Gi,
        onRename: Ii
      } = ii;
      const vi = [];
      mi && vi.push({
        icon: "plus",
        text: "codeEditor:newFile",
        onPointerDown: () => {
          Gi(ui)
        }
      }), li && vi.push({
        icon: "pen",
        text: "codeEditor:renameFolder",
        onPointerDown: () => {
          Ii(ui)
        }
      });
      const Si = bi(ei);
      return (0, Ni.jsxs)("div", {
        className: Oi()("FileTreeItem FileTreeFolder", Si.className),
        style: Si.style,
        children: [(0, Ni.jsx)(Ji, {
          depth: ei
        }), (0, Ni.jsxs)("button", {
          type: "button",
          className: "FileTreeItemName",
          "aria-expanded": !Ri,
          onClick: Wi,
          children: [(0, Ni.jsx)(Vi.e, {
            className: "FileTreeFolderCaret",
            name: Ri ? "caret-right" : "caret-down"
          }), (0, Ni.jsx)(Vi.e, {
            className: "FileTreeFolderIcon",
            name: Ri ? "folder" : "folder-open"
          }), Ui]
        }), (0, Ni.jsx)(Bi, {
          path: ui,
          actions: vi
        })]
      })
    }

    function Bi(ii) {
      let {
        path: ui,
        actions: Ui
      } = ii;
      const Ri = (0, ei.useRef)(null);
      return 0 === Ui.length ? null : (0, Ni.jsxs)("div", {
        ref: Ri,
        className: "FileTreeItemActions",
        children: [(0, Ni.jsx)("button", {
          type: "button",
          className: "FileTreeActionMenuButton",
          "aria-label": `Actions for ${ui}`,
          children: (0, Ni.jsx)(Vi.e, {
            name: "ellipsis"
          })
        }), (0, Ni.jsx)(oi.d, {
          triggerElementRef: Ri,
          options: Ui
        })]
      })
    }

    function Li(ii) {
      let {
        path: ui,
        label: Ui = ui,
        depth: ei = 0,
        isActive: Ri,
        canRename: Wi,
        onSelect: mi,
        onRename: li,
        onDelete: Gi,
        canDelete: Ii,
        nested: vi
      } = ii;
      const Si = [];
      Wi && li && Si.push({
        icon: "pen",
        text: "codeEditor:rename",
        onPointerDown: () => {
          li(ui)
        }
      }), Ii && Gi && Si.push({
        icon: "xmark",
        text: "general:delete",
        onPointerDown: () => {
          Gi(ui)
        }
      });
      const Pi = bi(ei);
      return (0, Ni.jsxs)("div", {
        className: Oi()("FileTreeItem", Pi.className, {
          Active: Ri,
          Nested: vi
        }),
        style: Pi.style,
        children: [(0, Ni.jsx)(Ji, {
          depth: ei
        }), (0, Ni.jsx)("button", {
          type: "button",
          className: "FileTreeItemName",
          title: Ui === ui ? void 0 : ui,
          onClick: () => {
            mi(ui)
          },
          children: Ui
        }), (0, Ni.jsx)(Bi, {
          path: ui,
          actions: Si
        })]
      })
    }
    async function Ci(ii) {
      const ui = (0, ri.c)(ii);
      if (!ui || "" === ii[ui].trim()) return [];
      const {
        collectImportedWorldCodePluginNames: ei
      } = await Promise.all([Ui.e(363), Ui.e(364)]).then((() => Ui(55137)));
      return (0, ci.d)(ei(ii))
    }
    var iu = Ui(42504),
      uu = Ui(458),
      Uu = Ui(1590);

    function eu(ii, ui) {
      const Ui = Object.keys(ii),
        ei = Object.keys(ui);
      if (Ui.length !== ei.length) return !1;
      for (const Ri of Ui)
        if (!(Ri in ui) || ii[Ri] !== ui[Ri]) return !1;
      return !0
    }

    function Ru(ii, ui) {
      const Ui = [],
        ei = [],
        Ri = [];
      for (const Wi of Object.keys(ui)) Wi in ii ? ii[Wi] !== ui[Wi] && Ri.push(Wi) : Ui.push(Wi);
      for (const Wi of Object.keys(ii)) Wi in ui || ei.push(Wi);
      return Ui.sort(), ei.sort(), Ri.sort(), {
        creates: Ui,
        deletes: ei,
        updates: Ri
      }
    }

    function Wu(ii, ui) {
      var Ui;
      const ei = {
          ...ii
        },
        Ri = (0, ri.c)(ui),
        Wi = (0, ri.c)(ei);
      if (qi.g in ei && qi.i in ei) {
        const ii = null !== Ri && void 0 !== Ri ? Ri : qi.i,
          Ui = ii === qi.g ? qi.i : qi.g;
        var mi;
        if (!(ii in ei)) ei[ii] = null !== (mi = ui[ii]) && void 0 !== mi ? mi : "";
        return delete ei[Ui], ei
      }
      var li;
      return Ri && !(Ri in ei) ? (Wi || (ei[Ri] = null !== (li = ui[Ri]) && void 0 !== li ? li : ""), ei) : (Wi || Ri || (ei[qi.g] = null !== (Ui = ei[qi.g]) && void 0 !== Ui ? Ui : "", delete ei[qi.i]), ei)
    }

    function mu(ii, ui) {
      const Ui = (0, ri.c)(ui),
        ei = qi.g in ui && qi.i in ui;
      return ii.filter((ii => !(0, ri.j)(ii) || (!!ei || Ui !== ii)))
    }
    async function lu(ii, ui, ei) {
      const Ri = ii.getLobbyFiles(),
        Wi = (0, ji.o)(ei, (0, ri.p)(Ri, ui)),
        mi = await ii.ensureJoined(ui),
        Gi = (0, gi.t)(mi.docKey);
      if (mi.doc === Wi) return;
      for (let Ui = 0; Ui < 100; Ui++) {
        const Ui = ii.getCollabSnapshot();
        if (Ui && (0, gi.t)(Ui.docKey) === Gi && ii.getActivePath() === ui) {
          if (ii.replaceActiveDoc(Gi, Wi)) return;
          await (0, uu.I)(40)
        } else await (0, uu.I)(40)
      }
      const {
        ChangeSet: Ii
      } = await Ui.e(360).then((() => Ui(54751))), vi = ii.getCollabSnapshot(), Di = vi && (0, gi.t)(vi.docKey) === Gi ? vi : mi;
      await async function(ii, ui, Ui, ei) {
        const Ri = ii.of({
            from: 0,
            to: Ui.length,
            insert: ei
          }, Ui.length),
          Wi = JSON.stringify([{
            clientID: ui.clientID,
            changes: Ri.toJSON()
          }]),
          mi = (0, gi.t)(ui.docKey);
        Wi.length <= gi.f ? li.gameBridge.send("sendCodeCollab", {
          kU: gi.c.Push,
          jU: mi,
          nU: ui.version,
          EU: Wi
        }) : await (0, Pi.postJsonWithMetricsCookiesAndJsonResponse)(`${ui.httpConfig.gsUrl}/code/collab-push`, Si.i["collab-push"].toBuffer({
          gameNameWithVariation: ui.httpConfig.gameNameWithVariation,
          lobbyName: ui.httpConfig.lobbyName,
          docKey: mi,
          version: ui.version,
          updates: Wi
        }), {
          retries: 0
        })
      }(Ii, Di, Di.doc, Wi)
    }
    class Gu {
      constructor(ii) {
        this.handle = null, this.lastSynced = {}, this.lastLobbySeen = null, this.pendingDocText = new Map, this.flushingDocText = !1, this.recheckingDisk = !1, this.stopWatch = null, this.lobbyPollTimer = null, this.running = !1, this.applying = !1, this.reconcileSettled = !1, this.reconcileInFlight = !1, this.linked = !1, this.scaffoldedPluginNamesKey = null, this.scaffoldingLocalTypes = Promise.resolve(), this.bridge = void 0, this.bridge = ii
      }
      async writeLobbyFiles(ii) {
        const ui = {
            ...this.bridge.getLobbyFiles()
          },
          Ui = {
            ...ui
          };
        for (const {
            path: Wi,
            text: mi
          }
          of ii) Ui[Wi] = mi;
        if (!ii.every((ii => {
            let {
              path: ui,
              text: ei
            } = ii;
            return (0, ji.o)(ei, (0, ri.p)(Ui, ui)) === ei
          }))) return !1;
        const ei = [];
        try {
          for (const {
              path: ui,
              text: Ui
            }
            of ii) ei.push(ui), ui in this.bridge.getLobbyFiles() || (this.bridge.createFile(ui, {
            focus: !1
          }), await this.bridge.waitForLobbyPath(ui, !0)), await lu(this.bridge, ui, Ui)
        } catch (Ri) {
          for (const ii of ei) ii in ui ? await lu(this.bridge, ii, ui[ii]).catch((ui => {
            console.error("World Code AI: couldn't put back", ii, ui)
          })) : this.bridge.deleteFile(ii);
          throw Ri
        }
        return !0
      }
      isLinked() {
        return this.linked
      }
      async linkFolder() {
        if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), !1;
        const ii = await (0, iu.u)(this.bridge.getStorageKey());
        return !!ii && (this.handle = ii, this.linked = !0, this.reconcileSettled = !1, await this.scaffoldLocalTypes(ii), !0)
      }
      async unlinkFolder() {
        const ii = this.bridge.getStorageKey();
        this.pendingDocText.clear(), this.stopContinuousSync(), this.handle = null, this.linked = !1, this.reconcileSettled = !1, this.lastSynced = {}, this.lastLobbySeen = null, this.scaffoldedPluginNamesKey = null, await (0, iu.d)(ii), this.bridge.onUnlinked()
      }
      async tryRestoreHandle() {
        const ii = this.bridge.getStorageKey(),
          ui = await (0, iu.t)(ii);
        return !!ui && (!!await (0, iu.i)(ui, "readwrite") && (this.handle = ui, this.linked = !0, await (0, iu.C)(ii, ui), await this.scaffoldLocalTypes(ui), !0))
      }
      scaffoldLocalTypes(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.bridge.getLobbyFiles();
        return this.scaffoldingLocalTypes = this.scaffoldingLocalTypes.then((async () => {
          try {
            const ei = (await Ci(ui)).map((ii => ci.g[ii])),
              Ri = ei.map((ii => {
                var ui;
                return `${ii.name}:${Object.keys(null!==(ui=null===ii||void 0===ii?void 0:ii.files)&&void 0!==ui?ui:{}).sort().join(",")}`
              })).join("\0");
            if (this.scaffoldedPluginNamesKey === Ri) return;
            const {
              ensureLocalBloxdTypes: Wi
            } = await Promise.all([Ui.e(119), Ui.e(361), Ui.e(368)]).then((() => Ui(55142)));
            await Wi(ii, ei), this.scaffoldedPluginNamesKey = Ri
          } catch (ei) {
            console.error("[WorldCodeDirectorySync] Failed to scaffold local @bloxd types", ei)
          }
        })), this.scaffoldingLocalTypes
      }
      async startWhenReady() {
        this.linked && this.handle && !this.running && !this.reconcileInFlight && this.bridge.getCollabSnapshot() && (this.reconcileSettled ? this.beginWatch() : await this.runInitialReconcileAndSync())
      }
      stopContinuousSync() {
        this.flushDocTextToDisk(), this.running = !1, this.stopWatch && (this.stopWatch(), this.stopWatch = null), this.lobbyPollTimer && (clearInterval(this.lobbyPollTimer), this.lobbyPollTimer = null)
      }
      async onLobbyFilesChanged(ii) {
        this.handle && await this.scaffoldLocalTypes(this.handle, ii), this.running && this.handle && !this.applying && await this.applyRemoteTreeToDisk(ii)
      }
      async onDocTextChanged(ii, ui) {
        if (!this.handle) return;
        const Ui = [this.scaffoldLocalTypes(this.handle, {
          ...this.bridge.getLobbyFiles(),
          [ii]: ui
        })];
        this.running && (this.pendingDocText.set(ii, ui), Ui.push(this.flushDocTextToDisk())), await Promise.all(Ui)
      }
      async flushDocTextToDisk() {
        if (this.flushingDocText || this.applying || !this.handle || 0 === this.pendingDocText.size) return;
        const ii = this.handle;
        this.flushingDocText = !0, this.applying = !0;
        try {
          for (; this.pendingDocText.size > 0;) {
            const ui = [...this.pendingDocText];
            this.pendingDocText.clear();
            for (const [Ui, ei] of ui) this.lastSynced[Ui] !== ei && (await (0, iu.J)(ii, Ui, ei), this.lastSynced = {
              ...this.lastSynced,
              [Ui]: ei
            })
          }
        } catch (ui) {
          console.error("[WorldCodeDirectorySync] Failed to write remote doc to disk", ui), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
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
            await this.onDiskFilesChanged(await (0, iu.v)(this.handle))
          } catch (ii) {
            console.error("[WorldCodeDirectorySync] Failed to re-check disk after sync", ii)
          } finally {
            this.recheckingDisk = !1
          }
        }
      }
      async runInitialReconcileAndSync() {
        if (this.handle && !this.reconcileInFlight) {
          this.reconcileInFlight = !0;
          try {
            if (!await (0, iu.i)(this.handle, "readwrite")) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncPermissionDenied"), "warning"), void(this.reconcileSettled = !0);
            await this.bridge.pullLobbyFiles();
            const ui = this.bridge.getLobbyFiles(),
              Ui = await (0, iu.v)(this.handle);
            for (const ii of Object.keys(ui).filter(Fi.c)) {
              if (Ui[ii] === iu.o) return void this.bridge.setMessage(`Move ${ii} outside the linked folder before syncing its placeholder.`, "warning");
              Ui[ii] = Fi.o
            }
            if (eu(Ui, ui)) {
              for (const ii of Object.keys(ui).filter(Fi.c)) await (0, iu.J)(this.handle, ii, Fi.o);
              return this.lastSynced = {
                ...Ui
              }, void this.beginWatch()
            }
            const ei = await this.promptReconcile(function(ii) {
              return null !== (0, ri.c)(ii)
            }(Ui));
            if ("unlink" === ei) return void await this.unlinkFolder();
            if ("dismissed" === ei) return void(this.reconcileSettled = !0);
            this.applying = !0;
            try {
              if ("local" === ei) {
                if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), void(this.reconcileSettled = !0);
                await this.applyLocalTreeToLobby(Ui);
                for (const ii of Object.keys(ui).filter(Fi.c)) await (0, iu.J)(this.handle, ii, Fi.o);
                this.lastSynced = {
                  ...await (0, iu.v)(this.handle)
                }
              } else await (0, iu.M)(this.handle, ui), this.lastSynced = {
                ...ui
              }
            } catch (ii) {
              return console.error("[WorldCodeDirectorySync] Reconcile failed", ii), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning"), void(this.reconcileSettled = !0)
            } finally {
              this.applying = !1, this.settleAfterApplying()
            }
            this.beginWatch()
          } finally {
            this.reconcileInFlight = !1
          }
        }
      }
      async promptReconcile(ii) {
        return await new Promise((ui => {
          const Ui = [{
              choice: "local",
              Button: Qi.e,
              labelKey: "directorySyncUseLocal",
              descriptionKey: "directorySyncUseLocalDescription"
            }, {
              choice: "live",
              Button: Qi.e,
              labelKey: "directorySyncUseLive",
              descriptionKey: "directorySyncUseLiveDescription"
            }, {
              choice: "unlink",
              Button: Qi.e,
              labelKey: "directorySyncUseUnlink",
              descriptionKey: "directorySyncUseUnlinkDescription"
            }],
            ei = (0, Ni.jsxs)("div", {
              className: "CodeEditorDirectorySyncPrompt",
              children: [(0, Ni.jsx)(Uu.c, {
                children: this.bridge.t("codeEditor:directorySyncDifferTitle")
              }), (0, Ni.jsx)("div", {
                className: "CodeEditorDirectorySyncPromptBody",
                children: ii ? this.bridge.t("codeEditor:directorySyncDifferBody") : this.bridge.t("codeEditor:directorySyncLocalInvalidEntry")
              }), (0, Ni.jsx)("div", {
                className: "CodeEditorDirectorySyncOptions",
                children: Ui.filter((ui => "local" !== ui.choice || ii)).map((ii => {
                  let {
                    choice: Ui,
                    Button: ei,
                    labelKey: Wi,
                    descriptionKey: mi
                  } = ii;
                  return (0, Ni.jsxs)("div", {
                    className: "CodeEditorDirectorySyncOption",
                    children: [(0, Ni.jsx)(ei, {
                      className: "CodeEditorButton",
                      onClick: () => {
                        (ii => {
                          Ri.tearDownNotification(), ui(ii)
                        })(Ui)
                      },
                      children: this.bridge.t(`codeEditor:${Wi}`)
                    }), (0, Ni.jsx)("div", {
                      className: "CodeEditorDirectorySyncOptionDescription",
                      children: this.bridge.t(`codeEditor:${mi}`)
                    })]
                  }, Ui)
                }))
              })]
            }),
            Ri = Ei.NotificationProvider.showCustomPopup({
              body: ei,
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "worldCodeDirectorySync",
              middleScreenPopupContainerClassName: Ai.e
            });
          Ri.getResult().then((ii => {
            "notificationTornDown" === ii && ui("dismissed")
          }))
        }))
      }
      beginWatch() {
        this.handle && (this.stopContinuousSync(), this.reconcileSettled = !0, this.running = !0, this.stopWatch = (0, iu.D)(this.handle, (ii => {
          this.onDiskFilesChanged(ii)
        })), this.lobbyPollTimer = setInterval((() => {
          this.pollRemoteLobbyFiles()
        }), 2e3))
      }
      async pollRemoteLobbyFiles() {
        if (this.running && !this.applying) try {
          await this.bridge.pullLobbyFiles()
        } catch (ii) {
          console.error("[WorldCodeDirectorySync] Lobby poll failed", ii)
        }
      }
      async onDiskFilesChanged(ii) {
        if (!this.running || !this.handle || this.applying) return;
        if (!this.bridge.canEditCode()) return;
        const ui = this.bridge.getLobbyFiles();
        let Ui = Wu(ii, this.lastSynced);
        for (const Wi in ui)
          if ((0, Fi.c)(Wi) && Ui[Wi] === iu.o) return void this.bridge.setMessage("Move binary schematic files outside the linked folder. Add them through the Code Editor.", "warning");
        const ei = Object.keys(Ui).filter((ii => (0, Fi.c)(ii) && !(ii in ui)));
        ei.length > 0 && this.bridge.setMessage("Add or rename schematics in the Code Editor. Unknown local schematic files are not uploaded.", "warning");
        for (const Wi of Object.keys(ui).filter(Fi.c))(Wi in Ui || ei.length > 0 || !(Wi in this.lastSynced)) && (Ui[Wi] = Fi.o);
        if (!eu(Ui, ii)) {
          this.applying = !0;
          try {
            await this.persistEntryRepair(ii, Ui), Ui = Wu(await (0, iu.v)(this.handle), this.lastSynced)
          } finally {
            this.applying = !1
          }
        }
        if (!eu(Ui, this.lastSynced)) {
          this.applying = !0;
          try {
            const ii = Ru(this.lastSynced, Ui);
            if (await this.pushDiskDeltaToLobby(Ui, ui), null !== this.lastLobbySeen)
              for (const Ui of [...ii.creates, ...ii.updates, ...ii.deletes])(0, Fi.c)(Ui) || (Ui in ui ? this.lastLobbySeen[Ui] = ui[Ui] : delete this.lastLobbySeen[Ui]);
            this.lastSynced = {
              ...Ui
            }
          } catch (Ri) {
            console.error("[WorldCodeDirectorySync] Disk\u2192lobby sync failed", Ri), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async persistEntryRepair(ii, ui) {
        if (this.handle) {
          for (const Ui of Object.keys(ii)) Ui in ui || await (0, iu.y)(this.handle, Ui);
          for (const [Ui, ei] of Object.entries(ui)) ii[Ui] !== ei && await (0, iu.J)(this.handle, Ui, ei)
        }
      }
      async applyRemoteTreeToDisk(ii) {
        if (!this.handle) return;
        const ui = this.lastLobbySeen;
        if (null === ui) return void(this.lastLobbySeen = {
          ...ii
        });
        const Ui = Object.keys(ii).filter((Ui => ui[Ui] !== ii[Ui])),
          ei = Object.keys(ui).filter((ui => !(ui in ii)));
        if (0 !== Ui.length || 0 !== ei.length) {
          this.applying = !0;
          try {
            for (const ui of [...ei, ...Ui]) try {
              if (ui in ii) await (0, iu.J)(this.handle, ui, ii[ui]), this.lastSynced = {
                ...this.lastSynced,
                [ui]: ii[ui]
              }, this.lastLobbySeen = {
                ...this.lastLobbySeen,
                [ui]: ii[ui]
              };
              else {
                await (0, iu.y)(this.handle, ui);
                const ii = {
                  ...this.lastSynced
                };
                delete ii[ui], this.lastSynced = ii;
                const Ui = {
                  ...this.lastLobbySeen
                };
                delete Ui[ui], this.lastLobbySeen = Ui
              }
            } catch (Ri) {
              console.error("[WorldCodeDirectorySync] Lobby\u2192disk sync failed", Ri), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
            }
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async renameLobbyEntryIfSwitched(ii, ui) {
        const Ui = function(ii, ui) {
          const Ui = (0, ri.c)(ii),
            ei = (0, ri.c)(ui);
          return Ui && ei && Ui !== ei ? {
            from: Ui,
            to: ei
          } : null
        }(ii, ui);
        return !!Ui && (this.bridge.renameFile(Ui.from, Ui.to), await this.bridge.waitForLobbyPath(Ui.to, !0), !0)
      }
      async applyLocalTreeToLobby(ii) {
        var ui;
        const Ui = this.bridge.getActivePath();
        await this.renameLobbyEntryIfSwitched(this.bridge.getLobbyFiles(), ii);
        const ei = this.bridge.getLobbyFiles(),
          Ri = Ru(ei, ii),
          Wi = mu(Ri.deletes, ei);
        for (const Ii of Ri.creates)(0, Fi.c)(Ii) || (this.bridge.createFile(Ii, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(Ii, !0));
        for (const Ii of Wi)(0, Fi.c)(Ii) || (this.bridge.deleteFile(Ii), await this.bridge.waitForLobbyPath(Ii, !1));
        if (!(0, ri.c)(this.bridge.getLobbyFiles()) && !(0, ri.c)(ii)) {
          if (this.bridge.createFile(qi.g, {
              focus: !1
            }), await this.bridge.waitForLobbyPath(qi.g, !0), !this.handle) return;
          await (0, iu.J)(this.handle, qi.g, ""), ii = {
            ...ii,
            [qi.g]: ""
          }
        }
        const mi = this.bridge.getLobbyFiles();
        for (const Ii of Object.keys(ii))(0, Fi.c)(Ii) || mi[Ii] !== ii[Ii] && await lu(this.bridge, Ii, ii[Ii]);
        const li = this.bridge.getLobbyFiles(),
          Gi = Ui in li ? Ui : null !== (ui = (0, ri.c)(li)) && void 0 !== ui ? ui : qi.g;
        await this.bridge.ensureJoined(Gi)
      }
      async pushDiskDeltaToLobby(ii, ui) {
        const Ui = this.bridge.getActivePath(),
          ei = await this.renameLobbyEntryIfSwitched(ui, ii) ? this.bridge.getLobbyFiles() : ui,
          Ri = Ru(this.lastSynced, ii),
          Wi = mu(Ri.deletes, ei).filter((ii => ii in ei));
        for (const mi of Ri.creates)(0, Fi.c)(mi) || (mi in this.bridge.getLobbyFiles() || (this.bridge.createFile(mi, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(mi, !0)), await lu(this.bridge, mi, ii[mi]));
        for (const mi of Wi)(0, Fi.c)(mi) ? await this.bridge.deleteSchematic(mi) : (this.bridge.deleteFile(mi), await this.bridge.waitForLobbyPath(mi, !1));
        for (const mi of Ri.updates)(0, Fi.c)(mi) || await lu(this.bridge, mi, ii[mi]);
        Ui in this.bridge.getLobbyFiles() && this.bridge.getActivePath() !== Ui && await this.bridge.ensureJoined(Ui)
      }
    }
    var Iu = Ui(1478);

    function vu() {
      const {
        websocketUrl: ii,
        gameNameWithVariation: ui,
        lobbyName: Ui
      } = li.gameBridge.latest("connectedGame");
      return {
        gsUrl: Iu.clientSideServerUrls.getHttpUrlFromWebSocketUrl(ii),
        gameNameWithVariation: ui,
        lobbyName: Ui
      }
    }
    async function Su(ii) {
      const {
        gsUrl: ui,
        gameNameWithVariation: Ui,
        lobbyName: ei
      } = vu();
      return await (0, Pi.postBinaryWithMetricsCookiesAndCustomResponse)(`${ui}/code/schematics`, Si.Db.schematics.toBuffer({
        gameNameWithVariation: Ui,
        lobbyName: ei,
        request: JSON.stringify(ii)
      }), {
        retries: 0
      }, Pi.HttpPayloadType.json)
    }
    var Pu = Ui(433),
      Du = Ui(2304),
      Zu = Ui(38896);

    function Xu(ii) {
      let {
        path: ui,
        revision: Ui
      } = ii;
      const [Ri, Wi] = (0, ei.useState)(""), [mi, li] = (0, ei.useState)(!1), [Gi, Ii] = (0, ei.useState)(0);
      return (0, ei.useEffect)((() => {
        let ii = !1;
        return Wi(""), li(!1), Su({
          action: "preview",
          path: ui
        }).then((ui => {
          ii || Wi(`data:image/webp;base64,${ui.previewBase64}`)
        })).catch((ui => {
          console.error("Could not load schematic preview", ui), ii || li(!0)
        })), () => {
          ii = !0
        }
      }), [ui, Ui, Gi]), (0, Ni.jsxs)("div", {
        className: "SchematicPreview",
        children: [Ri && (0, Ni.jsx)("img", {
          src: Ri,
          alt: `Preview of ${ui}`
        }), !Ri && !mi && (0, Ni.jsx)(di.e, {
          loaderType: "Secondary"
        }), mi && (0, Ni.jsxs)(Ni.Fragment, {
          children: [(0, Ni.jsx)("div", {
            className: "SmallTextLight",
            role: "status",
            children: "Preview unavailable."
          }), (0, Ni.jsx)(Qi.e, {
            onClick: () => {
              Ii(Gi + 1)
            },
            children: "Retry preview"
          })]
        })]
      })
    }
    var Qu = Ui(6413);

    function zu(ii) {
      var ui;
      let {
        initialPath: Ui,
        onChanged: Ri,
        onClose: Wi
      } = ii;
      const mi = "" === Ui,
        [li, Gi] = (0, ei.useState)(null),
        [Ii, vi] = (0, ei.useState)(Ui),
        [Si, Di] = (0, ei.useState)(!1),
        [Zi, Xi] = (0, ei.useState)(!1),
        [zi, Yi] = (0, ei.useState)(null),
        [di, si] = (0, ei.useState)(!1),
        [Oi, ti] = (0, ei.useState)(""),
        Ti = (0, ei.useRef)(null),
        qi = (0, ei.useRef)(!1),
        gi = (0, ei.useRef)(!0);
      (0, ei.useEffect)((() => (gi.current = !0, Su({
        action: "state"
      }).then((ii => {
        gi.current && Gi(ii)
      })).catch((ii => {
        console.error("Could not load schematic assets", ii), gi.current && ti("Could not load schematics. Reopen this panel to retry.")
      })), () => {
        gi.current = !1
      })), []);
      const ri = null === li || void 0 === li ? void 0 : li.assets[Ui],
        ki = Object.keys(null !== (ui = null === li || void 0 === li ? void 0 : li.assets) && void 0 !== ui ? ui : {}).length,
        ji = Ii.trim(),
        ni = ji ? (0, Fi.c)(ji) ? null !== li && void 0 !== li && li.assets[ji] && (mi || ji !== Ui) ? "A schematic already uses that path." : "" : "Use a relative path ending in .bloxdschem." : "",
        Vi = !!ji && !ni && (mi ? ki < Fi.f : ji !== Ui),
        Hi = di || !li;
      async function Ei(ii) {
        if (!qi.current && gi.current) {
          qi.current = !0, si(!0), ti("");
          try {
            const ui = await Su({
              ...ii,
              expectedRevision: li.revision
            });
            Ri(ui), gi.current && Wi()
          } catch (Ui) {
            var ui;
            if (console.error("Schematic asset operation failed", Ui), gi.current) ti(Ui instanceof Pu.d ? null !== (ui = Ui.errorMessageForUser) && void 0 !== ui ? ui : Ui.message : String(Ui));
            try {
              const ii = await Su({
                action: "state"
              });
              Ri(ii), gi.current && Gi(ii)
            } catch (ei) {
              console.error("Could not refresh schematic assets", ei)
            }
          } finally {
            qi.current = !1, gi.current && si(!1)
          }
        }
      }
      return (0, Ni.jsxs)("div", {
        className: "WorldCodeSchematicPanel InputGenericPopup PromptGenericPopup FileTreePathPopup",
        children: [(0, Ni.jsx)(Uu.c, {
          children: mi ? "New schematic" : Si ? "Rename schematic" : "Schematic"
        }), Oi && (0, Ni.jsx)("div", {
          className: "InputGenericPopupError SmallTextLight",
          role: "alert",
          children: Oi
        }), !li && !Oi && (0, Ni.jsx)("div", {
          className: "SmallTextLight",
          children: "Loading schematic\u2026"
        }), (0, Ni.jsxs)("fieldset", {
          disabled: Hi,
          children: [mi || Si ? (0, Ni.jsxs)("label", {
            className: "SchematicField",
            children: [(0, Ni.jsx)("span", {
              className: "SmallTextBold",
              children: "Project path"
            }), (0, Ni.jsx)("div", {
              className: "InputGenericPopupInputRow",
              children: (0, Ni.jsx)(Du.c, {
                className: "InputGenericPopupInput",
                defaultValue: Ui,
                placeholderText: "maps/arena.bloxdschem",
                maxLength: 64,
                onValueChange: vi
              }, Si ? "rename" : "create")
            })]
          }) : (0, Ni.jsx)("div", {
            className: "SchematicPath SmallTextBold",
            children: Ui
          }), (mi || Si) && ni && (0, Ni.jsx)("div", {
            className: "InputGenericPopupError SmallTextLight",
            role: "alert",
            children: ni
          }), mi ? (0, Ni.jsxs)(Ni.Fragment, {
            children: [ki >= Fi.f && (0, Ni.jsxs)("div", {
              className: "SmallTextLight",
              children: ["Delete a schematic before adding another (", Fi.f, " maximum)."]
            }), Zi ? (0, Ni.jsxs)(Ni.Fragment, {
              children: [(0, Ni.jsx)("div", {
                className: "SmallTextBold",
                children: "Choose from profile"
              }), (0, Ni.jsx)("div", {
                className: "SchematicProfilePicker",
                "aria-disabled": Hi || !Vi,
                children: (0, Ni.jsx)(Zu.d, {
                  loading: null === zi,
                  schematics: null !== zi && void 0 !== zi ? zi : [],
                  disableAutoExport: !0,
                  onSchematicPicked: ii => {
                    !Hi && Vi && Ei({
                      action: "profile",
                      path: ji,
                      schematicId: ii.schematicId
                    })
                  }
                })
              }), (0, Ni.jsx)("div", {
                className: "InputGenericPopupButtons",
                children: (0, Ni.jsx)(Qi.e, {
                  className: "InputGenericPopupButton",
                  disabled: Hi,
                  onClick: () => {
                    Xi(!1)
                  },
                  children: "Back"
                })
              })]
            }) : (0, Ni.jsxs)("div", {
              className: "InputGenericPopupButtons",
              children: [(0, Ni.jsx)(Qi.e, {
                className: "InputGenericPopupButton",
                disabled: Hi || !Vi,
                onClick: () => {
                  (0, Qu.e)(Ti.current)
                },
                children: "Upload Schematic"
              }), (0, Ni.jsx)(Qi.e, {
                className: "InputGenericPopupButton",
                disabled: Hi || !Vi,
                onClick: () => {
                  !async function() {
                    if (Xi(!0), ti(""), !zi) try {
                      const ii = await (0, Pi.postJsonWithMetricsCookiesAndJsonResponse)(`${Iu.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
                        retries: 0,
                        minTimeout: 3e3
                      });
                      gi.current && Yi(ii)
                    } catch (ii) {
                      console.error("Could not load profile schematics", ii), gi.current && (Xi(!1), ti("Could not load your schematics. Try again."))
                    }
                  }()
                },
                children: "Choose from profile"
              })]
            }), (0, Ni.jsx)("input", {
              ref: Ti,
              type: "file",
              accept: ".bloxdschem",
              hidden: !0,
              onChange: ii => {
                var ui;
                const Ui = null === (ui = ii.target.files) || void 0 === ui ? void 0 : ui[0];
                if (ii.target.value = "", !Ui) return;
                if (Ui.size > Fi.g) return void ti("The schematic file is too large.");
                const ei = ji;
                si(!0);
                const Ri = new FileReader;
                Ri.onload = () => {
                  Ei({
                    action: "upload",
                    path: ei,
                    base64: String(Ri.result).split(",")[1]
                  })
                }, Ri.onerror = () => {
                  console.error("Could not read schematic file", Ri.error), gi.current && (si(!1), ti("Could not read the selected file."))
                }, Ri.readAsDataURL(Ui)
              }
            })]
          }) : ri ? (0, Ni.jsxs)(Ni.Fragment, {
            children: [!Si && (0, Ni.jsx)(Xu, {
              path: Ui,
              revision: li.revision
            }), !Si && (0, Ni.jsxs)("p", {
              className: "SchematicDetails SmallTextLight",
              children: [Math.ceil(ri.byteSize / 1024), " KB \xb7 ", ri.dimensions.join(" \xd7 "), " blocks"]
            }), (0, Ni.jsx)("div", {
              className: "InputGenericPopupButtons",
              children: Si ? (0, Ni.jsxs)(Ni.Fragment, {
                children: [(0, Ni.jsx)(Qi.e, {
                  className: "InputGenericPopupButton",
                  disabled: Hi || !Vi,
                  onClick: () => {
                    Ei({
                      action: "rename",
                      path: Ui,
                      newPath: ji
                    })
                  },
                  children: "Rename"
                }), (0, Ni.jsx)(Qi.e, {
                  className: "InputGenericPopupButton",
                  disabled: Hi,
                  onClick: () => {
                    Di(!1), vi(Ui)
                  },
                  children: "Cancel"
                })]
              }) : (0, Ni.jsxs)(Ni.Fragment, {
                children: [(0, Ni.jsx)(Qi.e, {
                  className: "InputGenericPopupButton",
                  disabled: Hi,
                  onClick: () => {
                    Di(!0)
                  },
                  children: "Rename"
                }), (0, Ni.jsx)(Qi.N, {
                  className: "InputGenericPopupButton",
                  disabled: Hi,
                  onClick: () => {
                    Ei({
                      action: "remove",
                      path: Ui
                    })
                  },
                  children: "Delete"
                })]
              })
            })]
          }) : li && (0, Ni.jsx)("div", {
            className: "SmallTextLight",
            children: "This schematic is no longer in the project."
          })]
        })]
      })
    }

    function Yu(ii) {
      if ("string" !== typeof ii) return null;
      try {
        const ui = JSON.parse(ii);
        return (0, ri.n)(null === ui || void 0 === ui ? void 0 : ui.worldCodeEngine) && "boolean" === typeof ui.engineLocked && function(ii) {
          if (null === ii) return !0;
          const ui = null === ii || void 0 === ii ? void 0 : ii.location;
          return "string" === typeof(null === ii || void 0 === ii ? void 0 : ii.reason) && (null === ui || "string" === typeof(null === ui || void 0 === ui ? void 0 : ui.path) && Number.isInteger(ui.line))
        }(ui.fallback) ? ui : (console.error("[CodeCollab] Malformed engine settings", ii), null)
      } catch (ui) {
        return console.error("[CodeCollab] Failed to parse engine settings", ui), null
      }
    }

    function du(ii) {
      let {
        length: ui,
        worldCodeOtherFilesLength: Ui
      } = ii;
      const {
        t: ei,
        selectedLanguage: Ri
      } = (0, ti.H)(), Wi = void 0 !== Ui, mi = Wi ? (Gi = Ui, (li = ui) >= (0, ji.x)(Gi) ? "full" : li + Gi >= 48e4 ? "counter" : "none") : function(ii) {
        return ii >= ji.e ? "full" : ii >= 3e4 ? "counter" : "none"
      }(ui);
      var li, Gi;
      const Ii = "full" === mi ? Wi ? "codeEditor:worldCodeFull" : "codeEditor:codeBlockFull" : "codeEditor:codeBlockLength",
        vi = (0, ti.s)(Ri.code, Ii),
        Si = (Wi ? ji.F : ji.e).toLocaleString(vi),
        Pi = Wi ? ui + Ui : ui;
      return (0, Ni.jsxs)(Ni.Fragment, {
        children: ["counter" === mi && (0, Ni.jsx)("div", {
          className: "CodeEditorLengthNotice CodeEditorLengthCounter",
          children: ei(Ii, {
            length: Pi.toLocaleString(vi),
            max: Si
          })
        }), (0, Ni.jsx)("div", {
          className: "full" === mi ? "CodeEditorLengthNotice" : void 0,
          role: "status",
          children: "full" === mi && ei(Ii, {
            max: Si
          })
        })]
      })
    }

    function su(ii) {
      let {
        fallback: ui,
        onGoToLine: Ui
      } = ii;
      const {
        t: ei
      } = (0, ti.H)(), {
        location: Ri
      } = ui;
      return (0, Ni.jsxs)("div", {
        className: "CodeEditorEngineNotice",
        children: [ei("codeEditorEngine:notice", {
          reason: ui.reason
        }), Ri && (0, Ni.jsxs)(Ni.Fragment, {
          children: [" ", (0, Ni.jsx)("button", {
            type: "button",
            className: "CodeEditorEngineNoticeLink",
            onClick: () => {
              Ui(Ri.path, Ri.line)
            },
            children: ei("codeEditorEngine:goToLine", {
              line: String(Ri.line)
            })
          })]
        })]
      })
    }
    var Ou = Ui(42476),
      tu = Ui(8286),
      Tu = Ui(42508),
      qu = Ui(7103),
      hu = Ui(42510),
      gu = Ui(42516),
      ru = Ui(42527),
      ku = Ui(42536),
      ju = Ui(96),
      nu = Ui(1148),
      Vu = Ui(42538);
    const Hu = ["chat", "console", "worldView", "docs", "ai"],
      Eu = {
        chat: "codeEditorChat:title",
        console: "codeEditorConsole:title",
        worldView: "codeEditorWorld:title",
        docs: "general:docs",
        ai: "codeEditorWorld:aiPane"
      },
      fu = {
        chat: "comment-dots",
        console: "terminal",
        worldView: "globe",
        docs: "file-lines",
        ai: "sparkle"
      },
      Nu = ["left", "right", "top", "bottom"];

    function yu(ii) {
      return {
        ids: [ii],
        active: ii
      }
    }
    const Ku = {
      left: [yu("chat")],
      right: [yu("worldView"), yu("docs"), yu("ai")],
      top: [],
      bottom: [yu("console")]
    };

    function cu(ii) {
      return "left" === ii || "right" === ii
    }

    function ou(ii, ui) {
      return Nu.find((Ui => ii[Ui].some((ii => ii.ids.includes(ui)))))
    }

    function Fu(ii, ui) {
      return ii[ou(ii, ui)].find((ii => ii.ids.includes(ui)))
    }

    function xu(ii, ui) {
      return Object.fromEntries(Nu.map((Ui => [Ui, ii[Ui].map(ui).filter((ii => ii.ids.length > 0))])))
    }

    function au(ii, ui) {
      const Ui = ii.ids.indexOf(ui);
      if (-1 === Ui) return ii;
      const ei = ii.ids.filter((ii => ii !== ui));
      return {
        ids: ei,
        active: ii.active === ui ? ei[Math.min(Ui, ei.length - 1)] : ii.active
      }
    }

    function Au(ii, ui, Ui) {
      if ("join" in Ui) return Ui.join === ui ? ii : xu(ii, (ii => {
        const ei = au(ii, ui);
        return ei.ids.includes(Ui.join) ? {
          ids: [...ei.ids, ui],
          active: ui
        } : ei
      }));
      const ei = xu(ii, (ii => au(ii, ui)));
      return ei[Ui.dock].push(yu(ui)), ei
    }

    function Mu(ii, ui) {
      return Fu(ii, ui).active === ui ? ii : xu(ii, (ii => ii.ids.includes(ui) ? {
        ...ii,
        active: ui
      } : ii))
    }

    function bu(ii, ui) {
      return xu(ii, (ii => {
        const Ui = ii.ids.filter((ii => ui.includes(ii)));
        return {
          ids: Ui,
          active: Ui.includes(ii.active) ? ii.active : Ui[0]
        }
      }))
    }

    function Ju(ii, ui) {
      return Nu.every((Ui => ii[Ui].length === ui[Ui].length && ii[Ui].every(((ii, ei) => {
        const Ri = ui[Ui][ei];
        return ii.active === Ri.active && ii.ids.length === Ri.ids.length && ii.ids.every(((ii, ui) => Ri.ids[ui] === ii))
      }))))
    }
    const wu = new ru.b("codeEditorPanelDocks", Ku, (function(ii) {
      if ("object" !== typeof ii || null === ii) return null;
      const ui = new Set,
        Ui = Object.fromEntries(Nu.map((Ui => {
          const ei = ii[Ui],
            Ri = (Array.isArray(ei) ? ei : []).flatMap((ii => {
              if ("object" !== typeof ii || null === ii) return [];
              const {
                ids: Ui,
                active: ei
              } = ii, Ri = (Array.isArray(Ui) ? Ui : []).filter((ii => !(!Hu.includes(ii) || ui.has(ii)) && (ui.add(ii), !0)));
              return 0 === Ri.length ? [] : [{
                ids: Ri,
                active: Ri.includes(ei) ? ei : Ri[0]
              }]
            }));
          return [Ui, Ri]
        })));
      for (const ei of Hu) ui.has(ei) || Ui[ou(Ku, ei)].push(yu(ei));
      return Ui
    }));

    function Bu(ii) {
      wu.set(Mu(wu.get(), ii))
    }

    function pu(ii) {
      let {
        ids: ui,
        front: Ui,
        closers: ei,
        activate: Ri,
        onPress: Wi,
        consumeClick: mi
      } = ii;
      const {
        t: li
      } = (0, ti.H)();
      return (0, Ni.jsx)("div", {
        className: "PanelTabStrip",
        role: "tablist",
        "data-pad-tabs": "2",
        children: ui.map((ii => {
          const ui = li(Eu[ii]),
            Gi = ei[ii],
            Ii = "worldView" === ii && ii !== Ui;
          return (0, Ni.jsxs)("div", {
            className: Oi()("PanelTab", {
              Front: ii === Ui,
              Closable: !!Gi,
              Paused: Ii
            }),
            children: [(0, Ni.jsxs)("button", {
              type: "button",
              className: "PanelTabButton",
              role: "tab",
              "aria-selected": ii === Ui,
              "data-pad-tab": !0,
              "data-pad-selected": ii === Ui ? "true" : "false",
              "data-pad-key": `panelTab-${ii}`,
              onPointerDown: Wi && (ui => {
                Wi(ii, ui)
              }),
              onClick: () => {
                mi() || Ri(ii)
              },
              children: [Wi && (0, Ni.jsx)(Vi.e, {
                name: "grip-dots-vertical",
                className: "PanelTabGrip"
              }), (0, Ni.jsx)(Vi.e, {
                name: Ii ? "pause" : fu[ii]
              }), (0, Ni.jsx)("span", {
                className: "PanelTabTitle",
                children: Ii ? li("codeEditorPanels:worldPaused") : ui
              })]
            }), Gi && (0, Ni.jsx)("button", {
              type: "button",
              className: "PanelTabClose",
              "aria-label": li("codeEditorPanels:closeTab", {
                panel: ui
              }),
              onClick: Gi,
              children: (0, Ni.jsx)(Vi.e, {
                name: "xmark"
              })
            })]
          }, ii)
        }))
      })
    }
    const Lu = [
        ["worldView", "max(18rem, 40%)"],
        ["docs", "40%"],
        ["ai", "max(18rem, 36%)"],
        ["console", "max(18rem, 28%)"],
        ["chat", "max(16rem, 24%)"]
      ],
      Cu = ["ai", "docs"];

    function iU(ii) {
      return ii.includes("console") ? "max(10rem, 45%)" : ii.some((ii => Cu.includes(ii))) ? "max(18rem, 38%)" : "max(12rem, 30%)"
    }

    function uU(ii) {
      let {
        id: ui,
        host: Ui,
        front: Ri
      } = ii;
      const Wi = (0, ei.useRef)(null);
      return (0, ei.useLayoutEffect)((() => {
        const ii = Wi.current;
        return ii.appendChild(Ui), () => {
          ii.removeChild(Ui)
        }
      }), [Ui]), (0, Ni.jsx)("div", {
        ref: Wi,
        className: Oi()("CodeEditorPanelSlot", {
          Behind: !Ri
        }),
        "data-panel-id": ui
      })
    }

    function UU(ii) {
      let {
        dock: ui,
        groups: Ui,
        groupKey: ei,
        size: Ri,
        hostFor: Wi,
        closers: mi,
        worldExpanded: li,
        movable: Gi,
        onPress: Ii,
        consumeClick: vi,
        activate: Si,
        hint: Pi
      } = ii;
      const Zi = cu(ui),
        Xi = Ui.some((ii => "worldView" === ii.active)),
        Qi = Xi && li,
        zi = ii => Ui.some((ui => ui.ids.includes(ii)));
      return (0, Ni.jsx)(Vu.c, {
        side: ui,
        defaultSize: Ri,
        covers: Qi ? "always" : zi("worldView") || zi("ai") ? "narrow" : void 0,
        className: Oi()({
          HoldsWorld: zi("worldView")
        }),
        children: (0, Ni.jsx)("div", {
          className: Oi()("CodeEditorDock", Zi ? "Vertical" : "Horizontal", {
            WorldInFront: Xi,
            WorldExpanded: Qi,
            Movable: Gi
          }),
          "data-dock": ui,
          children: Ui.map(((ii, ui) => {
            const Ri = ui === Ui.length - 1,
              li = ii.active,
              Xi = ii.ids.length > 1,
              Qi = "worldView" === li && !Xi && Zi ? void 0 : 100 / Ui.length + "%";
            return (0, Ni.jsx)(Vu.c, {
              side: Ri ? void 0 : Zi ? "top" : "left",
              defaultSize: Ri ? void 0 : Qi,
              onClose: Xi ? void 0 : mi[li],
              className: Oi()("CodeEditorDockedPanel", {
                DockedWorld: "worldView" === li,
                Tabbed: Xi
              }),
              children: (0, Ni.jsxs)("div", {
                className: "CodeEditorPanelGroup",
                "data-group-front": li,
                children: [Xi && (0, Ni.jsx)(pu, {
                  ids: ii.ids,
                  front: li,
                  closers: mi,
                  activate: Si,
                  onPress: Gi ? Ii : void 0,
                  consumeClick: vi
                }), (0, Ni.jsx)("div", {
                  className: "CodeEditorPanelGroupBody",
                  "data-pad-tab-panel": !0,
                  children: ii.ids.map((ii => (0, Ni.jsx)(uU, {
                    id: ii,
                    host: Wi(ii),
                    front: ii === li
                  }, ii)))
                }), (null === Pi || void 0 === Pi ? void 0 : Pi.front) === li && (0, Ni.jsx)(Di.e, {
                  level: 2,
                  className: "CodeEditorPanelGroupHint",
                  children: Pi.content
                })]
              })
            }, ei(ii))
          }))
        })
      })
    }
    const eU = 40,
      RU = {
        left: [-1, 0],
        right: [1, 0],
        top: [0, -1],
        bottom: [0, 1]
      };

    function WU(ii) {
      return [ii.left + ii.width / 2, ii.top + ii.height / 2]
    }

    function mU(ii) {
      const [ui, Ui] = WU(ii);
      return {
        left: ui - 70,
        top: Ui - 70,
        width: 140,
        height: 140
      }
    }

    function lU(ii, ui) {
      const {
        left: Ui,
        top: ei,
        width: Ri,
        height: Wi
      } = ii;
      return ui ? {
        left: Ui,
        top: ei + Wi / 2,
        width: Ri,
        height: Wi / 2
      } : {
        left: Ui + Ri / 2,
        top: ei,
        width: Ri / 2,
        height: Wi
      }
    }

    function GU(ii, ui) {
      let {
        main: Ui,
        centre: ei
      } = ui;
      if (cu(ii)) {
        const ui = .3 * ei.width;
        return {
          left: "left" === ii ? ei.left : ei.left + ei.width - ui,
          top: Ui.top,
          width: ui,
          height: Ui.height
        }
      }
      const Ri = .3 * ei.height;
      return {
        left: ei.left,
        top: "top" === ii ? ei.top : ei.top + ei.height - Ri,
        width: ei.width,
        height: Ri
      }
    }

    function IU(ii, ui, Ui, ei) {
      return cu(ii) ? Ui.codeWidth + ei - ui.width < 280 : Ui.code.height + ei - ui.height < 160
    }

    function vU(ii, ui, Ui) {
      const [ei, Ri] = WU(ui), Wi = ii.filter((ii => "worldView" !== ii));
      let mi = null,
        li = 1 / 0;
      for (const Gi of Wi.length > 0 ? Wi : ii) {
        const ii = Ui.groups[Gi];
        if (ii) {
          const [ui, Ui] = WU(ii), Wi = Math.hypot(ui - ei, Ui - Ri);
          Wi < li && (mi = Gi, li = Wi)
        }
      }
      return mi
    }

    function SU(ii, ui, Ui, ei) {
      const Ri = bu(ii, ui),
        Wi = Nu.flatMap((ii => Ri[ii].filter((ii => !ii.ids.includes(Ui))).map((ii => ii.active)))),
        mi = ii => Ri[ii].filter((ii => ii.ids.some((ii => ii !== Ui)))).length + 1,
        li = ou(ii, Ui),
        Gi = 1 === Ri[li].length && 1 === Ri[li][0].ids.length && !!ei.docks[li],
        Ii = ii => Gi && cu(ii) === cu(li) ? cu(ii) ? ei.docks[li].width : ei.docks[li].height : 0,
        vi = Ri[li].some((ii => 1 === ii.ids.length && ii.ids[0] === Ui)),
        Si = ii => {
          const ui = ei.docks[ii];
          if (!ui || ii === li && vi) return !1;
          const Wi = ((ii, ui) => {
            const Wi = Ri[ii].findIndex((ii => ii.ids.includes("worldView"))),
              mi = Ri[ii][Wi],
              li = null === mi || void 0 === mi ? void 0 : mi.ids.filter((ii => ii !== Ui));
            return cu(ii) && "worldView" !== Ui && "worldView" === (null === li || void 0 === li ? void 0 : li.join()) ? 1 === mi.ids.length && Wi < Ri[ii].length - 1 ? ei.groups.worldView.height : Math.min(9 * ui.width / 16, ui.height / 2) : 0
          })(ii, ui);
          return ((cu(ii) ? ui.height : ui.width) - Wi) / (mi(ii) - (Wi > 0 ? 1 : 0)) < 160
        },
        Pi = [],
        Di = (Wi, mi) => {
          var li;
          mi ? Pi.push({
            ...Wi,
            place: {
              join: mi
            },
            preview: ei.groups[mi],
            keepsCodeRoom: !0
          }) : (li = Wi.place, Ju(bu(Au(ii, Ui, li), ui), Ri) || Pi.push({
            ...Wi,
            keepsCodeRoom: !1
          }))
        },
        [Zi, Xi] = WU(ei.main),
        [Qi, zi] = WU(ei.code),
        Yi = {
          left: [ei.main.left + 10 + 20, Xi],
          right: [ei.main.left + ei.main.width - 10 - 20, Xi],
          top: [Zi, ei.main.top + 10 + 20],
          bottom: [Zi, ei.main.top + ei.main.height - 10 - 20]
        };
      for (const di of Nu) {
        const ii = {
            dock: di
          },
          ui = ei.docks[di],
          Ui = mi(di) > 1 && ui ? lU(ui, cu(di)) : GU(di, ei),
          li = (0 === Ri[di].length ? IU(di, Ui, ei, Ii(di)) : Si(di)) ? vU(Wi, Ui, ei) : null,
          [Gi, vi] = RU[di];
        Di({
          key: `edge-${di}`,
          kind: "edge",
          arrow: di,
          x: Yi[di][0],
          y: Yi[di][1],
          place: ii,
          preview: Ui
        }, li), Di({
          key: `compass-${di}`,
          kind: "compass",
          arrow: di,
          x: Qi + 44 * Gi,
          y: zi + 44 * vi,
          place: ii,
          preview: Ui
        }, li)
      }
      for (const di of Wi) {
        const ii = ei.groups[di];
        if (ii) {
          const [ui, Ui] = WU(ii);
          Pi.push({
            key: `tab-${di}`,
            kind: "tab",
            arrow: null,
            x: ui,
            y: Ui,
            place: {
              join: di
            },
            preview: ii,
            keepsCodeRoom: !1
          })
        }
      }
      return Pi
    }

    function PU(ii, ui, Ui) {
      var ei, Ri;
      return null !== (ei = null !== (Ri = ii.find((ii => Math.abs(ui - ii.x) <= 20 && Math.abs(Ui - ii.y) <= 20))) && void 0 !== Ri ? Ri : ii.find((ii => "tab" === ii.kind && (ii => {
        let {
          left: ei,
          top: Ri,
          width: Wi,
          height: mi
        } = ii;
        return ui >= ei && ui <= ei + Wi && Ui >= Ri && Ui <= Ri + mi
      })(ii.preview)))) && void 0 !== ei ? ei : null
    }
    const DU = {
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

    function ZU(ii) {
      let {
        drag: ui
      } = ii;
      const {
        t: Ui
      } = (0, ti.H)(), {
        main: ei,
        guides: Ri,
        target: Wi
      } = ui, mi = ii => ({
        left: ii.left - ei.left,
        top: ii.top - ei.top,
        width: ii.width,
        height: ii.height
      }), li = Ri.some((ii => "compass" === ii.kind)), Gi = ui.x - ei.left > ei.width - 200;
      return (0, Ni.jsxs)("div", {
        className: "PanelDockGuides",
        children: [Wi && (0, Ni.jsx)("div", {
          className: "PanelDockPreview",
          style: mi(Wi.preview)
        }), li && (0, Ni.jsx)(Di.e, {
          level: 2,
          className: "PanelDockCompassPlate",
          style: mi(mU(ui.code))
        }), Ri.map((ii => {
          const ui = ii.arrow && DU[ii.arrow];
          return (0, Ni.jsxs)("div", {
            className: Oi()("PanelDockGuide", `PanelDockGuide-${ii.kind}`, {
              Targeted: ii === Wi
            }),
            style: mi({
              left: ii.x - 20,
              top: ii.y - 20,
              width: eU,
              height: eU
            }),
            children: [ui && (0, Ni.jsx)(Vi.e, {
              name: ui.name,
              flip: ui.flip
            }), !ui && (0, Ni.jsx)(Vi.e, {
              name: "layer-group"
            })]
          }, ii.key)
        })), (0, Ni.jsxs)(Di.e, {
          level: 2,
          className: Oi()("PanelDockDragLabel", {
            Left: Gi
          }),
          style: {
            left: ui.x - ei.left,
            top: ui.y - ei.top
          },
          children: [Ui(Eu[ui.id]), Wi && "join" in Wi.place && (0, Ni.jsx)("div", {
            className: "PanelDockDragNote",
            children: Ui(Wi.keepsCodeRoom ? "codeEditorPanels:joinsForCode" : "codeEditorPanels:joins", {
              group: Ui(Eu[Wi.place.join])
            })
          })]
        })]
      })
    }
    var XU = Ui(66),
      QU = Ui(2190),
      zU = Ui(7205);

    function YU(ii, ui) {
      (0, ei.useEffect)((() => {
        if (!ii) return;
        const Ui = ii => {
          if ("Escape" === ii.key) {
            if (!(0, QU.u)(ui)) return;
            ii.stopPropagation(), ii.preventDefault(), ui()
          } else Ui = ii.code, Object.entries(Yi.x).some((ii => {
            let [ui, ei] = ii;
            const Ri = XU.e[ui];
            return Ri.includes("ui") && !Ri.includes("core") && ei.includes(Ui)
          })) && !(0, zU.h)(ii.target) && ii.preventDefault();
          var Ui
        };
        window.addEventListener("keydown", Ui, !0);
        const ei = (0, QU.n)(ui);
        return () => {
          window.removeEventListener("keydown", Ui, !0), ei()
        }
      }), [ii, ui])
    }

    function dU(ii) {
      const {
        left: ui,
        top: Ui,
        width: ei,
        height: Ri
      } = ii.getBoundingClientRect();
      return {
        left: ui,
        top: Ui,
        width: ei,
        height: Ri
      }
    }

    function sU(ii) {
      var ui, Ui;
      const ei = dU(ii.querySelector(".CodeEditorCentreRow")),
        Ri = {
          main: dU(ii),
          centre: dU(ii.querySelector(".CodeEditorCentre")),
          code: ei,
          codeWidth: ei.width - (null !== (ui = null === (Ui = ii.querySelector(".CodeEditorCentreRow > .CodeEditorFileTree")) || void 0 === Ui ? void 0 : Ui.getBoundingClientRect().width) && void 0 !== ui ? ui : 0),
          docks: {},
          groups: {}
        };
      for (const Wi of ii.querySelectorAll("[data-dock]")) Ri.docks[Wi.dataset.dock] = dU(Wi);
      for (const Wi of ii.querySelectorAll("[data-group-front]")) Ri.groups[Wi.dataset.groupFront] = dU(Wi);
      return Ri
    }

    function OU(ii, ui, Ui) {
      const [Ri, Wi] = (0, ei.useState)(null), mi = (0, ei.useRef)({
        layout: ii,
        shown: ui,
        onDrop: Ui
      });
      mi.current = {
        layout: ii,
        shown: ui,
        onDrop: Ui
      };
      const li = (0, ei.useRef)(null),
        Gi = (0, ei.useRef)(!1);
      YU(null !== Ri, (0, ei.useCallback)((() => {
        var ii;
        null === (ii = li.current) || void 0 === ii || ii.call(li)
      }), []));
      const Ii = (0, ei.useCallback)(((ii, ui) => {
        if (0 !== ui.button || li.current) return;
        ui.preventDefault();
        const Ui = ui.currentTarget,
          ei = Ui.closest(".CodeEditorMainArea"),
          {
            pointerId: Ri,
            clientX: Ii,
            clientY: vi
          } = ui;
        let Si = null;
        Gi.current = !1;
        const Pi = ui => {
            if (ui.pointerId === Ri) {
              if (!Si) {
                if (Math.hypot(ui.clientX - Ii, ui.clientY - vi) < 6) return;
                const {
                  layout: Ui,
                  shown: Ri
                } = mi.current, Wi = sU(ei);
                Si = {
                  id: ii,
                  x: 0,
                  y: 0,
                  main: Wi.main,
                  code: Wi.code,
                  guides: SU(Ui, Ri, ii, Wi),
                  target: null
                }, Gi.current = !0
              }
              ui.preventDefault(), Si = {
                ...Si,
                x: ui.clientX,
                y: ui.clientY,
                target: PU(Si.guides, ui.clientX, ui.clientY)
              }, Wi(Si)
            }
          },
          Di = ui => {
            if (ui.pointerId !== Ri) return;
            const Ui = Si && PU(Si.guides, ui.clientX, ui.clientY);
            Qi(), Xi(), Ui && mi.current.onDrop(ii, Ui.place, Ui.keepsCodeRoom)
          },
          Zi = ii => {
            ii.pointerId === Ri && zi()
          },
          Xi = () => {
            setTimeout((() => {
              Gi.current = !1
            }))
          },
          Qi = () => {
            li.current = null, window.removeEventListener("pointermove", Pi), window.removeEventListener("pointerup", Di), window.removeEventListener("lostpointercapture", Zi), Ui.isConnected && Ui.hasPointerCapture(Ri) && Ui.releasePointerCapture(Ri), Wi(null)
          },
          zi = () => {
            Qi(), Gi.current && window.addEventListener("pointerup", Xi, {
              once: !0
            })
          };
        li.current = zi, Ui.setPointerCapture(Ri), window.addEventListener("pointermove", Pi), window.addEventListener("pointerup", Di), window.addEventListener("lostpointercapture", Zi)
      }), []);
      return {
        drag: Ri,
        press: Ii,
        consumeClick: (0, ei.useCallback)((() => Gi.current), [])
      }
    }

    function tU() {
      const ii = (0, nu.n)(Vu.d),
        [ui, Ui] = (0, ru.v)(wu),
        ei = ii ? Ku : ui,
        Ri = Ju(ei, Ku) ? null : () => {
          Ui(Ku)
        };
      return {
        narrow: ii,
        layout: ei,
        setLayout: Ui,
        reset: Ri
      }
    }

    function TU(ii) {
      const {
        layout: ui
      } = tU();
      return function(ii, ui) {
        const Ui = bu(ii, ui);
        return Nu.flatMap((ii => Ui[ii].map((ii => ii.active))))
      }(ui, ii)
    }

    function qU(ii) {
      let {
        panels: ui,
        worldExpanded: Ui,
        children: Ri
      } = ii;
      const {
        t: Wi
      } = (0, ti.H)(), {
        narrow: mi,
        layout: li,
        setLayout: Gi
      } = tU(), Ii = !mi && !Ui, vi = Hu.filter((ii => !1 !== ui[ii])), Si = ii => ui[ii], [Pi] = (0, ei.useState)((() => new Map)), Di = (0, ei.useRef)(li), Zi = (0, ei.useRef)(null);
      Ju(Di.current, li) || (Zi.current ??= function(ii) {
        const ui = [],
          Ui = document.activeElement;
        let ei = null;
        for (const Ri of ii) {
          for (const ii of Ri.querySelectorAll("*")) 0 === ii.scrollTop && 0 === ii.scrollLeft || ui.push([ii, ii.scrollTop, ii.scrollLeft]);
          Ui instanceof HTMLElement && Ri.contains(Ui) && (ei = () => Ui)
        }
        return () => {
          var ii, Ui;
          for (const [ei, Ri, Wi] of ui) ei.scrollTop = Ri, ei.scrollLeft = Wi;
          null === (ii = ei) || void 0 === ii || null === (Ui = ii()) || void 0 === Ui || Ui.focus({
            preventScroll: !0
          })
        }
      }(Pi.values())), (0, ei.useLayoutEffect)((() => {
        var ii;
        Di.current = li, null === (ii = Zi.current) || void 0 === ii || ii.call(Zi), Zi.current = null
      }), [li]);
      const [Xi, Qi] = (0, ei.useState)(null);
      (0, ei.useEffect)((() => {
        if (!Xi) return;
        const ii = setTimeout((() => {
          Qi(null)
        }), 5e3);
        return () => {
          clearTimeout(ii)
        }
      }), [Xi]);
      const zi = (0, ei.useCallback)(((ii, ui) => {
          Qi({
            front: ii,
            content: Wi("codeEditorPanels:joinedForCode", {
              panel: Wi(Eu[ii]),
              group: Wi(Eu[ui])
            })
          })
        }), [Wi]),
        Yi = (0, ei.useCallback)(((ii, ui, Ui) => {
          Gi(Au(wu.get(), ii, ui)), Ui && "join" in ui && zi(ii, ui.join)
        }), [Gi, zi]),
        {
          drag: di,
          press: si,
          consumeClick: Ti
        } = OU(li, vi, Yi),
        qi = (0, ei.useRef)(null);
      qi.current = (ii, ui) => {
        const Ui = ui.target;
        Ii && Ui.closest("[data-panel-drag]") && !Ui.closest("button, a, input, textarea, select, label, [role='button'], [data-pad-focusable]") && si(ii, ui)
      };
      const gi = ii => {
          let ui = Pi.get(ii);
          return ui || (ui = document.createElement("div"), ui.className = "CodeEditorPanelHost", ui.addEventListener("pointerdown", (ui => {
            qi.current(ii, ui)
          })), Pi.set(ii, ui)), ui
        },
        ri = (ii, ui) => {
          const Ui = function(ii, ui, Ui, ei) {
            const Ri = ou(ii, Ui),
              Wi = bu(ii, ui)[Ri],
              mi = ei.groups[Ui];
            if (!Wi.some((ii => 1 === ii.ids.length && ii.ids[0] === Ui)) || !mi) return null;
            const li = cu(Ri);
            return (Wi.length > 1 ? (li ? mi.height : mi.width) < 160 : li ? ei.codeWidth < 280 : ei.code.height < 160) ? vU(Object.keys(ei.groups).filter((ii => ii !== Ui)), mi, ei) : null
          }(ui, vi, ii, sU(gi(ii).closest(".CodeEditorMainArea")));
          return Ui ? (zi(ii, Ui), Au(ui, ii, {
            join: Ui
          })) : ui
        },
        ki = (0, ei.useRef)(null),
        ji = vi.join();
      (0, ei.useLayoutEffect)((() => {
        const ii = ki.current;
        ki.current = vi;
        const ui = vi.filter((ui => ii && !ii.includes(ui)));
        if (mi || 0 === ui.length) return;
        const Ui = wu.get(),
          ei = ui.reduce(Mu, Ui),
          Ri = 1 === ui.length ? ri(ui[0], ei) : ei;
        Ju(Ri, Ui) || Gi(Ri)
      }), [ji, mi]);
      const ni = Object.fromEntries(vi.map((ii => [ii, Si(ii).close]))),
        Vi = bu(li, vi),
        Hi = ii => Fu(li, ii.ids[0]).ids[0],
        Ei = function(ii) {
          const ui = ui => ii[ui].flatMap((ii => ii.ids)),
            Ui = ii => {
              const Ui = ui(ii);
              return Ui.length > 0 ? Lu.find((ii => {
                let [ui] = ii;
                return Ui.includes(ui)
              }))[1] : "0px"
            },
            ei = ui("left").some((ii => "chat" !== ii));
          return {
            left: Ui("left"),
            right: ei ? `min(${Ui("right")}, calc(70% - ${Ui("left")}))` : Ui("right"),
            top: iU(ui("top")),
            bottom: iU(ui("bottom"))
          }
        }(Vi),
        fi = ii => Vi[ii].length > 0 && (0, Ni.jsx)(UU, {
          dock: ii,
          groups: Vi[ii],
          groupKey: Hi,
          size: Ei[ii],
          hostFor: gi,
          closers: ni,
          worldExpanded: Ui,
          movable: Ii,
          onPress: si,
          consumeClick: Ti,
          activate: Bu,
          hint: Xi
        });
      return (0, Ni.jsxs)(Ni.Fragment, {
        children: [fi("left"), (0, Ni.jsxs)("div", {
          className: Oi()("CodeEditorCentre", {
            HoldsWorld: [...Vi.top, ...Vi.bottom].some((ii => ii.ids.includes("worldView")))
          }),
          children: [fi("top"), (0, Ni.jsx)("div", {
            className: "CodeEditorCentreRow",
            children: Ri
          }), fi("bottom")]
        }), fi("right"), di && (0, Ni.jsx)(ZU, {
          drag: di
        }), vi.map((ii => (0, ju.createPortal)(Si(ii).content, gi(ii), ii)))]
      })
    }

    function hU(ii) {
      let {
        label: ui,
        hint: Ui
      } = ii;
      return (0, Ni.jsxs)("span", {
        className: "CodeEditorOptionText",
        children: [(0, Ni.jsx)("span", {
          children: ui
        }), (0, Ni.jsx)("span", {
          className: "CodeEditorOptionHint",
          children: Ui
        })]
      })
    }

    function gU(ii) {
      let {
        label: ui,
        hint: Ui,
        checked: ei,
        onChange: Ri
      } = ii;
      return (0, Ni.jsxs)("label", {
        className: "CodeEditorMoreOptionsRow CodeEditorOptionSwitch",
        children: [(0, Ni.jsx)(hU, {
          label: ui,
          hint: Ui
        }), (0, Ni.jsx)(qu.d, {
          checked: ei,
          onChange: ii => {
            Ri(ii.target.checked)
          }
        })]
      })
    }

    function rU(ii) {
      let {
        setting: ui,
        label: Ui,
        hint: ei
      } = ii;
      const [Ri, Wi] = (0, ru.v)(ui);
      return (0, Ni.jsx)(gU, {
        label: Ui,
        hint: ei,
        checked: Ri,
        onChange: Wi
      })
    }

    function kU() {
      const {
        t: ii
      } = (0, ti.H)(), ui = (0, Tu.e)(), Ui = (0, Tu.f)();
      return ui ? (0, Ni.jsx)(Ni.Fragment, {
        children: ["logs", "errors"].map((ei => {
          var Ri;
          const Wi = Ou.r[ei],
            mi = ui.state.rules.find((ii => ii.key === Wi));
          return mi ? (0, Ni.jsx)(gU, {
            label: ii("logs" === ei ? "codeEditorConsole:logsInChat" : "codeEditorConsole:errorsInChat"),
            hint: ii("codeEditorConsole:inChatHint"),
            checked: null !== (Ri = Ui.get(Wi)) && void 0 !== Ri ? Ri : !0 === mi.value,
            onChange: ii => {
              Ui.hold(Wi, ii, ui.send({
                type: "setRule",
                key: Wi,
                value: ii
              }, `rule:${Wi}`))
            }
          }, Wi) : null
        }))
      }) : null
    }

    function jU() {
      const {
        t: ii
      } = (0, ti.H)(), {
        reset: ui
      } = tU();
      return ui ? (0, Ni.jsxs)("div", {
        className: "CodeEditorMoreOptionsRow",
        children: [(0, Ni.jsx)(hU, {
          label: ii("codeEditorPanels:panelLayout"),
          hint: ii("codeEditorPanels:panelLayoutHint")
        }), (0, Ni.jsx)(Qi.f, {
          className: "CodeEditorButton",
          onClick: ui,
          children: ii("codeEditorPanels:resetLayout")
        })]
      }) : null
    }

    function nU(ii) {
      let {
        engine: ui,
        onSetEngine: Ui,
        aiHints: ei,
        isWorldCode: Ri,
        variation: Wi
      } = ii;
      const {
        t: mi
      } = (0, ti.H)(), [li] = (0, ru.v)(ru.h), {
        answer: Gi,
        hasPlayer: Ii
      } = (0, gu.e)(hu.f);
      return (0, Ni.jsxs)("div", {
        className: "CodeEditorMoreOptions",
        children: [(0, Ni.jsx)(Uu.c, {
          children: mi("codeEditor:moreOptions")
        }), ui && (0, Ni.jsx)(gU, {
          label: mi("codeEditorEngine:toggle"),
          hint: mi("codeEditorEngine:toggleHint"),
          checked: "ses" === ui,
          onChange: ii => {
            Ui(ii ? "ses" : "quickjs")
          }
        }), ei && (0, Ni.jsx)(gU, {
          label: mi("codeEditorAiHints:toggle"),
          hint: mi("codeEditorAiHints:toggleHint"),
          checked: ei.shown,
          onChange: ei.setShown
        }), ei && Ii && (0, Ni.jsx)(gU, {
          label: mi("aiHelperSafetyCheck:toggle"),
          hint: mi("aiHelperSafetyCheck:toggleHint"),
          checked: !0 === Gi,
          onChange: ku.f
        }), ei && ru.h.canChange && (0, Ni.jsx)(gU, {
          label: mi("codeEditorAiKeySafetyCheck:toggle"),
          hint: mi("codeEditorAiKeySafetyCheck:toggleHint"),
          checked: li,
          onChange: ku.b
        }), (0, Ni.jsx)(rU, {
          setting: ru.l,
          label: mi("codeEditorConsole:errorNotes"),
          hint: mi("codeEditorConsole:errorNotesHint")
        }), (0, Ni.jsx)(rU, {
          setting: ru.q,
          label: mi("codeEditorConsole:logNotes"),
          hint: mi("codeEditorConsole:logNotesHint")
        }), Ri && (0, Ni.jsx)(rU, {
          setting: ru.s,
          label: mi("codeEditorWhatRan:toggle"),
          hint: mi("codeEditorWhatRan:toggleHint")
        }), (0, Ni.jsx)(kU, {}), (0, Ni.jsx)(jU, {}), Wi && (0, Ni.jsxs)("div", {
          className: "CodeEditorMoreOptionsRow",
          children: [(0, Ni.jsx)(tu.f, {
            label: "codeEditor:variationLabel",
            children: (0, Ni.jsx)(Du.c, {
              className: "CodeEditorVariationInput",
              maxLength: 32,
              defaultValue: Wi.name,
              onValueChange: Wi.setName,
              onEnter: Wi.reload
            })
          }), (0, Ni.jsx)(Qi.C, {
            className: "CodeEditorButton",
            onClick: Wi.reload,
            children: mi("codeEditor:reloadAsVariation")
          })]
        })]
      })
    }
    var VU = Ui(1815),
      HU = Ui(39059),
      EU = Ui(39066);

    function fU(ii) {
      let {
        close: ui
      } = ii;
      const {
        t: Ui
      } = (0, ti.H)(), ei = [{
        name: Ui("codeEditor:welcomeTutorial"),
        tutorial: "welcome"
      }, {
        name: Ui("codeEditor:docsOverviewTutorial"),
        tutorial: "docsOverview"
      }, {
        name: Ui("codeEditorAiTutorial:tutorialName"),
        tutorial: "aiHelperOverview"
      }];
      return (0, Ni.jsxs)("div", {
        className: "PromptGenericPopup CodeEditorTutorialsPopup",
        children: [(0, Ni.jsx)(Uu.c, {
          children: Ui("codeEditor:tutorialsTitle")
        }), (0, Ni.jsx)("div", {
          className: "CodeEditorTutorialsList",
          children: ei.map((ii => (0, Ni.jsx)(Qi.e, {
            className: "CodeEditorTutorialsListButton",
            onClick: () => {
              ui(), (0, EU.I)(ii.tutorial)
            },
            children: ii.name
          }, ii.tutorial)))
        })]
      })
    }
    var NU = Ui(45);

    function yU() {
      const {
        t: ii
      } = (0, ti.H)();
      return (0, Ni.jsxs)("div", {
        className: "WinterGameJamDescription",
        children: [(0, Ni.jsx)("p", {
          children: ii("winterGameJam:enter")
        }), (0, Ni.jsx)("p", {
          children: ii("winterGameJam:prize")
        })]
      })
    }
    const KU = "winterGameJamPopupShown",
      cU = ["welcome", "docsOverview", "aiHelperOverview"];

    function oU(ii) {
      let {
        onExport: ui
      } = ii;
      const {
        t: Ui
      } = (0, ti.H)(), Ri = (0, ei.useRef)(null), Wi = (0, ei.useRef)(ui);
      Wi.current = ui;
      const mi = () => {
        NU.i.setItem(KU, !0), Ri.current = function(ii) {
          let {
            onPublish: ui
          } = ii;
          return Ei.NotificationProvider.showCustomPopup({
            body: ii => (0, Ni.jsx)(Hi.j, {
              className: "WinterGameJamPopup",
              title: "winterGameJam:title",
              subtitle: (0, Ni.jsx)(yU, {}),
              confirm: {
                text: "winterGameJam:publish",
                onClick: () => {
                  ii(), ui()
                }
              }
            }),
            unlockPointerKey: "winterGameJam",
            middleScreenPopupContainerClassName: Ai.e
          })
        }({
          onPublish: () => {
            Wi.current("Holiday")
          }
        })
      };
      return (0, ei.useEffect)((() => {
        const ii = () => {
          !0 === NU.i.getItem(KU) || cU.some((ii => null !== (0, EU.l)(ii))) || Ei.NotificationProvider.hasPopup() || mi()
        };
        let ui = setTimeout(ii, 0);
        const Ui = () => {
            clearTimeout(ui), ui = setTimeout(ii, 0)
          },
          ei = (0, EU.K)(Ui),
          Wi = Ei.NotificationProvider.subscribePopupChanges(Ui);
        return () => {
          var ii;
          clearTimeout(ui), ei(), Wi(), null === (ii = Ri.current) || void 0 === ii || ii.tearDownNotification()
        }
      }), []), (0, Ni.jsxs)(Qi.e, {
        className: "CodeEditorButton WinterGameJamButton",
        ariaLabel: Ui("winterGameJam:button"),
        onClick: mi,
        children: [(0, Ni.jsx)(Vi.e, {
          name: "snowflake"
        }), (0, Ni.jsx)("span", {
          className: "WinterGameJamButtonLabel",
          children: Ui("winterGameJam:button")
        })]
      })
    }
    var FU = Ui(785),
      xU = Ui(2579),
      aU = Ui(42288),
      AU = Ui(5928);
    const MU = (0, ei.forwardRef)((function(ii, ui) {
      let {
        value: Ui,
        onChange: ei,
        onSubmit: Ri,
        placeholder: Wi,
        maxLength: mi,
        rows: li = 2,
        allowNewLines: Gi = !1,
        onKeyDown: Ii,
        before: vi
      } = ii;
      const {
        t: Si
      } = (0, ti.H)(), Pi = "" !== Ui.trim(), Di = () => {
        Pi && Ri()
      };
      return (0, Ni.jsxs)("div", {
        className: "PanelPromptInputRow",
        children: [vi, (0, Ni.jsx)("textarea", {
          ref: ui,
          className: "PanelPromptInput",
          value: Ui,
          maxLength: mi,
          rows: li,
          placeholder: Wi,
          spellCheck: !1,
          autoComplete: "off",
          onChange: ii => {
            ei(Gi ? ii.target.value : ii.target.value.replace(/\r?\n/g, " "))
          },
          onKeyDown: ii => {
            ii.nativeEvent.isComposing || 229 === ii.nativeEvent.keyCode ? ii.stopPropagation() : "Escape" !== ii.key && (ii.stopPropagation(), null === Ii || void 0 === Ii || Ii(ii), ii.defaultPrevented || "Enter" !== ii.key || Gi && ii.shiftKey || (ii.preventDefault(), Di()))
          }
        }), (0, Ni.jsx)(Qi.e, {
          className: "PanelPromptSend",
          disabled: !Pi,
          onClick: Di,
          ariaLabel: Si("codeEditorPanels:send"),
          children: (0, Ni.jsx)(Vi.e, {
            name: "arrow-up"
          })
        })]
      })
    }));

    function bU(ii) {
      let {
        inputRef: ui
      } = ii;
      const {
        t: Ui
      } = (0, ti.H)(), {
        messages: Ri,
        reportedPlayers: Wi,
        channel: mi
      } = (0, AU.k)(), [li, Gi] = (0, ei.useState)(""), Ii = (0, ei.useRef)({
        stepsBack: 0,
        text: ""
      });
      return (0, Ni.jsxs)("div", {
        className: "CodeEditorChatPanel",
        "data-replay-redact": !0,
        children: [(0, Ni.jsx)("div", {
          className: "CodeEditorChatHeader",
          "data-panel-drag": !0,
          children: (0, Ni.jsx)("span", {
            className: "CodeEditorChatTitle",
            children: Ui("codeEditorChat:title")
          })
        }), 0 === Ri.length ? (0, Ni.jsx)("div", {
          className: "CodeEditorChatEmpty",
          children: Ui("codeEditorChat:empty")
        }) : (0, Ni.jsx)("div", {
          className: "ChatMessages CodeEditorChatMessages",
          children: (0, Ni.jsx)(aU.b, {
            messages: Ri,
            reportedPlayers: Wi
          })
        }), (0, Ni.jsx)(MU, {
          ref: ui,
          value: li,
          onChange: Gi,
          onSubmit: () => {
            (0, AU.j)(li), Gi(""), Ii.current = {
              stepsBack: 0,
              text: ""
            }
          },
          maxLength: ni.Pc,
          rows: 1,
          placeholder: mi ? Ui("touchOnly" === (0, FU.d)() ? "codeEditorChat:channelPlaceholderTouch" : "codeEditorChat:channelPlaceholder", {
            channel: mi.channelName
          }) : Ui("codeEditorChat:placeholder"),
          before: mi && (0, Ni.jsx)("button", {
            type: "button",
            className: "CodeEditorChatChannel",
            style: {
              backgroundColor: mi.elementBgColor
            },
            onClick: () => {
              AU.c.selectNextChannel(), ui.current.focus()
            },
            children: (0, Ni.jsx)(xU.b, {
              text: mi.elementContent
            })
          }),
          onKeyDown: ii => {
            const ui = li === Ii.current.text;
            if ("ArrowUp" !== ii.key && "ArrowDown" !== ii.key || !ui && "" !== li) "Tab" === ii.key && !ii.shiftKey && mi && (ii.preventDefault(), AU.c.selectNextChannel());
            else {
              ii.preventDefault();
              const Ui = ui ? Ii.current.stepsBack : 0;
              Ii.current = (0, AU.i)(Ui + ("ArrowUp" === ii.key ? 1 : -1)), Gi(Ii.current.text)
            }
          }
        })]
      })
    }
    var JU = Ui(22),
      wU = Ui(2586),
      BU = Ui(1609);
    class pU {
      constructor(ii, ui, Ui) {
        this.measure = ii, this.apply = ui, this.now = Ui, this.last = null, this.resizedAt = -1 / 0, this.resizing = !1, this.stretchedAt = null
      }
      get rect() {
        var ii, ui;
        return null !== (ii = null === (ui = this.last) || void 0 === ui ? void 0 : ui.rect) && void 0 !== ii ? ii : null
      }
      sync() {
        const ii = function(ii) {
          const ui = Math.round(ii.left),
            Ui = Math.round(ii.top);
          return {
            left: ui,
            top: Ui,
            width: Math.round(ii.right) - ui,
            height: Math.round(ii.bottom) - Ui
          }
        }(this.measure());
        if (ii.width <= 0 || ii.height <= 0) return;
        const ui = this.now(),
          Ui = this.last;
        let ei = {
          width: ii.width,
          height: ii.height
        };
        null === Ui || ii.width === Ui.rect.width && ii.height === Ui.rect.height || (this.resizing = ui - this.resizedAt < 100, this.resizedAt = ui);
        const Ri = null !== Ui && this.resizing && ui - this.resizedAt < 100 && (ii.width !== Ui.bufferSize.width || ii.height !== Ui.bufferSize.height);
        Ri && (this.stretchedAt ??= ui), Ri && ui - this.stretchedAt < 250 ? ei = Ui.bufferSize : this.stretchedAt = null;
        const Wi = {
          rect: ii,
          bufferSize: ei
        };
        var mi, li;
        null !== Ui && (li = Wi, (mi = Ui).rect.left === li.rect.left && mi.rect.top === li.rect.top && mi.rect.width === li.rect.width && mi.rect.height === li.rect.height && mi.bufferSize.width === li.bufferSize.width && mi.bufferSize.height === li.bufferSize.height) || (this.last = Wi, this.apply(Wi))
      }
      stop() {
        null !== this.last && (this.last = null, this.apply(null))
      }
    }

    function LU(ii) {
      const {
        style: ui
      } = document.documentElement;
      for (const [Ui, ei] of [
          ["--worldViewLeft", null === ii || void 0 === ii ? void 0 : ii.left],
          ["--worldViewTop", null === ii || void 0 === ii ? void 0 : ii.top],
          ["--worldViewWidth", null === ii || void 0 === ii ? void 0 : ii.width],
          ["--worldViewHeight", null === ii || void 0 === ii ? void 0 : ii.height]
        ]) void 0 === ei ? ui.removeProperty(Ui) : ui.setProperty(Ui, `${ei}px`)
    }
    var CU = Ui(1598);

    function ie(ii) {
      return (0, CU.u)().some((ui => ui !== ii))
    }

    function ue(ii, ui) {
      return ii.map((ii => ui ? String(ii) : ii.toFixed(1))).join(", ")
    }

    function Ue(ii) {
      let {
        freeCamera: ui,
        picking: Ui,
        hovered: Ri
      } = ii;
      const {
        t: Wi
      } = (0, ti.H)(), mi = (0, ei.useRef)(null), Gi = (0, ei.useRef)(null);
      return (0, ei.useEffect)((() => {
        const ii = (ii, ui) => {
            ii.textContent !== ui && (ii.textContent = ui)
          },
          Ui = () => {
            const Ui = ui ? li.gameBridge.lookup("freeCameraPos", null) : null;
            ii(mi.current, ue(null !== Ui && void 0 !== Ui ? Ui : li.gameBridge.lookup("localPos", null), !1));
            const ei = li.gameBridge.lookup("targetedBlockPos", null);
            ii(Gi.current, ei ? ue(ei, !0) : "-")
          };
        return Ui(), (0, BU.gb)(Ui)
      }), [ui]), (0, Ni.jsxs)("div", {
        className: "WorldPanelCoordinates",
        children: [(0, Ni.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: Wi(ui ? "codeEditorWorld:camera" : "codeEditorWorld:position")
        }), (0, Ni.jsx)("span", {
          ref: mi
        }), (0, Ni.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: Wi("codeEditorWorld:lookingAt")
        }), (0, Ni.jsx)("span", {
          ref: Gi,
          hidden: Ui
        }), Ui && (0, Ni.jsxs)(Ni.Fragment, {
          children: [(0, Ni.jsx)("span", {
            children: Ri ? ue(Ri.pos, !0) : "-"
          }), Ri && (0, Ni.jsx)("span", {
            className: "WorldPanelCoordsName",
            children: Ri.name
          })]
        })]
      })
    }
    var ee = Ui(42545),
      Re = Ui(1965);

    function We(ii) {
      const ui = ii.currentTarget.getBoundingClientRect();
      return {
        x: (ii.clientX - ui.left) / ui.width,
        y: (ii.clientY - ui.top) / ui.height
      }
    }

    function me(ii) {
      const [ui, Ui] = (0, ei.useState)(!1), [Ri, Wi] = (0, ei.useState)(null), mi = (0, ei.useRef)(null);
      (0, ei.useEffect)((() => {
        if (!ui) return;
        let ii = null,
          Ui = null,
          ei = 1 / 0;
        const Ri = (0, BU.cb)((ui => {
          ei += ui;
          const Ri = mi.current;
          if (Ri === Ui && ei < 100) return;
          Ui = Ri, ei = 0;
          const Gi = Ri && li.gameBridge.lookup("blockAtViewPoint", Ri);
          var Ii, vi;
          (Ii = Gi) === (vi = ii) || null !== Ii && null !== vi && Ii.name === vi.name && (0, ee.g)(Ii.pos, vi.pos) && (0, ee.g)(Ii.normal, vi.normal) || (ii = Gi, Wi(Gi), li.gameBridge.send("setBlockHighlight", Gi))
        }));
        return () => {
          Ri(), null !== ii && li.gameBridge.send("setBlockHighlight", null), Wi(null)
        }
      }), [ui]);
      const Gi = (0, ei.useCallback)((() => {
        Ui(!1)
      }), []);
      YU(ui, Gi);
      const Ii = ei => {
          if (!ui) return;
          const Ri = li.gameBridge.lookup("blockAtViewPoint", We(ei));
          null !== Ri && (Ui(!1), ii(Ri.pos))
        },
        vi = ui ? (0, Re.h)(Ii, "pointerup") : null,
        Si = {
          onPointerDown: ii => {
            null === vi || void 0 === vi || vi.onPointerDown(ii)
          },
          onPointerMove: ii => {
            mi.current = We(ii)
          },
          onPointerLeave: () => {
            mi.current = null
          },
          onPointerUp: null === vi || void 0 === vi ? void 0 : vi.onPointerUp,
          onClick: ii => {
            "pointerType" in ii.nativeEvent && "touch" === ii.nativeEvent.pointerType || Ii(ii)
          }
        };
      return {
        picking: ui,
        setPicking: Ui,
        hovered: Ri,
        slotHandlers: Si
      }
    }

    function le(ii) {
      li.gameBridge.send("setFreeCameraMovesFly", ii)
    }

    function Ge(ii) {
      let {
        shown: ui,
        inView: Ui,
        setShown: mi,
        canInsertCode: li,
        unlock: Gi
      } = ii;
      const {
        t: Ii
      } = (0, ti.H)(), {
        isTouchScreen: Si
      } = (0, JU.j)(["isTouchScreen"]), Pi = (0, ei.useRef)(null), Di = (0, ei.useCallback)((() => {
        var ii;
        null === (ii = Pi.current.closest(".CodeEditorBg").querySelector(".cm-content")) || void 0 === ii || ii.focus()
      }), []), {
        control: Zi,
        take: zi,
        release: Yi,
        blocked: di
      } = function(ii, ui) {
        const [Ui, Ri] = (0, ei.useState)("none"), mi = (0, ei.useRef)("none"), [li, Gi] = (0, ei.useState)(!1), Ii = ii => {
          mi.current = ii, Ri(ii)
        }, vi = (0, ei.useCallback)((() => {
          const Ui = mi.current;
          "none" !== Ui && (Ii("none"), (0, CU.C)(ui.request), "mouse" === Ui && ii())
        }), [ii, ui]), Si = (0, ei.useCallback)((ii => {
          ie(ui.request) ? Gi(!0) : (Ii("mouse" === ii && "touchOnly" !== (0, FU.d)() ? "mouse" : "touch"), (0, CU.y)(ui.request))
        }), [ui]);
        return (0, Wi.h)("pointerLockUpdate", (ii => {
          ii && "touch" === mi.current && "touchOnly" !== (0, FU.d)() ? Ii("mouse") : ii || "mouse" !== mi.current || vi()
        })), (0, ei.useEffect)((() => {
          if (!li) return;
          const ii = () => {
            ie(ui.request) || Gi(!1)
          };
          return ii(), (0, CU.n)(ii)
        }), [li, ui]), YU("none" !== Ui, vi), (0, ei.useEffect)((() => {
          if ("none" === Ui) return;
          const ii = ii => {
            (0, zU.h)(ii.target) && vi()
          };
          return document.addEventListener("focusin", ii), () => {
            document.removeEventListener("focusin", ii)
          }
        }), [Ui, vi]), (0, ei.useEffect)((() => (document.addEventListener("pointerlockerror", vi), () => {
          document.removeEventListener("pointerlockerror", vi)
        })), [vi]), (0, ei.useEffect)((() => () => {
          "none" !== mi.current && ui.wanted() && (0, CU.C)(ui.request)
        }), [ui]), {
          control: Ui,
          take: Si,
          release: vi,
          blocked: li
        }
      }(Di, Gi), si = (0, nu.n)(Vu.d);
      (0, ei.useEffect)((() => {
        "touch" !== Zi || "shown" !== ui || si ? "none" === Zi && "expanded" === ui && mi("shown") : mi("expanded")
      }), [Zi, si]),
      function(ii, ui, Ui) {
        const Ri = (0, ei.useRef)(ui);
        Ri.current = ui;
        const Wi = (0, ei.useRef)(null);
        (0, ei.useLayoutEffect)((() => {
          if (!Ui) return;
          const ui = new pU((() => ii.current.getBoundingClientRect()), (ii => {
            var ui;
            "none" !== Ri.current && LU(null !== (ui = null === ii || void 0 === ii ? void 0 : ii.rect) && void 0 !== ui ? ui : null), (0, BU.jb)().setGameView(ii)
          }), (() => performance.now()));
          Wi.current = ui, ui.sync();
          const ei = (0, BU._)((() => {
            ui.sync()
          }));
          return () => {
            ei(), JU.c.set({
              worldPanelHud: null
            }), ui.stop(), Wi.current = null
          }
        }), [ii, Ui]), (0, ei.useLayoutEffect)((() => {
          const ii = Wi.current;
          ii && (ii.sync(), LU("none" === ui ? null : ii.rect), JU.c.set({
            worldPanelHud: ui
          }))
        }), [ui, Ui])
      }(Pi, "touch" === Zi ? "touchControls" : "none", Ui), (0, ei.useEffect)((() => {
        Ui || Yi()
      }), [Ui, Yi]);
      const {
        picking: Ti,
        setPicking: qi,
        hovered: gi,
        slotHandlers: {
          onPointerDown: ri,
          ...ki
        }
      } = me((ii => {
        Ri.h.dS("CodeEditorInsertText", {
          text: `[${ii.join(", ")}]`,
          focus: !Si
        }), (0, Vu.d)() && mi("hidden")
      })), ji = function() {
        const {
          allowed: ii,
          movesFly: ui
        } = (0, vi.j)("freeCamera"), Ui = (0, ei.useRef)(ui), Ri = (0, ei.useRef)(ui);
        return Ri.current !== ui && (Ri.current = ui, Ui.current = ui), (0, ei.useEffect)((() => () => {
          Ui.current && le(!1)
        }), []), {
          allowed: ii,
          on: ui,
          toggle: () => {
            Ui.current = !ui, le(!ui)
          }
        }
      }(), ni = (0, Xi.o)("hideCoordinates"), Hi = (0, vi.j)("localPlayerAlive"), Ei = !Hi || di;
      (0, ei.useEffect)((() => {
        Hi || Yi()
      }), [Hi, Yi]), (0, ei.useEffect)((() => {
        !Ei && li && Ui || qi(!1)
      }), [Ei, li, Ui, qi]);
      const fi = ji.on ? Qi.j : Qi.e,
        yi = Ti ? Qi.j : Qi.e;
      return (0, Ni.jsxs)("div", {
        className: "WorldPanel",
        children: [(0, Ni.jsxs)("div", {
          className: "WorldPanelHeader",
          "data-panel-drag": !0,
          children: [(0, Ni.jsx)("span", {
            className: "WorldPanelTitle",
            children: Ii("codeEditorWorld:title")
          }), "touch" === Zi && !si && (0, Ni.jsx)(Qi.e, {
            className: "WorldPanelButton",
            onClick: Yi,
            children: Ii("codeEditorWorld:backToCode")
          }), !Ei && ji.allowed && !Si && (0, Ni.jsx)(VU.i, {
            tooltipInner: Ii("codeEditorWorld:freeCameraTooltip"),
            hoverOnly: !0,
            children: (0, Ni.jsx)(fi, {
              className: "WorldPanelButton",
              ariaPressed: ji.on,
              ariaLabel: Ii("codeEditorWorld:freeCamera"),
              onClick: ji.toggle,
              children: (0, Ni.jsx)(Vi.e, {
                name: "video"
              })
            })
          }), !Ei && li && (0, Ni.jsx)(VU.i, {
            tooltipInner: Ii("codeEditorWorld:pickTooltip"),
            hoverOnly: !0,
            children: (0, Ni.jsxs)(yi, {
              className: "WorldPanelButton",
              ariaPressed: Ti,
              onClick: () => {
                Yi(), qi(!Ti)
              },
              children: [(0, Ni.jsx)(Vi.e, {
                name: "crosshairs"
              }), Ii("codeEditorWorld:pick")]
            })
          })]
        }), !ni && (0, Ni.jsx)(Ue, {
          freeCamera: ji.on,
          picking: Ti,
          hovered: gi
        }), (0, Ni.jsxs)("div", {
          ref: Pi,
          className: Oi()("WorldPanelSlot", {
            TouchControl: "touch" === Zi,
            Picking: Ti
          }),
          onPointerDown: ii => {
            0 !== ii.button || Ei || Ti || zi(ii.pointerType), ri(ii)
          },
          ...ki,
          children: [!Ei && !Ti && (0, Ni.jsx)("div", {
            className: "WorldPanelCrosshair",
            children: "+"
          }), !Ei && "touch" !== Zi && (0, Ni.jsxs)("div", {
            className: "WorldPanelHint",
            children: [Ti && Ii(Si ? "codeEditorWorld:tapToPick" : "codeEditorWorld:clickToPick"), !Ti && "none" === Zi && !ji.on && Ii(Si ? "codeEditorWorld:tapToPlay" : "codeEditorWorld:clickToPlay"), !Ti && "none" === Zi && ji.on && Ii("codeEditorWorld:clickToFly"), "mouse" === Zi && (0, Ni.jsxs)(Ni.Fragment, {
              children: [(0, Ni.jsx)(wU.c, {
                noaAction: "OpenLobbyLeaderboard"
              }), Ii("codeEditorWorld:backToCode")]
            })]
          }), Ei && (0, Ni.jsxs)("div", {
            className: "WorldPanelWaiting",
            children: [(0, Ni.jsx)("span", {
              children: Ii(Hi ? "codeEditorWorld:gameWaiting" : "codeEditorWorld:died")
            }), (0, Ni.jsx)(Qi.e, {
              onClick: QU.e,
              children: Ii("codeEditorWorld:toGame")
            })]
          })]
        })]
      })
    }
    var Ie = Ui(5328),
      ve = Ui(5062),
      Se = Ui(42552),
      Pe = Ui(42557);

    function De(ii) {
      return "notStarted" === ii.verdict || "failed" === ii.verdict || "notRun" === ii.verdict
    }

    function Ze(ii, ui) {
      return "pending" === ui.verdict ? ii("codeEditorConsole:blockRunPending", {
        n: ui.id
      }) : "failed" === ui.verdict ? ii("codeEditorConsole:blockRunFailed", {
        n: ui.id
      }) : "notRun" === ui.verdict ? void 0 === ui.reason ? ii("codeEditorConsole:blockRunNotRun", {
        n: ui.id
      }) : ii("codeEditorConsole:blockRunNotRunBecause", {
        n: ui.id,
        reason: ui.reason
      }) : ii("codeEditorConsole:blockRunRan", {
        n: ui.id
      })
    }

    function Xe(ii, ui) {
      return "pending" === ui.verdict ? ii("codeEditorConsole:runPending", {
        n: ui.id
      }) : De(ui) ? ii("failed" === ui.verdict ? "codeEditorConsole:runFailed" : "codeEditorConsole:runNotStarted", {
        n: ui.id
      }) : "unchanged" === ui.verdict ? ii("codeEditorConsole:runUnchanged", {
        n: ui.id
      }) : ui.callbacks.length > 0 ? ii("codeEditorConsole:runRunning", {
        n: ui.id,
        callbacks: ui.callbacks.join(", ")
      }) : ii("codeEditorConsole:runRunningNoCallbacks", {
        n: ui.id
      })
    }
    const Qe = (0, ei.memo)((function(ii) {
      let {
        entry: ui,
        goToLine: Ui
      } = ii;
      const {
        t: Ri
      } = (0, ti.H)(), [Wi, mi] = (0, ei.useState)(!1), li = (0, Ou.q)(ui.kind), {
        location: Gi
      } = ui;
      return (0, Ni.jsxs)("div", {
        className: Oi()("ConsoleRow", {
          ConsoleRowError: li,
          ConsoleRowNotice: "notice" === ui.kind,
          ConsoleRowResult: "result" === ui.kind
        }),
        children: [(0, Ni.jsxs)("div", {
          className: "ConsoleRowMain",
          children: [void 0 !== ui.callback && (0, Ni.jsx)("span", {
            className: "ConsoleRowCallback",
            children: ui.callback
          }), (0, Ni.jsx)("span", {
            className: "ConsoleRowText",
            children: li ? (0, Se.d)(ui.text, void 0, void 0 === ui.callback).text : ui.text
          }), ui.count > 1 && (0, Ni.jsxs)("span", {
            className: "ConsoleRowCount",
            "aria-label": Ri("codeEditorConsole:repeats", {
              count: ui.count
            }),
            children: ["\xd7", ui.count]
          }), Gi && (0, Ni.jsx)("button", {
            type: "button",
            className: "ConsoleRowLine",
            "aria-label": ui.codeBlock ? Ri("codeEditorConsole:goToBlockLine", {
              line: Gi.line
            }) : Ri("codeEditorConsole:goToLine", {
              path: Gi.path,
              line: Gi.line
            }),
            onClick: () => {
              Ui(Gi)
            },
            children: ui.codeBlock ? Ri("codeEditorConsole:blockLine", {
              line: Gi.line
            }) : `${Gi.path}:${Gi.line}`
          }), li && (0, Ni.jsx)("button", {
            type: "button",
            className: "ConsoleRowDetails",
            "aria-expanded": Wi,
            onClick: () => {
              mi(!Wi)
            },
            children: Ri(Wi ? "codeEditorConsole:hideDetails" : "codeEditorConsole:showDetails")
          })]
        }), Wi && (0, Ni.jsx)("pre", {
          className: "ConsoleRowRaw",
          children: ui.text
        })]
      })
    }));

    function ze(ii) {
      var ui;
      let {
        state: Ui,
        filter: Ri,
        codeBlock: Wi,
        goToLine: mi
      } = ii;
      const {
        t: li
      } = (0, ti.H)(), Gi = (0, ei.useRef)(null), Ii = (0, ei.useRef)(!0), vi = (0, ei.useRef)(0);
      (0, ei.useLayoutEffect)((() => {
        const ii = Gi.current;
        Ii.current && (ii.scrollTop = ii.scrollHeight)
      }), [Ui.entries, Ui.runs, Ri]), (0, ei.useEffect)((() => {
        const ii = Gi.current,
          ui = new ResizeObserver((() => {
            Ii.current && (ii.scrollTop = ii.scrollHeight)
          }));
        return ui.observe(ii), () => {
          ui.disconnect()
        }
      }), []);
      const Si = new Map;
      for (const ei of Ui.entries) {
        if (!(0, Pe.b)(ei, Ri)) continue;
        const ii = Si.get(ei.runId);
        ii ? ii.push(ei) : Si.set(ei.runId, [ei])
      }
      const Pi = ii => (0, Ni.jsx)(Qe, {
        entry: ii,
        goToLine: mi
      }, ii.id);
      return (0, Ni.jsx)("div", {
        className: "ConsoleListView",
        children: (0, Ni.jsxs)("div", {
          ref: Gi,
          className: "ConsoleList",
          onScroll: ii => {
            const ui = ii.currentTarget,
              Ui = ui.scrollTop < vi.current;
            vi.current = ui.scrollTop, Ii.current = ui.scrollHeight - ui.scrollTop - ui.clientHeight < 8 || Ii.current && !Ui
          },
          children: [(null !== (ui = Si.get(0)) && void 0 !== ui ? ui : []).map(Pi), Ui.runs.map((ii => {
            var ui;
            return (0, Ni.jsxs)(ei.Fragment, {
              children: [(0, Ni.jsx)("div", {
                className: Oi()("ConsoleRunDivider", {
                  ConsoleRunFailed: De(ii)
                }),
                children: Wi ? Ze(li, ii) : Xe(li, ii)
              }), (null !== (ui = Si.get(ii.id)) && void 0 !== ui ? ui : []).map(Pi)]
            }, ii.id)
          }))]
        })
      })
    }

    function Ye(ii) {
      let {
        store: ui,
        codeBlock: Ui,
        run: Ri,
        goToLine: Wi
      } = ii;
      const {
        t: mi
      } = (0, ti.H)(), li = (0, ve.d)(ui), [Gi, Ii] = (0, ei.useState)("all"), vi = 0 === li.entries.length && 0 === li.runs.length;
      return (0, Ni.jsxs)("div", {
        className: "CodeEditorConsolePanel",
        "data-replay-redact": !0,
        children: [(0, Ni.jsxs)("div", {
          className: "CodeEditorConsoleHeader",
          "data-panel-drag": !0,
          children: [(0, Ni.jsx)("span", {
            className: "CodeEditorConsoleTitle",
            children: mi("codeEditorConsole:title")
          }), Ri && (0, Ni.jsx)(VU.i, {
            tooltipInner: mi(Ui ? "codeEditorConsole:blockRunTooltip" : "codeEditorConsole:runTooltip"),
            hoverOnly: !0,
            children: (0, Ni.jsxs)(Qi.j, {
              className: "CodeEditorConsoleButton",
              onClick: Ri,
              children: [(0, Ni.jsx)(Vi.e, {
                name: "play"
              }), mi("codeEditorConsole:run")]
            })
          }), (0, Ni.jsx)(VU.i, {
            tooltipInner: mi("codeEditorConsole:clearTooltip"),
            hoverOnly: !0,
            children: (0, Ni.jsx)(Qi.e, {
              className: "CodeEditorConsoleButton",
              ariaLabel: mi("codeEditorConsole:clear"),
              onClick: () => {
                ui.clear()
              },
              children: (0, Ni.jsx)(Vi.e, {
                name: "trash-can"
              })
            })
          })]
        }), (0, Ni.jsx)("div", {
          className: "CodeEditorConsoleFilters",
          children: (0, Ni.jsx)(Ie.e, {
            options: [{
              value: "all",
              label: mi("codeEditorConsole:filterAll")
            }, {
              value: "errors",
              label: mi("codeEditorConsole:filterErrors")
            }, {
              value: "logs",
              label: mi("codeEditorConsole:filterLogs")
            }],
            value: Gi,
            onChange: Ii,
            ariaLabel: mi("codeEditorConsole:filterLabel"),
            keepsFocus: !0
          })
        }), vi && (0, Ni.jsx)("div", {
          className: "CodeEditorConsoleEmpty",
          children: mi(Ri ? Ui ? "codeEditorConsole:blockEmpty" : "codeEditorConsole:empty" : "codeEditorConsole:emptyViewOnly")
        }), !vi && (0, Ni.jsx)(ze, {
          state: li,
          filter: Gi,
          codeBlock: Ui,
          goToLine: Wi
        })]
      })
    }
    var de = Ui(42561);

    function se(ii) {
      let {
        store: ui,
        codeBlock: Ui,
        run: Ri,
        goToLine: Wi
      } = ii;
      const [mi, li] = (0, ru.v)(ru.j), Gi = null !== ui && mi, Ii = (0, ei.useCallback)((() => {
        li(!0), Bu("console")
      }), [li]), vi = (0, ei.useCallback)((() => {
        li(!1)
      }), [li]), Si = (0, ei.useCallback)((() => {
        mi ? vi() : Ii()
      }), [mi, vi, Ii]);
      (0, ei.useEffect)((() => {
        if (null !== ui) return function(ii, ui, Ui) {
          var ei, Ri;
          if (!ui) {
            let ii = 0;
            return de.c.subscribeErrors((ui => {
              let {
                mine: ei,
                runId: Ri
              } = ui;
              ei && Ri !== ii && !(0, Vu.d)() && (ii = Ri, Ui())
            }))
          }
          let Wi = null !== (ei = null === (Ri = ii.getState().runs.at(-1)) || void 0 === Ri ? void 0 : Ri.id) && void 0 !== ei ? ei : 0;
          return ii.subscribe((() => {
            const ui = ii.getState().runs.at(-1);
            "failed" !== (null === ui || void 0 === ui ? void 0 : ui.verdict) || ui.id === Wi || (0, Vu.d)() || (Wi = ui.id, Ui())
          }))
        }(ui, Ui, Ii)
      }), [ui, Ui, Ii]);
      const Pi = (0, ei.useCallback)((ii => {
        let {
          path: ui,
          line: Ui,
          column: ei
        } = ii;
        Wi(ui, Ui, void 0 === ei ? void 0 : ei - 1)
      }), [Wi]);
      return {
        shown: Gi,
        toggle: Si,
        close: vi,
        render: () => ui && (0, Ni.jsx)(Ye, {
          store: ui,
          codeBlock: Ui,
          run: Ri,
          goToLine: Pi
        })
      }
    }
    var Oe = Ui(5934),
      te = Ui(42258),
      Te = Ui(42583),
      qe = Ui(42569),
      he = Ui(42576);

    function ge(ii) {
      return ii.join(",")
    }
    const re = {
      entries: [],
      runs: [],
      activity: null
    };
    class ke {
      constructor() {
        this.state = re, this.nextRunId = 1, this.merger = new qe.d, this.listeners = new Set, this.getState = () => this.state, this.subscribe = ii => (this.listeners.add(ii), () => {
          this.listeners.delete(ii)
        }), this.clear = () => {
          this.merger.forgetRepeats();
          const ii = this.state.runs.at(-1);
          this.setState({
            ...this.state,
            entries: [],
            runs: this.state.runs.filter((ui => ui === ii || (0, Pe.f)(ui)))
          })
        }
      }
      startRun(ii) {
        this.merger.forgetRepeats();
        const ui = {
            id: this.nextRunId++,
            startedAt: ii,
            verdict: "pending",
            callbacks: [],
            mine: !0
          },
          Ui = [...this.state.runs, ui],
          ei = Ui.length > 50 ? Ui[0].id : null;
        return this.setState({
          ...this.state,
          runs: null === ei ? Ui : Ui.slice(1),
          entries: null === ei ? this.state.entries : this.state.entries.filter((ii => ii.runId > ei))
        }), ui
      }
      settle(ii, ui) {
        const Ui = this.state.runs.find((ui => {
          let {
            id: Ui
          } = ui;
          return Ui === ii
        }));
        Ui && (0, Pe.f)(Ui) && this.setState({
          ...this.state,
          runs: this.state.runs.map((ii => ii === Ui ? {
            ...ii,
            ...ui
          } : ii))
        })
      }
      addLine(ii, ui, Ui) {
        var ei, Ri, Wi;
        const mi = null === (ei = ui.codeBlock) || void 0 === ei ? void 0 : ei.line,
          li = void 0 === mi ? ui : {
            ...ui,
            location: {
              path: Te.d,
              line: mi
            }
          },
          Gi = null !== (Ri = null === (Wi = this.state.runs.at(-1)) || void 0 === Wi ? void 0 : Wi.id) && void 0 !== Ri ? Ri : 0,
          {
            entries: Ii,
            runs: vi
          } = this.merger.add(this.state.entries, this.state.runs, li, ii, Gi, Ui);
        this.setState({
          ...this.state,
          entries: Ii,
          runs: vi
        })
      }
      setState(ii) {
        this.state = ii;
        for (const ui of this.listeners) ui()
      }
    }
    const je = new class {
      constructor(ii) {
        this.deps = ii, this.blocks = new Map, this.leaveArmed = !1, ii.source.subscribeChat((ii => {
          this.addLine(ii)
        })), ii.source.subscribeRuns((ii => {
          this.settleRun(ii)
        }))
      }
      forBlock(ii) {
        return this.blockAt(ii)
      }
      startRun(ii) {
        const ui = this.blockAt(ii),
          Ui = ui.startRun(this.deps.now());
        return this.deps.setTimeout((() => {
          ui.settle(Ui.id, {
            verdict: "notRun"
          })
        }), de.b), Ui.id
      }
      blockAt(ii) {
        this.armLeave();
        const ui = ge(ii);
        let Ui = this.blocks.get(ui);
        return Ui || (Ui = new ke, this.blocks.set(ui, Ui)), Ui
      }
      armLeave() {
        this.leaveArmed || (this.leaveArmed = !0, this.deps.onNextLeave((() => {
          this.leaveArmed = !1, this.blocks.clear()
        })))
      }
      settleRun(ii) {
        var ui;
        null === (ui = this.blocks.get(ge(ii.pos))) || void 0 === ui || ui.settle(ii.runId, {
          verdict: ii.verdict,
          ..."notRun" === ii.verdict && null !== ii.reason ? {
            reason: ii.reason
          } : {}
        })
      }
      addLine(ii) {
        let {
          content: ui,
          worldCodeOutput: Ui
        } = ii;
        var ei;
        null !== Ui && void 0 !== Ui && Ui.codeBlock && (null === (ei = this.blocks.get(ge(Ui.codeBlock.pos))) || void 0 === ei || ei.addLine((0, Oe.i)(ui), Ui, this.deps.now()))
      }
    }({
      source: new he.e,
      onNextLeave: te.c,
      now: Date.now,
      setTimeout: (ii, ui) => {
        window.setTimeout(ii, ui)
      }
    });

    function ne(ii) {
      let {
        MS: ui,
        setWorld: Ui,
        toggleWorld: ei,
        aiShown: Ri,
        closeAi: Wi
      } = ii;
      const {
        t: mi
      } = (0, ti.H)(), li = Ri ? "ai" : "hidden" !== ui ? "world" : "code", Gi = [{
        value: "code",
        label: mi("codeEditorWorld:codePane")
      }, {
        value: "world",
        label: mi("codeEditorWorld:title")
      }];
      Ri && Gi.push({
        value: "ai",
        label: mi("codeEditorWorld:aiPane")
      });
      return (0, Ni.jsx)("div", {
        className: "CodeEditorPaneSwitch",
        children: (0, Ni.jsx)(Ie.e, {
          options: Gi,
          value: li,
          onChange: ii => {
            "world" !== ii ? (Ri && Wi(), Ui("hidden")) : "hidden" === ui ? ei() : Wi()
          },
          ariaLabel: mi("codeEditorWorld:panes"),
          keepsFocus: !0
        })
      })
    }
    var Ve = Ui(1569),
      He = Ui(2921);

    function Ee(ii) {
      let {
        forceOpen: ui,
        children: Ui
      } = ii;
      const {
        t: Ri
      } = (0, ti.H)(), [Wi, mi] = (0, ei.useState)(!1), li = Wi || ui, Gi = (0, ei.useRef)(null), Ii = (0, ei.useRef)(null), vi = (0, ei.useCallback)((() => {
        mi(!1)
      }), []);
      return (0, He.b)(Gi, vi), YU(Wi, vi), (0, Ve.q)("popup", Ii, vi, li), (0, Ni.jsxs)("div", {
        ref: Gi,
        className: "CodeEditorWindowsMenu",
        children: [(0, Ni.jsx)(VU.i, {
          tooltipInner: Ri("codeEditorPanels:windowsTooltip"),
          placement: "top",
          hideTooltip: li,
          children: (0, Ni.jsxs)(Qi.C, {
            className: "CodeEditorButton",
            ariaExpanded: li,
            onClick: () => {
              mi(!Wi)
            },
            children: [Ri("codeEditorPanels:windows"), (0, Ni.jsx)(Vi.e, {
              name: "caret-up",
              className: "CodeEditorWindowsCaret"
            })]
          })
        }), li && (0, Ni.jsx)(Di.e, {
          level: 3,
          surface: "raised",
          ref: Ii,
          className: "CodeEditorWindowsList",
          children: Ui
        })]
      })
    }
    const fe = (0, ei.forwardRef)((function(ii, ui) {
      let {
        id: Ui,
        shown: ei,
        toggle: Ri,
        className: Wi
      } = ii;
      const {
        t: mi
      } = (0, ti.H)();
      return (0, Ni.jsxs)("label", {
        ref: ui,
        className: Oi()("CodeEditorWindowEntry", Wi),
        "data-pad-focusable": !0,
        children: [(0, Ni.jsx)(Vi.e, {
          name: fu[Ui]
        }), (0, Ni.jsx)("span", {
          className: "CodeEditorWindowName",
          children: mi(Eu[Ui])
        }), (0, Ni.jsx)(qu.d, {
          checked: ei,
          onChange: Ri
        })]
      })
    }));
    var Ne = Ui(39181),
      ye = Ui(6793),
      Ke = Ui(1329),
      ce = Ui(1347),
      oe = Ui(39094),
      Fe = Ui(39089);
    const xe = {
        request: CU.e,
        wanted: () => (0, ce.h)(Ke.h.stack())
      },
      ae = {
        request: CU.f,
        wanted: () => null !== Ke.h.topDialog()
      };
    var Ae = Ui(1915);

    function Me() {
      return (0, Ae.k)({
        byPlayer: !0
      }), !0
    }

    function be(ii, ui) {
      const Ui = (0, ei.useRef)(ui);
      Ui.current = ui, (0, ei.useEffect)((() => {
        if (!ii) return;
        const ui = ii => {
          (0, zU.h)(ii.target) && !(0, zU.b)(ii) && (0, Yi.u)(ii.code) && (ii.stopPropagation(), ii.preventDefault(), function(ii) {
            const ui = Ui => {
              Ui.code === ii && ("keyup" === Ui.type ? (window.removeEventListener("keydown", ui, !0), window.removeEventListener("keyup", ui, !0)) : Ui.repeat && Ui.stopPropagation())
            };
            window.addEventListener("keydown", ui, !0), window.addEventListener("keyup", ui, !0)
          }(ii.code), Ui.current())
        };
        window.addEventListener("keydown", ui, !0);
        const ei = (0, QU.b)(Me);
        return () => {
          window.removeEventListener("keydown", ui, !0), ei()
        }
      }), [ii])
    }
    var Je = Ui(42590),
      we = Ui(1970),
      Be = Ui(4528);
    const pe = (0, ei.lazy)((() => Promise.all([Ui.e(363), Ui.e(360), Ui.e(362), Ui.e(359), Ui.e(119), Ui.e(361), Ui.e(140), Ui.e(169), Ui.e(358)]).then((() => Ui(54738))))),
      Le = (0, ei.lazy)((() => Promise.all([Ui.e(114), Ui.e(116), Ui.e(117), Ui.e(115), Ui.e(365)]).then((() => Ui(54910))))),
      Ce = (0, ei.lazy)((() => Promise.all([Ui.e(363), Ui.e(362), Ui.e(119), Ui.e(116), Ui.e(117), Ui.e(115), Ui.e(361), Ui.e(140), Ui.e(128)]).then((() => Ui(54917)))));

    function iR(ii) {
      return li.gameBridge.query("worldCodeAiChunk", ii)
    }

    function uR() {
      return li.gameBridge.query("worldCodeAiGameState", null)
    }

    function UR(ii) {
      const {
        gsUrl: ui,
        gameNameWithVariation: Ui,
        lobbyName: ei
      } = vu();
      return (0, Pi.postJsonWithMetricsCookiesAndJsonResponse)(`${ui}/code/get-lobby-code`, Si.Db["get-lobby-code"].toBuffer({
        gameNameWithVariation: Ui,
        lobbyName: ei,
        path: ii
      }), {
        retries: 1
      })
    }

    function eR(ii) {
      void 0 !== ii && (0, we.reportAnalyticsClick)({
        id: "code_editor.open",
        value: ii
      })
    }
    let RR = !1;
    const WR = [],
      mR = {
        message: "You do not have permission to view the code.",
        type: "warning"
      },
      lR = (0, ei.memo)((function(ii) {
        var ui, Ui, si, fi;
        let {
          show: oi,
          onOpen: xi,
          onClose: ai,
          isLobbyCode: bi
        } = ii;
        const Ji = (0, ei.useRef)(""),
          [wi, Bi] = (0, ei.useState)(null),
          Li = (0, ei.useRef)(bi),
          [Uu, eu] = (0, ei.useState)({
            message: null,
            type: null
          }),
          [Ru, Wu] = (0, ei.useState)(""),
          mu = Uu.message ? Uu : {
            message: Ru,
            type: "warning"
          },
          [lu, Iu] = (0, ei.useState)(!0),
          [Pu, Du] = (0, ru.v)(ru.m),
          [Zu, Xu] = (0, ru.v)(ru.e),
          [Qu, Ou] = (0, ei.useState)(!1),
          [tu, Tu] = (0, ei.useState)(!1),
          qu = (0, ei.useRef)(null),
          hu = (0, ei.useRef)(!1);
        (0, ei.useEffect)((() => {
          var ii;
          tu && hu.current && (hu.current = !1, null === (ii = qu.current) || void 0 === ii || ii.focus())
        }), [tu]);
        const gu = (0, Ne.g)(),
          ku = (0, ei.useRef)(null),
          ju = (0, ei.useRef)(null);
        (0, ei.useEffect)((() => {
          oi && (ku.current = null)
        }), [oi]);
        const {
          worldPanelHud: nu
        } = (0, JU.j)(["worldPanelHud"]), Eu = (0, Ke.l)(), fu = ii => {
          !oi || "report" === ii && bi || (bi || (ku.current = ii), SU.current = !0)
        };
        (0, Wi.h)("OpenReportMenu", (() => {
          fu("report")
        })), (0, Wi.h)("OpenStoreFromCodeEditor", (() => {
          fu("store")
        })), (0, ei.useEffect)((() => {
          const ii = ku.current,
            ui = (0, ce.w)(Eu);
          null === ii || "report" === ii && ("makeReport" === ui || "makeDiscordReport" === ui) || "store" === ii && Eu.some((ii => "page" === ii.kind)) || (ku.current = null, Eu.every((ii => "pause" === ii.kind)) ? Ri.h.dS("EditCodeBlock", {
            pos: wi,
            canChangePos: Li.current
          }) : (0, EU.z)())
        }), [Eu, wi]);
        const Nu = (0, ei.useRef)(!1);
        (0, ei.useEffect)((() => {
          bi && ((0, ce.k)(Eu, mi.r.WORLD_CODE) ? oi ? Nu.current && (Nu.current = !1, ju.current = ie.current, Ri.h.dS("EditLobbyCode", {
            pos: wi
          })) : Nu.current = !0 : Nu.current && (Nu.current = !1, (0, EU.z)()))
        }), [Eu, oi, bi, wi]), (0, ei.useEffect)((() => {
          if (oi) return () => {
            ju.current = null
          }
        }), [oi]);
        const [yu, Ku] = function() {
          const [ii, ui] = (0, ei.useState)(RR);
          return (0, Wi.h)("CodeEditorAiHelperShown", (ii => {
            ui(ii)
          })), [ii, (0, ei.useCallback)((ii => {
            RR = ii, Ri.h.dS("CodeEditorAiHelperShown", ii)
          }), [])]
        }(), [cu, ou] = (0, ei.useState)(null), [Fu, xu] = (0, ei.useState)([]), [au, Au] = (0, ei.useState)(0), [Mu, bu] = (0, ei.useState)(0), [Ju, wu] = (0, ei.useState)(""), pu = (0, ei.useRef)(null), [Lu, Cu] = (0, ei.useState)(bi ? Je.g : null), iU = bi || null !== wi, uU = (0, Xi.o)("canEditCode"), UU = (0, Xi.o)("canUseDevCreativeItems"), eU = (0, HU.j)("welcome"), RU = (0, HU.j)("docsOverview"), WU = RU ? "docsOverview" : "welcome", mU = null !== RU && void 0 !== RU ? RU : eU, lU = !!uU && ("docsButton" === mU || "hideDocsButton" === mU), GU = (0, HU.j)("aiHelperOverview"), IU = GU ? "aiHelperOverview" : "welcome", vU = null !== GU && void 0 !== GU ? GU : eU, SU = (0, ei.useRef)(!1), PU = (0, ei.useRef)(!1), DU = (0, ei.useRef)(null), [ZU, XU] = (0, ei.useState)(""), [zU, YU] = (0, ei.useState)(!1), [dU, sU] = (0, ei.useState)(null), OU = (0, vi.j)("connectedGame"), tU = bi && uU && "classic" === OU.gameNameWithVariation && !(0, Ti.G)(OU.lobbyName), [hU, gU] = (0, ei.useState)(null), [rU, kU] = (0, ei.useState)({
          [qi.g]: ""
        }), [jU, NU] = (0, ei.useState)(void 0), yU = `${OU.gameNameWithVariation}/${OU.lobbyName}`;
        (0, ei.useEffect)((() => {
          NU(void 0)
        }), [yU]);
        const [KU, cU] = (0, ei.useState)({
          assets: {},
          revision: 0
        }), FU = (0, ei.useRef)(KU), xU = (0, ei.useCallback)((ii => {
          var ui;
          ii.revision < FU.current.revision || (FU.current = ii, cU(ii), Wu(ii.startupError ? `Schematics could not load: ${ii.startupError}` : ""), null === (ui = De.current) || void 0 === ui || ui.onLobbyFilesChanged({
            ...We.current,
            ...(0, Fi.k)(ii.assets)
          }))
        }), []), [aU, AU] = (0, ei.useState)(qi.g), [MU, wU] = (0, ei.useState)(null), [BU, pU] = (0, ei.useState)(null), LU = (0, ei.useRef)(!1), CU = (0, ei.useRef)(null), ie = (0, ei.useRef)(aU);
        ie.current = aU;
        const ue = (0, ei.useRef)(MU);
        ue.current = MU;
        const Ue = MU ? null : dU,
          ee = Ue && !Ue.engineLocked ? Ue.worldCodeEngine : null,
          Re = (0, ei.useRef)(BU);
        Re.current = BU;
        const We = (0, ei.useRef)(rU);
        We.current = rU;
        const me = (0, ei.useRef)(null),
          le = (0, ei.useRef)(null),
          [Ie, ve] = (0, ei.useState)(!1),
          Se = (0, iu.p)(),
          Pe = (0, ei.useRef)([]),
          De = (0, ei.useRef)(null),
          Ze = (0, ei.useRef)(null),
          Xe = (0, ei.useRef)(null);

        function Qe(ii) {
          eu(ii), clearTimeout(DU.current), DU.current = setTimeout((() => {
            eu({
              message: null,
              type: null
            })
          }), 3e3)
        }
        const ze = (0, ei.useCallback)((function() {
            let ii = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            LU.current && CU.current && (li.gameBridge.send("sendCodeCollab", {
              kU: gi.c.Leave,
              jU: (0, gi.t)(CU.current),
              RS: !!ii || null
            }), LU.current = !1, CU.current = null), gU(null)
          }), []),
          Ye = (0, ei.useCallback)((ii => {
            const ui = {
              kind: "lobby",
              path: ii
            };
            CU.current = ui, AU(ii), Ji.current = "", li.gameBridge.send("sendCodeCollab", {
              kU: gi.c.Join,
              jU: (0, gi.t)(ui)
            }), LU.current = !0
          }), []),
          Oe = (0, ei.useCallback)((ii => {
            var ui;
            const Ui = null === (ui = Ze.current) || void 0 === ui ? void 0 : ui.collabState;
            return Ui && "lobby" === Ui.docKey.kind && Ui.docKey.path === ii && ie.current === ii ? Promise.resolve({
              doc: Ui.doc,
              version: Ui.version,
              clientID: Ui.clientID,
              docKey: Ui.docKey,
              httpConfig: Ui.httpConfig
            }) : new Promise(((ui, Ui) => {
              const ei = setTimeout((() => {
                  Pe.current = Pe.current.filter((ii => ii !== Ri)), Ui(new Error(`Timed out joining ${ii}`))
                }), 15e3),
                Ri = Ui => {
                  "lobby" === Ui.docKey.kind && Ui.docKey.path === ii && (clearTimeout(ei), Pe.current = Pe.current.filter((ii => ii !== Ri)), ui(Ui))
                };
              Pe.current.push(Ri), ie.current !== ii ? (ze(!0), Ye(ii)) : LU.current || Ye(ii)
            }))
          }), [Ye, ze]),
          te = (0, ei.useCallback)((async function(ii, ui) {
            let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1e4;
            const ei = Date.now();
            let Ri = ii in We.current;
            for (; Ri !== ui;) {
              if (Date.now() - ei > Ui) throw new Error(`Timed out waiting for lobby path ${ii} present=${ui}`);
              await (0, uu.I)(50), Ri = ii in We.current
            }
          }), []),
          qe = (0, ei.useCallback)((ii => {
            const ui = We.current,
              Ui = qi.g in ui && qi.i in ui;
            if (!(0, ri.j)(ii) || Ui) {
              if (ie.current === ii) {
                var ei;
                const Ri = Ui && (0, ri.j)(ii) ? ii === qi.g ? qi.i : qi.g : null !== (ei = (0, ri.c)(ui)) && void 0 !== ei ? ei : qi.g;
                le.current = {
                  fromPath: ii,
                  toPath: Ri
                }, AU(Ri)
              }
              li.gameBridge.send("sendCodeCollab", {
                kU: gi.c.DeleteFile,
                jU: (0, gi.t)({
                  kind: "lobby",
                  path: ie.current
                }),
                WS: ii
              })
            }
          }), []),
          he = (0, ei.useCallback)((ii => {
            ju.current = null, wU(null), pU(null), !bi || ii === ie.current && LU.current || (ze(!0), Ye(ii))
          }), [bi, ze, Ye]),
          ge = (0, ei.useCallback)(((ii, ui) => {
            const Ui = ci.g[ii],
              ei = Ui && ui in Ui.files ? ui : "index.ts";
            if (ii !== ue.current || ei !== Re.current) {
              var Ri;
              if (ii !== ue.current) null === (Ri = De.current) || void 0 === Ri || Ri.stopContinuousSync(), ze(!0);
              wU(ii), pU(ei)
            }
          }), [ze]),
          re = (0, ei.useCallback)((ii => {
            var ui;
            const Ui = ie.current,
              ei = We.current[Ui],
              Ri = LU.current && !ue.current && Ui in ii && void 0 !== ei ? {
                ...ii,
                [Ui]: ei
              } : ii;
            kU(Ri);
            const Wi = me.current;
            if (Wi && Wi in ii) me.current = null, Wi !== ie.current && he(Wi);
            else if (!(ie.current in ii) && LU.current && !ue.current) {
              var mi;
              he(null !== (mi = (0, ri.c)(ii)) && void 0 !== mi ? mi : qi.g)
            }
            null === (ui = De.current) || void 0 === ui || ui.onLobbyFilesChanged({
              ...Ri,
              ...(0, Fi.k)(FU.current.assets)
            })
          }), [he]),
          ke = (0, ei.useCallback)((() => UR(ie.current).then((async ii => {
            if (!LU.current || !ii.files) return null;
            re(ii.files);
            const ui = await Su({
              action: "state"
            });
            return xU(ui), {
              ...ii.files,
              ...(0, Fi.k)(ui.assets)
            }
          })).catch((ii => (console.error("[CodeCollab] Failed to fetch lobby files via HTTP", ii), Qe({
            message: "Could not refresh the file list",
            type: "warning"
          }), null)))), [re, xU]),
          Ve = () => {
            ai()
          },
          He = oi && (0, Be.m)(Eu);
        be(He, Ve), (0, ei.useEffect)((() => {
          if (Wu(""), !oi || !bi) return;
          let ii = !1;
          return FU.current = {
            assets: {},
            revision: 0
          }, cU(FU.current), Su({
            action: "state"
          }).then((ui => {
            ii || xU(ui)
          })).catch((ui => {
            console.error("Could not load project schematics", ui), ii || Wu("Could not load schematics. Reopen the Code Editor to retry.")
          })), () => {
            ii = !0
          }
        }), [oi, bi, xU]);
        const Ae = (0, ei.useCallback)((function() {
            let ii = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            CU.current && ("lobby" === CU.current.kind && de.c.startRun(), li.gameBridge.send("sendCodeCollab", {
              kU: gi.c.Submit,
              jU: (0, gi.t)(CU.current),
              ...ii ? {
                EU: "keepOpen"
              } : {}
            }))
          }), []),
          we = function() {
            let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
            "exportButton" === eU && ((0, EU.e)("exportButton"), SU.current = !0), (0, Gi.f)(ii), PU.current = !0, Ve()
          },
          lR = (0, ei.useCallback)((() => {
            if (!CU.current || "lobby" !== CU.current.kind) return;
            const ii = ZU.trim();
            (0, ki.x)(ii) ? (li.gameBridge.send("sendCodeCollab", {
              kU: gi.c.ReloadAsVariation,
              jU: (0, gi.t)(CU.current),
              EU: ii
            }), YU(!1)) : Qe({
              message: "Variation must be 1-32 characters: A-Z, a-z, 0-9, _, -",
              type: "warning"
            })
          }), [ZU]),
          GR = (0, ei.useCallback)((ii => {
            li.gameBridge.send("sendCodeCollab", {
              kU: gi.c.SetEngine,
              jU: (0, gi.t)({
                kind: "lobby",
                path: ie.current
              }),
              EU: ii
            })
          }), []),
          IR = (0, ei.useCallback)((ii => {
            if (!ue.current && uU && (Li.current || bi)) {
              if (bi) {
                var ui;
                const Ui = (0, ri.p)(We.current, ie.current),
                  ei = (0, ji.o)(ii, Ui);
                return Ji.current = ei, kU((ii => ({
                  ...ii,
                  [ie.current]: ei
                }))), void(null === (ui = De.current) || void 0 === ui || ui.onDocTextChanged(ie.current, ei))
              }
              Ji.current = ii, wu(ii)
            }
          }), [uU, bi]);
        (0, Wi.h)("EditLobbyCode", (ii => {
          var ui;
          let {
            pos: Ui,
            source: ei
          } = ii;
          zi.featureFlags.canSeePlayerWrittenText && bi && (ze(), Bi(Ui), Ji.current = "", kU({
            [qi.g]: ""
          }), sU(null), AU(qi.g), wU(null), pU(null), me.current = null, le.current = null, null === (ui = De.current) || void 0 === ui || ui.stopContinuousSync(), (0, ce.k)(Ke.h.stack(), mi.r.WORLD_CODE) || xi(), eR(ei), Ye(qi.g))
        })), (0, Wi.h)("EditCodeBlock", (ii => {
          let {
            pos: ui,
            canChangePos: Ui,
            source: ei
          } = ii;
          if (zi.featureFlags.canSeePlayerWrittenText && !bi)
            if (ze(), null !== ui && (ui = [...ui]), Bi(ui), Li.current = Ui, null !== ui) {
              var Ri;
              Ji.current = "", wu(""), xi(), "codeEditor" === (null === (Ri = Ke.h.topDialog()) || void 0 === Ri ? void 0 : Ri.menu) && eR(ei);
              const ii = {
                  kind: "codeBlock",
                  pos: ui
                },
                Wi = (0, gi.t)(ii);
              pu.current !== Wi && (pu.current = Wi, xu([]), bu(au)), Cu((0, Je.d)(Wi, [ui[0], ui[1], ui[2]], !!Ui)), CU.current = ii, li.gameBridge.send("sendCodeCollab", {
                kU: gi.c.Join,
                jU: (0, gi.t)(ii)
              }), LU.current = !0
            } else oi && ai()
        })), (0, Wi.h)("codeCollabRejoin", (ii => {
          const ui = CU.current ? (0, gi.t)(CU.current) : null;
          ui && ii.docKey === ui && (Ji.current = ii.doc, bi || wu(ii.doc), gU((ui => ui ? {
            ...ui,
            doc: ii.doc,
            version: ii.version,
            clientID: (0, Ki.d)()
          } : ui)))
        })), (0, Wi.h)("codeCollab", (ii => {
          var ui;
          const Ui = CU.current ? (0, gi.t)(CU.current) : null;
          if (ii.type === gi.e.LobbyFilesChanged && bi) {
            if ("string" !== typeof ii.files) return void ke();
            try {
              re(JSON.parse(ii.files))
            } catch (Gi) {
              console.error("[CodeCollab] Failed to parse lobby files", Gi), ke()
            }
            return
          }
          if (ii.type === gi.e.EngineSettings && bi) return void sU(Yu(ii.engineSettings));
          const ei = ii.type === gi.e.Joined ? (0, gi.g)(ii.docKey) : null,
            Wi = bi && "lobby" === (null === (ui = CU.current) || void 0 === ui ? void 0 : ui.kind) && (0, ri.j)(CU.current.path) && "lobby" === (null === ei || void 0 === ei ? void 0 : ei.kind) && (0, ri.j)(ei.path);
          if (!Ui || ii.docKey === Ui || Wi)
            if (ii.type !== gi.e.ForceClose) {
              if (oi)
                if (ii.type === gi.e.Joined) {
                  var mi;
                  const Ii = JSON.parse(ii.peers),
                    vi = ii.existingCursors ? JSON.parse(ii.existingCursors) : [],
                    Di = (0, Ki.d)(),
                    Zi = vu(),
                    {
                      gsUrl: Xi,
                      gameNameWithVariation: Qi,
                      lobbyName: zi
                    } = Zi,
                    Yi = null !== (mi = (0, gi.g)(ii.docKey)) && void 0 !== mi ? mi : CU.current;
                  Yi && (CU.current = Yi, "lobby" === Yi.kind && (AU(Yi.path), ie.current = Yi.path));
                  const di = Yi || (bi ? {
                    kind: "lobby",
                    path: ie.current
                  } : {
                    kind: "codeBlock",
                    pos: wi
                  });

                  function si(ui) {
                    var Ui, ei;
                    if (ui.schematicId && NU(ui.schematicId), !LU.current) return;
                    const Ri = null !== (Ui = ui.code) && void 0 !== Ui ? Ui : "",
                      Wi = null !== (ei = ui.collabVersion) && void 0 !== ei ? ei : 0;
                    Ji.current = Ri, bi || wu(Ri), bi && ui.files ? kU(ui.files) : bi && kU((ii => ({
                      ...ii,
                      [ie.current]: Ri
                    })));
                    const mi = {
                      doc: Ri,
                      version: Wi,
                      clientID: Di,
                      docKey: di,
                      peers: Ii,
                      editorCount: ii.editorCount,
                      existingCursors: vi,
                      httpConfig: Zi
                    };
                    if (gU(mi), "lobby" === di.kind) {
                      var li;
                      const ii = {
                        doc: Ri,
                        version: Wi,
                        clientID: Di,
                        docKey: di,
                        httpConfig: Zi
                      };
                      for (const ui of [...Pe.current]) ui(ii);
                      null === (li = De.current) || void 0 === li || li.startWhenReady()
                    }
                    ui.canSeeCode ? (clearTimeout(DU.current), eu({
                      message: null,
                      type: null
                    })) : function(ii) {
                      clearTimeout(DU.current), eu(ii)
                    }(mR);
                    const Gi = ju.current;
                    ju.current = null, bi && Gi && ui.files && Gi in ui.files && Gi !== ie.current && he(Gi)
                  }
                  bi ? UR(ie.current).then(si).catch((ii => {
                    console.error("[CodeCollab] Failed to fetch lobby code via HTTP", ii), ze()
                  })) : (0, Pi.postJsonWithMetricsCookiesAndJsonResponse)(`${Xi}/code/get-code-block`, Si.Db["get-code-block"].toBuffer({
                    gameNameWithVariation: Qi,
                    lobbyName: zi,
                    pos: wi
                  }), {
                    retries: 1
                  }).then(si).catch((ii => {
                    console.error("[CodeCollab] Failed to fetch code block via HTTP", ii), ze()
                  }))
                } else if (ii.type === gi.e.Presence) {
                if (!Ui) return;
                const Oi = JSON.parse(ii.peers);
                gU((ui => ui ? {
                  ...ui,
                  peers: Oi,
                  editorCount: ii.editorCount
                } : ui))
              }
            } else {
              var li;
              if (!Ui) return;
              oi && bi && "keptOpen" === ii.updates && Ri.h.dS("CodeEditorKeepEdits");
              const ti = CU.current;
              LU.current = !1, CU.current = null, gU(null);
              if (!bi || "close" === ii.updates) return (0, ye.i)(), void(oi && ai());
              if (!oi) return;
              const Ti = We.current,
                ki = le.current;
              le.current = null;
              const ji = "lobby" === (null === ti || void 0 === ti ? void 0 : ti.kind) && ti.path === (null === ki || void 0 === ki ? void 0 : ki.fromPath),
                ni = ki && (ji || ki.toPath in Ti || (0, ri.j)(ki.toPath)) ? ki.toPath : ie.current in Ti ? ie.current : null !== (li = (0, ri.c)(Ti)) && void 0 !== li ? li : qi.g;
              Ye(ni)
            }
        })), (0, Wi.h)("WorldLinkedSchematic", (ii => {
          NU(ii)
        })), (0, Wi.h)("refetchCode", (() => {
          zi.featureFlags.canSeePlayerWrittenText && oi && LU.current && (uU || (ze(), bi ? Ri.h.dS("EditLobbyCode", {
            pos: wi
          }) : Ri.h.dS("EditCodeBlock", {
            pos: wi,
            canChangePos: Li.current
          })))
        }));
        const vR = (0, ei.useCallback)((() => {
            oi && (Ou(!1), window.open("/docs", "_blank", "popup=yes,width=1200,height=800"))
          }), [oi]),
          SR = (0, ei.useCallback)((() => {
            Ou(!1)
          }), []);
        (0, ei.useEffect)((() => {
          oi && uU && ("docsButton" === mU && Qu ? (0, EU.e)("docsButton") : mU && EU.h.includes(mU) && !Qu && (Ou(!0), Ku(!1)))
        }), [oi, uU, mU, Qu, Ku]);
        const PR = (0, ei.useCallback)((() => {
          Ku(!1)
        }), [Ku]);
        (0, ei.useEffect)((() => {
          oi && uU && iU && ("aiHelperButton" === vU && yu ? (0, EU.e)("aiHelperButton") : vU && EU.c.includes(vU) && !yu && (Ku(!0), Ou(!1)))
        }), [oi, uU, iU, vU, yu, Ku]), (0, ei.useEffect)((() => {
          if (!He || !uU) return;
          const ii = bi ? "worldCode" : "codeBlock";
          return (0, EU.C)(ii, !0), () => {
            (0, EU.C)(ii, !1)
          }
        }), [He, uU, bi]), (0, ei.useEffect)((() => {
          if (oi) return () => {
            SU.current ? SU.current = !1 : (0, EU.z)()
          }
        }), [oi]), (0, ei.useEffect)((() => {
          (0, EU.G)("exportButton", !!UU)
        }), [UU]);
        const {
          t: DR
        } = (0, ti.H)(), ZR = !yu && au > Mu, XR = ZR ? Qi.N : Qi.C, QR = (0, ei.useCallback)(((ii, ui, Ui) => {
          Ri.h.dS("CodeEditorGoToLine", {
            path: ii,
            line: ui,
            column: Ui
          }), bi && he(ii)
        }), [bi, he]), zR = (0, ei.useMemo)((() => bi ? de.c : wi && je.forBlock(wi)), [bi, wi]), YR = (0, ei.useCallback)((() => {
          const ii = CU.current;
          "codeBlock" === (null === ii || void 0 === ii ? void 0 : ii.kind) ? Ri.h.dS("codeCollabRun", {
            docKey: (0, gi.t)(ii),
            runId: je.startRun(ii.pos)
          }): Ae(!0)
        }), [Ae]), dR = !!uU && (bi || !!Li.current), sR = se({
          store: zR,
          codeBlock: !bi,
          run: dR ? YR : null,
          goToLine: QR
        }), OR = (0, ei.useCallback)((ii => {
          Xe.current = ii
        }), []), tR = function(ii, ui) {
          const [Ui, Ri] = (0, ei.useState)(null);
          return (0, ei.useEffect)((() => {
            if (!ui) return void Ri(null);
            let Ui = !1;
            return Ci(ii).then((ii => {
              Ui || Ri(ii)
            }), (ii => {
              console.error("[CodeEditor] could not collect the imported plugins", ii), Ui || Ri(null)
            })), () => {
              Ui = !0
            }
          }), [ii, ui]), Ui
        }(rU, oi);
        (0, ei.useEffect)((() => {
          tR && MU && !tR.includes(MU) && (wU(null), pU(null), bi && !LU.current && Ye(ie.current))
        }), [MU, tR, bi, Ye]), Ze.current = {
          collabState: hU,
          ensureJoinedPath: Oe,
          waitForLobbyPath: te,
          pullLobbyFiles: ke,
          t: DR,
          canEditCode: !!uU
        }, De.current || (De.current = new Gu({
          getLobbyFiles: () => ({
            ...We.current,
            ...(0, Fi.k)(FU.current.assets)
          }),
          deleteSchematic: async ii => {
            const ui = await Su({
              action: "remove",
              path: ii,
              expectedRevision: FU.current.revision
            });
            xU(ui)
          },
          getActivePath: () => ie.current,
          getCollabSnapshot: () => {
            var ii;
            if (ue.current) return null;
            const ui = null === (ii = Ze.current) || void 0 === ii ? void 0 : ii.collabState;
            return ui ? {
              doc: ui.doc,
              version: ui.version,
              clientID: ui.clientID,
              docKey: ui.docKey,
              httpConfig: ui.httpConfig
            } : null
          },
          replaceActiveDoc: (ii, ui) => {
            var Ui, ei;
            return null !== (Ui = null === (ei = Xe.current) || void 0 === ei ? void 0 : ei.call(Xe, ii, ui)) && void 0 !== Ui && Ui
          },
          ensureJoined: ii => Ze.current.ensureJoinedPath(ii),
          createFile: (ii, ui) => {
            !1 !== (null === ui || void 0 === ui ? void 0 : ui.focus) && (me.current = ii), li.gameBridge.send("sendCodeCollab", {
              kU: gi.c.CreateFile,
              jU: (0, gi.t)({
                kind: "lobby",
                path: ie.current
              }),
              WS: ii
            })
          },
          renameFile: (ii, ui) => {
            const Ui = (0, gi.t)({
              kind: "lobby",
              path: ie.current
            });
            ie.current === ii && (le.current = {
              fromPath: ii,
              toPath: ui
            }, AU(ui)), li.gameBridge.send("sendCodeCollab", {
              kU: gi.c.RenameFile,
              jU: Ui,
              WS: ii,
              mS: ui
            })
          },
          deleteFile: ii => {
            qe(ii)
          },
          waitForLobbyPath: (ii, ui, Ui) => Ze.current.waitForLobbyPath(ii, ui, Ui),
          pullLobbyFiles: () => Ze.current.pullLobbyFiles(),
          setMessage: (ii, ui) => {
            Qe({
              message: ii,
              type: ui
            })
          },
          onUnlinked: () => {
            ve(!1)
          },
          t: ii => Ze.current.t(ii),
          canEditCode: () => Ze.current.canEditCode,
          getStorageKey: () => {
            const {
              gameNameWithVariation: ii,
              lobbyName: ui
            } = li.gameBridge.latest("connectedGame");
            return (0, iu.e)(ii, ui)
          }
        }));
        const TR = (0, ei.useCallback)((async ii => {
            const ui = De.current;
            if (!ui) return !1;
            try {
              return await ui.writeLobbyFiles(ii)
            } catch (Ui) {
              return console.error("World Code AI: couldn't write the change", Ui), !1
            }
          }), []),
          qR = (0, ei.useCallback)((async ii => {
            var ui, Ui;
            const ei = null === (ui = ii.find((ii => ii.path === Te.d))) || void 0 === ui ? void 0 : ui.text,
              Ri = CU.current;
            return void 0 !== ei && "codeBlock" === (null === Ri || void 0 === Ri ? void 0 : Ri.kind) && (!(null === (Ui = Xe.current) || void 0 === Ui || !Ui.call(Xe, (0, gi.t)(Ri), ei)) && (Ji.current = ei, wu(ei), !0))
          }), []),
          hR = (0, ei.useCallback)((async () => {
            try {
              var ii, ui;
              const Ui = await UR(qi.g);
              return !1 === Ui.canSeeCode ? null : null !== (ii = Ui.files) && void 0 !== ii ? ii : {
                [qi.g]: null !== (ui = Ui.code) && void 0 !== ui ? ui : ""
              }
            } catch (Ui) {
              return console.error("World Code AI: couldn't read World Code for a code block", Ui), null
            }
          }), []),
          gR = (0, ei.useMemo)((() => ({
            [Te.d]: Ju
          })), [Ju]),
          rR = (0, ei.useCallback)(((ii, ui) => {
            Ri.h.dS("CodeEditorGoToLine", {
              path: Te.d,
              line: ui
            })
          }), []);
        (0, ei.useEffect)((() => {
          yu && oi && bu(au)
        }), [yu, oi, au]);
        const kR = (0, ei.useCallback)((() => {
            var ii, ui;
            Ae();
            const Ui = (0, zi.isTouchscreen)() ? "open World Code again" : `press ${null!==(ii=null===(ui=Yi.x.OpenCodeEditor)||void 0===ui?void 0:ui[0])&&void 0!==ii?ii:"F8"}`,
              ei = bi ? `\ud83e\udd16 Try out your change, then ${Ui} to tell the AI Helper how it went.` : "\ud83e\udd16 Click the code block to try your change, then open it again to tell the AI Helper how it went.";
            Ri.h.dS("chat", {
              content: [{
                str: ei,
                style: {
                  color: ni.v.cyanUiText
                }
              }]
            })
          }), [Ae, bi]),
          jR = (0, ei.useCallback)((ii => {
            const ui = wi,
              Ui = Li.current;
            bi || !ui || li.gameBridge.lookup("codeBlockClickable", ui) ? (0, ye.k)(ii, {
              submit: () => {
                Ae(), Ri.h.dS("chat", {
                  content: [{
                    str: "\ud83e\udd16 Testing your change. The AI Helper comes back in a moment.",
                    style: {
                      color: ni.v.cyanUiText
                    }
                  }]
                }), !bi && ui && setTimeout((() => {
                  li.gameBridge.send("clickCodeBlock", ui)
                }), 1e3)
              },
              reopen: () => {
                (0, QU.q)() || (bi ? Ri.h.dS("EditLobbyCode", {
                  pos: ui
                }) : Ri.h.dS("EditCodeBlock", {
                  pos: ui,
                  canChangePos: Ui
                }))
              }
            }) : kR()
          }), [Ae, bi, wi, kR]),
          nR = (0, ei.useCallback)((() => {
            Ku(!1)
          }), [Ku]),
          VR = (0, ei.useRef)(Ve);
        VR.current = Ve;
        const HR = (0, ei.useCallback)((function(ii) {
            let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            Ri.h.dS("WorldCodeAiDraft", {
              text: ii,
              send: ui
            }), Ri.h.dS("EditLobbyCode", {
              pos: wi
            })
          }), [wi]),
          ER = (0, ei.useCallback)((ii => {
            ii.codeBlock && !bi && VR.current(), ii.codeBlock ? Ri.h.dS("EditCodeBlock", {
              pos: [...ii.pos],
              canChangePos: ii.canChangePos
            }) : Ri.h.dS("EditLobbyCode", {
              pos: wi
            })
          }), [wi, bi]);
        (0, Wi.h)("WorldCodeAiDraft", (ii => {
          bi && (ou(ii), Ku(!0))
        }));
        const fR = !!uU && !!mU && EU.h.includes(mU),
          NR = !!uU && !!vU && EU.c.includes(vU);
        (0, ei.useEffect)((() => {
          oi && yu && iU && !fR && Ou(!1)
        }), [oi, yu, iU, fR]);
        const yR = (0, ei.useCallback)((() => {
            Ku(!1), Ou(!1)
          }), [Ku]),
          {
            MS: KR,
            setWorld: cR,
            toggleWorld: oR
          } = function(ii) {
            let {
              showAi: ui,
              showDocs: Ui,
              showChat: Ri,
              showConsole: Wi,
              hideOtherRightPanels: mi
            } = ii;
            const [li, Gi] = (0, ei.useState)("hidden"), Ii = (0, ei.useRef)(null), vi = (0, ei.useCallback)((() => {
              Ii.current = null, Gi((ii => "hidden" === ii ? ii : (0, Vu.d)() ? "hidden" : "shown"))
            }), []);
            (0, ei.useEffect)((() => {
              (ui || Ui) && vi()
            }), [ui, Ui, vi]), (0, ei.useEffect)((() => {
              Ri && vi()
            }), [Ri, vi]), (0, ei.useEffect)((() => {
              Wi && vi()
            }), [Wi, vi]);
            const Si = "hidden" !== li && (0, Vu.d)();
            (0, ei.useLayoutEffect)((() => {
              if (Si) {
                const ii = document.activeElement;
                ii instanceof HTMLElement && ii.closest(".cm-content") && (Ii.current = ii, ii.blur())
              } else {
                var ii;
                null === (ii = Ii.current) || void 0 === ii || ii.focus(), Ii.current = null
              }
            }), [Si]);
            const Pi = (0, ei.useCallback)((() => {
              "hidden" === li ? (Gi("shown"), (0, Vu.d)() && mi()) : Gi("hidden")
            }), [li, mi]);
            return {
              MS: li,
              setWorld: Gi,
              toggleWorld: Pi
            }
          }({
            showAi: yu,
            showDocs: Qu,
            showChat: tu,
            showConsole: sR.shown,
            hideOtherRightPanels: yR
          }),
          FR = (0, ei.useCallback)((() => {
            cR("hidden")
          }), [cR]),
          xR = (0, ei.useCallback)((() => {
            Tu(!1)
          }), []),
          aR = yu && null !== Lu && iU,
          AR = (0, ei.useCallback)((() => {
            ou(null)
          }), []),
          [MR, bR] = (0, ei.useState)(null);
        (0, Wi.h)("WorldCodeAiSelection", (ii => {
          oi && (bR(ii), Ku(!0), Ou(!1))
        }));
        const JR = (0, ei.useCallback)((() => {
          bR(null)
        }), []);
        (0, ei.useEffect)((() => de.c.subscribeErrors((ii => {
          let {
            text: ui
          } = ii;
          (bi || null !== pu.current) && (xu((ii => [...ii, ui].slice(-10))), Au((ii => ii + 1)), (0, ye.g)(ui))
        }))), [bi]), (0, ei.useEffect)((() => {
          if (!oi || !bi || !Se) return;
          let ii = !1;
          return (async (ui, Ui) => {
            const ei = await (null === (ui = De.current) || void 0 === ui ? void 0 : ui.tryRestoreHandle());
            !ii && ei && (ve(!0), null === (Ui = De.current) || void 0 === Ui || Ui.startWhenReady())
          })(), () => {
            ii = !0
          }
        }), [oi, bi, Se]), (0, ei.useEffect)((() => {
          var ii;
          oi || (null === (ii = De.current) || void 0 === ii || ii.stopContinuousSync(), ze(!1), PU.current && (PU.current = !1, (0, Ii.c)()))
        }), [oi, ze]);
        const wR = (0, ei.useCallback)((async () => {
            if (Se && De.current) try {
              if (!await De.current.linkFolder()) return;
              ve(!0), await De.current.startWhenReady()
            } catch (ii) {
              console.error("[WorldCodeDirectorySync] Link failed", ii), Qe({
                message: DR("codeEditor:directorySyncError"),
                type: "warning"
              })
            }
          }), [Se, DR]),
          BR = (0, ei.useCallback)((async () => {
            De.current && await De.current.unlinkFolder()
          }), []),
          pR = (0, ei.useCallback)((() => {
            Se ? Ie ? BR() : wR() : Ei.NotificationProvider.showAlertPopup({
              title: "codeEditor:directorySyncUnsupported",
              subtitle: "codeEditor:directorySyncUnsupportedBody",
              confirmText: "general:ok",
              middleScreenPopupContainerClassName: Ai.e
            })
          }), [Se, Ie, wR, BR]),
          LR = {
            chat: tu && gu,
            console: sR.shown,
            worldView: "hidden" !== KR,
            docs: Qu,
            ai: aR
          },
          CR = TU(Hu.filter((ii => LR[ii]))),
          iW = ii => CR.includes(ii),
          uW = iW("worldView") && !(bi && null !== (0, ce.I)(Eu)),
          UW = ii => LR[ii] && !iW(ii),
          eW = (ii, ui) => () => {
            UW(ii) ? Bu(ii) : ui()
          },
          RW = fR && UW("docs") ? "docs" : NR && UW("ai") && "ai";
        (0, ei.useEffect)((() => {
          RW && Bu(RW)
        }), [RW]);
        const WW = (0, Ni.jsx)(Ge, {
            shown: KR,
            inView: uW,
            setShown: cR,
            canInsertCode: !!uU && !MU,
            unlock: bi ? xe : ae
          }),
          mW = (0, Ni.jsx)(ei.Suspense, {
            fallback: (0, Ni.jsx)("div", {
              className: "DocsPanel",
              children: (0, Ni.jsx)(di.e, {})
            }),
            children: (0, Ni.jsx)(Le, {
              popOutDocs: vR,
              hideDocs: SR,
              tutorialEnabled: !!uU
            })
          }),
          lW = aR && (0, Ni.jsx)(ei.Suspense, {
            fallback: (0, Ni.jsx)("div", {
              className: "CodeEditorPanelLoading",
              children: (0, Ni.jsx)(di.e, {})
            }),
            children: (0, Ni.jsx)(Ce, {
              target: Lu,
              chatKey: `${OU.gameNameWithVariation}/${OU.lobbyName}/aiHelper`,
              historyKey: `${OU.gameNameWithVariation}/${OU.lobbyName}/${Lu.key}`,
              schematicId: jU,
              files: Lu.codeBlock ? gR : rU,
              activePath: Lu.codeBlock ? Te.d : aU,
              canEdit: !!uU && (Lu.codeBlock ? !!Li.current : !MU),
              isLoaded: null !== hU,
              errors: Fu,
              errorCount: au,
              applyFiles: Lu.codeBlock ? qR : TR,
              submit: kR,
              testRun: jR,
              close: nR,
              goToLine: Lu.codeBlock ? rR : QR,
              openWorldCode: Lu.codeBlock ? HR : void 0,
              readWorldCode: Lu.codeBlock ? hR : void 0,
              viewChunk: iR,
              viewGameState: uR,
              openTarget: uU ? ER : void 0,
              draft: cu,
              onDraftUsed: AR,
              selection: MR,
              onSelectionUsed: JR
            }, Lu.key)
          }),
          GW = bi && "hidden" !== KR,
          IW = {
            CodeEditorLight: Pu,
            WorldShown: uW,
            WorldTouchControl: "touchControls" === nu
          },
          vW = (0, Ni.jsxs)(Ni.Fragment, {
            children: [(0, Ni.jsx)(VU.i, {
              tooltipInner: DR(UU ? "codeEditor:exportTooltip" : "codeEditor:exportOwnerOnly"),
              delayShow: UU ? void 0 : 0,
              hideTooltip: "exportButton" === eU,
              children: (0, Ni.jsx)(HU.h, {
                tutorial: "welcome",
                step: "exportButton",
                text: DR("codeEditor:tutorialExport"),
                enabled: !!uU,
                children: (0, Ni.jsx)(Qi.j, {
                  className: "CodeEditorButton",
                  disabled: !UU,
                  onClick: () => {
                    we()
                  },
                  padDestructive: !0,
                  children: DR("codeEditor:exportWorld")
                })
              })
            }), UU && Date.now() < Date.UTC(2027, 0, 1) && (0, Ni.jsx)(oU, {
              onExport: we
            }), (0, Ni.jsx)(ne, {
              MS: KR,
              setWorld: cR,
              toggleWorld: oR,
              aiShown: aR,
              closeAi: nR
            })]
          }),
          SW = uU && (0, Ni.jsx)(VU.i, {
            tooltipInner: DR("codeEditor:helpTooltip"),
            hideTooltip: "helpButton" === eU,
            children: (0, Ni.jsx)(HU.h, {
              tutorial: "welcome",
              step: "helpButton",
              text: DR("codeEditor:tutorialHelpButton"),
              placement: "bottom",
              children: (0, Ni.jsx)(Qi.e, {
                className: "CodeEditorHelpButton",
                ariaLabel: DR("codeEditor:helpTooltip"),
                onClick: () => {
                  (0, EU.e)("helpButton"), Ei.NotificationProvider.showCustomPopup({
                    body: ii => (0, Ni.jsx)(fU, {
                      close: ii
                    }),
                    unlockPointerKey: "codeEditorTutorials",
                    middleScreenPopupContainerClassName: Ai.e
                  })
                },
                children: (0, Ni.jsx)("div", {
                  className: "CodeEditorHelpButtonInner",
                  children: (0, Ni.jsx)(Vi.e, {
                    name: "circle-question"
                  })
                })
              })
            })
          }),
          PW = (0, Ni.jsxs)(Ni.Fragment, {
            children: [(0, Ni.jsx)(HU.d, {
              tutorial: "welcome",
              step: "codeBlockIntro",
              text: DR("codeEditor:tutorialCodeBlockIntro"),
              enabled: !!uU && !bi
            }), (0, Ni.jsx)(HU.d, {
              tutorial: "welcome",
              step: "worldCodeIntro",
              text: (0, Ni.jsxs)(Ni.Fragment, {
                children: [(0, Ni.jsx)("p", {
                  children: DR("codeEditor:tutorialWorldCodeWelcome")
                }), (0, Ni.jsxs)("ul", {
                  className: "TutorialStepList",
                  children: [(0, Ni.jsx)("li", {
                    children: DR("codeEditor:tutorialWorldCodeUseSetUp")
                  }), (0, Ni.jsx)("li", {
                    children: DR("codeEditor:tutorialWorldCodeUseReact")
                  }), (0, Ni.jsx)("li", {
                    children: DR("codeEditor:tutorialWorldCodeUseRun")
                  })]
                })]
              }),
              enabled: !!uU && bi
            }), (0, Ni.jsx)(yi, {
              peers: null !== (ui = null === hU || void 0 === hU ? void 0 : hU.peers) && void 0 !== ui ? ui : []
            }), (0, Ni.jsxs)("div", {
              className: Oi()("CodeEditorMainArea", {
                WorldCovers: uW && "expanded" === KR,
                WorldCoversWhenNarrow: uW && "shown" === KR
              }),
              children: [(0, Ni.jsxs)(qU, {
                panels: {
                  chat: LR.chat && {
                    content: (0, Ni.jsx)(bU, {
                      inputRef: qu
                    }),
                    close: xR
                  },
                  console: LR.console && {
                    content: sR.render(),
                    close: sR.close
                  },
                  worldView: LR.worldView && {
                    content: WW,
                    close: FR
                  },
                  docs: LR.docs && {
                    content: mW,
                    close: fR ? void 0 : SR
                  },
                  ai: LR.ai && {
                    content: lW,
                    close: NR ? void 0 : nR
                  }
                },
                worldExpanded: "expanded" === KR,
                children: [bi && (0, Ni.jsx)(Mi, {
                  schematics: KU.assets,
                  onManageSchematic: ii => {
                    uU && Ei.NotificationProvider.showCustomPopup({
                      body: ui => (0, Ni.jsx)(zu, {
                        initialPath: ii,
                        onChanged: xU,
                        onClose: ui
                      }),
                      unlockPointerKey: "worldCodeSchematics",
                      middleScreenPopupContainerClassName: Ai.e
                    })
                  },
                  files: rU,
                  activePath: aU,
                  canEdit: !!uU,
                  directoryLinked: Ie,
                  pluginNames: null !== tR && void 0 !== tR ? tR : WR,
                  activePluginName: MU,
                  activePluginFile: BU,
                  onSelect: he,
                  onSelectPlugin: ge,
                  onToggleDirectorySync: pR,
                  onCreate: ii => {
                    me.current = ii, li.gameBridge.send("sendCodeCollab", {
                      kU: gi.c.CreateFile,
                      jU: (0, gi.t)({
                        kind: "lobby",
                        path: ie.current
                      }),
                      WS: ii
                    })
                  },
                  onRename: (ii, ui) => {
                    ie.current === ii && (le.current = {
                      fromPath: ii,
                      toPath: ui
                    }, AU(ui)), li.gameBridge.send("sendCodeCollab", {
                      kU: gi.c.RenameFile,
                      jU: (0, gi.t)({
                        kind: "lobby",
                        path: ie.current
                      }),
                      WS: ii,
                      mS: ui
                    })
                  },
                  onRenameFolder: (ii, ui) => {
                    const [Ui] = (0, ri.o)([ie.current], ii, ui);
                    Ui && (le.current = {
                      fromPath: Ui[0],
                      toPath: Ui[1]
                    }, AU(Ui[1])), li.gameBridge.send("sendCodeCollab", {
                      kU: gi.c.RenameFolder,
                      jU: (0, gi.t)({
                        kind: "lobby",
                        path: ie.current
                      }),
                      WS: ii,
                      mS: ui
                    })
                  },
                  onDelete: qe
                }), (0, Ni.jsx)(ei.Suspense, {
                  fallback: (0, Ni.jsx)("div", {
                    className: "CodeEditorContent",
                    children: (0, Ni.jsx)(di.e, {})
                  }),
                  children: (0, Ni.jsx)(pe, {
                    isLobbyCode: bi,
                    code: hU ? hU.doc : Ji.current,
                    files: bi ? rU : void 0,
                    activePath: bi ? aU : void 0,
                    pluginName: MU,
                    pluginFile: BU,
                    pluginSource: MU && BU ? null === (Ui = ci.g[MU]) || void 0 === Ui ? void 0 : Ui.files[BU] : void 0,
                    onChange: IR,
                    canEditCode: uU,
                    setTemporaryMessage: Qe,
                    onEscape: Me,
                    showTooltips: lu,
                    lightMode: Pu,
                    collabState: hU,
                    setActiveDocReplacer: OR,
                    showAiHints: iU && Zu,
                    canAiChangeCode: dR,
                    consoleStore: zR,
                    onRemoteDocChange: ii => {
                      var ui;
                      (Ji.current = ii, bi) ? (kU((ui => ({
                        ...ui,
                        [ie.current]: ii
                      }))), null === (ui = De.current) || void 0 === ui || ui.onDocTextChanged(ie.current, ii)) : wu(ii)
                    }
                  })
                })]
              }), (0, Ni.jsx)("div", {
                className: Oi()("CodeEditorMessage", {
                  CodeEditorMessageHidden: !mu.message,
                  CodeEditorMessageSuccess: "success" === mu.type
                }),
                children: mu.message && (0, Ni.jsx)(Di.e, {
                  level: 2,
                  className: "CodeEditorMessageText",
                  children: mu.message
                })
              })]
            }), !bi && uU && Li.current && (0, Ni.jsx)(du, {
              length: Ju.length
            }), bi && uU && !MU && (0, Ni.jsx)(du, {
              length: null !== (si = null === (fi = rU[aU]) || void 0 === fi ? void 0 : fi.length) && void 0 !== si ? si : 0,
              worldCodeOtherFilesLength: (0, ri.p)(rU, aU)
            }), (null === Ue || void 0 === Ue ? void 0 : Ue.fallback) && (0, Ni.jsx)(su, {
              fallback: Ue.fallback,
              onGoToLine: QR
            }), (0, Ni.jsxs)("div", {
              className: "CodeEditorButtons",
              "data-pad-hint-bar-avoid": !0,
              children: [(0, Ni.jsx)(VU.i, {
                tooltipInner: DR(Pu ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                placement: "top",
                children: (0, Ni.jsx)(Qi.e, {
                  className: "CodeEditorButton CodeEditorThemeButton",
                  ariaLabel: DR(Pu ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                  onClick: () => {
                    Du(!Pu)
                  },
                  children: (0, Ni.jsx)(Vi.e, {
                    name: Pu ? "moon" : "sun-bright"
                  })
                })
              }), (0, Ni.jsx)(VU.i, {
                tooltipInner: DR(GW ? "codeEditorWorld:submitCodeTooltip" : "codeEditor:submitCodeTooltip"),
                placement: "top",
                children: (0, Ni.jsx)(Qi.j, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    Ae(GW), GW && Bu("worldView")
                  },
                  padDefaultFocus: !0,
                  children: DR("codeEditor:submitCode")
                })
              }), (0, Ni.jsxs)(Ee, {
                forceOpen: lU,
                children: [(0, Ni.jsx)(HU.h, {
                  tutorial: WU,
                  step: Qu ? "hideDocsButton" : "docsButton",
                  text: DR(Qu ? "codeEditor:tutorialHideDocs" : "codeEditor:tutorialDocs"),
                  enabled: !!uU,
                  placement: "top",
                  waitForClick: !0,
                  onPrevious: Qu && "welcome" === WU ? SR : void 0,
                  children: (0, Ni.jsx)(fe, {
                    id: "docs",
                    shown: iW("docs"),
                    toggle: eW("docs", (() => {
                      (0, EU.e)(Qu ? "hideDocsButton" : "docsButton"), Ou(!Qu), Ku(!1)
                    }))
                  })
                }), gu && (0, Ni.jsx)(fe, {
                  id: "chat",
                  shown: iW("chat"),
                  toggle: eW("chat", (() => {
                    hu.current = !tu, Tu(!tu)
                  }))
                }), zR && (0, Ni.jsx)(fe, {
                  id: "console",
                  shown: iW("console"),
                  toggle: eW("console", sR.toggle)
                }), (0, Ni.jsx)(fe, {
                  id: "worldView",
                  className: "CodeEditorWorldEntry",
                  shown: uW,
                  toggle: eW("worldView", oR)
                })]
              }), iU && (0, Ni.jsx)(HU.h, {
                tutorial: IU,
                step: yu ? "hideAiHelperButton" : "aiHelperButton",
                text: DR(yu ? "codeEditorAiTutorial:hideAiHelperButton" : "welcome" === IU ? "codeEditorAiTutorial:welcomeAiHelperButton" : "codeEditorAiTutorial:aiHelperButton"),
                enabled: !!uU,
                placement: "top",
                waitForClick: !0,
                onPrevious: yu && "welcome" === IU ? PR : void 0,
                children: (0, Ni.jsx)(XR, {
                  className: "CodeEditorButton",
                  onClick: eW("ai", (() => {
                    (0, EU.e)(yu ? "hideAiHelperButton" : "aiHelperButton"), Ku(!yu), Ou(!1)
                  })),
                  children: yu && !UW("ai") ? "Hide AI Helper" : ZR ? "Fix error with AI" : "AI Helper"
                })
              }), (0, Ni.jsx)(VU.i, {
                tooltipInner: DR("codeEditor:formatCodeTooltip"),
                placement: "top",
                children: (0, Ni.jsx)(Qi.e, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    Ri.h.dS("FormatCode")
                  },
                  children: DR("codeEditor:formatCode")
                })
              }), (0, Ni.jsx)(VU.i, {
                tooltipInner: DR("codeEditor:copyCodeTooltip"),
                placement: "top",
                children: (0, Ni.jsx)(Qi.e, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    navigator.clipboard.writeText(Ji.current).then((() => {
                      Qe({
                        message: "Successfully copied code to clipboard",
                        type: "success"
                      })
                    })).catch((() => {
                      Qe({
                        message: "Failed to copy code to clipboard",
                        type: "warning"
                      })
                    }))
                  },
                  children: DR("codeEditor:copyCode")
                })
              }), (0, Ni.jsx)(VU.i, {
                tooltipInner: DR(lu ? "codeEditor:hideTooltipsTooltip" : "codeEditor:showTooltipsTooltip"),
                placement: "top",
                children: (0, Ni.jsx)(Qi.e, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    Iu(!lu)
                  },
                  children: DR(lu ? "codeEditor:hideTooltips" : "codeEditor:showTooltips")
                })
              }), !bi && (0, Ni.jsx)(VU.i, {
                tooltipInner: DR("codeEditor:worldCodeTooltip"),
                placement: "top",
                hideTooltip: "worldCodeButton" === eU,
                children: (0, Ni.jsx)(HU.h, {
                  tutorial: "welcome",
                  step: "worldCodeButton",
                  text: DR("codeEditor:tutorialWorldCodeButton"),
                  enabled: !!uU,
                  placement: "top",
                  waitForClick: !0,
                  children: (0, Ni.jsx)(Qi.C, {
                    className: "CodeEditorButton",
                    onClick: () => {
                      "worldCodeButton" === eU && ((0, EU.e)("worldCodeButton"), SU.current = !0), Ri.h.dS("EditLobbyCode", {
                        pos: wi
                      })
                    },
                    children: DR("codeEditor:worldCode")
                  })
                })
              }), (bi || ee || iU) && (0, Ni.jsx)(VU.i, {
                tooltipInner: DR("codeEditor:moreOptionsTooltip"),
                placement: "top",
                children: (0, Ni.jsx)(Qi.e, {
                  className: "CodeEditorButton CodeEditorMoreButton",
                  onClick: () => {
                    YU(!0)
                  },
                  children: (0, Ni.jsx)(Vi.e, {
                    name: "ellipsis"
                  })
                })
              })]
            }), zU && (0, Ni.jsx)(Hi.c, {
              middleScreenPopupContainerClassName: "CodeEditorMoreOptionsPopup",
              close: () => {
                YU(!1)
              },
              body: (0, Ni.jsx)(nU, {
                engine: ee,
                onSetEngine: GR,
                aiHints: iU ? {
                  shown: Zu,
                  setShown: Xu
                } : null,
                isWorldCode: bi,
                variation: tU ? {
                  name: ZU,
                  setName: XU,
                  reload: lR
                } : null
              })
            })]
          });
        return bi ? oi && (0, Ni.jsxs)(oe.c, {
          className: Oi()("CodeEditorBg", IW),
          bleed: !0,
          "data-taps-while-playing": "",
          children: [(0, Ni.jsx)(Fe.f, {
            children: (0, Ni.jsxs)("div", {
              className: "CodeEditorBarControls",
              children: [vW, SW]
            })
          }), PW]
        }) : (0, Ni.jsxs)(Zi.d, {
          className: Oi()("CodeEditorBg", IW),
          close: Ve,
          escDoesExit: !1,
          show: oi,
          togglePointerLock: !1,
          tapsWhilePlaying: !0,
          globallyUniqueKey: "CodeBlockEditor",
          children: [(0, Ni.jsx)("div", {
            className: "CodeEditorTitle",
            children: "Code Block"
          }), (0, Ni.jsxs)("div", {
            className: "CodeEditorTopBar",
            children: [(0, Ni.jsx)("div", {
              className: "CodeEditorTopLeft",
              children: vW
            }), (0, Ni.jsxs)("div", {
              className: "CodeEditorTopRight",
              children: [SW, (0, Ni.jsx)(VU.i, {
                tooltipInner: DR("codeEditor:closeTooltip"),
                children: (0, Ni.jsx)("div", {
                  className: "CodeEditorCloseButtonClickZone",
                  onClick: () => {
                    Ve()
                  },
                  children: (0, Ni.jsx)(Qi.h, {
                    className: "CodeEditorCloseButton"
                  })
                })
              })]
            })]
          }), PW]
        })
      }))
  },
  42538: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Si,
      d: () => vi
    });
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(1939),
      li = Ui(1366);
    const Gi = 200,
      Ii = 160;

    function vi() {
      return window.matchMedia("(max-width: 900px)").matches
    }

    function Si(ii) {
      let {
        side: ui,
        defaultSize: Ui,
        covers: Ri,
        onClose: vi,
        className: Si,
        children: Pi
      } = ii;
      const Di = (0, ei.useRef)(null),
        [Zi, Xi] = (0, ei.useState)(null),
        [Qi, zi] = (0, ei.useState)(Ui);
      Qi !== Ui && (zi(Ui), Xi(null));
      const Yi = (0, ei.useRef)(null),
        di = "top" === ui || "bottom" === ui,
        si = ii => di ? ii.clientY : ii.clientX,
        Oi = () => {
          Yi.current = null
        };
      return (0, li.jsxs)("div", {
        ref: Di,
        className: Wi()("ResizableSidePanel", ui && `ResizableSidePanel-${ui}`, Si, {
          Covers: "always" === Ri,
          CoversWhenNarrow: "narrow" === Ri,
          Dragged: null !== Zi
        }),
        style: {
          [di ? "height" : "width"]: null !== Zi && void 0 !== Zi ? Zi : Ui
        },
        children: [Pi, ui && (0, li.jsx)("div", {
          className: "ResizableSidePanelHandle",
          role: "separator",
          "aria-orientation": di ? "horizontal" : "vertical",
          onPointerDown: ii => {
            if (0 !== ii.button) return;
            ii.preventDefault();
            const ui = Di.current,
              Ui = Array.from(ui.parentElement.children).reduce(((ii, Ui) => {
                const ei = getComputedStyle(Ui);
                if (Ui === ui || "0" === ei.flexGrow) return ii;
                const Ri = di ? ei.minHeight : ei.minWidth,
                  Wi = parseFloat(Ri);
                "auto" === Ri || Ri.endsWith("px") || console.warn(`ResizableSidePanel: a neighbour's minimum ${Ri} isn't a length, so it may be squeezed`);
                const mi = Math.max(Ii, Wi || 0);
                return ii + Math.max(0, (ii => di ? ii.clientHeight : ii.clientWidth)(Ui) - mi)
              }), 0),
              ei = di ? ui.offsetHeight : ui.offsetWidth,
              Ri = Math.min(Gi, ei),
              Wi = Math.max(Ri, ei + Ui);
            Yi.current = {
              start: si(ii),
              startSize: ei,
              minSize: Ri,
              maxSize: Wi
            }, ii.currentTarget.setPointerCapture(ii.pointerId)
          },
          onPointerMove: ii => {
            const Ui = Yi.current;
            if (!Ui) return;
            const ei = "right" === ui || "bottom" === ui ? Ui.start - si(ii) : si(ii) - Ui.start;
            Xi(Math.min(Ui.maxSize, Math.max(Ui.minSize, Ui.startSize + ei)))
          },
          onPointerUp: Oi,
          onPointerCancel: Oi,
          onLostPointerCapture: Oi
        }), vi && (0, li.jsx)(mi.h, {
          className: "ResizableSidePanelClose",
          onClick: vi
        })]
      })
    }
  },
  42552: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ri
    });
    var ei = Ui(42476);

    function Ri(ii, ui) {
      var Ui;
      const ei = Wi(ii, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]),
        Ri = null === (Ui = /^([\w$.]+) (?:needs|couldn't|didn't|isn't a function)/.exec(ei)) || void 0 === Ui ? void 0 : Ui[1],
        mi = Ri && void 0 !== ui ? function(ii, ui) {
          const Ui = ui.replace(/[$.]/g, "\\$&"),
            ei = new RegExp(`(^|[^\\w$.])${Ui}\\s*\\(`),
            Ri = ii.split("\n").flatMap(((ii, ui) => ei.test(ii) ? [ui + 1] : []));
          return 1 === Ri.length ? Ri[0] : void 0
        }(ui, Ri) : void 0;
      return mi ? {
        text: Wi(ii, !1),
        line: mi
      } : {
        text: ei
      }
    }

    function Wi(ii, ui) {
      const Ui = ii.replace(ei.m, ""),
        [Ri, ...Wi] = Ui.split("\n"),
        {
          when: mi,
          rest: li
        } = function(ii) {
          const ui = /^Error in world code init:\s*/.exec(ii);
          if (ui) return {
            when: "when your world started",
            rest: ii.slice(ui[0].length)
          };
          const Ui = /^World code (?:error|could not start):\s*/.exec(ii);
          if (Ui) return {
            when: "",
            rest: ii.slice(Ui[0].length)
          };
          const ei = /^World code (\w+):\s*/.exec(ii);
          return ei ? {
            when: `in ${ei[1]}`,
            rest: ii.slice(ei[0].length)
          } : {
            when: "",
            rest: ii
          }
        }(Ri.trim()),
        Gi = mi && ui ? ` ${mi}` : "",
        Ii = /(?:ApiError:\s*)?(\w+) didn't work/.exec(li);
      if (Ii) {
        var vi, Si, Pi, Di, Zi;
        const ii = /^Invalid argument #(\d+)(?:\s*\(([^)]*)\))?:?\s*(.*)$/.exec(null !== (vi = null === (Si = Wi[0]) || void 0 === Si ? void 0 : Si.trim()) && void 0 !== vi ? vi : ""),
          ui = null === (Pi = /^Expected(?: type)?:?\s*(.*)$/.exec(null !== (Di = null === (Zi = Wi[1]) || void 0 === Zi ? void 0 : Zi.trim()) && void 0 !== Di ? Di : "")) || void 0 === Pi ? void 0 : Pi[1],
          Ui = ui ? function(ii) {
            const ui = ii.split(/\s+or\s+/)[0].trim();
            return /^(a|an|the)\s/i.test(ui) || !/^[a-z]/i.test(ui) ? ui : `${/^[aeiou]/i.test(ui)?"an":"a"} ${ui}`
          }(ui) : void 0;
        return Ui && null !== ii && void 0 !== ii && ii[3] ? `api.${Ii[1]} needs ${Ui}, but it got ${ii[3]}${Gi}.` : ii ? `api.${Ii[1]} couldn't use its ${Xi=Number(ii[1]),1===Xi?"first":2===Xi?"second":3===Xi?"third":4===Xi?"fourth":`#${Xi}`} argument${Gi}.${Ui?` It needs ${Ui}.`:""}` : `api.${Ii[1]} didn't work${Gi}.`
      }
      var Xi;
      const Qi = /TypeError:\s*(?:(.+?) is )?not a function/.exec(li);
      if (Qi) return Qi[1] ? `${Qi[1]} isn't a function${Gi}. Check its name is spelt exactly right.` : `Your code called something that isn't a function${Gi}. Check each name it calls is spelt exactly right.`;
      const zi = /ReferenceError:\s*'?([^'\s]+)'? is not defined/.exec(li);
      if (zi) return `${zi[1]} isn't defined${Gi}. Check the spelling, or create it before using it.`;
      const Yi = /TypeError:\s*[Cc]annot read propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(reading '([^']+)'\))?/.exec(li);
      if (Yi) {
        var di;
        const ii = null !== (di = Yi[1]) && void 0 !== di ? di : Yi[3];
        return `Your code tried to read${ii?` .${ii}`:" something"} from ${Yi[2]}${Gi}: a value it expected wasn't there.`
      }
      const si = /TypeError:\s*[Cc]annot set propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(setting '([^']+)'\))?/.exec(li);
      if (si) {
        var Oi;
        const ii = null !== (Oi = si[1]) && void 0 !== Oi ? Oi : si[3];
        return `Your code tried to set ${ii?`.${ii}`:"something"} on ${si[2]}${Gi}: a value it expected wasn't there.`
      }
      const ti = /TypeError:\s*[Cc]annot create property '([^']+)' on (number|string|boolean|bigint) '(.*)'/.exec(li);
      if (ti) {
        const [, ii, ui, Ui] = ti, {
          thing: ei,
          kind: Ri
        } = function(ii, ui) {
          return "string" === ii ? {
            thing: `the text "${ui}"`,
            kind: "text"
          } : "boolean" === ii ? {
            thing: `the value ${ui}`,
            kind: "true or false"
          } : {
            thing: `the number ${ui}`,
            kind: "a number"
          }
        }(ui, Ui);
        return `Your code tried to give ${ei} a .${ii}${Gi}, but ${Ri} can't hold anything.`
      }
      return /RangeError:\s*Maximum call stack size exceeded|InternalError:\s*stack overflow/.test(li) ? `A function kept calling itself and never stopped${Gi}.` : `Your code hit an error${Gi}: ${li.replace(/^\w*Error:\s*/,"")}`
    }
  },
  42510: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Gi,
      c: () => li,
      f: () => mi
    });
    var ei = Ui(42516),
      Ri = Ui(42521),
      Wi = Ui(1366);
    const mi = new ei.b("aiHelperMistralSafetyCheck"),
      li = new Ri.b((() => {
        mi.set(!0)
      }), {
        title: "aiHelperSafetyCheck:title",
        confirmText: "aiHelperSafetyCheck:turnOn",
        notice: async () => {
          const {
            WorldCodeAiMistralNotice: ii
          } = await Ui.e(195).then((() => Ui(10520)));
          return (0, Wi.jsx)(ii, {})
        },
        optOut: {
          cancelText: "aiHelperSafetyCheck:noThanks",
          decline: () => {
            mi.set(!1)
          }
        }
      });
    async function Gi() {
      return null !== await mi.refresh() ? mi.get() : null === mi.getPlayer() ? (console.warn("AI Helper: the safety check was asked about while no login was settled"), null) : (await li.ask(), mi.get())
    }
  },
  42521: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ri
    });
    var ei = Ui(42493);
    class Ri {
      constructor(ii, ui) {
        this.accept = ii, this.popup = ui, this.isAsking = !1, this.closePopup = null
      }
      async ask() {
        if (this.isAsking) return !1;
        this.isAsking = !0;
        try {
          var ii, ui;
          const [{
            NotificationProvider: Wi
          }, mi] = await Promise.all([Promise.resolve().then((() => Ui(1803))), this.popup.notice()]), li = Wi.showPromptPopup({
            title: this.popup.title,
            subtitle: mi,
            confirmText: this.popup.confirmText,
            cancelText: null !== (ii = null === (ui = this.popup.optOut) || void 0 === ui ? void 0 : ui.cancelText) && void 0 !== ii ? ii : "general:cancel",
            tone: void 0 === this.popup.optOut ? "default" : "neutral",
            disablePressBackgroundToClose: void 0 !== this.popup.optOut,
            middleScreenPopupContainerClassName: ei.e
          });
          this.closePopup = li.tearDownNotification;
          const Gi = await li.getResult();
          if (!0 === Gi) this.accept();
          else if (!1 === Gi) {
            var Ri;
            null === (Ri = this.popup.optOut) || void 0 === Ri || Ri.decline()
          }
          return !0 === Gi
        } finally {
          this.isAsking = !1, this.closePopup = null
        }
      }
      close() {
        return !!this.closePopup && (this.closePopup(), !0)
      }
    }
  },
  42590: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ri,
      g: () => ei
    });
    const ei = {
      key: "worldCode",
      label: "World Code",
      codeBlock: !1
    };

    function Ri(ii, ui, Ui) {
      return {
        key: ii,
        label: `Code block at ${ui.join(", ")}`,
        codeBlock: !0,
        pos: ui,
        canChangePos: Ui
      }
    }
  },
  42583: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ei,
      g: () => Wi,
      j: () => mi,
      l: () => Ri
    });
    const ei = "code block",
      Ri = "World Code/";

    function Wi(ii) {
      return ii.trim().toLowerCase().startsWith(Ri.toLowerCase())
    }

    function mi(ii) {
      return ii.trim().slice(Ri.length).replace(/^\.?\//, "")
    }
  },
  42516: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Gi,
      e: () => vi
    });
    var ei = Ui(80),
      Ri = Ui(31),
      Wi = Ui(45);
    let mi = null;
    async function li() {
      var ii, ui;
      return mi ??= Promise.resolve().then((() => Ui(1399))).then((ii => ii.userContextManager)), null !== (ii = null === (ui = (await mi).peekCurrentUserContextOwner()) || void 0 === ui ? void 0 : ui.whamm) && void 0 !== ii ? ii : null
    }
    class Gi {
      constructor(ii) {
        this.storageKey = ii, this.player = null, this.accountChanges = 0, this.unsaved = new Map, this.listeners = new Set, this.listening = !1, this.subscribe = ii => (this.listen(), this.listeners.add(ii), () => {
          this.listeners.delete(ii)
        })
      }
      get() {
        var ii, ui;
        return null === this.player ? null : null !== (ii = null !== (ui = this.unsaved.get(this.player)) && void 0 !== ui ? ui : this.readAnswers()[this.player]) && void 0 !== ii ? ii : null
      }
      getPlayer() {
        return this.player
      }
      async refresh() {
        this.listen();
        const ii = this.accountChanges,
          ui = await li().catch((ii => (console.error(`AI Helper: couldn't look up the player for ${this.storageKey}`, ii), null)));
        return null !== ui && ui !== this.player && ii === this.accountChanges && (this.player = ui, this.notify()), this.get()
      }
      set(ii) {
        null !== this.player ? (Wi.i.setItem(this.storageKey, {
          ...this.readAnswers(),
          [this.player]: ii
        }) ? this.unsaved.delete(this.player) : this.unsaved.set(this.player, ii), this.notify()) : console.warn(`AI Helper: ${this.storageKey} answered before the player was known`)
      }
      readAnswers() {
        const ii = Wi.i.getItem(this.storageKey);
        return null !== ii && "object" === typeof ii ? ii : {}
      }
      listen() {
        this.listening || (this.listening = !0, window.addEventListener("storage", (() => {
          this.notify()
        })), Ri.h.subscribe("userContextUpdated", (() => {
          this.accountChanges++, null !== this.player && (this.player = null, this.notify()), this.refresh()
        })))
      }
      notify() {
        for (const ii of this.listeners) ii()
      }
    }

    function Ii(ii) {
      return {
        answer: ii.get(),
        hasPlayer: null !== ii.getPlayer()
      }
    }

    function vi(ii) {
      const [ui, Ui] = (0, ei.useState)((() => Ii(ii)));
      return (0, ei.useEffect)((() => {
        const ui = ii.subscribe((() => {
          Ui(Ii(ii))
        }));
        return ii.refresh(), ui
      }), [ii]), ui
    }
  },
  42527: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => mi,
      e: () => Ii,
      h: () => vi,
      j: () => Zi,
      l: () => Si,
      m: () => Gi,
      q: () => Pi,
      s: () => Di,
      v: () => Xi
    });
    var ei = Ui(80),
      Ri = Ui(45),
      Wi = Ui(121);
    class mi {
      constructor(ii, ui, Ui) {
        let ei = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this.storageKey = ii, this.defaultValue = ui, this.parse = Ui, this.canChange = ei, this.value = null, this.listeners = new Set, this.get = () => {
          if (!this.canChange) return this.defaultValue;
          var ii;
          null === this.value && (this.value = null !== (ii = this.parse(Ri.i.getItem(this.storageKey))) && void 0 !== ii ? ii : this.defaultValue);
          return this.value
        }, this.set = ii => {
          this.value = ii, Ri.i.setItem(this.storageKey, ii);
          for (const ui of this.listeners) ui(ii)
        }
      }
      subscribe(ii) {
        return this.listeners.add(ii), () => {
          this.listeners.delete(ii)
        }
      }
    }

    function li(ii) {
      return "boolean" === typeof ii ? ii : null
    }
    const Gi = new mi("codeEditorLightMode", !1, li),
      Ii = new mi("codeEditorAiHints", !0, li),
      vi = new mi("codeEditorAiKeySafetyCheck", !0, li, Wi.featureFlags.isOwnTopLevelSite),
      Si = new mi("codeEditorErrorNotes", !0, li),
      Pi = new mi("codeEditorLogNotes", !1, li),
      Di = new mi("codeEditorWhatRan", !1, li),
      Zi = new mi("codeEditorConsoleShown", !0, li);

    function Xi(ii) {
      const [ui, Ui] = (0, ei.useState)(ii.get);
      return (0, ei.useEffect)((() => {
        const ui = ii.subscribe(Ui);
        return Ui(ii.get()), ui
      }), [ii]), [ui, ii.set]
    }
  },
  42493: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => ei
    });
    const ei = "CodeEditorPopup"
  },
  42536: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ii,
      f: () => Gi
    });
    var ei = Ui(1803),
      Ri = Ui(42510),
      Wi = Ui(42527),
      mi = Ui(42493);

    function li(ii, ui, Ui) {
      ii ? Ui(!0) : ei.NotificationProvider.showPromptPopup({
        title: ui,
        confirmText: "general:yes",
        tone: "destructive",
        cancelText: "general:no",
        middleScreenPopupContainerClassName: mi.e
      }).getResult().then((ii => {
        !0 === ii && Ui(!1)
      }))
    }

    function Gi(ii) {
      li(ii, "aiHelperSafetyCheck:offWarning", (ii => {
        Ri.f.set(ii)
      }))
    }

    function Ii(ii) {
      li(ii, "codeEditorAiKeySafetyCheck:offWarning", Wi.h.set)
    }
  },
  42557: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ri,
      f: () => Wi,
      i: () => mi
    });
    var ei = Ui(42476);

    function Ri(ii, ui) {
      return "errors" === ui ? (0, ei.q)(ii.kind) : "logs" !== ui || ("log" === ii.kind || "result" === ii.kind)
    }

    function Wi(ii) {
      return "pending" === ii.verdict
    }

    function mi(ii) {
      return ii.findLast((ii => !Wi(ii)))
    }
  },
  42569: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Wi
    });
    var ei = Ui(42476);

    function Ri(ii) {
      var ui;
      let {
        kind: Ui,
        text: ei,
        callback: Ri,
        codeBlock: Wi,
        location: mi
      } = ii;
      return JSON.stringify([Ui, null !== Ri && void 0 !== Ri ? Ri : null, null !== Wi && void 0 !== Wi ? Wi : null, mi ? [mi.path, mi.line, null !== (ui = mi.column) && void 0 !== ui ? ui : null] : null, ei])
    }
    class Wi {
      constructor() {
        this.nextEntryId = 1, this.outputRunEntryIds = new Map
      }
      forgetRepeats() {
        this.outputRunEntryIds.clear()
      }
      add(ii, ui, Ui, Wi, mi, li) {
        var Gi, Ii;
        const vi = function(ii, ui) {
            return "log" === ii ? ui.replace(/^Log: /, "") : "error" === ii ? ui.replace(ei.m, "") : ui
          }(Ui.kind, Wi),
          Si = null !== (Gi = Ui.repeats) && void 0 !== Gi ? Gi : 1,
          Pi = null === (Ii = Ui.codeBlock) || void 0 === Ii ? void 0 : Ii.pos,
          Di = Ri({
            kind: Ui.kind,
            text: vi,
            callback: Ui.callback,
            codeBlock: Pi,
            location: Ui.location
          }),
          Zi = this.outputRunEntryIds.get(Di),
          Xi = void 0 === Zi ? -1 : ii.findIndex((ii => ii.id === Zi));
        if (-1 !== Xi) {
          const Ui = {
            ...ii[Xi],
            count: ii[Xi].count + Si,
            lastAt: li
          };
          return {
            entries: [...ii.slice(0, Xi), Ui, ...ii.slice(Xi + 1)],
            runs: ui
          }
        }
        const Qi = {
          id: this.nextEntryId++,
          kind: Ui.kind,
          text: vi,
          ...void 0 !== Ui.callback ? {
            callback: Ui.callback
          } : {},
          ...Pi ? {
            codeBlock: Pi
          } : {},
          ...Ui.location ? {
            location: Ui.location
          } : {},
          count: Si,
          lastAt: li,
          runId: mi
        };
        if (this.outputRunEntryIds.set(Di, Qi.id), ii.length < 500) return {
          entries: [...ii, Qi],
          runs: ui
        };
        const zi = [...ii, Qi],
          Yi = zi.findIndex((ii => {
            let {
              kind: ui
            } = ii;
            return !(0, ei.q)(ui)
          })),
          di = -1 === Yi ? 0 : Yi,
          si = zi[di],
          Oi = [...zi.slice(0, di), ...zi.slice(di + 1)],
          ti = Ri(si);
        return this.outputRunEntryIds.get(ti) === si.id && this.outputRunEntryIds.delete(ti), {
          entries: Oi,
          runs: ui.filter((ii => ii.id >= Oi[0].runId))
        }
      }
    }
  },
  42561: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ii,
      c: () => vi
    });
    var ei = Ui(42476),
      Ri = Ui(5934),
      Wi = Ui(42258),
      mi = Ui(42569),
      li = Ui(42557),
      Gi = Ui(42576);
    const Ii = 2e4;
    const vi = new class {
      constructor(ii) {
        this.deps = ii, this.state = {
          entries: [],
          runs: [],
          activity: null
        }, this.listeners = new Set, this.errorListeners = new Set, this.stopListening = [], this.nextRunId = 1, this.entryMerger = new mi.d, this.outputLoad = null, this.lateRunId = null, this.leaveArmed = !1, this.getState = () => this.state, this.subscribe = ii => (this.listeners.add(ii), this.listen(), () => {
          this.listeners.delete(ii), this.stopIfUnheard()
        }), this.subscribeErrors = ii => (this.errorListeners.add(ii), this.listen(), () => {
          this.errorListeners.delete(ii), this.stopIfUnheard()
        })
      }
      startRun() {
        this.addRun("pending", !0), this.deps.setTimeout((() => {
          this.settleUnansweredRuns()
        }), Ii)
      }
      clear() {
        var ii, ui;
        this.entryMerger.forgetRepeats();
        const Ui = null !== (ii = null === (ui = (0, li.i)(this.state.runs)) || void 0 === ui ? void 0 : ui.id) && void 0 !== ii ? ii : 0,
          ei = this.state.runs.filter((ii => ii.id >= Ui));
        this.setState({
          ...this.state,
          entries: [],
          runs: ei
        })
      }
      listen() {
        this.stopListening.length > 0 || (this.stopListening = [this.deps.source.subscribeChat((ii => {
          this.addLine(ii)
        })), this.deps.source.subscribeActivity((ii => {
          this.addActivity(ii)
        }))])
      }
      stopIfUnheard() {
        if (!(this.listeners.size > 0 || this.errorListeners.size > 0)) {
          for (const ii of this.stopListening) ii();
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
      withoutEmptyRuns(ii) {
        const ui = (0, li.i)(this.state.runs),
          Ui = new Set(this.state.entries.map((ii => ii.runId)));
        return ii.filter((ii => (0, li.f)(ii) || ii === ui || Ui.has(ii.id)))
      }
      addRun(ii, ui) {
        this.armLeave();
        const Ui = "pending" === ii,
          ei = this.withoutEmptyRuns(this.state.runs),
          Ri = ei.findIndex(li.f),
          Wi = Ui || -1 === Ri ? ei.length : Ri,
          mi = Wi === ei.length ? this.nextRunId : ei[Wi].id;
        this.nextRunId++;
        const Gi = {
            id: mi,
            startedAt: this.deps.now(),
            verdict: ii,
            callbacks: [],
            mine: ui
          },
          Ii = ei.slice(Wi).map((ii => ({
            ...ii,
            id: ii.id + 1
          }))),
          vi = [...ei.slice(0, Wi), Gi, ...Ii];
        return Ui ? this.setState({
          ...this.state,
          runs: vi
        }) : this.beginOutputRun(vi, ii), mi
      }
      beginOutputRun(ii, ui) {
        this.entryMerger.forgetRepeats(), this.setState({
          ...this.state,
          runs: ii,
          activity: "notStarted" === ui ? this.state.activity : null
        })
      }
      updateRun(ii, ui) {
        const Ui = this.state.runs.map((Ui => Ui.id === ii ? {
          ...Ui,
          ...ui
        } : Ui));
        this.setState({
          ...this.state,
          runs: Ui
        })
      }
      answerRun(ii) {
        var ui, Ui, ei;
        const Ri = this.state.runs.at(-1),
          Wi = (null === Ri || void 0 === Ri ? void 0 : Ri.id) === this.lateRunId && "unchanged" === Ri.verdict && this.deps.now() - Ri.startedAt < 6e4,
          mi = null !== (ui = this.state.runs.findLast(li.f)) && void 0 !== ui ? ui : Wi ? Ri : void 0;
        if (!mi) return null;
        this.lateRunId = null;
        const Gi = null !== (Ui = null === (ei = (0, li.i)(this.state.runs)) || void 0 === ei ? void 0 : ei.callbacks) && void 0 !== Ui ? Ui : [];
        return this.beginOutputRun(this.state.runs.map((ui => ui === mi ? {
          ...ui,
          verdict: ii,
          callbacks: []
        } : (0, li.f)(ui) ? {
          ...ui,
          verdict: "unchanged",
          callbacks: Gi
        } : ui)), ii), mi.id
      }
      settleUnansweredRuns() {
        var ii, ui;
        const Ui = this.deps.now(),
          ei = this.state.runs.filter((ii => (0, li.f)(ii) && Ui - ii.startedAt >= Ii));
        if (0 === ei.length) {
          const ii = this.state.runs.find(li.f);
          return void(ii && this.deps.setTimeout((() => {
            this.settleUnansweredRuns()
          }), ii.startedAt + Ii - Ui))
        }
        const Ri = null !== (ii = null === (ui = (0, li.i)(this.state.runs)) || void 0 === ui ? void 0 : ui.callbacks) && void 0 !== ii ? ii : [];
        this.entryMerger.forgetRepeats(), this.lateRunId = ei[ei.length - 1].id;
        const Wi = this.state.runs.map((ii => ei.includes(ii) ? {
          ...ii,
          verdict: "unchanged",
          callbacks: Ri
        } : ii));
        this.setState({
          ...this.state,
          runs: Wi
        })
      }
      followLoad(ii, ui) {
        var Ui;
        const ei = this.outputLoad;
        if (null !== ei && ii <= ei.load && (null !== ei.runId || !ui)) return this.outputLoad = {
          ...ei,
          started: ei.started || ui
        }, this.outputLoad;
        const Ri = null === ei && !ui && !this.state.runs.some(li.f) ? null : null !== (Ui = this.answerRun("running")) && void 0 !== Ui ? Ui : this.addRun("running", !1);
        return this.outputLoad = {
          load: ii,
          runId: Ri,
          started: ui
        }, this.outputLoad
      }
      addLine(ii) {
        var ui;
        let {
          content: Ui,
          worldCodeOutput: Wi
        } = ii;
        if (!Wi) return;
        this.armLeave();
        const mi = void 0 === Wi.load ? null : this.followLoad(Wi.load, "started" === Wi.kind);
        if ("started" === Wi.kind) {
          var Gi;
          if (mi && null !== mi.runId) this.updateRun(mi.runId, {
            verdict: "running",
            callbacks: null !== (Gi = Wi.callbacks) && void 0 !== Gi ? Gi : [],
            mine: !0 === Wi.submittedByYou
          });
          return
        }
        const Ii = "notStarted" === Wi.kind || "error" === Wi.kind && Wi.callback === ei.i;
        mi && null !== mi.runId && Ii && !mi.started ? this.updateRun(mi.runId, {
          verdict: "failed",
          callbacks: []
        }) : "notStarted" !== Wi.kind || null !== (null === mi || void 0 === mi ? void 0 : mi.runId) && (mi || null !== this.answerRun("notStarted")) || this.addRun("notStarted", !1);
        const vi = (0, Ri.i)(Ui),
          Si = (0, li.i)(this.state.runs),
          Pi = null !== (ui = null === Si || void 0 === Si ? void 0 : Si.id) && void 0 !== ui ? ui : 0,
          Di = (0, ei.q)(Wi.kind),
          {
            entries: Zi,
            runs: Xi
          } = this.entryMerger.add(this.state.entries, this.state.runs, Wi, vi, Pi, this.deps.now());
        if (this.setState({
            ...this.state,
            entries: Zi,
            runs: Xi
          }), Di) {
          var Qi;
          const ii = {
            text: vi,
            runId: Pi,
            mine: null !== (Qi = null === Si || void 0 === Si ? void 0 : Si.mine) && void 0 !== Qi && Qi
          };
          for (const ui of this.errorListeners) ui(ii)
        }
      }
      addActivity(ii) {
        let {
          load: ui,
          windowMs: Ui,
          callbacks: ei
        } = ii;
        if (this.armLeave(), this.followLoad(ui, !1).load !== ui) return;
        const Ri = this.deps.now(),
          Wi = {
            windowMs: Ui,
            callbacks: ei.map((ii => {
              let {
                callback: ui,
                runs: Ui,
                recentRuns: ei,
                errors: Wi,
                ms: mi,
                lastRanMsAgo: li
              } = ii;
              return {
                callback: ui,
                runs: Ui,
                recentRuns: ei,
                errors: Wi,
                ms: mi,
                lastRanAt: null === li ? null : Ri - li
              }
            })).sort(((ii, ui) => ii.callback.localeCompare(ui.callback)))
          };
        this.setState({
          ...this.state,
          activity: Wi
        })
      }
      setState(ii) {
        this.state = ii;
        for (const ui of this.listeners) ui()
      }
    }({
      source: new Gi.e,
      onNextLeave: Wi.c,
      now: Date.now,
      setTimeout: (ii, ui) => {
        window.setTimeout(ii, ui)
      }
    })
  },
  42576: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Ri
    });
    var ei = Ui(31);
    class Ri {
      subscribeChat(ii) {
        return (0, ei.k)("chat", ii)
      }
      subscribeActivity(ii) {
        return (0, ei.k)("worldCodeCallbackActivity", ii)
      }
      subscribeRuns(ii) {
        return (0, ei.k)("codeBlockRun", ii)
      }
    }
  },
  42504: (ii, ui, Ui) => {
    Ui.d(ui, {
      C: () => Pi,
      D: () => Ei,
      F: () => qi,
      J: () => gi,
      M: () => Hi,
      d: () => Zi,
      e: () => Gi,
      i: () => Xi,
      l: () => ki,
      o: () => li,
      p: () => vi,
      t: () => Di,
      u: () => Qi,
      v: () => si,
      y: () => ji,
      z: () => ri
    });
    var ei = Ui(4533),
      Ri = Ui(42500);
    const Wi = "bloxd-world-code-directory-sync",
      mi = "handles",
      li = "[INVALID SCHEMATIC PLACEHOLDER]";

    function Gi(ii, ui) {
      return `${ii}::${ui}`
    }
    const Ii = new Set(["node_modules", ".git"]);

    function vi() {
      return "undefined" !== typeof window && "function" === typeof window.showDirectoryPicker
    }

    function Si() {
      return new Promise(((ii, ui) => {
        const Ui = indexedDB.open(Wi, 1);
        Ui.onupgradeneeded = () => {
          const ii = Ui.result;
          ii.objectStoreNames.contains(mi) || ii.createObjectStore(mi)
        }, Ui.onsuccess = () => {
          ii(Ui.result)
        }, Ui.onerror = () => {
          var ii;
          ui(null !== (ii = Ui.error) && void 0 !== ii ? ii : new Error("Failed to open directory sync IndexedDB"))
        }
      }))
    }
    async function Pi(ii, ui) {
      const Ui = await Si();
      try {
        await new Promise(((ei, Ri) => {
          const Wi = Ui.transaction(mi, "readwrite");
          Wi.objectStore(mi).put(ui, ii), Wi.oncomplete = () => {
            ei()
          }, Wi.onerror = () => {
            var ii;
            Ri(null !== (ii = Wi.error) && void 0 !== ii ? ii : new Error("Failed to store directory handle"))
          }
        }))
      } finally {
        Ui.close()
      }
    }
    async function Di(ii) {
      const ui = await Si();
      try {
        return await new Promise(((Ui, ei) => {
          const Ri = ui.transaction(mi, "readonly").objectStore(mi).get(ii);
          Ri.onsuccess = () => {
            var ii;
            Ui(null !== (ii = Ri.result) && void 0 !== ii ? ii : null)
          }, Ri.onerror = () => {
            var ii;
            ei(null !== (ii = Ri.error) && void 0 !== ii ? ii : new Error("Failed to load directory handle"))
          }
        }))
      } finally {
        ui.close()
      }
    }
    async function Zi(ii) {
      const ui = await Si();
      try {
        await new Promise(((Ui, ei) => {
          const Ri = ui.transaction(mi, "readwrite");
          Ri.objectStore(mi).delete(ii), Ri.oncomplete = () => {
            Ui()
          }, Ri.onerror = () => {
            var ii;
            ei(null !== (ii = Ri.error) && void 0 !== ii ? ii : new Error("Failed to clear directory handle"))
          }
        }))
      } finally {
        ui.close()
      }
    }
    async function Xi(ii) {
      const ui = {
        mode: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "readwrite"
      };
      return "granted" === await ii.queryPermission(ui) || "granted" === await ii.requestPermission(ui)
    }
    async function Qi(ii) {
      if (!vi()) return null;
      try {
        const ui = await window.showDirectoryPicker({
          mode: "readwrite"
        });
        return await Pi(ii, ui), ui
      } catch (ui) {
        if (function(ii) {
            return ii instanceof DOMException && "AbortError" === ii.name
          }(ui)) return null;
        throw ui
      }
    }

    function zi(ii) {
      return ii.startsWith(".") || Ii.has(ii)
    }

    function Yi(ii) {
      if (!ii) return !0;
      const ui = ii.split("/");
      for (const Ui of ui)
        if ("" === Ui || "." === Ui || ".." === Ui) return !1;
      return !0
    }
    async function di(ii, ui, Ui) {
      for await (const [Wi, mi] of ii.entries()) {
        if ("directory" === mi.kind) {
          if (zi(Wi)) continue;
          const ii = ui ? `${ui}/${Wi}` : Wi;
          if (!Yi(ii)) continue;
          await di(mi, ii, Ui);
          continue
        }
        const ii = ui ? `${ui}/${Wi}` : Wi;
        if (!(0, ei.o)(ii) && !(0, Ri.c)(ii)) continue;
        const li = await mi.getFile();
        Ui[ii] = (0, Ri.c)(ii) ? await ni(li) : await li.text()
      }
    }
    async function si(ii) {
      const ui = {};
      return await di(ii, "", ui), ui
    }

    function Oi(ii) {
      return !(!ii || ii !== ii.trim() || ii.startsWith("/") || ii.includes("\\") || ii.includes("\0")) && Yi(ii)
    }
    async function ti(ii, ui, Ui) {
      const ei = ui.split("/"),
        Ri = ei[ei.length - 1];
      let Wi = ii;
      for (let mi = 0; mi < ei.length - 1; mi++) Wi = await Wi.getDirectoryHandle(ei[mi], {
        create: Ui
      });
      return {
        dir: Wi,
        fileName: Ri
      }
    }
    async function Ti(ii, ui, Ui) {
      if (!Oi(ui)) throw new Error(`Refusing to write unsafe path: ${ui}`);
      const {
        dir: ei,
        fileName: Ri
      } = await ti(ii, ui, !0), Wi = await ei.getFileHandle(Ri, {
        create: !0
      }), mi = await Wi.createWritable();
      await mi.write(Ui), await mi.close()
    }
    async function qi(ii, ui, Ui) {
      const ei = await async function(ii, ui) {
        if (!Oi(ui)) return null;
        try {
          const {
            dir: Ui,
            fileName: ei
          } = await ti(ii, ui, !1), Ri = await Ui.getFileHandle(ei), Wi = await Ri.getFile();
          return await Wi.text()
        } catch (Ui) {
          if (Ui instanceof DOMException && ("NotFoundError" === Ui.name || "NotAllowedError" === Ui.name)) return null;
          throw Ui
        }
      }(ii, ui);
      ei !== Ui && await Ti(ii, ui, Ui)
    }
    async function gi(ii, ui, Ui) {
      if (!(0, ei.o)(ui) && !(0, Ri.c)(ui)) throw new Error(`Refusing to write non-allowlisted path: ${ui}`);
      if ((0, Ri.c)(ui)) {
        if (await Vi(ii, ui) === li) throw new Error(`Move the binary schematic ${ui} outside the linked folder before syncing its placeholder`)
      }
      await Ti(ii, ui, Ui)
    }
    async function ri(ii, ui) {
      if (!Oi(ui)) throw new Error(`Refusing to remove unsafe path: ${ui}`);
      try {
        const {
          dir: Ui,
          fileName: ei
        } = await ti(ii, ui, !1);
        await Ui.removeEntry(ei)
      } catch (Ui) {
        if (Ui instanceof DOMException && ("NotFoundError" === Ui.name || "NotAllowedError" === Ui.name)) return;
        throw Ui
      }
    }
    async function ki(ii, ui) {
      if (!Oi(ui)) return null;
      try {
        const Ui = ui.split("/");
        let ei = ii;
        for (const ii of Ui) ei = await ei.getDirectoryHandle(ii);
        return ei
      } catch (Ui) {
        if (Ui instanceof DOMException && ("NotFoundError" === Ui.name || "NotAllowedError" === Ui.name)) return null;
        throw Ui
      }
    }
    async function ji(ii, ui) {
      if ((0, ei.o)(ui) || (0, Ri.c)(ui)) {
        if ((0, Ri.c)(ui)) {
          if (await Vi(ii, ui) === li) throw new Error(`Refusing to remove a binary schematic: ${ui}`)
        }
        await ri(ii, ui)
      }
    }
    async function ni(ii) {
      if (ii.size > 64) return li;
      const ui = await ii.text();
      return Array.from(ui).some((ii => {
        const ui = ii.charCodeAt(0);
        return ui < 9 || ui > 13 && ui < 32 || 65533 === ui
      })) ? li : ui
    }
    async function Vi(ii, ui) {
      try {
        const {
          dir: Ui,
          fileName: ei
        } = await ti(ii, ui, !1);
        return await ni(await (await Ui.getFileHandle(ei)).getFile())
      } catch (Ui) {
        if (Ui instanceof DOMException && "NotFoundError" === Ui.name) return null;
        throw Ui
      }
    }
    async function Hi(ii, ui) {
      const Ui = await si(ii);
      for (const ei of Object.keys(Ui)) ei in ui || (0, Ri.c)(ei) || await ji(ii, ei);
      for (const [Wi, mi] of Object.entries(ui))((0, ei.o)(Wi) || (0, Ri.c)(Wi)) && await gi(ii, Wi, mi)
    }

    function Ei(ii, ui) {
      var Ui, ei;
      let Ri = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Wi = null !== (Ui = Ri.debounceMs) && void 0 !== Ui ? Ui : 300,
        mi = null !== (ei = Ri.pollMs) && void 0 !== ei ? ei : 1e3;
      let li = !1,
        Gi = null,
        Ii = null,
        vi = null;
      const Si = () => {
          li || (Gi && clearTimeout(Gi), Gi = setTimeout((() => {
            Gi = null, Pi()
          }), Wi))
        },
        Pi = async () => {
          if (!li) try {
            if (!await Xi(ii, "readwrite")) return;
            const Ui = await si(ii);
            li || ui(Ui)
          } catch (Ui) {
            console.error("[WorldCodeDirectorySync] Failed to read watched directory", Ui)
          }
        };
      Pi();
      const Di = window.FileSystemObserver;
      if (Di) try {
        vi = new Di((() => {
          Si()
        })), vi.observe(ii, {
          recursive: !0
        })
      } catch (Zi) {
        console.warn("[WorldCodeDirectorySync] FileSystemObserver unavailable, falling back to polling", Zi), vi = null
      }
      return vi || (Ii = setInterval((() => {
        Si()
      }), mi)), () => {
        li = !0, Gi && clearTimeout(Gi), Ii && clearInterval(Ii), vi && vi.disconnect()
      }
    }
  },
  42290: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Yi
    });
    var ei = Ui(1557),
      Ri = Ui(80),
      Wi = Ui(96),
      mi = Ui(1470),
      li = Ui(1320),
      Gi = Ui.n(li),
      Ii = Ui(2365),
      vi = Ui(1845),
      Si = Ui(1569),
      Pi = Ui(1970),
      Di = Ui(2280),
      Zi = Ui(1965),
      Xi = Ui(1934),
      Qi = Ui(1366);
    const zi = 14;

    function Yi(ii) {
      let {
        className: ui,
        triggerElementRef: Ui,
        options: li
      } = ii;
      const {
        t: Yi
      } = (0, mi.H)(), [di, si] = (0, Ri.useState)(!1), [Oi, ti] = (0, Ri.useState)({
        x: 0,
        y: 0
      }), Ti = (0, Ri.useRef)(null);
      (0, Ri.useEffect)((() => {
        let ii = null;
        const ui = ui => {
            ii = {
              x: ui.clientX,
              y: ui.clientY
            }
          },
          ei = ui => {
            if (null === ii || !(0, Zi.d)(ii, ui)) return;
            ii = null;
            const Ui = zi * (0, Ii.getRemInPx)();
            ti({
              x: Math.min(ui.clientX, window.innerWidth - Ui - 5),
              y: ui.clientY
            }), si((ii => !ii))
          },
          Ri = ii => {
            var ui;
            null !== (ui = Ti.current) && void 0 !== ui && ui.contains(ii.relatedTarget) || si(!1)
          },
          Wi = Ui.current;
        return Wi.addEventListener("pointerdown", ui), Wi.addEventListener("pointerup", ei), Wi.addEventListener("mouseleave", Ri), () => {
          Wi.removeEventListener("pointerdown", ui), Wi.removeEventListener("pointerup", ei), Wi.removeEventListener("mouseleave", Ri)
        }
      }), [Ui]), (0, Ri.useEffect)((() => {
        if (di) return (0, Di.d)("pointerdown", (ii => {
          !Ti.current || Ti.current.contains(ii.target) || Ui.current.contains(ii.target) || si(!1)
        }))
      }), [di, Ui]), (0, Ri.useLayoutEffect)((() => {
        if (!di || !Ti.current) return;
        const ii = Ti.current.getBoundingClientRect().height,
          ui = Math.max(5, window.innerHeight - ii - 5);
        Oi.y > ui && ti({
          x: Oi.x,
          y: ui
        })
      }), [di, Oi]), (0, Si.q)("popup", Ti, (() => {
        si(!1)
      }), di);
      const qi = li.filter((ii => !1 !== ii.show));
      return di && 0 !== qi.length ? (0, Wi.createPortal)((0, Qi.jsx)(ei.e, {
        level: 3,
        surface: "raised",
        ref: Ti,
        className: Gi()("FloatingActions", {
          [ui]: ui
        }),
        style: {
          width: `${zi}rem`,
          top: Oi.y,
          left: Oi.x
        },
        children: qi.map((ii => {
          let {
            icon: ui,
            text: Ui,
            onPointerDown: ei,
            analyticsClick: Ri
          } = ii;
          return (0, Qi.jsxs)("div", {
            className: "FloatingAction",
            "data-pad-focusable": !0,
            onPointerUp: ii => {
              void 0 !== Ri && (0, Pi.reportAnalyticsClick)(Ri), ei(ii), si(!1), ii.stopPropagation()
            },
            children: [(0, Qi.jsx)(vi.e, {
              name: ui
            }), (0, Qi.jsx)("div", {
              children: Yi(Ui)
            })]
          }, Ui)
        }))
      }), (0, Xi.e)()) : null
    }
  },
  42293: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Si
    });
    var ei = Ui(2633),
      Ri = Ui(4558),
      Wi = Ui(42299),
      mi = Ui(42305);
    const li = {
      kick: "lobbyManageEntry:kicked",
      ban: "lobbyManageEntry:banned",
      unban: "lobbyManageEntry:unbanned"
    };

    function Gi(ii, ui) {
      return async () => function(ii, ui, Ui) {
        return null === ui ? {
          message: {
            key: "lobbyManageEntry:noAnswer"
          },
          next: null
        } : ui.ok ? {
          message: {
            key: li[ii.type]
          },
          next: Ui
        } : {
          message: {
            fromServer: ui.message
          },
          next: null
        }
      }(ii, await (0, Wi.f)(ii), ui())
    }

    function Ii(ii) {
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
        run: Gi({
          type: "ban",
          name: ii
        }, (() => function(ii) {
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
            run: Gi({
              type: "unban",
              name: ii
            }, (() => null))
          }
        }(ii)))
      }
    }

    function vi(ii, ui) {
      if (null === ii) return [];
      const Ui = [],
        ei = function(ii, ui) {
          var Ui, ei;
          return null !== (Ui = null !== (ei = ii.here.find((ii => ii.name === ui))) && void 0 !== ei ? ei : ii.away.find((ii => ii.name === ui))) && void 0 !== Ui ? Ui : null
        }(ii, ui);
      var Wi, li;
      null !== ei && void 0 !== ei && ei.can.kick && Ui.push((Wi = ui, li = ei.can.ban, {
        kind: "act",
        icon: "person-falling-burst",
        text: "lobbyManageEntry:kick",
        destructive: !1,
        confirm: null,
        analyticsClick: {
          id: "lobby_manage.kick",
          value: "profile_card"
        },
        run: Gi({
          type: "kick",
          name: Wi
        }, (() => li ? Ii(Wi) : null))
      })), null !== ei && void 0 !== ei && ei.can.ban && Ui.push(Ii(ui));
      const vi = null !== ei && (0, mi.l)(ei).length > 0;
      let Si = "lobbyManageEntry:manageLobby";
      return vi && (Si = "none" === ei.role ? "lobbyManageEntry:giveRole" : "lobbyManageEntry:changeRole"), Ui.push({
        kind: "leave",
        icon: "users-gear",
        text: Si,
        destructive: !1,
        onClick: () => {
          (0, Ri.f)({
            page: "players",
            focusName: ui,
            source: vi ? "profile_card_role" : "profile_card"
          })
        }
      }), Ui
    }

    function Si(ii) {
      var ui;
      return vi(null !== (ui = ei.e.get("lobbyManage")) && void 0 !== ui ? ui : null, ii)
    }
  },
  42299: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => vi,
      f: () => Gi
    });
    var ei = Ui(1970),
      Ri = Ui(2633),
      Wi = Ui(2616);
    const mi = 1e4;
    let li = 0;

    function Gi(ii) {
      const ui = ++li;
      return new Promise((Ui => {
        const li = ui => {
            Gi(), clearTimeout(Ii), !1 === (null === ui || void 0 === ui ? void 0 : ui.ok) && (0, ei.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: ii.type
            }), Ui(ui)
          },
          Gi = Ri.e.subscribe("lobbyManage", (ii => {
            const Ui = function(ii, ui) {
              var Ui;
              return null !== (Ui = null === ii || void 0 === ii ? void 0 : ii.results.find((ii => ii.requestId === ui))) && void 0 !== Ui ? Ui : null
            }(ii, ui);
            null !== Ui && li(Ui)
          })),
          Ii = setTimeout((() => {
            li(null)
          }), mi);
        Wi.gameBridge.send("lobbyManage", {
          ...ii,
          requestId: ui
        })
      }))
    }
    const Ii = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class vi {
      constructor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gi;
        this.onChange = ii, this.sendAction = ui, this.pending = new Map, this.statuses = new Map
      }
      send(ii, ui, Ui) {
        var ei;
        return this.statuses.delete(ui), this.pending.set(ui, (null !== (ei = this.pending.get(ui)) && void 0 !== ei ? ei : 0) + 1), this.sendAction(ii).then((ii => {
          var ei;
          const Ri = null !== ii && void 0 !== ii ? ii : {
              requestId: -1,
              ok: !1,
              message: Ii
            },
            Wi = (null !== (ei = this.pending.get(ui)) && void 0 !== ei ? ei : 1) - 1;
          Wi > 0 ? this.pending.set(ui, Wi) : this.pending.delete(ui);
          const mi = !Ri.ok || Ri.message.length > 0 ? Ri.message : null === Ui ? null : [Ui];
          return null !== mi && this.statuses.set(ui, {
            ok: Ri.ok,
            text: mi,
            until: Date.now() + 4e3
          }), this.onChange(), Ri
        }))
      }
      show(ii, ui) {
        this.statuses.set(ii, {
          ...ui,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(ii) {
        for (const [ui, Ui] of this.statuses) Ui.until <= ii && this.statuses.delete(ui)
      }
      nextDeadline() {
        let ii = null;
        for (const Ui of this.statuses.values()) {
          var ui;
          ii = Math.min(null !== (ui = ii) && void 0 !== ui ? ui : 1 / 0, Ui.until)
        }
        return ii
      }
      statusOf(ii, ui) {
        const Ui = this.statuses.get(ii);
        return !Ui || Ui.until <= ui ? null : {
          ok: Ui.ok,
          text: Ui.text
        }
      }
      isPending(ii) {
        return this.pending.has(ii)
      }
    }
  },
  42305: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => li,
      f: () => Si,
      h: () => vi,
      l: () => Ii,
      o: () => mi,
      r: () => ei,
      s: () => Wi
    });
    const ei = 2;

    function Ri(ii, ui, Ui) {
      const ei = ii.filter((ii => ii.name !== ui)),
        Ri = ei.filter((ii => "none" === ii.role)).sort(((ii, ui) => ui.at - ii.at)),
        Wi = ei.filter((ii => "none" !== ii.role)).sort(((ii, ui) => Ui.indexOf(ii.role) - Ui.indexOf(ui.role) || ui.at - ii.at));
      return [...ii.some((ii => ii.name === ui)) && null !== ui ? [ui] : [], ...[...Ri, ...Wi].map((ii => ii.name))]
    }

    function Wi(ii, ui) {
      const Ui = ii.banned.map((ii => ii.name)),
        ei = new Set(Ui);
      return {
        here: Ri(ii.here, ui, ii.roles.map((ii => ii.role))),
        away: ii.away.filter((ii => !ei.has(ii.name))).map((ii => ii.name)),
        banned: Ui
      }
    }

    function mi(ii, ui, Ui) {
      const ei = new Set([...ii.here, ...ii.away, ...ii.banned]),
        Ri = Wi(ui, Ui),
        mi = ui => {
          const Ui = Ri[ui].filter((ii => !ei.has(ii)));
          for (const ii of Ui) ei.add(ii);
          return [...ii[ui], ...Ui]
        };
      return {
        here: mi("here"),
        away: mi("away"),
        banned: mi("banned")
      }
    }

    function li(ii, ui) {
      const Ui = ii.here.find((ii => ii.name === ui));
      if (Ui) return {
        section: "here",
        player: Ui
      };
      const ei = ii.banned.find((ii => ii.name === ui));
      if (ei) return {
        section: "banned",
        bannedAt: ei.at
      };
      const Ri = ii.away.find((ii => ii.name === ui));
      return Ri ? {
        section: "away",
        player: Ri
      } : {
        section: "gone"
      }
    }
    const Gi = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function Ii(ii) {
      const ui = ii.can.roles.filter((ui => "none" !== ui || "none" !== ii.role));
      return ui.some((ui => ui !== ii.role)) ? ui : []
    }

    function vi(ii, ui) {
      if ("banned" === ii.section) return {
        ...Gi,
        unban: !0
      };
      if ("gone" === ii.section) return Gi;
      const {
        player: Ui
      } = ii, ei = "here" === ii.section, Ri = Ii(Ui), Wi = ei && ui && null !== Ui.gamemode && Ui.can.gamemode;
      return {
        gamemode: Wi,
        roles: Ri,
        fixedRole: 0 !== Ri.length || "none" === Ui.role && !Wi ? null : Ui.role,
        kick: ei && Ui.can.kick,
        ban: Ui.can.ban,
        unban: !1
      }
    }

    function Si(ii, ui) {
      return ii.here.filter((ii => ii.name !== ui && "none" === ii.role && ii.can.kick)).length
    }
  },
  42508: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => mi,
      f: () => li
    });
    var ei = Ui(80),
      Ri = Ui(4538),
      Wi = Ui(42299);

    function mi() {
      const ii = (0, Ri.o)("lobbyManage"),
        [ui, Ui] = (0, ei.useReducer)((ii => ii + 1), 0),
        [mi] = (0, ei.useState)((() => new Wi.d(Ui)));
      return (0, ei.useEffect)((() => {
        const ii = mi.nextDeadline();
        if (null === ii) return;
        const ui = setTimeout((() => {
          mi.expire(Date.now()), Ui()
        }), Math.max(0, ii - Date.now()));
        return () => {
          clearTimeout(ui)
        }
      })), (0, ei.useMemo)((() => null === ii ? null : {
        state: ii,
        send: (ii, ui, ei) => {
          const Ri = mi.send(ii, ui, null !== ei && void 0 !== ei ? ei : null);
          return Ui(), Ri
        },
        statusOf: ii => mi.statusOf(ii, Date.now()),
        showStatus: (ii, ui) => {
          mi.show(ii, ui)
        },
        isPending: ii => mi.isPending(ii)
      }), [ii, ui, mi])
    }

    function li() {
      const [ii, ui] = (0, ei.useState)(new Map);
      return {
        get: ui => ii.get(ui),
        hold: (0, ei.useCallback)(((ii, Ui, ei) => {
          ui((ui => new Map(ui).set(ii, Ui))), ei.then((() => {
            ui((ui => {
              const Ui = new Map(ui);
              return Ui.delete(ii), Ui
            }))
          }))
        }), [])
      }
    }
  },
  38896: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Pi,
      e: () => Zi
    });
    var ei = Ui(80),
      Ri = Ui(1803),
      Wi = Ui(1470),
      mi = Ui(1956),
      li = Ui(6801),
      Gi = Ui(8273),
      Ii = Ui(1557),
      vi = Ui(1590),
      Si = Ui(1366);

    function Pi(ii) {
      let {
        loading: ui,
        schematics: Ui,
        onSchematicPicked: ei,
        selectedSchematicIdList: Ri = [],
        disableAutoExport: Gi
      } = ii;
      const {
        t: Ii
      } = (0, Wi.H)();
      return (0, Si.jsxs)("div", {
        className: "SchematicList",
        children: [ui && (0, Si.jsx)(mi.e, {}), !ui && 0 === Ui.length && (0, Si.jsx)("div", {
          className: "NoSchematicsText",
          children: Ii("worldBuilder:noSavedSchematic")
        }), !ui && Ui.map((ii => (0, Si.jsx)(li.g, {
          source: {
            type: "schematic",
            schematic: ii
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            ei(ii)
          },
          isSelected: Ri.includes(ii.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: ii.isAutoExported && Gi,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, ii.schematicId)))]
      })
    }

    function Di(ii) {
      let {
        ownedSchematics: ui,
        currentWorldSchematicId: Ui,
        onClose: Ri
      } = ii;
      const {
        t: mi
      } = (0, Wi.H)(), [li, Di] = (0, ei.useState)(null);
      return (0, Si.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === li && (0, Si.jsxs)(Si.Fragment, {
          children: [(0, Si.jsx)(vi.c, {
            role: "heading",
            "aria-level": 1,
            children: mi("worldBuilder:schematicList")
          }), (0, Si.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, Si.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: mi("worldBuilder:clickSchematicForOptions")
            }), (0, Si.jsx)(Ii.e, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, Si.jsx)(Pi, {
                loading: !1,
                schematics: ui,
                onSchematicPicked: ii => {
                  Di(ii)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== li && (0, Si.jsx)(Gi.h, {
          schematic: li,
          inSourceWorld: li.schematicId === Ui,
          onSchematicUpdate: ii => {
            Di(ii)
          },
          onClose: () => {
            Di(null), Ri()
          }
        })]
      })
    }

    function Zi(ii) {
      let {
        ownedSchematics: ui,
        currentWorldSchematicId: Ui,
        onClose: ei
      } = ii;
      Ri.NotificationProvider.showCustomPopup({
        body: ii => (0, Si.jsx)(Di, {
          ownedSchematics: ui,
          currentWorldSchematicId: Ui,
          onClose: ii
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: ei,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  39059: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => qi,
      e: () => ti,
      h: () => Ti,
      j: () => Zi
    });
    var ei = Ui(1320),
      Ri = Ui.n(ei),
      Wi = Ui(80),
      mi = Ui(96),
      li = Ui(1818),
      Gi = Ui(1939),
      Ii = Ui(1815),
      vi = Ui(1569),
      Si = Ui(1470),
      Pi = Ui(39066),
      Di = Ui(1366);

    function Zi(ii) {
      const [ui, Ui] = (0, Wi.useState)((() => (0, Pi.l)(ii)));
      return (0, Wi.useEffect)((() => (Ui((0, Pi.l)(ii)), (0, Pi.K)((() => {
        Ui((0, Pi.l)(ii))
      })))), [ii]), ui
    }

    function Xi(ii, ui) {
      "function" === typeof ii ? ii(ui) : ii && (ii.current = ui)
    }

    function Qi(ii) {
      let {
        tutorial: ui,
        step: Ui,
        enabled: ei = !0
      } = ii;
      const Ri = Zi(ui);
      return ei && Ri === Ui
    }

    function zi(ii, ui) {
      const Ui = (0, Pi.o)(ii),
        ei = Ui.indexOf(ui);
      return !Ui.slice(ei + 1).some((ui => (0, Pi.w)(ii, ui)))
    }

    function Yi(ii, ui, Ui, ei) {
      let {
        tutorial: Ri,
        step: Wi,
        waitForClick: mi = !1,
        onPrevious: li
      } = ii;
      const Gi = ui && (0, Pi.u)(Ri, Wi),
        Ii = ui && !zi(Ri, Wi),
        Si = mi ? ei : Ui;
      let Di = null;
      Gi ? Di = () => {
        null === li || void 0 === li || li(), (0, Pi.s)(Ri, Wi)
      } : Ii && (Di = () => {
        (0, Pi.i)(Ri)
      }), (0, vi.q)("popup", null !== Si && void 0 !== Si ? Si : Ui, Di, ui && null !== Si, null, Gi ? void 0 : "controller:menusSkipTutorial")
    }

    function di(ii) {
      let {
        tutorial: ui,
        step: Ui,
        text: ei,
        waitForClick: Ri = !1,
        onPrevious: Wi
      } = ii;
      const {
        t: mi
      } = (0, Si.H)(), li = zi(ui, Ui);
      return (0, Di.jsxs)(Di.Fragment, {
        children: [(0, Di.jsx)("div", {
          className: "TutorialStepText",
          children: ei
        }), (0, Di.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, Pi.u)(ui, Ui) && (0, Di.jsx)(Gi.f, {
            className: "TutorialStepButton",
            onClick: () => {
              null === Wi || void 0 === Wi || Wi(), (0, Pi.s)(ui, Ui)
            },
            children: mi("tutorial:back")
          }), !Ri && (0, Di.jsx)(Gi.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Pi.e)(Ui)
            },
            padDefaultFocus: !0,
            children: mi(li ? "tutorial:done" : "tutorial:next")
          }), !li && (0, Di.jsx)(Gi.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Pi.i)(ui)
            },
            children: mi("tutorial:skip")
          })]
        })]
      })
    }
    const si = 6;

    function Oi(ii) {
      let {
        rect: ui,
        margin: Ui
      } = ii;
      const ei = Math.max(0, ui.top - Ui),
        Ri = ui.bottom + Ui,
        Wi = Math.max(0, ui.left - Ui),
        mi = ui.right + Ui;
      return (0, Di.jsxs)(Di.Fragment, {
        children: [(0, Di.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: ei
          }
        }), (0, Di.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Ri,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Di.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: ei,
            left: 0,
            width: Wi,
            height: Ri - ei
          }
        }), (0, Di.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: ei,
            left: mi,
            right: 0,
            height: Ri - ei
          }
        })]
      })
    }

    function ti(ii) {
      let {
        target: ui,
        placement: Ui,
        boxRef: ei,
        className: Gi,
        spotlight: vi = !0,
        spotlightMargin: Si = si,
        children: Pi
      } = ii;
      const {
        getArrowProps: Zi,
        getTooltipProps: Xi,
        setTooltipRef: Qi,
        setTriggerRef: zi,
        update: Yi
      } = (0, li.d)({
        placement: Ui,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, Si]
      });
      (0, Wi.useLayoutEffect)((() => {
        zi(ui)
      }), [ui, zi]);
      const di = function(ii, ui) {
        const [Ui, ei] = (0, Wi.useState)(null);
        return (0, Wi.useEffect)((() => {
          if (!ui || !ii) return void ei(null);
          let Ui = 0,
            Ri = null;
          const Wi = () => {
            const ui = ii.getBoundingClientRect();
            Ri && ui.left === Ri.left && ui.top === Ri.top && ui.width === Ri.width && ui.height === Ri.height || (Ri = ui, ei(ui)), Ui = requestAnimationFrame(Wi)
          };
          return Wi(), () => {
            cancelAnimationFrame(Ui)
          }
        }), [ii, ui]), Ui
      }(ui, vi);
      (0, Wi.useEffect)((() => {
        null === Yi || void 0 === Yi || Yi()
      }), [di, Yi]), (0, Wi.useEffect)((() => {
        if (vi || !ui || !Yi) return;
        const ii = new ResizeObserver((() => {
          Yi()
        }));
        return ii.observe(ui), ui.parentElement && ii.observe(ui.parentElement), () => {
          ii.disconnect()
        }
      }), [ui, vi, Yi]), (0, Wi.useEffect)((() => {
        vi && (null === ui || void 0 === ui || ui.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [ui, vi]);
      const ti = (0, Wi.useCallback)((ii => {
        Qi(ii), ei && (ei.current = ii)
      }), [Qi, ei]);
      return (0, mi.createPortal)((0, Di.jsxs)(Di.Fragment, {
        children: [di && (0, Di.jsx)(Oi, {
          rect: di,
          margin: Si
        }), (0, Di.jsxs)("div", {
          ref: ti,
          ...Xi({
            className: Ri()("tooltip-container SmallTextLight TutorialStep", Gi)
          }),
          children: [Pi, (0, Di.jsx)("div", {
            ...Zi({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, Ii.k)())
    }
    const Ti = (0, Wi.forwardRef)((function(ii, ui) {
      let {
        placement: Ui = "right",
        children: ei,
        ...Ri
      } = ii;
      const mi = Qi(Ri),
        li = (0, Wi.useRef)(null),
        Gi = (0, Wi.useRef)(null);
      Yi(Ri, mi, li, Gi);
      const [Ii, vi] = (0, Wi.useState)(null), Si = ei.ref, Pi = (0, Wi.useCallback)((ii => {
        Gi.current = ii, vi(ii), Xi(ui, ii), Xi(Si, ii)
      }), [ui, Si]);
      return (0, Di.jsxs)(Di.Fragment, {
        children: [(0, Wi.cloneElement)(ei, {
          ref: Pi
        }), mi && (0, Di.jsx)(ti, {
          target: Ii,
          placement: Ui,
          boxRef: li,
          children: (0, Di.jsx)(di, {
            ...Ri
          })
        })]
      })
    }));

    function qi(ii) {
      const ui = Qi(ii),
        Ui = (0, Wi.useRef)(null);
      return Yi(ii, ui, Ui, null), ui ? (0, mi.createPortal)((0, Di.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Di.jsx)("div", {
          ref: Ui,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Di.jsx)(di, {
            ...ii
          })
        })
      }), (0, Ii.k)()) : null
    }
  },
  42487: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => mi
    });
    var ei = Ui(2636),
      Ri = Ui(2633),
      Wi = Ui(2616);

    function mi() {
      var ii, ui;
      const Ui = null === (ii = Ri.e.get("shopInfo")) || void 0 === ii || null === (ui = ii[ei.m]) || void 0 === ui ? void 0 : ui.items[ei.n];
      !Ui || Ui.hidden ? Wi.gameBridge.send("sendChatMessage", {
        Bv: "//export",
        channelName: null
      }) : Wi.gameBridge.send("buyShopItem", {
        categoryKey: ei.m,
        itemKey: ei.n,
        userInput: ""
      })
    }
  },
  39066: (ii, ui, Ui) => {
    Ui.d(ui, {
      C: () => yi,
      G: () => Ki,
      I: () => fi,
      K: () => ci,
      c: () => Gi,
      e: () => ji,
      h: () => li,
      i: () => Ei,
      l: () => ri,
      o: () => ti,
      s: () => Hi,
      u: () => Vi,
      w: () => gi,
      z: () => Ni
    });
    var ei = Ui(45);
    const Ri = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      Wi = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      mi = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      li = Wi.filter((ii => "docsButton" !== ii)),
      Gi = mi.filter((ii => "aiHelperButton" !== ii)),
      Ii = "codeEditorTutorials",
      vi = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      Si = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let Pi = null,
      Di = null;
    const Zi = new Set,
      Xi = new Set;
    let Qi = null;
    const zi = new Set,
      Yi = new Set;

    function di() {
      Yi.forEach((ii => {
        ii()
      }))
    }

    function si() {
      if (!Pi) {
        const ii = ei.i.getItem(Ii);
        Pi = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof ii && null !== ii ? ii : {}
        }
      }
      return Pi
    }

    function Oi(ii) {
      const ui = si();
      ui[ii] || (Pi = {
        ...ui,
        [ii]: !0
      }, ei.i.setItem(Ii, Pi))
    }

    function ti(ii) {
      return "docsOverview" === ii ? Wi : "aiHelperOverview" === ii ? mi : Di ? Ri[Di] : []
    }

    function Ti(ii) {
      return ("worldCodeButton" !== ii || !si().worldCodeIntroShown) && !zi.has(ii)
    }

    function qi(ii) {
      var ui;
      return (null === (ui = Qi) || void 0 === ui ? void 0 : ui.name) === ii ? Qi.stepsDone : Zi
    }

    function gi(ii, ui) {
      if (! function(ii) {
          return Qi ? Qi.name === ii : "welcome" === ii
        }(ii) || !Ti(ui) || qi(ii).has(ui)) return !1;
      if (Qi) return !0;
      const Ui = vi[ui];
      return Ui ? !si()[Ui] || Xi.has(ui) : !si()[Si[ii]]
    }

    function ri(ii) {
      var ui;
      return null !== (ui = ti(ii).find((ui => gi(ii, ui)))) && void 0 !== ui ? ui : null
    }

    function ki(ii) {
      var ui;
      Oi(Si[ii]), (null === (ui = Qi) || void 0 === ui ? void 0 : ui.name) === ii && (Qi = null)
    }

    function ji(ii) {
      const ui = (Qi ? [Qi.name] : ["welcome", "docsOverview"]).find((ui => ri(ui) === ii));
      if (!ui) return;
      qi(ui).add(ii);
      const Ui = vi[ii];
      Ui && (Oi(Ui), Qi || Xi.add(ii)), null === ri(ui) && ki(ui), di()
    }

    function ni(ii, ui) {
      const Ui = ti(ii),
        ei = qi(ii);
      for (let Ri = Ui.indexOf(ui) - 1; Ri >= 0; Ri--)
        if (ei.has(Ui[Ri]) && Ti(Ui[Ri])) return Ui[Ri];
      return null
    }

    function Vi(ii, ui) {
      return null !== ni(ii, ui)
    }

    function Hi(ii, ui) {
      const Ui = ni(ii, ui);
      Ui && (qi(ii).delete(Ui), di())
    }

    function Ei(ii) {
      ki(ii), "welcome" === ii && ti("welcome").forEach((ii => {
        const ui = vi[ii];
        ui && Oi(ui)
      })), di()
    }

    function fi(ii) {
      Qi = {
        name: ii,
        stepsDone: new Set
      }, di()
    }

    function Ni() {
      (Qi || 0 !== Zi.size || 0 !== Xi.size) && (Qi = null, Zi.clear(), Xi.clear(), di())
    }

    function yi(ii, ui) {
      const Ui = ui ? ii : Di === ii ? null : Di;
      Ui !== Di && (Di = Ui, di())
    }

    function Ki(ii, ui) {
      zi.has(ii) === ui && (ui ? zi.delete(ii) : zi.add(ii), di())
    }

    function ci(ii) {
      return Yi.add(ii), () => {
        Yi.delete(ii)
      }
    }
  },
  41708: (ii, ui, Ui) => {
    Ui.d(ui, {
      B: () => zi,
      F: () => Yi,
      J: () => Oi,
      c: () => Ri,
      e: () => Zi,
      i: () => mi,
      k: () => Xi,
      o: () => si,
      r: () => Pi,
      s: () => ti,
      u: () => Wi,
      v: () => vi,
      w: () => Si,
      x: () => di
    });
    var ei = Ui(2573);
    const Ri = [{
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

    function Wi(ii) {
      return (0, ei.p)(ii.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function mi(ii, ui) {
      const {
        numLines: Ui,
        charsPerLine: ei
      } = Ri[ui];
      return Ti(ii, Ui, ei, !1)
    }
    const li = 7 / 8,
      Gi = .25,
      Ii = 8;

    function vi(ii, ui) {
      return {
        width: Math.min(ii, Ii) - 2 * Gi,
        height: Math.min(ui, Ii) - 2 * Gi
      }
    }

    function Si(ii, ui, Ui) {
      const ei = vi(ii, ui),
        {
          numLines: Wi,
          charsPerLine: mi
        } = Ri[Ui];
      return {
        numLines: Math.max(1, Math.floor(Wi / li * ei.height)),
        charsPerLine: Math.max(1, Math.floor(mi * ei.width))
      }
    }

    function Pi(ii, ui, Ui, ei) {
      const {
        numLines: Ri,
        charsPerLine: Wi
      } = Si(Ui, ei, ui);
      return Ti(ii, Ri, Wi, !1)
    }
    const Di = Math.max(...Ri.map(((ii, ui) => {
        const {
          numLines: Ui,
          charsPerLine: ei
        } = Si(Ii, Ii, ui);
        return Ui * (3 * ei + 1)
      }))),
      Zi = (Math.max(17e3, Di + 1e3), 32e3);

    function Xi(ii) {
      return ii.slice(0, Zi)
    }
    const Qi = 512e3,
      zi = 64,
      Yi = Qi;

    function di(ii) {
      const ui = Math.max(0, Yi - ii);
      return Math.min(Qi, ui)
    }

    function si(ii, ui) {
      return ii.slice(0, di(ui))
    }
    const Oi = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      eI: {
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

    function ti(ii, ui) {
      const {
        numLines: Ui,
        charsPerLine: ei
      } = Oi[ui];
      return Ti(ii, Ui, ei, !1)
    }

    function Ti(ii, ui, Ui, ei, Ri) {
      (Ri || ei) && (ii = ii.slice(0, null !== Ri && void 0 !== Ri ? Ri : ui * Ui));
      const Wi = ii.split("\n");
      if (Wi.length > ui && Wi.splice(ui, Wi.length - ui), !ei)
        for (let mi = 0; mi < Wi.length; mi++) {
          const ii = Wi[mi];
          ii.length > Ui && (Wi[mi] = ii.substring(0, Ui), Wi.length < ui && Wi.splice(mi + 1, 0, ii.substring(Ui)))
        }
      return Wi.join("\n")
    }
  },
  42545: (ii, ui, Ui) => {
    function ei(ii, ui) {
      return null === ii || null === ui ? ii === ui : ii[0] === ui[0] && ii[1] === ui[1] && ii[2] === ui[2]
    }

    function Ri(ii) {
      return [ii[0] + .5, ii[1] + .5, ii[2] + .5]
    }
    Ui.d(ui, {
      c: () => Ri,
      g: () => ei
    })
  },
  42491: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Gi,
      g: () => li
    });
    const ei = {
        files: {
          "debugLog.ts": "export function debugLog(message: string): void {\n\tconsole.log(`[debug] ${message}`)\n}\n",
          "index.ts": 'import type { PlayerId } from "@bloxd"\nimport { debugLog } from "./debugLog"\n\nonPlayerJoin = (player: PlayerId) => {\n\tapi.log(`Player ${player} joined - Love from Debug Plugin!`)\n}\n\nexport { debugLog }\n'
        },
        dependencies: [],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  debugLog: () => debugLog\n});\nmodule.exports = __toCommonJS(index_exports);\n\n// world-code-plugin:debugLog.ts\nfunction debugLog(message) {\n  console.log(`[debug] ${message}`);\n}\n\n// world-code-plugin:index.ts\nonPlayerJoin = (player) => {\n  api.log(`Player ${player} joined - Love from Debug Plugin!`);\n};\n',
        types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
      },
      Ri = {
        files: {
          "index.ts": 'import type { CustomTextStyling, DialogueText, PlayerId, SpeechVoice } from "@bloxd"\nimport { clearTimeout, setTimeout, TimeoutId } from "@plugins/helpers"\n\n/** Long enough to read most lines once they have appeared. */\nconst DEFAULT_DURATION_MS = 6000\n\nexport type DialogueOpts = {\n\t/** Shown above the line, such as a name. */\n\tspeakerName?: string | CustomTextStyling\n\t/** A preset such as "regular" or "gruff", or every synth parameter. Omit for a silent line. */\n\tvoice?: SpeechVoice\n\t/** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n\tdurationMs?: number\n}\n\nconst hideTimeouts: Record<PlayerId, TimeoutId> = {}\n\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item\'s icon inline\n * @param opts - The speaker\'s name, the voice that reads it out, and how long it stays up\n */\nexport function sayDialogue(playerId: PlayerId, text: DialogueText, opts: DialogueOpts = {}) {\n\tif (hideTimeouts[playerId] !== undefined) {\n\t\tclearTimeout(hideTimeouts[playerId])\n\t\t// Cleared first, so a line said again replays rather than matching the value already set\n\t\tapi.setClientOption(playerId, "dialogue", null)\n\t}\n\tapi.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice })\n\thideTimeouts[playerId] = setTimeout(\n\t\t() => {\n\t\t\tclearDialogue(playerId)\n\t\t},\n\t\topts.durationMs ?? DEFAULT_DURATION_MS,\n\t\tplayerId,\n\t)\n}\n\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\nexport function clearDialogue(playerId: PlayerId) {\n\tif (hideTimeouts[playerId] === undefined) {\n\t\treturn\n\t}\n\tclearTimeout(hideTimeouts[playerId])\n\tdelete hideTimeouts[playerId]\n\tapi.setClientOption(playerId, "dialogue", null)\n}\n\nonPlayerLeave = (playerId: PlayerId) => {\n\tdelete hideTimeouts[playerId]\n}\n'
        },
        dependencies: ["helpers"],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  clearDialogue: () => clearDialogue,\n  sayDialogue: () => sayDialogue\n});\nmodule.exports = __toCommonJS(index_exports);\nvar import_helpers = require("@plugins/helpers");\nvar DEFAULT_DURATION_MS = 6e3;\nvar hideTimeouts = {};\nfunction sayDialogue(playerId, text, opts = {}) {\n  if (hideTimeouts[playerId] !== void 0) {\n    (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n    api.setClientOption(playerId, "dialogue", null);\n  }\n  api.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice });\n  hideTimeouts[playerId] = (0, import_helpers.setTimeout)(\n    () => {\n      clearDialogue(playerId);\n    },\n    opts.durationMs ?? DEFAULT_DURATION_MS,\n    playerId\n  );\n}\nfunction clearDialogue(playerId) {\n  if (hideTimeouts[playerId] === void 0) {\n    return;\n  }\n  (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n  delete hideTimeouts[playerId];\n  api.setClientOption(playerId, "dialogue", null);\n}\nonPlayerLeave = (playerId) => {\n  delete hideTimeouts[playerId];\n};\n',
        types: "import { CustomTextStyling, SpeechVoice, PlayerId, DialogueText } from '@bloxd';\n\ntype DialogueOpts = {\n    /** Shown above the line, such as a name. */\n    speakerName?: string | CustomTextStyling;\n    /** A preset such as \"regular\" or \"gruff\", or every synth parameter. Omit for a silent line. */\n    voice?: SpeechVoice;\n    /** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n    durationMs?: number;\n};\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item's icon inline\n * @param opts - The speaker's name, the voice that reads it out, and how long it stays up\n */\ndeclare function sayDialogue(playerId: PlayerId, text: DialogueText, opts?: DialogueOpts): void;\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\ndeclare function clearDialogue(playerId: PlayerId): void;\n\nexport { clearDialogue, sayDialogue };\nexport type { DialogueOpts };\n"
      },
      Wi = {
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
      mi = {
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
      li = {
        debug: {
          name: "debug",
          specifier: "@plugins/debug",
          sourceVfsPath: "/node_modules/@plugins/debug/index.ts",
          typesVfsPath: "/node_modules/@plugins/debug/index.d.ts",
          files: ei.files,
          dependencies: ei.dependencies,
          bundledSource: ei.bundledSource,
          types: ei.types
        },
        dialogue: {
          name: "dialogue",
          specifier: "@plugins/dialogue",
          sourceVfsPath: "/node_modules/@plugins/dialogue/index.ts",
          typesVfsPath: "/node_modules/@plugins/dialogue/index.d.ts",
          files: Ri.files,
          dependencies: Ri.dependencies,
          bundledSource: Ri.bundledSource,
          types: Ri.types
        },
        helpers: {
          name: "helpers",
          specifier: "@plugins/helpers",
          sourceVfsPath: "/node_modules/@plugins/helpers/index.ts",
          typesVfsPath: "/node_modules/@plugins/helpers/index.d.ts",
          files: Wi.files,
          dependencies: Wi.dependencies,
          bundledSource: Wi.bundledSource,
          types: Wi.types
        },
        sessionBasedGame: {
          name: "sessionBasedGame",
          specifier: "@plugins/sessionBasedGame",
          sourceVfsPath: "/node_modules/@plugins/sessionBasedGame/index.ts",
          typesVfsPath: "/node_modules/@plugins/sessionBasedGame/index.d.ts",
          files: mi.files,
          dependencies: mi.dependencies,
          bundledSource: mi.bundledSource,
          types: mi.types
        }
      };

    function Gi(ii) {
      const ui = [],
        Ui = new Set,
        ei = ii => {
          if (Ui.has(ii)) return;
          const Ri = li[ii];
          if (Ri) {
            Ui.add(ii);
            for (const ii of Ri.dependencies) ei(ii);
            ui.push(ii)
          }
        };
      for (const Ri of ii) ei(Ri);
      return ui
    }
  },
  42495: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Gi,
      g: () => li,
      j: () => mi,
      n: () => Wi,
      o: () => Ii,
      p: () => vi,
      q: () => Zi,
      r: () => Di,
      v: () => Pi
    });
    var ei = Ui(780);
    const Ri = ["quickjs", "ses"];

    function Wi(ii) {
      return Ri.includes(ii)
    }

    function mi(ii) {
      return ii === ei.g || ii === ei.i
    }

    function li(ii, ui) {
      return ii === ei.g && ui === ei.i || ii === ei.i && ui === ei.g
    }

    function Gi(ii) {
      const ui = ei.i in ii,
        Ui = ei.g in ii;
      return ui && Ui ? null : ui ? ei.i : Ui ? ei.g : null
    }

    function Ii(ii, ui, Ui) {
      const ei = `${ui}/`;
      return ii.filter((ii => ii.startsWith(ei))).map((ii => [ii, `${Ui}/${ii.slice(ei.length)}`]))
    }

    function vi(ii, ui) {
      let Ui = 0;
      for (const [ei, Ri] of Object.entries(ii)) ei !== ui && (Ui += Ri.length);
      return Ui
    }
    const Si = "@plugins/";

    function Pi(ii) {
      return `${Si}${ii}`
    }

    function Di(ii, ui) {
      return `/node_modules/@plugins/${ii}/${ui}`
    }

    function Zi(ii) {
      if (!ii.startsWith(Si)) return null;
      const ui = ii.slice(Si.length);
      return function(ii) {
        return /^[a-zA-Z][a-zA-Z0-9_-]*$/.test(ii)
      }(ui) ? ui : null
    }
  },
  42500: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => li,
      f: () => Ri,
      g: () => mi,
      k: () => Gi,
      o: () => Wi
    });
    var ei = Ui(4533);
    const Ri = 5,
      Wi = "[SCHEMATIC]",
      mi = 1024e4;

    function li(ii) {
      return ii.endsWith(".bloxdschem") && (0, ei.o)(ii.slice(0, -11) + ".ts") && ii.length <= 64
    }

    function Gi(ii) {
      return Object.fromEntries(Object.keys(ii).map((ii => [ii, Wi])))
    }
  },
  42309: () => {}
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);