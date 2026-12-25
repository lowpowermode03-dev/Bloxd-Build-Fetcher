/*! For license information please see bh5xp.168.2bca0066.chunk.js.LICENSE.txt */
export const id = 168;
export const ids = [168];
export const modules = {
  9755: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      Graph: () => At,
      debug: () => yB,
      default: () => pB,
      graphlib: () => Nt,
      layout: () => MB,
      util: () => FB,
      version: () => gr
    });
    var kt = Object.defineProperty,
      St = (tt, rt, Bt) => ((tt, rt, Bt) => rt in tt ? kt(tt, rt, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Bt
      }) : tt[rt] = Bt)(tt, "symbol" != typeof rt ? rt + "" : rt, Bt),
      Nt = {};
    ((tt, rt) => {
      for (var Bt in rt) kt(tt, Bt, {
        get: rt[Bt],
        enumerable: !0
      })
    })(Nt, {
      Graph: () => At,
      alg: () => ft
    });
    var gt = Object.defineProperty,
      Lt = (tt, rt) => {
        for (var Bt in rt) gt(tt, Bt, {
          get: rt[Bt],
          enumerable: !0
        })
      },
      Yt = class {
        constructor(tt) {
          this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () => {}, this._defaultEdgeLabelFn = () => {}, tt && (this._isDirected = !("directed" in tt) || tt.directed, this._isMultigraph = "multigraph" in tt && tt.multigraph, this._isCompound = "compound" in tt && tt.compound), this._isCompound && (this._parent = {}, this._children = {}, this._children["\0"] = {})
        }
        isDirected() {
          return this._isDirected
        }
        isMultigraph() {
          return this._isMultigraph
        }
        isCompound() {
          return this._isCompound
        }
        setGraph(tt) {
          return this._label = tt, this
        }
        graph() {
          return this._label
        }
        setDefaultNodeLabel(tt) {
          return this._defaultNodeLabelFn = "function" != typeof tt ? () => tt : tt, this
        }
        nodeCount() {
          return this._nodeCount
        }
        nodes() {
          return Object.keys(this._nodes)
        }
        sources() {
          return this.nodes().filter((tt => 0 === Object.keys(this._in[tt]).length))
        }
        sinks() {
          return this.nodes().filter((tt => 0 === Object.keys(this._out[tt]).length))
        }
        setNodes(tt, rt) {
          return tt.forEach((tt => {
            void 0 !== rt ? this.setNode(tt, rt) : this.setNode(tt)
          })), this
        }
        setNode(tt, rt) {
          return tt in this._nodes ? (arguments.length > 1 && (this._nodes[tt] = rt), this) : (this._nodes[tt] = arguments.length > 1 ? rt : this._defaultNodeLabelFn(tt), this._isCompound && (this._parent[tt] = "\0", this._children[tt] = {}, this._children["\0"][tt] = !0), this._in[tt] = {}, this._preds[tt] = {}, this._out[tt] = {}, this._sucs[tt] = {}, ++this._nodeCount, this)
        }
        node(tt) {
          return this._nodes[tt]
        }
        hasNode(tt) {
          return tt in this._nodes
        }
        removeNode(tt) {
          if (tt in this._nodes) {
            let rt = tt => this.removeEdge(this._edgeObjs[tt]);
            delete this._nodes[tt], this._isCompound && (this._removeFromParentsChildList(tt), delete this._parent[tt], this.children(tt).forEach((tt => {
              this.setParent(tt)
            })), delete this._children[tt]), Object.keys(this._in[tt]).forEach(rt), delete this._in[tt], delete this._preds[tt], Object.keys(this._out[tt]).forEach(rt), delete this._out[tt], delete this._sucs[tt], --this._nodeCount
          }
          return this
        }
        setParent(tt, rt) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === rt) rt = "\0";
          else {
            for (let Bt = rt += ""; void 0 !== Bt; Bt = this.parent(Bt))
              if (Bt === tt) throw new Error("Setting " + rt + " as parent of " + tt + " would create a cycle");
            this.setNode(rt)
          }
          return this.setNode(tt), this._removeFromParentsChildList(tt), this._parent[tt] = rt, this._children[rt][tt] = !0, this
        }
        parent(tt) {
          if (this._isCompound) {
            let rt = this._parent[tt];
            if ("\0" !== rt) return rt
          }
        }
        children() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let rt = this._children[tt];
            if (rt) return Object.keys(rt)
          } else {
            if ("\0" === tt) return this.nodes();
            if (this.hasNode(tt)) return []
          }
          return []
        }
        predecessors(tt) {
          let rt = this._preds[tt];
          if (rt) return Object.keys(rt)
        }
        successors(tt) {
          let rt = this._sucs[tt];
          if (rt) return Object.keys(rt)
        }
        neighbors(tt) {
          let rt = this.predecessors(tt);
          if (rt) {
            let Bt = new Set(rt),
              kt = this.successors(tt);
            if (kt)
              for (let tt of kt) Bt.add(tt);
            return Array.from(Bt.values())
          }
        }
        isLeaf(tt) {
          var rt;
          let Bt;
          return Bt = this.isDirected() ? this.successors(tt) : this.neighbors(tt), 0 === (null != (rt = null == Bt ? void 0 : Bt.length) ? rt : 0)
        }
        filterNodes(tt) {
          let rt = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          rt.setGraph(this.graph()), Object.entries(this._nodes).forEach((Bt => {
            let [kt, St] = Bt;
            tt(kt) && rt.setNode(kt, St)
          })), Object.values(this._edgeObjs).forEach((tt => {
            rt.hasNode(tt.v) && rt.hasNode(tt.w) && rt.setEdge(tt, this.edge(tt))
          }));
          let Bt = {},
            kt = tt => {
              let St = this.parent(tt);
              return !St || rt.hasNode(St) ? (Bt[tt] = St, St) : St in Bt ? Bt[St] : kt(St)
            };
          return this._isCompound && rt.nodes().forEach((tt => rt.setParent(tt, kt(tt)))), rt
        }
        setDefaultEdgeLabel(tt) {
          return this._defaultEdgeLabelFn = "function" != typeof tt ? () => tt : tt, this
        }
        edgeCount() {
          return this._edgeCount
        }
        edges() {
          return Object.values(this._edgeObjs)
        }
        setPath(tt, rt) {
          return tt.reduce(((tt, Bt) => (void 0 !== rt ? this.setEdge(tt, Bt, rt) : this.setEdge(tt, Bt), Bt))), this
        }
        setEdge(tt, rt, Bt, kt) {
          let St, Nt, gt, Lt, Yt = !1;
          "object" == typeof tt && null !== tt && "v" in tt ? (St = tt.v, Nt = tt.w, gt = tt.name, 2 === arguments.length && (Lt = rt, Yt = !0)) : (St = tt, Nt = rt, gt = kt, arguments.length > 2 && (Lt = Bt, Yt = !0)), St = "" + St, Nt = "" + Nt, void 0 !== gt && (gt = "" + gt);
          let dt = xt(this._isDirected, St, Nt, gt);
          if (dt in this._edgeLabels) return Yt && (this._edgeLabels[dt] = Lt), this;
          if (void 0 !== gt && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(St), this.setNode(Nt), this._edgeLabels[dt] = Yt ? Lt : this._defaultEdgeLabelFn(St, Nt, gt);
          let nt = function(tt, rt, Bt, kt) {
            let St = "" + rt,
              Nt = "" + Bt;
            if (!tt && St > Nt) {
              let tt = St;
              St = Nt, Nt = tt
            }
            let gt = {
              v: St,
              w: Nt
            };
            return kt && (gt.name = kt), gt
          }(this._isDirected, St, Nt, gt);
          return St = nt.v, Nt = nt.w, Object.freeze(nt), this._edgeObjs[dt] = nt, Dt(this._preds[Nt], St), Dt(this._sucs[St], Nt), this._in[Nt][dt] = nt, this._out[St][dt] = nt, this._edgeCount++, this
        }
        edge(tt, rt, Bt) {
          let kt = 1 === arguments.length ? nt(this._isDirected, tt) : xt(this._isDirected, tt, rt, Bt);
          return this._edgeLabels[kt]
        }
        edgeAsObj(tt, rt, Bt) {
          let kt = 1 === arguments.length ? this.edge(tt) : this.edge(tt, rt, Bt);
          return "object" != typeof kt || null === kt ? {
            label: kt
          } : kt
        }
        hasEdge(tt, rt, Bt) {
          return (1 === arguments.length ? nt(this._isDirected, tt) : xt(this._isDirected, tt, rt, Bt)) in this._edgeLabels
        }
        removeEdge(tt, rt, Bt) {
          let kt = 1 === arguments.length ? nt(this._isDirected, tt) : xt(this._isDirected, tt, rt, Bt),
            St = this._edgeObjs[kt];
          if (St) {
            let tt = St.v,
              rt = St.w;
            delete this._edgeLabels[kt], delete this._edgeObjs[kt], dt(this._preds[rt], tt), dt(this._sucs[tt], rt), delete this._in[rt][kt], delete this._out[tt][kt], this._edgeCount--
          }
          return this
        }
        inEdges(tt, rt) {
          return this.isDirected() ? this.filterEdges(this._in[tt], tt, rt) : this.nodeEdges(tt, rt)
        }
        outEdges(tt, rt) {
          return this.isDirected() ? this.filterEdges(this._out[tt], tt, rt) : this.nodeEdges(tt, rt)
        }
        nodeEdges(tt, rt) {
          if (tt in this._nodes) return this.filterEdges({
            ...this._in[tt],
            ...this._out[tt]
          }, tt, rt)
        }
        _removeFromParentsChildList(tt) {
          delete this._children[this._parent[tt]][tt]
        }
        filterEdges(tt, rt, Bt) {
          if (!tt) return;
          let kt = Object.values(tt);
          return Bt ? kt.filter((tt => tt.v === rt && tt.w === Bt || tt.v === Bt && tt.w === rt)) : kt
        }
      };

    function Dt(tt, rt) {
      tt[rt] ? tt[rt]++ : tt[rt] = 1
    }

    function dt(tt, rt) {
      void 0 !== tt[rt] && !--tt[rt] && delete tt[rt]
    }

    function xt(tt, rt, Bt, kt) {
      let St = "" + rt,
        Nt = "" + Bt;
      if (!tt && St > Nt) {
        let tt = St;
        St = Nt, Nt = tt
      }
      return St + "\x01" + Nt + "\x01" + (void 0 === kt ? "\0" : kt)
    }

    function nt(tt, rt) {
      return xt(tt, rt.v, rt.w, rt.name)
    }

    function Ut(tt) {
      let rt = {
          options: {
            directed: tt.isDirected(),
            multigraph: tt.isMultigraph(),
            compound: tt.isCompound()
          },
          nodes: Mt(tt),
          edges: it(tt)
        },
        Bt = tt.graph();
      return void 0 !== Bt && (rt.value = structuredClone(Bt)), rt
    }

    function Mt(tt) {
      return tt.nodes().map((rt => {
        let Bt = tt.node(rt),
          kt = tt.parent(rt),
          St = {
            v: rt
          };
        return void 0 !== Bt && (St.value = Bt), void 0 !== kt && (St.parent = kt), St
      }))
    }

    function it(tt) {
      return tt.edges().map((rt => {
        let Bt = tt.edge(rt),
          kt = {
            v: rt.v,
            w: rt.w
          };
        return void 0 !== rt.name && (kt.name = rt.name), void 0 !== Bt && (kt.value = Bt), kt
      }))
    }

    function Wt(tt) {
      let rt = new Yt(tt.options);
      return void 0 !== tt.value && rt.setGraph(tt.value), tt.nodes.forEach((tt => {
        rt.setNode(tt.v, tt.value), tt.parent && rt.setParent(tt.v, tt.parent)
      })), tt.edges.forEach((tt => {
        rt.setEdge({
          v: tt.v,
          w: tt.w,
          name: tt.name
        }, tt.value)
      })), rt
    }
    Lt({}, {
      read: () => Wt,
      write: () => Ut
    });
    var ft = {};
    Lt(ft, {
      CycleException: () => mt,
      bellmanFord: () => Zt,
      components: () => Xt,
      dijkstra: () => ht,
      dijkstraAll: () => Ot,
      findCycles: () => Pt,
      floydWarshall: () => bt,
      isAcyclic: () => Ft,
      postorder: () => Vt,
      preorder: () => Tt,
      prim: () => ut,
      shortestPaths: () => Jt,
      tarjan: () => jt,
      topsort: () => yt
    });
    var Kt = () => 1;

    function Zt(tt, rt, Bt, kt) {
      return function(tt, rt, Bt, kt) {
        let St, Nt = {},
          gt = 0,
          Lt = tt.nodes(),
          Yt = function(tt) {
            let rt = Nt[tt.v],
              kt = Nt[tt.w];
            if (!rt || !kt) return;
            let gt = Bt(tt);
            rt.distance + gt < kt.distance && (Nt[tt.w] = {
              distance: rt.distance + gt,
              predecessor: tt.v
            }, St = !0)
          },
          Dt = function() {
            Lt.forEach((function(tt) {
              kt(tt).forEach((function(rt) {
                let Bt = rt.v === tt ? rt.v : rt.w,
                  kt = Bt === rt.v ? rt.w : rt.v;
                Yt({
                  v: Bt,
                  w: kt
                })
              }))
            }))
          };
        Lt.forEach((function(tt) {
          let Bt = tt === rt ? 0 : Number.POSITIVE_INFINITY;
          Nt[tt] = {
            distance: Bt,
            predecessor: ""
          }
        }));
        let dt = Lt.length;
        for (let xt = 1; xt < dt && (St = !1, gt++, Dt(), St); xt++);
        if (gt === dt - 1 && (St = !1, Dt(), St)) throw new Error("The graph contains a negative weight cycle");
        return Nt
      }(tt, String(rt), Bt || Kt, kt || function(rt) {
        var Bt;
        return null != (Bt = tt.outEdges(rt)) ? Bt : []
      })
    }

    function Xt(tt) {
      let rt, Bt = {},
        kt = [];

      function St(kt) {
        var Nt, gt;
        kt in Bt || (Bt[kt] = !0, rt.push(kt), null == (Nt = tt.successors(kt)) || Nt.forEach(St), null == (gt = tt.predecessors(kt)) || gt.forEach(St))
      }
      return tt.nodes().forEach((function(tt) {
        rt = [], St(tt), rt.length && kt.push(rt)
      })), kt
    }
    var Qt = class {
        constructor() {
          this._arr = [], this._keyIndices = {}
        }
        size() {
          return this._arr.length
        }
        keys() {
          return this._arr.map((tt => tt.key))
        }
        has(tt) {
          return tt in this._keyIndices
        }
        priority(tt) {
          let rt = this._keyIndices[tt];
          if (void 0 !== rt) return this._arr[rt].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(tt, rt) {
          let Bt = this._keyIndices,
            kt = String(tt);
          if (!(kt in Bt)) {
            let tt = this._arr,
              St = tt.length;
            return Bt[kt] = St, tt.push({
              key: kt,
              priority: rt
            }), this._decrease(St), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let tt = this._arr.pop();
          return delete this._keyIndices[tt.key], this._heapify(0), tt.key
        }
        decrease(tt, rt) {
          let Bt = this._keyIndices[tt];
          if (void 0 === Bt) throw new Error(`Key not found: ${tt}`);
          let kt = this._arr[Bt].priority;
          if (rt > kt) throw new Error(`New priority is greater than current priority. Key: ${tt} Old: ${kt} New: ${rt}`);
          this._arr[Bt].priority = rt, this._decrease(Bt)
        }
        _heapify(tt) {
          let rt = this._arr,
            Bt = 2 * tt,
            kt = Bt + 1,
            St = tt;
          Bt < rt.length && (St = rt[Bt].priority < rt[St].priority ? Bt : St, kt < rt.length && (St = rt[kt].priority < rt[St].priority ? kt : St), St !== tt && (this._swap(tt, St), this._heapify(St)))
        }
        _decrease(tt) {
          let rt, Bt = this._arr,
            kt = Bt[tt].priority;
          for (; 0 !== tt && (rt = tt >> 1, !(Bt[rt].priority < kt));) this._swap(tt, rt), tt = rt
        }
        _swap(tt, rt) {
          let Bt = this._arr,
            kt = this._keyIndices,
            St = Bt[tt],
            Nt = Bt[rt];
          Bt[tt] = Nt, Bt[rt] = St, kt[Nt.key] = tt, kt[St.key] = rt
        }
      },
      wt = () => 1;

    function ht(tt, rt, Bt, kt) {
      return function(tt, rt, Bt, kt) {
        let St, Nt, gt = {},
          Lt = new Qt,
          Yt = function(tt) {
            let rt = tt.v !== St ? tt.v : tt.w,
              kt = gt[rt];
            if (!kt) return;
            let Yt = Bt(tt),
              Dt = Nt.distance + Yt;
            if (Yt < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + tt + " Weight: " + Yt);
            Dt < kt.distance && (kt.distance = Dt, kt.predecessor = St, Lt.decrease(rt, Dt))
          };
        for (tt.nodes().forEach((function(tt) {
            let Bt = tt === rt ? 0 : Number.POSITIVE_INFINITY;
            gt[tt] = {
              distance: Bt,
              predecessor: ""
            }, Lt.add(tt, Bt)
          })); Lt.size() > 0;) {
          St = Lt.removeMin();
          let tt = gt[St];
          if (!tt || tt.distance === Number.POSITIVE_INFINITY) break;
          Nt = tt, kt(St).forEach(Yt)
        }
        return gt
      }(tt, String(rt), Bt || wt, kt || function(rt) {
        var Bt;
        return null != (Bt = tt.outEdges(rt)) ? Bt : []
      })
    }

    function Ot(tt, rt, Bt) {
      return tt.nodes().reduce((function(kt, St) {
        return kt[St] = ht(tt, St, rt, Bt), kt
      }), {})
    }

    function jt(tt) {
      let rt = 0,
        Bt = [],
        kt = {},
        St = [];

      function Nt(gt) {
        var Lt;
        let Yt = kt[gt] = {
          onStack: !0,
          lowlink: rt,
          index: rt++
        };
        if (Bt.push(gt), null == (Lt = tt.successors(gt)) || Lt.forEach((function(tt) {
            if (tt in kt) {
              let rt = kt[tt];
              null != rt && rt.onStack && (Yt.lowlink = Math.min(Yt.lowlink, rt.index))
            } else {
              Nt(tt);
              let rt = kt[tt];
              rt && (Yt.lowlink = Math.min(Yt.lowlink, rt.lowlink))
            }
          })), Yt.lowlink === Yt.index) {
          let tt, rt = [];
          do {
            tt = Bt.pop();
            let St = kt[tt];
            St && (St.onStack = !1), rt.push(tt)
          } while (gt !== tt);
          St.push(rt)
        }
      }
      return tt.nodes().forEach((function(tt) {
        tt in kt || Nt(tt)
      })), St
    }

    function Pt(tt) {
      return jt(tt).filter((function(rt) {
        var Bt;
        let kt = rt[0];
        return !!kt && (rt.length > 1 || 1 === rt.length && (null != (Bt = tt.outEdges(kt, kt)) ? Bt : []).length > 0)
      }))
    }
    var ct = () => 1;

    function bt(tt, rt, Bt) {
      return function(tt, rt, Bt) {
        let kt = {},
          St = tt.nodes();
        return St.forEach((function(tt) {
          let Nt = {};
          kt[tt] = Nt, Nt[tt] = {
            distance: 0,
            predecessor: ""
          }, St.forEach((function(rt) {
            tt !== rt && (Nt[rt] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), Bt(tt).forEach((function(Bt) {
            let kt = Bt.v === tt ? Bt.w : Bt.v,
              St = rt(Bt);
            Nt[kt] = {
              distance: St,
              predecessor: tt
            }
          }))
        })), St.forEach((function(tt) {
          let rt = kt[tt];
          rt && St.forEach((function(Bt) {
            let Nt = kt[Bt];
            Nt && St.forEach((function(Bt) {
              let kt = Nt[tt],
                St = rt[Bt],
                gt = Nt[Bt];
              if (kt && St && gt) {
                let tt = kt.distance + St.distance;
                tt < gt.distance && (gt.distance = tt, gt.predecessor = St.predecessor)
              }
            }))
          }))
        })), kt
      }(tt, rt || ct, Bt || function(rt) {
        var Bt;
        return null != (Bt = tt.outEdges(rt)) ? Bt : []
      })
    }
    var mt = class extends Error {
      constructor(tt) {
        super(tt), this.name = "CycleException"
      }
    };

    function yt(tt) {
      let rt = {},
        Bt = {},
        kt = [];
      if (tt.sinks().forEach((function St(Nt) {
          var gt;
          if (Nt in Bt) throw new mt;
          Nt in rt || (Bt[Nt] = !0, rt[Nt] = !0, null == (gt = tt.predecessors(Nt)) || gt.forEach(St), delete Bt[Nt], kt.push(Nt))
        })), Object.keys(rt).length !== tt.nodeCount()) throw new mt;
      return kt
    }

    function Ft(tt) {
      try {
        yt(tt)
      } catch (rt) {
        if (rt instanceof mt) return !1;
        throw rt
      }
      return !0
    }

    function pt(tt, rt, Bt, kt, St) {
      Array.isArray(rt) || (rt = [rt]);
      let Nt = rt => {
          var Bt;
          return null != (Bt = tt.isDirected() ? tt.successors(rt) : tt.neighbors(rt)) ? Bt : []
        },
        gt = {};
      return rt.forEach((function(rt) {
        if (!tt.hasNode(rt)) throw new Error("Graph does not have node: " + rt);
        St = st(tt, rt, "post" === Bt, gt, Nt, kt, St)
      })), St
    }

    function st(tt, rt, Bt, kt, St, Nt, gt) {
      return rt in kt || (kt[rt] = !0, Bt || (gt = Nt(gt, rt)), St(rt).forEach((function(rt) {
        gt = st(tt, rt, Bt, kt, St, Nt, gt)
      })), Bt && (gt = Nt(gt, rt))), gt
    }

    function Ct(tt, rt, Bt) {
      return pt(tt, rt, Bt, (function(tt, rt) {
        return tt.push(rt), tt
      }), [])
    }

    function Vt(tt, rt) {
      return Ct(tt, rt, "post")
    }

    function Tt(tt, rt) {
      return Ct(tt, rt, "pre")
    }

    function ut(tt, rt) {
      var Bt;
      let kt, St = new Yt,
        Nt = {},
        gt = new Qt;

      function Lt(tt) {
        let Bt = tt.v === kt ? tt.w : tt.v,
          St = gt.priority(Bt);
        if (void 0 !== St) {
          let Lt = rt(tt);
          Lt < St && (Nt[Bt] = kt, gt.decrease(Bt, Lt))
        }
      }
      if (0 === tt.nodeCount()) return St;
      tt.nodes().forEach((function(tt) {
        gt.add(tt, Number.POSITIVE_INFINITY), St.setNode(tt)
      }));
      let Dt = tt.nodes()[0];
      void 0 !== Dt && gt.decrease(Dt, 0);
      let dt = !1;
      for (; gt.size() > 0;) {
        if (kt = gt.removeMin(), kt in Nt) St.setEdge(kt, Nt[kt]);
        else {
          if (dt) throw new Error("Input graph is not connected: " + tt);
          dt = !0
        }
        null == (Bt = tt.nodeEdges(kt)) || Bt.forEach(Lt)
      }
      return St
    }

    function Jt(tt, rt, Bt, kt) {
      return function(tt, rt, Bt, kt) {
        if (void 0 === Bt) return ht(tt, rt, Bt, kt);
        let St = !1,
          Nt = tt.nodes();
        for (let gt = 0; gt < Nt.length; gt++) {
          let Lt = Nt[gt];
          if (void 0 === Lt) continue;
          let Yt = kt(Lt);
          for (let tt = 0; tt < Yt.length; tt++) {
            let rt = Yt[tt];
            if (!rt) continue;
            let kt = rt.v === Lt ? rt.v : rt.w;
            Bt({
              v: kt,
              w: kt === rt.v ? rt.w : rt.v
            }) < 0 && (St = !0)
          }
          if (St) return Zt(tt, rt, Bt, kt)
        }
        return ht(tt, rt, Bt, kt)
      }(tt, rt, Bt, null != kt ? kt : rt => {
        var Bt;
        return null != (Bt = tt.outEdges(rt)) ? Bt : []
      })
    }
    var At = Yt;

    function qt(tt, rt, Bt, kt) {
      let St = kt;
      for (; tt.hasNode(St);) St = tr(kt);
      return Bt.dummy = rt, tt.setNode(St, Bt), St
    }

    function zt(tt) {
      let rt = new At({
        multigraph: tt.isMultigraph()
      }).setGraph(tt.graph());
      return tt.nodes().forEach((Bt => {
        tt.children(Bt).length || rt.setNode(Bt, tt.node(Bt))
      })), tt.edges().forEach((Bt => {
        rt.setEdge(Bt, tt.edge(Bt))
      })), rt
    }

    function lt(tt, rt) {
      let Bt, kt, St = tt.x,
        Nt = tt.y,
        gt = rt.x - St,
        Lt = rt.y - Nt,
        Yt = tt.width / 2,
        Dt = tt.height / 2;
      if (!gt && !Lt) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(Lt) * Yt > Math.abs(gt) * Dt ? (Lt < 0 && (Dt = -Dt), Bt = Dt * gt / Lt, kt = Dt) : (gt < 0 && (Yt = -Yt), Bt = Yt, kt = Yt * Lt / gt), {
        x: St + Bt,
        y: Nt + kt
      }
    }

    function ot(tt) {
      let rt = rr(It(tt) + 1).map((() => []));
      return tt.nodes().forEach((Bt => {
        let kt = tt.node(Bt),
          St = kt.rank;
        void 0 !== St && (rt[St] || (rt[St] = []), rt[St][kt.order] = Bt)
      })), rt
    }

    function et(tt, rt, Bt, kt) {
      let St = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (St.rank = Bt, St.order = kt), qt(tt, "border", St, rt)
    }
    var Ht = 65535;

    function vt(tt, rt) {
      if (rt.length > Ht) {
        let Bt = function(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ht,
            Bt = [];
          for (let kt = 0; kt < tt.length; kt += rt) {
            let St = tt.slice(kt, kt + rt);
            Bt.push(St)
          }
          return Bt
        }(rt);
        return tt(...Bt.map((rt => tt(...rt))))
      }
      return tt(...rt)
    }

    function It(tt) {
      let rt = tt.nodes().map((rt => {
        let Bt = tt.node(rt).rank;
        return void 0 === Bt ? Number.MIN_VALUE : Bt
      }));
      return vt(Math.max, rt)
    }

    function Gt(tt, rt) {
      let Bt = Date.now();
      try {
        return rt()
      } finally {
        console.log(tt + " time: " + (Date.now() - Bt) + "ms")
      }
    }

    function Rt(tt, rt) {
      return rt()
    }
    var Et = 0;

    function tr(tt) {
      return tt + "" + ++Et
    }

    function rr(tt, rt) {
      let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == rt && (rt = tt, tt = 0);
      let kt = tt => tt < rt;
      Bt < 0 && (kt = tt => rt < tt);
      let St = [];
      for (let Nt = tt; kt(Nt); Nt += Bt) St.push(Nt);
      return St
    }

    function Br(tt, rt) {
      let Bt = {};
      for (let kt of rt) void 0 !== tt[kt] && (Bt[kt] = tt[kt]);
      return Bt
    }

    function kr(tt, rt) {
      let Bt;
      return Bt = "string" == typeof rt ? tt => tt[rt] : rt, Object.entries(tt).reduce(((tt, rt) => {
        let [kt, St] = rt;
        return tt[kt] = Bt(St, kt), tt
      }), {})
    }
    var Sr = "\0";

    function Nr(tt, rt, Bt) {
      var kt, St, Nt, gt, Lt, Yt;
      if (!(tt && rt && Bt && "edge" === rt.dummy && "edge" === Bt.dummy && rt.edgeObj && Bt.edgeObj && tt[rt.edgeObj.v] && tt[Bt.edgeObj.v] && tt[rt.edgeObj.w] && tt[Bt.edgeObj.w])) return 0;
      let Dt = !0;
      rt.edgeObj.w === Bt.edgeObj.w && (Dt = !1);
      let dt = Dt ? null != (St = null == (kt = tt[rt.edgeObj.v]) ? void 0 : kt.rank) ? St : NaN : null != (gt = null == (Nt = tt[rt.edgeObj.w]) ? void 0 : Nt.rank) ? gt : NaN,
        xt = Object.entries(tt).find((tt => {
          var Bt, kt;
          return (null == (Bt = tt[1].edgeObj) ? void 0 : Bt.v) === rt.edgeObj.v && (null == (kt = tt[1].edgeObj) ? void 0 : kt.w) === rt.edgeObj.w && tt[1].rank === dt
        })),
        nt = Object.entries(tt).find((tt => {
          var rt, kt;
          return (null == (rt = tt[1].edgeObj) ? void 0 : rt.v) === Bt.edgeObj.v && (null == (kt = tt[1].edgeObj) ? void 0 : kt.w) === Bt.edgeObj.w && tt[1].rank === dt
        }));
      if (!xt || !nt) return 0;
      let Ut = null != (Lt = xt[1].order) ? Lt : NaN,
        Mt = null != (Yt = nt[1].order) ? Yt : NaN;
      return isNaN(Ut - Mt) ? 0 : Ut - Mt
    }
    var gr = "3.1.1";

    function Lr(tt) {
      tt._prev._next = tt._next, tt._next._prev = tt._prev, delete tt._next, delete tt._prev
    }

    function Yr(tt, rt) {
      if ("_next" !== tt && "_prev" !== tt) return rt
    }
    var Dr = class {
        constructor() {
          St(this, "_sentinel");
          let tt = {};
          tt._next = tt._prev = tt, this._sentinel = tt
        }
        dequeue() {
          let tt = this._sentinel,
            rt = tt._prev;
          if (rt !== tt) return Lr(rt), rt
        }
        enqueue(tt) {
          let rt = this._sentinel;
          tt._prev && tt._next && Lr(tt), tt._next = rt._next, rt._next._prev = tt, rt._next = tt, tt._prev = rt
        }
        toString() {
          let tt = [],
            rt = this._sentinel,
            Bt = rt._prev;
          for (; Bt !== rt;) tt.push(JSON.stringify(Bt, Yr)), Bt = Bt._prev;
          return "[" + tt.join(", ") + "]"
        }
      },
      dr = () => 1;

    function xr(tt, rt) {
      if (tt.nodeCount() <= 1) return [];
      let Bt = function(tt, rt) {
        let Bt = new At,
          kt = 0,
          St = 0;
        tt.nodes().forEach((tt => {
          Bt.setNode(tt, {
            v: tt,
            in: 0,
            out: 0
          })
        })), tt.edges().forEach((tt => {
          let Nt = Bt.edge(tt.v, tt.w) || 0,
            gt = rt(tt),
            Lt = Nt + gt;
          Bt.setEdge(tt.v, tt.w, Lt);
          let Yt = Bt.node(tt.v),
            Dt = Bt.node(tt.w);
          St = Math.max(St, Yt.out += gt), kt = Math.max(kt, Dt.in += gt)
        }));
        let Nt = function(tt) {
            let rt = [];
            for (let Bt = 0; Bt < tt; Bt++) rt.push(Bt);
            return rt
          }(St + kt + 3).map((() => new Dr)),
          gt = kt + 1;
        return Bt.nodes().forEach((tt => {
          Ur(Nt, gt, Bt.node(tt))
        })), {
          graph: Bt,
          buckets: Nt,
          zeroIdx: gt
        }
      }(tt, rt || dr);
      return function(tt, rt, Bt) {
        var kt;
        let St, Nt = [],
          gt = rt[rt.length - 1],
          Lt = rt[0];
        for (; tt.nodeCount();) {
          for (; St = Lt.dequeue();) nr(tt, rt, Bt, St);
          for (; St = gt.dequeue();) nr(tt, rt, Bt, St);
          if (tt.nodeCount())
            for (let gt = rt.length - 2; gt > 0; --gt)
              if (St = null == (kt = rt[gt]) ? void 0 : kt.dequeue(), St) {
                Nt = Nt.concat(nr(tt, rt, Bt, St, !0) || []);
                break
              }
        }
        return Nt
      }(Bt.graph, Bt.buckets, Bt.zeroIdx).flatMap((rt => tt.outEdges(rt.v, rt.w) || []))
    }

    function nr(tt, rt, Bt, kt, St) {
      let Nt = [],
        gt = St ? Nt : void 0;
      return (tt.inEdges(kt.v) || []).forEach((kt => {
        let gt = tt.edge(kt),
          Lt = tt.node(kt.v);
        St && Nt.push({
          v: kt.v,
          w: kt.w
        }), Lt.out -= gt, Ur(rt, Bt, Lt)
      })), (tt.outEdges(kt.v) || []).forEach((kt => {
        let St = tt.edge(kt),
          Nt = kt.w,
          gt = tt.node(Nt);
        gt.in -= St, Ur(rt, Bt, gt)
      })), tt.removeNode(kt.v), gt
    }

    function Ur(tt, rt, Bt) {
      var kt, St, Nt;
      Bt.out ? Bt.in ? null == (Nt = tt[Bt.out - Bt.in + rt]) || Nt.enqueue(Bt) : null == (St = tt[tt.length - 1]) || St.enqueue(Bt) : null == (kt = tt[0]) || kt.enqueue(Bt)
    }

    function Mr(tt, rt) {
      var Bt;
      ("greedy" === tt.graph().acyclicer ? xr(tt, (Bt = tt, tt => Bt.edge(tt).weight)) : function(tt, rt) {
        let Bt = [],
          kt = {},
          St = {};

        function Nt(rt) {
          Object.hasOwn(St, rt) || (St[rt] = !0, kt[rt] = !0, tt.outEdges(rt).forEach((tt => {
            Object.hasOwn(kt, tt.w) ? Bt.push(tt) : Nt(tt.w)
          })), delete kt[rt])
        }

        function gt(Nt) {
          var Lt;
          Object.hasOwn(St, Nt) || (St[Nt] = !0, kt[Nt] = !0, null == (Lt = tt.outEdges(Nt)) || Lt.forEach((St => {
            var Lt, Yt;
            Object.hasOwn(kt, St.w) || (null == (Lt = rt.node(Nt)) ? void 0 : Lt.rank) > (null == (Yt = rt.node(St.w)) ? void 0 : Yt.rank) && function(tt, rt, Bt) {
              let kt = new Set;

              function St(rt) {
                var Nt;
                if (tt.sources().includes(rt)) return !0;
                kt.add(rt);
                for (let gt of null != (Nt = tt.inEdges(rt)) ? Nt : [])
                  if ((gt.v !== Bt.v || gt.w !== Bt.w) && !kt.has(gt.v) && St(gt.v)) return !0;
                return !1
              }
              return St(rt)
            }(tt, St.w, St) ? Bt.push(St) : gt(St.w)
          })), delete kt[Nt])
        }
        let Lt = Nt;
        return rt && "function" == typeof rt.node && (Lt = gt), tt.sources().forEach(Lt), tt.nodes().forEach(Lt), Bt
      }(tt, null != rt ? rt : null)).forEach((rt => {
        let Bt = tt.edge(rt);
        tt.removeEdge(rt), Bt.forwardName = rt.name, Bt.reversed = !0, tt.setEdge(rt.w, rt.v, Bt, tr("rev"))
      }))
    }

    function ir(tt) {
      tt.graph().dummyChains = [], tt.edges().forEach((rt => function(tt, rt) {
        let Bt, kt, St, Nt = rt.v,
          gt = tt.node(Nt).rank,
          Lt = rt.w,
          Yt = tt.node(Lt).rank,
          Dt = rt.name,
          dt = tt.edge(rt),
          xt = dt.labelRank;
        if (Yt === gt + 1) return;
        for (tt.removeEdge(rt), St = 0, ++gt; gt < Yt; ++St, ++gt) dt.points = [], kt = {
          width: 0,
          height: 0,
          edgeLabel: dt,
          edgeObj: rt,
          rank: gt
        }, Bt = qt(tt, "edge", kt, "_d"), gt === xt && (kt.width = dt.width, kt.height = dt.height, kt.dummy = "edge-label", kt.labelpos = dt.labelpos), tt.setEdge(Nt, Bt, {
          weight: dt.weight
        }, Dt), 0 === St && tt.graph().dummyChains.push(Bt), Nt = Bt;
        tt.setEdge(Nt, Lt, {
          weight: dt.weight
        }, Dt)
      }(tt, rt)))
    }

    function Wr(tt) {
      let rt = {};
      tt.sources().forEach((function Bt(kt) {
        let St = tt.node(kt);
        if (Object.hasOwn(rt, kt)) return St.rank;
        rt[kt] = !0;
        let Nt = tt.outEdges(kt),
          gt = Nt ? Nt.map((rt => null == rt ? Number.POSITIVE_INFINITY : Bt(rt.w) - tt.edge(rt).minlen)) : [],
          Lt = vt(Math.min, gt);
        return Lt === Number.POSITIVE_INFINITY && (Lt = 0), St.rank = Lt
      }))
    }

    function fr(tt, rt) {
      return tt.node(rt.w).rank - tt.node(rt.v).rank - tt.edge(rt).minlen
    }
    var Kr = function(tt) {
      let rt = new At({
          directed: !1
        }),
        Bt = tt.nodes();
      if (0 === Bt.length) throw new Error("Graph must have at least one node");
      let kt, St, Nt = Bt[0],
        gt = tt.nodeCount();
      for (rt.setNode(Nt, {}); Zr(rt, tt) < gt && (kt = Xr(rt, tt), kt);) St = rt.hasNode(kt.v) ? fr(tt, kt) : -fr(tt, kt), Qr(rt, tt, St);
      return rt
    };

    function Zr(tt, rt) {
      return tt.nodes().forEach((function Bt(kt) {
        let St = rt.nodeEdges(kt);
        St && St.forEach((St => {
          let Nt = St.v,
            gt = kt === Nt ? St.w : Nt;
          !tt.hasNode(gt) && !fr(rt, St) && (tt.setNode(gt, {}), tt.setEdge(kt, gt, {}), Bt(gt))
        }))
      })), tt.nodeCount()
    }

    function Xr(tt, rt) {
      return rt.edges().reduce(((Bt, kt) => {
        let St = Number.POSITIVE_INFINITY;
        return tt.hasNode(kt.v) !== tt.hasNode(kt.w) && (St = fr(rt, kt)), St < Bt[0] ? [St, kt] : Bt
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function Qr(tt, rt, Bt) {
      tt.nodes().forEach((tt => rt.node(tt).rank += Bt))
    }
    var {
      preorder: wr,
      postorder: hr
    } = ft, Or = jr;

    function jr(tt) {
      tt = function(tt) {
        let rt = (new At).setGraph(tt.graph());
        return tt.nodes().forEach((Bt => rt.setNode(Bt, tt.node(Bt)))), tt.edges().forEach((Bt => {
          let kt = rt.edge(Bt.v, Bt.w) || {
              weight: 0,
              minlen: 1
            },
            St = tt.edge(Bt);
          rt.setEdge(Bt.v, Bt.w, {
            weight: kt.weight + St.weight,
            minlen: Math.max(kt.minlen, St.minlen)
          })
        })), rt
      }(tt), Wr(tt);
      let rt, Bt, kt = Kr(tt);
      for (br(kt), Pr(kt, tt); rt = yr(kt);) Bt = Fr(kt, tt, rt), pr(kt, tt, rt, Bt)
    }

    function Pr(tt, rt) {
      let Bt = hr(tt, tt.nodes());
      Bt = Bt.slice(0, Bt.length - 1), Bt.forEach((Bt => function(tt, rt, Bt) {
        let kt = tt.node(Bt).parent,
          St = tt.edge(Bt, kt);
        St.cutvalue = cr(tt, rt, Bt)
      }(tt, rt, Bt)))
    }

    function cr(tt, rt, Bt) {
      let kt = tt.node(Bt).parent,
        St = !0,
        Nt = rt.edge(Bt, kt),
        gt = 0;
      Nt || (St = !1, Nt = rt.edge(kt, Bt)), gt = Nt.weight;
      let Lt = rt.nodeEdges(Bt);
      return Lt && Lt.forEach((Nt => {
        let Lt = Nt.v === Bt,
          Yt = Lt ? Nt.w : Nt.v;
        if (Yt !== kt) {
          let kt = Lt === St,
            Dt = rt.edge(Nt).weight;
          if (gt += kt ? Dt : -Dt, function(tt, rt, Bt) {
              return tt.hasEdge(rt, Bt)
            }(tt, Bt, Yt)) {
            let rt = tt.edge(Bt, Yt).cutvalue;
            gt += kt ? -rt : rt
          }
        }
      })), gt
    }

    function br(tt, rt) {
      arguments.length < 2 && (rt = tt.nodes()[0]), mr(tt, {}, 1, rt)
    }

    function mr(tt, rt, Bt, kt, St) {
      let Nt = Bt,
        gt = tt.node(kt);
      rt[kt] = !0;
      let Lt = tt.neighbors(kt);
      return Lt && Lt.forEach((St => {
        Object.hasOwn(rt, St) || (Bt = mr(tt, rt, Bt, St, kt))
      })), gt.low = Nt, gt.lim = Bt++, St ? gt.parent = St : delete gt.parent, Bt
    }

    function yr(tt) {
      return tt.edges().find((rt => tt.edge(rt).cutvalue < 0))
    }

    function Fr(tt, rt, Bt) {
      let kt = Bt.v,
        St = Bt.w;
      rt.hasEdge(kt, St) || (kt = Bt.w, St = Bt.v);
      let Nt = tt.node(kt),
        gt = tt.node(St),
        Lt = Nt,
        Yt = !1;
      return Nt.lim > gt.lim && (Lt = gt, Yt = !0), rt.edges().filter((rt => Yt === ar(tt, tt.node(rt.v), Lt) && Yt !== ar(tt, tt.node(rt.w), Lt))).reduce(((tt, Bt) => fr(rt, Bt) < fr(rt, tt) ? Bt : tt))
    }

    function pr(tt, rt, Bt, kt) {
      let St = Bt.v,
        Nt = Bt.w;
      tt.removeEdge(St, Nt), tt.setEdge(kt.v, kt.w, {}), br(tt), Pr(tt, rt),
        function(tt, rt) {
          let Bt = tt.nodes().find((rt => !tt.node(rt).parent));
          if (!Bt) return;
          let kt = wr(tt, [Bt]);
          kt = kt.slice(1), kt.forEach((Bt => {
            let kt = tt.node(Bt).parent,
              St = rt.edge(Bt, kt),
              Nt = !1;
            St || (St = rt.edge(kt, Bt), Nt = !0), rt.node(Bt).rank = rt.node(kt).rank + (Nt ? St.minlen : -St.minlen)
          }))
        }(tt, rt)
    }

    function ar(tt, rt, Bt) {
      return Bt.low <= rt.lim && rt.lim <= Bt.lim
    }
    jr.initLowLimValues = br, jr.initCutValues = Pr, jr.calcCutValue = cr, jr.leaveEdge = yr, jr.enterEdge = Fr, jr.exchangeEdges = pr;
    var sr = function(tt) {
      let rt = tt.graph().ranker;
      if ("function" == typeof rt) return rt(tt);
      switch (rt) {
        case "network-simplex":
        default:
          Vr(tt);
          break;
        case "tight-tree":
          ! function(tt) {
            Wr(tt), Kr(tt)
          }(tt);
          break;
        case "longest-path":
          Cr(tt);
        case "none":
      }
    };
    var Cr = Wr;

    function Vr(tt) {
      Or(tt)
    }
    var Tr = function(tt) {
      let rt = function(tt) {
          let rt = {},
            Bt = 0;

          function kt(St) {
            let Nt = Bt;
            tt.children(St).forEach(kt), rt[St] = {
              low: Nt,
              lim: Bt++
            }
          }
          return tt.children(Sr).forEach(kt), rt
        }(tt),
        Bt = tt.graph();
      if (!Array.isArray(Bt.dummyChains)) return;
      Bt.dummyChains.forEach((Bt => {
        let kt = tt.node(Bt),
          St = kt.edgeObj,
          Nt = function(tt, rt, Bt, kt) {
            let St, Nt = [],
              gt = [],
              Lt = Math.min(rt[Bt].low, rt[kt].low),
              Yt = Math.max(rt[Bt].lim, rt[kt].lim);
            St = Bt;
            do {
              St = tt.parent(St), Nt.push(St)
            } while (St && (rt[St].low > Lt || Yt > rt[St].lim));
            let Dt = St,
              dt = kt;
            for (;
              (dt = tt.parent(dt)) !== Dt;) gt.push(dt);
            return {
              path: Nt.concat(gt.reverse()),
              lca: Dt
            }
          }(tt, rt, St.v, St.w),
          gt = Nt.path,
          Lt = Nt.lca,
          Yt = 0,
          Dt = gt[Yt],
          dt = !0;
        for (; Bt !== St.w;) {
          if (kt = tt.node(Bt), dt) {
            for (;
              (Dt = gt[Yt]) !== Lt && tt.node(Dt).maxRank < kt.rank;) Yt++;
            Dt === Lt && (dt = !1)
          }
          if (!dt) {
            for (; Yt < gt.length - 1 && tt.node(gt[Yt + 1]).minRank <= kt.rank;) Yt++;
            Dt = gt[Yt]
          }
          void 0 !== Dt && tt.setParent(Bt, Dt), Bt = tt.successors(Bt)[0]
        }
      }))
    };

    function ur(tt) {
      let rt = qt(tt, "root", {}, "_root"),
        Bt = function(tt) {
          let rt = {};

          function Bt(kt, St) {
            let Nt = tt.children(kt);
            Nt && Nt.length && Nt.forEach((tt => Bt(tt, St + 1))), rt[kt] = St
          }
          return tt.children(Sr).forEach((tt => Bt(tt, 1))), rt
        }(tt),
        kt = Object.values(Bt),
        St = vt(Math.max, kt) - 1,
        Nt = 2 * St + 1;
      tt.graph().nestingRoot = rt, tt.edges().forEach((rt => tt.edge(rt).minlen *= Nt));
      let gt = function(tt) {
        return tt.edges().reduce(((rt, Bt) => rt + tt.edge(Bt).weight), 0)
      }(tt) + 1;
      tt.children(Sr).forEach((kt => {
        Jr(tt, rt, Nt, gt, St, Bt, kt)
      })), tt.graph().nodeRankFactor = Nt
    }

    function Jr(tt, rt, Bt, kt, St, Nt, gt) {
      var Lt;
      let Yt = tt.children(gt);
      if (!Yt.length) return void(gt !== rt && tt.setEdge(rt, gt, {
        weight: 0,
        minlen: Bt
      }));
      let Dt = et(tt, "_bt"),
        dt = et(tt, "_bb"),
        xt = tt.node(gt);
      tt.setParent(Dt, gt), xt.borderTop = Dt, tt.setParent(dt, gt), xt.borderBottom = dt, Yt.forEach((Lt => {
        var Yt;
        Jr(tt, rt, Bt, kt, St, Nt, Lt);
        let xt = tt.node(Lt),
          nt = xt.borderTop ? xt.borderTop : Lt,
          Ut = xt.borderBottom ? xt.borderBottom : Lt,
          Mt = xt.borderTop ? kt : 2 * kt,
          it = nt !== Ut ? 1 : St - (null != (Yt = Nt[gt]) ? Yt : 0) + 1;
        tt.setEdge(Dt, nt, {
          weight: Mt,
          minlen: it,
          nestingEdge: !0
        }), tt.setEdge(Ut, dt, {
          weight: Mt,
          minlen: it,
          nestingEdge: !0
        })
      })), tt.parent(gt) || tt.setEdge(rt, Dt, {
        weight: 0,
        minlen: St + (null != (Lt = Nt[gt]) ? Lt : 0)
      })
    }
    var Ar = function(tt) {
      tt.children(Sr).forEach((function rt(Bt) {
        let kt = tt.children(Bt),
          St = tt.node(Bt);
        if (kt.length && kt.forEach(rt), St && Object.hasOwn(St, "minRank")) {
          St.borderLeft = [], St.borderRight = [];
          for (let rt = St.minRank, kt = St.maxRank + 1; rt < kt; ++rt) qr(tt, "borderLeft", "_bl", Bt, St, rt), qr(tt, "borderRight", "_br", Bt, St, rt)
        }
      }))
    };

    function qr(tt, rt, Bt, kt, St, Nt) {
      let gt = {
          width: 0,
          height: 0,
          rank: Nt,
          borderType: rt
        },
        Lt = St[rt][Nt - 1],
        Yt = qt(tt, "border", gt, Bt);
      St[rt][Nt] = Yt, tt.setParent(Yt, kt), Lt && tt.setEdge(Lt, Yt, {
        weight: 1
      })
    }

    function zr(tt) {
      var rt;
      let Bt = null == (rt = tt.graph().rankdir) ? void 0 : rt.toLowerCase();
      ("bt" === Bt || "rl" === Bt) && function(tt) {
        tt.nodes().forEach((rt => er(tt.node(rt)))), tt.edges().forEach((rt => {
          var Bt;
          let kt = tt.edge(rt);
          null == (Bt = kt.points) || Bt.forEach(er), Object.hasOwn(kt, "y") && er(kt)
        }))
      }(tt), ("lr" === Bt || "rl" === Bt) && (function(tt) {
        tt.nodes().forEach((rt => Hr(tt.node(rt)))), tt.edges().forEach((rt => {
          var Bt;
          let kt = tt.edge(rt);
          null == (Bt = kt.points) || Bt.forEach(Hr), Object.hasOwn(kt, "x") && Hr(kt)
        }))
      }(tt), lr(tt))
    }

    function lr(tt) {
      tt.nodes().forEach((rt => or(tt.node(rt)))), tt.edges().forEach((rt => or(tt.edge(rt))))
    }

    function or(tt) {
      let rt = tt.width;
      tt.width = tt.height, tt.height = rt
    }

    function er(tt) {
      tt.y = -tt.y
    }

    function Hr(tt) {
      let rt = tt.x;
      tt.x = tt.y, tt.y = rt
    }

    function vr(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Bt = {},
        kt = tt.nodes().filter((rt => !tt.children(rt).length)),
        St = kt.map((rt => tt.node(rt).rank)),
        Nt = rr(vt(Math.max, St) + 1).map((() => []));
      return kt.sort(((rt, Bt) => tt.node(rt).rank - tt.node(Bt).rank)).forEach((function kt(St) {
        if (Bt[St]) return;
        Bt[St] = !0;
        let gt = tt.node(St);
        Nt[gt.rank].push(St);
        let Lt = tt.successors(St);
        Lt && [...Lt].sort(((Bt, kt) => function(Bt, kt) {
          let St = tt.node(Bt),
            Nt = tt.node(kt);
          return Nr(rt, St, Nt)
        }(Bt, kt))).forEach(kt)
      })), Nt
    }

    function Ir(tt, rt) {
      let Bt = 0;
      for (let kt = 1; kt < rt.length; ++kt) Bt += Gr(tt, rt[kt - 1], rt[kt]);
      return Bt
    }

    function Gr(tt, rt, Bt) {
      let kt = function(tt, rt) {
          return tt.reduce(((tt, Bt, kt) => (tt[Bt] = rt[kt], tt)), {})
        }(Bt, Bt.map(((tt, rt) => rt))),
        St = rt.flatMap((rt => {
          let Bt = tt.outEdges(rt);
          return Bt ? Bt.map((rt => ({
            pos: kt[rt.w],
            weight: tt.edge(rt).weight
          }))).sort(((tt, rt) => tt.pos - rt.pos)) : []
        })),
        Nt = 1;
      for (; Nt < Bt.length;) Nt <<= 1;
      let gt = 2 * Nt - 1;
      Nt -= 1;
      let Lt = new Array(gt).fill(0),
        Yt = 0;
      return St.forEach((tt => {
        let rt = tt.pos + Nt;
        Lt[rt] += tt.weight;
        let Bt = 0;
        for (; rt > 0;) rt % 2 && (Bt += Lt[rt + 1]), rt = rt - 1 >> 1, Lt[rt] += tt.weight;
        Yt += tt.weight * Bt
      })), Yt
    }

    function Rr(tt, rt) {
      let Bt = {};
      return tt.forEach(((tt, rt) => {
          let kt = {
            indegree: 0,
            in: [],
            out: [],
            vs: [tt.v],
            i: rt
          };
          void 0 !== tt.barycenter && (kt.barycenter = tt.barycenter, kt.weight = tt.weight), Bt[tt.v] = kt
        })), rt.edges().forEach((tt => {
          let rt = Bt[tt.v],
            kt = Bt[tt.w];
          void 0 !== rt && void 0 !== kt && (kt.indegree++, rt.out.push(kt))
        })),
        function(tt) {
          let rt = [];

          function Bt(tt) {
            return rt => {
              rt.merged || (void 0 === rt.barycenter || void 0 === tt.barycenter || rt.barycenter >= tt.barycenter) && function(tt, rt) {
                let Bt = 0,
                  kt = 0;
                tt.weight && (Bt += tt.barycenter * tt.weight, kt += tt.weight), rt.weight && (Bt += rt.barycenter * rt.weight, kt += rt.weight), tt.vs = rt.vs.concat(tt.vs), tt.barycenter = Bt / kt, tt.weight = kt, tt.i = Math.min(rt.i, tt.i), rt.merged = !0
              }(tt, rt)
            }
          }

          function kt(rt) {
            return Bt => {
              Bt.in.push(rt), 0 === --Bt.indegree && tt.push(Bt)
            }
          }
          for (; tt.length;) {
            let St = tt.pop();
            rt.push(St), St.in.reverse().forEach(Bt(St)), St.out.forEach(kt(St))
          }
          return rt.filter((tt => !tt.merged)).map((tt => Br(tt, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(Bt).filter((tt => !tt.indegree)))
    }

    function Er(tt, rt, Bt, kt, St) {
      let Nt = {},
        gt = null,
        Lt = null,
        Yt = St;
      "boolean" == typeof rt ? (Yt = rt, Nt = {}) : rt && (Nt = rt, gt = null != Bt ? Bt : null, Lt = null != kt ? kt : null);
      let Dt = function(tt, rt) {
          let Bt = {
            lhs: [],
            rhs: []
          };
          return tt.forEach((tt => {
            rt(tt) ? Bt.lhs.push(tt) : Bt.rhs.push(tt)
          })), Bt
        }(tt, (tt => Object.hasOwn(tt, "barycenter"))),
        dt = Dt.lhs,
        xt = Dt.rhs.sort(((tt, rt) => rt.i - tt.i)),
        nt = [],
        Ut = 0,
        Mt = 0,
        it = 0;
      dt.sort(function(tt, rt, Bt) {
        return (kt, St) => {
          if (kt.barycenter < St.barycenter) return -1;
          if (kt.barycenter > St.barycenter) return 1;
          if (tt && ("string" == typeof kt.vs[0] || "string" == typeof St.vs[0])) {
            let Bt = tt.node(kt.vs[0]),
              Nt = tt.node(St.vs[0]),
              gt = Nr(rt, Bt, Nt);
            if (0 !== gt) return gt
          }
          return Bt ? St.i - kt.i : kt.i - St.i
        }
      }(Lt, gt, !!Yt));
      for (let [ft, Kt] of Object.entries(Nt)) {
        let tt = dt.findIndex((tt => tt.vs[0] === ft));
        dt.splice(tt + 1, 0, Kt)
      }
      it = tB(nt, xt, it), dt.forEach((tt => {
        it += tt.vs.length, nt.push(tt.vs), Ut += tt.barycenter * tt.weight, Mt += tt.weight, it = tB(nt, xt, it)
      }));
      let Wt = {
        vs: nt.flat(1)
      };
      return Mt && (Wt.barycenter = Ut / Mt, Wt.weight = Mt), Wt
    }

    function tB(tt, rt, Bt) {
      let kt;
      for (; rt.length && (kt = rt[rt.length - 1]).i <= Bt;) rt.pop(), tt.push(kt.vs), Bt++;
      return Bt
    }

    function rB(tt, rt, Bt, kt, St) {
      var Nt, gt, Lt, Yt, Dt, dt, xt, nt, Ut, Mt, it;
      let Wt = null,
        ft = St;
      "boolean" == typeof kt ? (ft = kt, Wt = null) : void 0 !== kt && (Wt = kt);
      let Kt = tt.children(rt),
        Zt = tt.node(rt),
        Xt = Zt ? Zt.borderLeft : void 0,
        Qt = Zt ? Zt.borderRight : void 0,
        wt = {};
      Xt && (Kt = Kt.filter((tt => tt !== Xt && tt !== Qt)));
      let ht = function(tt) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((rt => {
          let Bt = tt.inEdges(rt);
          if (!Bt || !Bt.length) return {
            v: rt
          };
          {
            let kt = Bt.reduce(((rt, Bt) => {
              let kt = tt.edge(Bt),
                St = tt.node(Bt.v);
              return {
                sum: rt.sum + kt.weight * St.order,
                weight: rt.weight + kt.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: rt,
              barycenter: kt.sum / kt.weight,
              weight: kt.weight
            }
          }
        }))
      }(tt, Kt);
      ht.forEach((rt => {
        if (tt.children(rt.v).length) {
          let {
            result: kt
          } = rB(tt, rt.v, Bt, Wt, ft);
          wt[rt.v] = kt, Object.hasOwn(kt, "barycenter") && function(tt, rt) {
            void 0 !== tt.barycenter ? (tt.barycenter = (tt.barycenter * tt.weight + rt.barycenter * rt.weight) / (tt.weight + rt.weight), tt.weight += rt.weight) : (tt.barycenter = rt.barycenter, tt.weight = rt.weight)
          }(rt, kt)
        }
      }));
      let Ot = Rr(ht, Bt);
      ! function(tt, rt) {
        tt.forEach((tt => {
          tt.vs = tt.vs.flatMap((tt => rt[tt] ? rt[tt].vs : tt))
        }))
      }(Ot, wt);
      let jt = {},
        Pt = !1;
      for (let bt = 0; bt < Ot.length; bt++)
        for (let rt = bt + 1; rt < Ot.length; rt++)
          if (Ot[bt] && Ot[rt] && null != (Nt = Ot[bt]) && Nt.barycenter && null != (gt = Ot[rt]) && gt.barycenter && (null == (Lt = Ot[bt]) ? void 0 : Lt.barycenter) === Ot[rt].barycenter) {
            let Bt = null != (Dt = null == (Yt = Ot[bt]) ? void 0 : Yt.vs[0]) ? Dt : "",
              kt = null != (xt = null == (dt = Ot[rt]) ? void 0 : dt.vs[0]) ? xt : "",
              St = tt.node(Bt),
              Nt = tt.node(kt);
            if ("edge" === St.dummy && "edge" === Nt.dummy && (null == (nt = St.edgeObj) ? void 0 : nt.v) === (null == (Ut = Nt.edgeObj) ? void 0 : Ut.v) && (null == (Mt = St.edgeObj) ? void 0 : Mt.w) === (null == (it = Nt.edgeObj) ? void 0 : it.w)) {
              if (St.edgeLabel.reversed) {
                jt[kt] = Ot[bt], Ot.splice(bt, 1), bt--;
                break
              }
              jt[Bt] = Ot[rt], Ot.splice(rt, 1), rt--
            } else Pt = !0
          } let ct = Er(Ot, jt, Wt, tt, ft);
      if (Xt && Qt) {
        ct.vs = [Xt, ct.vs, Qt].flat(1);
        let rt = tt.predecessors(Xt);
        if (rt && rt.length) {
          let Bt = tt.node(rt[0]),
            kt = tt.predecessors(Qt),
            St = tt.node(kt[0]);
          Object.hasOwn(ct, "barycenter") || (ct.barycenter = 0, ct.weight = 0), ct.barycenter = (ct.barycenter * ct.weight + Bt.order + St.order) / (ct.weight + 2), ct.weight += 2
        }
      }
      return Object.defineProperty(ct, "result", {
        value: ct,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(ct, "usedBias", {
        value: Pt,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), ct
    }

    function BB(tt, rt, Bt, kt) {
      kt || (kt = tt.nodes());
      let St = function(tt) {
          let rt;
          for (; tt.hasNode(rt = tr("_root")););
          return rt
        }(tt),
        Nt = new At({
          compound: !0
        }).setGraph({
          root: St
        }).setDefaultNodeLabel((rt => tt.node(rt)));
      return kt.forEach((kt => {
        let gt = tt.node(kt),
          Lt = tt.parent(kt);
        if (gt.rank === rt || gt.minRank <= rt && rt <= gt.maxRank) {
          Nt.setNode(kt), Nt.setParent(kt, Lt || St);
          let Yt = tt[Bt](kt);
          Yt && Yt.forEach((rt => {
            let Bt = rt.v === kt ? rt.w : rt.v,
              St = Nt.edge(Bt, kt),
              gt = void 0 !== St ? St.weight : 0;
            Nt.setEdge(Bt, kt, {
              weight: tt.edge(rt).weight + gt
            })
          })), Object.hasOwn(gt, "minRank") && Nt.setNode(kt, {
            borderLeft: gt.borderLeft[rt],
            borderRight: gt.borderRight[rt]
          })
        }
      })), Nt
    }

    function kB(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof rt.customOrder) return void rt.customOrder(tt, kB);
      let kt = It(tt),
        St = SB(tt, rr(1, kt + 1), "inEdges"),
        Nt = SB(tt, rr(kt - 1, -1, -1), "outEdges"),
        gt = vr(tt, Bt);
      if (gB(tt, gt), rt.disableOptimalOrderHeuristic) return;
      let Lt, Yt = Number.POSITIVE_INFINITY,
        Dt = rt.constraints || [];
      for (let dt = 0, xt = 0; xt < 4; ++dt, ++xt) {
        NB(dt % 2 ? St : Nt, dt % 4 >= 2, Dt, Bt), gt = ot(tt);
        let rt = Ir(tt, gt);
        rt < Yt ? (xt = 0, Lt = Object.assign({}, gt), Yt = rt) : rt === Yt && (Lt = structuredClone(gt))
      }
      gB(tt, Lt)
    }

    function SB(tt, rt, Bt) {
      let kt = new Map,
        St = (tt, rt) => {
          kt.has(tt) || kt.set(tt, []), kt.get(tt).push(rt)
        };
      for (let Nt of tt.nodes()) {
        let rt = tt.node(Nt);
        if ("number" == typeof rt.rank && St(rt.rank, Nt), "number" == typeof rt.minRank && "number" == typeof rt.maxRank)
          for (let tt = rt.minRank; tt <= rt.maxRank; tt++) tt !== rt.rank && St(tt, Nt)
      }
      return rt.map((function(rt) {
        return BB(tt, rt, Bt, kt.get(rt) || [])
      }))
    }

    function NB(tt, rt, Bt, kt) {
      let St = !0,
        Nt = new At;
      tt.forEach((function(tt) {
        Bt.forEach((tt => Nt.setEdge(tt.left, tt.right)));
        let gt = tt.graph().root,
          {
            result: Lt,
            usedBias: Yt
          } = rB(tt, gt, Nt, kt, St);
        rt && Yt && (St = !St), Lt.vs.forEach(((rt, Bt) => tt.node(rt).order = Bt)),
          function(tt, rt, Bt) {
            let kt, St = {};
            Bt.forEach((Bt => {
              let Nt, gt, Lt = tt.parent(Bt);
              for (; Lt;) {
                if (Nt = tt.parent(Lt), Nt ? (gt = St[Nt], St[Nt] = Lt) : (gt = kt, kt = Lt), gt && gt !== Lt) return void rt.setEdge(gt, Lt);
                Lt = Nt
              }
            }))
          }(tt, Nt, Lt.vs)
      }))
    }

    function gB(tt, rt) {
      Object.values(rt).forEach((rt => rt.forEach(((rt, Bt) => tt.node(rt).order = Bt))))
    }

    function LB(tt, rt, Bt) {
      if (rt > Bt) {
        let tt = rt;
        rt = Bt, Bt = tt
      }
      let kt = tt[rt];
      kt || (tt[rt] = kt = {}), kt[Bt] = !0
    }

    function YB(tt, rt, Bt) {
      if (rt > Bt) {
        let tt = rt;
        rt = Bt, Bt = tt
      }
      let kt = tt[rt];
      return void 0 !== kt && Object.hasOwn(kt, Bt)
    }

    function DB(tt, rt, Bt, kt) {
      let St = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        Nt = {},
        gt = function(tt, rt, Bt, kt) {
          let St = new At,
            Nt = tt.graph(),
            gt = function(tt, rt, Bt) {
              return (kt, St, Nt) => {
                let gt, Lt = kt.node(St),
                  Yt = kt.node(Nt),
                  Dt = 0;
                if (Dt += Lt.width / 2, Object.hasOwn(Lt, "labelpos")) switch (Lt.labelpos.toLowerCase()) {
                  case "l":
                    gt = -Lt.width / 2;
                    break;
                  case "r":
                    gt = Lt.width / 2
                }
                if (gt && (Dt += Bt ? gt : -gt), gt = void 0, Dt += (Lt.dummy ? rt : tt) / 2, Dt += (Yt.dummy ? rt : tt) / 2, Dt += Yt.width / 2, Object.hasOwn(Yt, "labelpos")) switch (Yt.labelpos.toLowerCase()) {
                  case "l":
                    gt = Yt.width / 2;
                    break;
                  case "r":
                    gt = -Yt.width / 2
                }
                return gt && (Dt += Bt ? gt : -gt), Dt
              }
            }(Nt.nodesep, Nt.edgesep, kt);
          return rt.forEach((rt => {
            let kt;
            rt.forEach((rt => {
              let Nt = Bt[rt];
              if (void 0 !== Nt) {
                if (St.setNode(Nt), void 0 !== kt) {
                  let Lt = Bt[kt];
                  if (void 0 !== Lt) {
                    let Bt = St.edge(Lt, Nt);
                    St.setEdge(Lt, Nt, Math.max(gt(tt, rt, kt), Bt || 0))
                  }
                }
                kt = rt
              }
            }))
          })), St
        }(tt, rt, Bt, St),
        Lt = St ? "borderLeft" : "borderRight";

      function Yt(tt, rt) {
        let Bt = gt.nodes().slice(),
          kt = {},
          St = Bt.pop();
        for (; St;) {
          if (kt[St]) tt(St);
          else {
            kt[St] = !0, Bt.push(St);
            for (let tt of rt(St)) Bt.push(tt)
          }
          St = Bt.pop()
        }
      }
      return Yt((function(tt) {
        let rt = gt.inEdges(tt);
        Nt[tt] = rt ? rt.reduce(((tt, rt) => {
          var Bt;
          let kt = null != (Bt = Nt[rt.v]) ? Bt : 0,
            St = gt.edge(rt);
          return Math.max(tt, kt + (void 0 !== St ? St : 0))
        }), 0) : 0
      }), (function(tt) {
        return gt.predecessors(tt) || []
      })), Yt((function(rt) {
        let Bt = gt.outEdges(rt),
          kt = Number.POSITIVE_INFINITY;
        Bt && (kt = Bt.reduce(((tt, rt) => {
          let Bt = Nt[rt.w],
            kt = gt.edge(rt);
          return Math.min(tt, (void 0 !== Bt ? Bt : 0) - (void 0 !== kt ? kt : 0))
        }), Number.POSITIVE_INFINITY));
        let St = tt.node(rt);
        kt !== Number.POSITIVE_INFINITY && St.borderType !== Lt && (Nt[rt] = Math.max(void 0 !== Nt[rt] ? Nt[rt] : 0, kt))
      }), (function(tt) {
        return gt.successors(tt) || []
      })), Object.keys(kt).forEach((tt => {
        var rt;
        let kt = Bt[tt];
        void 0 !== kt && (Nt[tt] = null != (rt = Nt[kt]) ? rt : 0)
      })), Nt
    }

    function dB(tt, rt) {
      let Bt, kt = ot(tt),
        St = Object.assign(function(tt, rt) {
          let Bt = {};
          return rt.length && rt.reduce((function(rt, kt) {
            let St = 0,
              Nt = 0,
              gt = rt.length,
              Lt = kt[kt.length - 1];
            return kt.forEach(((rt, Yt) => {
              let Dt = function(tt, rt) {
                  if (tt.node(rt).dummy) {
                    let Bt = tt.predecessors(rt);
                    if (Bt) return Bt.find((rt => tt.node(rt).dummy))
                  }
                }(tt, rt),
                dt = Dt ? tt.node(Dt).order : gt;
              (Dt || rt === Lt) && (kt.slice(Nt, Yt + 1).forEach((rt => {
                let kt = tt.predecessors(rt);
                kt && kt.forEach((kt => {
                  let Nt = tt.node(kt),
                    gt = Nt.order;
                  (gt < St || dt < gt) && (!Nt.dummy || !tt.node(rt).dummy) && LB(Bt, kt, rt)
                }))
              })), Nt = Yt + 1, St = dt)
            })), kt
          })), Bt
        }(tt, kt), function(tt, rt) {
          let Bt = {};

          function kt(rt, kt, St, Nt, gt) {
            rr(kt, St).forEach((kt => {
              let St = rt[kt];
              if (void 0 !== St && tt.node(St).dummy) {
                let rt = tt.predecessors(St);
                rt && rt.forEach((rt => {
                  if (void 0 === rt) return;
                  let kt = tt.node(rt);
                  kt.dummy && (kt.order < Nt || kt.order > gt) && LB(Bt, rt, St)
                }))
              }
            }))
          }
          return rt.length && rt.reduce((function(rt, Bt) {
            let St = -1,
              Nt = -1,
              gt = 0;
            return Bt.forEach(((Lt, Yt) => {
              if ("border" === tt.node(Lt).dummy) {
                let rt = tt.predecessors(Lt);
                if (rt && rt.length) {
                  let Lt = rt[0];
                  if (void 0 === Lt) return;
                  Nt = tt.node(Lt).order, kt(Bt, gt, Yt, St, Nt), gt = Yt, St = Nt
                }
              }
              kt(Bt, gt, Bt.length, Nt, rt.length)
            })), Bt
          })), Bt
        }(tt, kt)),
        Nt = {};
      ["u", "d"].forEach((gt => {
        Bt = "u" === gt ? kt : Object.values(kt).reverse(), ["l", "r"].forEach((kt => {
          "r" === kt && (Bt = Bt.map((tt => Object.values(tt).reverse())));
          let Lt = function(tt, rt, Bt, kt, St) {
              let Nt = {},
                gt = {},
                Lt = {};
              return rt.forEach((tt => {
                tt.forEach(((tt, rt) => {
                  Nt[tt] = tt, gt[tt] = tt, Lt[tt] = rt
                }))
              })), rt.forEach((rt => {
                let Yt = -1,
                  Dt = -1,
                  dt = !1,
                  xt = rt,
                  nt = rt.findIndex((rt => (null == St ? void 0 : St.includes(rt)) || xB(rt, tt, St)));
                nt > 0 && (xt = [rt[nt], ...rt.slice(0, nt), ...rt.slice(nt + 1)], dt = !0), xt.forEach((rt => {
                  var xt;
                  let nt = kt(rt);
                  if (nt && nt.length) {
                    null != St && St.includes(rt) && (nt = nt.filter((rt => xB(rt, tt, St))));
                    let kt = nt.sort(((tt, rt) => {
                        let Bt = Lt[tt],
                          kt = Lt[rt];
                        return (void 0 !== Bt ? Bt : 0) - (void 0 !== kt ? kt : 0)
                      })),
                      Ut = (kt.length - 1) / 2;
                    for (let tt = Math.floor(Ut), St = Math.ceil(Ut); tt <= St; ++tt) {
                      let St = kt[tt];
                      if (void 0 === St) continue;
                      let nt = Lt[St];
                      if (void 0 !== nt && gt[rt] === rt && Yt < nt && Lt[St] !== Dt && !YB(Bt, rt, St)) {
                        let tt = Nt[St];
                        void 0 !== tt && (gt[St] = rt, gt[rt] = Nt[rt] = tt, Yt = nt, dt && (Yt = -1, Dt = null != (xt = Lt[St]) ? xt : -1, dt = !1))
                      }
                    }
                  }
                }))
              })), {
                root: Nt,
                align: gt
              }
            }(tt, Bt, St, (rt => ("u" === gt ? tt.predecessors(rt) : tt.successors(rt)) || []), rt),
            Yt = DB(tt, Bt, Lt.root, Lt.align, "r" === kt);
          "r" === kt && (Yt = kr(Yt, (tt => -tt))), Nt[gt + kt] = Yt
        }))
      }));
      let gt = function(tt, rt) {
        return Object.values(rt).reduce(((rt, Bt) => {
          let kt = Number.NEGATIVE_INFINITY,
            St = Number.POSITIVE_INFINITY;
          Object.entries(Bt).forEach((rt => {
            let [Bt, Nt] = rt, gt = function(tt, rt) {
              return tt.node(rt).width
            }(tt, Bt) / 2;
            kt = Math.max(Nt + gt, kt), St = Math.min(Nt - gt, St)
          }));
          let Nt = kt - St;
          return Nt < rt[0] && (rt = [Nt, Bt]), rt
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(tt, Nt);
      return function(tt, rt) {
          let Bt = Object.values(rt),
            kt = vt(Math.min, Bt),
            St = vt(Math.max, Bt);
          ["u", "d"].forEach((Bt => {
            ["l", "r"].forEach((Nt => {
              let gt = Bt + Nt,
                Lt = tt[gt];
              if (!Lt || Lt === rt) return;
              let Yt = Object.values(Lt),
                Dt = kt - vt(Math.min, Yt);
              "l" !== Nt && (Dt = St - vt(Math.max, Yt)), Dt && (tt[gt] = kr(Lt, (tt => tt + Dt)))
            }))
          }))
        }(Nt, gt),
        function(tt) {
          let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            Bt = tt.ul;
          return Bt ? kr(Bt, ((Bt, kt) => {
            var St, Nt;
            if (rt) {
              let Bt = rt.toLowerCase(),
                St = tt[Bt];
              if (St && void 0 !== St[kt]) return St[kt]
            }
            let gt = Object.values(tt).map((tt => {
              let rt = tt[kt];
              return void 0 !== rt ? rt : 0
            })).sort(((tt, rt) => tt - rt));
            return ((null != (St = gt[1]) ? St : 0) + (null != (Nt = gt[2]) ? Nt : 0)) / 2
          })) : {}
        }(Nt, tt.graph().align)
    }

    function xB(tt, rt, Bt) {
      var kt;
      if (!Bt) return !1;
      let St = null == (kt = rt.node(tt)) ? void 0 : kt.edgeObj;
      if (!St || rt.node(tt).edgeLabel.reversed) return !1;
      let Nt = Bt.indexOf(null == St ? void 0 : St.v),
        gt = Bt.indexOf(null == St ? void 0 : St.w);
      return -1 !== Nt && -1 !== gt && Nt === (gt + 1) % Bt.length || Nt === (gt - 1) % Bt.length
    }

    function nB(tt, rt) {
      (function(tt) {
        let rt = ot(tt),
          Bt = tt.graph(),
          kt = Bt.ranksep,
          St = Bt.rankalign,
          Nt = 0;
        rt.forEach((rt => {
          let Bt = rt.reduce(((rt, Bt) => {
            var kt;
            let St = null != (kt = tt.node(Bt).height) ? kt : 0;
            return rt > St ? rt : St
          }), 0);
          rt.forEach((rt => {
            let kt = tt.node(rt);
            kt.y = "top" === St ? Nt + kt.height / 2 : "bottom" === St ? Nt + Bt - kt.height / 2 : Nt + Bt / 2
          })), Nt += Bt + kt
        }))
      })(tt = zt(tt)), Object.entries(dB(tt, rt)).forEach((rt => {
        let [Bt, kt] = rt;
        return tt.node(Bt).x = kt
      }))
    }
    var UB = new WeakMap;

    function MB(tt) {
      return WB(tt, Rt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), tt
    }

    function iB(tt, rt, Bt) {
      let kt = rt;
      for (; void 0 !== kt;) {
        let rt = tt.parent(kt);
        if (rt === Bt) return kt;
        kt = rt
      }
    }

    function WB(tt, rt, Bt) {
      var kt;
      let St = tt.nodes().filter((rt => tt.children(rt).length)),
        Nt = {};
      St.forEach((kt => {
        let St = tt.node(kt);
        if (St && St.rankdir) {
          let gt = new At({
            multigraph: !0,
            compound: !0
          });
          gt.setGraph({
            rankdir: St.rankdir
          });
          let Lt = tt.children(kt);
          Lt.forEach((rt => {
            let Bt = {
              ...tt.node(rt)
            };
            gt.setNode(rt, Bt);
            let St = tt.parent(rt);
            St && St !== kt && Lt.includes(St) && gt.setParent(rt, St)
          }));
          let Yt = new Set;
          tt.edges().forEach((rt => {
            let Bt = iB(tt, rt.v, kt),
              St = iB(tt, rt.w, kt);
            if (Bt && St && Bt !== St) {
              let kt = `${Bt}\0${St}`;
              Yt.has(kt) || (Yt.add(kt), gt.setEdge(Bt, St, {
                ...tt.edge(rt)
              }))
            }
          })), WB(gt, rt, Bt);
          let Dt = cB(gt);
          fB(Dt, rt, Bt, null), KB(gt, Dt);
          let dt = 1 / 0,
            xt = 1 / 0,
            nt = -1 / 0,
            Ut = -1 / 0;
          gt.nodes().forEach((tt => {
            if (tt === kt) return;
            let rt = gt.node(tt);
            rt && "number" == typeof rt.x && "number" == typeof rt.y && "number" == typeof rt.width && "number" == typeof rt.height && (dt = Math.min(dt, rt.x - rt.width / 2), nt = Math.max(nt, rt.x + rt.width / 2), xt = Math.min(xt, rt.y - rt.height / 2), Ut = Math.max(Ut, rt.y + rt.height / 2))
          })), (!isFinite(dt) || !isFinite(xt) || !isFinite(nt) || !isFinite(Ut)) && (dt = xt = 0, nt = Ut = 0);
          let Mt = nt - dt,
            it = Ut - xt;
          Nt[kt] = {
            minX: dt,
            kr: xt,
            maxX: nt,
            Sr: Ut,
            width: Mt,
            height: it,
            offsetX: dt,
            offsetY: xt
          }, St._dagreClusterSubgraph = gt
        }
      }));
      let gt = [],
        Lt = new Map;
      St.forEach((rt => {
        let Bt = tt.node(rt);
        Bt && Bt.rankdir && Nt[rt] && Lt.set(rt, (tt.children(rt) || []).filter((tt => tt !== rt)))
      }));
      let Yt = new Set([...Lt.values()].flat()),
        Dt = new Map;
      Lt.forEach(((rt, Bt) => {
        Yt.has(Bt) || Dt.set(Bt, (rt => {
          let Bt = [],
            kt = (tt.children(rt) || []).filter((tt => tt !== rt));
          for (; kt.length > 0;) {
            let rt = kt.shift();
            Bt.push(rt), (tt.children(rt) || []).filter((tt => tt !== rt)).forEach((tt => kt.push(tt)))
          }
          return Bt
        })(Bt))
      }));
      let dt = new Set([...Dt.values()].flat()),
        xt = tt => {
          for (let [rt, Bt] of Dt)
            if (Bt.includes(tt)) return rt;
          return tt
        },
        nt = [];
      tt.edges().forEach((rt => {
        (dt.has(rt.v) || dt.has(rt.w)) && nt.push({
          edge: rt,
          label: tt.edge(rt)
        })
      }));
      let Ut = new Map;
      dt.forEach((rt => {
        let Bt = tt.parent(rt);
        Ut.set(rt, "string" == typeof Bt ? Bt : void 0)
      })), Dt.forEach(((rt, Bt) => {
        let kt = tt.node(Bt),
          St = [];
        rt.forEach((rt => {
          let Bt = tt.node(rt);
          Bt && (St.push({
            id: rt,
            node: Bt,
            parent: Ut.get(rt)
          }), tt.removeNode(rt))
        }));
        let Lt = nt.filter((tt => {
            let {
              edge: Bt
            } = tt;
            return rt.includes(Bt.v) || rt.includes(Bt.w)
          })),
          Yt = Nt[Bt];
        kt && (gt.push({
          clusterId: Bt,
          subgraph: kt._dagreClusterSubgraph,
          bounds: Yt,
          children: rt,
          removedNodes: St,
          removedEdges: Lt
        }), kt.width = Yt.width, kt.height = Yt.height)
      }));
      let Mt = new Set;
      nt.forEach((rt => {
        let {
          edge: Bt,
          label: kt
        } = rt, St = xt(Bt.v), Nt = xt(Bt.w);
        if (St !== Nt && tt.hasNode(St) && tt.hasNode(Nt)) {
          let rt = `${St}\0${Nt}`;
          Mt.has(rt) || (Mt.add(rt), tt.setEdge(St, Nt, {
            ...kt,
            width: 0,
            height: 0
          }))
        }
      }));
      let it = cB(tt),
        Wt = fB(it, rt, Bt, null != (kt = UB.get(tt)) ? kt : null);
      UB.set(tt, Wt), KB(tt, it), Mt.forEach((rt => {
        let Bt = rt.indexOf("\0"),
          kt = rt.slice(0, Bt),
          St = rt.slice(Bt + 1);
        tt.hasEdge(kt, St) && tt.removeEdge(kt, St)
      })), gt.forEach((rt => {
        let {
          clusterId: Bt,
          subgraph: kt,
          bounds: St,
          removedNodes: Nt,
          removedEdges: gt
        } = rt;
        var Lt, Yt;
        let Dt = tt.node(Bt),
          dt = null != (Lt = null == Dt ? void 0 : Dt.x) ? Lt : 0,
          xt = null != (Yt = null == Dt ? void 0 : Dt.y) ? Yt : 0,
          nt = (St.minX + St.maxX) / 2,
          Ut = (St.kr + St.Sr) / 2;
        Nt.forEach((rt => {
          let {
            id: Bt,
            node: kt,
            parent: St
          } = rt;
          tt.setNode(Bt, kt), void 0 !== St && tt.setParent(Bt, St)
        })), gt.forEach((rt => {
          let {
            edge: Bt,
            label: kt
          } = rt;
          tt.setEdge(Bt, kt)
        })), kt.nodes().forEach((rt => {
          if (rt === Bt) return;
          let St = kt.node(rt),
            Nt = tt.node(rt);
          Nt && St && "number" == typeof St.x && "number" == typeof St.y && (Nt.x = dt + (St.x - nt), Nt.y = xt + (St.y - Ut))
        })), delete Dt._dagreClusterSubgraph
      })), St.forEach((rt => {
        var Bt, kt;
        let St = tt.node(rt),
          gt = Nt[rt];
        if (St && St.rankdir && St._dagreClusterSubgraph && gt) {
          let Nt = St._dagreClusterSubgraph,
            Lt = null != (Bt = St.x) ? Bt : 0,
            Yt = null != (kt = St.y) ? kt : 0,
            Dt = (gt.minX + gt.maxX) / 2,
            dt = (gt.kr + gt.Sr) / 2;
          Nt.nodes().forEach((Bt => {
            if (Bt === rt) return;
            let kt = Nt.node(Bt),
              St = tt.node(Bt);
            if (St && kt && "number" == typeof kt.x && "number" == typeof kt.y) {
              let tt = kt.x - Dt,
                rt = kt.y - dt;
              St.x = Lt + tt, St.y = Yt + rt
            }
          })), delete St._dagreClusterSubgraph
        }
      }))
    }

    function fB(tt, rt, Bt) {
      let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var St, Nt;
      let gt = !1 !== (null == Bt ? void 0 : Bt.useDynamic),
        Lt = gt && null != (St = null == kt ? void 0 : kt.graph) ? St : null,
        Yt = gt && null != (Nt = null == kt ? void 0 : kt.rawNodes) ? Nt : null;
      rt("    makeSpaceForEdgeLabels", (() => function(tt) {
        let rt = tt.graph();
        rt.ranksep /= 2, tt.edges().forEach((Bt => {
          var kt;
          let St = tt.edge(Bt);
          St.minlen *= 2, "c" !== (null != (kt = St.labelpos) ? kt : "r").toLowerCase() && ("TB" === rt.rankdir || "BT" === rt.rankdir ? St.width += St.labeloffset : St.height += St.labeloffset)
        }))
      }(tt))), rt("    removeSelfEdges", (() => function(tt) {
        tt.edges().forEach((rt => {
          if (rt.v === rt.w) {
            let Bt = tt.node(rt.v);
            Bt.selfEdges || (Bt.selfEdges = []), Bt.selfEdges.push({
              e: rt,
              label: tt.edge(rt)
            }), tt.removeEdge(rt)
          }
        }))
      }(tt))), rt("    acyclic", (() => Mr(tt, Lt))), rt("    nestingGraph.run", (() => ur(tt))), rt("    rank", (() => sr(zt(tt)))), rt("    injectEdgeLabelProxies", (() => function(tt) {
        tt.edges().forEach((rt => {
          let Bt = tt.edge(rt);
          if (Bt.width && Bt.height) {
            let Bt = tt.node(rt.v),
              kt = {
                rank: (tt.node(rt.w).rank - Bt.rank) / 2 + Bt.rank,
                e: rt
              };
            qt(tt, "edge-proxy", kt, "_ep")
          }
        }))
      }(tt))), rt("    removeEmptyRanks", (() => function(tt) {
        let rt = tt.nodes().map((rt => tt.node(rt).rank)).filter((tt => void 0 !== tt)),
          Bt = vt(Math.min, rt),
          kt = [];
        tt.nodes().forEach((rt => {
          let St = tt.node(rt).rank - Bt;
          kt[St] || (kt[St] = []), kt[St].push(rt)
        }));
        let St = 0,
          Nt = tt.graph().nodeRankFactor;
        Array.from(kt).forEach(((rt, Bt) => {
          void 0 === rt && Bt % Nt !== 0 ? --St : void 0 !== rt && St && rt.forEach((rt => tt.node(rt).rank += St))
        }))
      }(tt))), rt("    nestingGraph.cleanup", (() => function(tt) {
        let rt = tt.graph();
        tt.removeNode(rt.nestingRoot), delete rt.nestingRoot, tt.edges().forEach((rt => {
          tt.edge(rt).nestingEdge && tt.removeEdge(rt)
        }))
      }(tt))), rt("    normalizeRanks", (() => function(tt) {
        let rt = tt.nodes().map((rt => {
            let Bt = tt.node(rt).rank;
            return void 0 === Bt ? Number.MAX_VALUE : Bt
          })),
          Bt = vt(Math.min, rt);
        tt.nodes().forEach((rt => {
          let kt = tt.node(rt);
          Object.hasOwn(kt, "rank") && (kt.rank -= Bt)
        }))
      }(tt))), rt("    assignRankMinMax", (() => function(tt) {
        let rt = 0;
        tt.nodes().forEach((Bt => {
          let kt = tt.node(Bt);
          kt.borderTop && (kt.minRank = tt.node(kt.borderTop).rank, kt.maxRank = tt.node(kt.borderBottom).rank, rt = Math.max(rt, kt.maxRank))
        })), tt.graph().maxRank = rt
      }(tt))), rt("    removeEdgeLabelProxies", (() => function(tt) {
        tt.nodes().forEach((rt => {
          let Bt = tt.node(rt);
          if ("edge-proxy" === Bt.dummy) {
            let kt = Bt;
            tt.edge(kt.e).labelRank = Bt.rank, tt.removeNode(rt)
          }
        }))
      }(tt))), rt("    normalize.run", (() => ir(tt))), rt("    parentDummyChains", (() => Tr(tt))), rt("    addBorderSegments", (() => Ar(tt))), rt("    order", (() => kB(tt, Bt, Yt))), rt("    insertSelfEdges", (() => function(tt) {
        ot(tt).forEach((rt => {
          let Bt = 0;
          rt.forEach(((rt, kt) => {
            let St = tt.node(rt);
            "number" != typeof St.rank && (St.rank = 0), St.order = kt + Bt, (St.selfEdges || []).forEach((rt => {
              qt(tt, "selfedge", {
                width: rt.label.width,
                height: rt.label.height,
                rank: St.rank,
                order: kt + ++Bt,
                e: rt.e,
                edgeLabel: rt.label
              }, "_se"), (!Array.isArray(rt.label.points) || 7 !== rt.label.points.length) && (rt.label.points = [{
                x: 0,
                y: -10
              }, {
                x: 0,
                y: -10
              }, {
                x: 0,
                y: 0
              }, {
                x: 0,
                y: 10
              }, {
                x: 0,
                y: 10
              }, {
                x: 0,
                y: 0
              }, {
                x: 0,
                y: 0
              }])
            })), delete St.selfEdges
          }))
        }))
      }(tt))), rt("    adjustCoordinateSystem", (() => function(tt) {
        var rt;
        let Bt = null == (rt = tt.graph().rankdir) ? void 0 : rt.toLowerCase();
        ("lr" === Bt || "rl" === Bt) && lr(tt)
      }(tt))), rt("    position", (() => nB(tt, Bt.corePath))), rt("    positionSelfEdges", (() => function(tt) {
        tt.nodes().forEach((rt => {
          let Bt = tt.node(rt),
            kt = tt => "number" == typeof tt && isFinite(tt);
          if ("selfedge" === Bt.dummy) {
            let St = Bt,
              Nt = tt.node(St.e.v),
              gt = kt(null == Nt ? void 0 : Nt.x) ? Nt.x : 0,
              Lt = kt(null == Nt ? void 0 : Nt.y) ? Nt.y : 0,
              Yt = kt(null == Nt ? void 0 : Nt.width) ? Nt.width : 0,
              Dt = kt(null == Nt ? void 0 : Nt.height) ? Nt.height : 0,
              dt = kt(Bt.x) ? Bt.x : gt,
              xt = kt(Bt.y) ? Bt.y : Lt,
              nt = Yt / 2,
              Ut = Dt / 2;
            St.edgeLabel.points = [{
              x: dt + nt,
              y: xt - Ut
            }, {
              x: dt + nt,
              y: xt - Ut
            }, {
              x: dt,
              y: xt
            }, {
              x: dt - nt,
              y: xt + Ut
            }, {
              x: dt - nt,
              y: xt + Ut
            }, {
              x: dt,
              y: xt
            }, {
              x: dt,
              y: xt
            }], St.edgeLabel.x = dt, St.edgeLabel.y = xt, tt.setEdge(St.e, St.edgeLabel), tt.removeNode(rt)
          } else Bt && Array.isArray(Bt.selfEdges) && Bt.selfEdges.forEach((tt => {
            if (!Array.isArray(tt.label.points) || 7 !== tt.label.points.length) {
              let rt = kt(Bt.x) ? Bt.x : 0,
                St = kt(Bt.y) ? Bt.y : 0,
                Nt = (kt(Bt.width) ? Bt.width : 0) / 2,
                gt = (kt(Bt.height) ? Bt.height : 0) / 2;
              tt.label.points = [{
                x: rt + Nt,
                y: St - gt
              }, {
                x: rt + Nt,
                y: St - gt
              }, {
                x: rt,
                y: St
              }, {
                x: rt - Nt,
                y: St + gt
              }, {
                x: rt - Nt,
                y: St + gt
              }, {
                x: rt,
                y: St
              }, {
                x: rt,
                y: St
              }]
            }
          }))
        }))
      }(tt)));
      let Dt = JSON.parse(JSON.stringify(tt._nodes));
      return rt("    removeBorderNodes", (() => function(tt) {
        tt.nodes().forEach((rt => {
          if (tt.children(rt).length) {
            let Bt = tt.node(rt),
              kt = tt.node(Bt.borderTop),
              St = tt.node(Bt.borderBottom),
              Nt = tt.node(Bt.borderLeft[Bt.borderLeft.length - 1]),
              gt = tt.node(Bt.borderRight[Bt.borderRight.length - 1]);
            Bt.width = Math.abs(gt.x - Nt.x), Bt.height = Math.abs(St.y - kt.y), Bt.x = Nt.x + Bt.width / 2, Bt.y = kt.y + Bt.height / 2
          }
        })), tt.nodes().forEach((rt => {
          "border" === tt.node(rt).dummy && tt.removeNode(rt)
        }))
      }(tt))), rt("    normalize.undo", (() => function(tt) {
        tt.graph().dummyChains.forEach((rt => {
          let Bt, kt = tt.node(rt),
            St = kt.edgeLabel;
          for (tt.setEdge(kt.edgeObj, St); kt.dummy;) Bt = tt.successors(rt)[0], tt.removeNode(rt), St.points.push({
            x: kt.x,
            y: kt.y
          }), "edge-label" === kt.dummy && (St.x = kt.x, St.y = kt.y, St.width = kt.width, St.height = kt.height), rt = Bt, kt = tt.node(rt)
        }))
      }(tt))), rt("    fixupEdgeLabelCoords", (() => function(tt) {
        tt.edges().forEach((rt => {
          let Bt = tt.edge(rt);
          if (Object.hasOwn(Bt, "x")) switch (("l" === Bt.labelpos || "r" === Bt.labelpos) && (Bt.width -= Bt.labeloffset), Bt.labelpos) {
            case "l":
              Bt.x -= Bt.width / 2 + Bt.labeloffset;
              break;
            case "r":
              Bt.x += Bt.width / 2 + Bt.labeloffset
          }
        }))
      }(tt))), rt("    undoCoordinateSystem", (() => zr(tt))), rt("    translateGraph", (() => function(tt) {
        let rt = Number.POSITIVE_INFINITY,
          Bt = 0,
          kt = Number.POSITIVE_INFINITY,
          St = 0,
          Nt = tt.graph(),
          gt = Nt.marginx || 0,
          Lt = Nt.marginy || 0;

        function Yt(tt) {
          let Nt = tt.x,
            gt = tt.y,
            Lt = tt.width,
            Yt = tt.height;
          rt = Math.min(rt, Nt - Lt / 2), Bt = Math.max(Bt, Nt + Lt / 2), kt = Math.min(kt, gt - Yt / 2), St = Math.max(St, gt + Yt / 2)
        }
        tt.nodes().forEach((rt => Yt(tt.node(rt)))), tt.edges().forEach((rt => {
          let Bt = tt.edge(rt);
          Object.hasOwn(Bt, "x") && Yt(Bt)
        })), rt -= gt, kt -= Lt, tt.nodes().forEach((Bt => {
          let St = tt.node(Bt);
          St.x -= rt, St.y -= kt
        })), tt.edges().forEach((Bt => {
          let St = tt.edge(Bt);
          St.points.forEach((tt => {
            tt.x -= rt, tt.y -= kt
          })), Object.hasOwn(St, "x") && (St.x -= rt), Object.hasOwn(St, "y") && (St.y -= kt)
        })), Nt.width = Bt - rt + gt, Nt.height = St - kt + Lt
      }(tt))), rt("    assignNodeIntersects", (() => function(tt) {
        tt.edges().forEach((rt => {
          if (rt.v === rt.w) return;
          let Bt, kt, St = tt.edge(rt),
            Nt = tt.node(rt.v),
            gt = tt.node(rt.w);
          St.points ? (Bt = St.points[0], kt = St.points[St.points.length - 1]) : (St.points = [], Bt = gt, kt = Nt), St.points.unshift(lt(Nt, Bt)), St.points.push(lt(gt, kt))
        }))
      }(tt))), rt("    reversePoints", (() => function(tt) {
        tt.edges().forEach((rt => {
          let Bt = tt.edge(rt);
          Bt.reversed && Bt.points.reverse()
        }))
      }(tt))), rt("    acyclic.undo", (() => function(tt) {
        tt.edges().forEach((rt => {
          let Bt = tt.edge(rt);
          if (Bt.reversed) {
            tt.removeEdge(rt);
            let kt = Bt.forwardName;
            delete Bt.reversed, delete Bt.forwardName, tt.setEdge(rt.w, rt.v, Bt, kt)
          }
        }))
      }(tt))), {
        graph: tt,
        rawNodes: Dt
      }
    }

    function KB(tt, rt) {
      tt.nodes().forEach((Bt => {
        let kt = tt.node(Bt),
          St = rt.node(Bt);
        kt && (kt.x = St.x, kt.y = St.y, kt.order = St.order, kt.rank = St.rank, rt.children(Bt).length && (kt.width = St.width, kt.height = St.height))
      })), tt.edges().forEach((Bt => {
        let kt = tt.edge(Bt),
          St = rt.edge(Bt);
        kt.points = St.points, Object.hasOwn(St, "x") && (kt.x = St.x, kt.y = St.y)
      })), tt.graph().width = rt.graph().width, tt.graph().height = rt.graph().height
    }
    var ZB = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      XB = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      QB = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      wB = ["width", "height", "rank"],
      hB = {
        width: 0,
        height: 0
      },
      OB = ["minlen", "weight", "width", "height", "labeloffset"],
      jB = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      PB = ["labelpos"];

    function cB(tt) {
      let rt = new At({
          multigraph: !0,
          compound: !0
        }),
        Bt = mB(tt.graph());
      return rt.setGraph(Object.assign({}, XB, bB(Bt, ZB), Br(Bt, QB))), tt.nodes().forEach((Bt => {
        let kt = bB(mB(tt.node(Bt)), wB);
        Object.keys(hB).forEach((tt => {
          void 0 === kt[tt] && (kt[tt] = hB[tt])
        })), rt.setNode(Bt, kt);
        let St = tt.parent(Bt);
        void 0 !== St && rt.setParent(Bt, St)
      })), tt.edges().forEach((Bt => {
        let kt = mB(tt.edge(Bt));
        rt.setEdge(Bt, Object.assign({}, jB, bB(kt, OB), Br(kt, PB)))
      })), rt
    }

    function bB(tt, rt) {
      return kr(Br(tt, rt), Number)
    }

    function mB(tt) {
      let rt = {};
      return tt && Object.entries(tt).forEach((tt => {
        let [Bt, kt] = tt;
        "string" == typeof Bt && (Bt = Bt.toLowerCase()), rt[Bt] = kt
      })), rt
    }

    function yB(tt) {
      let rt = ot(tt),
        Bt = new At({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return tt.nodes().forEach((rt => {
        Bt.setNode(rt, {
          label: rt
        }), Bt.setParent(rt, "layer" + tt.node(rt).rank)
      })), tt.edges().forEach((tt => Bt.setEdge(tt.v, tt.w, {}, tt.name))), rt.forEach(((tt, rt) => {
        let kt = "layer" + rt;
        Bt.setNode(kt, {
          rank: "same"
        }), tt.reduce(((tt, rt) => (Bt.setEdge(tt, rt, {
          style: "invis"
        }), rt)))
      })), Bt
    }
    var FB = {
        time: Gt,
        notime: Rt
      },
      pB = {
        graphlib: Nt,
        version: gr,
        layout: MB,
        debug: yB,
        util: {
          time: Gt,
          notime: Rt
        }
      }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);