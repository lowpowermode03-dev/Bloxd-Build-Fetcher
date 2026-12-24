/*! For license information please see 4rici8.168.62a15f6d.chunk.js.LICENSE.txt */
export const id = 168;
export const ids = [168];
export const modules = {
  9761: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      Graph: () => Fi,
      debug: () => VU,
      default: () => EU,
      graphlib: () => Wi,
      layout: () => XU,
      util: () => HU,
      version: () => lu
    });
    var ei = Object.defineProperty,
      Ri = (ii, ui, Ui) => ((ii, ui, Ui) => ui in ii ? ei(ii, ui, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Ui
      }) : ii[ui] = Ui)(ii, "symbol" != typeof ui ? ui + "" : ui, Ui),
      Wi = {};
    ((ii, ui) => {
      for (var Ui in ui) ei(ii, Ui, {
        get: ui[Ui],
        enumerable: !0
      })
    })(Wi, {
      Graph: () => Fi,
      alg: () => zi
    });
    var mi = Object.defineProperty,
      li = (ii, ui) => {
        for (var Ui in ui) mi(ii, Ui, {
          get: ui[Ui],
          enumerable: !0
        })
      },
      Gi = class {
        constructor(ii) {
          this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () => {}, this._defaultEdgeLabelFn = () => {}, ii && (this._isDirected = !("directed" in ii) || ii.directed, this._isMultigraph = "multigraph" in ii && ii.multigraph, this._isCompound = "compound" in ii && ii.compound), this._isCompound && (this._parent = {}, this._children = {}, this._children["\0"] = {})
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
        setGraph(ii) {
          return this._label = ii, this
        }
        graph() {
          return this._label
        }
        setDefaultNodeLabel(ii) {
          return this._defaultNodeLabelFn = "function" != typeof ii ? () => ii : ii, this
        }
        nodeCount() {
          return this._nodeCount
        }
        nodes() {
          return Object.keys(this._nodes)
        }
        sources() {
          return this.nodes().filter((ii => 0 === Object.keys(this._in[ii]).length))
        }
        sinks() {
          return this.nodes().filter((ii => 0 === Object.keys(this._out[ii]).length))
        }
        setNodes(ii, ui) {
          return ii.forEach((ii => {
            void 0 !== ui ? this.setNode(ii, ui) : this.setNode(ii)
          })), this
        }
        setNode(ii, ui) {
          return ii in this._nodes ? (arguments.length > 1 && (this._nodes[ii] = ui), this) : (this._nodes[ii] = arguments.length > 1 ? ui : this._defaultNodeLabelFn(ii), this._isCompound && (this._parent[ii] = "\0", this._children[ii] = {}, this._children["\0"][ii] = !0), this._in[ii] = {}, this._preds[ii] = {}, this._out[ii] = {}, this._sucs[ii] = {}, ++this._nodeCount, this)
        }
        node(ii) {
          return this._nodes[ii]
        }
        hasNode(ii) {
          return ii in this._nodes
        }
        removeNode(ii) {
          if (ii in this._nodes) {
            let ui = ii => this.removeEdge(this._edgeObjs[ii]);
            delete this._nodes[ii], this._isCompound && (this._removeFromParentsChildList(ii), delete this._parent[ii], this.children(ii).forEach((ii => {
              this.setParent(ii)
            })), delete this._children[ii]), Object.keys(this._in[ii]).forEach(ui), delete this._in[ii], delete this._preds[ii], Object.keys(this._out[ii]).forEach(ui), delete this._out[ii], delete this._sucs[ii], --this._nodeCount
          }
          return this
        }
        setParent(ii, ui) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === ui) ui = "\0";
          else {
            for (let Ui = ui += ""; void 0 !== Ui; Ui = this.parent(Ui))
              if (Ui === ii) throw new Error("Setting " + ui + " as parent of " + ii + " would create a cycle");
            this.setNode(ui)
          }
          return this.setNode(ii), this._removeFromParentsChildList(ii), this._parent[ii] = ui, this._children[ui][ii] = !0, this
        }
        parent(ii) {
          if (this._isCompound) {
            let ui = this._parent[ii];
            if ("\0" !== ui) return ui
          }
        }
        children() {
          let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let ui = this._children[ii];
            if (ui) return Object.keys(ui)
          } else {
            if ("\0" === ii) return this.nodes();
            if (this.hasNode(ii)) return []
          }
          return []
        }
        predecessors(ii) {
          let ui = this._preds[ii];
          if (ui) return Object.keys(ui)
        }
        successors(ii) {
          let ui = this._sucs[ii];
          if (ui) return Object.keys(ui)
        }
        neighbors(ii) {
          let ui = this.predecessors(ii);
          if (ui) {
            let Ui = new Set(ui),
              ei = this.successors(ii);
            if (ei)
              for (let ii of ei) Ui.add(ii);
            return Array.from(Ui.values())
          }
        }
        isLeaf(ii) {
          var ui;
          let Ui;
          return Ui = this.isDirected() ? this.successors(ii) : this.neighbors(ii), 0 === (null != (ui = null == Ui ? void 0 : Ui.length) ? ui : 0)
        }
        filterNodes(ii) {
          let ui = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          ui.setGraph(this.graph()), Object.entries(this._nodes).forEach((Ui => {
            let [ei, Ri] = Ui;
            ii(ei) && ui.setNode(ei, Ri)
          })), Object.values(this._edgeObjs).forEach((ii => {
            ui.hasNode(ii.v) && ui.hasNode(ii.w) && ui.setEdge(ii, this.edge(ii))
          }));
          let Ui = {},
            ei = ii => {
              let Ri = this.parent(ii);
              return !Ri || ui.hasNode(Ri) ? (Ui[ii] = Ri, Ri) : Ri in Ui ? Ui[Ri] : ei(Ri)
            };
          return this._isCompound && ui.nodes().forEach((ii => ui.setParent(ii, ei(ii)))), ui
        }
        setDefaultEdgeLabel(ii) {
          return this._defaultEdgeLabelFn = "function" != typeof ii ? () => ii : ii, this
        }
        edgeCount() {
          return this._edgeCount
        }
        edges() {
          return Object.values(this._edgeObjs)
        }
        setPath(ii, ui) {
          return ii.reduce(((ii, Ui) => (void 0 !== ui ? this.setEdge(ii, Ui, ui) : this.setEdge(ii, Ui), Ui))), this
        }
        setEdge(ii, ui, Ui, ei) {
          let Ri, Wi, mi, li, Gi = !1;
          "object" == typeof ii && null !== ii && "v" in ii ? (Ri = ii.v, Wi = ii.w, mi = ii.name, 2 === arguments.length && (li = ui, Gi = !0)) : (Ri = ii, Wi = ui, mi = ei, arguments.length > 2 && (li = Ui, Gi = !0)), Ri = "" + Ri, Wi = "" + Wi, void 0 !== mi && (mi = "" + mi);
          let vi = Si(this._isDirected, Ri, Wi, mi);
          if (vi in this._edgeLabels) return Gi && (this._edgeLabels[vi] = li), this;
          if (void 0 !== mi && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(Ri), this.setNode(Wi), this._edgeLabels[vi] = Gi ? li : this._defaultEdgeLabelFn(Ri, Wi, mi);
          let Pi = function(ii, ui, Ui, ei) {
            let Ri = "" + ui,
              Wi = "" + Ui;
            if (!ii && Ri > Wi) {
              let ii = Ri;
              Ri = Wi, Wi = ii
            }
            let mi = {
              v: Ri,
              w: Wi
            };
            return ei && (mi.name = ei), mi
          }(this._isDirected, Ri, Wi, mi);
          return Ri = Pi.v, Wi = Pi.w, Object.freeze(Pi), this._edgeObjs[vi] = Pi, Ii(this._preds[Wi], Ri), Ii(this._sucs[Ri], Wi), this._in[Wi][vi] = Pi, this._out[Ri][vi] = Pi, this._edgeCount++, this
        }
        edge(ii, ui, Ui) {
          let ei = 1 === arguments.length ? Pi(this._isDirected, ii) : Si(this._isDirected, ii, ui, Ui);
          return this._edgeLabels[ei]
        }
        edgeAsObj(ii, ui, Ui) {
          let ei = 1 === arguments.length ? this.edge(ii) : this.edge(ii, ui, Ui);
          return "object" != typeof ei || null === ei ? {
            label: ei
          } : ei
        }
        hasEdge(ii, ui, Ui) {
          return (1 === arguments.length ? Pi(this._isDirected, ii) : Si(this._isDirected, ii, ui, Ui)) in this._edgeLabels
        }
        removeEdge(ii, ui, Ui) {
          let ei = 1 === arguments.length ? Pi(this._isDirected, ii) : Si(this._isDirected, ii, ui, Ui),
            Ri = this._edgeObjs[ei];
          if (Ri) {
            let ii = Ri.v,
              ui = Ri.w;
            delete this._edgeLabels[ei], delete this._edgeObjs[ei], vi(this._preds[ui], ii), vi(this._sucs[ii], ui), delete this._in[ui][ei], delete this._out[ii][ei], this._edgeCount--
          }
          return this
        }
        inEdges(ii, ui) {
          return this.isDirected() ? this.filterEdges(this._in[ii], ii, ui) : this.nodeEdges(ii, ui)
        }
        outEdges(ii, ui) {
          return this.isDirected() ? this.filterEdges(this._out[ii], ii, ui) : this.nodeEdges(ii, ui)
        }
        nodeEdges(ii, ui) {
          if (ii in this._nodes) return this.filterEdges({
            ...this._in[ii],
            ...this._out[ii]
          }, ii, ui)
        }
        _removeFromParentsChildList(ii) {
          delete this._children[this._parent[ii]][ii]
        }
        filterEdges(ii, ui, Ui) {
          if (!ii) return;
          let ei = Object.values(ii);
          return Ui ? ei.filter((ii => ii.v === ui && ii.w === Ui || ii.v === Ui && ii.w === ui)) : ei
        }
      };

    function Ii(ii, ui) {
      ii[ui] ? ii[ui]++ : ii[ui] = 1
    }

    function vi(ii, ui) {
      void 0 !== ii[ui] && !--ii[ui] && delete ii[ui]
    }

    function Si(ii, ui, Ui, ei) {
      let Ri = "" + ui,
        Wi = "" + Ui;
      if (!ii && Ri > Wi) {
        let ii = Ri;
        Ri = Wi, Wi = ii
      }
      return Ri + "\x01" + Wi + "\x01" + (void 0 === ei ? "\0" : ei)
    }

    function Pi(ii, ui) {
      return Si(ii, ui.v, ui.w, ui.name)
    }

    function Di(ii) {
      let ui = {
          options: {
            directed: ii.isDirected(),
            multigraph: ii.isMultigraph(),
            compound: ii.isCompound()
          },
          nodes: Zi(ii),
          edges: Xi(ii)
        },
        Ui = ii.graph();
      return void 0 !== Ui && (ui.value = structuredClone(Ui)), ui
    }

    function Zi(ii) {
      return ii.nodes().map((ui => {
        let Ui = ii.node(ui),
          ei = ii.parent(ui),
          Ri = {
            v: ui
          };
        return void 0 !== Ui && (Ri.value = Ui), void 0 !== ei && (Ri.parent = ei), Ri
      }))
    }

    function Xi(ii) {
      return ii.edges().map((ui => {
        let Ui = ii.edge(ui),
          ei = {
            v: ui.v,
            w: ui.w
          };
        return void 0 !== ui.name && (ei.name = ui.name), void 0 !== Ui && (ei.value = Ui), ei
      }))
    }

    function Qi(ii) {
      let ui = new Gi(ii.options);
      return void 0 !== ii.value && ui.setGraph(ii.value), ii.nodes.forEach((ii => {
        ui.setNode(ii.v, ii.value), ii.parent && ui.setParent(ii.v, ii.parent)
      })), ii.edges.forEach((ii => {
        ui.setEdge({
          v: ii.v,
          w: ii.w,
          name: ii.name
        }, ii.value)
      })), ui
    }
    li({}, {
      read: () => Qi,
      write: () => Di
    });
    var zi = {};
    li(zi, {
      CycleException: () => ni,
      bellmanFord: () => di,
      components: () => si,
      dijkstra: () => Ti,
      dijkstraAll: () => qi,
      findCycles: () => ri,
      floydWarshall: () => ji,
      isAcyclic: () => Hi,
      postorder: () => yi,
      preorder: () => Ki,
      prim: () => ci,
      shortestPaths: () => oi,
      tarjan: () => gi,
      topsort: () => Vi
    });
    var Yi = () => 1;

    function di(ii, ui, Ui, ei) {
      return function(ii, ui, Ui, ei) {
        let Ri, Wi = {},
          mi = 0,
          li = ii.nodes(),
          Gi = function(ii) {
            let ui = Wi[ii.v],
              ei = Wi[ii.w];
            if (!ui || !ei) return;
            let mi = Ui(ii);
            ui.distance + mi < ei.distance && (Wi[ii.w] = {
              distance: ui.distance + mi,
              predecessor: ii.v
            }, Ri = !0)
          },
          Ii = function() {
            li.forEach((function(ii) {
              ei(ii).forEach((function(ui) {
                let Ui = ui.v === ii ? ui.v : ui.w,
                  ei = Ui === ui.v ? ui.w : ui.v;
                Gi({
                  v: Ui,
                  w: ei
                })
              }))
            }))
          };
        li.forEach((function(ii) {
          let Ui = ii === ui ? 0 : Number.POSITIVE_INFINITY;
          Wi[ii] = {
            distance: Ui,
            predecessor: ""
          }
        }));
        let vi = li.length;
        for (let Si = 1; Si < vi && (Ri = !1, mi++, Ii(), Ri); Si++);
        if (mi === vi - 1 && (Ri = !1, Ii(), Ri)) throw new Error("The graph contains a negative weight cycle");
        return Wi
      }(ii, String(ui), Ui || Yi, ei || function(ui) {
        var Ui;
        return null != (Ui = ii.outEdges(ui)) ? Ui : []
      })
    }

    function si(ii) {
      let ui, Ui = {},
        ei = [];

      function Ri(ei) {
        var Wi, mi;
        ei in Ui || (Ui[ei] = !0, ui.push(ei), null == (Wi = ii.successors(ei)) || Wi.forEach(Ri), null == (mi = ii.predecessors(ei)) || mi.forEach(Ri))
      }
      return ii.nodes().forEach((function(ii) {
        ui = [], Ri(ii), ui.length && ei.push(ui)
      })), ei
    }
    var Oi = class {
        constructor() {
          this._arr = [], this._keyIndices = {}
        }
        size() {
          return this._arr.length
        }
        keys() {
          return this._arr.map((ii => ii.key))
        }
        has(ii) {
          return ii in this._keyIndices
        }
        priority(ii) {
          let ui = this._keyIndices[ii];
          if (void 0 !== ui) return this._arr[ui].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(ii, ui) {
          let Ui = this._keyIndices,
            ei = String(ii);
          if (!(ei in Ui)) {
            let ii = this._arr,
              Ri = ii.length;
            return Ui[ei] = Ri, ii.push({
              key: ei,
              priority: ui
            }), this._decrease(Ri), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let ii = this._arr.pop();
          return delete this._keyIndices[ii.key], this._heapify(0), ii.key
        }
        decrease(ii, ui) {
          let Ui = this._keyIndices[ii];
          if (void 0 === Ui) throw new Error(`Key not found: ${ii}`);
          let ei = this._arr[Ui].priority;
          if (ui > ei) throw new Error(`New priority is greater than current priority. Key: ${ii} Old: ${ei} New: ${ui}`);
          this._arr[Ui].priority = ui, this._decrease(Ui)
        }
        _heapify(ii) {
          let ui = this._arr,
            Ui = 2 * ii,
            ei = Ui + 1,
            Ri = ii;
          Ui < ui.length && (Ri = ui[Ui].priority < ui[Ri].priority ? Ui : Ri, ei < ui.length && (Ri = ui[ei].priority < ui[Ri].priority ? ei : Ri), Ri !== ii && (this._swap(ii, Ri), this._heapify(Ri)))
        }
        _decrease(ii) {
          let ui, Ui = this._arr,
            ei = Ui[ii].priority;
          for (; 0 !== ii && (ui = ii >> 1, !(Ui[ui].priority < ei));) this._swap(ii, ui), ii = ui
        }
        _swap(ii, ui) {
          let Ui = this._arr,
            ei = this._keyIndices,
            Ri = Ui[ii],
            Wi = Ui[ui];
          Ui[ii] = Wi, Ui[ui] = Ri, ei[Wi.key] = ii, ei[Ri.key] = ui
        }
      },
      ti = () => 1;

    function Ti(ii, ui, Ui, ei) {
      return function(ii, ui, Ui, ei) {
        let Ri, Wi, mi = {},
          li = new Oi,
          Gi = function(ii) {
            let ui = ii.v !== Ri ? ii.v : ii.w,
              ei = mi[ui];
            if (!ei) return;
            let Gi = Ui(ii),
              Ii = Wi.distance + Gi;
            if (Gi < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + ii + " Weight: " + Gi);
            Ii < ei.distance && (ei.distance = Ii, ei.predecessor = Ri, li.decrease(ui, Ii))
          };
        for (ii.nodes().forEach((function(ii) {
            let Ui = ii === ui ? 0 : Number.POSITIVE_INFINITY;
            mi[ii] = {
              distance: Ui,
              predecessor: ""
            }, li.add(ii, Ui)
          })); li.size() > 0;) {
          Ri = li.removeMin();
          let ii = mi[Ri];
          if (!ii || ii.distance === Number.POSITIVE_INFINITY) break;
          Wi = ii, ei(Ri).forEach(Gi)
        }
        return mi
      }(ii, String(ui), Ui || ti, ei || function(ui) {
        var Ui;
        return null != (Ui = ii.outEdges(ui)) ? Ui : []
      })
    }

    function qi(ii, ui, Ui) {
      return ii.nodes().reduce((function(ei, Ri) {
        return ei[Ri] = Ti(ii, Ri, ui, Ui), ei
      }), {})
    }

    function gi(ii) {
      let ui = 0,
        Ui = [],
        ei = {},
        Ri = [];

      function Wi(mi) {
        var li;
        let Gi = ei[mi] = {
          onStack: !0,
          lowlink: ui,
          index: ui++
        };
        if (Ui.push(mi), null == (li = ii.successors(mi)) || li.forEach((function(ii) {
            if (ii in ei) {
              let ui = ei[ii];
              null != ui && ui.onStack && (Gi.lowlink = Math.min(Gi.lowlink, ui.index))
            } else {
              Wi(ii);
              let ui = ei[ii];
              ui && (Gi.lowlink = Math.min(Gi.lowlink, ui.lowlink))
            }
          })), Gi.lowlink === Gi.index) {
          let ii, ui = [];
          do {
            ii = Ui.pop();
            let Ri = ei[ii];
            Ri && (Ri.onStack = !1), ui.push(ii)
          } while (mi !== ii);
          Ri.push(ui)
        }
      }
      return ii.nodes().forEach((function(ii) {
        ii in ei || Wi(ii)
      })), Ri
    }

    function ri(ii) {
      return gi(ii).filter((function(ui) {
        var Ui;
        let ei = ui[0];
        return !!ei && (ui.length > 1 || 1 === ui.length && (null != (Ui = ii.outEdges(ei, ei)) ? Ui : []).length > 0)
      }))
    }
    var ki = () => 1;

    function ji(ii, ui, Ui) {
      return function(ii, ui, Ui) {
        let ei = {},
          Ri = ii.nodes();
        return Ri.forEach((function(ii) {
          let Wi = {};
          ei[ii] = Wi, Wi[ii] = {
            distance: 0,
            predecessor: ""
          }, Ri.forEach((function(ui) {
            ii !== ui && (Wi[ui] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), Ui(ii).forEach((function(Ui) {
            let ei = Ui.v === ii ? Ui.w : Ui.v,
              Ri = ui(Ui);
            Wi[ei] = {
              distance: Ri,
              predecessor: ii
            }
          }))
        })), Ri.forEach((function(ii) {
          let ui = ei[ii];
          ui && Ri.forEach((function(Ui) {
            let Wi = ei[Ui];
            Wi && Ri.forEach((function(Ui) {
              let ei = Wi[ii],
                Ri = ui[Ui],
                mi = Wi[Ui];
              if (ei && Ri && mi) {
                let ii = ei.distance + Ri.distance;
                ii < mi.distance && (mi.distance = ii, mi.predecessor = Ri.predecessor)
              }
            }))
          }))
        })), ei
      }(ii, ui || ki, Ui || function(ui) {
        var Ui;
        return null != (Ui = ii.outEdges(ui)) ? Ui : []
      })
    }
    var ni = class extends Error {
      constructor(ii) {
        super(ii), this.name = "CycleException"
      }
    };

    function Vi(ii) {
      let ui = {},
        Ui = {},
        ei = [];
      if (ii.sinks().forEach((function Ri(Wi) {
          var mi;
          if (Wi in Ui) throw new ni;
          Wi in ui || (Ui[Wi] = !0, ui[Wi] = !0, null == (mi = ii.predecessors(Wi)) || mi.forEach(Ri), delete Ui[Wi], ei.push(Wi))
        })), Object.keys(ui).length !== ii.nodeCount()) throw new ni;
      return ei
    }

    function Hi(ii) {
      try {
        Vi(ii)
      } catch (ui) {
        if (ui instanceof ni) return !1;
        throw ui
      }
      return !0
    }

    function Ei(ii, ui, Ui, ei, Ri) {
      Array.isArray(ui) || (ui = [ui]);
      let Wi = ui => {
          var Ui;
          return null != (Ui = ii.isDirected() ? ii.successors(ui) : ii.neighbors(ui)) ? Ui : []
        },
        mi = {};
      return ui.forEach((function(ui) {
        if (!ii.hasNode(ui)) throw new Error("Graph does not have node: " + ui);
        Ri = fi(ii, ui, "post" === Ui, mi, Wi, ei, Ri)
      })), Ri
    }

    function fi(ii, ui, Ui, ei, Ri, Wi, mi) {
      return ui in ei || (ei[ui] = !0, Ui || (mi = Wi(mi, ui)), Ri(ui).forEach((function(ui) {
        mi = fi(ii, ui, Ui, ei, Ri, Wi, mi)
      })), Ui && (mi = Wi(mi, ui))), mi
    }

    function Ni(ii, ui, Ui) {
      return Ei(ii, ui, Ui, (function(ii, ui) {
        return ii.push(ui), ii
      }), [])
    }

    function yi(ii, ui) {
      return Ni(ii, ui, "post")
    }

    function Ki(ii, ui) {
      return Ni(ii, ui, "pre")
    }

    function ci(ii, ui) {
      var Ui;
      let ei, Ri = new Gi,
        Wi = {},
        mi = new Oi;

      function li(ii) {
        let Ui = ii.v === ei ? ii.w : ii.v,
          Ri = mi.priority(Ui);
        if (void 0 !== Ri) {
          let li = ui(ii);
          li < Ri && (Wi[Ui] = ei, mi.decrease(Ui, li))
        }
      }
      if (0 === ii.nodeCount()) return Ri;
      ii.nodes().forEach((function(ii) {
        mi.add(ii, Number.POSITIVE_INFINITY), Ri.setNode(ii)
      }));
      let Ii = ii.nodes()[0];
      void 0 !== Ii && mi.decrease(Ii, 0);
      let vi = !1;
      for (; mi.size() > 0;) {
        if (ei = mi.removeMin(), ei in Wi) Ri.setEdge(ei, Wi[ei]);
        else {
          if (vi) throw new Error("Input graph is not connected: " + ii);
          vi = !0
        }
        null == (Ui = ii.nodeEdges(ei)) || Ui.forEach(li)
      }
      return Ri
    }

    function oi(ii, ui, Ui, ei) {
      return function(ii, ui, Ui, ei) {
        if (void 0 === Ui) return Ti(ii, ui, Ui, ei);
        let Ri = !1,
          Wi = ii.nodes();
        for (let mi = 0; mi < Wi.length; mi++) {
          let li = Wi[mi];
          if (void 0 === li) continue;
          let Gi = ei(li);
          for (let ii = 0; ii < Gi.length; ii++) {
            let ui = Gi[ii];
            if (!ui) continue;
            let ei = ui.v === li ? ui.v : ui.w;
            Ui({
              v: ei,
              w: ei === ui.v ? ui.w : ui.v
            }) < 0 && (Ri = !0)
          }
          if (Ri) return di(ii, ui, Ui, ei)
        }
        return Ti(ii, ui, Ui, ei)
      }(ii, ui, Ui, null != ei ? ei : ui => {
        var Ui;
        return null != (Ui = ii.outEdges(ui)) ? Ui : []
      })
    }
    var Fi = Gi;

    function xi(ii, ui, Ui, ei) {
      let Ri = ei;
      for (; ii.hasNode(Ri);) Ri = uu(ei);
      return Ui.dummy = ui, ii.setNode(Ri, Ui), Ri
    }

    function ai(ii) {
      let ui = new Fi({
        multigraph: ii.isMultigraph()
      }).setGraph(ii.graph());
      return ii.nodes().forEach((Ui => {
        ii.children(Ui).length || ui.setNode(Ui, ii.node(Ui))
      })), ii.edges().forEach((Ui => {
        ui.setEdge(Ui, ii.edge(Ui))
      })), ui
    }

    function Ai(ii, ui) {
      let Ui, ei, Ri = ii.x,
        Wi = ii.y,
        mi = ui.x - Ri,
        li = ui.y - Wi,
        Gi = ii.width / 2,
        Ii = ii.height / 2;
      if (!mi && !li) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(li) * Gi > Math.abs(mi) * Ii ? (li < 0 && (Ii = -Ii), Ui = Ii * mi / li, ei = Ii) : (mi < 0 && (Gi = -Gi), Ui = Gi, ei = Gi * li / mi), {
        x: Ri + Ui,
        y: Wi + ei
      }
    }

    function Mi(ii) {
      let ui = Uu(Bi(ii) + 1).map((() => []));
      return ii.nodes().forEach((Ui => {
        let ei = ii.node(Ui),
          Ri = ei.rank;
        void 0 !== Ri && (ui[Ri] || (ui[Ri] = []), ui[Ri][ei.order] = Ui)
      })), ui
    }

    function bi(ii, ui, Ui, ei) {
      let Ri = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (Ri.rank = Ui, Ri.order = ei), xi(ii, "border", Ri, ui)
    }
    var Ji = 65535;

    function wi(ii, ui) {
      if (ui.length > Ji) {
        let Ui = function(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ji,
            Ui = [];
          for (let ei = 0; ei < ii.length; ei += ui) {
            let Ri = ii.slice(ei, ei + ui);
            Ui.push(Ri)
          }
          return Ui
        }(ui);
        return ii(...Ui.map((ui => ii(...ui))))
      }
      return ii(...ui)
    }

    function Bi(ii) {
      let ui = ii.nodes().map((ui => {
        let Ui = ii.node(ui).rank;
        return void 0 === Ui ? Number.MIN_VALUE : Ui
      }));
      return wi(Math.max, ui)
    }

    function Li(ii, ui) {
      let Ui = Date.now();
      try {
        return ui()
      } finally {
        console.log(ii + " time: " + (Date.now() - Ui) + "ms")
      }
    }

    function Ci(ii, ui) {
      return ui()
    }
    var iu = 0;

    function uu(ii) {
      return ii + "" + ++iu
    }

    function Uu(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == ui && (ui = ii, ii = 0);
      let ei = ii => ii < ui;
      Ui < 0 && (ei = ii => ui < ii);
      let Ri = [];
      for (let Wi = ii; ei(Wi); Wi += Ui) Ri.push(Wi);
      return Ri
    }

    function eu(ii, ui) {
      let Ui = {};
      for (let ei of ui) void 0 !== ii[ei] && (Ui[ei] = ii[ei]);
      return Ui
    }

    function Ru(ii, ui) {
      let Ui;
      return Ui = "string" == typeof ui ? ii => ii[ui] : ui, Object.entries(ii).reduce(((ii, ui) => {
        let [ei, Ri] = ui;
        return ii[ei] = Ui(Ri, ei), ii
      }), {})
    }
    var Wu = "\0";

    function mu(ii, ui, Ui) {
      var ei, Ri, Wi, mi, li, Gi;
      if (!(ii && ui && Ui && "edge" === ui.dummy && "edge" === Ui.dummy && ui.edgeObj && Ui.edgeObj && ii[ui.edgeObj.v] && ii[Ui.edgeObj.v] && ii[ui.edgeObj.w] && ii[Ui.edgeObj.w])) return 0;
      let Ii = !0;
      ui.edgeObj.w === Ui.edgeObj.w && (Ii = !1);
      let vi = Ii ? null != (Ri = null == (ei = ii[ui.edgeObj.v]) ? void 0 : ei.rank) ? Ri : NaN : null != (mi = null == (Wi = ii[ui.edgeObj.w]) ? void 0 : Wi.rank) ? mi : NaN,
        Si = Object.entries(ii).find((ii => {
          var Ui, ei;
          return (null == (Ui = ii[1].edgeObj) ? void 0 : Ui.v) === ui.edgeObj.v && (null == (ei = ii[1].edgeObj) ? void 0 : ei.w) === ui.edgeObj.w && ii[1].rank === vi
        })),
        Pi = Object.entries(ii).find((ii => {
          var ui, ei;
          return (null == (ui = ii[1].edgeObj) ? void 0 : ui.v) === Ui.edgeObj.v && (null == (ei = ii[1].edgeObj) ? void 0 : ei.w) === Ui.edgeObj.w && ii[1].rank === vi
        }));
      if (!Si || !Pi) return 0;
      let Di = null != (li = Si[1].order) ? li : NaN,
        Zi = null != (Gi = Pi[1].order) ? Gi : NaN;
      return isNaN(Di - Zi) ? 0 : Di - Zi
    }
    var lu = "3.1.1";

    function Gu(ii) {
      ii._prev._next = ii._next, ii._next._prev = ii._prev, delete ii._next, delete ii._prev
    }

    function Iu(ii, ui) {
      if ("_next" !== ii && "_prev" !== ii) return ui
    }
    var vu = class {
        constructor() {
          Ri(this, "_sentinel");
          let ii = {};
          ii._next = ii._prev = ii, this._sentinel = ii
        }
        dequeue() {
          let ii = this._sentinel,
            ui = ii._prev;
          if (ui !== ii) return Gu(ui), ui
        }
        enqueue(ii) {
          let ui = this._sentinel;
          ii._prev && ii._next && Gu(ii), ii._next = ui._next, ui._next._prev = ii, ui._next = ii, ii._prev = ui
        }
        toString() {
          let ii = [],
            ui = this._sentinel,
            Ui = ui._prev;
          for (; Ui !== ui;) ii.push(JSON.stringify(Ui, Iu)), Ui = Ui._prev;
          return "[" + ii.join(", ") + "]"
        }
      },
      Su = () => 1;

    function Pu(ii, ui) {
      if (ii.nodeCount() <= 1) return [];
      let Ui = function(ii, ui) {
        let Ui = new Fi,
          ei = 0,
          Ri = 0;
        ii.nodes().forEach((ii => {
          Ui.setNode(ii, {
            v: ii,
            in: 0,
            out: 0
          })
        })), ii.edges().forEach((ii => {
          let Wi = Ui.edge(ii.v, ii.w) || 0,
            mi = ui(ii),
            li = Wi + mi;
          Ui.setEdge(ii.v, ii.w, li);
          let Gi = Ui.node(ii.v),
            Ii = Ui.node(ii.w);
          Ri = Math.max(Ri, Gi.out += mi), ei = Math.max(ei, Ii.in += mi)
        }));
        let Wi = function(ii) {
            let ui = [];
            for (let Ui = 0; Ui < ii; Ui++) ui.push(Ui);
            return ui
          }(Ri + ei + 3).map((() => new vu)),
          mi = ei + 1;
        return Ui.nodes().forEach((ii => {
          Zu(Wi, mi, Ui.node(ii))
        })), {
          graph: Ui,
          buckets: Wi,
          zeroIdx: mi
        }
      }(ii, ui || Su);
      return function(ii, ui, Ui) {
        var ei;
        let Ri, Wi = [],
          mi = ui[ui.length - 1],
          li = ui[0];
        for (; ii.nodeCount();) {
          for (; Ri = li.dequeue();) Du(ii, ui, Ui, Ri);
          for (; Ri = mi.dequeue();) Du(ii, ui, Ui, Ri);
          if (ii.nodeCount())
            for (let mi = ui.length - 2; mi > 0; --mi)
              if (Ri = null == (ei = ui[mi]) ? void 0 : ei.dequeue(), Ri) {
                Wi = Wi.concat(Du(ii, ui, Ui, Ri, !0) || []);
                break
              }
        }
        return Wi
      }(Ui.graph, Ui.buckets, Ui.zeroIdx).flatMap((ui => ii.outEdges(ui.v, ui.w) || []))
    }

    function Du(ii, ui, Ui, ei, Ri) {
      let Wi = [],
        mi = Ri ? Wi : void 0;
      return (ii.inEdges(ei.v) || []).forEach((ei => {
        let mi = ii.edge(ei),
          li = ii.node(ei.v);
        Ri && Wi.push({
          v: ei.v,
          w: ei.w
        }), li.out -= mi, Zu(ui, Ui, li)
      })), (ii.outEdges(ei.v) || []).forEach((ei => {
        let Ri = ii.edge(ei),
          Wi = ei.w,
          mi = ii.node(Wi);
        mi.in -= Ri, Zu(ui, Ui, mi)
      })), ii.removeNode(ei.v), mi
    }

    function Zu(ii, ui, Ui) {
      var ei, Ri, Wi;
      Ui.out ? Ui.in ? null == (Wi = ii[Ui.out - Ui.in + ui]) || Wi.enqueue(Ui) : null == (Ri = ii[ii.length - 1]) || Ri.enqueue(Ui) : null == (ei = ii[0]) || ei.enqueue(Ui)
    }

    function Xu(ii, ui) {
      var Ui;
      ("greedy" === ii.graph().acyclicer ? Pu(ii, (Ui = ii, ii => Ui.edge(ii).weight)) : function(ii, ui) {
        let Ui = [],
          ei = {},
          Ri = {};

        function Wi(ui) {
          Object.hasOwn(Ri, ui) || (Ri[ui] = !0, ei[ui] = !0, ii.outEdges(ui).forEach((ii => {
            Object.hasOwn(ei, ii.w) ? Ui.push(ii) : Wi(ii.w)
          })), delete ei[ui])
        }

        function mi(Wi) {
          var li;
          Object.hasOwn(Ri, Wi) || (Ri[Wi] = !0, ei[Wi] = !0, null == (li = ii.outEdges(Wi)) || li.forEach((Ri => {
            var li, Gi;
            Object.hasOwn(ei, Ri.w) || (null == (li = ui.node(Wi)) ? void 0 : li.rank) > (null == (Gi = ui.node(Ri.w)) ? void 0 : Gi.rank) && function(ii, ui, Ui) {
              let ei = new Set;

              function Ri(ui) {
                var Wi;
                if (ii.sources().includes(ui)) return !0;
                ei.add(ui);
                for (let mi of null != (Wi = ii.inEdges(ui)) ? Wi : [])
                  if ((mi.v !== Ui.v || mi.w !== Ui.w) && !ei.has(mi.v) && Ri(mi.v)) return !0;
                return !1
              }
              return Ri(ui)
            }(ii, Ri.w, Ri) ? Ui.push(Ri) : mi(Ri.w)
          })), delete ei[Wi])
        }
        let li = Wi;
        return ui && "function" == typeof ui.node && (li = mi), ii.sources().forEach(li), ii.nodes().forEach(li), Ui
      }(ii, null != ui ? ui : null)).forEach((ui => {
        let Ui = ii.edge(ui);
        ii.removeEdge(ui), Ui.forwardName = ui.name, Ui.reversed = !0, ii.setEdge(ui.w, ui.v, Ui, uu("rev"))
      }))
    }

    function Qu(ii) {
      ii.graph().dummyChains = [], ii.edges().forEach((ui => function(ii, ui) {
        let Ui, ei, Ri, Wi = ui.v,
          mi = ii.node(Wi).rank,
          li = ui.w,
          Gi = ii.node(li).rank,
          Ii = ui.name,
          vi = ii.edge(ui),
          Si = vi.labelRank;
        if (Gi === mi + 1) return;
        for (ii.removeEdge(ui), Ri = 0, ++mi; mi < Gi; ++Ri, ++mi) vi.points = [], ei = {
          width: 0,
          height: 0,
          edgeLabel: vi,
          edgeObj: ui,
          rank: mi
        }, Ui = xi(ii, "edge", ei, "_d"), mi === Si && (ei.width = vi.width, ei.height = vi.height, ei.dummy = "edge-label", ei.labelpos = vi.labelpos), ii.setEdge(Wi, Ui, {
          weight: vi.weight
        }, Ii), 0 === Ri && ii.graph().dummyChains.push(Ui), Wi = Ui;
        ii.setEdge(Wi, li, {
          weight: vi.weight
        }, Ii)
      }(ii, ui)))
    }

    function zu(ii) {
      let ui = {};
      ii.sources().forEach((function Ui(ei) {
        let Ri = ii.node(ei);
        if (Object.hasOwn(ui, ei)) return Ri.rank;
        ui[ei] = !0;
        let Wi = ii.outEdges(ei),
          mi = Wi ? Wi.map((ui => null == ui ? Number.POSITIVE_INFINITY : Ui(ui.w) - ii.edge(ui).minlen)) : [],
          li = wi(Math.min, mi);
        return li === Number.POSITIVE_INFINITY && (li = 0), Ri.rank = li
      }))
    }

    function Yu(ii, ui) {
      return ii.node(ui.w).rank - ii.node(ui.v).rank - ii.edge(ui).minlen
    }
    var du = function(ii) {
      let ui = new Fi({
          directed: !1
        }),
        Ui = ii.nodes();
      if (0 === Ui.length) throw new Error("Graph must have at least one node");
      let ei, Ri, Wi = Ui[0],
        mi = ii.nodeCount();
      for (ui.setNode(Wi, {}); su(ui, ii) < mi && (ei = Ou(ui, ii), ei);) Ri = ui.hasNode(ei.v) ? Yu(ii, ei) : -Yu(ii, ei), tu(ui, ii, Ri);
      return ui
    };

    function su(ii, ui) {
      return ii.nodes().forEach((function Ui(ei) {
        let Ri = ui.nodeEdges(ei);
        Ri && Ri.forEach((Ri => {
          let Wi = Ri.v,
            mi = ei === Wi ? Ri.w : Wi;
          !ii.hasNode(mi) && !Yu(ui, Ri) && (ii.setNode(mi, {}), ii.setEdge(ei, mi, {}), Ui(mi))
        }))
      })), ii.nodeCount()
    }

    function Ou(ii, ui) {
      return ui.edges().reduce(((Ui, ei) => {
        let Ri = Number.POSITIVE_INFINITY;
        return ii.hasNode(ei.v) !== ii.hasNode(ei.w) && (Ri = Yu(ui, ei)), Ri < Ui[0] ? [Ri, ei] : Ui
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function tu(ii, ui, Ui) {
      ii.nodes().forEach((ii => ui.node(ii).rank += Ui))
    }
    var {
      preorder: Tu,
      postorder: qu
    } = zi, hu = gu;

    function gu(ii) {
      ii = function(ii) {
        let ui = (new Fi).setGraph(ii.graph());
        return ii.nodes().forEach((Ui => ui.setNode(Ui, ii.node(Ui)))), ii.edges().forEach((Ui => {
          let ei = ui.edge(Ui.v, Ui.w) || {
              weight: 0,
              minlen: 1
            },
            Ri = ii.edge(Ui);
          ui.setEdge(Ui.v, Ui.w, {
            weight: ei.weight + Ri.weight,
            minlen: Math.max(ei.minlen, Ri.minlen)
          })
        })), ui
      }(ii), zu(ii);
      let ui, Ui, ei = du(ii);
      for (ju(ei), ru(ei, ii); ui = Vu(ei);) Ui = Hu(ei, ii, ui), Eu(ei, ii, ui, Ui)
    }

    function ru(ii, ui) {
      let Ui = qu(ii, ii.nodes());
      Ui = Ui.slice(0, Ui.length - 1), Ui.forEach((Ui => function(ii, ui, Ui) {
        let ei = ii.node(Ui).parent,
          Ri = ii.edge(Ui, ei);
        Ri.cutvalue = ku(ii, ui, Ui)
      }(ii, ui, Ui)))
    }

    function ku(ii, ui, Ui) {
      let ei = ii.node(Ui).parent,
        Ri = !0,
        Wi = ui.edge(Ui, ei),
        mi = 0;
      Wi || (Ri = !1, Wi = ui.edge(ei, Ui)), mi = Wi.weight;
      let li = ui.nodeEdges(Ui);
      return li && li.forEach((Wi => {
        let li = Wi.v === Ui,
          Gi = li ? Wi.w : Wi.v;
        if (Gi !== ei) {
          let ei = li === Ri,
            Ii = ui.edge(Wi).weight;
          if (mi += ei ? Ii : -Ii, function(ii, ui, Ui) {
              return ii.hasEdge(ui, Ui)
            }(ii, Ui, Gi)) {
            let ui = ii.edge(Ui, Gi).cutvalue;
            mi += ei ? -ui : ui
          }
        }
      })), mi
    }

    function ju(ii, ui) {
      arguments.length < 2 && (ui = ii.nodes()[0]), nu(ii, {}, 1, ui)
    }

    function nu(ii, ui, Ui, ei, Ri) {
      let Wi = Ui,
        mi = ii.node(ei);
      ui[ei] = !0;
      let li = ii.neighbors(ei);
      return li && li.forEach((Ri => {
        Object.hasOwn(ui, Ri) || (Ui = nu(ii, ui, Ui, Ri, ei))
      })), mi.low = Wi, mi.lim = Ui++, Ri ? mi.parent = Ri : delete mi.parent, Ui
    }

    function Vu(ii) {
      return ii.edges().find((ui => ii.edge(ui).cutvalue < 0))
    }

    function Hu(ii, ui, Ui) {
      let ei = Ui.v,
        Ri = Ui.w;
      ui.hasEdge(ei, Ri) || (ei = Ui.w, Ri = Ui.v);
      let Wi = ii.node(ei),
        mi = ii.node(Ri),
        li = Wi,
        Gi = !1;
      return Wi.lim > mi.lim && (li = mi, Gi = !0), ui.edges().filter((ui => Gi === fu(ii, ii.node(ui.v), li) && Gi !== fu(ii, ii.node(ui.w), li))).reduce(((ii, Ui) => Yu(ui, Ui) < Yu(ui, ii) ? Ui : ii))
    }

    function Eu(ii, ui, Ui, ei) {
      let Ri = Ui.v,
        Wi = Ui.w;
      ii.removeEdge(Ri, Wi), ii.setEdge(ei.v, ei.w, {}), ju(ii), ru(ii, ui),
        function(ii, ui) {
          let Ui = ii.nodes().find((ui => !ii.node(ui).parent));
          if (!Ui) return;
          let ei = Tu(ii, [Ui]);
          ei = ei.slice(1), ei.forEach((Ui => {
            let ei = ii.node(Ui).parent,
              Ri = ui.edge(Ui, ei),
              Wi = !1;
            Ri || (Ri = ui.edge(ei, Ui), Wi = !0), ui.node(Ui).rank = ui.node(ei).rank + (Wi ? Ri.minlen : -Ri.minlen)
          }))
        }(ii, ui)
    }

    function fu(ii, ui, Ui) {
      return Ui.low <= ui.lim && ui.lim <= Ui.lim
    }
    gu.initLowLimValues = ju, gu.initCutValues = ru, gu.calcCutValue = ku, gu.leaveEdge = Vu, gu.enterEdge = Hu, gu.exchangeEdges = Eu;
    var Nu = function(ii) {
      let ui = ii.graph().ranker;
      if ("function" == typeof ui) return ui(ii);
      switch (ui) {
        case "network-simplex":
        default:
          Ku(ii);
          break;
        case "tight-tree":
          ! function(ii) {
            zu(ii), du(ii)
          }(ii);
          break;
        case "longest-path":
          yu(ii);
        case "none":
      }
    };
    var yu = zu;

    function Ku(ii) {
      hu(ii)
    }
    var cu = function(ii) {
      let ui = function(ii) {
          let ui = {},
            Ui = 0;

          function ei(Ri) {
            let Wi = Ui;
            ii.children(Ri).forEach(ei), ui[Ri] = {
              low: Wi,
              lim: Ui++
            }
          }
          return ii.children(Wu).forEach(ei), ui
        }(ii),
        Ui = ii.graph();
      if (!Array.isArray(Ui.dummyChains)) return;
      Ui.dummyChains.forEach((Ui => {
        let ei = ii.node(Ui),
          Ri = ei.edgeObj,
          Wi = function(ii, ui, Ui, ei) {
            let Ri, Wi = [],
              mi = [],
              li = Math.min(ui[Ui].low, ui[ei].low),
              Gi = Math.max(ui[Ui].lim, ui[ei].lim);
            Ri = Ui;
            do {
              Ri = ii.parent(Ri), Wi.push(Ri)
            } while (Ri && (ui[Ri].low > li || Gi > ui[Ri].lim));
            let Ii = Ri,
              vi = ei;
            for (;
              (vi = ii.parent(vi)) !== Ii;) mi.push(vi);
            return {
              path: Wi.concat(mi.reverse()),
              lca: Ii
            }
          }(ii, ui, Ri.v, Ri.w),
          mi = Wi.path,
          li = Wi.lca,
          Gi = 0,
          Ii = mi[Gi],
          vi = !0;
        for (; Ui !== Ri.w;) {
          if (ei = ii.node(Ui), vi) {
            for (;
              (Ii = mi[Gi]) !== li && ii.node(Ii).maxRank < ei.rank;) Gi++;
            Ii === li && (vi = !1)
          }
          if (!vi) {
            for (; Gi < mi.length - 1 && ii.node(mi[Gi + 1]).minRank <= ei.rank;) Gi++;
            Ii = mi[Gi]
          }
          void 0 !== Ii && ii.setParent(Ui, Ii), Ui = ii.successors(Ui)[0]
        }
      }))
    };

    function ou(ii) {
      let ui = xi(ii, "root", {}, "_root"),
        Ui = function(ii) {
          let ui = {};

          function Ui(ei, Ri) {
            let Wi = ii.children(ei);
            Wi && Wi.length && Wi.forEach((ii => Ui(ii, Ri + 1))), ui[ei] = Ri
          }
          return ii.children(Wu).forEach((ii => Ui(ii, 1))), ui
        }(ii),
        ei = Object.values(Ui),
        Ri = wi(Math.max, ei) - 1,
        Wi = 2 * Ri + 1;
      ii.graph().nestingRoot = ui, ii.edges().forEach((ui => ii.edge(ui).minlen *= Wi));
      let mi = function(ii) {
        return ii.edges().reduce(((ui, Ui) => ui + ii.edge(Ui).weight), 0)
      }(ii) + 1;
      ii.children(Wu).forEach((ei => {
        Fu(ii, ui, Wi, mi, Ri, Ui, ei)
      })), ii.graph().nodeRankFactor = Wi
    }

    function Fu(ii, ui, Ui, ei, Ri, Wi, mi) {
      var li;
      let Gi = ii.children(mi);
      if (!Gi.length) return void(mi !== ui && ii.setEdge(ui, mi, {
        weight: 0,
        minlen: Ui
      }));
      let Ii = bi(ii, "_bt"),
        vi = bi(ii, "_bb"),
        Si = ii.node(mi);
      ii.setParent(Ii, mi), Si.borderTop = Ii, ii.setParent(vi, mi), Si.borderBottom = vi, Gi.forEach((li => {
        var Gi;
        Fu(ii, ui, Ui, ei, Ri, Wi, li);
        let Si = ii.node(li),
          Pi = Si.borderTop ? Si.borderTop : li,
          Di = Si.borderBottom ? Si.borderBottom : li,
          Zi = Si.borderTop ? ei : 2 * ei,
          Xi = Pi !== Di ? 1 : Ri - (null != (Gi = Wi[mi]) ? Gi : 0) + 1;
        ii.setEdge(Ii, Pi, {
          weight: Zi,
          minlen: Xi,
          nestingEdge: !0
        }), ii.setEdge(Di, vi, {
          weight: Zi,
          minlen: Xi,
          nestingEdge: !0
        })
      })), ii.parent(mi) || ii.setEdge(ui, Ii, {
        weight: 0,
        minlen: Ri + (null != (li = Wi[mi]) ? li : 0)
      })
    }
    var xu = function(ii) {
      ii.children(Wu).forEach((function ui(Ui) {
        let ei = ii.children(Ui),
          Ri = ii.node(Ui);
        if (ei.length && ei.forEach(ui), Ri && Object.hasOwn(Ri, "minRank")) {
          Ri.borderLeft = [], Ri.borderRight = [];
          for (let ui = Ri.minRank, ei = Ri.maxRank + 1; ui < ei; ++ui) au(ii, "borderLeft", "_bl", Ui, Ri, ui), au(ii, "borderRight", "_br", Ui, Ri, ui)
        }
      }))
    };

    function au(ii, ui, Ui, ei, Ri, Wi) {
      let mi = {
          width: 0,
          height: 0,
          rank: Wi,
          borderType: ui
        },
        li = Ri[ui][Wi - 1],
        Gi = xi(ii, "border", mi, Ui);
      Ri[ui][Wi] = Gi, ii.setParent(Gi, ei), li && ii.setEdge(li, Gi, {
        weight: 1
      })
    }

    function Au(ii) {
      var ui;
      let Ui = null == (ui = ii.graph().rankdir) ? void 0 : ui.toLowerCase();
      ("bt" === Ui || "rl" === Ui) && function(ii) {
        ii.nodes().forEach((ui => Ju(ii.node(ui)))), ii.edges().forEach((ui => {
          var Ui;
          let ei = ii.edge(ui);
          null == (Ui = ei.points) || Ui.forEach(Ju), Object.hasOwn(ei, "y") && Ju(ei)
        }))
      }(ii), ("lr" === Ui || "rl" === Ui) && (function(ii) {
        ii.nodes().forEach((ui => wu(ii.node(ui)))), ii.edges().forEach((ui => {
          var Ui;
          let ei = ii.edge(ui);
          null == (Ui = ei.points) || Ui.forEach(wu), Object.hasOwn(ei, "x") && wu(ei)
        }))
      }(ii), Mu(ii))
    }

    function Mu(ii) {
      ii.nodes().forEach((ui => bu(ii.node(ui)))), ii.edges().forEach((ui => bu(ii.edge(ui))))
    }

    function bu(ii) {
      let ui = ii.width;
      ii.width = ii.height, ii.height = ui
    }

    function Ju(ii) {
      ii.y = -ii.y
    }

    function wu(ii) {
      let ui = ii.x;
      ii.x = ii.y, ii.y = ui
    }

    function Bu(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Ui = {},
        ei = ii.nodes().filter((ui => !ii.children(ui).length)),
        Ri = ei.map((ui => ii.node(ui).rank)),
        Wi = Uu(wi(Math.max, Ri) + 1).map((() => []));
      return ei.sort(((ui, Ui) => ii.node(ui).rank - ii.node(Ui).rank)).forEach((function ei(Ri) {
        if (Ui[Ri]) return;
        Ui[Ri] = !0;
        let mi = ii.node(Ri);
        Wi[mi.rank].push(Ri);
        let li = ii.successors(Ri);
        li && [...li].sort(((Ui, ei) => function(Ui, ei) {
          let Ri = ii.node(Ui),
            Wi = ii.node(ei);
          return mu(ui, Ri, Wi)
        }(Ui, ei))).forEach(ei)
      })), Wi
    }

    function pu(ii, ui) {
      let Ui = 0;
      for (let ei = 1; ei < ui.length; ++ei) Ui += Lu(ii, ui[ei - 1], ui[ei]);
      return Ui
    }

    function Lu(ii, ui, Ui) {
      let ei = function(ii, ui) {
          return ii.reduce(((ii, Ui, ei) => (ii[Ui] = ui[ei], ii)), {})
        }(Ui, Ui.map(((ii, ui) => ui))),
        Ri = ui.flatMap((ui => {
          let Ui = ii.outEdges(ui);
          return Ui ? Ui.map((ui => ({
            pos: ei[ui.w],
            weight: ii.edge(ui).weight
          }))).sort(((ii, ui) => ii.pos - ui.pos)) : []
        })),
        Wi = 1;
      for (; Wi < Ui.length;) Wi <<= 1;
      let mi = 2 * Wi - 1;
      Wi -= 1;
      let li = new Array(mi).fill(0),
        Gi = 0;
      return Ri.forEach((ii => {
        let ui = ii.pos + Wi;
        li[ui] += ii.weight;
        let Ui = 0;
        for (; ui > 0;) ui % 2 && (Ui += li[ui + 1]), ui = ui - 1 >> 1, li[ui] += ii.weight;
        Gi += ii.weight * Ui
      })), Gi
    }

    function Cu(ii, ui) {
      let Ui = {};
      return ii.forEach(((ii, ui) => {
          let ei = {
            indegree: 0,
            in: [],
            out: [],
            vs: [ii.v],
            i: ui
          };
          void 0 !== ii.barycenter && (ei.barycenter = ii.barycenter, ei.weight = ii.weight), Ui[ii.v] = ei
        })), ui.edges().forEach((ii => {
          let ui = Ui[ii.v],
            ei = Ui[ii.w];
          void 0 !== ui && void 0 !== ei && (ei.indegree++, ui.out.push(ei))
        })),
        function(ii) {
          let ui = [];

          function Ui(ii) {
            return ui => {
              ui.merged || (void 0 === ui.barycenter || void 0 === ii.barycenter || ui.barycenter >= ii.barycenter) && function(ii, ui) {
                let Ui = 0,
                  ei = 0;
                ii.weight && (Ui += ii.barycenter * ii.weight, ei += ii.weight), ui.weight && (Ui += ui.barycenter * ui.weight, ei += ui.weight), ii.vs = ui.vs.concat(ii.vs), ii.barycenter = Ui / ei, ii.weight = ei, ii.i = Math.min(ui.i, ii.i), ui.merged = !0
              }(ii, ui)
            }
          }

          function ei(ui) {
            return Ui => {
              Ui.in.push(ui), 0 === --Ui.indegree && ii.push(Ui)
            }
          }
          for (; ii.length;) {
            let Ri = ii.pop();
            ui.push(Ri), Ri.in.reverse().forEach(Ui(Ri)), Ri.out.forEach(ei(Ri))
          }
          return ui.filter((ii => !ii.merged)).map((ii => eu(ii, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(Ui).filter((ii => !ii.indegree)))
    }

    function iU(ii, ui, Ui, ei, Ri) {
      let Wi = {},
        mi = null,
        li = null,
        Gi = Ri;
      "boolean" == typeof ui ? (Gi = ui, Wi = {}) : ui && (Wi = ui, mi = null != Ui ? Ui : null, li = null != ei ? ei : null);
      let Ii = function(ii, ui) {
          let Ui = {
            lhs: [],
            rhs: []
          };
          return ii.forEach((ii => {
            ui(ii) ? Ui.lhs.push(ii) : Ui.rhs.push(ii)
          })), Ui
        }(ii, (ii => Object.hasOwn(ii, "barycenter"))),
        vi = Ii.lhs,
        Si = Ii.rhs.sort(((ii, ui) => ui.i - ii.i)),
        Pi = [],
        Di = 0,
        Zi = 0,
        Xi = 0;
      vi.sort(function(ii, ui, Ui) {
        return (ei, Ri) => {
          if (ei.barycenter < Ri.barycenter) return -1;
          if (ei.barycenter > Ri.barycenter) return 1;
          if (ii && ("string" == typeof ei.vs[0] || "string" == typeof Ri.vs[0])) {
            let Ui = ii.node(ei.vs[0]),
              Wi = ii.node(Ri.vs[0]),
              mi = mu(ui, Ui, Wi);
            if (0 !== mi) return mi
          }
          return Ui ? Ri.i - ei.i : ei.i - Ri.i
        }
      }(li, mi, !!Gi));
      for (let [zi, Yi] of Object.entries(Wi)) {
        let ii = vi.findIndex((ii => ii.vs[0] === zi));
        vi.splice(ii + 1, 0, Yi)
      }
      Xi = uU(Pi, Si, Xi), vi.forEach((ii => {
        Xi += ii.vs.length, Pi.push(ii.vs), Di += ii.barycenter * ii.weight, Zi += ii.weight, Xi = uU(Pi, Si, Xi)
      }));
      let Qi = {
        vs: Pi.flat(1)
      };
      return Zi && (Qi.barycenter = Di / Zi, Qi.weight = Zi), Qi
    }

    function uU(ii, ui, Ui) {
      let ei;
      for (; ui.length && (ei = ui[ui.length - 1]).i <= Ui;) ui.pop(), ii.push(ei.vs), Ui++;
      return Ui
    }

    function UU(ii, ui, Ui, ei, Ri) {
      var Wi, mi, li, Gi, Ii, vi, Si, Pi, Di, Zi, Xi;
      let Qi = null,
        zi = Ri;
      "boolean" == typeof ei ? (zi = ei, Qi = null) : void 0 !== ei && (Qi = ei);
      let Yi = ii.children(ui),
        di = ii.node(ui),
        si = di ? di.borderLeft : void 0,
        Oi = di ? di.borderRight : void 0,
        ti = {};
      si && (Yi = Yi.filter((ii => ii !== si && ii !== Oi)));
      let Ti = function(ii) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((ui => {
          let Ui = ii.inEdges(ui);
          if (!Ui || !Ui.length) return {
            v: ui
          };
          {
            let ei = Ui.reduce(((ui, Ui) => {
              let ei = ii.edge(Ui),
                Ri = ii.node(Ui.v);
              return {
                sum: ui.sum + ei.weight * Ri.order,
                weight: ui.weight + ei.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: ui,
              barycenter: ei.sum / ei.weight,
              weight: ei.weight
            }
          }
        }))
      }(ii, Yi);
      Ti.forEach((ui => {
        if (ii.children(ui.v).length) {
          let {
            result: ei
          } = UU(ii, ui.v, Ui, Qi, zi);
          ti[ui.v] = ei, Object.hasOwn(ei, "barycenter") && function(ii, ui) {
            void 0 !== ii.barycenter ? (ii.barycenter = (ii.barycenter * ii.weight + ui.barycenter * ui.weight) / (ii.weight + ui.weight), ii.weight += ui.weight) : (ii.barycenter = ui.barycenter, ii.weight = ui.weight)
          }(ui, ei)
        }
      }));
      let qi = Cu(Ti, Ui);
      ! function(ii, ui) {
        ii.forEach((ii => {
          ii.vs = ii.vs.flatMap((ii => ui[ii] ? ui[ii].vs : ii))
        }))
      }(qi, ti);
      let gi = {},
        ri = !1;
      for (let ji = 0; ji < qi.length; ji++)
        for (let ui = ji + 1; ui < qi.length; ui++)
          if (qi[ji] && qi[ui] && null != (Wi = qi[ji]) && Wi.barycenter && null != (mi = qi[ui]) && mi.barycenter && (null == (li = qi[ji]) ? void 0 : li.barycenter) === qi[ui].barycenter) {
            let Ui = null != (Ii = null == (Gi = qi[ji]) ? void 0 : Gi.vs[0]) ? Ii : "",
              ei = null != (Si = null == (vi = qi[ui]) ? void 0 : vi.vs[0]) ? Si : "",
              Ri = ii.node(Ui),
              Wi = ii.node(ei);
            if ("edge" === Ri.dummy && "edge" === Wi.dummy && (null == (Pi = Ri.edgeObj) ? void 0 : Pi.v) === (null == (Di = Wi.edgeObj) ? void 0 : Di.v) && (null == (Zi = Ri.edgeObj) ? void 0 : Zi.w) === (null == (Xi = Wi.edgeObj) ? void 0 : Xi.w)) {
              if (Ri.edgeLabel.reversed) {
                gi[ei] = qi[ji], qi.splice(ji, 1), ji--;
                break
              }
              gi[Ui] = qi[ui], qi.splice(ui, 1), ui--
            } else ri = !0
          } let ki = iU(qi, gi, Qi, ii, zi);
      if (si && Oi) {
        ki.vs = [si, ki.vs, Oi].flat(1);
        let ui = ii.predecessors(si);
        if (ui && ui.length) {
          let Ui = ii.node(ui[0]),
            ei = ii.predecessors(Oi),
            Ri = ii.node(ei[0]);
          Object.hasOwn(ki, "barycenter") || (ki.barycenter = 0, ki.weight = 0), ki.barycenter = (ki.barycenter * ki.weight + Ui.order + Ri.order) / (ki.weight + 2), ki.weight += 2
        }
      }
      return Object.defineProperty(ki, "result", {
        value: ki,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(ki, "usedBias", {
        value: ri,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), ki
    }

    function eU(ii, ui, Ui, ei) {
      ei || (ei = ii.nodes());
      let Ri = function(ii) {
          let ui;
          for (; ii.hasNode(ui = uu("_root")););
          return ui
        }(ii),
        Wi = new Fi({
          compound: !0
        }).setGraph({
          root: Ri
        }).setDefaultNodeLabel((ui => ii.node(ui)));
      return ei.forEach((ei => {
        let mi = ii.node(ei),
          li = ii.parent(ei);
        if (mi.rank === ui || mi.minRank <= ui && ui <= mi.maxRank) {
          Wi.setNode(ei), Wi.setParent(ei, li || Ri);
          let Gi = ii[Ui](ei);
          Gi && Gi.forEach((ui => {
            let Ui = ui.v === ei ? ui.w : ui.v,
              Ri = Wi.edge(Ui, ei),
              mi = void 0 !== Ri ? Ri.weight : 0;
            Wi.setEdge(Ui, ei, {
              weight: ii.edge(ui).weight + mi
            })
          })), Object.hasOwn(mi, "minRank") && Wi.setNode(ei, {
            borderLeft: mi.borderLeft[ui],
            borderRight: mi.borderRight[ui]
          })
        }
      })), Wi
    }

    function RU(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof ui.customOrder) return void ui.customOrder(ii, RU);
      let ei = Bi(ii),
        Ri = WU(ii, Uu(1, ei + 1), "inEdges"),
        Wi = WU(ii, Uu(ei - 1, -1, -1), "outEdges"),
        mi = Bu(ii, Ui);
      if (lU(ii, mi), ui.disableOptimalOrderHeuristic) return;
      let li, Gi = Number.POSITIVE_INFINITY,
        Ii = ui.constraints || [];
      for (let vi = 0, Si = 0; Si < 4; ++vi, ++Si) {
        mU(vi % 2 ? Ri : Wi, vi % 4 >= 2, Ii, Ui), mi = Mi(ii);
        let ui = pu(ii, mi);
        ui < Gi ? (Si = 0, li = Object.assign({}, mi), Gi = ui) : ui === Gi && (li = structuredClone(mi))
      }
      lU(ii, li)
    }

    function WU(ii, ui, Ui) {
      let ei = new Map,
        Ri = (ii, ui) => {
          ei.has(ii) || ei.set(ii, []), ei.get(ii).push(ui)
        };
      for (let Wi of ii.nodes()) {
        let ui = ii.node(Wi);
        if ("number" == typeof ui.rank && Ri(ui.rank, Wi), "number" == typeof ui.minRank && "number" == typeof ui.maxRank)
          for (let ii = ui.minRank; ii <= ui.maxRank; ii++) ii !== ui.rank && Ri(ii, Wi)
      }
      return ui.map((function(ui) {
        return eU(ii, ui, Ui, ei.get(ui) || [])
      }))
    }

    function mU(ii, ui, Ui, ei) {
      let Ri = !0,
        Wi = new Fi;
      ii.forEach((function(ii) {
        Ui.forEach((ii => Wi.setEdge(ii.left, ii.right)));
        let mi = ii.graph().root,
          {
            result: li,
            usedBias: Gi
          } = UU(ii, mi, Wi, ei, Ri);
        ui && Gi && (Ri = !Ri), li.vs.forEach(((ui, Ui) => ii.node(ui).order = Ui)),
          function(ii, ui, Ui) {
            let ei, Ri = {};
            Ui.forEach((Ui => {
              let Wi, mi, li = ii.parent(Ui);
              for (; li;) {
                if (Wi = ii.parent(li), Wi ? (mi = Ri[Wi], Ri[Wi] = li) : (mi = ei, ei = li), mi && mi !== li) return void ui.setEdge(mi, li);
                li = Wi
              }
            }))
          }(ii, Wi, li.vs)
      }))
    }

    function lU(ii, ui) {
      Object.values(ui).forEach((ui => ui.forEach(((ui, Ui) => ii.node(ui).order = Ui))))
    }

    function GU(ii, ui, Ui) {
      if (ui > Ui) {
        let ii = ui;
        ui = Ui, Ui = ii
      }
      let ei = ii[ui];
      ei || (ii[ui] = ei = {}), ei[Ui] = !0
    }

    function IU(ii, ui, Ui) {
      if (ui > Ui) {
        let ii = ui;
        ui = Ui, Ui = ii
      }
      let ei = ii[ui];
      return void 0 !== ei && Object.hasOwn(ei, Ui)
    }

    function vU(ii, ui, Ui, ei) {
      let Ri = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        Wi = {},
        mi = function(ii, ui, Ui, ei) {
          let Ri = new Fi,
            Wi = ii.graph(),
            mi = function(ii, ui, Ui) {
              return (ei, Ri, Wi) => {
                let mi, li = ei.node(Ri),
                  Gi = ei.node(Wi),
                  Ii = 0;
                if (Ii += li.width / 2, Object.hasOwn(li, "labelpos")) switch (li.labelpos.toLowerCase()) {
                  case "l":
                    mi = -li.width / 2;
                    break;
                  case "r":
                    mi = li.width / 2
                }
                if (mi && (Ii += Ui ? mi : -mi), mi = void 0, Ii += (li.dummy ? ui : ii) / 2, Ii += (Gi.dummy ? ui : ii) / 2, Ii += Gi.width / 2, Object.hasOwn(Gi, "labelpos")) switch (Gi.labelpos.toLowerCase()) {
                  case "l":
                    mi = Gi.width / 2;
                    break;
                  case "r":
                    mi = -Gi.width / 2
                }
                return mi && (Ii += Ui ? mi : -mi), Ii
              }
            }(Wi.nodesep, Wi.edgesep, ei);
          return ui.forEach((ui => {
            let ei;
            ui.forEach((ui => {
              let Wi = Ui[ui];
              if (void 0 !== Wi) {
                if (Ri.setNode(Wi), void 0 !== ei) {
                  let li = Ui[ei];
                  if (void 0 !== li) {
                    let Ui = Ri.edge(li, Wi);
                    Ri.setEdge(li, Wi, Math.max(mi(ii, ui, ei), Ui || 0))
                  }
                }
                ei = ui
              }
            }))
          })), Ri
        }(ii, ui, Ui, Ri),
        li = Ri ? "borderLeft" : "borderRight";

      function Gi(ii, ui) {
        let Ui = mi.nodes().slice(),
          ei = {},
          Ri = Ui.pop();
        for (; Ri;) {
          if (ei[Ri]) ii(Ri);
          else {
            ei[Ri] = !0, Ui.push(Ri);
            for (let ii of ui(Ri)) Ui.push(ii)
          }
          Ri = Ui.pop()
        }
      }
      return Gi((function(ii) {
        let ui = mi.inEdges(ii);
        Wi[ii] = ui ? ui.reduce(((ii, ui) => {
          var Ui;
          let ei = null != (Ui = Wi[ui.v]) ? Ui : 0,
            Ri = mi.edge(ui);
          return Math.max(ii, ei + (void 0 !== Ri ? Ri : 0))
        }), 0) : 0
      }), (function(ii) {
        return mi.predecessors(ii) || []
      })), Gi((function(ui) {
        let Ui = mi.outEdges(ui),
          ei = Number.POSITIVE_INFINITY;
        Ui && (ei = Ui.reduce(((ii, ui) => {
          let Ui = Wi[ui.w],
            ei = mi.edge(ui);
          return Math.min(ii, (void 0 !== Ui ? Ui : 0) - (void 0 !== ei ? ei : 0))
        }), Number.POSITIVE_INFINITY));
        let Ri = ii.node(ui);
        ei !== Number.POSITIVE_INFINITY && Ri.borderType !== li && (Wi[ui] = Math.max(void 0 !== Wi[ui] ? Wi[ui] : 0, ei))
      }), (function(ii) {
        return mi.successors(ii) || []
      })), Object.keys(ei).forEach((ii => {
        var ui;
        let ei = Ui[ii];
        void 0 !== ei && (Wi[ii] = null != (ui = Wi[ei]) ? ui : 0)
      })), Wi
    }

    function SU(ii, ui) {
      let Ui, ei = Mi(ii),
        Ri = Object.assign(function(ii, ui) {
          let Ui = {};
          return ui.length && ui.reduce((function(ui, ei) {
            let Ri = 0,
              Wi = 0,
              mi = ui.length,
              li = ei[ei.length - 1];
            return ei.forEach(((ui, Gi) => {
              let Ii = function(ii, ui) {
                  if (ii.node(ui).dummy) {
                    let Ui = ii.predecessors(ui);
                    if (Ui) return Ui.find((ui => ii.node(ui).dummy))
                  }
                }(ii, ui),
                vi = Ii ? ii.node(Ii).order : mi;
              (Ii || ui === li) && (ei.slice(Wi, Gi + 1).forEach((ui => {
                let ei = ii.predecessors(ui);
                ei && ei.forEach((ei => {
                  let Wi = ii.node(ei),
                    mi = Wi.order;
                  (mi < Ri || vi < mi) && (!Wi.dummy || !ii.node(ui).dummy) && GU(Ui, ei, ui)
                }))
              })), Wi = Gi + 1, Ri = vi)
            })), ei
          })), Ui
        }(ii, ei), function(ii, ui) {
          let Ui = {};

          function ei(ui, ei, Ri, Wi, mi) {
            Uu(ei, Ri).forEach((ei => {
              let Ri = ui[ei];
              if (void 0 !== Ri && ii.node(Ri).dummy) {
                let ui = ii.predecessors(Ri);
                ui && ui.forEach((ui => {
                  if (void 0 === ui) return;
                  let ei = ii.node(ui);
                  ei.dummy && (ei.order < Wi || ei.order > mi) && GU(Ui, ui, Ri)
                }))
              }
            }))
          }
          return ui.length && ui.reduce((function(ui, Ui) {
            let Ri = -1,
              Wi = -1,
              mi = 0;
            return Ui.forEach(((li, Gi) => {
              if ("border" === ii.node(li).dummy) {
                let ui = ii.predecessors(li);
                if (ui && ui.length) {
                  let li = ui[0];
                  if (void 0 === li) return;
                  Wi = ii.node(li).order, ei(Ui, mi, Gi, Ri, Wi), mi = Gi, Ri = Wi
                }
              }
              ei(Ui, mi, Ui.length, Wi, ui.length)
            })), Ui
          })), Ui
        }(ii, ei)),
        Wi = {};
      ["u", "d"].forEach((mi => {
        Ui = "u" === mi ? ei : Object.values(ei).reverse(), ["l", "r"].forEach((ei => {
          "r" === ei && (Ui = Ui.map((ii => Object.values(ii).reverse())));
          let li = function(ii, ui, Ui, ei, Ri) {
              let Wi = {},
                mi = {},
                li = {};
              return ui.forEach((ii => {
                ii.forEach(((ii, ui) => {
                  Wi[ii] = ii, mi[ii] = ii, li[ii] = ui
                }))
              })), ui.forEach((ui => {
                let Gi = -1,
                  Ii = -1,
                  vi = !1,
                  Si = ui,
                  Pi = ui.findIndex((ui => (null == Ri ? void 0 : Ri.includes(ui)) || PU(ui, ii, Ri)));
                Pi > 0 && (Si = [ui[Pi], ...ui.slice(0, Pi), ...ui.slice(Pi + 1)], vi = !0), Si.forEach((ui => {
                  var Si;
                  let Pi = ei(ui);
                  if (Pi && Pi.length) {
                    null != Ri && Ri.includes(ui) && (Pi = Pi.filter((ui => PU(ui, ii, Ri))));
                    let ei = Pi.sort(((ii, ui) => {
                        let Ui = li[ii],
                          ei = li[ui];
                        return (void 0 !== Ui ? Ui : 0) - (void 0 !== ei ? ei : 0)
                      })),
                      Di = (ei.length - 1) / 2;
                    for (let ii = Math.floor(Di), Ri = Math.ceil(Di); ii <= Ri; ++ii) {
                      let Ri = ei[ii];
                      if (void 0 === Ri) continue;
                      let Pi = li[Ri];
                      if (void 0 !== Pi && mi[ui] === ui && Gi < Pi && li[Ri] !== Ii && !IU(Ui, ui, Ri)) {
                        let ii = Wi[Ri];
                        void 0 !== ii && (mi[Ri] = ui, mi[ui] = Wi[ui] = ii, Gi = Pi, vi && (Gi = -1, Ii = null != (Si = li[Ri]) ? Si : -1, vi = !1))
                      }
                    }
                  }
                }))
              })), {
                root: Wi,
                align: mi
              }
            }(ii, Ui, Ri, (ui => ("u" === mi ? ii.predecessors(ui) : ii.successors(ui)) || []), ui),
            Gi = vU(ii, Ui, li.root, li.align, "r" === ei);
          "r" === ei && (Gi = Ru(Gi, (ii => -ii))), Wi[mi + ei] = Gi
        }))
      }));
      let mi = function(ii, ui) {
        return Object.values(ui).reduce(((ui, Ui) => {
          let ei = Number.NEGATIVE_INFINITY,
            Ri = Number.POSITIVE_INFINITY;
          Object.entries(Ui).forEach((ui => {
            let [Ui, Wi] = ui, mi = function(ii, ui) {
              return ii.node(ui).width
            }(ii, Ui) / 2;
            ei = Math.max(Wi + mi, ei), Ri = Math.min(Wi - mi, Ri)
          }));
          let Wi = ei - Ri;
          return Wi < ui[0] && (ui = [Wi, Ui]), ui
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(ii, Wi);
      return function(ii, ui) {
          let Ui = Object.values(ui),
            ei = wi(Math.min, Ui),
            Ri = wi(Math.max, Ui);
          ["u", "d"].forEach((Ui => {
            ["l", "r"].forEach((Wi => {
              let mi = Ui + Wi,
                li = ii[mi];
              if (!li || li === ui) return;
              let Gi = Object.values(li),
                Ii = ei - wi(Math.min, Gi);
              "l" !== Wi && (Ii = Ri - wi(Math.max, Gi)), Ii && (ii[mi] = Ru(li, (ii => ii + Ii)))
            }))
          }))
        }(Wi, mi),
        function(ii) {
          let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            Ui = ii.ul;
          return Ui ? Ru(Ui, ((Ui, ei) => {
            var Ri, Wi;
            if (ui) {
              let Ui = ui.toLowerCase(),
                Ri = ii[Ui];
              if (Ri && void 0 !== Ri[ei]) return Ri[ei]
            }
            let mi = Object.values(ii).map((ii => {
              let ui = ii[ei];
              return void 0 !== ui ? ui : 0
            })).sort(((ii, ui) => ii - ui));
            return ((null != (Ri = mi[1]) ? Ri : 0) + (null != (Wi = mi[2]) ? Wi : 0)) / 2
          })) : {}
        }(Wi, ii.graph().align)
    }

    function PU(ii, ui, Ui) {
      var ei;
      if (!Ui) return !1;
      let Ri = null == (ei = ui.node(ii)) ? void 0 : ei.edgeObj;
      if (!Ri || ui.node(ii).edgeLabel.reversed) return !1;
      let Wi = Ui.indexOf(null == Ri ? void 0 : Ri.v),
        mi = Ui.indexOf(null == Ri ? void 0 : Ri.w);
      return -1 !== Wi && -1 !== mi && Wi === (mi + 1) % Ui.length || Wi === (mi - 1) % Ui.length
    }

    function DU(ii, ui) {
      (function(ii) {
        let ui = Mi(ii),
          Ui = ii.graph(),
          ei = Ui.ranksep,
          Ri = Ui.rankalign,
          Wi = 0;
        ui.forEach((ui => {
          let Ui = ui.reduce(((ui, Ui) => {
            var ei;
            let Ri = null != (ei = ii.node(Ui).height) ? ei : 0;
            return ui > Ri ? ui : Ri
          }), 0);
          ui.forEach((ui => {
            let ei = ii.node(ui);
            ei.y = "top" === Ri ? Wi + ei.height / 2 : "bottom" === Ri ? Wi + Ui - ei.height / 2 : Wi + Ui / 2
          })), Wi += Ui + ei
        }))
      })(ii = ai(ii)), Object.entries(SU(ii, ui)).forEach((ui => {
        let [Ui, ei] = ui;
        return ii.node(Ui).x = ei
      }))
    }
    var ZU = new WeakMap;

    function XU(ii) {
      return zU(ii, Ci, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), ii
    }

    function QU(ii, ui, Ui) {
      let ei = ui;
      for (; void 0 !== ei;) {
        let ui = ii.parent(ei);
        if (ui === Ui) return ei;
        ei = ui
      }
    }

    function zU(ii, ui, Ui) {
      var ei;
      let Ri = ii.nodes().filter((ui => ii.children(ui).length)),
        Wi = {};
      Ri.forEach((ei => {
        let Ri = ii.node(ei);
        if (Ri && Ri.rankdir) {
          let mi = new Fi({
            multigraph: !0,
            compound: !0
          });
          mi.setGraph({
            rankdir: Ri.rankdir
          });
          let li = ii.children(ei);
          li.forEach((ui => {
            let Ui = {
              ...ii.node(ui)
            };
            mi.setNode(ui, Ui);
            let Ri = ii.parent(ui);
            Ri && Ri !== ei && li.includes(Ri) && mi.setParent(ui, Ri)
          }));
          let Gi = new Set;
          ii.edges().forEach((ui => {
            let Ui = QU(ii, ui.v, ei),
              Ri = QU(ii, ui.w, ei);
            if (Ui && Ri && Ui !== Ri) {
              let ei = `${Ui}\0${Ri}`;
              Gi.has(ei) || (Gi.add(ei), mi.setEdge(Ui, Ri, {
                ...ii.edge(ui)
              }))
            }
          })), zU(mi, ui, Ui);
          let Ii = kU(mi);
          YU(Ii, ui, Ui, null), dU(mi, Ii);
          let vi = 1 / 0,
            Si = 1 / 0,
            Pi = -1 / 0,
            Di = -1 / 0;
          mi.nodes().forEach((ii => {
            if (ii === ei) return;
            let ui = mi.node(ii);
            ui && "number" == typeof ui.x && "number" == typeof ui.y && "number" == typeof ui.width && "number" == typeof ui.height && (vi = Math.min(vi, ui.x - ui.width / 2), Pi = Math.max(Pi, ui.x + ui.width / 2), Si = Math.min(Si, ui.y - ui.height / 2), Di = Math.max(Di, ui.y + ui.height / 2))
          })), (!isFinite(vi) || !isFinite(Si) || !isFinite(Pi) || !isFinite(Di)) && (vi = Si = 0, Pi = Di = 0);
          let Zi = Pi - vi,
            Xi = Di - Si;
          Wi[ei] = {
            minX: vi,
            iu: Si,
            maxX: Pi,
            uu: Di,
            width: Zi,
            height: Xi,
            offsetX: vi,
            offsetY: Si
          }, Ri._dagreClusterSubgraph = mi
        }
      }));
      let mi = [],
        li = new Map;
      Ri.forEach((ui => {
        let Ui = ii.node(ui);
        Ui && Ui.rankdir && Wi[ui] && li.set(ui, (ii.children(ui) || []).filter((ii => ii !== ui)))
      }));
      let Gi = new Set([...li.values()].flat()),
        Ii = new Map;
      li.forEach(((ui, Ui) => {
        Gi.has(Ui) || Ii.set(Ui, (ui => {
          let Ui = [],
            ei = (ii.children(ui) || []).filter((ii => ii !== ui));
          for (; ei.length > 0;) {
            let ui = ei.shift();
            Ui.push(ui), (ii.children(ui) || []).filter((ii => ii !== ui)).forEach((ii => ei.push(ii)))
          }
          return Ui
        })(Ui))
      }));
      let vi = new Set([...Ii.values()].flat()),
        Si = ii => {
          for (let [ui, Ui] of Ii)
            if (Ui.includes(ii)) return ui;
          return ii
        },
        Pi = [];
      ii.edges().forEach((ui => {
        (vi.has(ui.v) || vi.has(ui.w)) && Pi.push({
          edge: ui,
          label: ii.edge(ui)
        })
      }));
      let Di = new Map;
      vi.forEach((ui => {
        let Ui = ii.parent(ui);
        Di.set(ui, "string" == typeof Ui ? Ui : void 0)
      })), Ii.forEach(((ui, Ui) => {
        let ei = ii.node(Ui),
          Ri = [];
        ui.forEach((ui => {
          let Ui = ii.node(ui);
          Ui && (Ri.push({
            id: ui,
            node: Ui,
            parent: Di.get(ui)
          }), ii.removeNode(ui))
        }));
        let li = Pi.filter((ii => {
            let {
              edge: Ui
            } = ii;
            return ui.includes(Ui.v) || ui.includes(Ui.w)
          })),
          Gi = Wi[Ui];
        ei && (mi.push({
          clusterId: Ui,
          subgraph: ei._dagreClusterSubgraph,
          bounds: Gi,
          children: ui,
          removedNodes: Ri,
          removedEdges: li
        }), ei.width = Gi.width, ei.height = Gi.height)
      }));
      let Zi = new Set;
      Pi.forEach((ui => {
        let {
          edge: Ui,
          label: ei
        } = ui, Ri = Si(Ui.v), Wi = Si(Ui.w);
        if (Ri !== Wi && ii.hasNode(Ri) && ii.hasNode(Wi)) {
          let ui = `${Ri}\0${Wi}`;
          Zi.has(ui) || (Zi.add(ui), ii.setEdge(Ri, Wi, {
            ...ei,
            width: 0,
            height: 0
          }))
        }
      }));
      let Xi = kU(ii),
        Qi = YU(Xi, ui, Ui, null != (ei = ZU.get(ii)) ? ei : null);
      ZU.set(ii, Qi), dU(ii, Xi), Zi.forEach((ui => {
        let Ui = ui.indexOf("\0"),
          ei = ui.slice(0, Ui),
          Ri = ui.slice(Ui + 1);
        ii.hasEdge(ei, Ri) && ii.removeEdge(ei, Ri)
      })), mi.forEach((ui => {
        let {
          clusterId: Ui,
          subgraph: ei,
          bounds: Ri,
          removedNodes: Wi,
          removedEdges: mi
        } = ui;
        var li, Gi;
        let Ii = ii.node(Ui),
          vi = null != (li = null == Ii ? void 0 : Ii.x) ? li : 0,
          Si = null != (Gi = null == Ii ? void 0 : Ii.y) ? Gi : 0,
          Pi = (Ri.minX + Ri.maxX) / 2,
          Di = (Ri.iu + Ri.uu) / 2;
        Wi.forEach((ui => {
          let {
            id: Ui,
            node: ei,
            parent: Ri
          } = ui;
          ii.setNode(Ui, ei), void 0 !== Ri && ii.setParent(Ui, Ri)
        })), mi.forEach((ui => {
          let {
            edge: Ui,
            label: ei
          } = ui;
          ii.setEdge(Ui, ei)
        })), ei.nodes().forEach((ui => {
          if (ui === Ui) return;
          let Ri = ei.node(ui),
            Wi = ii.node(ui);
          Wi && Ri && "number" == typeof Ri.x && "number" == typeof Ri.y && (Wi.x = vi + (Ri.x - Pi), Wi.y = Si + (Ri.y - Di))
        })), delete Ii._dagreClusterSubgraph
      })), Ri.forEach((ui => {
        var Ui, ei;
        let Ri = ii.node(ui),
          mi = Wi[ui];
        if (Ri && Ri.rankdir && Ri._dagreClusterSubgraph && mi) {
          let Wi = Ri._dagreClusterSubgraph,
            li = null != (Ui = Ri.x) ? Ui : 0,
            Gi = null != (ei = Ri.y) ? ei : 0,
            Ii = (mi.minX + mi.maxX) / 2,
            vi = (mi.iu + mi.uu) / 2;
          Wi.nodes().forEach((Ui => {
            if (Ui === ui) return;
            let ei = Wi.node(Ui),
              Ri = ii.node(Ui);
            if (Ri && ei && "number" == typeof ei.x && "number" == typeof ei.y) {
              let ii = ei.x - Ii,
                ui = ei.y - vi;
              Ri.x = li + ii, Ri.y = Gi + ui
            }
          })), delete Ri._dagreClusterSubgraph
        }
      }))
    }

    function YU(ii, ui, Ui) {
      let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var Ri, Wi;
      let mi = !1 !== (null == Ui ? void 0 : Ui.useDynamic),
        li = mi && null != (Ri = null == ei ? void 0 : ei.graph) ? Ri : null,
        Gi = mi && null != (Wi = null == ei ? void 0 : ei.rawNodes) ? Wi : null;
      ui("    makeSpaceForEdgeLabels", (() => function(ii) {
        let ui = ii.graph();
        ui.ranksep /= 2, ii.edges().forEach((Ui => {
          var ei;
          let Ri = ii.edge(Ui);
          Ri.minlen *= 2, "c" !== (null != (ei = Ri.labelpos) ? ei : "r").toLowerCase() && ("TB" === ui.rankdir || "BT" === ui.rankdir ? Ri.width += Ri.labeloffset : Ri.height += Ri.labeloffset)
        }))
      }(ii))), ui("    removeSelfEdges", (() => function(ii) {
        ii.edges().forEach((ui => {
          if (ui.v === ui.w) {
            let Ui = ii.node(ui.v);
            Ui.selfEdges || (Ui.selfEdges = []), Ui.selfEdges.push({
              e: ui,
              label: ii.edge(ui)
            }), ii.removeEdge(ui)
          }
        }))
      }(ii))), ui("    acyclic", (() => Xu(ii, li))), ui("    nestingGraph.run", (() => ou(ii))), ui("    rank", (() => Nu(ai(ii)))), ui("    injectEdgeLabelProxies", (() => function(ii) {
        ii.edges().forEach((ui => {
          let Ui = ii.edge(ui);
          if (Ui.width && Ui.height) {
            let Ui = ii.node(ui.v),
              ei = {
                rank: (ii.node(ui.w).rank - Ui.rank) / 2 + Ui.rank,
                e: ui
              };
            xi(ii, "edge-proxy", ei, "_ep")
          }
        }))
      }(ii))), ui("    removeEmptyRanks", (() => function(ii) {
        let ui = ii.nodes().map((ui => ii.node(ui).rank)).filter((ii => void 0 !== ii)),
          Ui = wi(Math.min, ui),
          ei = [];
        ii.nodes().forEach((ui => {
          let Ri = ii.node(ui).rank - Ui;
          ei[Ri] || (ei[Ri] = []), ei[Ri].push(ui)
        }));
        let Ri = 0,
          Wi = ii.graph().nodeRankFactor;
        Array.from(ei).forEach(((ui, Ui) => {
          void 0 === ui && Ui % Wi !== 0 ? --Ri : void 0 !== ui && Ri && ui.forEach((ui => ii.node(ui).rank += Ri))
        }))
      }(ii))), ui("    nestingGraph.cleanup", (() => function(ii) {
        let ui = ii.graph();
        ii.removeNode(ui.nestingRoot), delete ui.nestingRoot, ii.edges().forEach((ui => {
          ii.edge(ui).nestingEdge && ii.removeEdge(ui)
        }))
      }(ii))), ui("    normalizeRanks", (() => function(ii) {
        let ui = ii.nodes().map((ui => {
            let Ui = ii.node(ui).rank;
            return void 0 === Ui ? Number.MAX_VALUE : Ui
          })),
          Ui = wi(Math.min, ui);
        ii.nodes().forEach((ui => {
          let ei = ii.node(ui);
          Object.hasOwn(ei, "rank") && (ei.rank -= Ui)
        }))
      }(ii))), ui("    assignRankMinMax", (() => function(ii) {
        let ui = 0;
        ii.nodes().forEach((Ui => {
          let ei = ii.node(Ui);
          ei.borderTop && (ei.minRank = ii.node(ei.borderTop).rank, ei.maxRank = ii.node(ei.borderBottom).rank, ui = Math.max(ui, ei.maxRank))
        })), ii.graph().maxRank = ui
      }(ii))), ui("    removeEdgeLabelProxies", (() => function(ii) {
        ii.nodes().forEach((ui => {
          let Ui = ii.node(ui);
          if ("edge-proxy" === Ui.dummy) {
            let ei = Ui;
            ii.edge(ei.e).labelRank = Ui.rank, ii.removeNode(ui)
          }
        }))
      }(ii))), ui("    normalize.run", (() => Qu(ii))), ui("    parentDummyChains", (() => cu(ii))), ui("    addBorderSegments", (() => xu(ii))), ui("    order", (() => RU(ii, Ui, Gi))), ui("    insertSelfEdges", (() => function(ii) {
        Mi(ii).forEach((ui => {
          let Ui = 0;
          ui.forEach(((ui, ei) => {
            let Ri = ii.node(ui);
            "number" != typeof Ri.rank && (Ri.rank = 0), Ri.order = ei + Ui, (Ri.selfEdges || []).forEach((ui => {
              xi(ii, "selfedge", {
                width: ui.label.width,
                height: ui.label.height,
                rank: Ri.rank,
                order: ei + ++Ui,
                e: ui.e,
                edgeLabel: ui.label
              }, "_se"), (!Array.isArray(ui.label.points) || 7 !== ui.label.points.length) && (ui.label.points = [{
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
            })), delete Ri.selfEdges
          }))
        }))
      }(ii))), ui("    adjustCoordinateSystem", (() => function(ii) {
        var ui;
        let Ui = null == (ui = ii.graph().rankdir) ? void 0 : ui.toLowerCase();
        ("lr" === Ui || "rl" === Ui) && Mu(ii)
      }(ii))), ui("    position", (() => DU(ii, Ui.corePath))), ui("    positionSelfEdges", (() => function(ii) {
        ii.nodes().forEach((ui => {
          let Ui = ii.node(ui),
            ei = ii => "number" == typeof ii && isFinite(ii);
          if ("selfedge" === Ui.dummy) {
            let Ri = Ui,
              Wi = ii.node(Ri.e.v),
              mi = ei(null == Wi ? void 0 : Wi.x) ? Wi.x : 0,
              li = ei(null == Wi ? void 0 : Wi.y) ? Wi.y : 0,
              Gi = ei(null == Wi ? void 0 : Wi.width) ? Wi.width : 0,
              Ii = ei(null == Wi ? void 0 : Wi.height) ? Wi.height : 0,
              vi = ei(Ui.x) ? Ui.x : mi,
              Si = ei(Ui.y) ? Ui.y : li,
              Pi = Gi / 2,
              Di = Ii / 2;
            Ri.edgeLabel.points = [{
              x: vi + Pi,
              y: Si - Di
            }, {
              x: vi + Pi,
              y: Si - Di
            }, {
              x: vi,
              y: Si
            }, {
              x: vi - Pi,
              y: Si + Di
            }, {
              x: vi - Pi,
              y: Si + Di
            }, {
              x: vi,
              y: Si
            }, {
              x: vi,
              y: Si
            }], Ri.edgeLabel.x = vi, Ri.edgeLabel.y = Si, ii.setEdge(Ri.e, Ri.edgeLabel), ii.removeNode(ui)
          } else Ui && Array.isArray(Ui.selfEdges) && Ui.selfEdges.forEach((ii => {
            if (!Array.isArray(ii.label.points) || 7 !== ii.label.points.length) {
              let ui = ei(Ui.x) ? Ui.x : 0,
                Ri = ei(Ui.y) ? Ui.y : 0,
                Wi = (ei(Ui.width) ? Ui.width : 0) / 2,
                mi = (ei(Ui.height) ? Ui.height : 0) / 2;
              ii.label.points = [{
                x: ui + Wi,
                y: Ri - mi
              }, {
                x: ui + Wi,
                y: Ri - mi
              }, {
                x: ui,
                y: Ri
              }, {
                x: ui - Wi,
                y: Ri + mi
              }, {
                x: ui - Wi,
                y: Ri + mi
              }, {
                x: ui,
                y: Ri
              }, {
                x: ui,
                y: Ri
              }]
            }
          }))
        }))
      }(ii)));
      let Ii = JSON.parse(JSON.stringify(ii._nodes));
      return ui("    removeBorderNodes", (() => function(ii) {
        ii.nodes().forEach((ui => {
          if (ii.children(ui).length) {
            let Ui = ii.node(ui),
              ei = ii.node(Ui.borderTop),
              Ri = ii.node(Ui.borderBottom),
              Wi = ii.node(Ui.borderLeft[Ui.borderLeft.length - 1]),
              mi = ii.node(Ui.borderRight[Ui.borderRight.length - 1]);
            Ui.width = Math.abs(mi.x - Wi.x), Ui.height = Math.abs(Ri.y - ei.y), Ui.x = Wi.x + Ui.width / 2, Ui.y = ei.y + Ui.height / 2
          }
        })), ii.nodes().forEach((ui => {
          "border" === ii.node(ui).dummy && ii.removeNode(ui)
        }))
      }(ii))), ui("    normalize.undo", (() => function(ii) {
        ii.graph().dummyChains.forEach((ui => {
          let Ui, ei = ii.node(ui),
            Ri = ei.edgeLabel;
          for (ii.setEdge(ei.edgeObj, Ri); ei.dummy;) Ui = ii.successors(ui)[0], ii.removeNode(ui), Ri.points.push({
            x: ei.x,
            y: ei.y
          }), "edge-label" === ei.dummy && (Ri.x = ei.x, Ri.y = ei.y, Ri.width = ei.width, Ri.height = ei.height), ui = Ui, ei = ii.node(ui)
        }))
      }(ii))), ui("    fixupEdgeLabelCoords", (() => function(ii) {
        ii.edges().forEach((ui => {
          let Ui = ii.edge(ui);
          if (Object.hasOwn(Ui, "x")) switch (("l" === Ui.labelpos || "r" === Ui.labelpos) && (Ui.width -= Ui.labeloffset), Ui.labelpos) {
            case "l":
              Ui.x -= Ui.width / 2 + Ui.labeloffset;
              break;
            case "r":
              Ui.x += Ui.width / 2 + Ui.labeloffset
          }
        }))
      }(ii))), ui("    undoCoordinateSystem", (() => Au(ii))), ui("    translateGraph", (() => function(ii) {
        let ui = Number.POSITIVE_INFINITY,
          Ui = 0,
          ei = Number.POSITIVE_INFINITY,
          Ri = 0,
          Wi = ii.graph(),
          mi = Wi.marginx || 0,
          li = Wi.marginy || 0;

        function Gi(ii) {
          let Wi = ii.x,
            mi = ii.y,
            li = ii.width,
            Gi = ii.height;
          ui = Math.min(ui, Wi - li / 2), Ui = Math.max(Ui, Wi + li / 2), ei = Math.min(ei, mi - Gi / 2), Ri = Math.max(Ri, mi + Gi / 2)
        }
        ii.nodes().forEach((ui => Gi(ii.node(ui)))), ii.edges().forEach((ui => {
          let Ui = ii.edge(ui);
          Object.hasOwn(Ui, "x") && Gi(Ui)
        })), ui -= mi, ei -= li, ii.nodes().forEach((Ui => {
          let Ri = ii.node(Ui);
          Ri.x -= ui, Ri.y -= ei
        })), ii.edges().forEach((Ui => {
          let Ri = ii.edge(Ui);
          Ri.points.forEach((ii => {
            ii.x -= ui, ii.y -= ei
          })), Object.hasOwn(Ri, "x") && (Ri.x -= ui), Object.hasOwn(Ri, "y") && (Ri.y -= ei)
        })), Wi.width = Ui - ui + mi, Wi.height = Ri - ei + li
      }(ii))), ui("    assignNodeIntersects", (() => function(ii) {
        ii.edges().forEach((ui => {
          if (ui.v === ui.w) return;
          let Ui, ei, Ri = ii.edge(ui),
            Wi = ii.node(ui.v),
            mi = ii.node(ui.w);
          Ri.points ? (Ui = Ri.points[0], ei = Ri.points[Ri.points.length - 1]) : (Ri.points = [], Ui = mi, ei = Wi), Ri.points.unshift(Ai(Wi, Ui)), Ri.points.push(Ai(mi, ei))
        }))
      }(ii))), ui("    reversePoints", (() => function(ii) {
        ii.edges().forEach((ui => {
          let Ui = ii.edge(ui);
          Ui.reversed && Ui.points.reverse()
        }))
      }(ii))), ui("    acyclic.undo", (() => function(ii) {
        ii.edges().forEach((ui => {
          let Ui = ii.edge(ui);
          if (Ui.reversed) {
            ii.removeEdge(ui);
            let ei = Ui.forwardName;
            delete Ui.reversed, delete Ui.forwardName, ii.setEdge(ui.w, ui.v, Ui, ei)
          }
        }))
      }(ii))), {
        graph: ii,
        rawNodes: Ii
      }
    }

    function dU(ii, ui) {
      ii.nodes().forEach((Ui => {
        let ei = ii.node(Ui),
          Ri = ui.node(Ui);
        ei && (ei.x = Ri.x, ei.y = Ri.y, ei.order = Ri.order, ei.rank = Ri.rank, ui.children(Ui).length && (ei.width = Ri.width, ei.height = Ri.height))
      })), ii.edges().forEach((Ui => {
        let ei = ii.edge(Ui),
          Ri = ui.edge(Ui);
        ei.points = Ri.points, Object.hasOwn(Ri, "x") && (ei.x = Ri.x, ei.y = Ri.y)
      })), ii.graph().width = ui.graph().width, ii.graph().height = ui.graph().height
    }
    var sU = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      OU = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      tU = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      TU = ["width", "height", "rank"],
      qU = {
        width: 0,
        height: 0
      },
      hU = ["minlen", "weight", "width", "height", "labeloffset"],
      gU = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      rU = ["labelpos"];

    function kU(ii) {
      let ui = new Fi({
          multigraph: !0,
          compound: !0
        }),
        Ui = nU(ii.graph());
      return ui.setGraph(Object.assign({}, OU, jU(Ui, sU), eu(Ui, tU))), ii.nodes().forEach((Ui => {
        let ei = jU(nU(ii.node(Ui)), TU);
        Object.keys(qU).forEach((ii => {
          void 0 === ei[ii] && (ei[ii] = qU[ii])
        })), ui.setNode(Ui, ei);
        let Ri = ii.parent(Ui);
        void 0 !== Ri && ui.setParent(Ui, Ri)
      })), ii.edges().forEach((Ui => {
        let ei = nU(ii.edge(Ui));
        ui.setEdge(Ui, Object.assign({}, gU, jU(ei, hU), eu(ei, rU)))
      })), ui
    }

    function jU(ii, ui) {
      return Ru(eu(ii, ui), Number)
    }

    function nU(ii) {
      let ui = {};
      return ii && Object.entries(ii).forEach((ii => {
        let [Ui, ei] = ii;
        "string" == typeof Ui && (Ui = Ui.toLowerCase()), ui[Ui] = ei
      })), ui
    }

    function VU(ii) {
      let ui = Mi(ii),
        Ui = new Fi({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return ii.nodes().forEach((ui => {
        Ui.setNode(ui, {
          label: ui
        }), Ui.setParent(ui, "layer" + ii.node(ui).rank)
      })), ii.edges().forEach((ii => Ui.setEdge(ii.v, ii.w, {}, ii.name))), ui.forEach(((ii, ui) => {
        let ei = "layer" + ui;
        Ui.setNode(ei, {
          rank: "same"
        }), ii.reduce(((ii, ui) => (Ui.setEdge(ii, ui, {
          style: "invis"
        }), ui)))
      })), Ui
    }
    var HU = {
        time: Li,
        notime: Ci
      },
      EU = {
        graphlib: Wi,
        version: lu,
        layout: XU,
        debug: VU,
        util: {
          time: Li,
          notime: Ci
        }
      }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);