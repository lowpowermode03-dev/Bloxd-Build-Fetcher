export const id = 267;
export const ids = [267];
export const modules = {
  42369: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => bt
    });
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(5806),
      Lt = Bt(19),
      Yt = Bt(3111),
      Dt = Bt(5588),
      dt = Bt(2622),
      xt = Bt(13),
      nt = Bt(2532),
      Ut = Bt(42373),
      Mt = Bt(3932),
      it = Bt(5731),
      Wt = Bt(5090),
      ft = Bt(5080),
      Kt = Bt(5077),
      Zt = Bt(6695),
      Xt = Bt(42376),
      Qt = Bt(3094),
      wt = Bt(2625),
      ht = Bt(42386);
    const Ot = 15e3,
      jt = 6e4;
    Bt(42391);
    var Pt = Bt(1338);

    function ct(tt) {
      for (let Bt = tt.length - 1; Bt >= 0; Bt--) {
        const kt = "string" === typeof(rt = tt[Bt]) ? rt : "str" in rt && "string" === typeof rt.str ? rt.str : "";
        if ("" !== kt.trim()) return kt
      }
      var rt;
      return ""
    }

    function bt(tt) {
      let {
        messages: rt,
        reportedPlayers: Bt,
        linesLimited: St = !1
      } = tt;
      const Nt = function(tt, rt) {
        const [Bt, St] = (0, kt.useState)(null), [Nt, gt] = (0, kt.useState)(0);
        (0, kt.useEffect)((() => {
          if (rt) return (0, ht.i)((() => {
            St(performance.now())
          }))
        }), [rt]);
        const Lt = performance.now(),
          Yt = null !== Bt && Lt - Bt < jt,
          Dt = Math.min(Yt ? 6 : 3, tt.length);
        let dt = 0;
        for (; dt < Dt && Lt - tt[dt].receivedAt < Ot;) dt++;
        const xt = dt > 0 ? tt[dt - 1].receivedAt + Ot : 1 / 0,
          nt = Math.min(xt, Yt ? Bt + jt : 1 / 0);
        return (0, kt.useEffect)((() => {
          if (!rt || nt === 1 / 0) return;
          const tt = setTimeout((() => {
            gt((tt => tt + 1))
          }), Math.max(0, Math.ceil(nt - performance.now())));
          return () => {
            clearTimeout(tt)
          }
        }), [rt, nt, Nt]), rt ? dt : void 0
      }(rt, St);
      return (0, Pt.jsx)(Pt.Fragment, {
        children: rt.map(((tt, rt) => (0, Pt.jsx)(mt, {
          message: tt,
          reportedPlayers: Bt,
          hidden: void 0 !== Nt && rt >= Nt
        }, tt.clientChatMsgId)))
      })
    }
    const mt = (0, kt.memo)((function(tt) {
      var rt;
      let {
        message: Bt,
        reportedPlayers: St,
        hidden: ht
      } = tt;
      const Ot = (0, kt.useRef)(null),
        [jt] = (0, kt.useState)(Qt.k),
        bt = (0, kt.useRef)(!1);
      bt.current ||= ht;
      const {
        author: mt
      } = Bt, yt = null === mt || void 0 === mt ? void 0 : mt.id, Ft = null !== (rt = null === mt || void 0 === mt ? void 0 : mt.name) && void 0 !== rt ? rt : void 0, pt = (0, dt.b)(Ft), st = null !== mt && void 0 !== mt && mt.profileEffect ? Mt.c[mt.profileEffect] : void 0, Ct = null !== mt && !mt.local, {
        worldCodeLineId: Vt
      } = Bt, Tt = (0, wt.e)("hiddenPlayerNames", (tt => (0, it.k)(Ct, Ft, tt))), ut = null === Bt.serverChatMsgId || null === mt ? null : {
        text: ct(Bt.content),
        hiddenFromReplay: Bt.hiddenFromReplay,
        serverChatMsgId: Bt.serverChatMsgId,
        authorId: mt.id
      }, Jt = (0, Dt.g)(Ct && null !== Ft && void 0 !== Ft ? Ft : null), At = (0, Kt.f)(Ot);
      (0, kt.useEffect)((() => () => {
        Kt.d.closeIfOwner(Ot)
      }), []);
      const qt = null !== mt && null !== Vt,
        zt = [];
      Ct && null !== ut && !St.includes(yt) && zt.push({
        icon: "flag",
        text: qt ? "general:reportPlayer" : "general:report",
        onClick: () => {
          Lt.g.Fx("OpenReportMenu", {
            playerEId: yt,
            playerName: Ft,
            Lx: ut,
            serverChatMsgId: ut.serverChatMsgId
          })
        }
      }), null !== Vt && zt.push({
        icon: "flag",
        text: qt ? "general:reportGameMessage" : "general:report",
        onClick: () => {
          Lt.g.Fx("OpenReportMenu", {
            playerEId: null,
            playerName: void 0,
            Lx: {
              text: (0, gt.g)(Bt.content),
              hiddenFromReplay: Bt.hiddenFromReplay
            },
            serverChatMsgId: Vt
          })
        }
      });
      const lt = Ct && void 0 !== Ft ? (0, Zt.c)(Jt, Ft, ut) : [];
      return (0, Pt.jsxs)("div", {
        ref: Ot,
        className: Nt()("MessageWrapper", {
          ChatMsgSelectWrapper: yt,
          Still: jt || bt.current,
          HiddenLine: ht
        }),
        "data-replay-hidden": Bt.hiddenFromReplay ? "" : void 0,
        onContextMenu: Tt ? tt => {
          (0, Wt.d)(Ot, tt, {
            ...(0, it.g)(yt, Ft),
            showLocation: !1,
            status: null,
            extraActions: zt,
            moderationActions: (0, Xt.b)(Ft),
            friendRequestSource: "chat"
          }, xt.e.get("isTouchScreen"))
        } : void 0,
        onPointerDown: Tt ? tt => {
          (0, ft.e)(tt, (() => (0, it.g)(yt, Ft).playerSocialPreview))
        } : void 0,
        children: [st && (0, Pt.jsx)(st, {
          className: "ChatMessageBackground",
          simple: !0
        }), (Ct || null !== Vt) && !At && (0, Pt.jsx)(Ut.b, {
          className: "ChatFloatingActions",
          triggerElementRef: Ot,
          options: [...zt.map((tt => {
            let {
              icon: rt,
              text: Bt,
              onClick: kt
            } = tt;
            return {
              icon: rt,
              text: Bt,
              onPointerDown: kt
            }
          })), ...lt, {
            icon: "user-plus",
            text: "socialBar:sendFriendRequest",
            onPointerDown: tt => {
              (0, Yt.k)(Ft, "chat")
            },
            analyticsClick: {
              id: "social.add_friend",
              value: "chat"
            },
            show: Tt && "blocked" !== Jt
          }]
        }), (0, Pt.jsx)(nt.c, {
          text: Bt.content,
          friendBadgeFor: pt ? Ft : void 0
        }, Bt.clientChatMsgId)]
      }, Bt.clientChatMsgId)
    }))
  },
  42574: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      CodeEditor: () => LS
    });
    var kt = Bt(69),
      St = Bt(19),
      Nt = Bt(1895),
      gt = Bt(471),
      Lt = Bt(2571),
      Yt = Bt(42579),
      Dt = Bt(42600),
      dt = Bt(2625),
      xt = Bt(3371),
      nt = Bt(1375),
      Ut = Bt(1540),
      Mt = Bt(7135),
      it = Bt(4414),
      Wt = Bt(1902),
      ft = Bt(112),
      Kt = Bt(2542),
      Zt = Bt(1912),
      Xt = Bt(1313),
      Qt = Bt.n(Xt),
      wt = Bt(1452),
      ht = Bt(778),
      Ot = Bt(799),
      jt = Bt(4409),
      Pt = Bt(42614),
      ct = Bt(153),
      bt = Bt(41763),
      mt = Bt(155),
      yt = Bt(1815),
      Ft = Bt(1784),
      pt = Bt(1781),
      st = Bt(4343),
      Ct = Bt(1338);

    function Vt(tt) {
      let {
        peers: rt
      } = tt;
      const [Bt, St] = (0, kt.useState)(null), Nt = (0, dt.h)("players"), gt = (0, kt.useRef)(rt);
      rt.length > 0 && (gt.current = rt);
      const Lt = gt.current;
      return 0 === Lt.length ? null : (0, Ct.jsx)("div", {
        className: "CodeEditorPresence",
        children: Lt.map((tt => {
          var rt, kt;
          const gt = null !== (rt = null === (kt = Nt.byId[tt.playerId]) || void 0 === kt ? void 0 : kt.cosmetics) && void 0 !== rt ? rt : {};
          return (0, Ct.jsxs)("div", {
            className: Qt()("PresenceIcon", {
              Viewer: !tt.isEditor
            }),
            style: {
              backgroundColor: tt.colour
            },
            onMouseEnter: () => {
              St(tt.playerId)
            },
            onMouseLeave: () => {
              St(null)
            },
            children: [(0, Ct.jsx)(st.c, {
              cosmetics: gt
            }), Bt === tt.playerId && (0, Ct.jsx)("div", {
              className: "PresenceTooltip",
              style: {
                backgroundColor: tt.colour
              },
              children: tt.playerName
            })]
          }, tt.playerId)
        }))
      })
    }
    var Tt = Bt(1108),
      ut = Bt(42603),
      Jt = Bt(42373),
      At = Bt(42619);

    function qt(tt) {
      const rt = tt.split("/"),
        Bt = [];
      for (let kt = 1; kt < rt.length; kt++) Bt.push(rt.slice(0, kt).join("/"));
      return Bt
    }

    function zt(tt) {
      return tt.slice(tt.lastIndexOf("/") + 1)
    }
    var lt = Bt(42609);
    const ot = (0, kt.memo)((function(tt) {
      var rt;
      let {
        files: Bt,
        activePath: St,
        canEdit: Nt,
        directoryLinked: gt,
        pluginNames: Lt,
        activePluginName: Yt,
        activePluginFile: Dt,
        onSelect: dt,
        onSelectPlugin: xt,
        onCreate: nt,
        onRename: Ut,
        onRenameFolder: Mt,
        onDelete: it,
        onToggleDirectorySync: ft,
        schematics: Kt,
        onManageSchematic: Zt
      } = tt;
      const {
        t: Xt
      } = (0, wt.B)(), Qt = null !== (rt = (0, Pt.b)(Bt)) && void 0 !== rt ? rt : Ot.f, ht = Object.keys(Bt), [ct, mt] = (0, kt.useState)((() => new Set)), Ft = function(tt, rt, Bt) {
        const kt = {
          folders: new Map,
          files: []
        };
        for (const gt of tt) {
          if (gt === rt) continue;
          let tt = kt;
          for (const rt of qt(gt)) {
            let Bt = tt.folders.get(rt);
            Bt || (Bt = {
              folders: new Map,
              files: []
            }, tt.folders.set(rt, Bt)), tt = Bt
          }
          tt.files.push(gt)
        }
        const St = [];
        tt.includes(rt) && St.push({
          kind: "file",
          path: rt,
          name: zt(rt),
          depth: 0
        });
        const Nt = (tt, rt) => {
          const kt = [...tt.folders.entries()].sort(((tt, rt) => {
            let [Bt] = tt, [kt] = rt;
            return Bt.localeCompare(kt)
          }));
          for (const [gt, Lt] of kt) {
            const tt = Bt.has(gt);
            St.push({
              kind: "folder",
              path: gt,
              name: zt(gt),
              depth: rt,
              collapsed: tt
            }), tt || Nt(Lt, rt + 1)
          }
          tt.files.sort(((tt, rt) => tt.localeCompare(rt)));
          for (const Bt of tt.files) St.push({
            kind: "file",
            path: Bt,
            name: zt(Bt),
            depth: rt
          })
        };
        return Nt(kt, 0), St
      }(ht, Qt, ct);
      (0, kt.useEffect)((() => {
        mt((tt => {
          const rt = new Set(tt);
          let Bt = !1;
          for (const kt of qt(St)) Bt = rt.delete(kt) || Bt;
          return Bt ? rt : tt
        }))
      }), [St]);
      const st = ht.length >= bt.y,
        Vt = (tt, rt) => {
          if (tt.length > jt.v) return `Path must be at most ${jt.v} characters`;
          if (!(0, jt.r)(tt)) return "Use a relative .js, .ts, or .d.ts path, e.g. lib/util.js";
          if ("index.d.ts" === tt) return "index.d.ts cannot be the world-code entry";
          const kt = !!rt && (0, Pt.f)(rt, tt);
          if (rt && (0, Pt.j)(rt) && !kt) return `Cannot rename ${rt} (only swapping ${Ot.f} and ${Ot.h} is allowed)`;
          if (tt in Bt) return "A file with that path already exists";
          if ((0, Pt.j)(tt) && !kt) {
            if ((tt === Ot.f ? Ot.h : Ot.f) in Bt) return `World code cannot have both ${Ot.f} and ${Ot.h}`
          }
          return null
        },
        Tt = tt => {
          pt.NotificationProvider.showInputPopup({
            title: "codeEditor:newFile",
            subtitle: "codeEditor:newFilePathHint",
            placeholderText: "lib/util.js",
            initialValue: void 0 === tt ? void 0 : `${tt}/`,
            submitText: "general:create",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${lt.b}`,
            validate: tt => Vt(tt)
          }).getResult().then((tt => {
            "notificationTornDown" !== tt && null !== tt && "submit" === tt.type && nt(tt.value)
          }))
        },
        Jt = tt => {
          pt.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFile",
            subtitle: "codeEditor:newFilePathHint",
            initialValue: tt,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${lt.b}`,
            validate: rt => rt === tt ? "That is already the file's path" : Vt(rt, tt)
          }).getResult().then((rt => {
            "notificationTornDown" !== rt && null !== rt && "submit" === rt.type && Ut(tt, rt.value)
          }))
        },
        ot = tt => {
          const rt = tt => tt.replace(/\/+$/, "");
          pt.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFolder",
            subtitle: "codeEditor:renameFolderHint",
            initialValue: tt,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${lt.b}`,
            validate: Bt => {
              const kt = rt(Bt);
              if (kt === tt) return "That is already the folder's path";
              for (const [rt, St] of(0, Pt.n)(ht, tt, kt)) {
                const tt = Vt(St, rt);
                if (null !== tt) return tt
              }
              return null
            }
          }).getResult().then((Bt => {
            "notificationTornDown" !== Bt && null !== Bt && "submit" === Bt.type && Mt(tt, rt(Bt.value))
          }))
        },
        et = tt => {
          pt.NotificationProvider.showPromptPopup({
            title: "codeEditor:deleteFile",
            subtitle: "codeEditor:deleteFileConfirm",
            textOpts: {
              subtitle: {
                path: tt
              }
            },
            confirmText: "general:delete",
            tone: "destructive",
            cancelText: "general:cancel",
            middleScreenPopupContainerClassName: lt.b
          }).getResult().then((rt => {
            !0 === rt && it(tt)
          }))
        };
      return (0, Ct.jsxs)("div", {
        className: "CodeEditorFileTree",
        children: [(0, Ct.jsxs)("div", {
          className: "FileTreeHeader",
          children: [(0, Ct.jsx)("span", {
            children: "Files"
          }), Nt && !st && (0, Ct.jsx)(Wt.n, {
            className: "FileTreeHeaderButton",
            onClick: () => {
              Tt()
            },
            children: (0, Ct.jsx)(yt.b, {
              name: "plus"
            })
          })]
        }), (0, Ct.jsxs)("div", {
          className: "FileTreeList",
          children: [Ft.map((tt => {
            const rt = tt.path;
            if ("folder" === tt.kind) return (0, Ct.jsx)(vt, {
              path: rt,
              name: tt.name,
              depth: tt.depth,
              collapsed: tt.collapsed,
              onToggle: () => {
                var tt;
                tt = rt, mt((rt => {
                  const Bt = new Set(rt);
                  return Bt.delete(tt) || Bt.add(tt), Bt
                }))
              },
              canCreate: Nt && !st,
              canRename: Nt,
              onCreate: Tt,
              onRename: ot
            }, `folder:${rt}`);
            const kt = (0, Pt.j)(rt),
              gt = Ot.f in Bt && Ot.h in Bt,
              Lt = !kt || gt,
              Dt = null === Yt && rt === St;
            return (0, Ct.jsx)(Gt, {
              path: rt,
              label: tt.name,
              depth: tt.depth,
              isActive: Dt,
              canRename: Nt,
              onSelect: dt,
              onRename: Jt,
              onDelete: et,
              canDelete: Lt && Nt
            }, rt)
          })), (0, Ct.jsxs)("div", {
            className: "FileTreeHeader Secondary",
            children: [(0, Ct.jsxs)("span", {
              children: ["Schematics (", Object.keys(Kt).length, "/", At.f, ")"]
            }), Nt && (0, Ct.jsx)(Wt.n, {
              className: "FileTreeHeaderButton",
              disabled: Object.keys(Kt).length >= At.f,
              onClick: () => {
                Zt("")
              },
              children: (0, Ct.jsx)(yt.b, {
                name: "plus"
              })
            })]
          }), Object.keys(Kt).sort().map((tt => (0, Ct.jsx)(Gt, {
            path: tt,
            isActive: !1,
            canRename: !1,
            canDelete: !1,
            onSelect: Zt
          }, tt))), Lt.length > 0 && (0, Ct.jsxs)(Ct.Fragment, {
            children: [(0, Ct.jsx)("div", {
              className: "FileTreeHeader Secondary",
              children: (0, Ct.jsx)("span", {
                children: "Plugins"
              })
            }), Lt.map((tt => {
              var rt;
              const Bt = ut.g[tt],
                kt = Object.keys(null !== (rt = null === Bt || void 0 === Bt ? void 0 : Bt.files) && void 0 !== rt ? rt : {
                  "index.ts": ""
                }).sort(((tt, rt) => "index.ts" === tt ? -1 : "index.ts" === rt ? 1 : tt.localeCompare(rt)));
              return (0, Ct.jsxs)("div", {
                children: [(0, Ct.jsx)("div", {
                  className: "FileTreePluginName",
                  children: (0, Pt.x)(tt)
                }), kt.map((rt => (0, Ct.jsx)(Gt, {
                  path: rt,
                  nested: !0,
                  isActive: Yt === tt && Dt === rt,
                  canRename: !1,
                  onSelect: () => {
                    xt(tt, rt)
                  },
                  canDelete: !1
                }, rt)))]
              }, tt)
            }))]
          })]
        }), (0, Ct.jsx)("div", {
          className: "FileTreeFooter",
          children: (0, Ct.jsx)(Wt.g, {
            className: "FileTreeFooterButton",
            onClick: ft,
            children: Xt(gt ? "codeEditor:directorySyncUnlink" : "codeEditor:directorySyncLink")
          })
        })]
      })
    }));

    function et(tt) {
      return tt > 0 ? {
        className: "Indented",
        style: {
          "--tree-depth": tt
        }
      } : {
        className: void 0,
        style: void 0
      }
    }

    function Ht(tt) {
      let {
        depth: rt
      } = tt;
      return (0, Ct.jsx)(Ct.Fragment, {
        children: Array.from({
          length: rt
        }, ((tt, rt) => (0, Ct.jsx)("span", {
          className: "FileTreeIndentGuide",
          style: {
            "--guide-level": rt
          }
        }, rt)))
      })
    }

    function vt(tt) {
      let {
        path: rt,
        name: Bt,
        depth: kt,
        collapsed: St,
        onToggle: Nt,
        canCreate: gt,
        canRename: Lt,
        onCreate: Yt,
        onRename: Dt
      } = tt;
      const dt = [];
      gt && dt.push({
        icon: "plus",
        text: "codeEditor:newFile",
        onPointerDown: () => {
          Yt(rt)
        }
      }), Lt && dt.push({
        icon: "pen",
        text: "codeEditor:renameFolder",
        onPointerDown: () => {
          Dt(rt)
        }
      });
      const xt = et(kt);
      return (0, Ct.jsxs)("div", {
        className: Qt()("FileTreeItem FileTreeFolder", xt.className),
        style: xt.style,
        children: [(0, Ct.jsx)(Ht, {
          depth: kt
        }), (0, Ct.jsxs)("button", {
          type: "button",
          className: "FileTreeItemName",
          "aria-expanded": !St,
          onClick: Nt,
          children: [(0, Ct.jsx)(yt.b, {
            className: "FileTreeFolderCaret",
            name: St ? "caret-right" : "caret-down"
          }), (0, Ct.jsx)(yt.b, {
            className: "FileTreeFolderIcon",
            name: St ? "folder" : "folder-open"
          }), Bt]
        }), (0, Ct.jsx)(It, {
          path: rt,
          actions: dt
        })]
      })
    }

    function It(tt) {
      let {
        path: rt,
        actions: Bt
      } = tt;
      const St = (0, kt.useRef)(null);
      return 0 === Bt.length ? null : (0, Ct.jsxs)("div", {
        ref: St,
        className: "FileTreeItemActions",
        children: [(0, Ct.jsx)("button", {
          type: "button",
          className: "FileTreeActionMenuButton",
          "aria-label": `Actions for ${rt}`,
          children: (0, Ct.jsx)(yt.b, {
            name: "ellipsis"
          })
        }), (0, Ct.jsx)(Jt.b, {
          triggerElementRef: St,
          options: Bt
        })]
      })
    }

    function Gt(tt) {
      let {
        path: rt,
        label: Bt = rt,
        depth: kt = 0,
        isActive: St,
        canRename: Nt,
        onSelect: gt,
        onRename: Lt,
        onDelete: Yt,
        canDelete: Dt,
        nested: dt
      } = tt;
      const xt = [];
      Nt && Lt && xt.push({
        icon: "pen",
        text: "codeEditor:rename",
        onPointerDown: () => {
          Lt(rt)
        }
      }), Dt && Yt && xt.push({
        icon: "xmark",
        text: "general:delete",
        onPointerDown: () => {
          Yt(rt)
        }
      });
      const nt = et(kt);
      return (0, Ct.jsxs)("div", {
        className: Qt()("FileTreeItem", nt.className, {
          Active: St,
          Nested: dt
        }),
        style: nt.style,
        children: [(0, Ct.jsx)(Ht, {
          depth: kt
        }), (0, Ct.jsx)("button", {
          type: "button",
          className: "FileTreeItemName",
          title: Bt === rt ? void 0 : rt,
          onClick: () => {
            gt(rt)
          },
          children: Bt
        }), (0, Ct.jsx)(It, {
          path: rt,
          actions: xt
        })]
      })
    }
    async function Rt(tt) {
      const rt = (0, Pt.b)(tt);
      if (!rt || "" === tt[rt].trim()) return [];
      const {
        collectImportedWorldCodePluginNames: kt
      } = await Promise.all([Bt.e(363), Bt.e(364)]).then((() => Bt(54999)));
      return (0, ut.e)(kt(tt))
    }
    var Et = Bt(42623),
      tr = Bt(467),
      rr = Bt(1577);

    function Br(tt, rt) {
      const Bt = Object.keys(tt),
        kt = Object.keys(rt);
      if (Bt.length !== kt.length) return !1;
      for (const St of Bt)
        if (!(St in rt) || tt[St] !== rt[St]) return !1;
      return !0
    }

    function kr(tt, rt) {
      const Bt = [],
        kt = [],
        St = [];
      for (const Nt of Object.keys(rt)) Nt in tt ? tt[Nt] !== rt[Nt] && St.push(Nt) : Bt.push(Nt);
      for (const Nt of Object.keys(tt)) Nt in rt || kt.push(Nt);
      return Bt.sort(), kt.sort(), St.sort(), {
        creates: Bt,
        deletes: kt,
        updates: St
      }
    }

    function Sr(tt, rt) {
      var Bt;
      const kt = {
          ...tt
        },
        St = (0, Pt.b)(rt),
        Nt = (0, Pt.b)(kt);
      if (Ot.f in kt && Ot.h in kt) {
        const tt = null !== St && void 0 !== St ? St : Ot.h,
          Bt = tt === Ot.f ? Ot.h : Ot.f;
        var gt;
        if (!(tt in kt)) kt[tt] = null !== (gt = rt[tt]) && void 0 !== gt ? gt : "";
        return delete kt[Bt], kt
      }
      var Lt;
      return St && !(St in kt) ? (Nt || (kt[St] = null !== (Lt = rt[St]) && void 0 !== Lt ? Lt : ""), kt) : (Nt || St || (kt[Ot.f] = null !== (Bt = kt[Ot.f]) && void 0 !== Bt ? Bt : "", delete kt[Ot.h]), kt)
    }

    function Nr(tt, rt) {
      const Bt = (0, Pt.b)(rt),
        kt = Ot.f in rt && Ot.h in rt;
      return tt.filter((tt => !(0, Pt.j)(tt) || (!!kt || Bt !== tt)))
    }
    async function gr(tt, rt, kt) {
      const St = tt.getLobbyFiles(),
        Nt = (0, bt.j)(kt, (0, Pt.p)(St, rt)),
        gt = await tt.ensureJoined(rt),
        Yt = (0, jt.z)(gt.docKey);
      if (gt.doc === Nt) return;
      for (let Bt = 0; Bt < 100; Bt++) {
        const Bt = tt.getCollabSnapshot();
        if (Bt && (0, jt.z)(Bt.docKey) === Yt && tt.getActivePath() === rt) {
          if (tt.replaceActiveDoc(Yt, Nt)) return;
          await (0, tr.I)(40)
        } else await (0, tr.I)(40)
      }
      const {
        ChangeSet: Dt
      } = await Bt.e(360).then((() => Bt(54598))), dt = tt.getCollabSnapshot(), Ut = dt && (0, jt.z)(dt.docKey) === Yt ? dt : gt;
      await async function(tt, rt, Bt, kt) {
        const St = tt.of({
            from: 0,
            to: Bt.length,
            insert: kt
          }, Bt.length),
          Nt = JSON.stringify([{
            clientID: rt.clientID,
            changes: St.toJSON()
          }]),
          gt = (0, jt.z)(rt.docKey);
        Nt.length <= jt.h ? Lt.gameBridge.send("sendCodeCollab", {
          VB: jt.c.Push,
          TB: gt,
          uB: rt.version,
          qB: Nt
        }) : await (0, nt.postJsonWithMetricsCookiesAndJsonResponse)(`${rt.httpConfig.gsUrl}/code/collab-push`, xt.i["collab-push"].toBuffer({
          gameNameWithVariation: rt.httpConfig.gameNameWithVariation,
          lobbyName: rt.httpConfig.lobbyName,
          docKey: gt,
          version: rt.version,
          updates: Nt
        }), {
          retries: 0
        })
      }(Dt, Ut, Ut.doc, Nt)
    }
    class Lr {
      constructor(tt) {
        this.handle = null, this.lastSynced = {}, this.lastLobbySeen = null, this.pendingDocText = new Map, this.flushingDocText = !1, this.recheckingDisk = !1, this.stopWatch = null, this.lobbyPollTimer = null, this.running = !1, this.applying = !1, this.reconcileSettled = !1, this.reconcileInFlight = !1, this.linked = !1, this.scaffoldedPluginNamesKey = null, this.scaffoldingLocalTypes = Promise.resolve(), this.bridge = void 0, this.bridge = tt
      }
      async writeLobbyFiles(tt) {
        const rt = {
            ...this.bridge.getLobbyFiles()
          },
          Bt = {
            ...rt
          };
        for (const {
            path: Nt,
            text: gt
          }
          of tt) Bt[Nt] = gt;
        if (!tt.every((tt => {
            let {
              path: rt,
              text: kt
            } = tt;
            return (0, bt.j)(kt, (0, Pt.p)(Bt, rt)) === kt
          }))) return !1;
        const kt = [];
        try {
          for (const {
              path: rt,
              text: Bt
            }
            of tt) kt.push(rt), rt in this.bridge.getLobbyFiles() || (this.bridge.createFile(rt, {
            focus: !1
          }), await this.bridge.waitForLobbyPath(rt, !0)), await gr(this.bridge, rt, Bt)
        } catch (St) {
          for (const tt of kt) tt in rt ? await gr(this.bridge, tt, rt[tt]).catch((rt => {
            console.error("World Code AI: couldn't put back", tt, rt)
          })) : this.bridge.deleteFile(tt);
          throw St
        }
        return !0
      }
      isLinked() {
        return this.linked
      }
      async linkFolder() {
        if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), !1;
        const tt = await (0, Et.u)(this.bridge.getStorageKey());
        return !!tt && (this.handle = tt, this.linked = !0, this.reconcileSettled = !1, await this.scaffoldLocalTypes(tt), !0)
      }
      async unlinkFolder() {
        const tt = this.bridge.getStorageKey();
        this.pendingDocText.clear(), this.stopContinuousSync(), this.handle = null, this.linked = !1, this.reconcileSettled = !1, this.lastSynced = {}, this.lastLobbySeen = null, this.scaffoldedPluginNamesKey = null, await (0, Et.d)(tt), this.bridge.onUnlinked()
      }
      async tryRestoreHandle() {
        const tt = this.bridge.getStorageKey(),
          rt = await (0, Et.r)(tt);
        return !!rt && (!!await (0, Et.h)(rt, "readwrite") && (this.handle = rt, this.linked = !0, await (0, Et.C)(tt, rt), await this.scaffoldLocalTypes(rt), !0))
      }
      scaffoldLocalTypes(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.bridge.getLobbyFiles();
        return this.scaffoldingLocalTypes = this.scaffoldingLocalTypes.then((async () => {
          try {
            const kt = (await Rt(rt)).map((tt => ut.g[tt])),
              St = kt.map((tt => {
                var rt;
                return `${tt.name}:${Object.keys(null!==(rt=null===tt||void 0===tt?void 0:tt.files)&&void 0!==rt?rt:{}).sort().join(",")}`
              })).join("\0");
            if (this.scaffoldedPluginNamesKey === St) return;
            const {
              ensureLocalBloxdTypes: Nt
            } = await Promise.all([Bt.e(119), Bt.e(361), Bt.e(368)]).then((() => Bt(55001)));
            await Nt(tt, kt), this.scaffoldedPluginNamesKey = St
          } catch (kt) {
            console.error("[WorldCodeDirectorySync] Failed to scaffold local @bloxd types", kt)
          }
        })), this.scaffoldingLocalTypes
      }
      async startWhenReady() {
        this.linked && this.handle && !this.running && !this.reconcileInFlight && this.bridge.getCollabSnapshot() && (this.reconcileSettled ? this.beginWatch() : await this.runInitialReconcileAndSync())
      }
      stopContinuousSync() {
        this.flushDocTextToDisk(), this.running = !1, this.stopWatch && (this.stopWatch(), this.stopWatch = null), this.lobbyPollTimer && (clearInterval(this.lobbyPollTimer), this.lobbyPollTimer = null)
      }
      async onLobbyFilesChanged(tt) {
        this.handle && await this.scaffoldLocalTypes(this.handle, tt), this.running && this.handle && !this.applying && await this.applyRemoteTreeToDisk(tt)
      }
      async onDocTextChanged(tt, rt) {
        if (!this.handle) return;
        const Bt = [this.scaffoldLocalTypes(this.handle, {
          ...this.bridge.getLobbyFiles(),
          [tt]: rt
        })];
        this.running && (this.pendingDocText.set(tt, rt), Bt.push(this.flushDocTextToDisk())), await Promise.all(Bt)
      }
      async flushDocTextToDisk() {
        if (this.flushingDocText || this.applying || !this.handle || 0 === this.pendingDocText.size) return;
        const tt = this.handle;
        this.flushingDocText = !0, this.applying = !0;
        try {
          for (; this.pendingDocText.size > 0;) {
            const rt = [...this.pendingDocText];
            this.pendingDocText.clear();
            for (const [Bt, kt] of rt) this.lastSynced[Bt] !== kt && (await (0, Et.L)(tt, Bt, kt), this.lastSynced = {
              ...this.lastSynced,
              [Bt]: kt
            })
          }
        } catch (rt) {
          console.error("[WorldCodeDirectorySync] Failed to write remote doc to disk", rt), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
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
            await this.onDiskFilesChanged(await (0, Et.y)(this.handle))
          } catch (tt) {
            console.error("[WorldCodeDirectorySync] Failed to re-check disk after sync", tt)
          } finally {
            this.recheckingDisk = !1
          }
        }
      }
      async runInitialReconcileAndSync() {
        if (this.handle && !this.reconcileInFlight) {
          this.reconcileInFlight = !0;
          try {
            if (!await (0, Et.h)(this.handle, "readwrite")) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncPermissionDenied"), "warning"), void(this.reconcileSettled = !0);
            await this.bridge.pullLobbyFiles();
            const rt = this.bridge.getLobbyFiles(),
              Bt = await (0, Et.y)(this.handle);
            for (const tt of Object.keys(rt).filter(At.e)) {
              if (Bt[tt] === Et.m) return void this.bridge.setMessage(`Move ${tt} outside the linked folder before syncing its placeholder.`, "warning");
              Bt[tt] = At.k
            }
            if (Br(Bt, rt)) {
              for (const tt of Object.keys(rt).filter(At.e)) await (0, Et.L)(this.handle, tt, At.k);
              return this.lastSynced = {
                ...Bt
              }, void this.beginWatch()
            }
            const kt = await this.promptReconcile(function(tt) {
              return null !== (0, Pt.b)(tt)
            }(Bt));
            if ("unlink" === kt) return void await this.unlinkFolder();
            if ("dismissed" === kt) return void(this.reconcileSettled = !0);
            this.applying = !0;
            try {
              if ("local" === kt) {
                if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), void(this.reconcileSettled = !0);
                await this.applyLocalTreeToLobby(Bt);
                for (const tt of Object.keys(rt).filter(At.e)) await (0, Et.L)(this.handle, tt, At.k);
                this.lastSynced = {
                  ...await (0, Et.y)(this.handle)
                }
              } else await (0, Et.M)(this.handle, rt), this.lastSynced = {
                ...rt
              }
            } catch (tt) {
              return console.error("[WorldCodeDirectorySync] Reconcile failed", tt), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning"), void(this.reconcileSettled = !0)
            } finally {
              this.applying = !1, this.settleAfterApplying()
            }
            this.beginWatch()
          } finally {
            this.reconcileInFlight = !1
          }
        }
      }
      async promptReconcile(tt) {
        return await new Promise((rt => {
          const Bt = [{
              choice: "local",
              Button: Wt.g,
              labelKey: "directorySyncUseLocal",
              descriptionKey: "directorySyncUseLocalDescription"
            }, {
              choice: "live",
              Button: Wt.g,
              labelKey: "directorySyncUseLive",
              descriptionKey: "directorySyncUseLiveDescription"
            }, {
              choice: "unlink",
              Button: Wt.g,
              labelKey: "directorySyncUseUnlink",
              descriptionKey: "directorySyncUseUnlinkDescription"
            }],
            kt = (0, Ct.jsxs)("div", {
              className: "CodeEditorDirectorySyncPrompt",
              children: [(0, Ct.jsx)(rr.e, {
                children: this.bridge.t("codeEditor:directorySyncDifferTitle")
              }), (0, Ct.jsx)("div", {
                className: "CodeEditorDirectorySyncPromptBody",
                children: tt ? this.bridge.t("codeEditor:directorySyncDifferBody") : this.bridge.t("codeEditor:directorySyncLocalInvalidEntry")
              }), (0, Ct.jsx)("div", {
                className: "CodeEditorDirectorySyncOptions",
                children: Bt.filter((rt => "local" !== rt.choice || tt)).map((tt => {
                  let {
                    choice: Bt,
                    Button: kt,
                    labelKey: Nt,
                    descriptionKey: gt
                  } = tt;
                  return (0, Ct.jsxs)("div", {
                    className: "CodeEditorDirectorySyncOption",
                    children: [(0, Ct.jsx)(kt, {
                      className: "CodeEditorButton",
                      onClick: () => {
                        (tt => {
                          St.tearDownNotification(), rt(tt)
                        })(Bt)
                      },
                      children: this.bridge.t(`codeEditor:${Nt}`)
                    }), (0, Ct.jsx)("div", {
                      className: "CodeEditorDirectorySyncOptionDescription",
                      children: this.bridge.t(`codeEditor:${gt}`)
                    })]
                  }, Bt)
                }))
              })]
            }),
            St = pt.NotificationProvider.showCustomPopup({
              body: kt,
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "worldCodeDirectorySync",
              middleScreenPopupContainerClassName: lt.b
            });
          St.getResult().then((tt => {
            "notificationTornDown" === tt && rt("dismissed")
          }))
        }))
      }
      beginWatch() {
        this.handle && (this.stopContinuousSync(), this.reconcileSettled = !0, this.running = !0, this.stopWatch = (0, Et.G)(this.handle, (tt => {
          this.onDiskFilesChanged(tt)
        })), this.lobbyPollTimer = setInterval((() => {
          this.pollRemoteLobbyFiles()
        }), 2e3))
      }
      async pollRemoteLobbyFiles() {
        if (this.running && !this.applying) try {
          await this.bridge.pullLobbyFiles()
        } catch (tt) {
          console.error("[WorldCodeDirectorySync] Lobby poll failed", tt)
        }
      }
      async onDiskFilesChanged(tt) {
        if (!this.running || !this.handle || this.applying) return;
        if (!this.bridge.canEditCode()) return;
        const rt = this.bridge.getLobbyFiles();
        let Bt = Sr(tt, this.lastSynced);
        for (const Nt in rt)
          if ((0, At.e)(Nt) && Bt[Nt] === Et.m) return void this.bridge.setMessage("Move binary schematic files outside the linked folder. Add them through the Code Editor.", "warning");
        const kt = Object.keys(Bt).filter((tt => (0, At.e)(tt) && !(tt in rt)));
        kt.length > 0 && this.bridge.setMessage("Add or rename schematics in the Code Editor. Unknown local schematic files are not uploaded.", "warning");
        for (const Nt of Object.keys(rt).filter(At.e))(Nt in Bt || kt.length > 0 || !(Nt in this.lastSynced)) && (Bt[Nt] = At.k);
        if (!Br(Bt, tt)) {
          this.applying = !0;
          try {
            await this.persistEntryRepair(tt, Bt), Bt = Sr(await (0, Et.y)(this.handle), this.lastSynced)
          } finally {
            this.applying = !1
          }
        }
        if (!Br(Bt, this.lastSynced)) {
          this.applying = !0;
          try {
            const tt = kr(this.lastSynced, Bt);
            if (await this.pushDiskDeltaToLobby(Bt, rt), null !== this.lastLobbySeen)
              for (const Bt of [...tt.creates, ...tt.updates, ...tt.deletes])(0, At.e)(Bt) || (Bt in rt ? this.lastLobbySeen[Bt] = rt[Bt] : delete this.lastLobbySeen[Bt]);
            this.lastSynced = {
              ...Bt
            }
          } catch (St) {
            console.error("[WorldCodeDirectorySync] Disk\u2192lobby sync failed", St), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async persistEntryRepair(tt, rt) {
        if (this.handle) {
          for (const Bt of Object.keys(tt)) Bt in rt || await (0, Et.z)(this.handle, Bt);
          for (const [Bt, kt] of Object.entries(rt)) tt[Bt] !== kt && await (0, Et.L)(this.handle, Bt, kt)
        }
      }
      async applyRemoteTreeToDisk(tt) {
        if (!this.handle) return;
        const rt = this.lastLobbySeen;
        if (null === rt) return void(this.lastLobbySeen = {
          ...tt
        });
        const Bt = Object.keys(tt).filter((Bt => rt[Bt] !== tt[Bt])),
          kt = Object.keys(rt).filter((rt => !(rt in tt)));
        if (0 !== Bt.length || 0 !== kt.length) {
          this.applying = !0;
          try {
            for (const rt of [...kt, ...Bt]) try {
              if (rt in tt) await (0, Et.L)(this.handle, rt, tt[rt]), this.lastSynced = {
                ...this.lastSynced,
                [rt]: tt[rt]
              }, this.lastLobbySeen = {
                ...this.lastLobbySeen,
                [rt]: tt[rt]
              };
              else {
                await (0, Et.z)(this.handle, rt);
                const tt = {
                  ...this.lastSynced
                };
                delete tt[rt], this.lastSynced = tt;
                const Bt = {
                  ...this.lastLobbySeen
                };
                delete Bt[rt], this.lastLobbySeen = Bt
              }
            } catch (St) {
              console.error("[WorldCodeDirectorySync] Lobby\u2192disk sync failed", St), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
            }
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async renameLobbyEntryIfSwitched(tt, rt) {
        const Bt = function(tt, rt) {
          const Bt = (0, Pt.b)(tt),
            kt = (0, Pt.b)(rt);
          return Bt && kt && Bt !== kt ? {
            from: Bt,
            to: kt
          } : null
        }(tt, rt);
        return !!Bt && (this.bridge.renameFile(Bt.from, Bt.to), await this.bridge.waitForLobbyPath(Bt.to, !0), !0)
      }
      async applyLocalTreeToLobby(tt) {
        var rt;
        const Bt = this.bridge.getActivePath();
        await this.renameLobbyEntryIfSwitched(this.bridge.getLobbyFiles(), tt);
        const kt = this.bridge.getLobbyFiles(),
          St = kr(kt, tt),
          Nt = Nr(St.deletes, kt);
        for (const Dt of St.creates)(0, At.e)(Dt) || (this.bridge.createFile(Dt, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(Dt, !0));
        for (const Dt of Nt)(0, At.e)(Dt) || (this.bridge.deleteFile(Dt), await this.bridge.waitForLobbyPath(Dt, !1));
        if (!(0, Pt.b)(this.bridge.getLobbyFiles()) && !(0, Pt.b)(tt)) {
          if (this.bridge.createFile(Ot.f, {
              focus: !1
            }), await this.bridge.waitForLobbyPath(Ot.f, !0), !this.handle) return;
          await (0, Et.L)(this.handle, Ot.f, ""), tt = {
            ...tt,
            [Ot.f]: ""
          }
        }
        const gt = this.bridge.getLobbyFiles();
        for (const Dt of Object.keys(tt))(0, At.e)(Dt) || gt[Dt] !== tt[Dt] && await gr(this.bridge, Dt, tt[Dt]);
        const Lt = this.bridge.getLobbyFiles(),
          Yt = Bt in Lt ? Bt : null !== (rt = (0, Pt.b)(Lt)) && void 0 !== rt ? rt : Ot.f;
        await this.bridge.ensureJoined(Yt)
      }
      async pushDiskDeltaToLobby(tt, rt) {
        const Bt = this.bridge.getActivePath(),
          kt = await this.renameLobbyEntryIfSwitched(rt, tt) ? this.bridge.getLobbyFiles() : rt,
          St = kr(this.lastSynced, tt),
          Nt = Nr(St.deletes, kt).filter((tt => tt in kt));
        for (const gt of St.creates)(0, At.e)(gt) || (gt in this.bridge.getLobbyFiles() || (this.bridge.createFile(gt, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(gt, !0)), await gr(this.bridge, gt, tt[gt]));
        for (const gt of Nt)(0, At.e)(gt) ? await this.bridge.deleteSchematic(gt) : (this.bridge.deleteFile(gt), await this.bridge.waitForLobbyPath(gt, !1));
        for (const gt of St.updates)(0, At.e)(gt) || await gr(this.bridge, gt, tt[gt]);
        Bt in this.bridge.getLobbyFiles() && this.bridge.getActivePath() !== Bt && await this.bridge.ensureJoined(Bt)
      }
    }
    var Yr = Bt(1465);

    function Dr() {
      const {
        websocketUrl: tt,
        gameNameWithVariation: rt,
        lobbyName: Bt
      } = Lt.gameBridge.latest("connectedGame");
      return {
        gsUrl: Yr.clientSideServerUrls.getHttpUrlFromWebSocketUrl(tt),
        gameNameWithVariation: rt,
        lobbyName: Bt
      }
    }
    async function dr(tt) {
      const {
        gsUrl: rt,
        gameNameWithVariation: Bt,
        lobbyName: kt
      } = Dr();
      return await (0, nt.postBinaryWithMetricsCookiesAndCustomResponse)(`${rt}/code/schematics`, xt.xb.schematics.toBuffer({
        gameNameWithVariation: Bt,
        lobbyName: kt,
        request: JSON.stringify(tt)
      }), {
        retries: 0
      }, nt.HttpPayloadType.json)
    }
    var xr = Bt(459),
      nr = Bt(2241),
      Ur = Bt(38957);

    function Mr(tt) {
      let {
        path: rt,
        revision: Bt
      } = tt;
      const [St, Nt] = (0, kt.useState)(""), [gt, Lt] = (0, kt.useState)(!1), [Yt, Dt] = (0, kt.useState)(0);
      return (0, kt.useEffect)((() => {
        let tt = !1;
        return Nt(""), Lt(!1), dr({
          action: "preview",
          path: rt
        }).then((rt => {
          tt || Nt(`data:image/webp;base64,${rt.previewBase64}`)
        })).catch((rt => {
          console.error("Could not load schematic preview", rt), tt || Lt(!0)
        })), () => {
          tt = !0
        }
      }), [rt, Bt, Yt]), (0, Ct.jsxs)("div", {
        className: "SchematicPreview",
        children: [St && (0, Ct.jsx)("img", {
          src: St,
          alt: `Preview of ${rt}`
        }), !St && !gt && (0, Ct.jsx)(Zt.c, {
          loaderType: "Secondary"
        }), gt && (0, Ct.jsxs)(Ct.Fragment, {
          children: [(0, Ct.jsx)("div", {
            className: "SmallTextLight",
            role: "status",
            children: "Preview unavailable."
          }), (0, Ct.jsx)(Wt.g, {
            onClick: () => {
              Dt(Yt + 1)
            },
            children: "Retry preview"
          })]
        })]
      })
    }
    var ir = Bt(6236);

    function Wr(tt) {
      var rt;
      let {
        initialPath: Bt,
        onChanged: St,
        onClose: Nt
      } = tt;
      const gt = "" === Bt,
        [Lt, Yt] = (0, kt.useState)(null),
        [Dt, dt] = (0, kt.useState)(Bt),
        [xt, Ut] = (0, kt.useState)(!1),
        [Mt, it] = (0, kt.useState)(!1),
        [ft, Kt] = (0, kt.useState)(null),
        [Zt, Xt] = (0, kt.useState)(!1),
        [Qt, wt] = (0, kt.useState)(""),
        ht = (0, kt.useRef)(null),
        Ot = (0, kt.useRef)(!1),
        jt = (0, kt.useRef)(!0);
      (0, kt.useEffect)((() => (jt.current = !0, dr({
        action: "state"
      }).then((tt => {
        jt.current && Yt(tt)
      })).catch((tt => {
        console.error("Could not load schematic assets", tt), jt.current && wt("Could not load schematics. Reopen this panel to retry.")
      })), () => {
        jt.current = !1
      })), []);
      const Pt = null === Lt || void 0 === Lt ? void 0 : Lt.assets[Bt],
        ct = Object.keys(null !== (rt = null === Lt || void 0 === Lt ? void 0 : Lt.assets) && void 0 !== rt ? rt : {}).length,
        bt = Dt.trim(),
        mt = bt ? (0, At.e)(bt) ? null !== Lt && void 0 !== Lt && Lt.assets[bt] && (gt || bt !== Bt) ? "A schematic already uses that path." : "" : "Use a relative path ending in .bloxdschem." : "",
        yt = !!bt && !mt && (gt ? ct < At.f : bt !== Bt),
        Ft = Zt || !Lt;
      async function pt(tt) {
        if (!Ot.current && jt.current) {
          Ot.current = !0, Xt(!0), wt("");
          try {
            const rt = await dr({
              ...tt,
              expectedRevision: Lt.revision
            });
            St(rt), jt.current && Nt()
          } catch (Bt) {
            var rt;
            if (console.error("Schematic asset operation failed", Bt), jt.current) wt(Bt instanceof xr.c ? null !== (rt = Bt.errorMessageForUser) && void 0 !== rt ? rt : Bt.message : String(Bt));
            try {
              const tt = await dr({
                action: "state"
              });
              St(tt), jt.current && Yt(tt)
            } catch (kt) {
              console.error("Could not refresh schematic assets", kt)
            }
          } finally {
            Ot.current = !1, jt.current && Xt(!1)
          }
        }
      }
      return (0, Ct.jsxs)("div", {
        className: "WorldCodeSchematicPanel InputGenericPopup PromptGenericPopup FileTreePathPopup",
        children: [(0, Ct.jsx)(rr.e, {
          children: gt ? "New schematic" : xt ? "Rename schematic" : "Schematic"
        }), Qt && (0, Ct.jsx)("div", {
          className: "InputGenericPopupError SmallTextLight",
          role: "alert",
          children: Qt
        }), !Lt && !Qt && (0, Ct.jsx)("div", {
          className: "SmallTextLight",
          children: "Loading schematic\u2026"
        }), (0, Ct.jsxs)("fieldset", {
          disabled: Ft,
          children: [gt || xt ? (0, Ct.jsxs)("label", {
            className: "SchematicField",
            children: [(0, Ct.jsx)("span", {
              className: "SmallTextBold",
              children: "Project path"
            }), (0, Ct.jsx)("div", {
              className: "InputGenericPopupInputRow",
              children: (0, Ct.jsx)(nr.e, {
                className: "InputGenericPopupInput",
                defaultValue: Bt,
                placeholderText: "maps/arena.bloxdschem",
                maxLength: 64,
                onValueChange: dt
              }, xt ? "rename" : "create")
            })]
          }) : (0, Ct.jsx)("div", {
            className: "SchematicPath SmallTextBold",
            children: Bt
          }), (gt || xt) && mt && (0, Ct.jsx)("div", {
            className: "InputGenericPopupError SmallTextLight",
            role: "alert",
            children: mt
          }), gt ? (0, Ct.jsxs)(Ct.Fragment, {
            children: [ct >= At.f && (0, Ct.jsxs)("div", {
              className: "SmallTextLight",
              children: ["Delete a schematic before adding another (", At.f, " maximum)."]
            }), Mt ? (0, Ct.jsxs)(Ct.Fragment, {
              children: [(0, Ct.jsx)("div", {
                className: "SmallTextBold",
                children: "Choose from profile"
              }), (0, Ct.jsx)("div", {
                className: "SchematicProfilePicker",
                "aria-disabled": Ft || !yt,
                children: (0, Ct.jsx)(Ur.d, {
                  loading: null === ft,
                  schematics: null !== ft && void 0 !== ft ? ft : [],
                  disableAutoExport: !0,
                  onSchematicPicked: tt => {
                    !Ft && yt && pt({
                      action: "profile",
                      path: bt,
                      schematicId: tt.schematicId
                    })
                  }
                })
              }), (0, Ct.jsx)("div", {
                className: "InputGenericPopupButtons",
                children: (0, Ct.jsx)(Wt.g, {
                  className: "InputGenericPopupButton",
                  disabled: Ft,
                  onClick: () => {
                    it(!1)
                  },
                  children: "Back"
                })
              })]
            }) : (0, Ct.jsxs)("div", {
              className: "InputGenericPopupButtons",
              children: [(0, Ct.jsx)(Wt.g, {
                className: "InputGenericPopupButton",
                disabled: Ft || !yt,
                onClick: () => {
                  (0, ir.e)(ht.current)
                },
                children: "Upload Schematic"
              }), (0, Ct.jsx)(Wt.g, {
                className: "InputGenericPopupButton",
                disabled: Ft || !yt,
                onClick: () => {
                  !async function() {
                    if (it(!0), wt(""), !ft) try {
                      const tt = await (0, nt.postJsonWithMetricsCookiesAndJsonResponse)(`${Yr.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
                        retries: 0,
                        minTimeout: 3e3
                      });
                      jt.current && Kt(tt)
                    } catch (tt) {
                      console.error("Could not load profile schematics", tt), jt.current && (it(!1), wt("Could not load your schematics. Try again."))
                    }
                  }()
                },
                children: "Choose from profile"
              })]
            }), (0, Ct.jsx)("input", {
              ref: ht,
              type: "file",
              accept: ".bloxdschem",
              hidden: !0,
              onChange: tt => {
                var rt;
                const Bt = null === (rt = tt.target.files) || void 0 === rt ? void 0 : rt[0];
                if (tt.target.value = "", !Bt) return;
                if (Bt.size > At.h) return void wt("The schematic file is too large.");
                const kt = bt;
                Xt(!0);
                const St = new FileReader;
                St.onload = () => {
                  pt({
                    action: "upload",
                    path: kt,
                    base64: String(St.result).split(",")[1]
                  })
                }, St.onerror = () => {
                  console.error("Could not read schematic file", St.error), jt.current && (Xt(!1), wt("Could not read the selected file."))
                }, St.readAsDataURL(Bt)
              }
            })]
          }) : Pt ? (0, Ct.jsxs)(Ct.Fragment, {
            children: [!xt && (0, Ct.jsx)(Mr, {
              path: Bt,
              revision: Lt.revision
            }), !xt && (0, Ct.jsxs)("p", {
              className: "SchematicDetails SmallTextLight",
              children: [Math.ceil(Pt.byteSize / 1024), " KB \xb7 ", Pt.dimensions.join(" \xd7 "), " blocks"]
            }), (0, Ct.jsx)("div", {
              className: "InputGenericPopupButtons",
              children: xt ? (0, Ct.jsxs)(Ct.Fragment, {
                children: [(0, Ct.jsx)(Wt.g, {
                  className: "InputGenericPopupButton",
                  disabled: Ft || !yt,
                  onClick: () => {
                    pt({
                      action: "rename",
                      path: Bt,
                      newPath: bt
                    })
                  },
                  children: "Rename"
                }), (0, Ct.jsx)(Wt.g, {
                  className: "InputGenericPopupButton",
                  disabled: Ft,
                  onClick: () => {
                    Ut(!1), dt(Bt)
                  },
                  children: "Cancel"
                })]
              }) : (0, Ct.jsxs)(Ct.Fragment, {
                children: [(0, Ct.jsx)(Wt.g, {
                  className: "InputGenericPopupButton",
                  disabled: Ft,
                  onClick: () => {
                    Ut(!0)
                  },
                  children: "Rename"
                }), (0, Ct.jsx)(Wt.R, {
                  className: "InputGenericPopupButton",
                  disabled: Ft,
                  onClick: () => {
                    pt({
                      action: "remove",
                      path: Bt
                    })
                  },
                  children: "Delete"
                })]
              })
            })]
          }) : Lt && (0, Ct.jsx)("div", {
            className: "SmallTextLight",
            children: "This schematic is no longer in the project."
          })]
        })]
      })
    }

    function fr(tt) {
      if ("string" !== typeof tt) return null;
      try {
        const rt = JSON.parse(tt);
        return (0, Pt.m)(null === rt || void 0 === rt ? void 0 : rt.worldCodeEngine) && "boolean" === typeof rt.engineLocked && function(tt) {
          if (null === tt) return !0;
          const rt = null === tt || void 0 === tt ? void 0 : tt.location;
          return "string" === typeof(null === tt || void 0 === tt ? void 0 : tt.reason) && (null === rt || "string" === typeof(null === rt || void 0 === rt ? void 0 : rt.path) && Number.isInteger(rt.line))
        }(rt.fallback) ? rt : (console.error("[CodeCollab] Malformed engine settings", tt), null)
      } catch (rt) {
        return console.error("[CodeCollab] Failed to parse engine settings", rt), null
      }
    }

    function Kr(tt) {
      let {
        length: rt,
        worldCodeOtherFilesLength: Bt
      } = tt;
      const {
        t: kt,
        selectedLanguage: St
      } = (0, wt.B)(), Nt = void 0 !== Bt, gt = Nt ? (Yt = Bt, (Lt = rt) >= (0, bt.u)(Yt) ? "full" : Lt + Yt >= 48e4 ? "counter" : "none") : function(tt) {
        return tt >= bt.f ? "full" : tt >= 3e4 ? "counter" : "none"
      }(rt);
      var Lt, Yt;
      const Dt = "full" === gt ? Nt ? "codeEditor:worldCodeFull" : "codeEditor:codeBlockFull" : "codeEditor:codeBlockLength",
        dt = (0, wt.m)(St.code, Dt),
        xt = (Nt ? bt.C : bt.f).toLocaleString(dt),
        nt = Nt ? rt + Bt : rt;
      return (0, Ct.jsxs)(Ct.Fragment, {
        children: ["counter" === gt && (0, Ct.jsx)("div", {
          className: "CodeEditorLengthNotice CodeEditorLengthCounter",
          children: kt(Dt, {
            length: nt.toLocaleString(dt),
            max: xt
          })
        }), (0, Ct.jsx)("div", {
          className: "full" === gt ? "CodeEditorLengthNotice" : void 0,
          role: "status",
          children: "full" === gt && kt(Dt, {
            max: xt
          })
        })]
      })
    }

    function Zr(tt) {
      let {
        fallback: rt,
        onGoToLine: Bt
      } = tt;
      const {
        t: kt
      } = (0, wt.B)(), {
        location: St
      } = rt;
      return (0, Ct.jsxs)("div", {
        className: "CodeEditorEngineNotice",
        children: [kt("codeEditorEngine:notice", {
          reason: rt.reason
        }), St && (0, Ct.jsxs)(Ct.Fragment, {
          children: [" ", (0, Ct.jsx)("button", {
            type: "button",
            className: "CodeEditorEngineNoticeLink",
            onClick: () => {
              Bt(St.path, St.line)
            },
            children: kt("codeEditorEngine:goToLine", {
              line: String(St.line)
            })
          })]
        })]
      })
    }
    var Xr = Bt(42586),
      Qr = Bt(8228),
      wr = Bt(42630),
      hr = Bt(6920),
      Or = Bt(42632),
      jr = Bt(42634),
      Pr = Bt(42646),
      cr = Bt(42651),
      br = Bt(91),
      mr = Bt(1117),
      yr = Bt(42659);
    const Fr = ["chat", "console", "worldView", "docs", "ai"],
      pr = {
        chat: "codeEditorChat:title",
        console: "codeEditorConsole:title",
        worldView: "codeEditorWorld:title",
        docs: "general:docs",
        ai: "codeEditorWorld:aiPane"
      },
      ar = {
        chat: "comment-dots",
        console: "terminal",
        worldView: "globe",
        docs: "file-lines",
        ai: "sparkle"
      },
      sr = ["left", "right", "top", "bottom"];

    function Cr(tt) {
      return {
        ids: [tt],
        active: tt
      }
    }
    const Vr = {
      left: [Cr("chat")],
      right: [Cr("worldView"), Cr("docs"), Cr("ai")],
      top: [],
      bottom: [Cr("console")]
    };

    function Tr(tt) {
      return "left" === tt || "right" === tt
    }

    function ur(tt, rt) {
      return sr.find((Bt => tt[Bt].some((tt => tt.ids.includes(rt)))))
    }

    function Jr(tt, rt) {
      return tt[ur(tt, rt)].find((tt => tt.ids.includes(rt)))
    }

    function Ar(tt, rt) {
      return Object.fromEntries(sr.map((Bt => [Bt, tt[Bt].map(rt).filter((tt => tt.ids.length > 0))])))
    }

    function qr(tt, rt) {
      const Bt = tt.ids.indexOf(rt);
      if (-1 === Bt) return tt;
      const kt = tt.ids.filter((tt => tt !== rt));
      return {
        ids: kt,
        active: tt.active === rt ? kt[Math.min(Bt, kt.length - 1)] : tt.active
      }
    }

    function zr(tt, rt, Bt) {
      if ("join" in Bt) return Bt.join === rt ? tt : Ar(tt, (tt => {
        const kt = qr(tt, rt);
        return kt.ids.includes(Bt.join) ? {
          ids: [...kt.ids, rt],
          active: rt
        } : kt
      }));
      const kt = Ar(tt, (tt => qr(tt, rt)));
      return kt[Bt.dock].push(Cr(rt)), kt
    }

    function lr(tt, rt) {
      return Jr(tt, rt).active === rt ? tt : Ar(tt, (tt => tt.ids.includes(rt) ? {
        ...tt,
        active: rt
      } : tt))
    }

    function or(tt, rt) {
      return Ar(tt, (tt => {
        const Bt = tt.ids.filter((tt => rt.includes(tt)));
        return {
          ids: Bt,
          active: Bt.includes(tt.active) ? tt.active : Bt[0]
        }
      }))
    }

    function er(tt, rt) {
      return sr.every((Bt => tt[Bt].length === rt[Bt].length && tt[Bt].every(((tt, kt) => {
        const St = rt[Bt][kt];
        return tt.active === St.active && tt.ids.length === St.ids.length && tt.ids.every(((tt, rt) => St.ids[rt] === tt))
      }))))
    }
    const Hr = new Pr.c("codeEditorPanelDocks", Vr, (function(tt) {
      if ("object" !== typeof tt || null === tt) return null;
      const rt = new Set,
        Bt = Object.fromEntries(sr.map((Bt => {
          const kt = tt[Bt],
            St = (Array.isArray(kt) ? kt : []).flatMap((tt => {
              if ("object" !== typeof tt || null === tt) return [];
              const {
                ids: Bt,
                active: kt
              } = tt, St = (Array.isArray(Bt) ? Bt : []).filter((tt => !(!Fr.includes(tt) || rt.has(tt)) && (rt.add(tt), !0)));
              return 0 === St.length ? [] : [{
                ids: St,
                active: St.includes(kt) ? kt : St[0]
              }]
            }));
          return [Bt, St]
        })));
      for (const kt of Fr) rt.has(kt) || Bt[ur(Vr, kt)].push(Cr(kt));
      return Bt
    }));

    function vr(tt) {
      Hr.set(lr(Hr.get(), tt))
    }

    function Ir(tt) {
      let {
        ids: rt,
        front: Bt,
        closers: kt,
        activate: St,
        onPress: Nt,
        consumeClick: gt
      } = tt;
      const {
        t: Lt
      } = (0, wt.B)();
      return (0, Ct.jsx)("div", {
        className: "PanelTabStrip",
        role: "tablist",
        "data-pad-tabs": "2",
        children: rt.map((tt => {
          const rt = Lt(pr[tt]),
            Yt = kt[tt],
            Dt = "worldView" === tt && tt !== Bt;
          return (0, Ct.jsxs)("div", {
            className: Qt()("PanelTab", {
              Front: tt === Bt,
              Closable: !!Yt,
              Paused: Dt
            }),
            children: [(0, Ct.jsxs)("button", {
              type: "button",
              className: "PanelTabButton",
              role: "tab",
              "aria-selected": tt === Bt,
              "data-pad-tab": !0,
              "data-pad-selected": tt === Bt ? "true" : "false",
              "data-pad-key": `panelTab-${tt}`,
              onPointerDown: Nt && (rt => {
                Nt(tt, rt)
              }),
              onClick: () => {
                gt() || St(tt)
              },
              children: [Nt && (0, Ct.jsx)(yt.b, {
                name: "grip-dots-vertical",
                className: "PanelTabGrip"
              }), (0, Ct.jsx)(yt.b, {
                name: Dt ? "pause" : ar[tt]
              }), (0, Ct.jsx)("span", {
                className: "PanelTabTitle",
                children: Dt ? Lt("codeEditorPanels:worldPaused") : rt
              })]
            }), Yt && (0, Ct.jsx)("button", {
              type: "button",
              className: "PanelTabClose",
              "aria-label": Lt("codeEditorPanels:closeTab", {
                panel: rt
              }),
              onClick: Yt,
              children: (0, Ct.jsx)(yt.b, {
                name: "xmark"
              })
            })]
          }, tt)
        }))
      })
    }
    const Gr = [
        ["worldView", "max(18rem, 40%)"],
        ["docs", "40%"],
        ["ai", "max(18rem, 36%)"],
        ["console", "max(18rem, 28%)"],
        ["chat", "max(16rem, 24%)"]
      ],
      Rr = ["ai", "docs"];

    function Er(tt) {
      return tt.includes("console") ? "max(10rem, 45%)" : tt.some((tt => Rr.includes(tt))) ? "max(18rem, 38%)" : "max(12rem, 30%)"
    }

    function tB(tt) {
      let {
        id: rt,
        host: Bt,
        front: St
      } = tt;
      const Nt = (0, kt.useRef)(null);
      return (0, kt.useLayoutEffect)((() => {
        const tt = Nt.current;
        return tt.appendChild(Bt), () => {
          tt.removeChild(Bt)
        }
      }), [Bt]), (0, Ct.jsx)("div", {
        ref: Nt,
        className: Qt()("CodeEditorPanelSlot", {
          Behind: !St
        }),
        "data-panel-id": rt
      })
    }

    function rB(tt) {
      let {
        dock: rt,
        groups: Bt,
        groupKey: kt,
        size: St,
        hostFor: Nt,
        closers: gt,
        worldExpanded: Lt,
        movable: Yt,
        onPress: Dt,
        consumeClick: dt,
        activate: xt,
        hint: nt
      } = tt;
      const Mt = Tr(rt),
        it = Bt.some((tt => "worldView" === tt.active)),
        Wt = it && Lt,
        ft = tt => Bt.some((rt => rt.ids.includes(tt)));
      return (0, Ct.jsx)(yr.c, {
        side: rt,
        defaultSize: St,
        covers: Wt ? "always" : ft("worldView") || ft("ai") ? "narrow" : void 0,
        className: Qt()({
          HoldsWorld: ft("worldView")
        }),
        children: (0, Ct.jsx)("div", {
          className: Qt()("CodeEditorDock", Mt ? "Vertical" : "Horizontal", {
            WorldInFront: it,
            WorldExpanded: Wt,
            Movable: Yt
          }),
          "data-dock": rt,
          children: Bt.map(((tt, rt) => {
            const St = rt === Bt.length - 1,
              Lt = tt.active,
              it = tt.ids.length > 1,
              Wt = "worldView" === Lt && !it && Mt ? void 0 : 100 / Bt.length + "%";
            return (0, Ct.jsx)(yr.c, {
              side: St ? void 0 : Mt ? "top" : "left",
              defaultSize: St ? void 0 : Wt,
              onClose: it ? void 0 : gt[Lt],
              className: Qt()("CodeEditorDockedPanel", {
                DockedWorld: "worldView" === Lt,
                Tabbed: it
              }),
              children: (0, Ct.jsxs)("div", {
                className: "CodeEditorPanelGroup",
                "data-group-front": Lt,
                children: [it && (0, Ct.jsx)(Ir, {
                  ids: tt.ids,
                  front: Lt,
                  closers: gt,
                  activate: xt,
                  onPress: Yt ? Dt : void 0,
                  consumeClick: dt
                }), (0, Ct.jsx)("div", {
                  className: "CodeEditorPanelGroupBody",
                  "data-pad-tab-panel": !0,
                  children: tt.ids.map((tt => (0, Ct.jsx)(tB, {
                    id: tt,
                    host: Nt(tt),
                    front: tt === Lt
                  }, tt)))
                }), (null === nt || void 0 === nt ? void 0 : nt.front) === Lt && (0, Ct.jsx)(Ut.d, {
                  level: 2,
                  className: "CodeEditorPanelGroupHint",
                  children: nt.content
                })]
              })
            }, kt(tt))
          }))
        })
      })
    }
    const BB = 40,
      kB = {
        left: [-1, 0],
        right: [1, 0],
        top: [0, -1],
        bottom: [0, 1]
      };

    function SB(tt) {
      return [tt.left + tt.width / 2, tt.top + tt.height / 2]
    }

    function NB(tt) {
      const [rt, Bt] = SB(tt);
      return {
        left: rt - 70,
        top: Bt - 70,
        width: 140,
        height: 140
      }
    }

    function gB(tt, rt) {
      const {
        left: Bt,
        top: kt,
        width: St,
        height: Nt
      } = tt;
      return rt ? {
        left: Bt,
        top: kt + Nt / 2,
        width: St,
        height: Nt / 2
      } : {
        left: Bt + St / 2,
        top: kt,
        width: St / 2,
        height: Nt
      }
    }

    function LB(tt, rt) {
      let {
        main: Bt,
        centre: kt
      } = rt;
      if (Tr(tt)) {
        const rt = .3 * kt.width;
        return {
          left: "left" === tt ? kt.left : kt.left + kt.width - rt,
          top: Bt.top,
          width: rt,
          height: Bt.height
        }
      }
      const St = .3 * kt.height;
      return {
        left: kt.left,
        top: "top" === tt ? kt.top : kt.top + kt.height - St,
        width: kt.width,
        height: St
      }
    }

    function YB(tt, rt, Bt, kt) {
      return Tr(tt) ? Bt.codeWidth + kt - rt.width < 280 : Bt.code.height + kt - rt.height < 160
    }

    function DB(tt, rt, Bt) {
      const [kt, St] = SB(rt), Nt = tt.filter((tt => "worldView" !== tt));
      let gt = null,
        Lt = 1 / 0;
      for (const Yt of Nt.length > 0 ? Nt : tt) {
        const tt = Bt.groups[Yt];
        if (tt) {
          const [rt, Bt] = SB(tt), Nt = Math.hypot(rt - kt, Bt - St);
          Nt < Lt && (gt = Yt, Lt = Nt)
        }
      }
      return gt
    }

    function dB(tt, rt, Bt, kt) {
      const St = or(tt, rt),
        Nt = sr.flatMap((tt => St[tt].filter((tt => !tt.ids.includes(Bt))).map((tt => tt.active)))),
        gt = tt => St[tt].filter((tt => tt.ids.some((tt => tt !== Bt)))).length + 1,
        Lt = ur(tt, Bt),
        Yt = 1 === St[Lt].length && 1 === St[Lt][0].ids.length && !!kt.docks[Lt],
        Dt = tt => Yt && Tr(tt) === Tr(Lt) ? Tr(tt) ? kt.docks[Lt].width : kt.docks[Lt].height : 0,
        dt = St[Lt].some((tt => 1 === tt.ids.length && tt.ids[0] === Bt)),
        xt = tt => {
          const rt = kt.docks[tt];
          if (!rt || tt === Lt && dt) return !1;
          const Nt = ((tt, rt) => {
            const Nt = St[tt].findIndex((tt => tt.ids.includes("worldView"))),
              gt = St[tt][Nt],
              Lt = null === gt || void 0 === gt ? void 0 : gt.ids.filter((tt => tt !== Bt));
            return Tr(tt) && "worldView" !== Bt && "worldView" === (null === Lt || void 0 === Lt ? void 0 : Lt.join()) ? 1 === gt.ids.length && Nt < St[tt].length - 1 ? kt.groups.worldView.height : Math.min(9 * rt.width / 16, rt.height / 2) : 0
          })(tt, rt);
          return ((Tr(tt) ? rt.height : rt.width) - Nt) / (gt(tt) - (Nt > 0 ? 1 : 0)) < 160
        },
        nt = [],
        Ut = (Nt, gt) => {
          var Lt;
          gt ? nt.push({
            ...Nt,
            place: {
              join: gt
            },
            preview: kt.groups[gt],
            keepsCodeRoom: !0
          }) : (Lt = Nt.place, er(or(zr(tt, Bt, Lt), rt), St) || nt.push({
            ...Nt,
            keepsCodeRoom: !1
          }))
        },
        [Mt, it] = SB(kt.main),
        [Wt, ft] = SB(kt.code),
        Kt = {
          left: [kt.main.left + 10 + 20, it],
          right: [kt.main.left + kt.main.width - 10 - 20, it],
          top: [Mt, kt.main.top + 10 + 20],
          bottom: [Mt, kt.main.top + kt.main.height - 10 - 20]
        };
      for (const Zt of sr) {
        const tt = {
            dock: Zt
          },
          rt = kt.docks[Zt],
          Bt = gt(Zt) > 1 && rt ? gB(rt, Tr(Zt)) : LB(Zt, kt),
          Lt = (0 === St[Zt].length ? YB(Zt, Bt, kt, Dt(Zt)) : xt(Zt)) ? DB(Nt, Bt, kt) : null,
          [Yt, dt] = kB[Zt];
        Ut({
          key: `edge-${Zt}`,
          kind: "edge",
          arrow: Zt,
          x: Kt[Zt][0],
          y: Kt[Zt][1],
          place: tt,
          preview: Bt
        }, Lt), Ut({
          key: `compass-${Zt}`,
          kind: "compass",
          arrow: Zt,
          x: Wt + 44 * Yt,
          y: ft + 44 * dt,
          place: tt,
          preview: Bt
        }, Lt)
      }
      for (const Zt of Nt) {
        const tt = kt.groups[Zt];
        if (tt) {
          const [rt, Bt] = SB(tt);
          nt.push({
            key: `tab-${Zt}`,
            kind: "tab",
            arrow: null,
            x: rt,
            y: Bt,
            place: {
              join: Zt
            },
            preview: tt,
            keepsCodeRoom: !1
          })
        }
      }
      return nt
    }

    function xB(tt, rt, Bt) {
      var kt, St;
      return null !== (kt = null !== (St = tt.find((tt => Math.abs(rt - tt.x) <= 20 && Math.abs(Bt - tt.y) <= 20))) && void 0 !== St ? St : tt.find((tt => "tab" === tt.kind && (tt => {
        let {
          left: kt,
          top: St,
          width: Nt,
          height: gt
        } = tt;
        return rt >= kt && rt <= kt + Nt && Bt >= St && Bt <= St + gt
      })(tt.preview)))) && void 0 !== kt ? kt : null
    }
    const nB = {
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

    function UB(tt) {
      let {
        drag: rt
      } = tt;
      const {
        t: Bt
      } = (0, wt.B)(), {
        main: kt,
        guides: St,
        target: Nt
      } = rt, gt = tt => ({
        left: tt.left - kt.left,
        top: tt.top - kt.top,
        width: tt.width,
        height: tt.height
      }), Lt = St.some((tt => "compass" === tt.kind)), Yt = rt.x - kt.left > kt.width - 200;
      return (0, Ct.jsxs)("div", {
        className: "PanelDockGuides",
        children: [Nt && (0, Ct.jsx)("div", {
          className: "PanelDockPreview",
          style: gt(Nt.preview)
        }), Lt && (0, Ct.jsx)(Ut.d, {
          level: 2,
          className: "PanelDockCompassPlate",
          style: gt(NB(rt.code))
        }), St.map((tt => {
          const rt = tt.arrow && nB[tt.arrow];
          return (0, Ct.jsxs)("div", {
            className: Qt()("PanelDockGuide", `PanelDockGuide-${tt.kind}`, {
              Targeted: tt === Nt
            }),
            style: gt({
              left: tt.x - 20,
              top: tt.y - 20,
              width: BB,
              height: BB
            }),
            children: [rt && (0, Ct.jsx)(yt.b, {
              name: rt.name,
              flip: rt.flip
            }), !rt && (0, Ct.jsx)(yt.b, {
              name: "layer-group"
            })]
          }, tt.key)
        })), (0, Ct.jsxs)(Ut.d, {
          level: 2,
          className: Qt()("PanelDockDragLabel", {
            Left: Yt
          }),
          style: {
            left: rt.x - kt.left,
            top: rt.y - kt.top
          },
          children: [Bt(pr[rt.id]), Nt && "join" in Nt.place && (0, Ct.jsx)("div", {
            className: "PanelDockDragNote",
            children: Bt(Nt.keepsCodeRoom ? "codeEditorPanels:joinsForCode" : "codeEditorPanels:joins", {
              group: Bt(pr[Nt.place.join])
            })
          })]
        })]
      })
    }
    var MB = Bt(56),
      iB = Bt(2127),
      WB = Bt(7030);

    function fB(tt, rt) {
      (0, kt.useEffect)((() => {
        if (!tt) return;
        const Bt = tt => {
          if ("Escape" === tt.key) {
            if (!(0, iB.v)(rt)) return;
            tt.stopPropagation(), tt.preventDefault(), rt()
          } else Bt = tt.code, Object.entries(Kt.t).some((tt => {
            let [rt, kt] = tt;
            const St = MB.c[rt];
            return St.includes("ui") && !St.includes("core") && kt.includes(Bt)
          })) && !(0, WB.i)(tt.target) && tt.preventDefault();
          var Bt
        };
        window.addEventListener("keydown", Bt, !0);
        const kt = (0, iB.p)(rt);
        return () => {
          window.removeEventListener("keydown", Bt, !0), kt()
        }
      }), [tt, rt])
    }

    function KB(tt) {
      const {
        left: rt,
        top: Bt,
        width: kt,
        height: St
      } = tt.getBoundingClientRect();
      return {
        left: rt,
        top: Bt,
        width: kt,
        height: St
      }
    }

    function ZB(tt) {
      var rt, Bt;
      const kt = KB(tt.querySelector(".CodeEditorCentreRow")),
        St = {
          main: KB(tt),
          centre: KB(tt.querySelector(".CodeEditorCentre")),
          code: kt,
          codeWidth: kt.width - (null !== (rt = null === (Bt = tt.querySelector(".CodeEditorCentreRow > .CodeEditorFileTree")) || void 0 === Bt ? void 0 : Bt.getBoundingClientRect().width) && void 0 !== rt ? rt : 0),
          docks: {},
          groups: {}
        };
      for (const Nt of tt.querySelectorAll("[data-dock]")) St.docks[Nt.dataset.dock] = KB(Nt);
      for (const Nt of tt.querySelectorAll("[data-group-front]")) St.groups[Nt.dataset.groupFront] = KB(Nt);
      return St
    }

    function XB(tt, rt, Bt) {
      const [St, Nt] = (0, kt.useState)(null), gt = (0, kt.useRef)({
        layout: tt,
        shown: rt,
        onDrop: Bt
      });
      gt.current = {
        layout: tt,
        shown: rt,
        onDrop: Bt
      };
      const Lt = (0, kt.useRef)(null),
        Yt = (0, kt.useRef)(!1);
      fB(null !== St, (0, kt.useCallback)((() => {
        var tt;
        null === (tt = Lt.current) || void 0 === tt || tt.call(Lt)
      }), []));
      const Dt = (0, kt.useCallback)(((tt, rt) => {
        if (0 !== rt.button || Lt.current) return;
        rt.preventDefault();
        const Bt = rt.currentTarget,
          kt = Bt.closest(".CodeEditorMainArea"),
          {
            pointerId: St,
            clientX: Dt,
            clientY: dt
          } = rt;
        let xt = null;
        Yt.current = !1;
        const nt = rt => {
            if (rt.pointerId === St) {
              if (!xt) {
                if (Math.hypot(rt.clientX - Dt, rt.clientY - dt) < 6) return;
                const {
                  layout: Bt,
                  shown: St
                } = gt.current, Nt = ZB(kt);
                xt = {
                  id: tt,
                  x: 0,
                  y: 0,
                  main: Nt.main,
                  code: Nt.code,
                  guides: dB(Bt, St, tt, Nt),
                  target: null
                }, Yt.current = !0
              }
              rt.preventDefault(), xt = {
                ...xt,
                x: rt.clientX,
                y: rt.clientY,
                target: xB(xt.guides, rt.clientX, rt.clientY)
              }, Nt(xt)
            }
          },
          Ut = rt => {
            if (rt.pointerId !== St) return;
            const Bt = xt && xB(xt.guides, rt.clientX, rt.clientY);
            Wt(), it(), Bt && gt.current.onDrop(tt, Bt.place, Bt.keepsCodeRoom)
          },
          Mt = tt => {
            tt.pointerId === St && ft()
          },
          it = () => {
            setTimeout((() => {
              Yt.current = !1
            }))
          },
          Wt = () => {
            Lt.current = null, window.removeEventListener("pointermove", nt), window.removeEventListener("pointerup", Ut), window.removeEventListener("lostpointercapture", Mt), Bt.isConnected && Bt.hasPointerCapture(St) && Bt.releasePointerCapture(St), Nt(null)
          },
          ft = () => {
            Wt(), Yt.current && window.addEventListener("pointerup", it, {
              once: !0
            })
          };
        Lt.current = ft, Bt.setPointerCapture(St), window.addEventListener("pointermove", nt), window.addEventListener("pointerup", Ut), window.addEventListener("lostpointercapture", Mt)
      }), []);
      return {
        drag: St,
        press: Dt,
        consumeClick: (0, kt.useCallback)((() => Yt.current), [])
      }
    }

    function QB() {
      const tt = (0, mr.n)(yr.g),
        [rt, Bt] = (0, Pr.u)(Hr),
        kt = tt ? Vr : rt,
        St = er(kt, Vr) ? null : () => {
          Bt(Vr)
        };
      return {
        narrow: tt,
        layout: kt,
        setLayout: Bt,
        reset: St
      }
    }

    function wB(tt) {
      const {
        layout: rt
      } = QB();
      return function(tt, rt) {
        const Bt = or(tt, rt);
        return sr.flatMap((tt => Bt[tt].map((tt => tt.active))))
      }(rt, tt)
    }

    function hB(tt) {
      let {
        panels: rt,
        worldExpanded: Bt,
        children: St
      } = tt;
      const {
        t: Nt
      } = (0, wt.B)(), {
        narrow: gt,
        layout: Lt,
        setLayout: Yt
      } = QB(), Dt = !gt && !Bt, dt = Fr.filter((tt => !1 !== rt[tt])), xt = tt => rt[tt], [nt] = (0, kt.useState)((() => new Map)), Ut = (0, kt.useRef)(Lt), Mt = (0, kt.useRef)(null);
      er(Ut.current, Lt) || (Mt.current ??= function(tt) {
        const rt = [],
          Bt = document.activeElement;
        let kt = null;
        for (const St of tt) {
          for (const tt of St.querySelectorAll("*")) 0 === tt.scrollTop && 0 === tt.scrollLeft || rt.push([tt, tt.scrollTop, tt.scrollLeft]);
          Bt instanceof HTMLElement && St.contains(Bt) && (kt = () => Bt)
        }
        return () => {
          var tt, Bt;
          for (const [kt, St, Nt] of rt) kt.scrollTop = St, kt.scrollLeft = Nt;
          null === (tt = kt) || void 0 === tt || null === (Bt = tt()) || void 0 === Bt || Bt.focus({
            preventScroll: !0
          })
        }
      }(nt.values())), (0, kt.useLayoutEffect)((() => {
        var tt;
        Ut.current = Lt, null === (tt = Mt.current) || void 0 === tt || tt.call(Mt), Mt.current = null
      }), [Lt]);
      const [it, Wt] = (0, kt.useState)(null);
      (0, kt.useEffect)((() => {
        if (!it) return;
        const tt = setTimeout((() => {
          Wt(null)
        }), 5e3);
        return () => {
          clearTimeout(tt)
        }
      }), [it]);
      const ft = (0, kt.useCallback)(((tt, rt) => {
          Wt({
            front: tt,
            content: Nt("codeEditorPanels:joinedForCode", {
              panel: Nt(pr[tt]),
              group: Nt(pr[rt])
            })
          })
        }), [Nt]),
        Kt = (0, kt.useCallback)(((tt, rt, Bt) => {
          Yt(zr(Hr.get(), tt, rt)), Bt && "join" in rt && ft(tt, rt.join)
        }), [Yt, ft]),
        {
          drag: Zt,
          press: Xt,
          consumeClick: ht
        } = XB(Lt, dt, Kt),
        Ot = (0, kt.useRef)(null);
      Ot.current = (tt, rt) => {
        const Bt = rt.target;
        Dt && Bt.closest("[data-panel-drag]") && !Bt.closest("button, a, input, textarea, select, label, [role='button'], [data-pad-focusable]") && Xt(tt, rt)
      };
      const jt = tt => {
          let rt = nt.get(tt);
          return rt || (rt = document.createElement("div"), rt.className = "CodeEditorPanelHost", rt.addEventListener("pointerdown", (rt => {
            Ot.current(tt, rt)
          })), nt.set(tt, rt)), rt
        },
        Pt = (tt, rt) => {
          const Bt = function(tt, rt, Bt, kt) {
            const St = ur(tt, Bt),
              Nt = or(tt, rt)[St],
              gt = kt.groups[Bt];
            if (!Nt.some((tt => 1 === tt.ids.length && tt.ids[0] === Bt)) || !gt) return null;
            const Lt = Tr(St);
            return (Nt.length > 1 ? (Lt ? gt.height : gt.width) < 160 : Lt ? kt.codeWidth < 280 : kt.code.height < 160) ? DB(Object.keys(kt.groups).filter((tt => tt !== Bt)), gt, kt) : null
          }(rt, dt, tt, ZB(jt(tt).closest(".CodeEditorMainArea")));
          return Bt ? (ft(tt, Bt), zr(rt, tt, {
            join: Bt
          })) : rt
        },
        ct = (0, kt.useRef)(null),
        bt = dt.join();
      (0, kt.useLayoutEffect)((() => {
        const tt = ct.current;
        ct.current = dt;
        const rt = dt.filter((rt => tt && !tt.includes(rt)));
        if (gt || 0 === rt.length) return;
        const Bt = Hr.get(),
          kt = rt.reduce(lr, Bt),
          St = 1 === rt.length ? Pt(rt[0], kt) : kt;
        er(St, Bt) || Yt(St)
      }), [bt, gt]);
      const mt = Object.fromEntries(dt.map((tt => [tt, xt(tt).close]))),
        yt = or(Lt, dt),
        Ft = tt => Jr(Lt, tt.ids[0]).ids[0],
        pt = function(tt) {
          const rt = rt => tt[rt].flatMap((tt => tt.ids)),
            Bt = tt => {
              const Bt = rt(tt);
              return Bt.length > 0 ? Gr.find((tt => {
                let [rt] = tt;
                return Bt.includes(rt)
              }))[1] : "0px"
            },
            kt = rt("left").some((tt => "chat" !== tt));
          return {
            left: Bt("left"),
            right: kt ? `min(${Bt("right")}, calc(70% - ${Bt("left")}))` : Bt("right"),
            top: Er(rt("top")),
            bottom: Er(rt("bottom"))
          }
        }(yt),
        st = tt => yt[tt].length > 0 && (0, Ct.jsx)(rB, {
          dock: tt,
          groups: yt[tt],
          groupKey: Ft,
          size: pt[tt],
          hostFor: jt,
          closers: mt,
          worldExpanded: Bt,
          movable: Dt,
          onPress: Xt,
          consumeClick: ht,
          activate: vr,
          hint: it
        });
      return (0, Ct.jsxs)(Ct.Fragment, {
        children: [st("left"), (0, Ct.jsxs)("div", {
          className: Qt()("CodeEditorCentre", {
            HoldsWorld: [...yt.top, ...yt.bottom].some((tt => tt.ids.includes("worldView")))
          }),
          children: [st("top"), (0, Ct.jsx)("div", {
            className: "CodeEditorCentreRow",
            children: St
          }), st("bottom")]
        }), st("right"), Zt && (0, Ct.jsx)(UB, {
          drag: Zt
        }), dt.map((tt => (0, br.createPortal)(xt(tt).content, jt(tt), tt)))]
      })
    }

    function OB(tt) {
      let {
        label: rt,
        hint: Bt
      } = tt;
      return (0, Ct.jsxs)("span", {
        className: "CodeEditorOptionText",
        children: [(0, Ct.jsx)("span", {
          children: rt
        }), (0, Ct.jsx)("span", {
          className: "CodeEditorOptionHint",
          children: Bt
        })]
      })
    }

    function jB(tt) {
      let {
        label: rt,
        hint: Bt,
        checked: kt,
        onChange: St
      } = tt;
      return (0, Ct.jsxs)("label", {
        className: "CodeEditorMoreOptionsRow CodeEditorOptionSwitch",
        children: [(0, Ct.jsx)(OB, {
          label: rt,
          hint: Bt
        }), (0, Ct.jsx)(hr.e, {
          checked: kt,
          onChange: tt => {
            St(tt.target.checked)
          }
        })]
      })
    }

    function PB(tt) {
      let {
        setting: rt,
        label: Bt,
        hint: kt
      } = tt;
      const [St, Nt] = (0, Pr.u)(rt);
      return (0, Ct.jsx)(jB, {
        label: Bt,
        hint: kt,
        checked: St,
        onChange: Nt
      })
    }

    function cB() {
      const {
        t: tt
      } = (0, wt.B)(), rt = (0, wr.e)(), Bt = (0, wr.g)();
      return rt ? (0, Ct.jsx)(Ct.Fragment, {
        children: ["logs", "errors"].map((kt => {
          var St;
          const Nt = Xr.q[kt],
            gt = rt.state.rules.find((tt => tt.key === Nt));
          return gt ? (0, Ct.jsx)(jB, {
            label: tt("logs" === kt ? "codeEditorConsole:logsInChat" : "codeEditorConsole:errorsInChat"),
            hint: tt("codeEditorConsole:inChatHint"),
            checked: null !== (St = Bt.get(Nt)) && void 0 !== St ? St : !0 === gt.value,
            onChange: tt => {
              Bt.hold(Nt, tt, rt.send({
                type: "setRule",
                key: Nt,
                value: tt
              }, `rule:${Nt}`))
            }
          }, Nt) : null
        }))
      }) : null
    }

    function bB() {
      const {
        t: tt
      } = (0, wt.B)(), {
        reset: rt
      } = QB();
      return rt ? (0, Ct.jsxs)("div", {
        className: "CodeEditorMoreOptionsRow",
        children: [(0, Ct.jsx)(OB, {
          label: tt("codeEditorPanels:panelLayout"),
          hint: tt("codeEditorPanels:panelLayoutHint")
        }), (0, Ct.jsx)(Wt.j, {
          className: "CodeEditorButton",
          onClick: rt,
          children: tt("codeEditorPanels:resetLayout")
        })]
      }) : null
    }

    function mB(tt) {
      let {
        engine: rt,
        onSetEngine: Bt,
        aiHints: kt,
        isWorldCode: St,
        variation: Nt
      } = tt;
      const {
        t: gt
      } = (0, wt.B)(), [Lt] = (0, Pr.u)(Pr.i), {
        answer: Yt,
        hasPlayer: Dt
      } = (0, jr.g)(Or.e);
      return (0, Ct.jsxs)("div", {
        className: "CodeEditorMoreOptions",
        children: [(0, Ct.jsx)(rr.e, {
          children: gt("codeEditor:moreOptions")
        }), rt && (0, Ct.jsx)(jB, {
          label: gt("codeEditorEngine:toggle"),
          hint: gt("codeEditorEngine:toggleHint"),
          checked: "ses" === rt,
          onChange: tt => {
            Bt(tt ? "ses" : "quickjs")
          }
        }), kt && (0, Ct.jsx)(jB, {
          label: gt("codeEditorAiHints:toggle"),
          hint: gt("codeEditorAiHints:toggleHint"),
          checked: kt.shown,
          onChange: kt.setShown
        }), kt && Dt && (0, Ct.jsx)(jB, {
          label: gt("aiHelperSafetyCheck:toggle"),
          hint: gt("aiHelperSafetyCheck:toggleHint"),
          checked: !0 === Yt,
          onChange: cr.g
        }), kt && Pr.i.canChange && (0, Ct.jsx)(jB, {
          label: gt("codeEditorAiKeySafetyCheck:toggle"),
          hint: gt("codeEditorAiKeySafetyCheck:toggleHint"),
          checked: Lt,
          onChange: cr.d
        }), (0, Ct.jsx)(PB, {
          setting: Pr.o,
          label: gt("codeEditorConsole:errorNotes"),
          hint: gt("codeEditorConsole:errorNotesHint")
        }), (0, Ct.jsx)(PB, {
          setting: Pr.r,
          label: gt("codeEditorConsole:logNotes"),
          hint: gt("codeEditorConsole:logNotesHint")
        }), St && (0, Ct.jsx)(PB, {
          setting: Pr.s,
          label: gt("codeEditorWhatRan:toggle"),
          hint: gt("codeEditorWhatRan:toggleHint")
        }), (0, Ct.jsx)(cB, {}), (0, Ct.jsx)(bB, {}), Nt && (0, Ct.jsxs)("div", {
          className: "CodeEditorMoreOptionsRow",
          children: [(0, Ct.jsx)(Qr.g, {
            label: "codeEditor:variationLabel",
            children: (0, Ct.jsx)(nr.e, {
              className: "CodeEditorVariationInput",
              maxLength: 32,
              defaultValue: Nt.name,
              onValueChange: Nt.setName,
              onEnter: Nt.reload
            })
          }), (0, Ct.jsx)(Wt.D, {
            className: "CodeEditorButton",
            onClick: Nt.reload,
            children: gt("codeEditor:reloadAsVariation")
          })]
        })]
      })
    }
    var yB = Bt(1787),
      FB = Bt(39121),
      pB = Bt(39123);

    function aB(tt) {
      let {
        close: rt
      } = tt;
      const {
        t: Bt
      } = (0, wt.B)(), kt = [{
        name: Bt("codeEditor:welcomeTutorial"),
        tutorial: "welcome"
      }, {
        name: Bt("codeEditor:docsOverviewTutorial"),
        tutorial: "docsOverview"
      }, {
        name: Bt("codeEditorAiTutorial:tutorialName"),
        tutorial: "aiHelperOverview"
      }];
      return (0, Ct.jsxs)("div", {
        className: "PromptGenericPopup CodeEditorTutorialsPopup",
        children: [(0, Ct.jsx)(rr.e, {
          children: Bt("codeEditor:tutorialsTitle")
        }), (0, Ct.jsx)("div", {
          className: "CodeEditorTutorialsList",
          children: kt.map((tt => (0, Ct.jsx)(Wt.g, {
            className: "CodeEditorTutorialsListButton",
            onClick: () => {
              rt(), (0, pB.C)(tt.tutorial)
            },
            children: tt.name
          }, tt.tutorial)))
        })]
      })
    }
    var sB = Bt(31);

    function CB() {
      const {
        t: tt
      } = (0, wt.B)();
      return (0, Ct.jsxs)("div", {
        className: "WinterGameJamDescription",
        children: [(0, Ct.jsx)("p", {
          children: tt("winterGameJam:enter")
        }), (0, Ct.jsx)("p", {
          children: tt("winterGameJam:prize")
        })]
      })
    }
    const VB = "winterGameJamPopupShown",
      TB = ["welcome", "docsOverview", "aiHelperOverview"];

    function uB(tt) {
      let {
        onExport: rt
      } = tt;
      const {
        t: Bt
      } = (0, wt.B)(), St = (0, kt.useRef)(null), Nt = (0, kt.useRef)(rt);
      Nt.current = rt;
      const gt = () => {
        sB.i.setItem(VB, !0), St.current = function(tt) {
          let {
            onPublish: rt
          } = tt;
          return pt.NotificationProvider.showCustomPopup({
            body: tt => (0, Ct.jsx)(Ft.k, {
              className: "WinterGameJamPopup",
              title: "winterGameJam:title",
              subtitle: (0, Ct.jsx)(CB, {}),
              confirm: {
                text: "winterGameJam:publish",
                onClick: () => {
                  tt(), rt()
                }
              }
            }),
            unlockPointerKey: "winterGameJam",
            middleScreenPopupContainerClassName: lt.b
          })
        }({
          onPublish: () => {
            Nt.current("Holiday")
          }
        })
      };
      return (0, kt.useEffect)((() => {
        const tt = () => {
          !0 === sB.i.getItem(VB) || TB.some((tt => null !== (0, pB.j)(tt))) || pt.NotificationProvider.hasPopup() || gt()
        };
        let rt = setTimeout(tt, 0);
        const Bt = () => {
            clearTimeout(rt), rt = setTimeout(tt, 0)
          },
          kt = (0, pB.F)(Bt),
          Nt = pt.NotificationProvider.subscribePopupChanges(Bt);
        return () => {
          var tt;
          clearTimeout(rt), kt(), Nt(), null === (tt = St.current) || void 0 === tt || tt.tearDownNotification()
        }
      }), []), (0, Ct.jsxs)(Wt.g, {
        className: "CodeEditorButton WinterGameJamButton",
        ariaLabel: Bt("winterGameJam:button"),
        onClick: gt,
        children: [(0, Ct.jsx)(yt.b, {
          name: "snowflake"
        }), (0, Ct.jsx)("span", {
          className: "WinterGameJamButtonLabel",
          children: Bt("winterGameJam:button")
        })]
      })
    }
    var JB = Bt(811),
      AB = Bt(2532),
      qB = Bt(42369),
      zB = Bt(5798);
    const lB = (0, kt.forwardRef)((function(tt, rt) {
      let {
        value: Bt,
        onChange: kt,
        onSubmit: St,
        placeholder: Nt,
        maxLength: gt,
        rows: Lt = 2,
        allowNewLines: Yt = !1,
        onKeyDown: Dt,
        before: dt
      } = tt;
      const {
        t: xt
      } = (0, wt.B)(), nt = "" !== Bt.trim(), Ut = () => {
        nt && St()
      };
      return (0, Ct.jsxs)("div", {
        className: "PanelPromptInputRow",
        children: [dt, (0, Ct.jsx)("textarea", {
          ref: rt,
          className: "PanelPromptInput",
          value: Bt,
          maxLength: gt,
          rows: Lt,
          placeholder: Nt,
          spellCheck: !1,
          autoComplete: "off",
          onChange: tt => {
            kt(Yt ? tt.target.value : tt.target.value.replace(/\r?\n/g, " "))
          },
          onKeyDown: tt => {
            tt.nativeEvent.isComposing || 229 === tt.nativeEvent.keyCode ? tt.stopPropagation() : "Escape" !== tt.key && (tt.stopPropagation(), null === Dt || void 0 === Dt || Dt(tt), tt.defaultPrevented || "Enter" !== tt.key || Yt && tt.shiftKey || (tt.preventDefault(), Ut()))
          }
        }), (0, Ct.jsx)(Wt.g, {
          className: "PanelPromptSend",
          disabled: !nt,
          onClick: Ut,
          ariaLabel: xt("codeEditorPanels:send"),
          children: (0, Ct.jsx)(yt.b, {
            name: "arrow-up"
          })
        })]
      })
    }));

    function oB(tt) {
      let {
        inputRef: rt
      } = tt;
      const {
        t: Bt
      } = (0, wt.B)(), {
        messages: St,
        reportedPlayers: Nt,
        channel: gt
      } = (0, zB.m)(), [Lt, Yt] = (0, kt.useState)(""), Dt = (0, kt.useRef)({
        stepsBack: 0,
        text: ""
      });
      return (0, Ct.jsxs)("div", {
        className: "CodeEditorChatPanel",
        "data-replay-redact": !0,
        children: [(0, Ct.jsx)("div", {
          className: "CodeEditorChatHeader",
          "data-panel-drag": !0,
          children: (0, Ct.jsx)("span", {
            className: "CodeEditorChatTitle",
            children: Bt("codeEditorChat:title")
          })
        }), 0 === St.length ? (0, Ct.jsx)("div", {
          className: "CodeEditorChatEmpty",
          children: Bt("codeEditorChat:empty")
        }) : (0, Ct.jsx)("div", {
          className: "ChatMessages CodeEditorChatMessages",
          children: (0, Ct.jsx)(qB.e, {
            messages: St,
            reportedPlayers: Nt
          })
        }), (0, Ct.jsx)(lB, {
          ref: rt,
          value: Lt,
          onChange: Yt,
          onSubmit: () => {
            (0, zB.l)(Lt), Yt(""), Dt.current = {
              stepsBack: 0,
              text: ""
            }
          },
          maxLength: mt.Dc,
          rows: 1,
          placeholder: gt ? Bt("touchOnly" === (0, JB.b)() ? "codeEditorChat:channelPlaceholderTouch" : "codeEditorChat:channelPlaceholder", {
            channel: gt.channelName
          }) : Bt("codeEditorChat:placeholder"),
          before: gt && (0, Ct.jsx)("button", {
            type: "button",
            className: "CodeEditorChatChannel",
            style: {
              backgroundColor: gt.elementBgColor
            },
            onClick: () => {
              zB.e.selectNextChannel(), rt.current.focus()
            },
            children: (0, Ct.jsx)(AB.c, {
              text: gt.elementContent
            })
          }),
          onKeyDown: tt => {
            const rt = Lt === Dt.current.text;
            if ("ArrowUp" !== tt.key && "ArrowDown" !== tt.key || !rt && "" !== Lt) "Tab" === tt.key && !tt.shiftKey && gt && (tt.preventDefault(), zB.e.selectNextChannel());
            else {
              tt.preventDefault();
              const Bt = rt ? Dt.current.stepsBack : 0;
              Dt.current = (0, zB.j)(Bt + ("ArrowUp" === tt.key ? 1 : -1)), Yt(Dt.current.text)
            }
          }
        })]
      })
    }
    var eB = Bt(13),
      HB = Bt(2534),
      vB = Bt(1590);
    class IB {
      constructor(tt, rt, Bt) {
        this.measure = tt, this.apply = rt, this.now = Bt, this.last = null, this.resizedAt = -1 / 0, this.resizing = !1, this.stretchedAt = null
      }
      get rect() {
        var tt, rt;
        return null !== (tt = null === (rt = this.last) || void 0 === rt ? void 0 : rt.rect) && void 0 !== tt ? tt : null
      }
      sync() {
        const tt = function(tt) {
          const rt = Math.round(tt.left),
            Bt = Math.round(tt.top);
          return {
            left: rt,
            top: Bt,
            width: Math.round(tt.right) - rt,
            height: Math.round(tt.bottom) - Bt
          }
        }(this.measure());
        if (tt.width <= 0 || tt.height <= 0) return;
        const rt = this.now(),
          Bt = this.last;
        let kt = {
          width: tt.width,
          height: tt.height
        };
        null === Bt || tt.width === Bt.rect.width && tt.height === Bt.rect.height || (this.resizing = rt - this.resizedAt < 100, this.resizedAt = rt);
        const St = null !== Bt && this.resizing && rt - this.resizedAt < 100 && (tt.width !== Bt.bufferSize.width || tt.height !== Bt.bufferSize.height);
        St && (this.stretchedAt ??= rt), St && rt - this.stretchedAt < 250 ? kt = Bt.bufferSize : this.stretchedAt = null;
        const Nt = {
          rect: tt,
          bufferSize: kt
        };
        var gt, Lt;
        null !== Bt && (Lt = Nt, (gt = Bt).rect.left === Lt.rect.left && gt.rect.top === Lt.rect.top && gt.rect.width === Lt.rect.width && gt.rect.height === Lt.rect.height && gt.bufferSize.width === Lt.bufferSize.width && gt.bufferSize.height === Lt.bufferSize.height) || (this.last = Nt, this.apply(Nt))
      }
      stop() {
        null !== this.last && (this.last = null, this.apply(null))
      }
    }

    function GB(tt) {
      const {
        style: rt
      } = document.documentElement;
      for (const [Bt, kt] of [
          ["--worldViewLeft", null === tt || void 0 === tt ? void 0 : tt.left],
          ["--worldViewTop", null === tt || void 0 === tt ? void 0 : tt.top],
          ["--worldViewWidth", null === tt || void 0 === tt ? void 0 : tt.width],
          ["--worldViewHeight", null === tt || void 0 === tt ? void 0 : tt.height]
        ]) void 0 === kt ? rt.removeProperty(Bt) : rt.setProperty(Bt, `${kt}px`)
    }
    var RB = Bt(1582);

    function EB(tt) {
      return (0, RB.v)().some((rt => rt !== tt))
    }

    function tk(tt, rt) {
      return tt.map((tt => rt ? String(tt) : tt.toFixed(1))).join(", ")
    }

    function rk(tt) {
      let {
        freeCamera: rt,
        picking: Bt,
        hovered: St
      } = tt;
      const {
        t: Nt
      } = (0, wt.B)(), gt = (0, kt.useRef)(null), Yt = (0, kt.useRef)(null);
      return (0, kt.useEffect)((() => {
        const tt = (tt, rt) => {
            tt.textContent !== rt && (tt.textContent = rt)
          },
          Bt = () => {
            const Bt = rt ? Lt.gameBridge.lookup("freeCameraPos", null) : null;
            tt(gt.current, tk(null !== Bt && void 0 !== Bt ? Bt : Lt.gameBridge.lookup("localPos", null), !1));
            const kt = Lt.gameBridge.lookup("targetedBlockPos", null);
            tt(Yt.current, kt ? tk(kt, !0) : "-")
          };
        return Bt(), (0, vB.kb)(Bt)
      }), [rt]), (0, Ct.jsxs)("div", {
        className: "WorldPanelCoordinates",
        children: [(0, Ct.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: Nt(rt ? "codeEditorWorld:camera" : "codeEditorWorld:position")
        }), (0, Ct.jsx)("span", {
          ref: gt
        }), (0, Ct.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: Nt("codeEditorWorld:lookingAt")
        }), (0, Ct.jsx)("span", {
          ref: Yt,
          hidden: Bt
        }), Bt && (0, Ct.jsxs)(Ct.Fragment, {
          children: [(0, Ct.jsx)("span", {
            children: St ? tk(St.pos, !0) : "-"
          }), St && (0, Ct.jsx)("span", {
            className: "WorldPanelCoordsName",
            children: St.name
          })]
        })]
      })
    }
    var Bk = Bt(42665),
      kk = Bt(1929);

    function Sk(tt) {
      const rt = tt.currentTarget.getBoundingClientRect();
      return {
        x: (tt.clientX - rt.left) / rt.width,
        y: (tt.clientY - rt.top) / rt.height
      }
    }

    function Nk(tt) {
      const [rt, Bt] = (0, kt.useState)(!1), [St, Nt] = (0, kt.useState)(null), gt = (0, kt.useRef)(null);
      (0, kt.useEffect)((() => {
        if (!rt) return;
        let tt = null,
          Bt = null,
          kt = 1 / 0;
        const St = (0, vB.fb)((rt => {
          kt += rt;
          const St = gt.current;
          if (St === Bt && kt < 100) return;
          Bt = St, kt = 0;
          const Yt = St && Lt.gameBridge.lookup("blockAtViewPoint", St);
          var Dt, dt;
          (Dt = Yt) === (dt = tt) || null !== Dt && null !== dt && Dt.name === dt.name && (0, Bk.c)(Dt.pos, dt.pos) && (0, Bk.c)(Dt.normal, dt.normal) || (tt = Yt, Nt(Yt), Lt.gameBridge.send("setBlockHighlight", Yt))
        }));
        return () => {
          St(), null !== tt && Lt.gameBridge.send("setBlockHighlight", null), Nt(null)
        }
      }), [rt]);
      const Yt = (0, kt.useCallback)((() => {
        Bt(!1)
      }), []);
      fB(rt, Yt);
      const Dt = kt => {
          if (!rt) return;
          const St = Lt.gameBridge.lookup("blockAtViewPoint", Sk(kt));
          null !== St && (Bt(!1), tt(St.pos))
        },
        dt = rt ? (0, kk.e)(Dt, "pointerup") : null,
        xt = {
          onPointerDown: tt => {
            null === dt || void 0 === dt || dt.onPointerDown(tt)
          },
          onPointerMove: tt => {
            gt.current = Sk(tt)
          },
          onPointerLeave: () => {
            gt.current = null
          },
          onPointerUp: null === dt || void 0 === dt ? void 0 : dt.onPointerUp,
          onClick: tt => {
            "pointerType" in tt.nativeEvent && "touch" === tt.nativeEvent.pointerType || Dt(tt)
          }
        };
      return {
        picking: rt,
        setPicking: Bt,
        hovered: St,
        slotHandlers: xt
      }
    }

    function gk(tt) {
      Lt.gameBridge.send("setFreeCameraMovesFly", tt)
    }

    function Lk(tt) {
      let {
        shown: rt,
        inView: Bt,
        setShown: gt,
        canInsertCode: Lt,
        unlock: Yt
      } = tt;
      const {
        t: Dt
      } = (0, wt.B)(), {
        isTouchScreen: xt
      } = (0, eB.j)(["isTouchScreen"]), nt = (0, kt.useRef)(null), Ut = (0, kt.useCallback)((() => {
        var tt;
        null === (tt = nt.current.closest(".CodeEditorBg").querySelector(".cm-content")) || void 0 === tt || tt.focus()
      }), []), {
        control: Mt,
        take: ft,
        release: Kt,
        blocked: Zt
      } = function(tt, rt) {
        const [Bt, St] = (0, kt.useState)("none"), gt = (0, kt.useRef)("none"), [Lt, Yt] = (0, kt.useState)(!1), Dt = tt => {
          gt.current = tt, St(tt)
        }, dt = (0, kt.useCallback)((() => {
          const Bt = gt.current;
          "none" !== Bt && (Dt("none"), (0, RB.A)(rt.request), "mouse" === Bt && tt())
        }), [tt, rt]), xt = (0, kt.useCallback)((tt => {
          EB(rt.request) ? Yt(!0) : (Dt("mouse" === tt && "touchOnly" !== (0, JB.b)() ? "mouse" : "touch"), (0, RB.z)(rt.request))
        }), [rt]);
        return (0, Nt.e)("pointerLockUpdate", (tt => {
          tt && "touch" === gt.current && "touchOnly" !== (0, JB.b)() ? Dt("mouse") : tt || "mouse" !== gt.current || dt()
        })), (0, kt.useEffect)((() => {
          if (!Lt) return;
          const tt = () => {
            EB(rt.request) || Yt(!1)
          };
          return tt(), (0, RB.q)(tt)
        }), [Lt, rt]), fB("none" !== Bt, dt), (0, kt.useEffect)((() => {
          if ("none" === Bt) return;
          const tt = tt => {
            (0, WB.i)(tt.target) && dt()
          };
          return document.addEventListener("focusin", tt), () => {
            document.removeEventListener("focusin", tt)
          }
        }), [Bt, dt]), (0, kt.useEffect)((() => (document.addEventListener("pointerlockerror", dt), () => {
          document.removeEventListener("pointerlockerror", dt)
        })), [dt]), (0, kt.useEffect)((() => () => {
          "none" !== gt.current && rt.wanted() && (0, RB.A)(rt.request)
        }), [rt]), {
          control: Bt,
          take: xt,
          release: dt,
          blocked: Lt
        }
      }(Ut, Yt), Xt = (0, mr.n)(yr.g);
      (0, kt.useEffect)((() => {
        "touch" !== Mt || "shown" !== rt || Xt ? "none" === Mt && "expanded" === rt && gt("shown") : gt("expanded")
      }), [Mt, Xt]),
      function(tt, rt, Bt) {
        const St = (0, kt.useRef)(rt);
        St.current = rt;
        const Nt = (0, kt.useRef)(null);
        (0, kt.useLayoutEffect)((() => {
          if (!Bt) return;
          const rt = new IB((() => tt.current.getBoundingClientRect()), (tt => {
            var rt;
            "none" !== St.current && GB(null !== (rt = null === tt || void 0 === tt ? void 0 : tt.rect) && void 0 !== rt ? rt : null), (0, vB.rb)().setGameView(tt)
          }), (() => performance.now()));
          Nt.current = rt, rt.sync();
          const kt = (0, vB.db)((() => {
            rt.sync()
          }));
          return () => {
            kt(), eB.e.set({
              worldPanelHud: null
            }), rt.stop(), Nt.current = null
          }
        }), [tt, Bt]), (0, kt.useLayoutEffect)((() => {
          const tt = Nt.current;
          tt && (tt.sync(), GB("none" === rt ? null : tt.rect), eB.e.set({
            worldPanelHud: rt
          }))
        }), [rt, Bt])
      }(nt, "touch" === Mt ? "touchControls" : "none", Bt), (0, kt.useEffect)((() => {
        Bt || Kt()
      }), [Bt, Kt]);
      const {
        picking: ht,
        setPicking: Ot,
        hovered: jt,
        slotHandlers: {
          onPointerDown: Pt,
          ...ct
        }
      } = Nk((tt => {
        St.g.Fx("CodeEditorInsertText", {
          text: `[${tt.join(", ")}]`,
          focus: !xt
        }), (0, yr.g)() && gt("hidden")
      })), bt = function() {
        const {
          allowed: tt,
          movesFly: rt
        } = (0, dt.h)("freeCamera"), Bt = (0, kt.useRef)(rt), St = (0, kt.useRef)(rt);
        return St.current !== rt && (St.current = rt, Bt.current = rt), (0, kt.useEffect)((() => () => {
          Bt.current && gk(!1)
        }), []), {
          allowed: tt,
          on: rt,
          toggle: () => {
            Bt.current = !rt, gk(!rt)
          }
        }
      }(), mt = (0, it.n)("hideCoordinates"), Ft = (0, dt.h)("localPlayerAlive"), pt = !Ft || Zt;
      (0, kt.useEffect)((() => {
        Ft || Kt()
      }), [Ft, Kt]), (0, kt.useEffect)((() => {
        !pt && Lt && Bt || Ot(!1)
      }), [pt, Lt, Bt, Ot]);
      const st = bt.on ? Wt.l : Wt.g,
        Vt = ht ? Wt.l : Wt.g;
      return (0, Ct.jsxs)("div", {
        className: "WorldPanel",
        children: [(0, Ct.jsxs)("div", {
          className: "WorldPanelHeader",
          "data-panel-drag": !0,
          children: [(0, Ct.jsx)("span", {
            className: "WorldPanelTitle",
            children: Dt("codeEditorWorld:title")
          }), "touch" === Mt && !Xt && (0, Ct.jsx)(Wt.g, {
            className: "WorldPanelButton",
            onClick: Kt,
            children: Dt("codeEditorWorld:backToCode")
          }), !pt && bt.allowed && !xt && (0, Ct.jsx)(yB.h, {
            tooltipInner: Dt("codeEditorWorld:freeCameraTooltip"),
            hoverOnly: !0,
            children: (0, Ct.jsx)(st, {
              className: "WorldPanelButton",
              ariaPressed: bt.on,
              ariaLabel: Dt("codeEditorWorld:freeCamera"),
              onClick: bt.toggle,
              children: (0, Ct.jsx)(yt.b, {
                name: "video"
              })
            })
          }), !pt && Lt && (0, Ct.jsx)(yB.h, {
            tooltipInner: Dt("codeEditorWorld:pickTooltip"),
            hoverOnly: !0,
            children: (0, Ct.jsxs)(Vt, {
              className: "WorldPanelButton",
              ariaPressed: ht,
              onClick: () => {
                Kt(), Ot(!ht)
              },
              children: [(0, Ct.jsx)(yt.b, {
                name: "crosshairs"
              }), Dt("codeEditorWorld:pick")]
            })
          })]
        }), !mt && (0, Ct.jsx)(rk, {
          freeCamera: bt.on,
          picking: ht,
          hovered: jt
        }), (0, Ct.jsxs)("div", {
          ref: nt,
          className: Qt()("WorldPanelSlot", {
            TouchControl: "touch" === Mt,
            Picking: ht
          }),
          onPointerDown: tt => {
            0 !== tt.button || pt || ht || ft(tt.pointerType), Pt(tt)
          },
          ...ct,
          children: [!pt && !ht && (0, Ct.jsx)("div", {
            className: "WorldPanelCrosshair",
            children: "+"
          }), !pt && "touch" !== Mt && (0, Ct.jsxs)("div", {
            className: "WorldPanelHint",
            children: [ht && Dt(xt ? "codeEditorWorld:tapToPick" : "codeEditorWorld:clickToPick"), !ht && "none" === Mt && !bt.on && Dt(xt ? "codeEditorWorld:tapToPlay" : "codeEditorWorld:clickToPlay"), !ht && "none" === Mt && bt.on && Dt("codeEditorWorld:clickToFly"), "mouse" === Mt && (0, Ct.jsxs)(Ct.Fragment, {
              children: [(0, Ct.jsx)(HB.c, {
                noaAction: "OpenLobbyLeaderboard"
              }), Dt("codeEditorWorld:backToCode")]
            })]
          }), pt && (0, Ct.jsxs)("div", {
            className: "WorldPanelWaiting",
            children: [(0, Ct.jsx)("span", {
              children: Dt(Ft ? "codeEditorWorld:gameWaiting" : "codeEditorWorld:died")
            }), (0, Ct.jsx)(Wt.g, {
              onClick: iB.f,
              children: Dt("codeEditorWorld:toGame")
            })]
          })]
        })]
      })
    }
    var Yk = Bt(5200),
      Dk = Bt(4957),
      dk = Bt(42667),
      xk = Bt(42669);

    function nk(tt) {
      return "notStarted" === tt.verdict || "failed" === tt.verdict || "notRun" === tt.verdict
    }

    function Uk(tt, rt) {
      return "pending" === rt.verdict ? tt("codeEditorConsole:blockRunPending", {
        n: rt.id
      }) : "failed" === rt.verdict ? tt("codeEditorConsole:blockRunFailed", {
        n: rt.id
      }) : "notRun" === rt.verdict ? void 0 === rt.reason ? tt("codeEditorConsole:blockRunNotRun", {
        n: rt.id
      }) : tt("codeEditorConsole:blockRunNotRunBecause", {
        n: rt.id,
        reason: rt.reason
      }) : tt("codeEditorConsole:blockRunRan", {
        n: rt.id
      })
    }

    function Mk(tt, rt) {
      return "pending" === rt.verdict ? tt("codeEditorConsole:runPending", {
        n: rt.id
      }) : nk(rt) ? tt("failed" === rt.verdict ? "codeEditorConsole:runFailed" : "codeEditorConsole:runNotStarted", {
        n: rt.id
      }) : "unchanged" === rt.verdict ? tt("codeEditorConsole:runUnchanged", {
        n: rt.id
      }) : rt.callbacks.length > 0 ? tt("codeEditorConsole:runRunning", {
        n: rt.id,
        callbacks: rt.callbacks.join(", ")
      }) : tt("codeEditorConsole:runRunningNoCallbacks", {
        n: rt.id
      })
    }
    const ik = (0, kt.memo)((function(tt) {
      let {
        entry: rt,
        goToLine: Bt
      } = tt;
      const {
        t: St
      } = (0, wt.B)(), [Nt, gt] = (0, kt.useState)(!1), Lt = (0, Xr.m)(rt.kind), {
        location: Yt
      } = rt;
      return (0, Ct.jsxs)("div", {
        className: Qt()("ConsoleRow", {
          ConsoleRowError: Lt,
          ConsoleRowNotice: "notice" === rt.kind,
          ConsoleRowResult: "result" === rt.kind
        }),
        children: [(0, Ct.jsxs)("div", {
          className: "ConsoleRowMain",
          children: [void 0 !== rt.callback && (0, Ct.jsx)("span", {
            className: "ConsoleRowCallback",
            children: rt.callback
          }), (0, Ct.jsx)("span", {
            className: "ConsoleRowText",
            children: Lt ? (0, dk.b)(rt.text, void 0, void 0 === rt.callback).text : rt.text
          }), rt.count > 1 && (0, Ct.jsxs)("span", {
            className: "ConsoleRowCount",
            "aria-label": St("codeEditorConsole:repeats", {
              count: rt.count
            }),
            children: ["\xd7", rt.count]
          }), Yt && (0, Ct.jsx)("button", {
            type: "button",
            className: "ConsoleRowLine",
            "aria-label": rt.codeBlock ? St("codeEditorConsole:goToBlockLine", {
              line: Yt.line
            }) : St("codeEditorConsole:goToLine", {
              path: Yt.path,
              line: Yt.line
            }),
            onClick: () => {
              Bt(Yt)
            },
            children: rt.codeBlock ? St("codeEditorConsole:blockLine", {
              line: Yt.line
            }) : `${Yt.path}:${Yt.line}`
          }), Lt && (0, Ct.jsx)("button", {
            type: "button",
            className: "ConsoleRowDetails",
            "aria-expanded": Nt,
            onClick: () => {
              gt(!Nt)
            },
            children: St(Nt ? "codeEditorConsole:hideDetails" : "codeEditorConsole:showDetails")
          })]
        }), Nt && (0, Ct.jsx)("pre", {
          className: "ConsoleRowRaw",
          children: rt.text
        })]
      })
    }));

    function Wk(tt) {
      var rt;
      let {
        state: Bt,
        filter: St,
        codeBlock: Nt,
        goToLine: gt
      } = tt;
      const {
        t: Lt
      } = (0, wt.B)(), Yt = (0, kt.useRef)(null), Dt = (0, kt.useRef)(!0), dt = (0, kt.useRef)(0);
      (0, kt.useLayoutEffect)((() => {
        const tt = Yt.current;
        Dt.current && (tt.scrollTop = tt.scrollHeight)
      }), [Bt.entries, Bt.runs, St]), (0, kt.useEffect)((() => {
        const tt = Yt.current,
          rt = new ResizeObserver((() => {
            Dt.current && (tt.scrollTop = tt.scrollHeight)
          }));
        return rt.observe(tt), () => {
          rt.disconnect()
        }
      }), []);
      const xt = new Map;
      for (const kt of Bt.entries) {
        if (!(0, xk.c)(kt, St)) continue;
        const tt = xt.get(kt.runId);
        tt ? tt.push(kt) : xt.set(kt.runId, [kt])
      }
      const nt = tt => (0, Ct.jsx)(ik, {
        entry: tt,
        goToLine: gt
      }, tt.id);
      return (0, Ct.jsx)("div", {
        className: "ConsoleListView",
        children: (0, Ct.jsxs)("div", {
          ref: Yt,
          className: "ConsoleList",
          onScroll: tt => {
            const rt = tt.currentTarget,
              Bt = rt.scrollTop < dt.current;
            dt.current = rt.scrollTop, Dt.current = rt.scrollHeight - rt.scrollTop - rt.clientHeight < 8 || Dt.current && !Bt
          },
          children: [(null !== (rt = xt.get(0)) && void 0 !== rt ? rt : []).map(nt), Bt.runs.map((tt => {
            var rt;
            return (0, Ct.jsxs)(kt.Fragment, {
              children: [(0, Ct.jsx)("div", {
                className: Qt()("ConsoleRunDivider", {
                  ConsoleRunFailed: nk(tt)
                }),
                children: Nt ? Uk(Lt, tt) : Mk(Lt, tt)
              }), (null !== (rt = xt.get(tt.id)) && void 0 !== rt ? rt : []).map(nt)]
            }, tt.id)
          }))]
        })
      })
    }

    function fk(tt) {
      let {
        store: rt,
        codeBlock: Bt,
        run: St,
        goToLine: Nt
      } = tt;
      const {
        t: gt
      } = (0, wt.B)(), Lt = (0, Dk.c)(rt), [Yt, Dt] = (0, kt.useState)("all"), dt = 0 === Lt.entries.length && 0 === Lt.runs.length;
      return (0, Ct.jsxs)("div", {
        className: "CodeEditorConsolePanel",
        "data-replay-redact": !0,
        children: [(0, Ct.jsxs)("div", {
          className: "CodeEditorConsoleHeader",
          "data-panel-drag": !0,
          children: [(0, Ct.jsx)("span", {
            className: "CodeEditorConsoleTitle",
            children: gt("codeEditorConsole:title")
          }), St && (0, Ct.jsx)(yB.h, {
            tooltipInner: gt(Bt ? "codeEditorConsole:blockRunTooltip" : "codeEditorConsole:runTooltip"),
            hoverOnly: !0,
            children: (0, Ct.jsxs)(Wt.l, {
              className: "CodeEditorConsoleButton",
              onClick: St,
              children: [(0, Ct.jsx)(yt.b, {
                name: "play"
              }), gt("codeEditorConsole:run")]
            })
          }), (0, Ct.jsx)(yB.h, {
            tooltipInner: gt("codeEditorConsole:clearTooltip"),
            hoverOnly: !0,
            children: (0, Ct.jsx)(Wt.g, {
              className: "CodeEditorConsoleButton",
              ariaLabel: gt("codeEditorConsole:clear"),
              onClick: () => {
                rt.clear()
              },
              children: (0, Ct.jsx)(yt.b, {
                name: "trash-can"
              })
            })
          })]
        }), (0, Ct.jsx)("div", {
          className: "CodeEditorConsoleFilters",
          children: (0, Ct.jsx)(Yk.c, {
            options: [{
              value: "all",
              label: gt("codeEditorConsole:filterAll")
            }, {
              value: "errors",
              label: gt("codeEditorConsole:filterErrors")
            }, {
              value: "logs",
              label: gt("codeEditorConsole:filterLogs")
            }],
            value: Yt,
            onChange: Dt,
            ariaLabel: gt("codeEditorConsole:filterLabel"),
            keepsFocus: !0
          })
        }), dt && (0, Ct.jsx)("div", {
          className: "CodeEditorConsoleEmpty",
          children: gt(St ? Bt ? "codeEditorConsole:blockEmpty" : "codeEditorConsole:empty" : "codeEditorConsole:emptyViewOnly")
        }), !dt && (0, Ct.jsx)(Wk, {
          state: Lt,
          filter: Yt,
          codeBlock: Bt,
          goToLine: Nt
        })]
      })
    }
    var Kk = Bt(42671);

    function Zk(tt) {
      let {
        store: rt,
        codeBlock: Bt,
        run: St,
        goToLine: Nt
      } = tt;
      const [gt, Lt] = (0, Pr.u)(Pr.m), Yt = null !== rt && gt, Dt = (0, kt.useCallback)((() => {
        Lt(!0), vr("console")
      }), [Lt]), dt = (0, kt.useCallback)((() => {
        Lt(!1)
      }), [Lt]), xt = (0, kt.useCallback)((() => {
        gt ? dt() : Dt()
      }), [gt, dt, Dt]);
      (0, kt.useEffect)((() => {
        if (null !== rt) return function(tt, rt, Bt) {
          var kt, St;
          if (!rt) {
            let tt = 0;
            return Kk.f.subscribeErrors((rt => {
              let {
                mine: kt,
                runId: St
              } = rt;
              kt && St !== tt && !(0, yr.g)() && (tt = St, Bt())
            }))
          }
          let Nt = null !== (kt = null === (St = tt.getState().runs.at(-1)) || void 0 === St ? void 0 : St.id) && void 0 !== kt ? kt : 0;
          return tt.subscribe((() => {
            const rt = tt.getState().runs.at(-1);
            "failed" !== (null === rt || void 0 === rt ? void 0 : rt.verdict) || rt.id === Nt || (0, yr.g)() || (Nt = rt.id, Bt())
          }))
        }(rt, Bt, Dt)
      }), [rt, Bt, Dt]);
      const nt = (0, kt.useCallback)((tt => {
        let {
          path: rt,
          line: Bt,
          column: kt
        } = tt;
        Nt(rt, Bt, void 0 === kt ? void 0 : kt - 1)
      }), [Nt]);
      return {
        shown: Yt,
        toggle: xt,
        close: dt,
        render: () => rt && (0, Ct.jsx)(fk, {
          store: rt,
          codeBlock: Bt,
          run: St,
          goToLine: nt
        })
      }
    }
    var Xk = Bt(5806),
      Qk = Bt(42338),
      wk = Bt(42689),
      hk = Bt(42678),
      Ok = Bt(42680);

    function jk(tt) {
      return tt.join(",")
    }
    const Pk = {
      entries: [],
      runs: [],
      activity: null
    };
    class ck {
      constructor() {
        this.state = Pk, this.nextRunId = 1, this.merger = new hk.e, this.listeners = new Set, this.getState = () => this.state, this.subscribe = tt => (this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }), this.clear = () => {
          this.merger.forgetRepeats();
          const tt = this.state.runs.at(-1);
          this.setState({
            ...this.state,
            entries: [],
            runs: this.state.runs.filter((rt => rt === tt || (0, xk.g)(rt)))
          })
        }
      }
      startRun(tt) {
        this.merger.forgetRepeats();
        const rt = {
            id: this.nextRunId++,
            startedAt: tt,
            verdict: "pending",
            callbacks: [],
            mine: !0
          },
          Bt = [...this.state.runs, rt],
          kt = Bt.length > 50 ? Bt[0].id : null;
        return this.setState({
          ...this.state,
          runs: null === kt ? Bt : Bt.slice(1),
          entries: null === kt ? this.state.entries : this.state.entries.filter((tt => tt.runId > kt))
        }), rt
      }
      settle(tt, rt) {
        const Bt = this.state.runs.find((rt => {
          let {
            id: Bt
          } = rt;
          return Bt === tt
        }));
        Bt && (0, xk.g)(Bt) && this.setState({
          ...this.state,
          runs: this.state.runs.map((tt => tt === Bt ? {
            ...tt,
            ...rt
          } : tt))
        })
      }
      addLine(tt, rt, Bt) {
        var kt, St, Nt;
        const gt = null === (kt = rt.codeBlock) || void 0 === kt ? void 0 : kt.line,
          Lt = void 0 === gt ? rt : {
            ...rt,
            location: {
              path: wk.d,
              line: gt
            }
          },
          Yt = null !== (St = null === (Nt = this.state.runs.at(-1)) || void 0 === Nt ? void 0 : Nt.id) && void 0 !== St ? St : 0,
          {
            entries: Dt,
            runs: dt
          } = this.merger.add(this.state.entries, this.state.runs, Lt, tt, Yt, Bt);
        this.setState({
          ...this.state,
          entries: Dt,
          runs: dt
        })
      }
      setState(tt) {
        this.state = tt;
        for (const rt of this.listeners) rt()
      }
    }
    const bk = new class {
      constructor(tt) {
        this.deps = tt, this.blocks = new Map, this.leaveArmed = !1, tt.source.subscribeChat((tt => {
          this.addLine(tt)
        })), tt.source.subscribeRuns((tt => {
          this.settleRun(tt)
        }))
      }
      forBlock(tt) {
        return this.blockAt(tt)
      }
      startRun(tt) {
        const rt = this.blockAt(tt),
          Bt = rt.startRun(this.deps.now());
        return this.deps.setTimeout((() => {
          rt.settle(Bt.id, {
            verdict: "notRun"
          })
        }), Kk.b), Bt.id
      }
      blockAt(tt) {
        this.armLeave();
        const rt = jk(tt);
        let Bt = this.blocks.get(rt);
        return Bt || (Bt = new ck, this.blocks.set(rt, Bt)), Bt
      }
      armLeave() {
        this.leaveArmed || (this.leaveArmed = !0, this.deps.onNextLeave((() => {
          this.leaveArmed = !1, this.blocks.clear()
        })))
      }
      settleRun(tt) {
        var rt;
        null === (rt = this.blocks.get(jk(tt.pos))) || void 0 === rt || rt.settle(tt.runId, {
          verdict: tt.verdict,
          ..."notRun" === tt.verdict && null !== tt.reason ? {
            reason: tt.reason
          } : {}
        })
      }
      addLine(tt) {
        let {
          content: rt,
          worldCodeOutput: Bt
        } = tt;
        var kt;
        null !== Bt && void 0 !== Bt && Bt.codeBlock && (null === (kt = this.blocks.get(jk(Bt.codeBlock.pos))) || void 0 === kt || kt.addLine((0, Xk.g)(rt), Bt, this.deps.now()))
      }
    }({
      source: new Ok.d,
      onNextLeave: Qk.b,
      now: Date.now,
      setTimeout: (tt, rt) => {
        window.setTimeout(tt, rt)
      }
    });

    function mk(tt) {
      let {
        Nn: rt,
        setWorld: Bt,
        toggleWorld: kt,
        aiShown: St,
        closeAi: Nt
      } = tt;
      const {
        t: gt
      } = (0, wt.B)(), Lt = St ? "ai" : "hidden" !== rt ? "world" : "code", Yt = [{
        value: "code",
        label: gt("codeEditorWorld:codePane")
      }, {
        value: "world",
        label: gt("codeEditorWorld:title")
      }];
      St && Yt.push({
        value: "ai",
        label: gt("codeEditorWorld:aiPane")
      });
      return (0, Ct.jsx)("div", {
        className: "CodeEditorPaneSwitch",
        children: (0, Ct.jsx)(Yk.c, {
          options: Yt,
          value: Lt,
          onChange: tt => {
            "world" !== tt ? (St && Nt(), Bt("hidden")) : "hidden" === rt ? kt() : Nt()
          },
          ariaLabel: gt("codeEditorWorld:panes"),
          keepsFocus: !0
        })
      })
    }
    var yk = Bt(1559),
      Fk = Bt(2889);

    function pk(tt) {
      let {
        forceOpen: rt,
        children: Bt
      } = tt;
      const {
        t: St
      } = (0, wt.B)(), [Nt, gt] = (0, kt.useState)(!1), Lt = Nt || rt, Yt = (0, kt.useRef)(null), Dt = (0, kt.useRef)(null), dt = (0, kt.useCallback)((() => {
        gt(!1)
      }), []);
      return (0, Fk.b)(Yt, dt), fB(Nt, dt), (0, yk.z)("popup", Dt, dt, Lt), (0, Ct.jsxs)("div", {
        ref: Yt,
        className: "CodeEditorWindowsMenu",
        children: [(0, Ct.jsx)(yB.h, {
          tooltipInner: St("codeEditorPanels:windowsTooltip"),
          placement: "top",
          hideTooltip: Lt,
          children: (0, Ct.jsxs)(Wt.D, {
            className: "CodeEditorButton",
            ariaExpanded: Lt,
            onClick: () => {
              gt(!Nt)
            },
            children: [St("codeEditorPanels:windows"), (0, Ct.jsx)(yt.b, {
              name: "caret-up",
              className: "CodeEditorWindowsCaret"
            })]
          })
        }), Lt && (0, Ct.jsx)(Ut.d, {
          level: 3,
          surface: "raised",
          ref: Dt,
          className: "CodeEditorWindowsList",
          children: Bt
        })]
      })
    }
    const ak = (0, kt.forwardRef)((function(tt, rt) {
      let {
        id: Bt,
        shown: kt,
        toggle: St,
        className: Nt
      } = tt;
      const {
        t: gt
      } = (0, wt.B)();
      return (0, Ct.jsxs)("label", {
        ref: rt,
        className: Qt()("CodeEditorWindowEntry", Nt),
        "data-pad-focusable": !0,
        children: [(0, Ct.jsx)(yt.b, {
          name: ar[Bt]
        }), (0, Ct.jsx)("span", {
          className: "CodeEditorWindowName",
          children: gt(pr[Bt])
        }), (0, Ct.jsx)(hr.e, {
          checked: kt,
          onChange: St
        })]
      })
    }));
    var sk = Bt(39244),
      Ck = Bt(6604),
      Vk = Bt(1316),
      Tk = Bt(1326),
      uk = Bt(39155),
      Jk = Bt(39149);
    const Ak = {
        request: RB.d,
        wanted: () => (0, Tk.f)(Vk.g.stack())
      },
      qk = {
        request: RB.h,
        wanted: () => null !== Vk.g.topDialog()
      };
    var zk = Bt(1879);

    function lk() {
      return (0, zk.m)({
        byPlayer: !0
      }), !0
    }

    function ek(tt, rt) {
      const Bt = (0, kt.useRef)(rt);
      Bt.current = rt, (0, kt.useEffect)((() => {
        if (!tt) return;
        const rt = tt => {
          (0, WB.i)(tt.target) && !(0, WB.c)(tt) && (0, Kt.s)(tt.code) && (tt.stopPropagation(), tt.preventDefault(), function(tt) {
            const rt = Bt => {
              Bt.code === tt && ("keyup" === Bt.type ? (window.removeEventListener("keydown", rt, !0), window.removeEventListener("keyup", rt, !0)) : Bt.repeat && Bt.stopPropagation())
            };
            window.addEventListener("keydown", rt, !0), window.addEventListener("keyup", rt, !0)
          }(tt.code), Bt.current())
        };
        window.addEventListener("keydown", rt, !0);
        const kt = (0, iB.d)(lk);
        return () => {
          window.removeEventListener("keydown", rt, !0), kt()
        }
      }), [tt])
    }
    var Hk = Bt(42691),
      vk = Bt(1938),
      Ik = Bt(4403);
    const Gk = (0, kt.lazy)((() => Promise.all([Bt.e(363), Bt.e(360), Bt.e(362), Bt.e(359), Bt.e(119), Bt.e(361), Bt.e(140), Bt.e(169), Bt.e(358)]).then((() => Bt(54583))))),
      Rk = (0, kt.lazy)((() => Promise.all([Bt.e(114), Bt.e(116), Bt.e(117), Bt.e(115), Bt.e(365)]).then((() => Bt(54753))))),
      Ek = (0, kt.lazy)((() => Promise.all([Bt.e(363), Bt.e(362), Bt.e(119), Bt.e(116), Bt.e(117), Bt.e(115), Bt.e(361), Bt.e(140), Bt.e(128)]).then((() => Bt(54762)))));

    function tS(tt) {
      return Lt.gameBridge.query("worldCodeAiChunk", tt)
    }

    function rS() {
      return Lt.gameBridge.query("worldCodeAiGameState", null)
    }

    function BS(tt) {
      const {
        gsUrl: rt,
        gameNameWithVariation: Bt,
        lobbyName: kt
      } = Dr();
      return (0, nt.postJsonWithMetricsCookiesAndJsonResponse)(`${rt}/code/get-lobby-code`, xt.xb["get-lobby-code"].toBuffer({
        gameNameWithVariation: Bt,
        lobbyName: kt,
        path: tt
      }), {
        retries: 1
      })
    }

    function kS(tt) {
      void 0 !== tt && (0, vk.reportAnalyticsClick)({
        id: "code_editor.open",
        value: tt
      })
    }
    let SS = !1;
    const NS = [],
      gS = {
        message: "You do not have permission to view the code.",
        type: "warning"
      },
      LS = (0, kt.memo)((function(tt) {
        var rt, Bt, Xt, st;
        let {
          show: Jt,
          onOpen: qt,
          onClose: zt,
          isLobbyCode: et
        } = tt;
        const Ht = (0, kt.useRef)(""),
          [vt, It] = (0, kt.useState)(null),
          Gt = (0, kt.useRef)(et),
          [rr, Br] = (0, kt.useState)({
            message: null,
            type: null
          }),
          [kr, Sr] = (0, kt.useState)(""),
          Nr = rr.message ? rr : {
            message: kr,
            type: "warning"
          },
          [gr, Yr] = (0, kt.useState)(!0),
          [xr, nr] = (0, Pr.u)(Pr.p),
          [Ur, Mr] = (0, Pr.u)(Pr.e),
          [ir, Xr] = (0, kt.useState)(!1),
          [Qr, wr] = (0, kt.useState)(!1),
          hr = (0, kt.useRef)(null),
          Or = (0, kt.useRef)(!1);
        (0, kt.useEffect)((() => {
          var tt;
          Qr && Or.current && (Or.current = !1, null === (tt = hr.current) || void 0 === tt || tt.focus())
        }), [Qr]);
        const jr = (0, sk.g)(),
          cr = (0, kt.useRef)(null),
          br = (0, kt.useRef)(null);
        (0, kt.useEffect)((() => {
          Jt && (cr.current = null)
        }), [Jt]);
        const {
          worldPanelHud: mr
        } = (0, eB.j)(["worldPanelHud"]), pr = (0, Vk.m)(), ar = tt => {
          !Jt || "report" === tt && et || (et || (cr.current = tt), dB.current = !0)
        };
        (0, Nt.e)("OpenReportMenu", (() => {
          ar("report")
        })), (0, Nt.e)("OpenStoreFromCodeEditor", (() => {
          ar("store")
        })), (0, kt.useEffect)((() => {
          const tt = cr.current,
            rt = (0, Tk.A)(pr);
          null === tt || "report" === tt && ("makeReport" === rt || "makeDiscordReport" === rt) || "store" === tt && pr.some((tt => "page" === tt.kind)) || (cr.current = null, pr.every((tt => "pause" === tt.kind)) ? St.g.Fx("EditCodeBlock", {
            pos: vt,
            canChangePos: Gt.current
          }) : (0, pB.t)())
        }), [pr, vt]);
        const sr = (0, kt.useRef)(!1);
        (0, kt.useEffect)((() => {
          et && ((0, Tk.j)(pr, gt.j.WORLD_CODE) ? Jt ? sr.current && (sr.current = !1, br.current = EB.current, St.g.Fx("EditLobbyCode", {
            pos: vt
          })) : sr.current = !0 : sr.current && (sr.current = !1, (0, pB.t)()))
        }), [pr, Jt, et, vt]), (0, kt.useEffect)((() => {
          if (Jt) return () => {
            br.current = null
          }
        }), [Jt]);
        const [Cr, Vr] = function() {
          const [tt, rt] = (0, kt.useState)(SS);
          return (0, Nt.e)("CodeEditorAiHelperShown", (tt => {
            rt(tt)
          })), [tt, (0, kt.useCallback)((tt => {
            SS = tt, St.g.Fx("CodeEditorAiHelperShown", tt)
          }), [])]
        }(), [Tr, ur] = (0, kt.useState)(null), [Jr, Ar] = (0, kt.useState)([]), [qr, zr] = (0, kt.useState)(0), [lr, or] = (0, kt.useState)(0), [er, Hr] = (0, kt.useState)(""), Ir = (0, kt.useRef)(null), [Gr, Rr] = (0, kt.useState)(et ? Hk.f : null), Er = et || null !== vt, tB = (0, it.n)("canEditCode"), rB = (0, it.n)("canUseDevCreativeItems"), BB = (0, FB.m)("welcome"), kB = (0, FB.m)("docsOverview"), SB = kB ? "docsOverview" : "welcome", NB = null !== kB && void 0 !== kB ? kB : BB, gB = !!tB && ("docsButton" === NB || "hideDocsButton" === NB), LB = (0, FB.m)("aiHelperOverview"), YB = LB ? "aiHelperOverview" : "welcome", DB = null !== LB && void 0 !== LB ? LB : BB, dB = (0, kt.useRef)(!1), xB = (0, kt.useRef)(!1), nB = (0, kt.useRef)(null), [UB, MB] = (0, kt.useState)(""), [WB, fB] = (0, kt.useState)(!1), [KB, ZB] = (0, kt.useState)(null), XB = (0, dt.h)("connectedGame"), QB = et && tB && "classic" === XB.gameNameWithVariation && !(0, ht.A)(XB.lobbyName), [OB, jB] = (0, kt.useState)(null), [PB, cB] = (0, kt.useState)({
          [Ot.f]: ""
        }), [bB, sB] = (0, kt.useState)(void 0), CB = `${XB.gameNameWithVariation}/${XB.lobbyName}`;
        (0, kt.useEffect)((() => {
          sB(void 0)
        }), [CB]);
        const [VB, TB] = (0, kt.useState)({
          assets: {},
          revision: 0
        }), JB = (0, kt.useRef)(VB), AB = (0, kt.useCallback)((tt => {
          var rt;
          tt.revision < JB.current.revision || (JB.current = tt, TB(tt), Sr(tt.startupError ? `Schematics could not load: ${tt.startupError}` : ""), null === (rt = nk.current) || void 0 === rt || rt.onLobbyFilesChanged({
            ...Sk.current,
            ...(0, At.j)(tt.assets)
          }))
        }), []), [qB, zB] = (0, kt.useState)(Ot.f), [lB, HB] = (0, kt.useState)(null), [vB, IB] = (0, kt.useState)(null), GB = (0, kt.useRef)(!1), RB = (0, kt.useRef)(null), EB = (0, kt.useRef)(qB);
        EB.current = qB;
        const tk = (0, kt.useRef)(lB);
        tk.current = lB;
        const rk = lB ? null : KB,
          Bk = rk && !rk.engineLocked ? rk.worldCodeEngine : null,
          kk = (0, kt.useRef)(vB);
        kk.current = vB;
        const Sk = (0, kt.useRef)(PB);
        Sk.current = PB;
        const Nk = (0, kt.useRef)(null),
          gk = (0, kt.useRef)(null),
          [Yk, Dk] = (0, kt.useState)(!1),
          dk = (0, Et.n)(),
          xk = (0, kt.useRef)([]),
          nk = (0, kt.useRef)(null),
          Uk = (0, kt.useRef)(null),
          Mk = (0, kt.useRef)(null);

        function ik(tt) {
          Br(tt), clearTimeout(nB.current), nB.current = setTimeout((() => {
            Br({
              message: null,
              type: null
            })
          }), 3e3)
        }
        const Wk = (0, kt.useCallback)((function() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            GB.current && RB.current && (Lt.gameBridge.send("sendCodeCollab", {
              VB: jt.c.Leave,
              TB: (0, jt.z)(RB.current),
              Wx: !!tt || null
            }), GB.current = !1, RB.current = null), jB(null)
          }), []),
          fk = (0, kt.useCallback)((tt => {
            const rt = {
              kind: "lobby",
              path: tt
            };
            RB.current = rt, zB(tt), Ht.current = "", Lt.gameBridge.send("sendCodeCollab", {
              VB: jt.c.Join,
              TB: (0, jt.z)(rt)
            }), GB.current = !0
          }), []),
          Xk = (0, kt.useCallback)((tt => {
            var rt;
            const Bt = null === (rt = Uk.current) || void 0 === rt ? void 0 : rt.collabState;
            return Bt && "lobby" === Bt.docKey.kind && Bt.docKey.path === tt && EB.current === tt ? Promise.resolve({
              doc: Bt.doc,
              version: Bt.version,
              clientID: Bt.clientID,
              docKey: Bt.docKey,
              httpConfig: Bt.httpConfig
            }) : new Promise(((rt, Bt) => {
              const kt = setTimeout((() => {
                  xk.current = xk.current.filter((tt => tt !== St)), Bt(new Error(`Timed out joining ${tt}`))
                }), 15e3),
                St = Bt => {
                  "lobby" === Bt.docKey.kind && Bt.docKey.path === tt && (clearTimeout(kt), xk.current = xk.current.filter((tt => tt !== St)), rt(Bt))
                };
              xk.current.push(St), EB.current !== tt ? (Wk(!0), fk(tt)) : GB.current || fk(tt)
            }))
          }), [fk, Wk]),
          Qk = (0, kt.useCallback)((async function(tt, rt) {
            let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1e4;
            const kt = Date.now();
            let St = tt in Sk.current;
            for (; St !== rt;) {
              if (Date.now() - kt > Bt) throw new Error(`Timed out waiting for lobby path ${tt} present=${rt}`);
              await (0, tr.I)(50), St = tt in Sk.current
            }
          }), []),
          hk = (0, kt.useCallback)((tt => {
            const rt = Sk.current,
              Bt = Ot.f in rt && Ot.h in rt;
            if (!(0, Pt.j)(tt) || Bt) {
              if (EB.current === tt) {
                var kt;
                const St = Bt && (0, Pt.j)(tt) ? tt === Ot.f ? Ot.h : Ot.f : null !== (kt = (0, Pt.b)(rt)) && void 0 !== kt ? kt : Ot.f;
                gk.current = {
                  fromPath: tt,
                  toPath: St
                }, zB(St)
              }
              Lt.gameBridge.send("sendCodeCollab", {
                VB: jt.c.DeleteFile,
                TB: (0, jt.z)({
                  kind: "lobby",
                  path: EB.current
                }),
                Kx: tt
              })
            }
          }), []),
          Ok = (0, kt.useCallback)((tt => {
            br.current = null, HB(null), IB(null), !et || tt === EB.current && GB.current || (Wk(!0), fk(tt))
          }), [et, Wk, fk]),
          jk = (0, kt.useCallback)(((tt, rt) => {
            const Bt = ut.g[tt],
              kt = Bt && rt in Bt.files ? rt : "index.ts";
            if (tt !== tk.current || kt !== kk.current) {
              var St;
              if (tt !== tk.current) null === (St = nk.current) || void 0 === St || St.stopContinuousSync(), Wk(!0);
              HB(tt), IB(kt)
            }
          }), [Wk]),
          Pk = (0, kt.useCallback)((tt => {
            var rt;
            const Bt = EB.current,
              kt = Sk.current[Bt],
              St = GB.current && !tk.current && Bt in tt && void 0 !== kt ? {
                ...tt,
                [Bt]: kt
              } : tt;
            cB(St);
            const Nt = Nk.current;
            if (Nt && Nt in tt) Nk.current = null, Nt !== EB.current && Ok(Nt);
            else if (!(EB.current in tt) && GB.current && !tk.current) {
              var gt;
              Ok(null !== (gt = (0, Pt.b)(tt)) && void 0 !== gt ? gt : Ot.f)
            }
            null === (rt = nk.current) || void 0 === rt || rt.onLobbyFilesChanged({
              ...St,
              ...(0, At.j)(JB.current.assets)
            })
          }), [Ok]),
          ck = (0, kt.useCallback)((() => BS(EB.current).then((async tt => {
            if (!GB.current || !tt.files) return null;
            Pk(tt.files);
            const rt = await dr({
              action: "state"
            });
            return AB(rt), {
              ...tt.files,
              ...(0, At.j)(rt.assets)
            }
          })).catch((tt => (console.error("[CodeCollab] Failed to fetch lobby files via HTTP", tt), ik({
            message: "Could not refresh the file list",
            type: "warning"
          }), null)))), [Pk, AB]),
          yk = () => {
            zt()
          },
          Fk = Jt && (0, Ik.j)(pr);
        ek(Fk, yk), (0, kt.useEffect)((() => {
          if (Sr(""), !Jt || !et) return;
          let tt = !1;
          return JB.current = {
            assets: {},
            revision: 0
          }, TB(JB.current), dr({
            action: "state"
          }).then((rt => {
            tt || AB(rt)
          })).catch((rt => {
            console.error("Could not load project schematics", rt), tt || Sr("Could not load schematics. Reopen the Code Editor to retry.")
          })), () => {
            tt = !0
          }
        }), [Jt, et, AB]);
        const zk = (0, kt.useCallback)((function() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            RB.current && ("lobby" === RB.current.kind && Kk.f.startRun(), Lt.gameBridge.send("sendCodeCollab", {
              VB: jt.c.Submit,
              TB: (0, jt.z)(RB.current),
              ...tt ? {
                qB: "keepOpen"
              } : {}
            }))
          }), []),
          vk = function() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
            "exportButton" === BB && ((0, pB.e)("exportButton"), dB.current = !0), (0, Yt.h)(tt), xB.current = !0, yk()
          },
          LS = (0, kt.useCallback)((() => {
            if (!RB.current || "lobby" !== RB.current.kind) return;
            const tt = UB.trim();
            (0, ct.x)(tt) ? (Lt.gameBridge.send("sendCodeCollab", {
              VB: jt.c.ReloadAsVariation,
              TB: (0, jt.z)(RB.current),
              qB: tt
            }), fB(!1)) : ik({
              message: "Variation must be 1-32 characters: A-Z, a-z, 0-9, _, -",
              type: "warning"
            })
          }), [UB]),
          YS = (0, kt.useCallback)((tt => {
            Lt.gameBridge.send("sendCodeCollab", {
              VB: jt.c.SetEngine,
              TB: (0, jt.z)({
                kind: "lobby",
                path: EB.current
              }),
              qB: tt
            })
          }), []),
          DS = (0, kt.useCallback)((tt => {
            if (!tk.current && tB && (Gt.current || et)) {
              if (et) {
                var rt;
                const Bt = (0, Pt.p)(Sk.current, EB.current),
                  kt = (0, bt.j)(tt, Bt);
                return Ht.current = kt, cB((tt => ({
                  ...tt,
                  [EB.current]: kt
                }))), void(null === (rt = nk.current) || void 0 === rt || rt.onDocTextChanged(EB.current, kt))
              }
              Ht.current = tt, Hr(tt)
            }
          }), [tB, et]);
        (0, Nt.e)("EditLobbyCode", (tt => {
          var rt;
          let {
            pos: Bt,
            source: kt
          } = tt;
          ft.featureFlags.canSeePlayerWrittenText && et && (Wk(), It(Bt), Ht.current = "", cB({
            [Ot.f]: ""
          }), ZB(null), zB(Ot.f), HB(null), IB(null), Nk.current = null, gk.current = null, null === (rt = nk.current) || void 0 === rt || rt.stopContinuousSync(), (0, Tk.j)(Vk.g.stack(), gt.j.WORLD_CODE) || qt(), kS(kt), fk(Ot.f))
        })), (0, Nt.e)("EditCodeBlock", (tt => {
          let {
            pos: rt,
            canChangePos: Bt,
            source: kt
          } = tt;
          if (ft.featureFlags.canSeePlayerWrittenText && !et)
            if (Wk(), null !== rt && (rt = [...rt]), It(rt), Gt.current = Bt, null !== rt) {
              var St;
              Ht.current = "", Hr(""), qt(), "codeEditor" === (null === (St = Vk.g.topDialog()) || void 0 === St ? void 0 : St.menu) && kS(kt);
              const tt = {
                  kind: "codeBlock",
                  pos: rt
                },
                Nt = (0, jt.z)(tt);
              Ir.current !== Nt && (Ir.current = Nt, Ar([]), or(qr)), Rr((0, Hk.d)(Nt, [rt[0], rt[1], rt[2]], !!Bt)), RB.current = tt, Lt.gameBridge.send("sendCodeCollab", {
                VB: jt.c.Join,
                TB: (0, jt.z)(tt)
              }), GB.current = !0
            } else Jt && zt()
        })), (0, Nt.e)("codeCollabRejoin", (tt => {
          const rt = RB.current ? (0, jt.z)(RB.current) : null;
          rt && tt.docKey === rt && (Ht.current = tt.doc, et || Hr(tt.doc), jB((rt => rt ? {
            ...rt,
            doc: tt.doc,
            version: tt.version,
            clientID: (0, Tt.e)()
          } : rt)))
        })), (0, Nt.e)("codeCollab", (tt => {
          var rt;
          const Bt = RB.current ? (0, jt.z)(RB.current) : null;
          if (tt.type === jt.g.LobbyFilesChanged && et) {
            if ("string" !== typeof tt.files) return void ck();
            try {
              Pk(JSON.parse(tt.files))
            } catch (Yt) {
              console.error("[CodeCollab] Failed to parse lobby files", Yt), ck()
            }
            return
          }
          if (tt.type === jt.g.EngineSettings && et) return void ZB(fr(tt.engineSettings));
          const kt = tt.type === jt.g.Joined ? (0, jt.i)(tt.docKey) : null,
            Nt = et && "lobby" === (null === (rt = RB.current) || void 0 === rt ? void 0 : rt.kind) && (0, Pt.j)(RB.current.path) && "lobby" === (null === kt || void 0 === kt ? void 0 : kt.kind) && (0, Pt.j)(kt.path);
          if (!Bt || tt.docKey === Bt || Nt)
            if (tt.type !== jt.g.ForceClose) {
              if (Jt)
                if (tt.type === jt.g.Joined) {
                  var gt;
                  const Dt = JSON.parse(tt.peers),
                    dt = tt.existingCursors ? JSON.parse(tt.existingCursors) : [],
                    Ut = (0, Tt.e)(),
                    Mt = Dr(),
                    {
                      gsUrl: it,
                      gameNameWithVariation: Wt,
                      lobbyName: ft
                    } = Mt,
                    Kt = null !== (gt = (0, jt.i)(tt.docKey)) && void 0 !== gt ? gt : RB.current;
                  Kt && (RB.current = Kt, "lobby" === Kt.kind && (zB(Kt.path), EB.current = Kt.path));
                  const Zt = Kt || (et ? {
                    kind: "lobby",
                    path: EB.current
                  } : {
                    kind: "codeBlock",
                    pos: vt
                  });

                  function Xt(rt) {
                    var Bt, kt;
                    if (rt.schematicId && sB(rt.schematicId), !GB.current) return;
                    const St = null !== (Bt = rt.code) && void 0 !== Bt ? Bt : "",
                      Nt = null !== (kt = rt.collabVersion) && void 0 !== kt ? kt : 0;
                    Ht.current = St, et || Hr(St), et && rt.files ? cB(rt.files) : et && cB((tt => ({
                      ...tt,
                      [EB.current]: St
                    })));
                    const gt = {
                      doc: St,
                      version: Nt,
                      clientID: Ut,
                      docKey: Zt,
                      peers: Dt,
                      editorCount: tt.editorCount,
                      existingCursors: dt,
                      httpConfig: Mt
                    };
                    if (jB(gt), "lobby" === Zt.kind) {
                      var Lt;
                      const tt = {
                        doc: St,
                        version: Nt,
                        clientID: Ut,
                        docKey: Zt,
                        httpConfig: Mt
                      };
                      for (const rt of [...xk.current]) rt(tt);
                      null === (Lt = nk.current) || void 0 === Lt || Lt.startWhenReady()
                    }
                    rt.canSeeCode ? (clearTimeout(nB.current), Br({
                      message: null,
                      type: null
                    })) : function(tt) {
                      clearTimeout(nB.current), Br(tt)
                    }(gS);
                    const Yt = br.current;
                    br.current = null, et && Yt && rt.files && Yt in rt.files && Yt !== EB.current && Ok(Yt)
                  }
                  et ? BS(EB.current).then(Xt).catch((tt => {
                    console.error("[CodeCollab] Failed to fetch lobby code via HTTP", tt), Wk()
                  })) : (0, nt.postJsonWithMetricsCookiesAndJsonResponse)(`${it}/code/get-code-block`, xt.xb["get-code-block"].toBuffer({
                    gameNameWithVariation: Wt,
                    lobbyName: ft,
                    pos: vt
                  }), {
                    retries: 1
                  }).then(Xt).catch((tt => {
                    console.error("[CodeCollab] Failed to fetch code block via HTTP", tt), Wk()
                  }))
                } else if (tt.type === jt.g.Presence) {
                if (!Bt) return;
                const Qt = JSON.parse(tt.peers);
                jB((rt => rt ? {
                  ...rt,
                  peers: Qt,
                  editorCount: tt.editorCount
                } : rt))
              }
            } else {
              var Lt;
              if (!Bt) return;
              Jt && et && "keptOpen" === tt.updates && St.g.Fx("CodeEditorKeepEdits");
              const wt = RB.current;
              GB.current = !1, RB.current = null, jB(null);
              if (!et || "close" === tt.updates) return (0, Ck.h)(), void(Jt && zt());
              if (!Jt) return;
              const ht = Sk.current,
                ct = gk.current;
              gk.current = null;
              const bt = "lobby" === (null === wt || void 0 === wt ? void 0 : wt.kind) && wt.path === (null === ct || void 0 === ct ? void 0 : ct.fromPath),
                mt = ct && (bt || ct.toPath in ht || (0, Pt.j)(ct.toPath)) ? ct.toPath : EB.current in ht ? EB.current : null !== (Lt = (0, Pt.b)(ht)) && void 0 !== Lt ? Lt : Ot.f;
              fk(mt)
            }
        })), (0, Nt.e)("WorldLinkedSchematic", (tt => {
          sB(tt)
        })), (0, Nt.e)("refetchCode", (() => {
          ft.featureFlags.canSeePlayerWrittenText && Jt && GB.current && (tB || (Wk(), et ? St.g.Fx("EditLobbyCode", {
            pos: vt
          }) : St.g.Fx("EditCodeBlock", {
            pos: vt,
            canChangePos: Gt.current
          })))
        }));
        const dS = (0, kt.useCallback)((() => {
            Jt && (Xr(!1), window.open("/docs", "_blank", "popup=yes,width=1200,height=800"))
          }), [Jt]),
          xS = (0, kt.useCallback)((() => {
            Xr(!1)
          }), []);
        (0, kt.useEffect)((() => {
          Jt && tB && ("docsButton" === NB && ir ? (0, pB.e)("docsButton") : NB && pB.f.includes(NB) && !ir && (Xr(!0), Vr(!1)))
        }), [Jt, tB, NB, ir, Vr]);
        const nS = (0, kt.useCallback)((() => {
          Vr(!1)
        }), [Vr]);
        (0, kt.useEffect)((() => {
          Jt && tB && Er && ("aiHelperButton" === DB && Cr ? (0, pB.e)("aiHelperButton") : DB && pB.d.includes(DB) && !Cr && (Vr(!0), Xr(!1)))
        }), [Jt, tB, Er, DB, Cr, Vr]), (0, kt.useEffect)((() => {
          if (!Fk || !tB) return;
          const tt = et ? "worldCode" : "codeBlock";
          return (0, pB.u)(tt, !0), () => {
            (0, pB.u)(tt, !1)
          }
        }), [Fk, tB, et]), (0, kt.useEffect)((() => {
          if (Jt) return () => {
            dB.current ? dB.current = !1 : (0, pB.t)()
          }
        }), [Jt]), (0, kt.useEffect)((() => {
          (0, pB.y)("exportButton", !!rB)
        }), [rB]);
        const {
          t: US
        } = (0, wt.B)(), MS = !Cr && qr > lr, iS = MS ? Wt.R : Wt.D, WS = (0, kt.useCallback)(((tt, rt, Bt) => {
          St.g.Fx("CodeEditorGoToLine", {
            path: tt,
            line: rt,
            column: Bt
          }), et && Ok(tt)
        }), [et, Ok]), fS = (0, kt.useMemo)((() => et ? Kk.f : vt && bk.forBlock(vt)), [et, vt]), KS = (0, kt.useCallback)((() => {
          const tt = RB.current;
          "codeBlock" === (null === tt || void 0 === tt ? void 0 : tt.kind) ? St.g.Fx("codeCollabRun", {
            docKey: (0, jt.z)(tt),
            runId: bk.startRun(tt.pos)
          }): zk(!0)
        }), [zk]), ZS = !!tB && (et || !!Gt.current), XS = Zk({
          store: fS,
          codeBlock: !et,
          run: ZS ? KS : null,
          goToLine: WS
        }), QS = (0, kt.useCallback)((tt => {
          Mk.current = tt
        }), []), wS = function(tt, rt) {
          const [Bt, St] = (0, kt.useState)(null);
          return (0, kt.useEffect)((() => {
            if (!rt) return void St(null);
            let Bt = !1;
            return Rt(tt).then((tt => {
              Bt || St(tt)
            }), (tt => {
              console.error("[CodeEditor] could not collect the imported plugins", tt), Bt || St(null)
            })), () => {
              Bt = !0
            }
          }), [tt, rt]), Bt
        }(PB, Jt);
        (0, kt.useEffect)((() => {
          wS && lB && !wS.includes(lB) && (HB(null), IB(null), et && !GB.current && fk(EB.current))
        }), [lB, wS, et, fk]), Uk.current = {
          collabState: OB,
          ensureJoinedPath: Xk,
          waitForLobbyPath: Qk,
          pullLobbyFiles: ck,
          t: US,
          canEditCode: !!tB
        }, nk.current || (nk.current = new Lr({
          getLobbyFiles: () => ({
            ...Sk.current,
            ...(0, At.j)(JB.current.assets)
          }),
          deleteSchematic: async tt => {
            const rt = await dr({
              action: "remove",
              path: tt,
              expectedRevision: JB.current.revision
            });
            AB(rt)
          },
          getActivePath: () => EB.current,
          getCollabSnapshot: () => {
            var tt;
            if (tk.current) return null;
            const rt = null === (tt = Uk.current) || void 0 === tt ? void 0 : tt.collabState;
            return rt ? {
              doc: rt.doc,
              version: rt.version,
              clientID: rt.clientID,
              docKey: rt.docKey,
              httpConfig: rt.httpConfig
            } : null
          },
          replaceActiveDoc: (tt, rt) => {
            var Bt, kt;
            return null !== (Bt = null === (kt = Mk.current) || void 0 === kt ? void 0 : kt.call(Mk, tt, rt)) && void 0 !== Bt && Bt
          },
          ensureJoined: tt => Uk.current.ensureJoinedPath(tt),
          createFile: (tt, rt) => {
            !1 !== (null === rt || void 0 === rt ? void 0 : rt.focus) && (Nk.current = tt), Lt.gameBridge.send("sendCodeCollab", {
              VB: jt.c.CreateFile,
              TB: (0, jt.z)({
                kind: "lobby",
                path: EB.current
              }),
              Kx: tt
            })
          },
          renameFile: (tt, rt) => {
            const Bt = (0, jt.z)({
              kind: "lobby",
              path: EB.current
            });
            EB.current === tt && (gk.current = {
              fromPath: tt,
              toPath: rt
            }, zB(rt)), Lt.gameBridge.send("sendCodeCollab", {
              VB: jt.c.RenameFile,
              TB: Bt,
              Kx: tt,
              Zx: rt
            })
          },
          deleteFile: tt => {
            hk(tt)
          },
          waitForLobbyPath: (tt, rt, Bt) => Uk.current.waitForLobbyPath(tt, rt, Bt),
          pullLobbyFiles: () => Uk.current.pullLobbyFiles(),
          setMessage: (tt, rt) => {
            ik({
              message: tt,
              type: rt
            })
          },
          onUnlinked: () => {
            Dk(!1)
          },
          t: tt => Uk.current.t(tt),
          canEditCode: () => Uk.current.canEditCode,
          getStorageKey: () => {
            const {
              gameNameWithVariation: tt,
              lobbyName: rt
            } = Lt.gameBridge.latest("connectedGame");
            return (0, Et.f)(tt, rt)
          }
        }));
        const hS = (0, kt.useCallback)((async tt => {
            const rt = nk.current;
            if (!rt) return !1;
            try {
              return await rt.writeLobbyFiles(tt)
            } catch (Bt) {
              return console.error("World Code AI: couldn't write the change", Bt), !1
            }
          }), []),
          OS = (0, kt.useCallback)((async tt => {
            var rt, Bt;
            const kt = null === (rt = tt.find((tt => tt.path === wk.d))) || void 0 === rt ? void 0 : rt.text,
              St = RB.current;
            return void 0 !== kt && "codeBlock" === (null === St || void 0 === St ? void 0 : St.kind) && (!(null === (Bt = Mk.current) || void 0 === Bt || !Bt.call(Mk, (0, jt.z)(St), kt)) && (Ht.current = kt, Hr(kt), !0))
          }), []),
          jS = (0, kt.useCallback)((async () => {
            try {
              var tt, rt;
              const Bt = await BS(Ot.f);
              return !1 === Bt.canSeeCode ? null : null !== (tt = Bt.files) && void 0 !== tt ? tt : {
                [Ot.f]: null !== (rt = Bt.code) && void 0 !== rt ? rt : ""
              }
            } catch (Bt) {
              return console.error("World Code AI: couldn't read World Code for a code block", Bt), null
            }
          }), []),
          PS = (0, kt.useMemo)((() => ({
            [wk.d]: er
          })), [er]),
          cS = (0, kt.useCallback)(((tt, rt) => {
            St.g.Fx("CodeEditorGoToLine", {
              path: wk.d,
              line: rt
            })
          }), []);
        (0, kt.useEffect)((() => {
          Cr && Jt && or(qr)
        }), [Cr, Jt, qr]);
        const bS = (0, kt.useCallback)((() => {
            var tt, rt;
            zk();
            const Bt = (0, ft.isTouchscreen)() ? "open World Code again" : `press ${null!==(tt=null===(rt=Kt.t.OpenCodeEditor)||void 0===rt?void 0:rt[0])&&void 0!==tt?tt:"F8"}`,
              kt = et ? `\ud83e\udd16 Try out your change, then ${Bt} to tell the AI Helper how it went.` : "\ud83e\udd16 Click the code block to try your change, then open it again to tell the AI Helper how it went.";
            St.g.Fx("chat", {
              content: [{
                str: kt,
                style: {
                  color: mt.w.cyanUiText
                }
              }]
            })
          }), [zk, et]),
          mS = (0, kt.useCallback)((tt => {
            const rt = vt,
              Bt = Gt.current;
            et || !rt || Lt.gameBridge.lookup("codeBlockClickable", rt) ? (0, Ck.k)(tt, {
              submit: () => {
                zk(), St.g.Fx("chat", {
                  content: [{
                    str: "\ud83e\udd16 Testing your change. The AI Helper comes back in a moment.",
                    style: {
                      color: mt.w.cyanUiText
                    }
                  }]
                }), !et && rt && setTimeout((() => {
                  Lt.gameBridge.send("clickCodeBlock", rt)
                }), 1e3)
              },
              reopen: () => {
                (0, iB.s)() || (et ? St.g.Fx("EditLobbyCode", {
                  pos: rt
                }) : St.g.Fx("EditCodeBlock", {
                  pos: rt,
                  canChangePos: Bt
                }))
              }
            }) : bS()
          }), [zk, et, vt, bS]),
          yS = (0, kt.useCallback)((() => {
            Vr(!1)
          }), [Vr]),
          FS = (0, kt.useRef)(yk);
        FS.current = yk;
        const pS = (0, kt.useCallback)((function(tt) {
            let rt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            St.g.Fx("WorldCodeAiDraft", {
              text: tt,
              send: rt
            }), St.g.Fx("EditLobbyCode", {
              pos: vt
            })
          }), [vt]),
          aS = (0, kt.useCallback)((tt => {
            tt.codeBlock && !et && FS.current(), tt.codeBlock ? St.g.Fx("EditCodeBlock", {
              pos: [...tt.pos],
              canChangePos: tt.canChangePos
            }) : St.g.Fx("EditLobbyCode", {
              pos: vt
            })
          }), [vt, et]);
        (0, Nt.e)("WorldCodeAiDraft", (tt => {
          et && (ur(tt), Vr(!0))
        }));
        const sS = !!tB && !!NB && pB.f.includes(NB),
          CS = !!tB && !!DB && pB.d.includes(DB);
        (0, kt.useEffect)((() => {
          Jt && Cr && Er && !sS && Xr(!1)
        }), [Jt, Cr, Er, sS]);
        const VS = (0, kt.useCallback)((() => {
            Vr(!1), Xr(!1)
          }), [Vr]),
          {
            Nn: TS,
            setWorld: uS,
            toggleWorld: JS
          } = function(tt) {
            let {
              showAi: rt,
              showDocs: Bt,
              showChat: St,
              showConsole: Nt,
              hideOtherRightPanels: gt
            } = tt;
            const [Lt, Yt] = (0, kt.useState)("hidden"), Dt = (0, kt.useRef)(null), dt = (0, kt.useCallback)((() => {
              Dt.current = null, Yt((tt => "hidden" === tt ? tt : (0, yr.g)() ? "hidden" : "shown"))
            }), []);
            (0, kt.useEffect)((() => {
              (rt || Bt) && dt()
            }), [rt, Bt, dt]), (0, kt.useEffect)((() => {
              St && dt()
            }), [St, dt]), (0, kt.useEffect)((() => {
              Nt && dt()
            }), [Nt, dt]);
            const xt = "hidden" !== Lt && (0, yr.g)();
            (0, kt.useLayoutEffect)((() => {
              if (xt) {
                const tt = document.activeElement;
                tt instanceof HTMLElement && tt.closest(".cm-content") && (Dt.current = tt, tt.blur())
              } else {
                var tt;
                null === (tt = Dt.current) || void 0 === tt || tt.focus(), Dt.current = null
              }
            }), [xt]);
            const nt = (0, kt.useCallback)((() => {
              "hidden" === Lt ? (Yt("shown"), (0, yr.g)() && gt()) : Yt("hidden")
            }), [Lt, gt]);
            return {
              Nn: Lt,
              setWorld: Yt,
              toggleWorld: nt
            }
          }({
            showAi: Cr,
            showDocs: ir,
            showChat: Qr,
            showConsole: XS.shown,
            hideOtherRightPanels: VS
          }),
          AS = (0, kt.useCallback)((() => {
            uS("hidden")
          }), [uS]),
          qS = (0, kt.useCallback)((() => {
            wr(!1)
          }), []),
          zS = Cr && null !== Gr && Er,
          lS = (0, kt.useCallback)((() => {
            ur(null)
          }), []),
          [oS, eS] = (0, kt.useState)(null);
        (0, Nt.e)("WorldCodeAiSelection", (tt => {
          Jt && (eS(tt), Vr(!0), Xr(!1))
        }));
        const HS = (0, kt.useCallback)((() => {
          eS(null)
        }), []);
        (0, kt.useEffect)((() => Kk.f.subscribeErrors((tt => {
          let {
            text: rt
          } = tt;
          (et || null !== Ir.current) && (Ar((tt => [...tt, rt].slice(-10))), zr((tt => tt + 1)), (0, Ck.e)(rt))
        }))), [et]), (0, kt.useEffect)((() => {
          if (!Jt || !et || !dk) return;
          let tt = !1;
          return (async (rt, Bt) => {
            const kt = await (null === (rt = nk.current) || void 0 === rt ? void 0 : rt.tryRestoreHandle());
            !tt && kt && (Dk(!0), null === (Bt = nk.current) || void 0 === Bt || Bt.startWhenReady())
          })(), () => {
            tt = !0
          }
        }), [Jt, et, dk]), (0, kt.useEffect)((() => {
          var tt;
          Jt || (null === (tt = nk.current) || void 0 === tt || tt.stopContinuousSync(), Wk(!1), xB.current && (xB.current = !1, (0, Dt.e)()))
        }), [Jt, Wk]);
        const vS = (0, kt.useCallback)((async () => {
            if (dk && nk.current) try {
              if (!await nk.current.linkFolder()) return;
              Dk(!0), await nk.current.startWhenReady()
            } catch (tt) {
              console.error("[WorldCodeDirectorySync] Link failed", tt), ik({
                message: US("codeEditor:directorySyncError"),
                type: "warning"
              })
            }
          }), [dk, US]),
          IS = (0, kt.useCallback)((async () => {
            nk.current && await nk.current.unlinkFolder()
          }), []),
          GS = (0, kt.useCallback)((() => {
            dk ? Yk ? IS() : vS() : pt.NotificationProvider.showAlertPopup({
              title: "codeEditor:directorySyncUnsupported",
              subtitle: "codeEditor:directorySyncUnsupportedBody",
              confirmText: "general:ok",
              middleScreenPopupContainerClassName: lt.b
            })
          }), [dk, Yk, vS, IS]),
          RS = {
            chat: Qr && jr,
            console: XS.shown,
            worldView: "hidden" !== TS,
            docs: ir,
            ai: zS
          },
          ES = wB(Fr.filter((tt => RS[tt]))),
          tN = tt => ES.includes(tt),
          rN = tN("worldView") && !(et && null !== (0, Tk.O)(pr)),
          BN = tt => RS[tt] && !tN(tt),
          kN = (tt, rt) => () => {
            BN(tt) ? vr(tt) : rt()
          },
          SN = sS && BN("docs") ? "docs" : CS && BN("ai") && "ai";
        (0, kt.useEffect)((() => {
          SN && vr(SN)
        }), [SN]);
        const NN = (0, Ct.jsx)(Lk, {
            shown: TS,
            inView: rN,
            setShown: uS,
            canInsertCode: !!tB && !lB,
            unlock: et ? Ak : qk
          }),
          gN = (0, Ct.jsx)(kt.Suspense, {
            fallback: (0, Ct.jsx)("div", {
              className: "DocsPanel",
              children: (0, Ct.jsx)(Zt.c, {})
            }),
            children: (0, Ct.jsx)(Rk, {
              popOutDocs: dS,
              hideDocs: xS,
              tutorialEnabled: !!tB
            })
          }),
          LN = zS && (0, Ct.jsx)(kt.Suspense, {
            fallback: (0, Ct.jsx)("div", {
              className: "CodeEditorPanelLoading",
              children: (0, Ct.jsx)(Zt.c, {})
            }),
            children: (0, Ct.jsx)(Ek, {
              target: Gr,
              chatKey: `${XB.gameNameWithVariation}/${XB.lobbyName}/aiHelper`,
              historyKey: `${XB.gameNameWithVariation}/${XB.lobbyName}/${Gr.key}`,
              schematicId: bB,
              files: Gr.codeBlock ? PS : PB,
              activePath: Gr.codeBlock ? wk.d : qB,
              canEdit: !!tB && (Gr.codeBlock ? !!Gt.current : !lB),
              isLoaded: null !== OB,
              errors: Jr,
              errorCount: qr,
              applyFiles: Gr.codeBlock ? OS : hS,
              submit: bS,
              testRun: mS,
              close: yS,
              goToLine: Gr.codeBlock ? cS : WS,
              openWorldCode: Gr.codeBlock ? pS : void 0,
              readWorldCode: Gr.codeBlock ? jS : void 0,
              viewChunk: tS,
              viewGameState: rS,
              openTarget: tB ? aS : void 0,
              draft: Tr,
              onDraftUsed: lS,
              selection: oS,
              onSelectionUsed: HS
            }, Gr.key)
          }),
          YN = et && "hidden" !== TS,
          DN = {
            CodeEditorLight: xr,
            WorldShown: rN,
            WorldTouchControl: "touchControls" === mr
          },
          dN = (0, Ct.jsxs)(Ct.Fragment, {
            children: [(0, Ct.jsx)(yB.h, {
              tooltipInner: US(rB ? "codeEditor:exportTooltip" : "codeEditor:exportOwnerOnly"),
              delayShow: rB ? void 0 : 0,
              hideTooltip: "exportButton" === BB,
              children: (0, Ct.jsx)(FB.i, {
                tutorial: "welcome",
                step: "exportButton",
                text: US("codeEditor:tutorialExport"),
                enabled: !!tB,
                children: (0, Ct.jsx)(Wt.l, {
                  className: "CodeEditorButton",
                  disabled: !rB,
                  onClick: () => {
                    vk()
                  },
                  padDestructive: !0,
                  children: US("codeEditor:exportWorld")
                })
              })
            }), rB && Date.now() < Date.UTC(2027, 0, 1) && (0, Ct.jsx)(uB, {
              onExport: vk
            }), (0, Ct.jsx)(mk, {
              Nn: TS,
              setWorld: uS,
              toggleWorld: JS,
              aiShown: zS,
              closeAi: yS
            })]
          }),
          xN = tB && (0, Ct.jsx)(yB.h, {
            tooltipInner: US("codeEditor:helpTooltip"),
            hideTooltip: "helpButton" === BB,
            children: (0, Ct.jsx)(FB.i, {
              tutorial: "welcome",
              step: "helpButton",
              text: US("codeEditor:tutorialHelpButton"),
              placement: "bottom",
              children: (0, Ct.jsx)(Wt.g, {
                className: "CodeEditorHelpButton",
                ariaLabel: US("codeEditor:helpTooltip"),
                onClick: () => {
                  (0, pB.e)("helpButton"), pt.NotificationProvider.showCustomPopup({
                    body: tt => (0, Ct.jsx)(aB, {
                      close: tt
                    }),
                    unlockPointerKey: "codeEditorTutorials",
                    middleScreenPopupContainerClassName: lt.b
                  })
                },
                children: (0, Ct.jsx)("div", {
                  className: "CodeEditorHelpButtonInner",
                  children: (0, Ct.jsx)(yt.b, {
                    name: "circle-question"
                  })
                })
              })
            })
          }),
          nN = (0, Ct.jsxs)(Ct.Fragment, {
            children: [(0, Ct.jsx)(FB.b, {
              tutorial: "welcome",
              step: "codeBlockIntro",
              text: US("codeEditor:tutorialCodeBlockIntro"),
              enabled: !!tB && !et
            }), (0, Ct.jsx)(FB.b, {
              tutorial: "welcome",
              step: "worldCodeIntro",
              text: (0, Ct.jsxs)(Ct.Fragment, {
                children: [(0, Ct.jsx)("p", {
                  children: US("codeEditor:tutorialWorldCodeWelcome")
                }), (0, Ct.jsxs)("ul", {
                  className: "TutorialStepList",
                  children: [(0, Ct.jsx)("li", {
                    children: US("codeEditor:tutorialWorldCodeUseSetUp")
                  }), (0, Ct.jsx)("li", {
                    children: US("codeEditor:tutorialWorldCodeUseReact")
                  }), (0, Ct.jsx)("li", {
                    children: US("codeEditor:tutorialWorldCodeUseRun")
                  })]
                })]
              }),
              enabled: !!tB && et
            }), (0, Ct.jsx)(Vt, {
              peers: null !== (rt = null === OB || void 0 === OB ? void 0 : OB.peers) && void 0 !== rt ? rt : []
            }), (0, Ct.jsxs)("div", {
              className: Qt()("CodeEditorMainArea", {
                WorldCovers: rN && "expanded" === TS,
                WorldCoversWhenNarrow: rN && "shown" === TS
              }),
              children: [(0, Ct.jsxs)(hB, {
                panels: {
                  chat: RS.chat && {
                    content: (0, Ct.jsx)(oB, {
                      inputRef: hr
                    }),
                    close: qS
                  },
                  console: RS.console && {
                    content: XS.render(),
                    close: XS.close
                  },
                  worldView: RS.worldView && {
                    content: NN,
                    close: AS
                  },
                  docs: RS.docs && {
                    content: gN,
                    close: sS ? void 0 : xS
                  },
                  ai: RS.ai && {
                    content: LN,
                    close: CS ? void 0 : yS
                  }
                },
                worldExpanded: "expanded" === TS,
                children: [et && (0, Ct.jsx)(ot, {
                  schematics: VB.assets,
                  onManageSchematic: tt => {
                    tB && pt.NotificationProvider.showCustomPopup({
                      body: rt => (0, Ct.jsx)(Wr, {
                        initialPath: tt,
                        onChanged: AB,
                        onClose: rt
                      }),
                      unlockPointerKey: "worldCodeSchematics",
                      middleScreenPopupContainerClassName: lt.b
                    })
                  },
                  files: PB,
                  activePath: qB,
                  canEdit: !!tB,
                  directoryLinked: Yk,
                  pluginNames: null !== wS && void 0 !== wS ? wS : NS,
                  activePluginName: lB,
                  activePluginFile: vB,
                  onSelect: Ok,
                  onSelectPlugin: jk,
                  onToggleDirectorySync: GS,
                  onCreate: tt => {
                    Nk.current = tt, Lt.gameBridge.send("sendCodeCollab", {
                      VB: jt.c.CreateFile,
                      TB: (0, jt.z)({
                        kind: "lobby",
                        path: EB.current
                      }),
                      Kx: tt
                    })
                  },
                  onRename: (tt, rt) => {
                    EB.current === tt && (gk.current = {
                      fromPath: tt,
                      toPath: rt
                    }, zB(rt)), Lt.gameBridge.send("sendCodeCollab", {
                      VB: jt.c.RenameFile,
                      TB: (0, jt.z)({
                        kind: "lobby",
                        path: EB.current
                      }),
                      Kx: tt,
                      Zx: rt
                    })
                  },
                  onRenameFolder: (tt, rt) => {
                    const [Bt] = (0, Pt.n)([EB.current], tt, rt);
                    Bt && (gk.current = {
                      fromPath: Bt[0],
                      toPath: Bt[1]
                    }, zB(Bt[1])), Lt.gameBridge.send("sendCodeCollab", {
                      VB: jt.c.RenameFolder,
                      TB: (0, jt.z)({
                        kind: "lobby",
                        path: EB.current
                      }),
                      Kx: tt,
                      Zx: rt
                    })
                  },
                  onDelete: hk
                }), (0, Ct.jsx)(kt.Suspense, {
                  fallback: (0, Ct.jsx)("div", {
                    className: "CodeEditorContent",
                    children: (0, Ct.jsx)(Zt.c, {})
                  }),
                  children: (0, Ct.jsx)(Gk, {
                    isLobbyCode: et,
                    code: OB ? OB.doc : Ht.current,
                    files: et ? PB : void 0,
                    activePath: et ? qB : void 0,
                    pluginName: lB,
                    pluginFile: vB,
                    pluginSource: lB && vB ? null === (Bt = ut.g[lB]) || void 0 === Bt ? void 0 : Bt.files[vB] : void 0,
                    onChange: DS,
                    canEditCode: tB,
                    setTemporaryMessage: ik,
                    onEscape: lk,
                    showTooltips: gr,
                    lightMode: xr,
                    collabState: OB,
                    setActiveDocReplacer: QS,
                    showAiHints: Er && Ur,
                    canAiChangeCode: ZS,
                    consoleStore: fS,
                    onRemoteDocChange: tt => {
                      var rt;
                      (Ht.current = tt, et) ? (cB((rt => ({
                        ...rt,
                        [EB.current]: tt
                      }))), null === (rt = nk.current) || void 0 === rt || rt.onDocTextChanged(EB.current, tt)) : Hr(tt)
                    }
                  })
                })]
              }), (0, Ct.jsx)("div", {
                className: Qt()("CodeEditorMessage", {
                  CodeEditorMessageHidden: !Nr.message,
                  CodeEditorMessageSuccess: "success" === Nr.type
                }),
                children: Nr.message && (0, Ct.jsx)(Ut.d, {
                  level: 2,
                  className: "CodeEditorMessageText",
                  children: Nr.message
                })
              })]
            }), !et && tB && Gt.current && (0, Ct.jsx)(Kr, {
              length: er.length
            }), et && tB && !lB && (0, Ct.jsx)(Kr, {
              length: null !== (Xt = null === (st = PB[qB]) || void 0 === st ? void 0 : st.length) && void 0 !== Xt ? Xt : 0,
              worldCodeOtherFilesLength: (0, Pt.p)(PB, qB)
            }), (null === rk || void 0 === rk ? void 0 : rk.fallback) && (0, Ct.jsx)(Zr, {
              fallback: rk.fallback,
              onGoToLine: WS
            }), (0, Ct.jsxs)("div", {
              className: "CodeEditorButtons",
              "data-pad-hint-bar-avoid": !0,
              children: [(0, Ct.jsx)(yB.h, {
                tooltipInner: US(xr ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                placement: "top",
                children: (0, Ct.jsx)(Wt.g, {
                  className: "CodeEditorButton CodeEditorThemeButton",
                  ariaLabel: US(xr ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                  onClick: () => {
                    nr(!xr)
                  },
                  children: (0, Ct.jsx)(yt.b, {
                    name: xr ? "moon" : "sun-bright"
                  })
                })
              }), (0, Ct.jsx)(yB.h, {
                tooltipInner: US(YN ? "codeEditorWorld:submitCodeTooltip" : "codeEditor:submitCodeTooltip"),
                placement: "top",
                children: (0, Ct.jsx)(Wt.l, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    zk(YN), YN && vr("worldView")
                  },
                  padDefaultFocus: !0,
                  children: US("codeEditor:submitCode")
                })
              }), (0, Ct.jsxs)(pk, {
                forceOpen: gB,
                children: [(0, Ct.jsx)(FB.i, {
                  tutorial: SB,
                  step: ir ? "hideDocsButton" : "docsButton",
                  text: US(ir ? "codeEditor:tutorialHideDocs" : "codeEditor:tutorialDocs"),
                  enabled: !!tB,
                  placement: "top",
                  waitForClick: !0,
                  onPrevious: ir && "welcome" === SB ? xS : void 0,
                  children: (0, Ct.jsx)(ak, {
                    id: "docs",
                    shown: tN("docs"),
                    toggle: kN("docs", (() => {
                      (0, pB.e)(ir ? "hideDocsButton" : "docsButton"), Xr(!ir), Vr(!1)
                    }))
                  })
                }), jr && (0, Ct.jsx)(ak, {
                  id: "chat",
                  shown: tN("chat"),
                  toggle: kN("chat", (() => {
                    Or.current = !Qr, wr(!Qr)
                  }))
                }), fS && (0, Ct.jsx)(ak, {
                  id: "console",
                  shown: tN("console"),
                  toggle: kN("console", XS.toggle)
                }), (0, Ct.jsx)(ak, {
                  id: "worldView",
                  className: "CodeEditorWorldEntry",
                  shown: rN,
                  toggle: kN("worldView", JS)
                })]
              }), Er && (0, Ct.jsx)(FB.i, {
                tutorial: YB,
                step: Cr ? "hideAiHelperButton" : "aiHelperButton",
                text: US(Cr ? "codeEditorAiTutorial:hideAiHelperButton" : "welcome" === YB ? "codeEditorAiTutorial:welcomeAiHelperButton" : "codeEditorAiTutorial:aiHelperButton"),
                enabled: !!tB,
                placement: "top",
                waitForClick: !0,
                onPrevious: Cr && "welcome" === YB ? nS : void 0,
                children: (0, Ct.jsx)(iS, {
                  className: "CodeEditorButton",
                  onClick: kN("ai", (() => {
                    (0, pB.e)(Cr ? "hideAiHelperButton" : "aiHelperButton"), Vr(!Cr), Xr(!1)
                  })),
                  children: Cr && !BN("ai") ? "Hide AI Helper" : MS ? "Fix error with AI" : "AI Helper"
                })
              }), (0, Ct.jsx)(yB.h, {
                tooltipInner: US("codeEditor:formatCodeTooltip"),
                placement: "top",
                children: (0, Ct.jsx)(Wt.g, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    St.g.Fx("FormatCode")
                  },
                  children: US("codeEditor:formatCode")
                })
              }), (0, Ct.jsx)(yB.h, {
                tooltipInner: US("codeEditor:copyCodeTooltip"),
                placement: "top",
                children: (0, Ct.jsx)(Wt.g, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    navigator.clipboard.writeText(Ht.current).then((() => {
                      ik({
                        message: "Successfully copied code to clipboard",
                        type: "success"
                      })
                    })).catch((() => {
                      ik({
                        message: "Failed to copy code to clipboard",
                        type: "warning"
                      })
                    }))
                  },
                  children: US("codeEditor:copyCode")
                })
              }), (0, Ct.jsx)(yB.h, {
                tooltipInner: US(gr ? "codeEditor:hideTooltipsTooltip" : "codeEditor:showTooltipsTooltip"),
                placement: "top",
                children: (0, Ct.jsx)(Wt.g, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    Yr(!gr)
                  },
                  children: US(gr ? "codeEditor:hideTooltips" : "codeEditor:showTooltips")
                })
              }), !et && (0, Ct.jsx)(yB.h, {
                tooltipInner: US("codeEditor:worldCodeTooltip"),
                placement: "top",
                hideTooltip: "worldCodeButton" === BB,
                children: (0, Ct.jsx)(FB.i, {
                  tutorial: "welcome",
                  step: "worldCodeButton",
                  text: US("codeEditor:tutorialWorldCodeButton"),
                  enabled: !!tB,
                  placement: "top",
                  waitForClick: !0,
                  children: (0, Ct.jsx)(Wt.D, {
                    className: "CodeEditorButton",
                    onClick: () => {
                      "worldCodeButton" === BB && ((0, pB.e)("worldCodeButton"), dB.current = !0), St.g.Fx("EditLobbyCode", {
                        pos: vt
                      })
                    },
                    children: US("codeEditor:worldCode")
                  })
                })
              }), (et || Bk || Er) && (0, Ct.jsx)(yB.h, {
                tooltipInner: US("codeEditor:moreOptionsTooltip"),
                placement: "top",
                children: (0, Ct.jsx)(Wt.g, {
                  className: "CodeEditorButton CodeEditorMoreButton",
                  onClick: () => {
                    fB(!0)
                  },
                  children: (0, Ct.jsx)(yt.b, {
                    name: "ellipsis"
                  })
                })
              })]
            }), WB && (0, Ct.jsx)(Ft.b, {
              middleScreenPopupContainerClassName: "CodeEditorMoreOptionsPopup",
              close: () => {
                fB(!1)
              },
              body: (0, Ct.jsx)(mB, {
                engine: Bk,
                onSetEngine: YS,
                aiHints: Er ? {
                  shown: Ur,
                  setShown: Mr
                } : null,
                isWorldCode: et,
                variation: QB ? {
                  name: UB,
                  setName: MB,
                  reload: LS
                } : null
              })
            })]
          });
        return et ? Jt && (0, Ct.jsxs)(uk.b, {
          className: Qt()("CodeEditorBg", DN),
          bleed: !0,
          "data-taps-while-playing": "",
          children: [(0, Ct.jsx)(Jk.h, {
            children: (0, Ct.jsxs)("div", {
              className: "CodeEditorBarControls",
              children: [dN, xN]
            })
          }), nN]
        }) : (0, Ct.jsxs)(Mt.d, {
          className: Qt()("CodeEditorBg", DN),
          close: yk,
          escDoesExit: !1,
          show: Jt,
          togglePointerLock: !1,
          tapsWhilePlaying: !0,
          globallyUniqueKey: "CodeBlockEditor",
          children: [(0, Ct.jsx)("div", {
            className: "CodeEditorTitle",
            children: "Code Block"
          }), (0, Ct.jsxs)("div", {
            className: "CodeEditorTopBar",
            children: [(0, Ct.jsx)("div", {
              className: "CodeEditorTopLeft",
              children: dN
            }), (0, Ct.jsxs)("div", {
              className: "CodeEditorTopRight",
              children: [xN, (0, Ct.jsx)(yB.h, {
                tooltipInner: US("codeEditor:closeTooltip"),
                children: (0, Ct.jsx)("div", {
                  className: "CodeEditorCloseButtonClickZone",
                  onClick: () => {
                    yk()
                  },
                  children: (0, Ct.jsx)(Wt.k, {
                    className: "CodeEditorCloseButton"
                  })
                })
              })]
            })]
          }), nN]
        })
      }))
  },
  42659: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => xt,
      g: () => dt
    });
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(1902),
      Lt = Bt(1338);
    const Yt = 200,
      Dt = 160;

    function dt() {
      return window.matchMedia("(max-width: 900px)").matches
    }

    function xt(tt) {
      let {
        side: rt,
        defaultSize: Bt,
        covers: St,
        onClose: dt,
        className: xt,
        children: nt
      } = tt;
      const Ut = (0, kt.useRef)(null),
        [Mt, it] = (0, kt.useState)(null),
        [Wt, ft] = (0, kt.useState)(Bt);
      Wt !== Bt && (ft(Bt), it(null));
      const Kt = (0, kt.useRef)(null),
        Zt = "top" === rt || "bottom" === rt,
        Xt = tt => Zt ? tt.clientY : tt.clientX,
        Qt = () => {
          Kt.current = null
        };
      return (0, Lt.jsxs)("div", {
        ref: Ut,
        className: Nt()("ResizableSidePanel", rt && `ResizableSidePanel-${rt}`, xt, {
          Covers: "always" === St,
          CoversWhenNarrow: "narrow" === St,
          Dragged: null !== Mt
        }),
        style: {
          [Zt ? "height" : "width"]: null !== Mt && void 0 !== Mt ? Mt : Bt
        },
        children: [nt, rt && (0, Lt.jsx)("div", {
          className: "ResizableSidePanelHandle",
          role: "separator",
          "aria-orientation": Zt ? "horizontal" : "vertical",
          onPointerDown: tt => {
            if (0 !== tt.button) return;
            tt.preventDefault();
            const rt = Ut.current,
              Bt = Array.from(rt.parentElement.children).reduce(((tt, Bt) => {
                const kt = getComputedStyle(Bt);
                if (Bt === rt || "0" === kt.flexGrow) return tt;
                const St = Zt ? kt.minHeight : kt.minWidth,
                  Nt = parseFloat(St);
                "auto" === St || St.endsWith("px") || console.warn(`ResizableSidePanel: a neighbour's minimum ${St} isn't a length, so it may be squeezed`);
                const gt = Math.max(Dt, Nt || 0);
                return tt + Math.max(0, (tt => Zt ? tt.clientHeight : tt.clientWidth)(Bt) - gt)
              }), 0),
              kt = Zt ? rt.offsetHeight : rt.offsetWidth,
              St = Math.min(Yt, kt),
              Nt = Math.max(St, kt + Bt);
            Kt.current = {
              start: Xt(tt),
              startSize: kt,
              minSize: St,
              maxSize: Nt
            }, tt.currentTarget.setPointerCapture(tt.pointerId)
          },
          onPointerMove: tt => {
            const Bt = Kt.current;
            if (!Bt) return;
            const kt = "right" === rt || "bottom" === rt ? Bt.start - Xt(tt) : Xt(tt) - Bt.start;
            it(Math.min(Bt.maxSize, Math.max(Bt.minSize, Bt.startSize + kt)))
          },
          onPointerUp: Qt,
          onPointerCancel: Qt,
          onLostPointerCapture: Qt
        }), dt && (0, Lt.jsx)(gt.k, {
          className: "ResizableSidePanelClose",
          onClick: dt
        })]
      })
    }
  },
  42667: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => St
    });
    var kt = Bt(42586);

    function St(tt, rt) {
      var Bt;
      const kt = Nt(tt, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]),
        St = null === (Bt = /^([\w$.]+) (?:needs|couldn't|didn't|isn't a function)/.exec(kt)) || void 0 === Bt ? void 0 : Bt[1],
        gt = St && void 0 !== rt ? function(tt, rt) {
          const Bt = rt.replace(/[$.]/g, "\\$&"),
            kt = new RegExp(`(^|[^\\w$.])${Bt}\\s*\\(`),
            St = tt.split("\n").flatMap(((tt, rt) => kt.test(tt) ? [rt + 1] : []));
          return 1 === St.length ? St[0] : void 0
        }(rt, St) : void 0;
      return gt ? {
        text: Nt(tt, !1),
        line: gt
      } : {
        text: kt
      }
    }

    function Nt(tt, rt) {
      const Bt = tt.replace(kt.k, ""),
        [St, ...Nt] = Bt.split("\n"),
        {
          when: gt,
          rest: Lt
        } = function(tt) {
          const rt = /^Error in world code init:\s*/.exec(tt);
          if (rt) return {
            when: "when your world started",
            rest: tt.slice(rt[0].length)
          };
          const Bt = /^World code (?:error|could not start):\s*/.exec(tt);
          if (Bt) return {
            when: "",
            rest: tt.slice(Bt[0].length)
          };
          const kt = /^World code (\w+):\s*/.exec(tt);
          return kt ? {
            when: `in ${kt[1]}`,
            rest: tt.slice(kt[0].length)
          } : {
            when: "",
            rest: tt
          }
        }(St.trim()),
        Yt = gt && rt ? ` ${gt}` : "",
        Dt = /(?:ApiError:\s*)?(\w+) didn't work/.exec(Lt);
      if (Dt) {
        var dt, xt, nt, Ut, Mt;
        const tt = /^Invalid argument #(\d+)(?:\s*\(([^)]*)\))?:?\s*(.*)$/.exec(null !== (dt = null === (xt = Nt[0]) || void 0 === xt ? void 0 : xt.trim()) && void 0 !== dt ? dt : ""),
          rt = null === (nt = /^Expected(?: type)?:?\s*(.*)$/.exec(null !== (Ut = null === (Mt = Nt[1]) || void 0 === Mt ? void 0 : Mt.trim()) && void 0 !== Ut ? Ut : "")) || void 0 === nt ? void 0 : nt[1],
          Bt = rt ? function(tt) {
            const rt = tt.split(/\s+or\s+/)[0].trim();
            return /^(a|an|the)\s/i.test(rt) || !/^[a-z]/i.test(rt) ? rt : `${/^[aeiou]/i.test(rt)?"an":"a"} ${rt}`
          }(rt) : void 0;
        return Bt && null !== tt && void 0 !== tt && tt[3] ? `api.${Dt[1]} needs ${Bt}, but it got ${tt[3]}${Yt}.` : tt ? `api.${Dt[1]} couldn't use its ${it=Number(tt[1]),1===it?"first":2===it?"second":3===it?"third":4===it?"fourth":`#${it}`} argument${Yt}.${Bt?` It needs ${Bt}.`:""}` : `api.${Dt[1]} didn't work${Yt}.`
      }
      var it;
      const Wt = /TypeError:\s*(?:(.+?) is )?not a function/.exec(Lt);
      if (Wt) return Wt[1] ? `${Wt[1]} isn't a function${Yt}. Check its name is spelt exactly right.` : `Your code called something that isn't a function${Yt}. Check each name it calls is spelt exactly right.`;
      const ft = /ReferenceError:\s*'?([^'\s]+)'? is not defined/.exec(Lt);
      if (ft) return `${ft[1]} isn't defined${Yt}. Check the spelling, or create it before using it.`;
      const Kt = /TypeError:\s*[Cc]annot read propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(reading '([^']+)'\))?/.exec(Lt);
      if (Kt) {
        var Zt;
        const tt = null !== (Zt = Kt[1]) && void 0 !== Zt ? Zt : Kt[3];
        return `Your code tried to read${tt?` .${tt}`:" something"} from ${Kt[2]}${Yt}: a value it expected wasn't there.`
      }
      const Xt = /TypeError:\s*[Cc]annot set propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(setting '([^']+)'\))?/.exec(Lt);
      if (Xt) {
        var Qt;
        const tt = null !== (Qt = Xt[1]) && void 0 !== Qt ? Qt : Xt[3];
        return `Your code tried to set ${tt?`.${tt}`:"something"} on ${Xt[2]}${Yt}: a value it expected wasn't there.`
      }
      const wt = /TypeError:\s*[Cc]annot create property '([^']+)' on (number|string|boolean|bigint) '(.*)'/.exec(Lt);
      if (wt) {
        const [, tt, rt, Bt] = wt, {
          thing: kt,
          kind: St
        } = function(tt, rt) {
          return "string" === tt ? {
            thing: `the text "${rt}"`,
            kind: "text"
          } : "boolean" === tt ? {
            thing: `the value ${rt}`,
            kind: "true or false"
          } : {
            thing: `the number ${rt}`,
            kind: "a number"
          }
        }(rt, Bt);
        return `Your code tried to give ${kt} a .${tt}${Yt}, but ${St} can't hold anything.`
      }
      return /RangeError:\s*Maximum call stack size exceeded|InternalError:\s*stack overflow/.test(Lt) ? `A function kept calling itself and never stopped${Yt}.` : `Your code hit an error${Yt}: ${Lt.replace(/^\w*Error:\s*/,"")}`
    }
  },
  42632: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Yt,
      d: () => Lt,
      e: () => gt
    });
    var kt = Bt(42634),
      St = Bt(42641),
      Nt = Bt(1338);
    const gt = new kt.d("aiHelperMistralSafetyCheck"),
      Lt = new St.c((() => {
        gt.set(!0)
      }), {
        title: "aiHelperSafetyCheck:title",
        confirmText: "aiHelperSafetyCheck:turnOn",
        notice: async () => {
          const {
            WorldCodeAiMistralNotice: tt
          } = await Bt.e(195).then((() => Bt(10534)));
          return (0, Nt.jsx)(tt, {})
        },
        optOut: {
          cancelText: "aiHelperSafetyCheck:noThanks",
          decline: () => {
            gt.set(!1)
          }
        }
      });
    async function Yt() {
      return null !== await gt.refresh() ? gt.get() : null === gt.getPlayer() ? (console.warn("AI Helper: the safety check was asked about while no login was settled"), null) : (await Lt.ask(), gt.get())
    }
  },
  42641: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => St
    });
    var kt = Bt(42609);
    class St {
      constructor(tt, rt) {
        this.accept = tt, this.popup = rt, this.isAsking = !1, this.closePopup = null
      }
      async ask() {
        if (this.isAsking) return !1;
        this.isAsking = !0;
        try {
          var tt, rt;
          const [{
            NotificationProvider: Nt
          }, gt] = await Promise.all([Promise.resolve().then((() => Bt(1781))), this.popup.notice()]), Lt = Nt.showPromptPopup({
            title: this.popup.title,
            subtitle: gt,
            confirmText: this.popup.confirmText,
            cancelText: null !== (tt = null === (rt = this.popup.optOut) || void 0 === rt ? void 0 : rt.cancelText) && void 0 !== tt ? tt : "general:cancel",
            tone: void 0 === this.popup.optOut ? "default" : "neutral",
            disablePressBackgroundToClose: void 0 !== this.popup.optOut,
            middleScreenPopupContainerClassName: kt.b
          });
          this.closePopup = Lt.tearDownNotification;
          const Yt = await Lt.getResult();
          if (!0 === Yt) this.accept();
          else if (!1 === Yt) {
            var St;
            null === (St = this.popup.optOut) || void 0 === St || St.decline()
          }
          return !0 === Yt
        } finally {
          this.isAsking = !1, this.closePopup = null
        }
      }
      close() {
        return !!this.closePopup && (this.closePopup(), !0)
      }
    }
  },
  42691: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => St,
      f: () => kt
    });
    const kt = {
      key: "worldCode",
      label: "World Code",
      codeBlock: !1
    };

    function St(tt, rt, Bt) {
      return {
        key: tt,
        label: `Code block at ${rt.join(", ")}`,
        codeBlock: !0,
        pos: rt,
        canChangePos: Bt
      }
    }
  },
  42689: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => kt,
      e: () => Nt,
      h: () => gt,
      j: () => St
    });
    const kt = "code block",
      St = "World Code/";

    function Nt(tt) {
      return tt.trim().toLowerCase().startsWith(St.toLowerCase())
    }

    function gt(tt) {
      return tt.trim().slice(St.length).replace(/^\.?\//, "")
    }
  },
  42634: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Yt,
      g: () => dt
    });
    var kt = Bt(69),
      St = Bt(19),
      Nt = Bt(31);
    let gt = null;
    async function Lt() {
      var tt, rt;
      return gt ??= Promise.resolve().then((() => Bt(1375))).then((tt => tt.userContextManager)), null !== (tt = null === (rt = (await gt).peekCurrentUserContextOwner()) || void 0 === rt ? void 0 : rt.whamm) && void 0 !== tt ? tt : null
    }
    class Yt {
      constructor(tt) {
        this.storageKey = tt, this.player = null, this.accountChanges = 0, this.unsaved = new Map, this.listeners = new Set, this.listening = !1, this.subscribe = tt => (this.listen(), this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        })
      }
      get() {
        var tt, rt;
        return null === this.player ? null : null !== (tt = null !== (rt = this.unsaved.get(this.player)) && void 0 !== rt ? rt : this.readAnswers()[this.player]) && void 0 !== tt ? tt : null
      }
      getPlayer() {
        return this.player
      }
      async refresh() {
        this.listen();
        const tt = this.accountChanges,
          rt = await Lt().catch((tt => (console.error(`AI Helper: couldn't look up the player for ${this.storageKey}`, tt), null)));
        return null !== rt && rt !== this.player && tt === this.accountChanges && (this.player = rt, this.notify()), this.get()
      }
      set(tt) {
        null !== this.player ? (Nt.i.setItem(this.storageKey, {
          ...this.readAnswers(),
          [this.player]: tt
        }) ? this.unsaved.delete(this.player) : this.unsaved.set(this.player, tt), this.notify()) : console.warn(`AI Helper: ${this.storageKey} answered before the player was known`)
      }
      readAnswers() {
        const tt = Nt.i.getItem(this.storageKey);
        return null !== tt && "object" === typeof tt ? tt : {}
      }
      listen() {
        this.listening || (this.listening = !0, window.addEventListener("storage", (() => {
          this.notify()
        })), St.g.subscribe("userContextUpdated", (() => {
          this.accountChanges++, null !== this.player && (this.player = null, this.notify()), this.refresh()
        })))
      }
      notify() {
        for (const tt of this.listeners) tt()
      }
    }

    function Dt(tt) {
      return {
        answer: tt.get(),
        hasPlayer: null !== tt.getPlayer()
      }
    }

    function dt(tt) {
      const [rt, Bt] = (0, kt.useState)((() => Dt(tt)));
      return (0, kt.useEffect)((() => {
        const rt = tt.subscribe((() => {
          Bt(Dt(tt))
        }));
        return tt.refresh(), rt
      }), [tt]), rt
    }
  },
  42646: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => gt,
      e: () => Dt,
      i: () => dt,
      m: () => Mt,
      o: () => xt,
      p: () => Yt,
      r: () => nt,
      s: () => Ut,
      u: () => it
    });
    var kt = Bt(69),
      St = Bt(31),
      Nt = Bt(112);
    class gt {
      constructor(tt, rt, Bt) {
        let kt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this.storageKey = tt, this.defaultValue = rt, this.parse = Bt, this.canChange = kt, this.value = null, this.listeners = new Set, this.get = () => {
          if (!this.canChange) return this.defaultValue;
          var tt;
          null === this.value && (this.value = null !== (tt = this.parse(St.i.getItem(this.storageKey))) && void 0 !== tt ? tt : this.defaultValue);
          return this.value
        }, this.set = tt => {
          this.value = tt, St.i.setItem(this.storageKey, tt);
          for (const rt of this.listeners) rt(tt)
        }
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
    }

    function Lt(tt) {
      return "boolean" === typeof tt ? tt : null
    }
    const Yt = new gt("codeEditorLightMode", !1, Lt),
      Dt = new gt("codeEditorAiHints", !0, Lt),
      dt = new gt("codeEditorAiKeySafetyCheck", !0, Lt, Nt.featureFlags.isOwnTopLevelSite),
      xt = new gt("codeEditorErrorNotes", !0, Lt),
      nt = new gt("codeEditorLogNotes", !1, Lt),
      Ut = new gt("codeEditorWhatRan", !1, Lt),
      Mt = new gt("codeEditorConsoleShown", !0, Lt);

    function it(tt) {
      const [rt, Bt] = (0, kt.useState)(tt.get);
      return (0, kt.useEffect)((() => {
        const rt = tt.subscribe(Bt);
        return Bt(tt.get()), rt
      }), [tt]), [rt, tt.set]
    }
  },
  42609: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => kt
    });
    const kt = "CodeEditorPopup"
  },
  42651: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Dt,
      g: () => Yt
    });
    var kt = Bt(1781),
      St = Bt(42632),
      Nt = Bt(42646),
      gt = Bt(42609);

    function Lt(tt, rt, Bt) {
      tt ? Bt(!0) : kt.NotificationProvider.showPromptPopup({
        title: rt,
        confirmText: "general:yes",
        tone: "destructive",
        cancelText: "general:no",
        middleScreenPopupContainerClassName: gt.b
      }).getResult().then((tt => {
        !0 === tt && Bt(!1)
      }))
    }

    function Yt(tt) {
      Lt(tt, "aiHelperSafetyCheck:offWarning", (tt => {
        St.e.set(tt)
      }))
    }

    function Dt(tt) {
      Lt(tt, "codeEditorAiKeySafetyCheck:offWarning", Nt.i.set)
    }
  },
  42669: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => St,
      g: () => Nt,
      j: () => gt
    });
    var kt = Bt(42586);

    function St(tt, rt) {
      return "errors" === rt ? (0, kt.m)(tt.kind) : "logs" !== rt || ("log" === tt.kind || "result" === tt.kind)
    }

    function Nt(tt) {
      return "pending" === tt.verdict
    }

    function gt(tt) {
      return tt.findLast((tt => !Nt(tt)))
    }
  },
  42678: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Nt
    });
    var kt = Bt(42586);

    function St(tt) {
      var rt;
      let {
        kind: Bt,
        text: kt,
        callback: St,
        codeBlock: Nt,
        location: gt
      } = tt;
      return JSON.stringify([Bt, null !== St && void 0 !== St ? St : null, null !== Nt && void 0 !== Nt ? Nt : null, gt ? [gt.path, gt.line, null !== (rt = gt.column) && void 0 !== rt ? rt : null] : null, kt])
    }
    class Nt {
      constructor() {
        this.nextEntryId = 1, this.outputRunEntryIds = new Map
      }
      forgetRepeats() {
        this.outputRunEntryIds.clear()
      }
      add(tt, rt, Bt, Nt, gt, Lt) {
        var Yt, Dt;
        const dt = function(tt, rt) {
            return "log" === tt ? rt.replace(/^Log: /, "") : "error" === tt ? rt.replace(kt.k, "") : rt
          }(Bt.kind, Nt),
          xt = null !== (Yt = Bt.repeats) && void 0 !== Yt ? Yt : 1,
          nt = null === (Dt = Bt.codeBlock) || void 0 === Dt ? void 0 : Dt.pos,
          Ut = St({
            kind: Bt.kind,
            text: dt,
            callback: Bt.callback,
            codeBlock: nt,
            location: Bt.location
          }),
          Mt = this.outputRunEntryIds.get(Ut),
          it = void 0 === Mt ? -1 : tt.findIndex((tt => tt.id === Mt));
        if (-1 !== it) {
          const Bt = {
            ...tt[it],
            count: tt[it].count + xt,
            lastAt: Lt
          };
          return {
            entries: [...tt.slice(0, it), Bt, ...tt.slice(it + 1)],
            runs: rt
          }
        }
        const Wt = {
          id: this.nextEntryId++,
          kind: Bt.kind,
          text: dt,
          ...void 0 !== Bt.callback ? {
            callback: Bt.callback
          } : {},
          ...nt ? {
            codeBlock: nt
          } : {},
          ...Bt.location ? {
            location: Bt.location
          } : {},
          count: xt,
          lastAt: Lt,
          runId: gt
        };
        if (this.outputRunEntryIds.set(Ut, Wt.id), tt.length < 500) return {
          entries: [...tt, Wt],
          runs: rt
        };
        const ft = [...tt, Wt],
          Kt = ft.findIndex((tt => {
            let {
              kind: rt
            } = tt;
            return !(0, kt.m)(rt)
          })),
          Zt = -1 === Kt ? 0 : Kt,
          Xt = ft[Zt],
          Qt = [...ft.slice(0, Zt), ...ft.slice(Zt + 1)],
          wt = St(Xt);
        return this.outputRunEntryIds.get(wt) === Xt.id && this.outputRunEntryIds.delete(wt), {
          entries: Qt,
          runs: rt.filter((tt => tt.id >= Qt[0].runId))
        }
      }
    }
  },
  42671: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Dt,
      f: () => dt
    });
    var kt = Bt(42586),
      St = Bt(5806),
      Nt = Bt(42338),
      gt = Bt(42678),
      Lt = Bt(42669),
      Yt = Bt(42680);
    const Dt = 2e4;
    const dt = new class {
      constructor(tt) {
        this.deps = tt, this.state = {
          entries: [],
          runs: [],
          activity: null
        }, this.listeners = new Set, this.errorListeners = new Set, this.stopListening = [], this.nextRunId = 1, this.entryMerger = new gt.e, this.outputLoad = null, this.lateRunId = null, this.leaveArmed = !1, this.getState = () => this.state, this.subscribe = tt => (this.listeners.add(tt), this.listen(), () => {
          this.listeners.delete(tt), this.stopIfUnheard()
        }), this.subscribeErrors = tt => (this.errorListeners.add(tt), this.listen(), () => {
          this.errorListeners.delete(tt), this.stopIfUnheard()
        })
      }
      startRun() {
        this.addRun("pending", !0), this.deps.setTimeout((() => {
          this.settleUnansweredRuns()
        }), Dt)
      }
      clear() {
        var tt, rt;
        this.entryMerger.forgetRepeats();
        const Bt = null !== (tt = null === (rt = (0, Lt.j)(this.state.runs)) || void 0 === rt ? void 0 : rt.id) && void 0 !== tt ? tt : 0,
          kt = this.state.runs.filter((tt => tt.id >= Bt));
        this.setState({
          ...this.state,
          entries: [],
          runs: kt
        })
      }
      listen() {
        this.stopListening.length > 0 || (this.stopListening = [this.deps.source.subscribeChat((tt => {
          this.addLine(tt)
        })), this.deps.source.subscribeActivity((tt => {
          this.addActivity(tt)
        }))])
      }
      stopIfUnheard() {
        if (!(this.listeners.size > 0 || this.errorListeners.size > 0)) {
          for (const tt of this.stopListening) tt();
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
      withoutEmptyRuns(tt) {
        const rt = (0, Lt.j)(this.state.runs),
          Bt = new Set(this.state.entries.map((tt => tt.runId)));
        return tt.filter((tt => (0, Lt.g)(tt) || tt === rt || Bt.has(tt.id)))
      }
      addRun(tt, rt) {
        this.armLeave();
        const Bt = "pending" === tt,
          kt = this.withoutEmptyRuns(this.state.runs),
          St = kt.findIndex(Lt.g),
          Nt = Bt || -1 === St ? kt.length : St,
          gt = Nt === kt.length ? this.nextRunId : kt[Nt].id;
        this.nextRunId++;
        const Yt = {
            id: gt,
            startedAt: this.deps.now(),
            verdict: tt,
            callbacks: [],
            mine: rt
          },
          Dt = kt.slice(Nt).map((tt => ({
            ...tt,
            id: tt.id + 1
          }))),
          dt = [...kt.slice(0, Nt), Yt, ...Dt];
        return Bt ? this.setState({
          ...this.state,
          runs: dt
        }) : this.beginOutputRun(dt, tt), gt
      }
      beginOutputRun(tt, rt) {
        this.entryMerger.forgetRepeats(), this.setState({
          ...this.state,
          runs: tt,
          activity: "notStarted" === rt ? this.state.activity : null
        })
      }
      updateRun(tt, rt) {
        const Bt = this.state.runs.map((Bt => Bt.id === tt ? {
          ...Bt,
          ...rt
        } : Bt));
        this.setState({
          ...this.state,
          runs: Bt
        })
      }
      answerRun(tt) {
        var rt, Bt, kt;
        const St = this.state.runs.at(-1),
          Nt = (null === St || void 0 === St ? void 0 : St.id) === this.lateRunId && "unchanged" === St.verdict && this.deps.now() - St.startedAt < 6e4,
          gt = null !== (rt = this.state.runs.findLast(Lt.g)) && void 0 !== rt ? rt : Nt ? St : void 0;
        if (!gt) return null;
        this.lateRunId = null;
        const Yt = null !== (Bt = null === (kt = (0, Lt.j)(this.state.runs)) || void 0 === kt ? void 0 : kt.callbacks) && void 0 !== Bt ? Bt : [];
        return this.beginOutputRun(this.state.runs.map((rt => rt === gt ? {
          ...rt,
          verdict: tt,
          callbacks: []
        } : (0, Lt.g)(rt) ? {
          ...rt,
          verdict: "unchanged",
          callbacks: Yt
        } : rt)), tt), gt.id
      }
      settleUnansweredRuns() {
        var tt, rt;
        const Bt = this.deps.now(),
          kt = this.state.runs.filter((tt => (0, Lt.g)(tt) && Bt - tt.startedAt >= Dt));
        if (0 === kt.length) {
          const tt = this.state.runs.find(Lt.g);
          return void(tt && this.deps.setTimeout((() => {
            this.settleUnansweredRuns()
          }), tt.startedAt + Dt - Bt))
        }
        const St = null !== (tt = null === (rt = (0, Lt.j)(this.state.runs)) || void 0 === rt ? void 0 : rt.callbacks) && void 0 !== tt ? tt : [];
        this.entryMerger.forgetRepeats(), this.lateRunId = kt[kt.length - 1].id;
        const Nt = this.state.runs.map((tt => kt.includes(tt) ? {
          ...tt,
          verdict: "unchanged",
          callbacks: St
        } : tt));
        this.setState({
          ...this.state,
          runs: Nt
        })
      }
      followLoad(tt, rt) {
        var Bt;
        const kt = this.outputLoad;
        if (null !== kt && tt <= kt.load && (null !== kt.runId || !rt)) return this.outputLoad = {
          ...kt,
          started: kt.started || rt
        }, this.outputLoad;
        const St = null === kt && !rt && !this.state.runs.some(Lt.g) ? null : null !== (Bt = this.answerRun("running")) && void 0 !== Bt ? Bt : this.addRun("running", !1);
        return this.outputLoad = {
          load: tt,
          runId: St,
          started: rt
        }, this.outputLoad
      }
      addLine(tt) {
        var rt;
        let {
          content: Bt,
          worldCodeOutput: Nt
        } = tt;
        if (!Nt) return;
        this.armLeave();
        const gt = void 0 === Nt.load ? null : this.followLoad(Nt.load, "started" === Nt.kind);
        if ("started" === Nt.kind) {
          var Yt;
          if (gt && null !== gt.runId) this.updateRun(gt.runId, {
            verdict: "running",
            callbacks: null !== (Yt = Nt.callbacks) && void 0 !== Yt ? Yt : [],
            mine: !0 === Nt.submittedByYou
          });
          return
        }
        const Dt = "notStarted" === Nt.kind || "error" === Nt.kind && Nt.callback === kt.j;
        gt && null !== gt.runId && Dt && !gt.started ? this.updateRun(gt.runId, {
          verdict: "failed",
          callbacks: []
        }) : "notStarted" !== Nt.kind || null !== (null === gt || void 0 === gt ? void 0 : gt.runId) && (gt || null !== this.answerRun("notStarted")) || this.addRun("notStarted", !1);
        const dt = (0, St.g)(Bt),
          xt = (0, Lt.j)(this.state.runs),
          nt = null !== (rt = null === xt || void 0 === xt ? void 0 : xt.id) && void 0 !== rt ? rt : 0,
          Ut = (0, kt.m)(Nt.kind),
          {
            entries: Mt,
            runs: it
          } = this.entryMerger.add(this.state.entries, this.state.runs, Nt, dt, nt, this.deps.now());
        if (this.setState({
            ...this.state,
            entries: Mt,
            runs: it
          }), Ut) {
          var Wt;
          const tt = {
            text: dt,
            runId: nt,
            mine: null !== (Wt = null === xt || void 0 === xt ? void 0 : xt.mine) && void 0 !== Wt && Wt
          };
          for (const rt of this.errorListeners) rt(tt)
        }
      }
      addActivity(tt) {
        let {
          load: rt,
          windowMs: Bt,
          callbacks: kt
        } = tt;
        if (this.armLeave(), this.followLoad(rt, !1).load !== rt) return;
        const St = this.deps.now(),
          Nt = {
            windowMs: Bt,
            callbacks: kt.map((tt => {
              let {
                callback: rt,
                runs: Bt,
                recentRuns: kt,
                errors: Nt,
                ms: gt,
                lastRanMsAgo: Lt
              } = tt;
              return {
                callback: rt,
                runs: Bt,
                recentRuns: kt,
                errors: Nt,
                ms: gt,
                lastRanAt: null === Lt ? null : St - Lt
              }
            })).sort(((tt, rt) => tt.callback.localeCompare(rt.callback)))
          };
        this.setState({
          ...this.state,
          activity: Nt
        })
      }
      setState(tt) {
        this.state = tt;
        for (const rt of this.listeners) rt()
      }
    }({
      source: new Yt.d,
      onNextLeave: Nt.b,
      now: Date.now,
      setTimeout: (tt, rt) => {
        window.setTimeout(tt, rt)
      }
    })
  },
  42680: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => St
    });
    var kt = Bt(19);
    class St {
      subscribeChat(tt) {
        return (0, kt.j)("chat", tt)
      }
      subscribeActivity(tt) {
        return (0, kt.j)("worldCodeCallbackActivity", tt)
      }
      subscribeRuns(tt) {
        return (0, kt.j)("codeBlockRun", tt)
      }
    }
  },
  42623: (tt, rt, Bt) => {
    Bt.d(rt, {
      A: () => Pt,
      C: () => nt,
      G: () => pt,
      J: () => Ot,
      L: () => jt,
      M: () => Ft,
      d: () => Mt,
      f: () => Yt,
      h: () => it,
      i: () => ct,
      m: () => Lt,
      n: () => dt,
      r: () => Ut,
      u: () => Wt,
      y: () => Xt,
      z: () => bt
    });
    var kt = Bt(4409),
      St = Bt(42619);
    const Nt = "bloxd-world-code-directory-sync",
      gt = "handles",
      Lt = "[INVALID SCHEMATIC PLACEHOLDER]";

    function Yt(tt, rt) {
      return `${tt}::${rt}`
    }
    const Dt = new Set(["node_modules", ".git"]);

    function dt() {
      return "undefined" !== typeof window && "function" === typeof window.showDirectoryPicker
    }

    function xt() {
      return new Promise(((tt, rt) => {
        const Bt = indexedDB.open(Nt, 1);
        Bt.onupgradeneeded = () => {
          const tt = Bt.result;
          tt.objectStoreNames.contains(gt) || tt.createObjectStore(gt)
        }, Bt.onsuccess = () => {
          tt(Bt.result)
        }, Bt.onerror = () => {
          var tt;
          rt(null !== (tt = Bt.error) && void 0 !== tt ? tt : new Error("Failed to open directory sync IndexedDB"))
        }
      }))
    }
    async function nt(tt, rt) {
      const Bt = await xt();
      try {
        await new Promise(((kt, St) => {
          const Nt = Bt.transaction(gt, "readwrite");
          Nt.objectStore(gt).put(rt, tt), Nt.oncomplete = () => {
            kt()
          }, Nt.onerror = () => {
            var tt;
            St(null !== (tt = Nt.error) && void 0 !== tt ? tt : new Error("Failed to store directory handle"))
          }
        }))
      } finally {
        Bt.close()
      }
    }
    async function Ut(tt) {
      const rt = await xt();
      try {
        return await new Promise(((Bt, kt) => {
          const St = rt.transaction(gt, "readonly").objectStore(gt).get(tt);
          St.onsuccess = () => {
            var tt;
            Bt(null !== (tt = St.result) && void 0 !== tt ? tt : null)
          }, St.onerror = () => {
            var tt;
            kt(null !== (tt = St.error) && void 0 !== tt ? tt : new Error("Failed to load directory handle"))
          }
        }))
      } finally {
        rt.close()
      }
    }
    async function Mt(tt) {
      const rt = await xt();
      try {
        await new Promise(((Bt, kt) => {
          const St = rt.transaction(gt, "readwrite");
          St.objectStore(gt).delete(tt), St.oncomplete = () => {
            Bt()
          }, St.onerror = () => {
            var tt;
            kt(null !== (tt = St.error) && void 0 !== tt ? tt : new Error("Failed to clear directory handle"))
          }
        }))
      } finally {
        rt.close()
      }
    }
    async function it(tt) {
      const rt = {
        mode: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "readwrite"
      };
      return "granted" === await tt.queryPermission(rt) || "granted" === await tt.requestPermission(rt)
    }
    async function Wt(tt) {
      if (!dt()) return null;
      try {
        const rt = await window.showDirectoryPicker({
          mode: "readwrite"
        });
        return await nt(tt, rt), rt
      } catch (rt) {
        if (function(tt) {
            return tt instanceof DOMException && "AbortError" === tt.name
          }(rt)) return null;
        throw rt
      }
    }

    function ft(tt) {
      return tt.startsWith(".") || Dt.has(tt)
    }

    function Kt(tt) {
      if (!tt) return !0;
      const rt = tt.split("/");
      for (const Bt of rt)
        if ("" === Bt || "." === Bt || ".." === Bt) return !1;
      return !0
    }
    async function Zt(tt, rt, Bt) {
      for await (const [Nt, gt] of tt.entries()) {
        if ("directory" === gt.kind) {
          if (ft(Nt)) continue;
          const tt = rt ? `${rt}/${Nt}` : Nt;
          if (!Kt(tt)) continue;
          await Zt(gt, tt, Bt);
          continue
        }
        const tt = rt ? `${rt}/${Nt}` : Nt;
        if (!(0, kt.r)(tt) && !(0, St.e)(tt)) continue;
        const Lt = await gt.getFile();
        Bt[tt] = (0, St.e)(tt) ? await mt(Lt) : await Lt.text()
      }
    }
    async function Xt(tt) {
      const rt = {};
      return await Zt(tt, "", rt), rt
    }

    function Qt(tt) {
      return !(!tt || tt !== tt.trim() || tt.startsWith("/") || tt.includes("\\") || tt.includes("\0")) && Kt(tt)
    }
    async function wt(tt, rt, Bt) {
      const kt = rt.split("/"),
        St = kt[kt.length - 1];
      let Nt = tt;
      for (let gt = 0; gt < kt.length - 1; gt++) Nt = await Nt.getDirectoryHandle(kt[gt], {
        create: Bt
      });
      return {
        dir: Nt,
        fileName: St
      }
    }
    async function ht(tt, rt, Bt) {
      if (!Qt(rt)) throw new Error(`Refusing to write unsafe path: ${rt}`);
      const {
        dir: kt,
        fileName: St
      } = await wt(tt, rt, !0), Nt = await kt.getFileHandle(St, {
        create: !0
      }), gt = await Nt.createWritable();
      await gt.write(Bt), await gt.close()
    }
    async function Ot(tt, rt, Bt) {
      const kt = await async function(tt, rt) {
        if (!Qt(rt)) return null;
        try {
          const {
            dir: Bt,
            fileName: kt
          } = await wt(tt, rt, !1), St = await Bt.getFileHandle(kt), Nt = await St.getFile();
          return await Nt.text()
        } catch (Bt) {
          if (Bt instanceof DOMException && ("NotFoundError" === Bt.name || "NotAllowedError" === Bt.name)) return null;
          throw Bt
        }
      }(tt, rt);
      kt !== Bt && await ht(tt, rt, Bt)
    }
    async function jt(tt, rt, Bt) {
      if (!(0, kt.r)(rt) && !(0, St.e)(rt)) throw new Error(`Refusing to write non-allowlisted path: ${rt}`);
      if ((0, St.e)(rt)) {
        if (await yt(tt, rt) === Lt) throw new Error(`Move the binary schematic ${rt} outside the linked folder before syncing its placeholder`)
      }
      await ht(tt, rt, Bt)
    }
    async function Pt(tt, rt) {
      if (!Qt(rt)) throw new Error(`Refusing to remove unsafe path: ${rt}`);
      try {
        const {
          dir: Bt,
          fileName: kt
        } = await wt(tt, rt, !1);
        await Bt.removeEntry(kt)
      } catch (Bt) {
        if (Bt instanceof DOMException && ("NotFoundError" === Bt.name || "NotAllowedError" === Bt.name)) return;
        throw Bt
      }
    }
    async function ct(tt, rt) {
      if (!Qt(rt)) return null;
      try {
        const Bt = rt.split("/");
        let kt = tt;
        for (const tt of Bt) kt = await kt.getDirectoryHandle(tt);
        return kt
      } catch (Bt) {
        if (Bt instanceof DOMException && ("NotFoundError" === Bt.name || "NotAllowedError" === Bt.name)) return null;
        throw Bt
      }
    }
    async function bt(tt, rt) {
      if ((0, kt.r)(rt) || (0, St.e)(rt)) {
        if ((0, St.e)(rt)) {
          if (await yt(tt, rt) === Lt) throw new Error(`Refusing to remove a binary schematic: ${rt}`)
        }
        await Pt(tt, rt)
      }
    }
    async function mt(tt) {
      if (tt.size > 64) return Lt;
      const rt = await tt.text();
      return Array.from(rt).some((tt => {
        const rt = tt.charCodeAt(0);
        return rt < 9 || rt > 13 && rt < 32 || 65533 === rt
      })) ? Lt : rt
    }
    async function yt(tt, rt) {
      try {
        const {
          dir: Bt,
          fileName: kt
        } = await wt(tt, rt, !1);
        return await mt(await (await Bt.getFileHandle(kt)).getFile())
      } catch (Bt) {
        if (Bt instanceof DOMException && "NotFoundError" === Bt.name) return null;
        throw Bt
      }
    }
    async function Ft(tt, rt) {
      const Bt = await Xt(tt);
      for (const kt of Object.keys(Bt)) kt in rt || (0, St.e)(kt) || await bt(tt, kt);
      for (const [Nt, gt] of Object.entries(rt))((0, kt.r)(Nt) || (0, St.e)(Nt)) && await jt(tt, Nt, gt)
    }

    function pt(tt, rt) {
      var Bt, kt;
      let St = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Nt = null !== (Bt = St.debounceMs) && void 0 !== Bt ? Bt : 300,
        gt = null !== (kt = St.pollMs) && void 0 !== kt ? kt : 1e3;
      let Lt = !1,
        Yt = null,
        Dt = null,
        dt = null;
      const xt = () => {
          Lt || (Yt && clearTimeout(Yt), Yt = setTimeout((() => {
            Yt = null, nt()
          }), Nt))
        },
        nt = async () => {
          if (!Lt) try {
            if (!await it(tt, "readwrite")) return;
            const Bt = await Xt(tt);
            Lt || rt(Bt)
          } catch (Bt) {
            console.error("[WorldCodeDirectorySync] Failed to read watched directory", Bt)
          }
        };
      nt();
      const Ut = window.FileSystemObserver;
      if (Ut) try {
        dt = new Ut((() => {
          xt()
        })), dt.observe(tt, {
          recursive: !0
        })
      } catch (Mt) {
        console.warn("[WorldCodeDirectorySync] FileSystemObserver unavailable, falling back to polling", Mt), dt = null
      }
      return dt || (Dt = setInterval((() => {
        xt()
      }), gt)), () => {
        Lt = !0, Yt && clearTimeout(Yt), Dt && clearInterval(Dt), dt && dt.disconnect()
      }
    }
  },
  42373: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Kt
    });
    var kt = Bt(1540),
      St = Bt(69),
      Nt = Bt(91),
      gt = Bt(1452),
      Lt = Bt(1313),
      Yt = Bt.n(Lt),
      Dt = Bt(2320),
      dt = Bt(1815),
      xt = Bt(1559),
      nt = Bt(1938),
      Ut = Bt(2231),
      Mt = Bt(1929),
      it = Bt(1900),
      Wt = Bt(1338);
    const ft = 14;

    function Kt(tt) {
      let {
        className: rt,
        triggerElementRef: Bt,
        options: Lt
      } = tt;
      const {
        t: Kt
      } = (0, gt.B)(), [Zt, Xt] = (0, St.useState)(!1), [Qt, wt] = (0, St.useState)({
        x: 0,
        y: 0
      }), ht = (0, St.useRef)(null);
      (0, St.useEffect)((() => {
        let tt = null;
        const rt = rt => {
            tt = {
              x: rt.clientX,
              y: rt.clientY
            }
          },
          kt = rt => {
            if (null === tt || !(0, Mt.d)(tt, rt)) return;
            tt = null;
            const Bt = ft * (0, Dt.getRemInPx)();
            wt({
              x: Math.min(rt.clientX, window.innerWidth - Bt - 5),
              y: rt.clientY
            }), Xt((tt => !tt))
          },
          St = tt => {
            var rt;
            null !== (rt = ht.current) && void 0 !== rt && rt.contains(tt.relatedTarget) || Xt(!1)
          },
          Nt = Bt.current;
        return Nt.addEventListener("pointerdown", rt), Nt.addEventListener("pointerup", kt), Nt.addEventListener("mouseleave", St), () => {
          Nt.removeEventListener("pointerdown", rt), Nt.removeEventListener("pointerup", kt), Nt.removeEventListener("mouseleave", St)
        }
      }), [Bt]), (0, St.useEffect)((() => {
        if (Zt) return (0, Ut.b)("pointerdown", (tt => {
          !ht.current || ht.current.contains(tt.target) || Bt.current.contains(tt.target) || Xt(!1)
        }))
      }), [Zt, Bt]), (0, St.useLayoutEffect)((() => {
        if (!Zt || !ht.current) return;
        const tt = ht.current.getBoundingClientRect().height,
          rt = Math.max(5, window.innerHeight - tt - 5);
        Qt.y > rt && wt({
          x: Qt.x,
          y: rt
        })
      }), [Zt, Qt]), (0, xt.z)("popup", ht, (() => {
        Xt(!1)
      }), Zt);
      const Ot = Lt.filter((tt => !1 !== tt.show));
      return Zt && 0 !== Ot.length ? (0, Nt.createPortal)((0, Wt.jsx)(kt.d, {
        level: 3,
        surface: "raised",
        ref: ht,
        className: Yt()("FloatingActions", {
          [rt]: rt
        }),
        style: {
          width: `${ft}rem`,
          top: Qt.y,
          left: Qt.x
        },
        children: Ot.map((tt => {
          let {
            icon: rt,
            text: Bt,
            onPointerDown: kt,
            analyticsClick: St
          } = tt;
          return (0, Wt.jsxs)("div", {
            className: "FloatingAction",
            "data-pad-focusable": !0,
            onPointerUp: tt => {
              void 0 !== St && (0, nt.reportAnalyticsClick)(St), kt(tt), Xt(!1), tt.stopPropagation()
            },
            children: [(0, Wt.jsx)(dt.b, {
              name: rt
            }), (0, Wt.jsx)("div", {
              children: Kt(Bt)
            })]
          }, Bt)
        }))
      }), (0, it.b)()) : null
    }
  },
  42376: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => xt
    });
    var kt = Bt(2600),
      St = Bt(4437),
      Nt = Bt(42380),
      gt = Bt(42383);
    const Lt = {
      kick: "lobbyManageEntry:kicked",
      ban: "lobbyManageEntry:banned",
      unban: "lobbyManageEntry:unbanned"
    };

    function Yt(tt, rt) {
      return async () => function(tt, rt, Bt) {
        return null === rt ? {
          message: {
            key: "lobbyManageEntry:noAnswer"
          },
          next: null
        } : rt.ok ? {
          message: {
            key: Lt[tt.type]
          },
          next: Bt
        } : {
          message: {
            fromServer: rt.message
          },
          next: null
        }
      }(tt, await (0, Nt.d)(tt), rt())
    }

    function Dt(tt) {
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
        run: Yt({
          type: "ban",
          name: tt
        }, (() => function(tt) {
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
            run: Yt({
              type: "unban",
              name: tt
            }, (() => null))
          }
        }(tt)))
      }
    }

    function dt(tt, rt) {
      if (null === tt) return [];
      const Bt = [],
        kt = function(tt, rt) {
          var Bt, kt;
          return null !== (Bt = null !== (kt = tt.here.find((tt => tt.name === rt))) && void 0 !== kt ? kt : tt.away.find((tt => tt.name === rt))) && void 0 !== Bt ? Bt : null
        }(tt, rt);
      var Nt, Lt;
      null !== kt && void 0 !== kt && kt.can.kick && Bt.push((Nt = rt, Lt = kt.can.ban, {
        kind: "act",
        icon: "person-falling-burst",
        text: "lobbyManageEntry:kick",
        destructive: !1,
        confirm: null,
        analyticsClick: {
          id: "lobby_manage.kick",
          value: "profile_card"
        },
        run: Yt({
          type: "kick",
          name: Nt
        }, (() => Lt ? Dt(Nt) : null))
      })), null !== kt && void 0 !== kt && kt.can.ban && Bt.push(Dt(rt));
      const dt = null !== kt && (0, gt.j)(kt).length > 0;
      let xt = "lobbyManageEntry:manageLobby";
      return dt && (xt = "none" === kt.role ? "lobbyManageEntry:giveRole" : "lobbyManageEntry:changeRole"), Bt.push({
        kind: "leave",
        icon: "users-gear",
        text: xt,
        destructive: !1,
        onClick: () => {
          (0, St.f)({
            page: "players",
            focusName: rt,
            source: dt ? "profile_card_role" : "profile_card"
          })
        }
      }), Bt
    }

    function xt(tt) {
      var rt;
      return dt(null !== (rt = kt.c.get("lobbyManage")) && void 0 !== rt ? rt : null, tt)
    }
  },
  42380: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => dt,
      d: () => Yt
    });
    var kt = Bt(1938),
      St = Bt(2600),
      Nt = Bt(2571);
    const gt = 1e4;
    let Lt = 0;

    function Yt(tt) {
      const rt = ++Lt;
      return new Promise((Bt => {
        const Lt = rt => {
            Yt(), clearTimeout(Dt), !1 === (null === rt || void 0 === rt ? void 0 : rt.ok) && (0, kt.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: tt.type
            }), Bt(rt)
          },
          Yt = St.c.subscribe("lobbyManage", (tt => {
            const Bt = function(tt, rt) {
              var Bt;
              return null !== (Bt = null === tt || void 0 === tt ? void 0 : tt.results.find((tt => tt.requestId === rt))) && void 0 !== Bt ? Bt : null
            }(tt, rt);
            null !== Bt && Lt(Bt)
          })),
          Dt = setTimeout((() => {
            Lt(null)
          }), gt);
        Nt.gameBridge.send("lobbyManage", {
          ...tt,
          requestId: rt
        })
      }))
    }
    const Dt = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class dt {
      constructor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yt;
        this.onChange = tt, this.sendAction = rt, this.pending = new Map, this.statuses = new Map
      }
      send(tt, rt, Bt) {
        var kt;
        return this.statuses.delete(rt), this.pending.set(rt, (null !== (kt = this.pending.get(rt)) && void 0 !== kt ? kt : 0) + 1), this.sendAction(tt).then((tt => {
          var kt;
          const St = null !== tt && void 0 !== tt ? tt : {
              requestId: -1,
              ok: !1,
              message: Dt
            },
            Nt = (null !== (kt = this.pending.get(rt)) && void 0 !== kt ? kt : 1) - 1;
          Nt > 0 ? this.pending.set(rt, Nt) : this.pending.delete(rt);
          const gt = !St.ok || St.message.length > 0 ? St.message : null === Bt ? null : [Bt];
          return null !== gt && this.statuses.set(rt, {
            ok: St.ok,
            text: gt,
            until: Date.now() + 4e3
          }), this.onChange(), St
        }))
      }
      show(tt, rt) {
        this.statuses.set(tt, {
          ...rt,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(tt) {
        for (const [rt, Bt] of this.statuses) Bt.until <= tt && this.statuses.delete(rt)
      }
      nextDeadline() {
        let tt = null;
        for (const Bt of this.statuses.values()) {
          var rt;
          tt = Math.min(null !== (rt = tt) && void 0 !== rt ? rt : 1 / 0, Bt.until)
        }
        return tt
      }
      statusOf(tt, rt) {
        const Bt = this.statuses.get(tt);
        return !Bt || Bt.until <= rt ? null : {
          ok: Bt.ok,
          text: Bt.text
        }
      }
      isPending(tt) {
        return this.pending.has(tt)
      }
    }
  },
  42383: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Lt,
      f: () => xt,
      h: () => dt,
      j: () => Dt,
      m: () => gt,
      q: () => kt,
      r: () => Nt
    });
    const kt = 2;

    function St(tt, rt, Bt) {
      const kt = tt.filter((tt => tt.name !== rt)),
        St = kt.filter((tt => "none" === tt.role)).sort(((tt, rt) => rt.at - tt.at)),
        Nt = kt.filter((tt => "none" !== tt.role)).sort(((tt, rt) => Bt.indexOf(tt.role) - Bt.indexOf(rt.role) || rt.at - tt.at));
      return [...tt.some((tt => tt.name === rt)) && null !== rt ? [rt] : [], ...[...St, ...Nt].map((tt => tt.name))]
    }

    function Nt(tt, rt) {
      const Bt = tt.banned.map((tt => tt.name)),
        kt = new Set(Bt);
      return {
        here: St(tt.here, rt, tt.roles.map((tt => tt.role))),
        away: tt.away.filter((tt => !kt.has(tt.name))).map((tt => tt.name)),
        banned: Bt
      }
    }

    function gt(tt, rt, Bt) {
      const kt = new Set([...tt.here, ...tt.away, ...tt.banned]),
        St = Nt(rt, Bt),
        gt = rt => {
          const Bt = St[rt].filter((tt => !kt.has(tt)));
          for (const tt of Bt) kt.add(tt);
          return [...tt[rt], ...Bt]
        };
      return {
        here: gt("here"),
        away: gt("away"),
        banned: gt("banned")
      }
    }

    function Lt(tt, rt) {
      const Bt = tt.here.find((tt => tt.name === rt));
      if (Bt) return {
        section: "here",
        player: Bt
      };
      const kt = tt.banned.find((tt => tt.name === rt));
      if (kt) return {
        section: "banned",
        bannedAt: kt.at
      };
      const St = tt.away.find((tt => tt.name === rt));
      return St ? {
        section: "away",
        player: St
      } : {
        section: "gone"
      }
    }
    const Yt = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function Dt(tt) {
      const rt = tt.can.roles.filter((rt => "none" !== rt || "none" !== tt.role));
      return rt.some((rt => rt !== tt.role)) ? rt : []
    }

    function dt(tt, rt) {
      if ("banned" === tt.section) return {
        ...Yt,
        unban: !0
      };
      if ("gone" === tt.section) return Yt;
      const {
        player: Bt
      } = tt, kt = "here" === tt.section, St = Dt(Bt), Nt = kt && rt && null !== Bt.gamemode && Bt.can.gamemode;
      return {
        gamemode: Nt,
        roles: St,
        fixedRole: 0 !== St.length || "none" === Bt.role && !Nt ? null : Bt.role,
        kick: kt && Bt.can.kick,
        ban: Bt.can.ban,
        unban: !1
      }
    }

    function xt(tt, rt) {
      return tt.here.filter((tt => tt.name !== rt && "none" === tt.role && tt.can.kick)).length
    }
  },
  42630: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => gt,
      g: () => Lt
    });
    var kt = Bt(69),
      St = Bt(4414),
      Nt = Bt(42380);

    function gt() {
      const tt = (0, St.n)("lobbyManage"),
        [rt, Bt] = (0, kt.useReducer)((tt => tt + 1), 0),
        [gt] = (0, kt.useState)((() => new Nt.c(Bt)));
      return (0, kt.useEffect)((() => {
        const tt = gt.nextDeadline();
        if (null === tt) return;
        const rt = setTimeout((() => {
          gt.expire(Date.now()), Bt()
        }), Math.max(0, tt - Date.now()));
        return () => {
          clearTimeout(rt)
        }
      })), (0, kt.useMemo)((() => null === tt ? null : {
        state: tt,
        send: (tt, rt, kt) => {
          const St = gt.send(tt, rt, null !== kt && void 0 !== kt ? kt : null);
          return Bt(), St
        },
        statusOf: tt => gt.statusOf(tt, Date.now()),
        showStatus: (tt, rt) => {
          gt.show(tt, rt)
        },
        isPending: tt => gt.isPending(tt)
      }), [tt, rt, gt])
    }

    function Lt() {
      const [tt, rt] = (0, kt.useState)(new Map);
      return {
        get: rt => tt.get(rt),
        hold: (0, kt.useCallback)(((tt, Bt, kt) => {
          rt((rt => new Map(rt).set(tt, Bt))), kt.then((() => {
            rt((rt => {
              const Bt = new Map(rt);
              return Bt.delete(tt), Bt
            }))
          }))
        }), [])
      }
    }
  },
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
  39121: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Ot,
      e: () => wt,
      i: () => ht,
      m: () => Mt
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(69),
      gt = Bt(91),
      Lt = Bt(1793),
      Yt = Bt(1902),
      Dt = Bt(1787),
      dt = Bt(1559),
      xt = Bt(1452),
      nt = Bt(39123),
      Ut = Bt(1338);

    function Mt(tt) {
      const [rt, Bt] = (0, Nt.useState)((() => (0, nt.j)(tt)));
      return (0, Nt.useEffect)((() => (Bt((0, nt.j)(tt)), (0, nt.F)((() => {
        Bt((0, nt.j)(tt))
      })))), [tt]), rt
    }

    function it(tt, rt) {
      "function" === typeof tt ? tt(rt) : tt && (tt.current = rt)
    }

    function Wt(tt) {
      let {
        tutorial: rt,
        step: Bt,
        enabled: kt = !0
      } = tt;
      const St = Mt(rt);
      return kt && St === Bt
    }

    function ft(tt, rt) {
      const Bt = (0, nt.k)(tt),
        kt = Bt.indexOf(rt);
      return !Bt.slice(kt + 1).some((rt => (0, nt.s)(tt, rt)))
    }

    function Kt(tt, rt, Bt, kt) {
      let {
        tutorial: St,
        step: Nt,
        waitForClick: gt = !1,
        onPrevious: Lt
      } = tt;
      const Yt = rt && (0, nt.q)(St, Nt),
        Dt = rt && !ft(St, Nt),
        xt = gt ? kt : Bt;
      let Ut = null;
      Yt ? Ut = () => {
        null === Lt || void 0 === Lt || Lt(), (0, nt.m)(St, Nt)
      } : Dt && (Ut = () => {
        (0, nt.g)(St)
      }), (0, dt.z)("popup", null !== xt && void 0 !== xt ? xt : Bt, Ut, rt && null !== xt, null, Yt ? void 0 : "controller:menusSkipTutorial")
    }

    function Zt(tt) {
      let {
        tutorial: rt,
        step: Bt,
        text: kt,
        waitForClick: St = !1,
        onPrevious: Nt
      } = tt;
      const {
        t: gt
      } = (0, xt.B)(), Lt = ft(rt, Bt);
      return (0, Ut.jsxs)(Ut.Fragment, {
        children: [(0, Ut.jsx)("div", {
          className: "TutorialStepText",
          children: kt
        }), (0, Ut.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, nt.q)(rt, Bt) && (0, Ut.jsx)(Yt.j, {
            className: "TutorialStepButton",
            onClick: () => {
              null === Nt || void 0 === Nt || Nt(), (0, nt.m)(rt, Bt)
            },
            children: gt("tutorial:back")
          }), !St && (0, Ut.jsx)(Yt.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, nt.e)(Bt)
            },
            padDefaultFocus: !0,
            children: gt(Lt ? "tutorial:done" : "tutorial:next")
          }), !Lt && (0, Ut.jsx)(Yt.j, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, nt.g)(rt)
            },
            children: gt("tutorial:skip")
          })]
        })]
      })
    }
    const Xt = 6;

    function Qt(tt) {
      let {
        rect: rt,
        margin: Bt
      } = tt;
      const kt = Math.max(0, rt.top - Bt),
        St = rt.bottom + Bt,
        Nt = Math.max(0, rt.left - Bt),
        gt = rt.right + Bt;
      return (0, Ut.jsxs)(Ut.Fragment, {
        children: [(0, Ut.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: kt
          }
        }), (0, Ut.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: St,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Ut.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: kt,
            left: 0,
            width: Nt,
            height: St - kt
          }
        }), (0, Ut.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: kt,
            left: gt,
            right: 0,
            height: St - kt
          }
        })]
      })
    }

    function wt(tt) {
      let {
        target: rt,
        placement: Bt,
        boxRef: kt,
        className: Yt,
        spotlight: dt = !0,
        spotlightMargin: xt = Xt,
        children: nt
      } = tt;
      const {
        getArrowProps: Mt,
        getTooltipProps: it,
        setTooltipRef: Wt,
        setTriggerRef: ft,
        update: Kt
      } = (0, Lt.c)({
        placement: Bt,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, xt]
      });
      (0, Nt.useLayoutEffect)((() => {
        ft(rt)
      }), [rt, ft]);
      const Zt = function(tt, rt) {
        const [Bt, kt] = (0, Nt.useState)(null);
        return (0, Nt.useEffect)((() => {
          if (!rt || !tt) return void kt(null);
          let Bt = 0,
            St = null;
          const Nt = () => {
            const rt = tt.getBoundingClientRect();
            St && rt.left === St.left && rt.top === St.top && rt.width === St.width && rt.height === St.height || (St = rt, kt(rt)), Bt = requestAnimationFrame(Nt)
          };
          return Nt(), () => {
            cancelAnimationFrame(Bt)
          }
        }), [tt, rt]), Bt
      }(rt, dt);
      (0, Nt.useEffect)((() => {
        null === Kt || void 0 === Kt || Kt()
      }), [Zt, Kt]), (0, Nt.useEffect)((() => {
        if (dt || !rt || !Kt) return;
        const tt = new ResizeObserver((() => {
          Kt()
        }));
        return tt.observe(rt), rt.parentElement && tt.observe(rt.parentElement), () => {
          tt.disconnect()
        }
      }), [rt, dt, Kt]), (0, Nt.useEffect)((() => {
        dt && (null === rt || void 0 === rt || rt.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [rt, dt]);
      const wt = (0, Nt.useCallback)((tt => {
        Wt(tt), kt && (kt.current = tt)
      }), [Wt, kt]);
      return (0, gt.createPortal)((0, Ut.jsxs)(Ut.Fragment, {
        children: [Zt && (0, Ut.jsx)(Qt, {
          rect: Zt,
          margin: xt
        }), (0, Ut.jsxs)("div", {
          ref: wt,
          ...it({
            className: St()("tooltip-container SmallTextLight TutorialStep", Yt)
          }),
          children: [nt, (0, Ut.jsx)("div", {
            ...Mt({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, Dt.l)())
    }
    const ht = (0, Nt.forwardRef)((function(tt, rt) {
      let {
        placement: Bt = "right",
        children: kt,
        ...St
      } = tt;
      const gt = Wt(St),
        Lt = (0, Nt.useRef)(null),
        Yt = (0, Nt.useRef)(null);
      Kt(St, gt, Lt, Yt);
      const [Dt, dt] = (0, Nt.useState)(null), xt = kt.ref, nt = (0, Nt.useCallback)((tt => {
        Yt.current = tt, dt(tt), it(rt, tt), it(xt, tt)
      }), [rt, xt]);
      return (0, Ut.jsxs)(Ut.Fragment, {
        children: [(0, Nt.cloneElement)(kt, {
          ref: nt
        }), gt && (0, Ut.jsx)(wt, {
          target: Dt,
          placement: Bt,
          boxRef: Lt,
          children: (0, Ut.jsx)(Zt, {
            ...St
          })
        })]
      })
    }));

    function Ot(tt) {
      const rt = Wt(tt),
        Bt = (0, Nt.useRef)(null);
      return Kt(tt, rt, Bt, null), rt ? (0, gt.createPortal)((0, Ut.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Ut.jsx)("div", {
          ref: Bt,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Ut.jsx)(Zt, {
            ...tt
          })
        })
      }), (0, Dt.l)()) : null
    }
  },
  42600: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => gt
    });
    var kt = Bt(2605),
      St = Bt(2600),
      Nt = Bt(2571);

    function gt() {
      var tt, rt;
      const Bt = null === (tt = St.c.get("shopInfo")) || void 0 === tt || null === (rt = tt[kt.h]) || void 0 === rt ? void 0 : rt.items[kt.k];
      !Bt || Bt.hidden ? Nt.gameBridge.send("sendChatMessage", {
        Lx: "//export",
        channelName: null
      }) : Nt.gameBridge.send("buyShopItem", {
        categoryKey: kt.h,
        itemKey: kt.k,
        userInput: ""
      })
    }
  },
  39123: (tt, rt, Bt) => {
    Bt.d(rt, {
      C: () => st,
      F: () => ut,
      d: () => Yt,
      e: () => bt,
      f: () => Lt,
      g: () => pt,
      j: () => Pt,
      k: () => wt,
      m: () => Ft,
      q: () => yt,
      s: () => jt,
      t: () => Ct,
      u: () => Vt,
      y: () => Tt
    });
    var kt = Bt(31);
    const St = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      Nt = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      gt = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      Lt = Nt.filter((tt => "docsButton" !== tt)),
      Yt = gt.filter((tt => "aiHelperButton" !== tt)),
      Dt = "codeEditorTutorials",
      dt = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      xt = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let nt = null,
      Ut = null;
    const Mt = new Set,
      it = new Set;
    let Wt = null;
    const ft = new Set,
      Kt = new Set;

    function Zt() {
      Kt.forEach((tt => {
        tt()
      }))
    }

    function Xt() {
      if (!nt) {
        const tt = kt.i.getItem(Dt);
        nt = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof tt && null !== tt ? tt : {}
        }
      }
      return nt
    }

    function Qt(tt) {
      const rt = Xt();
      rt[tt] || (nt = {
        ...rt,
        [tt]: !0
      }, kt.i.setItem(Dt, nt))
    }

    function wt(tt) {
      return "docsOverview" === tt ? Nt : "aiHelperOverview" === tt ? gt : Ut ? St[Ut] : []
    }

    function ht(tt) {
      return ("worldCodeButton" !== tt || !Xt().worldCodeIntroShown) && !ft.has(tt)
    }

    function Ot(tt) {
      var rt;
      return (null === (rt = Wt) || void 0 === rt ? void 0 : rt.name) === tt ? Wt.stepsDone : Mt
    }

    function jt(tt, rt) {
      if (! function(tt) {
          return Wt ? Wt.name === tt : "welcome" === tt
        }(tt) || !ht(rt) || Ot(tt).has(rt)) return !1;
      if (Wt) return !0;
      const Bt = dt[rt];
      return Bt ? !Xt()[Bt] || it.has(rt) : !Xt()[xt[tt]]
    }

    function Pt(tt) {
      var rt;
      return null !== (rt = wt(tt).find((rt => jt(tt, rt)))) && void 0 !== rt ? rt : null
    }

    function ct(tt) {
      var rt;
      Qt(xt[tt]), (null === (rt = Wt) || void 0 === rt ? void 0 : rt.name) === tt && (Wt = null)
    }

    function bt(tt) {
      const rt = (Wt ? [Wt.name] : ["welcome", "docsOverview"]).find((rt => Pt(rt) === tt));
      if (!rt) return;
      Ot(rt).add(tt);
      const Bt = dt[tt];
      Bt && (Qt(Bt), Wt || it.add(tt)), null === Pt(rt) && ct(rt), Zt()
    }

    function mt(tt, rt) {
      const Bt = wt(tt),
        kt = Ot(tt);
      for (let St = Bt.indexOf(rt) - 1; St >= 0; St--)
        if (kt.has(Bt[St]) && ht(Bt[St])) return Bt[St];
      return null
    }

    function yt(tt, rt) {
      return null !== mt(tt, rt)
    }

    function Ft(tt, rt) {
      const Bt = mt(tt, rt);
      Bt && (Ot(tt).delete(Bt), Zt())
    }

    function pt(tt) {
      ct(tt), "welcome" === tt && wt("welcome").forEach((tt => {
        const rt = dt[tt];
        rt && Qt(rt)
      })), Zt()
    }

    function st(tt) {
      Wt = {
        name: tt,
        stepsDone: new Set
      }, Zt()
    }

    function Ct() {
      (Wt || 0 !== Mt.size || 0 !== it.size) && (Wt = null, Mt.clear(), it.clear(), Zt())
    }

    function Vt(tt, rt) {
      const Bt = rt ? tt : Ut === tt ? null : Ut;
      Bt !== Ut && (Ut = Bt, Zt())
    }

    function Tt(tt, rt) {
      ft.has(tt) === rt && (rt ? ft.delete(tt) : ft.add(tt), Zt())
    }

    function ut(tt) {
      return Kt.add(tt), () => {
        Kt.delete(tt)
      }
    }
  },
  41763: (tt, rt, Bt) => {
    Bt.d(rt, {
      C: () => Kt,
      G: () => Qt,
      e: () => St,
      f: () => Mt,
      g: () => gt,
      h: () => it,
      j: () => Xt,
      k: () => nt,
      m: () => wt,
      o: () => Nt,
      p: () => dt,
      r: () => xt,
      u: () => Zt,
      y: () => ft
    });
    var kt = Bt(2525);
    const St = [{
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

    function Nt(tt) {
      return (0, kt.p)(tt.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function gt(tt, rt) {
      const {
        numLines: Bt,
        charsPerLine: kt
      } = St[rt];
      return ht(tt, Bt, kt, !1)
    }
    const Lt = 7 / 8,
      Yt = .25,
      Dt = 8;

    function dt(tt, rt) {
      return {
        width: Math.min(tt, Dt) - 2 * Yt,
        height: Math.min(rt, Dt) - 2 * Yt
      }
    }

    function xt(tt, rt, Bt) {
      const kt = dt(tt, rt),
        {
          numLines: Nt,
          charsPerLine: gt
        } = St[Bt];
      return {
        numLines: Math.max(1, Math.floor(Nt / Lt * kt.height)),
        charsPerLine: Math.max(1, Math.floor(gt * kt.width))
      }
    }

    function nt(tt, rt, Bt, kt) {
      const {
        numLines: St,
        charsPerLine: Nt
      } = xt(Bt, kt, rt);
      return ht(tt, St, Nt, !1)
    }
    const Ut = Math.max(...St.map(((tt, rt) => {
        const {
          numLines: Bt,
          charsPerLine: kt
        } = xt(Dt, Dt, rt);
        return Bt * (3 * kt + 1)
      }))),
      Mt = (Math.max(17e3, Ut + 1e3), 32e3);

    function it(tt) {
      return tt.slice(0, Mt)
    }
    const Wt = 512e3,
      ft = 64,
      Kt = Wt;

    function Zt(tt) {
      const rt = Math.max(0, Kt - tt);
      return Math.min(Wt, rt)
    }

    function Xt(tt, rt) {
      return tt.slice(0, Zt(rt))
    }
    const Qt = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      ND: {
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

    function wt(tt, rt) {
      const {
        numLines: Bt,
        charsPerLine: kt
      } = Qt[rt];
      return ht(tt, Bt, kt, !1)
    }

    function ht(tt, rt, Bt, kt, St) {
      (St || kt) && (tt = tt.slice(0, null !== St && void 0 !== St ? St : rt * Bt));
      const Nt = tt.split("\n");
      if (Nt.length > rt && Nt.splice(rt, Nt.length - rt), !kt)
        for (let gt = 0; gt < Nt.length; gt++) {
          const tt = Nt[gt];
          tt.length > Bt && (Nt[gt] = tt.substring(0, Bt), Nt.length < rt && Nt.splice(gt + 1, 0, tt.substring(Bt)))
        }
      return Nt.join("\n")
    }
  },
  42665: (tt, rt, Bt) => {
    function kt(tt, rt) {
      return null === tt || null === rt ? tt === rt : tt[0] === rt[0] && tt[1] === rt[1] && tt[2] === rt[2]
    }

    function St(tt) {
      return [tt[0] + .5, tt[1] + .5, tt[2] + .5]
    }
    Bt.d(rt, {
      b: () => St,
      c: () => kt
    })
  },
  42603: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Yt,
      g: () => Lt
    });
    const kt = {
        files: {
          "debugLog.ts": "export function debugLog(message: string): void {\n\tconsole.log(`[debug] ${message}`)\n}\n",
          "index.ts": 'import type { PlayerId } from "@bloxd"\nimport { debugLog } from "./debugLog"\n\nonPlayerJoin = (player: PlayerId) => {\n\tapi.log(`Player ${player} joined - Love from Debug Plugin!`)\n}\n\nexport { debugLog }\n'
        },
        dependencies: [],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  debugLog: () => debugLog\n});\nmodule.exports = __toCommonJS(index_exports);\n\n// world-code-plugin:debugLog.ts\nfunction debugLog(message) {\n  console.log(`[debug] ${message}`);\n}\n\n// world-code-plugin:index.ts\nonPlayerJoin = (player) => {\n  api.log(`Player ${player} joined - Love from Debug Plugin!`);\n};\n',
        types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
      },
      St = {
        files: {
          "index.ts": 'import type { CustomTextStyling, DialogueText, PlayerId, SpeechVoice } from "@bloxd"\nimport { clearTimeout, setTimeout, TimeoutId } from "@plugins/helpers"\n\n/** Long enough to read most lines once they have appeared. */\nconst DEFAULT_DURATION_MS = 6000\n\nexport type DialogueOpts = {\n\t/** Shown above the line, such as a name. */\n\tspeakerName?: string | CustomTextStyling\n\t/** A preset such as "regular" or "gruff", or every synth parameter. Omit for a silent line. */\n\tvoice?: SpeechVoice\n\t/** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n\tdurationMs?: number\n}\n\nconst hideTimeouts: Record<PlayerId, TimeoutId> = {}\n\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item\'s icon inline\n * @param opts - The speaker\'s name, the voice that reads it out, and how long it stays up\n */\nexport function sayDialogue(playerId: PlayerId, text: DialogueText, opts: DialogueOpts = {}) {\n\tif (hideTimeouts[playerId] !== undefined) {\n\t\tclearTimeout(hideTimeouts[playerId])\n\t\t// Cleared first, so a line said again replays rather than matching the value already set\n\t\tapi.setClientOption(playerId, "dialogue", null)\n\t}\n\tapi.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice })\n\thideTimeouts[playerId] = setTimeout(\n\t\t() => {\n\t\t\tclearDialogue(playerId)\n\t\t},\n\t\topts.durationMs ?? DEFAULT_DURATION_MS,\n\t\tplayerId,\n\t)\n}\n\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\nexport function clearDialogue(playerId: PlayerId) {\n\tif (hideTimeouts[playerId] === undefined) {\n\t\treturn\n\t}\n\tclearTimeout(hideTimeouts[playerId])\n\tdelete hideTimeouts[playerId]\n\tapi.setClientOption(playerId, "dialogue", null)\n}\n\nonPlayerLeave = (playerId: PlayerId) => {\n\tdelete hideTimeouts[playerId]\n}\n'
        },
        dependencies: ["helpers"],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  clearDialogue: () => clearDialogue,\n  sayDialogue: () => sayDialogue\n});\nmodule.exports = __toCommonJS(index_exports);\nvar import_helpers = require("@plugins/helpers");\nvar DEFAULT_DURATION_MS = 6e3;\nvar hideTimeouts = {};\nfunction sayDialogue(playerId, text, opts = {}) {\n  if (hideTimeouts[playerId] !== void 0) {\n    (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n    api.setClientOption(playerId, "dialogue", null);\n  }\n  api.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice });\n  hideTimeouts[playerId] = (0, import_helpers.setTimeout)(\n    () => {\n      clearDialogue(playerId);\n    },\n    opts.durationMs ?? DEFAULT_DURATION_MS,\n    playerId\n  );\n}\nfunction clearDialogue(playerId) {\n  if (hideTimeouts[playerId] === void 0) {\n    return;\n  }\n  (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n  delete hideTimeouts[playerId];\n  api.setClientOption(playerId, "dialogue", null);\n}\nonPlayerLeave = (playerId) => {\n  delete hideTimeouts[playerId];\n};\n',
        types: "import { CustomTextStyling, SpeechVoice, PlayerId, DialogueText } from '@bloxd';\n\ntype DialogueOpts = {\n    /** Shown above the line, such as a name. */\n    speakerName?: string | CustomTextStyling;\n    /** A preset such as \"regular\" or \"gruff\", or every synth parameter. Omit for a silent line. */\n    voice?: SpeechVoice;\n    /** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n    durationMs?: number;\n};\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item's icon inline\n * @param opts - The speaker's name, the voice that reads it out, and how long it stays up\n */\ndeclare function sayDialogue(playerId: PlayerId, text: DialogueText, opts?: DialogueOpts): void;\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\ndeclare function clearDialogue(playerId: PlayerId): void;\n\nexport { clearDialogue, sayDialogue };\nexport type { DialogueOpts };\n"
      },
      Nt = {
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
      gt = {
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
      Lt = {
        debug: {
          name: "debug",
          specifier: "@plugins/debug",
          sourceVfsPath: "/node_modules/@plugins/debug/index.ts",
          typesVfsPath: "/node_modules/@plugins/debug/index.d.ts",
          files: kt.files,
          dependencies: kt.dependencies,
          bundledSource: kt.bundledSource,
          types: kt.types
        },
        dialogue: {
          name: "dialogue",
          specifier: "@plugins/dialogue",
          sourceVfsPath: "/node_modules/@plugins/dialogue/index.ts",
          typesVfsPath: "/node_modules/@plugins/dialogue/index.d.ts",
          files: St.files,
          dependencies: St.dependencies,
          bundledSource: St.bundledSource,
          types: St.types
        },
        helpers: {
          name: "helpers",
          specifier: "@plugins/helpers",
          sourceVfsPath: "/node_modules/@plugins/helpers/index.ts",
          typesVfsPath: "/node_modules/@plugins/helpers/index.d.ts",
          files: Nt.files,
          dependencies: Nt.dependencies,
          bundledSource: Nt.bundledSource,
          types: Nt.types
        },
        sessionBasedGame: {
          name: "sessionBasedGame",
          specifier: "@plugins/sessionBasedGame",
          sourceVfsPath: "/node_modules/@plugins/sessionBasedGame/index.ts",
          typesVfsPath: "/node_modules/@plugins/sessionBasedGame/index.d.ts",
          files: gt.files,
          dependencies: gt.dependencies,
          bundledSource: gt.bundledSource,
          types: gt.types
        }
      };

    function Yt(tt) {
      const rt = [],
        Bt = new Set,
        kt = tt => {
          if (Bt.has(tt)) return;
          const St = Lt[tt];
          if (St) {
            Bt.add(tt);
            for (const tt of St.dependencies) kt(tt);
            rt.push(tt)
          }
        };
      for (const St of tt) kt(St);
      return rt
    }
  },
  42614: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Yt,
      f: () => Lt,
      j: () => gt,
      m: () => Nt,
      n: () => Dt,
      p: () => dt,
      r: () => Mt,
      u: () => Ut,
      x: () => nt
    });
    var kt = Bt(799);
    const St = ["quickjs", "ses"];

    function Nt(tt) {
      return St.includes(tt)
    }

    function gt(tt) {
      return tt === kt.f || tt === kt.h
    }

    function Lt(tt, rt) {
      return tt === kt.f && rt === kt.h || tt === kt.h && rt === kt.f
    }

    function Yt(tt) {
      const rt = kt.h in tt,
        Bt = kt.f in tt;
      return rt && Bt ? null : rt ? kt.h : Bt ? kt.f : null
    }

    function Dt(tt, rt, Bt) {
      const kt = `${rt}/`;
      return tt.filter((tt => tt.startsWith(kt))).map((tt => [tt, `${Bt}/${tt.slice(kt.length)}`]))
    }

    function dt(tt, rt) {
      let Bt = 0;
      for (const [kt, St] of Object.entries(tt)) kt !== rt && (Bt += St.length);
      return Bt
    }
    const xt = "@plugins/";

    function nt(tt) {
      return `${xt}${tt}`
    }

    function Ut(tt, rt) {
      return `/node_modules/@plugins/${tt}/${rt}`
    }

    function Mt(tt) {
      if (!tt.startsWith(xt)) return null;
      const rt = tt.slice(xt.length);
      return function(tt) {
        return /^[a-zA-Z][a-zA-Z0-9_-]*$/.test(tt)
      }(rt) ? rt : null
    }
  },
  42619: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Lt,
      f: () => St,
      h: () => gt,
      j: () => Yt,
      k: () => Nt
    });
    var kt = Bt(4409);
    const St = 5,
      Nt = "[SCHEMATIC]",
      gt = 1024e4;

    function Lt(tt) {
      return tt.endsWith(".bloxdschem") && (0, kt.r)(tt.slice(0, -11) + ".ts") && tt.length <= 64
    }

    function Yt(tt) {
      return Object.fromEntries(Object.keys(tt).map((tt => [tt, Nt])))
    }
  },
  42391: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);