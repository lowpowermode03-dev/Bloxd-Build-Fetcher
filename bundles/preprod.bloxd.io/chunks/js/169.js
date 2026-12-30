/*! For license information please see f61kqq.169.2b2182c5.chunk.js.LICENSE.txt */
export const id = 169;
export const ids = [169];
export const modules = {
  10150: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      Graph: () => pm,
      debug: () => sQ,
      default: () => fQ,
      graphlib: () => Om,
      layout: () => FQ,
      util: () => GQ,
      version: () => nx
    });
    var am = Object.defineProperty,
      Xm = (mm, xm, Qm) => ((mm, xm, Qm) => xm in mm ? am(mm, xm, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Qm
      }) : mm[xm] = Qm)(mm, "symbol" != typeof xm ? xm + "" : xm, Qm),
      Om = {};
    ((mm, xm) => {
      for (var Qm in xm) am(mm, Qm, {
        get: xm[Qm],
        enumerable: !0
      })
    })(Om, {
      Graph: () => pm,
      alg: () => um
    });
    var nm = Object.defineProperty,
      gm = (mm, xm) => {
        for (var Qm in xm) nm(mm, Qm, {
          get: xm[Qm],
          enumerable: !0
        })
      },
      Ym = class {
        constructor(mm) {
          this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () => {}, this._defaultEdgeLabelFn = () => {}, mm && (this._isDirected = !("directed" in mm) || mm.directed, this._isMultigraph = "multigraph" in mm && mm.multigraph, this._isCompound = "compound" in mm && mm.compound), this._isCompound && (this._parent = {}, this._children = {}, this._children["\0"] = {})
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
        setGraph(mm) {
          return this._label = mm, this
        }
        graph() {
          return this._label
        }
        setDefaultNodeLabel(mm) {
          return this._defaultNodeLabelFn = "function" != typeof mm ? () => mm : mm, this
        }
        nodeCount() {
          return this._nodeCount
        }
        nodes() {
          return Object.keys(this._nodes)
        }
        sources() {
          return this.nodes().filter((mm => 0 === Object.keys(this._in[mm]).length))
        }
        sinks() {
          return this.nodes().filter((mm => 0 === Object.keys(this._out[mm]).length))
        }
        setNodes(mm, xm) {
          return mm.forEach((mm => {
            void 0 !== xm ? this.setNode(mm, xm) : this.setNode(mm)
          })), this
        }
        setNode(mm, xm) {
          return mm in this._nodes ? (arguments.length > 1 && (this._nodes[mm] = xm), this) : (this._nodes[mm] = arguments.length > 1 ? xm : this._defaultNodeLabelFn(mm), this._isCompound && (this._parent[mm] = "\0", this._children[mm] = {}, this._children["\0"][mm] = !0), this._in[mm] = {}, this._preds[mm] = {}, this._out[mm] = {}, this._sucs[mm] = {}, ++this._nodeCount, this)
        }
        node(mm) {
          return this._nodes[mm]
        }
        hasNode(mm) {
          return mm in this._nodes
        }
        removeNode(mm) {
          if (mm in this._nodes) {
            let xm = mm => this.removeEdge(this._edgeObjs[mm]);
            delete this._nodes[mm], this._isCompound && (this._removeFromParentsChildList(mm), delete this._parent[mm], this.children(mm).forEach((mm => {
              this.setParent(mm)
            })), delete this._children[mm]), Object.keys(this._in[mm]).forEach(xm), delete this._in[mm], delete this._preds[mm], Object.keys(this._out[mm]).forEach(xm), delete this._out[mm], delete this._sucs[mm], --this._nodeCount
          }
          return this
        }
        setParent(mm, xm) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === xm) xm = "\0";
          else {
            for (let Qm = xm += ""; void 0 !== Qm; Qm = this.parent(Qm))
              if (Qm === mm) throw new Error("Setting " + xm + " as parent of " + mm + " would create a cycle");
            this.setNode(xm)
          }
          return this.setNode(mm), this._removeFromParentsChildList(mm), this._parent[mm] = xm, this._children[xm][mm] = !0, this
        }
        parent(mm) {
          if (this._isCompound) {
            let xm = this._parent[mm];
            if ("\0" !== xm) return xm
          }
        }
        children() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let xm = this._children[mm];
            if (xm) return Object.keys(xm)
          } else {
            if ("\0" === mm) return this.nodes();
            if (this.hasNode(mm)) return []
          }
          return []
        }
        predecessors(mm) {
          let xm = this._preds[mm];
          if (xm) return Object.keys(xm)
        }
        successors(mm) {
          let xm = this._sucs[mm];
          if (xm) return Object.keys(xm)
        }
        neighbors(mm) {
          let xm = this.predecessors(mm);
          if (xm) {
            let Qm = new Set(xm),
              am = this.successors(mm);
            if (am)
              for (let mm of am) Qm.add(mm);
            return Array.from(Qm.values())
          }
        }
        isLeaf(mm) {
          var xm;
          let Qm;
          return Qm = this.isDirected() ? this.successors(mm) : this.neighbors(mm), 0 === (null != (xm = null == Qm ? void 0 : Qm.length) ? xm : 0)
        }
        filterNodes(mm) {
          let xm = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          xm.setGraph(this.graph()), Object.entries(this._nodes).forEach((Qm => {
            let [am, Xm] = Qm;
            mm(am) && xm.setNode(am, Xm)
          })), Object.values(this._edgeObjs).forEach((mm => {
            xm.hasNode(mm.v) && xm.hasNode(mm.w) && xm.setEdge(mm, this.edge(mm))
          }));
          let Qm = {},
            am = mm => {
              let Xm = this.parent(mm);
              return !Xm || xm.hasNode(Xm) ? (Qm[mm] = Xm, Xm) : Xm in Qm ? Qm[Xm] : am(Xm)
            };
          return this._isCompound && xm.nodes().forEach((mm => xm.setParent(mm, am(mm)))), xm
        }
        setDefaultEdgeLabel(mm) {
          return this._defaultEdgeLabelFn = "function" != typeof mm ? () => mm : mm, this
        }
        edgeCount() {
          return this._edgeCount
        }
        edges() {
          return Object.values(this._edgeObjs)
        }
        setPath(mm, xm) {
          return mm.reduce(((mm, Qm) => (void 0 !== xm ? this.setEdge(mm, Qm, xm) : this.setEdge(mm, Qm), Qm))), this
        }
        setEdge(mm, xm, Qm, am) {
          let Xm, Om, nm, gm, Ym = !1;
          "object" == typeof mm && null !== mm && "v" in mm ? (Xm = mm.v, Om = mm.w, nm = mm.name, 2 === arguments.length && (gm = xm, Ym = !0)) : (Xm = mm, Om = xm, nm = am, arguments.length > 2 && (gm = Qm, Ym = !0)), Xm = "" + Xm, Om = "" + Om, void 0 !== nm && (nm = "" + nm);
          let Km = ym(this._isDirected, Xm, Om, nm);
          if (Km in this._edgeLabels) return Ym && (this._edgeLabels[Km] = gm), this;
          if (void 0 !== nm && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(Xm), this.setNode(Om), this._edgeLabels[Km] = Ym ? gm : this._defaultEdgeLabelFn(Xm, Om, nm);
          let em = function(mm, xm, Qm, am) {
            let Xm = "" + xm,
              Om = "" + Qm;
            if (!mm && Xm > Om) {
              let mm = Xm;
              Xm = Om, Om = mm
            }
            let nm = {
              v: Xm,
              w: Om
            };
            return am && (nm.name = am), nm
          }(this._isDirected, Xm, Om, nm);
          return Xm = em.v, Om = em.w, Object.freeze(em), this._edgeObjs[Km] = em, cm(this._preds[Om], Xm), cm(this._sucs[Xm], Om), this._in[Om][Km] = em, this._out[Xm][Km] = em, this._edgeCount++, this
        }
        edge(mm, xm, Qm) {
          let am = 1 === arguments.length ? em(this._isDirected, mm) : ym(this._isDirected, mm, xm, Qm);
          return this._edgeLabels[am]
        }
        edgeAsObj(mm, xm, Qm) {
          let am = 1 === arguments.length ? this.edge(mm) : this.edge(mm, xm, Qm);
          return "object" != typeof am || null === am ? {
            label: am
          } : am
        }
        hasEdge(mm, xm, Qm) {
          return (1 === arguments.length ? em(this._isDirected, mm) : ym(this._isDirected, mm, xm, Qm)) in this._edgeLabels
        }
        removeEdge(mm, xm, Qm) {
          let am = 1 === arguments.length ? em(this._isDirected, mm) : ym(this._isDirected, mm, xm, Qm),
            Xm = this._edgeObjs[am];
          if (Xm) {
            let mm = Xm.v,
              xm = Xm.w;
            delete this._edgeLabels[am], delete this._edgeObjs[am], Km(this._preds[xm], mm), Km(this._sucs[mm], xm), delete this._in[xm][am], delete this._out[mm][am], this._edgeCount--
          }
          return this
        }
        inEdges(mm, xm) {
          return this.isDirected() ? this.filterEdges(this._in[mm], mm, xm) : this.nodeEdges(mm, xm)
        }
        outEdges(mm, xm) {
          return this.isDirected() ? this.filterEdges(this._out[mm], mm, xm) : this.nodeEdges(mm, xm)
        }
        nodeEdges(mm, xm) {
          if (mm in this._nodes) return this.filterEdges({
            ...this._in[mm],
            ...this._out[mm]
          }, mm, xm)
        }
        _removeFromParentsChildList(mm) {
          delete this._children[this._parent[mm]][mm]
        }
        filterEdges(mm, xm, Qm) {
          if (!mm) return;
          let am = Object.values(mm);
          return Qm ? am.filter((mm => mm.v === xm && mm.w === Qm || mm.v === Qm && mm.w === xm)) : am
        }
      };

    function cm(mm, xm) {
      mm[xm] ? mm[xm]++ : mm[xm] = 1
    }

    function Km(mm, xm) {
      void 0 !== mm[xm] && !--mm[xm] && delete mm[xm]
    }

    function ym(mm, xm, Qm, am) {
      let Xm = "" + xm,
        Om = "" + Qm;
      if (!mm && Xm > Om) {
        let mm = Xm;
        Xm = Om, Om = mm
      }
      return Xm + "\x01" + Om + "\x01" + (void 0 === am ? "\0" : am)
    }

    function em(mm, xm) {
      return ym(mm, xm.v, xm.w, xm.name)
    }

    function Fm(mm) {
      let xm = {
          options: {
            directed: mm.isDirected(),
            multigraph: mm.isMultigraph(),
            compound: mm.isCompound()
          },
          nodes: bm(mm),
          edges: Vm(mm)
        },
        Qm = mm.graph();
      return void 0 !== Qm && (xm.value = structuredClone(Qm)), xm
    }

    function bm(mm) {
      return mm.nodes().map((xm => {
        let Qm = mm.node(xm),
          am = mm.parent(xm),
          Xm = {
            v: xm
          };
        return void 0 !== Qm && (Xm.value = Qm), void 0 !== am && (Xm.parent = am), Xm
      }))
    }

    function Vm(mm) {
      return mm.edges().map((xm => {
        let Qm = mm.edge(xm),
          am = {
            v: xm.v,
            w: xm.w
          };
        return void 0 !== xm.name && (am.name = xm.name), void 0 !== Qm && (am.value = Qm), am
      }))
    }

    function Dm(mm) {
      let xm = new Ym(mm.options);
      return void 0 !== mm.value && xm.setGraph(mm.value), mm.nodes.forEach((mm => {
        xm.setNode(mm.v, mm.value), mm.parent && xm.setParent(mm.v, mm.parent)
      })), mm.edges.forEach((mm => {
        xm.setEdge({
          v: mm.v,
          w: mm.w,
          name: mm.name
        }, mm.value)
      })), xm
    }
    gm({}, {
      read: () => Dm,
      write: () => Fm
    });
    var um = {};
    gm(um, {
      CycleException: () => sm,
      bellmanFord: () => tm,
      components: () => Jm,
      dijkstra: () => km,
      dijkstraAll: () => om,
      findCycles: () => Tm,
      floydWarshall: () => dm,
      isAcyclic: () => fm,
      postorder: () => wm,
      preorder: () => Im,
      prim: () => Em,
      shortestPaths: () => Bm,
      tarjan: () => Sm,
      topsort: () => Gm
    });
    var Pm = () => 1;

    function tm(mm, xm, Qm, am) {
      return function(mm, xm, Qm, am) {
        let Xm, Om = {},
          nm = 0,
          gm = mm.nodes(),
          Ym = function(mm) {
            let xm = Om[mm.v],
              am = Om[mm.w];
            if (!xm || !am) return;
            let nm = Qm(mm);
            xm.distance + nm < am.distance && (Om[mm.w] = {
              distance: xm.distance + nm,
              predecessor: mm.v
            }, Xm = !0)
          },
          cm = function() {
            gm.forEach((function(mm) {
              am(mm).forEach((function(xm) {
                let Qm = xm.v === mm ? xm.v : xm.w,
                  am = Qm === xm.v ? xm.w : xm.v;
                Ym({
                  v: Qm,
                  w: am
                })
              }))
            }))
          };
        gm.forEach((function(mm) {
          let Qm = mm === xm ? 0 : Number.POSITIVE_INFINITY;
          Om[mm] = {
            distance: Qm,
            predecessor: ""
          }
        }));
        let Km = gm.length;
        for (let ym = 1; ym < Km && (Xm = !1, nm++, cm(), Xm); ym++);
        if (nm === Km - 1 && (Xm = !1, cm(), Xm)) throw new Error("The graph contains a negative weight cycle");
        return Om
      }(mm, String(xm), Qm || Pm, am || function(xm) {
        var Qm;
        return null != (Qm = mm.outEdges(xm)) ? Qm : []
      })
    }

    function Jm(mm) {
      let xm, Qm = {},
        am = [];

      function Xm(am) {
        var Om, nm;
        am in Qm || (Qm[am] = !0, xm.push(am), null == (Om = mm.successors(am)) || Om.forEach(Xm), null == (nm = mm.predecessors(am)) || nm.forEach(Xm))
      }
      return mm.nodes().forEach((function(mm) {
        xm = [], Xm(mm), xm.length && am.push(xm)
      })), am
    }
    var Am = class {
        constructor() {
          this._arr = [], this._keyIndices = {}
        }
        size() {
          return this._arr.length
        }
        keys() {
          return this._arr.map((mm => mm.key))
        }
        has(mm) {
          return mm in this._keyIndices
        }
        priority(mm) {
          let xm = this._keyIndices[mm];
          if (void 0 !== xm) return this._arr[xm].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(mm, xm) {
          let Qm = this._keyIndices,
            am = String(mm);
          if (!(am in Qm)) {
            let mm = this._arr,
              Xm = mm.length;
            return Qm[am] = Xm, mm.push({
              key: am,
              priority: xm
            }), this._decrease(Xm), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let mm = this._arr.pop();
          return delete this._keyIndices[mm.key], this._heapify(0), mm.key
        }
        decrease(mm, xm) {
          let Qm = this._keyIndices[mm];
          if (void 0 === Qm) throw new Error(`Key not found: ${mm}`);
          let am = this._arr[Qm].priority;
          if (xm > am) throw new Error(`New priority is greater than current priority. Key: ${mm} Old: ${am} New: ${xm}`);
          this._arr[Qm].priority = xm, this._decrease(Qm)
        }
        _heapify(mm) {
          let xm = this._arr,
            Qm = 2 * mm,
            am = Qm + 1,
            Xm = mm;
          Qm < xm.length && (Xm = xm[Qm].priority < xm[Xm].priority ? Qm : Xm, am < xm.length && (Xm = xm[am].priority < xm[Xm].priority ? am : Xm), Xm !== mm && (this._swap(mm, Xm), this._heapify(Xm)))
        }
        _decrease(mm) {
          let xm, Qm = this._arr,
            am = Qm[mm].priority;
          for (; 0 !== mm && (xm = mm >> 1, !(Qm[xm].priority < am));) this._swap(mm, xm), mm = xm
        }
        _swap(mm, xm) {
          let Qm = this._arr,
            am = this._keyIndices,
            Xm = Qm[mm],
            Om = Qm[xm];
          Qm[mm] = Om, Qm[xm] = Xm, am[Om.key] = mm, am[Xm.key] = xm
        }
      },
      Zm = () => 1;

    function km(mm, xm, Qm, am) {
      return function(mm, xm, Qm, am) {
        let Xm, Om, nm = {},
          gm = new Am,
          Ym = function(mm) {
            let xm = mm.v !== Xm ? mm.v : mm.w,
              am = nm[xm];
            if (!am) return;
            let Ym = Qm(mm),
              cm = Om.distance + Ym;
            if (Ym < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + mm + " Weight: " + Ym);
            cm < am.distance && (am.distance = cm, am.predecessor = Xm, gm.decrease(xm, cm))
          };
        for (mm.nodes().forEach((function(mm) {
            let Qm = mm === xm ? 0 : Number.POSITIVE_INFINITY;
            nm[mm] = {
              distance: Qm,
              predecessor: ""
            }, gm.add(mm, Qm)
          })); gm.size() > 0;) {
          Xm = gm.removeMin();
          let mm = nm[Xm];
          if (!mm || mm.distance === Number.POSITIVE_INFINITY) break;
          Om = mm, am(Xm).forEach(Ym)
        }
        return nm
      }(mm, String(xm), Qm || Zm, am || function(xm) {
        var Qm;
        return null != (Qm = mm.outEdges(xm)) ? Qm : []
      })
    }

    function om(mm, xm, Qm) {
      return mm.nodes().reduce((function(am, Xm) {
        return am[Xm] = km(mm, Xm, xm, Qm), am
      }), {})
    }

    function Sm(mm) {
      let xm = 0,
        Qm = [],
        am = {},
        Xm = [];

      function Om(nm) {
        var gm;
        let Ym = am[nm] = {
          onStack: !0,
          lowlink: xm,
          index: xm++
        };
        if (Qm.push(nm), null == (gm = mm.successors(nm)) || gm.forEach((function(mm) {
            if (mm in am) {
              let xm = am[mm];
              null != xm && xm.onStack && (Ym.lowlink = Math.min(Ym.lowlink, xm.index))
            } else {
              Om(mm);
              let xm = am[mm];
              xm && (Ym.lowlink = Math.min(Ym.lowlink, xm.lowlink))
            }
          })), Ym.lowlink === Ym.index) {
          let mm, xm = [];
          do {
            mm = Qm.pop();
            let Xm = am[mm];
            Xm && (Xm.onStack = !1), xm.push(mm)
          } while (nm !== mm);
          Xm.push(xm)
        }
      }
      return mm.nodes().forEach((function(mm) {
        mm in am || Om(mm)
      })), Xm
    }

    function Tm(mm) {
      return Sm(mm).filter((function(xm) {
        var Qm;
        let am = xm[0];
        return !!am && (xm.length > 1 || 1 === xm.length && (null != (Qm = mm.outEdges(am, am)) ? Qm : []).length > 0)
      }))
    }
    var rm = () => 1;

    function dm(mm, xm, Qm) {
      return function(mm, xm, Qm) {
        let am = {},
          Xm = mm.nodes();
        return Xm.forEach((function(mm) {
          let Om = {};
          am[mm] = Om, Om[mm] = {
            distance: 0,
            predecessor: ""
          }, Xm.forEach((function(xm) {
            mm !== xm && (Om[xm] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), Qm(mm).forEach((function(Qm) {
            let am = Qm.v === mm ? Qm.w : Qm.v,
              Xm = xm(Qm);
            Om[am] = {
              distance: Xm,
              predecessor: mm
            }
          }))
        })), Xm.forEach((function(mm) {
          let xm = am[mm];
          xm && Xm.forEach((function(Qm) {
            let Om = am[Qm];
            Om && Xm.forEach((function(Qm) {
              let am = Om[mm],
                Xm = xm[Qm],
                nm = Om[Qm];
              if (am && Xm && nm) {
                let mm = am.distance + Xm.distance;
                mm < nm.distance && (nm.distance = mm, nm.predecessor = Xm.predecessor)
              }
            }))
          }))
        })), am
      }(mm, xm || rm, Qm || function(xm) {
        var Qm;
        return null != (Qm = mm.outEdges(xm)) ? Qm : []
      })
    }
    var sm = class extends Error {
      constructor(mm) {
        super(mm), this.name = "CycleException"
      }
    };

    function Gm(mm) {
      let xm = {},
        Qm = {},
        am = [];
      if (mm.sinks().forEach((function Xm(Om) {
          var nm;
          if (Om in Qm) throw new sm;
          Om in xm || (Qm[Om] = !0, xm[Om] = !0, null == (nm = mm.predecessors(Om)) || nm.forEach(Xm), delete Qm[Om], am.push(Om))
        })), Object.keys(xm).length !== mm.nodeCount()) throw new sm;
      return am
    }

    function fm(mm) {
      try {
        Gm(mm)
      } catch (xm) {
        if (xm instanceof sm) return !1;
        throw xm
      }
      return !0
    }

    function hm(mm, xm, Qm, am, Xm) {
      Array.isArray(xm) || (xm = [xm]);
      let Om = xm => {
          var Qm;
          return null != (Qm = mm.isDirected() ? mm.successors(xm) : mm.neighbors(xm)) ? Qm : []
        },
        nm = {};
      return xm.forEach((function(xm) {
        if (!mm.hasNode(xm)) throw new Error("Graph does not have node: " + xm);
        Xm = Um(mm, xm, "post" === Qm, nm, Om, am, Xm)
      })), Xm
    }

    function Um(mm, xm, Qm, am, Xm, Om, nm) {
      return xm in am || (am[xm] = !0, Qm || (nm = Om(nm, xm)), Xm(xm).forEach((function(xm) {
        nm = Um(mm, xm, Qm, am, Xm, Om, nm)
      })), Qm && (nm = Om(nm, xm))), nm
    }

    function Nm(mm, xm, Qm) {
      return hm(mm, xm, Qm, (function(mm, xm) {
        return mm.push(xm), mm
      }), [])
    }

    function wm(mm, xm) {
      return Nm(mm, xm, "post")
    }

    function Im(mm, xm) {
      return Nm(mm, xm, "pre")
    }

    function Em(mm, xm) {
      var Qm;
      let am, Xm = new Ym,
        Om = {},
        nm = new Am;

      function gm(mm) {
        let Qm = mm.v === am ? mm.w : mm.v,
          Xm = nm.priority(Qm);
        if (void 0 !== Xm) {
          let gm = xm(mm);
          gm < Xm && (Om[Qm] = am, nm.decrease(Qm, gm))
        }
      }
      if (0 === mm.nodeCount()) return Xm;
      mm.nodes().forEach((function(mm) {
        nm.add(mm, Number.POSITIVE_INFINITY), Xm.setNode(mm)
      }));
      let cm = mm.nodes()[0];
      void 0 !== cm && nm.decrease(cm, 0);
      let Km = !1;
      for (; nm.size() > 0;) {
        if (am = nm.removeMin(), am in Om) Xm.setEdge(am, Om[am]);
        else {
          if (Km) throw new Error("Input graph is not connected: " + mm);
          Km = !0
        }
        null == (Qm = mm.nodeEdges(am)) || Qm.forEach(gm)
      }
      return Xm
    }

    function Bm(mm, xm, Qm, am) {
      return function(mm, xm, Qm, am) {
        if (void 0 === Qm) return km(mm, xm, Qm, am);
        let Xm = !1,
          Om = mm.nodes();
        for (let nm = 0; nm < Om.length; nm++) {
          let gm = Om[nm];
          if (void 0 === gm) continue;
          let Ym = am(gm);
          for (let mm = 0; mm < Ym.length; mm++) {
            let xm = Ym[mm];
            if (!xm) continue;
            let am = xm.v === gm ? xm.v : xm.w;
            Qm({
              v: am,
              w: am === xm.v ? xm.w : xm.v
            }) < 0 && (Xm = !0)
          }
          if (Xm) return tm(mm, xm, Qm, am)
        }
        return km(mm, xm, Qm, am)
      }(mm, xm, Qm, null != am ? am : xm => {
        var Qm;
        return null != (Qm = mm.outEdges(xm)) ? Qm : []
      })
    }
    var pm = Ym;

    function lm(mm, xm, Qm, am) {
      let Xm = am;
      for (; mm.hasNode(Xm);) Xm = mx(am);
      return Qm.dummy = xm, mm.setNode(Xm, Qm), Xm
    }

    function Mm(mm) {
      let xm = new pm({
        multigraph: mm.isMultigraph()
      }).setGraph(mm.graph());
      return mm.nodes().forEach((Qm => {
        mm.children(Qm).length || xm.setNode(Qm, mm.node(Qm))
      })), mm.edges().forEach((Qm => {
        xm.setEdge(Qm, mm.edge(Qm))
      })), xm
    }

    function im(mm, xm) {
      let Qm, am, Xm = mm.x,
        Om = mm.y,
        nm = xm.x - Xm,
        gm = xm.y - Om,
        Ym = mm.width / 2,
        cm = mm.height / 2;
      if (!nm && !gm) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(gm) * Ym > Math.abs(nm) * cm ? (gm < 0 && (cm = -cm), Qm = cm * nm / gm, am = cm) : (nm < 0 && (Ym = -Ym), Qm = Ym, am = Ym * gm / nm), {
        x: Xm + Qm,
        y: Om + am
      }
    }

    function Wm(mm) {
      let xm = xx(Lm(mm) + 1).map((() => []));
      return mm.nodes().forEach((Qm => {
        let am = mm.node(Qm),
          Xm = am.rank;
        void 0 !== Xm && (xm[Xm] || (xm[Xm] = []), xm[Xm][am.order] = Qm)
      })), xm
    }

    function jm(mm, xm, Qm, am) {
      let Xm = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (Xm.rank = Qm, Xm.order = am), lm(mm, "border", Xm, xm)
    }
    var qm = 65535;

    function zm(mm, xm) {
      if (xm.length > qm) {
        let Qm = function(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qm,
            Qm = [];
          for (let am = 0; am < mm.length; am += xm) {
            let Xm = mm.slice(am, am + xm);
            Qm.push(Xm)
          }
          return Qm
        }(xm);
        return mm(...Qm.map((xm => mm(...xm))))
      }
      return mm(...xm)
    }

    function Lm(mm) {
      let xm = mm.nodes().map((xm => {
        let Qm = mm.node(xm).rank;
        return void 0 === Qm ? Number.MIN_VALUE : Qm
      }));
      return zm(Math.max, xm)
    }

    function Cm(mm, xm) {
      let Qm = Date.now();
      try {
        return xm()
      } finally {
        console.log(mm + " time: " + (Date.now() - Qm) + "ms")
      }
    }

    function Rm(mm, xm) {
      return xm()
    }
    var Hm = 0;

    function mx(mm) {
      return mm + "" + ++Hm
    }

    function xx(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == xm && (xm = mm, mm = 0);
      let am = mm => mm < xm;
      Qm < 0 && (am = mm => xm < mm);
      let Xm = [];
      for (let Om = mm; am(Om); Om += Qm) Xm.push(Om);
      return Xm
    }

    function Qx(mm, xm) {
      let Qm = {};
      for (let am of xm) void 0 !== mm[am] && (Qm[am] = mm[am]);
      return Qm
    }

    function ax(mm, xm) {
      let Qm;
      return Qm = "string" == typeof xm ? mm => mm[xm] : xm, Object.entries(mm).reduce(((mm, xm) => {
        let [am, Xm] = xm;
        return mm[am] = Qm(Xm, am), mm
      }), {})
    }
    var Xx = "\0";

    function Ox(mm, xm, Qm) {
      var am, Xm, Om, nm, gm, Ym;
      if (!(mm && xm && Qm && "edge" === xm.dummy && "edge" === Qm.dummy && xm.edgeObj && Qm.edgeObj && mm[xm.edgeObj.v] && mm[Qm.edgeObj.v] && mm[xm.edgeObj.w] && mm[Qm.edgeObj.w])) return 0;
      let cm = !0;
      xm.edgeObj.w === Qm.edgeObj.w && (cm = !1);
      let Km = cm ? null != (Xm = null == (am = mm[xm.edgeObj.v]) ? void 0 : am.rank) ? Xm : NaN : null != (nm = null == (Om = mm[xm.edgeObj.w]) ? void 0 : Om.rank) ? nm : NaN,
        ym = Object.entries(mm).find((mm => {
          var Qm, am;
          return (null == (Qm = mm[1].edgeObj) ? void 0 : Qm.v) === xm.edgeObj.v && (null == (am = mm[1].edgeObj) ? void 0 : am.w) === xm.edgeObj.w && mm[1].rank === Km
        })),
        em = Object.entries(mm).find((mm => {
          var xm, am;
          return (null == (xm = mm[1].edgeObj) ? void 0 : xm.v) === Qm.edgeObj.v && (null == (am = mm[1].edgeObj) ? void 0 : am.w) === Qm.edgeObj.w && mm[1].rank === Km
        }));
      if (!ym || !em) return 0;
      let Fm = null != (gm = ym[1].order) ? gm : NaN,
        bm = null != (Ym = em[1].order) ? Ym : NaN;
      return isNaN(Fm - bm) ? 0 : Fm - bm
    }
    var nx = "3.1.1";

    function gx(mm) {
      mm._prev._next = mm._next, mm._next._prev = mm._prev, delete mm._next, delete mm._prev
    }

    function Yx(mm, xm) {
      if ("_next" !== mm && "_prev" !== mm) return xm
    }
    var vx = class {
        constructor() {
          Xm(this, "_sentinel");
          let mm = {};
          mm._next = mm._prev = mm, this._sentinel = mm
        }
        dequeue() {
          let mm = this._sentinel,
            xm = mm._prev;
          if (xm !== mm) return gx(xm), xm
        }
        enqueue(mm) {
          let xm = this._sentinel;
          mm._prev && mm._next && gx(mm), mm._next = xm._next, xm._next._prev = mm, xm._next = mm, mm._prev = xm
        }
        toString() {
          let mm = [],
            xm = this._sentinel,
            Qm = xm._prev;
          for (; Qm !== xm;) mm.push(JSON.stringify(Qm, Yx)), Qm = Qm._prev;
          return "[" + mm.join(", ") + "]"
        }
      },
      cx = () => 1;

    function Kx(mm, xm) {
      if (mm.nodeCount() <= 1) return [];
      let Qm = function(mm, xm) {
        let Qm = new pm,
          am = 0,
          Xm = 0;
        mm.nodes().forEach((mm => {
          Qm.setNode(mm, {
            v: mm,
            in: 0,
            out: 0
          })
        })), mm.edges().forEach((mm => {
          let Om = Qm.edge(mm.v, mm.w) || 0,
            nm = xm(mm),
            gm = Om + nm;
          Qm.setEdge(mm.v, mm.w, gm);
          let Ym = Qm.node(mm.v),
            cm = Qm.node(mm.w);
          Xm = Math.max(Xm, Ym.out += nm), am = Math.max(am, cm.in += nm)
        }));
        let Om = function(mm) {
            let xm = [];
            for (let Qm = 0; Qm < mm; Qm++) xm.push(Qm);
            return xm
          }(Xm + am + 3).map((() => new vx)),
          nm = am + 1;
        return Qm.nodes().forEach((mm => {
          ex(Om, nm, Qm.node(mm))
        })), {
          graph: Qm,
          buckets: Om,
          zeroIdx: nm
        }
      }(mm, xm || cx);
      return function(mm, xm, Qm) {
        var am;
        let Xm, Om = [],
          nm = xm[xm.length - 1],
          gm = xm[0];
        for (; mm.nodeCount();) {
          for (; Xm = gm.dequeue();) yx(mm, xm, Qm, Xm);
          for (; Xm = nm.dequeue();) yx(mm, xm, Qm, Xm);
          if (mm.nodeCount())
            for (let nm = xm.length - 2; nm > 0; --nm)
              if (Xm = null == (am = xm[nm]) ? void 0 : am.dequeue(), Xm) {
                Om = Om.concat(yx(mm, xm, Qm, Xm, !0) || []);
                break
              }
        }
        return Om
      }(Qm.graph, Qm.buckets, Qm.zeroIdx).flatMap((xm => mm.outEdges(xm.v, xm.w) || []))
    }

    function yx(mm, xm, Qm, am, Xm) {
      let Om = [],
        nm = Xm ? Om : void 0;
      return (mm.inEdges(am.v) || []).forEach((am => {
        let nm = mm.edge(am),
          gm = mm.node(am.v);
        Xm && Om.push({
          v: am.v,
          w: am.w
        }), gm.out -= nm, ex(xm, Qm, gm)
      })), (mm.outEdges(am.v) || []).forEach((am => {
        let Xm = mm.edge(am),
          Om = am.w,
          nm = mm.node(Om);
        nm.in -= Xm, ex(xm, Qm, nm)
      })), mm.removeNode(am.v), nm
    }

    function ex(mm, xm, Qm) {
      var am, Xm, Om;
      Qm.out ? Qm.in ? null == (Om = mm[Qm.out - Qm.in + xm]) || Om.enqueue(Qm) : null == (Xm = mm[mm.length - 1]) || Xm.enqueue(Qm) : null == (am = mm[0]) || am.enqueue(Qm)
    }

    function Fx(mm, xm) {
      var Qm;
      ("greedy" === mm.graph().acyclicer ? Kx(mm, (Qm = mm, mm => Qm.edge(mm).weight)) : function(mm, xm) {
        let Qm = [],
          am = {},
          Xm = {};

        function Om(xm) {
          Object.hasOwn(Xm, xm) || (Xm[xm] = !0, am[xm] = !0, mm.outEdges(xm).forEach((mm => {
            Object.hasOwn(am, mm.w) ? Qm.push(mm) : Om(mm.w)
          })), delete am[xm])
        }

        function nm(Om) {
          var gm;
          Object.hasOwn(Xm, Om) || (Xm[Om] = !0, am[Om] = !0, null == (gm = mm.outEdges(Om)) || gm.forEach((Xm => {
            var gm, Ym;
            Object.hasOwn(am, Xm.w) || (null == (gm = xm.node(Om)) ? void 0 : gm.rank) > (null == (Ym = xm.node(Xm.w)) ? void 0 : Ym.rank) && function(mm, xm, Qm) {
              let am = new Set;

              function Xm(xm) {
                var Om;
                if (mm.sources().includes(xm)) return !0;
                am.add(xm);
                for (let nm of null != (Om = mm.inEdges(xm)) ? Om : [])
                  if ((nm.v !== Qm.v || nm.w !== Qm.w) && !am.has(nm.v) && Xm(nm.v)) return !0;
                return !1
              }
              return Xm(xm)
            }(mm, Xm.w, Xm) ? Qm.push(Xm) : nm(Xm.w)
          })), delete am[Om])
        }
        let gm = Om;
        return xm && "function" == typeof xm.node && (gm = nm), mm.sources().forEach(gm), mm.nodes().forEach(gm), Qm
      }(mm, null != xm ? xm : null)).forEach((xm => {
        let Qm = mm.edge(xm);
        mm.removeEdge(xm), Qm.forwardName = xm.name, Qm.reversed = !0, mm.setEdge(xm.w, xm.v, Qm, mx("rev"))
      }))
    }

    function bx(mm) {
      mm.graph().dummyChains = [], mm.edges().forEach((xm => function(mm, xm) {
        let Qm, am, Xm, Om = xm.v,
          nm = mm.node(Om).rank,
          gm = xm.w,
          Ym = mm.node(gm).rank,
          cm = xm.name,
          Km = mm.edge(xm),
          ym = Km.labelRank;
        if (Ym === nm + 1) return;
        for (mm.removeEdge(xm), Xm = 0, ++nm; nm < Ym; ++Xm, ++nm) Km.points = [], am = {
          width: 0,
          height: 0,
          edgeLabel: Km,
          edgeObj: xm,
          rank: nm
        }, Qm = lm(mm, "edge", am, "_d"), nm === ym && (am.width = Km.width, am.height = Km.height, am.dummy = "edge-label", am.labelpos = Km.labelpos), mm.setEdge(Om, Qm, {
          weight: Km.weight
        }, cm), 0 === Xm && mm.graph().dummyChains.push(Qm), Om = Qm;
        mm.setEdge(Om, gm, {
          weight: Km.weight
        }, cm)
      }(mm, xm)))
    }

    function Vx(mm) {
      let xm = {};
      mm.sources().forEach((function Qm(am) {
        let Xm = mm.node(am);
        if (Object.hasOwn(xm, am)) return Xm.rank;
        xm[am] = !0;
        let Om = mm.outEdges(am),
          nm = Om ? Om.map((xm => null == xm ? Number.POSITIVE_INFINITY : Qm(xm.w) - mm.edge(xm).minlen)) : [],
          gm = zm(Math.min, nm);
        return gm === Number.POSITIVE_INFINITY && (gm = 0), Xm.rank = gm
      }))
    }

    function Dx(mm, xm) {
      return mm.node(xm.w).rank - mm.node(xm.v).rank - mm.edge(xm).minlen
    }
    var ux = function(mm) {
      let xm = new pm({
          directed: !1
        }),
        Qm = mm.nodes();
      if (0 === Qm.length) throw new Error("Graph must have at least one node");
      let am, Xm, Om = Qm[0],
        nm = mm.nodeCount();
      for (xm.setNode(Om, {}); Px(xm, mm) < nm && (am = tx(xm, mm), am);) Xm = xm.hasNode(am.v) ? Dx(mm, am) : -Dx(mm, am), Jx(xm, mm, Xm);
      return xm
    };

    function Px(mm, xm) {
      return mm.nodes().forEach((function Qm(am) {
        let Xm = xm.nodeEdges(am);
        Xm && Xm.forEach((Xm => {
          let Om = Xm.v,
            nm = am === Om ? Xm.w : Om;
          !mm.hasNode(nm) && !Dx(xm, Xm) && (mm.setNode(nm, {}), mm.setEdge(am, nm, {}), Qm(nm))
        }))
      })), mm.nodeCount()
    }

    function tx(mm, xm) {
      return xm.edges().reduce(((Qm, am) => {
        let Xm = Number.POSITIVE_INFINITY;
        return mm.hasNode(am.v) !== mm.hasNode(am.w) && (Xm = Dx(xm, am)), Xm < Qm[0] ? [Xm, am] : Qm
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function Jx(mm, xm, Qm) {
      mm.nodes().forEach((mm => xm.node(mm).rank += Qm))
    }
    var {
      preorder: Ax,
      postorder: Zx
    } = um, kx = ox;

    function ox(mm) {
      mm = function(mm) {
        let xm = (new pm).setGraph(mm.graph());
        return mm.nodes().forEach((Qm => xm.setNode(Qm, mm.node(Qm)))), mm.edges().forEach((Qm => {
          let am = xm.edge(Qm.v, Qm.w) || {
              weight: 0,
              minlen: 1
            },
            Xm = mm.edge(Qm);
          xm.setEdge(Qm.v, Qm.w, {
            weight: am.weight + Xm.weight,
            minlen: Math.max(am.minlen, Xm.minlen)
          })
        })), xm
      }(mm), Vx(mm);
      let xm, Qm, am = ux(mm);
      for (rx(am), Sx(am, mm); xm = sx(am);) Qm = Gx(am, mm, xm), fx(am, mm, xm, Qm)
    }

    function Sx(mm, xm) {
      let Qm = Zx(mm, mm.nodes());
      Qm = Qm.slice(0, Qm.length - 1), Qm.forEach((Qm => function(mm, xm, Qm) {
        let am = mm.node(Qm).parent,
          Xm = mm.edge(Qm, am);
        Xm.cutvalue = Tx(mm, xm, Qm)
      }(mm, xm, Qm)))
    }

    function Tx(mm, xm, Qm) {
      let am = mm.node(Qm).parent,
        Xm = !0,
        Om = xm.edge(Qm, am),
        nm = 0;
      Om || (Xm = !1, Om = xm.edge(am, Qm)), nm = Om.weight;
      let gm = xm.nodeEdges(Qm);
      return gm && gm.forEach((Om => {
        let gm = Om.v === Qm,
          Ym = gm ? Om.w : Om.v;
        if (Ym !== am) {
          let am = gm === Xm,
            cm = xm.edge(Om).weight;
          if (nm += am ? cm : -cm, function(mm, xm, Qm) {
              return mm.hasEdge(xm, Qm)
            }(mm, Qm, Ym)) {
            let xm = mm.edge(Qm, Ym).cutvalue;
            nm += am ? -xm : xm
          }
        }
      })), nm
    }

    function rx(mm, xm) {
      arguments.length < 2 && (xm = mm.nodes()[0]), dx(mm, {}, 1, xm)
    }

    function dx(mm, xm, Qm, am, Xm) {
      let Om = Qm,
        nm = mm.node(am);
      xm[am] = !0;
      let gm = mm.neighbors(am);
      return gm && gm.forEach((Xm => {
        Object.hasOwn(xm, Xm) || (Qm = dx(mm, xm, Qm, Xm, am))
      })), nm.low = Om, nm.lim = Qm++, Xm ? nm.parent = Xm : delete nm.parent, Qm
    }

    function sx(mm) {
      return mm.edges().find((xm => mm.edge(xm).cutvalue < 0))
    }

    function Gx(mm, xm, Qm) {
      let am = Qm.v,
        Xm = Qm.w;
      xm.hasEdge(am, Xm) || (am = Qm.w, Xm = Qm.v);
      let Om = mm.node(am),
        nm = mm.node(Xm),
        gm = Om,
        Ym = !1;
      return Om.lim > nm.lim && (gm = nm, Ym = !0), xm.edges().filter((xm => Ym === hx(mm, mm.node(xm.v), gm) && Ym !== hx(mm, mm.node(xm.w), gm))).reduce(((mm, Qm) => Dx(xm, Qm) < Dx(xm, mm) ? Qm : mm))
    }

    function fx(mm, xm, Qm, am) {
      let Xm = Qm.v,
        Om = Qm.w;
      mm.removeEdge(Xm, Om), mm.setEdge(am.v, am.w, {}), rx(mm), Sx(mm, xm),
        function(mm, xm) {
          let Qm = mm.nodes().find((xm => !mm.node(xm).parent));
          if (!Qm) return;
          let am = Ax(mm, [Qm]);
          am = am.slice(1), am.forEach((Qm => {
            let am = mm.node(Qm).parent,
              Xm = xm.edge(Qm, am),
              Om = !1;
            Xm || (Xm = xm.edge(am, Qm), Om = !0), xm.node(Qm).rank = xm.node(am).rank + (Om ? Xm.minlen : -Xm.minlen)
          }))
        }(mm, xm)
    }

    function hx(mm, xm, Qm) {
      return Qm.low <= xm.lim && xm.lim <= Qm.lim
    }
    ox.initLowLimValues = rx, ox.initCutValues = Sx, ox.calcCutValue = Tx, ox.leaveEdge = sx, ox.enterEdge = Gx, ox.exchangeEdges = fx;
    var Ux = function(mm) {
      let xm = mm.graph().ranker;
      if ("function" == typeof xm) return xm(mm);
      switch (xm) {
        case "network-simplex":
        default:
          wx(mm);
          break;
        case "tight-tree":
          ! function(mm) {
            Vx(mm), ux(mm)
          }(mm);
          break;
        case "longest-path":
          Nx(mm);
        case "none":
      }
    };
    var Nx = Vx;

    function wx(mm) {
      kx(mm)
    }
    var Ix = function(mm) {
      let xm = function(mm) {
          let xm = {},
            Qm = 0;

          function am(Xm) {
            let Om = Qm;
            mm.children(Xm).forEach(am), xm[Xm] = {
              low: Om,
              lim: Qm++
            }
          }
          return mm.children(Xx).forEach(am), xm
        }(mm),
        Qm = mm.graph();
      if (!Array.isArray(Qm.dummyChains)) return;
      Qm.dummyChains.forEach((Qm => {
        let am = mm.node(Qm),
          Xm = am.edgeObj,
          Om = function(mm, xm, Qm, am) {
            let Xm, Om = [],
              nm = [],
              gm = Math.min(xm[Qm].low, xm[am].low),
              Ym = Math.max(xm[Qm].lim, xm[am].lim);
            Xm = Qm;
            do {
              Xm = mm.parent(Xm), Om.push(Xm)
            } while (Xm && (xm[Xm].low > gm || Ym > xm[Xm].lim));
            let cm = Xm,
              Km = am;
            for (;
              (Km = mm.parent(Km)) !== cm;) nm.push(Km);
            return {
              path: Om.concat(nm.reverse()),
              lca: cm
            }
          }(mm, xm, Xm.v, Xm.w),
          nm = Om.path,
          gm = Om.lca,
          Ym = 0,
          cm = nm[Ym],
          Km = !0;
        for (; Qm !== Xm.w;) {
          if (am = mm.node(Qm), Km) {
            for (;
              (cm = nm[Ym]) !== gm && mm.node(cm).maxRank < am.rank;) Ym++;
            cm === gm && (Km = !1)
          }
          if (!Km) {
            for (; Ym < nm.length - 1 && mm.node(nm[Ym + 1]).minRank <= am.rank;) Ym++;
            cm = nm[Ym]
          }
          void 0 !== cm && mm.setParent(Qm, cm), Qm = mm.successors(Qm)[0]
        }
      }))
    };

    function Ex(mm) {
      let xm = lm(mm, "root", {}, "_root"),
        Qm = function(mm) {
          let xm = {};

          function Qm(am, Xm) {
            let Om = mm.children(am);
            Om && Om.length && Om.forEach((mm => Qm(mm, Xm + 1))), xm[am] = Xm
          }
          return mm.children(Xx).forEach((mm => Qm(mm, 1))), xm
        }(mm),
        am = Object.values(Qm),
        Xm = zm(Math.max, am) - 1,
        Om = 2 * Xm + 1;
      mm.graph().nestingRoot = xm, mm.edges().forEach((xm => mm.edge(xm).minlen *= Om));
      let nm = function(mm) {
        return mm.edges().reduce(((xm, Qm) => xm + mm.edge(Qm).weight), 0)
      }(mm) + 1;
      mm.children(Xx).forEach((am => {
        Bx(mm, xm, Om, nm, Xm, Qm, am)
      })), mm.graph().nodeRankFactor = Om
    }

    function Bx(mm, xm, Qm, am, Xm, Om, nm) {
      var gm;
      let Ym = mm.children(nm);
      if (!Ym.length) return void(nm !== xm && mm.setEdge(xm, nm, {
        weight: 0,
        minlen: Qm
      }));
      let cm = jm(mm, "_bt"),
        Km = jm(mm, "_bb"),
        ym = mm.node(nm);
      mm.setParent(cm, nm), ym.borderTop = cm, mm.setParent(Km, nm), ym.borderBottom = Km, Ym.forEach((gm => {
        var Ym;
        Bx(mm, xm, Qm, am, Xm, Om, gm);
        let ym = mm.node(gm),
          em = ym.borderTop ? ym.borderTop : gm,
          Fm = ym.borderBottom ? ym.borderBottom : gm,
          bm = ym.borderTop ? am : 2 * am,
          Vm = em !== Fm ? 1 : Xm - (null != (Ym = Om[nm]) ? Ym : 0) + 1;
        mm.setEdge(cm, em, {
          weight: bm,
          minlen: Vm,
          nestingEdge: !0
        }), mm.setEdge(Fm, Km, {
          weight: bm,
          minlen: Vm,
          nestingEdge: !0
        })
      })), mm.parent(nm) || mm.setEdge(xm, cm, {
        weight: 0,
        minlen: Xm + (null != (gm = Om[nm]) ? gm : 0)
      })
    }
    var px = function(mm) {
      mm.children(Xx).forEach((function xm(Qm) {
        let am = mm.children(Qm),
          Xm = mm.node(Qm);
        if (am.length && am.forEach(xm), Xm && Object.hasOwn(Xm, "minRank")) {
          Xm.borderLeft = [], Xm.borderRight = [];
          for (let xm = Xm.minRank, am = Xm.maxRank + 1; xm < am; ++xm) lx(mm, "borderLeft", "_bl", Qm, Xm, xm), lx(mm, "borderRight", "_br", Qm, Xm, xm)
        }
      }))
    };

    function lx(mm, xm, Qm, am, Xm, Om) {
      let nm = {
          width: 0,
          height: 0,
          rank: Om,
          borderType: xm
        },
        gm = Xm[xm][Om - 1],
        Ym = lm(mm, "border", nm, Qm);
      Xm[xm][Om] = Ym, mm.setParent(Ym, am), gm && mm.setEdge(gm, Ym, {
        weight: 1
      })
    }

    function Mx(mm) {
      var xm;
      let Qm = null == (xm = mm.graph().rankdir) ? void 0 : xm.toLowerCase();
      ("bt" === Qm || "rl" === Qm) && function(mm) {
        mm.nodes().forEach((xm => jx(mm.node(xm)))), mm.edges().forEach((xm => {
          var Qm;
          let am = mm.edge(xm);
          null == (Qm = am.points) || Qm.forEach(jx), Object.hasOwn(am, "y") && jx(am)
        }))
      }(mm), ("lr" === Qm || "rl" === Qm) && (function(mm) {
        mm.nodes().forEach((xm => qx(mm.node(xm)))), mm.edges().forEach((xm => {
          var Qm;
          let am = mm.edge(xm);
          null == (Qm = am.points) || Qm.forEach(qx), Object.hasOwn(am, "x") && qx(am)
        }))
      }(mm), ix(mm))
    }

    function ix(mm) {
      mm.nodes().forEach((xm => Wx(mm.node(xm)))), mm.edges().forEach((xm => Wx(mm.edge(xm))))
    }

    function Wx(mm) {
      let xm = mm.width;
      mm.width = mm.height, mm.height = xm
    }

    function jx(mm) {
      mm.y = -mm.y
    }

    function qx(mm) {
      let xm = mm.x;
      mm.x = mm.y, mm.y = xm
    }

    function zx(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Qm = {},
        am = mm.nodes().filter((xm => !mm.children(xm).length)),
        Xm = am.map((xm => mm.node(xm).rank)),
        Om = xx(zm(Math.max, Xm) + 1).map((() => []));
      return am.sort(((xm, Qm) => mm.node(xm).rank - mm.node(Qm).rank)).forEach((function am(Xm) {
        if (Qm[Xm]) return;
        Qm[Xm] = !0;
        let nm = mm.node(Xm);
        Om[nm.rank].push(Xm);
        let gm = mm.successors(Xm);
        gm && [...gm].sort(((Qm, am) => function(Qm, am) {
          let Xm = mm.node(Qm),
            Om = mm.node(am);
          return Ox(xm, Xm, Om)
        }(Qm, am))).forEach(am)
      })), Om
    }

    function Lx(mm, xm) {
      let Qm = 0;
      for (let am = 1; am < xm.length; ++am) Qm += Cx(mm, xm[am - 1], xm[am]);
      return Qm
    }

    function Cx(mm, xm, Qm) {
      let am = function(mm, xm) {
          return mm.reduce(((mm, Qm, am) => (mm[Qm] = xm[am], mm)), {})
        }(Qm, Qm.map(((mm, xm) => xm))),
        Xm = xm.flatMap((xm => {
          let Qm = mm.outEdges(xm);
          return Qm ? Qm.map((xm => ({
            pos: am[xm.w],
            weight: mm.edge(xm).weight
          }))).sort(((mm, xm) => mm.pos - xm.pos)) : []
        })),
        Om = 1;
      for (; Om < Qm.length;) Om <<= 1;
      let nm = 2 * Om - 1;
      Om -= 1;
      let gm = new Array(nm).fill(0),
        Ym = 0;
      return Xm.forEach((mm => {
        let xm = mm.pos + Om;
        gm[xm] += mm.weight;
        let Qm = 0;
        for (; xm > 0;) xm % 2 && (Qm += gm[xm + 1]), xm = xm - 1 >> 1, gm[xm] += mm.weight;
        Ym += mm.weight * Qm
      })), Ym
    }

    function Rx(mm, xm) {
      let Qm = {};
      return mm.forEach(((mm, xm) => {
          let am = {
            indegree: 0,
            in: [],
            out: [],
            vs: [mm.v],
            i: xm
          };
          void 0 !== mm.barycenter && (am.barycenter = mm.barycenter, am.weight = mm.weight), Qm[mm.v] = am
        })), xm.edges().forEach((mm => {
          let xm = Qm[mm.v],
            am = Qm[mm.w];
          void 0 !== xm && void 0 !== am && (am.indegree++, xm.out.push(am))
        })),
        function(mm) {
          let xm = [];

          function Qm(mm) {
            return xm => {
              xm.merged || (void 0 === xm.barycenter || void 0 === mm.barycenter || xm.barycenter >= mm.barycenter) && function(mm, xm) {
                let Qm = 0,
                  am = 0;
                mm.weight && (Qm += mm.barycenter * mm.weight, am += mm.weight), xm.weight && (Qm += xm.barycenter * xm.weight, am += xm.weight), mm.vs = xm.vs.concat(mm.vs), mm.barycenter = Qm / am, mm.weight = am, mm.i = Math.min(xm.i, mm.i), xm.merged = !0
              }(mm, xm)
            }
          }

          function am(xm) {
            return Qm => {
              Qm.in.push(xm), 0 === --Qm.indegree && mm.push(Qm)
            }
          }
          for (; mm.length;) {
            let Xm = mm.pop();
            xm.push(Xm), Xm.in.reverse().forEach(Qm(Xm)), Xm.out.forEach(am(Xm))
          }
          return xm.filter((mm => !mm.merged)).map((mm => Qx(mm, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(Qm).filter((mm => !mm.indegree)))
    }

    function Hx(mm, xm, Qm, am, Xm) {
      let Om = {},
        nm = null,
        gm = null,
        Ym = Xm;
      "boolean" == typeof xm ? (Ym = xm, Om = {}) : xm && (Om = xm, nm = null != Qm ? Qm : null, gm = null != am ? am : null);
      let cm = function(mm, xm) {
          let Qm = {
            lhs: [],
            rhs: []
          };
          return mm.forEach((mm => {
            xm(mm) ? Qm.lhs.push(mm) : Qm.rhs.push(mm)
          })), Qm
        }(mm, (mm => Object.hasOwn(mm, "barycenter"))),
        Km = cm.lhs,
        ym = cm.rhs.sort(((mm, xm) => xm.i - mm.i)),
        em = [],
        Fm = 0,
        bm = 0,
        Vm = 0;
      Km.sort(function(mm, xm, Qm) {
        return (am, Xm) => {
          if (am.barycenter < Xm.barycenter) return -1;
          if (am.barycenter > Xm.barycenter) return 1;
          if (mm && ("string" == typeof am.vs[0] || "string" == typeof Xm.vs[0])) {
            let Qm = mm.node(am.vs[0]),
              Om = mm.node(Xm.vs[0]),
              nm = Ox(xm, Qm, Om);
            if (0 !== nm) return nm
          }
          return Qm ? Xm.i - am.i : am.i - Xm.i
        }
      }(gm, nm, !!Ym));
      for (let [um, Pm] of Object.entries(Om)) {
        let mm = Km.findIndex((mm => mm.vs[0] === um));
        Km.splice(mm + 1, 0, Pm)
      }
      Vm = mQ(em, ym, Vm), Km.forEach((mm => {
        Vm += mm.vs.length, em.push(mm.vs), Fm += mm.barycenter * mm.weight, bm += mm.weight, Vm = mQ(em, ym, Vm)
      }));
      let Dm = {
        vs: em.flat(1)
      };
      return bm && (Dm.barycenter = Fm / bm, Dm.weight = bm), Dm
    }

    function mQ(mm, xm, Qm) {
      let am;
      for (; xm.length && (am = xm[xm.length - 1]).i <= Qm;) xm.pop(), mm.push(am.vs), Qm++;
      return Qm
    }

    function xQ(mm, xm, Qm, am, Xm) {
      var Om, nm, gm, Ym, cm, Km, ym, em, Fm, bm, Vm;
      let Dm = null,
        um = Xm;
      "boolean" == typeof am ? (um = am, Dm = null) : void 0 !== am && (Dm = am);
      let Pm = mm.children(xm),
        tm = mm.node(xm),
        Jm = tm ? tm.borderLeft : void 0,
        Am = tm ? tm.borderRight : void 0,
        Zm = {};
      Jm && (Pm = Pm.filter((mm => mm !== Jm && mm !== Am)));
      let km = function(mm) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((xm => {
          let Qm = mm.inEdges(xm);
          if (!Qm || !Qm.length) return {
            v: xm
          };
          {
            let am = Qm.reduce(((xm, Qm) => {
              let am = mm.edge(Qm),
                Xm = mm.node(Qm.v);
              return {
                sum: xm.sum + am.weight * Xm.order,
                weight: xm.weight + am.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: xm,
              barycenter: am.sum / am.weight,
              weight: am.weight
            }
          }
        }))
      }(mm, Pm);
      km.forEach((xm => {
        if (mm.children(xm.v).length) {
          let {
            result: am
          } = xQ(mm, xm.v, Qm, Dm, um);
          Zm[xm.v] = am, Object.hasOwn(am, "barycenter") && function(mm, xm) {
            void 0 !== mm.barycenter ? (mm.barycenter = (mm.barycenter * mm.weight + xm.barycenter * xm.weight) / (mm.weight + xm.weight), mm.weight += xm.weight) : (mm.barycenter = xm.barycenter, mm.weight = xm.weight)
          }(xm, am)
        }
      }));
      let om = Rx(km, Qm);
      ! function(mm, xm) {
        mm.forEach((mm => {
          mm.vs = mm.vs.flatMap((mm => xm[mm] ? xm[mm].vs : mm))
        }))
      }(om, Zm);
      let Sm = {},
        Tm = !1;
      for (let dm = 0; dm < om.length; dm++)
        for (let xm = dm + 1; xm < om.length; xm++)
          if (om[dm] && om[xm] && null != (Om = om[dm]) && Om.barycenter && null != (nm = om[xm]) && nm.barycenter && (null == (gm = om[dm]) ? void 0 : gm.barycenter) === om[xm].barycenter) {
            let Qm = null != (cm = null == (Ym = om[dm]) ? void 0 : Ym.vs[0]) ? cm : "",
              am = null != (ym = null == (Km = om[xm]) ? void 0 : Km.vs[0]) ? ym : "",
              Xm = mm.node(Qm),
              Om = mm.node(am);
            if ("edge" === Xm.dummy && "edge" === Om.dummy && (null == (em = Xm.edgeObj) ? void 0 : em.v) === (null == (Fm = Om.edgeObj) ? void 0 : Fm.v) && (null == (bm = Xm.edgeObj) ? void 0 : bm.w) === (null == (Vm = Om.edgeObj) ? void 0 : Vm.w)) {
              if (Xm.edgeLabel.reversed) {
                Sm[am] = om[dm], om.splice(dm, 1), dm--;
                break
              }
              Sm[Qm] = om[xm], om.splice(xm, 1), xm--
            } else Tm = !0
          } let rm = Hx(om, Sm, Dm, mm, um);
      if (Jm && Am) {
        rm.vs = [Jm, rm.vs, Am].flat(1);
        let xm = mm.predecessors(Jm);
        if (xm && xm.length) {
          let Qm = mm.node(xm[0]),
            am = mm.predecessors(Am),
            Xm = mm.node(am[0]);
          Object.hasOwn(rm, "barycenter") || (rm.barycenter = 0, rm.weight = 0), rm.barycenter = (rm.barycenter * rm.weight + Qm.order + Xm.order) / (rm.weight + 2), rm.weight += 2
        }
      }
      return Object.defineProperty(rm, "result", {
        value: rm,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(rm, "usedBias", {
        value: Tm,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), rm
    }

    function QQ(mm, xm, Qm, am) {
      am || (am = mm.nodes());
      let Xm = function(mm) {
          let xm;
          for (; mm.hasNode(xm = mx("_root")););
          return xm
        }(mm),
        Om = new pm({
          compound: !0
        }).setGraph({
          root: Xm
        }).setDefaultNodeLabel((xm => mm.node(xm)));
      return am.forEach((am => {
        let nm = mm.node(am),
          gm = mm.parent(am);
        if (nm.rank === xm || nm.minRank <= xm && xm <= nm.maxRank) {
          Om.setNode(am), Om.setParent(am, gm || Xm);
          let Ym = mm[Qm](am);
          Ym && Ym.forEach((xm => {
            let Qm = xm.v === am ? xm.w : xm.v,
              Xm = Om.edge(Qm, am),
              nm = void 0 !== Xm ? Xm.weight : 0;
            Om.setEdge(Qm, am, {
              weight: mm.edge(xm).weight + nm
            })
          })), Object.hasOwn(nm, "minRank") && Om.setNode(am, {
            borderLeft: nm.borderLeft[xm],
            borderRight: nm.borderRight[xm]
          })
        }
      })), Om
    }

    function aQ(mm) {
      let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof xm.customOrder) return void xm.customOrder(mm, aQ);
      let am = Lm(mm),
        Xm = XQ(mm, xx(1, am + 1), "inEdges"),
        Om = XQ(mm, xx(am - 1, -1, -1), "outEdges"),
        nm = zx(mm, Qm);
      if (nQ(mm, nm), xm.disableOptimalOrderHeuristic) return;
      let gm, Ym = Number.POSITIVE_INFINITY,
        cm = xm.constraints || [];
      for (let Km = 0, ym = 0; ym < 4; ++Km, ++ym) {
        OQ(Km % 2 ? Xm : Om, Km % 4 >= 2, cm, Qm), nm = Wm(mm);
        let xm = Lx(mm, nm);
        xm < Ym ? (ym = 0, gm = Object.assign({}, nm), Ym = xm) : xm === Ym && (gm = structuredClone(nm))
      }
      nQ(mm, gm)
    }

    function XQ(mm, xm, Qm) {
      let am = new Map,
        Xm = (mm, xm) => {
          am.has(mm) || am.set(mm, []), am.get(mm).push(xm)
        };
      for (let Om of mm.nodes()) {
        let xm = mm.node(Om);
        if ("number" == typeof xm.rank && Xm(xm.rank, Om), "number" == typeof xm.minRank && "number" == typeof xm.maxRank)
          for (let mm = xm.minRank; mm <= xm.maxRank; mm++) mm !== xm.rank && Xm(mm, Om)
      }
      return xm.map((function(xm) {
        return QQ(mm, xm, Qm, am.get(xm) || [])
      }))
    }

    function OQ(mm, xm, Qm, am) {
      let Xm = !0,
        Om = new pm;
      mm.forEach((function(mm) {
        Qm.forEach((mm => Om.setEdge(mm.left, mm.right)));
        let nm = mm.graph().root,
          {
            result: gm,
            usedBias: Ym
          } = xQ(mm, nm, Om, am, Xm);
        xm && Ym && (Xm = !Xm), gm.vs.forEach(((xm, Qm) => mm.node(xm).order = Qm)),
          function(mm, xm, Qm) {
            let am, Xm = {};
            Qm.forEach((Qm => {
              let Om, nm, gm = mm.parent(Qm);
              for (; gm;) {
                if (Om = mm.parent(gm), Om ? (nm = Xm[Om], Xm[Om] = gm) : (nm = am, am = gm), nm && nm !== gm) return void xm.setEdge(nm, gm);
                gm = Om
              }
            }))
          }(mm, Om, gm.vs)
      }))
    }

    function nQ(mm, xm) {
      Object.values(xm).forEach((xm => xm.forEach(((xm, Qm) => mm.node(xm).order = Qm))))
    }

    function gQ(mm, xm, Qm) {
      if (xm > Qm) {
        let mm = xm;
        xm = Qm, Qm = mm
      }
      let am = mm[xm];
      am || (mm[xm] = am = {}), am[Qm] = !0
    }

    function YQ(mm, xm, Qm) {
      if (xm > Qm) {
        let mm = xm;
        xm = Qm, Qm = mm
      }
      let am = mm[xm];
      return void 0 !== am && Object.hasOwn(am, Qm)
    }

    function vQ(mm, xm, Qm, am) {
      let Xm = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        Om = {},
        nm = function(mm, xm, Qm, am) {
          let Xm = new pm,
            Om = mm.graph(),
            nm = function(mm, xm, Qm) {
              return (am, Xm, Om) => {
                let nm, gm = am.node(Xm),
                  Ym = am.node(Om),
                  cm = 0;
                if (cm += gm.width / 2, Object.hasOwn(gm, "labelpos")) switch (gm.labelpos.toLowerCase()) {
                  case "l":
                    nm = -gm.width / 2;
                    break;
                  case "r":
                    nm = gm.width / 2
                }
                if (nm && (cm += Qm ? nm : -nm), nm = void 0, cm += (gm.dummy ? xm : mm) / 2, cm += (Ym.dummy ? xm : mm) / 2, cm += Ym.width / 2, Object.hasOwn(Ym, "labelpos")) switch (Ym.labelpos.toLowerCase()) {
                  case "l":
                    nm = Ym.width / 2;
                    break;
                  case "r":
                    nm = -Ym.width / 2
                }
                return nm && (cm += Qm ? nm : -nm), cm
              }
            }(Om.nodesep, Om.edgesep, am);
          return xm.forEach((xm => {
            let am;
            xm.forEach((xm => {
              let Om = Qm[xm];
              if (void 0 !== Om) {
                if (Xm.setNode(Om), void 0 !== am) {
                  let gm = Qm[am];
                  if (void 0 !== gm) {
                    let Qm = Xm.edge(gm, Om);
                    Xm.setEdge(gm, Om, Math.max(nm(mm, xm, am), Qm || 0))
                  }
                }
                am = xm
              }
            }))
          })), Xm
        }(mm, xm, Qm, Xm),
        gm = Xm ? "borderLeft" : "borderRight";

      function Ym(mm, xm) {
        let Qm = nm.nodes().slice(),
          am = {},
          Xm = Qm.pop();
        for (; Xm;) {
          if (am[Xm]) mm(Xm);
          else {
            am[Xm] = !0, Qm.push(Xm);
            for (let mm of xm(Xm)) Qm.push(mm)
          }
          Xm = Qm.pop()
        }
      }
      return Ym((function(mm) {
        let xm = nm.inEdges(mm);
        Om[mm] = xm ? xm.reduce(((mm, xm) => {
          var Qm;
          let am = null != (Qm = Om[xm.v]) ? Qm : 0,
            Xm = nm.edge(xm);
          return Math.max(mm, am + (void 0 !== Xm ? Xm : 0))
        }), 0) : 0
      }), (function(mm) {
        return nm.predecessors(mm) || []
      })), Ym((function(xm) {
        let Qm = nm.outEdges(xm),
          am = Number.POSITIVE_INFINITY;
        Qm && (am = Qm.reduce(((mm, xm) => {
          let Qm = Om[xm.w],
            am = nm.edge(xm);
          return Math.min(mm, (void 0 !== Qm ? Qm : 0) - (void 0 !== am ? am : 0))
        }), Number.POSITIVE_INFINITY));
        let Xm = mm.node(xm);
        am !== Number.POSITIVE_INFINITY && Xm.borderType !== gm && (Om[xm] = Math.max(void 0 !== Om[xm] ? Om[xm] : 0, am))
      }), (function(mm) {
        return nm.successors(mm) || []
      })), Object.keys(am).forEach((mm => {
        var xm;
        let am = Qm[mm];
        void 0 !== am && (Om[mm] = null != (xm = Om[am]) ? xm : 0)
      })), Om
    }

    function cQ(mm, xm) {
      let Qm, am = Wm(mm),
        Xm = Object.assign(function(mm, xm) {
          let Qm = {};
          return xm.length && xm.reduce((function(xm, am) {
            let Xm = 0,
              Om = 0,
              nm = xm.length,
              gm = am[am.length - 1];
            return am.forEach(((xm, Ym) => {
              let cm = function(mm, xm) {
                  if (mm.node(xm).dummy) {
                    let Qm = mm.predecessors(xm);
                    if (Qm) return Qm.find((xm => mm.node(xm).dummy))
                  }
                }(mm, xm),
                Km = cm ? mm.node(cm).order : nm;
              (cm || xm === gm) && (am.slice(Om, Ym + 1).forEach((xm => {
                let am = mm.predecessors(xm);
                am && am.forEach((am => {
                  let Om = mm.node(am),
                    nm = Om.order;
                  (nm < Xm || Km < nm) && (!Om.dummy || !mm.node(xm).dummy) && gQ(Qm, am, xm)
                }))
              })), Om = Ym + 1, Xm = Km)
            })), am
          })), Qm
        }(mm, am), function(mm, xm) {
          let Qm = {};

          function am(xm, am, Xm, Om, nm) {
            xx(am, Xm).forEach((am => {
              let Xm = xm[am];
              if (void 0 !== Xm && mm.node(Xm).dummy) {
                let xm = mm.predecessors(Xm);
                xm && xm.forEach((xm => {
                  if (void 0 === xm) return;
                  let am = mm.node(xm);
                  am.dummy && (am.order < Om || am.order > nm) && gQ(Qm, xm, Xm)
                }))
              }
            }))
          }
          return xm.length && xm.reduce((function(xm, Qm) {
            let Xm = -1,
              Om = -1,
              nm = 0;
            return Qm.forEach(((gm, Ym) => {
              if ("border" === mm.node(gm).dummy) {
                let xm = mm.predecessors(gm);
                if (xm && xm.length) {
                  let gm = xm[0];
                  if (void 0 === gm) return;
                  Om = mm.node(gm).order, am(Qm, nm, Ym, Xm, Om), nm = Ym, Xm = Om
                }
              }
              am(Qm, nm, Qm.length, Om, xm.length)
            })), Qm
          })), Qm
        }(mm, am)),
        Om = {};
      ["u", "d"].forEach((nm => {
        Qm = "u" === nm ? am : Object.values(am).reverse(), ["l", "r"].forEach((am => {
          "r" === am && (Qm = Qm.map((mm => Object.values(mm).reverse())));
          let gm = function(mm, xm, Qm, am, Xm) {
              let Om = {},
                nm = {},
                gm = {};
              return xm.forEach((mm => {
                mm.forEach(((mm, xm) => {
                  Om[mm] = mm, nm[mm] = mm, gm[mm] = xm
                }))
              })), xm.forEach((xm => {
                let Ym = -1,
                  cm = -1,
                  Km = !1,
                  ym = xm,
                  em = xm.findIndex((xm => (null == Xm ? void 0 : Xm.includes(xm)) || KQ(xm, mm, Xm)));
                em > 0 && (ym = [xm[em], ...xm.slice(0, em), ...xm.slice(em + 1)], Km = !0), ym.forEach((xm => {
                  var ym;
                  let em = am(xm);
                  if (em && em.length) {
                    null != Xm && Xm.includes(xm) && (em = em.filter((xm => KQ(xm, mm, Xm))));
                    let am = em.sort(((mm, xm) => {
                        let Qm = gm[mm],
                          am = gm[xm];
                        return (void 0 !== Qm ? Qm : 0) - (void 0 !== am ? am : 0)
                      })),
                      Fm = (am.length - 1) / 2;
                    for (let mm = Math.floor(Fm), Xm = Math.ceil(Fm); mm <= Xm; ++mm) {
                      let Xm = am[mm];
                      if (void 0 === Xm) continue;
                      let em = gm[Xm];
                      if (void 0 !== em && nm[xm] === xm && Ym < em && gm[Xm] !== cm && !YQ(Qm, xm, Xm)) {
                        let mm = Om[Xm];
                        void 0 !== mm && (nm[Xm] = xm, nm[xm] = Om[xm] = mm, Ym = em, Km && (Ym = -1, cm = null != (ym = gm[Xm]) ? ym : -1, Km = !1))
                      }
                    }
                  }
                }))
              })), {
                root: Om,
                align: nm
              }
            }(mm, Qm, Xm, (xm => ("u" === nm ? mm.predecessors(xm) : mm.successors(xm)) || []), xm),
            Ym = vQ(mm, Qm, gm.root, gm.align, "r" === am);
          "r" === am && (Ym = ax(Ym, (mm => -mm))), Om[nm + am] = Ym
        }))
      }));
      let nm = function(mm, xm) {
        return Object.values(xm).reduce(((xm, Qm) => {
          let am = Number.NEGATIVE_INFINITY,
            Xm = Number.POSITIVE_INFINITY;
          Object.entries(Qm).forEach((xm => {
            let [Qm, Om] = xm, nm = function(mm, xm) {
              return mm.node(xm).width
            }(mm, Qm) / 2;
            am = Math.max(Om + nm, am), Xm = Math.min(Om - nm, Xm)
          }));
          let Om = am - Xm;
          return Om < xm[0] && (xm = [Om, Qm]), xm
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(mm, Om);
      return function(mm, xm) {
          let Qm = Object.values(xm),
            am = zm(Math.min, Qm),
            Xm = zm(Math.max, Qm);
          ["u", "d"].forEach((Qm => {
            ["l", "r"].forEach((Om => {
              let nm = Qm + Om,
                gm = mm[nm];
              if (!gm || gm === xm) return;
              let Ym = Object.values(gm),
                cm = am - zm(Math.min, Ym);
              "l" !== Om && (cm = Xm - zm(Math.max, Ym)), cm && (mm[nm] = ax(gm, (mm => mm + cm)))
            }))
          }))
        }(Om, nm),
        function(mm) {
          let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            Qm = mm.ul;
          return Qm ? ax(Qm, ((Qm, am) => {
            var Xm, Om;
            if (xm) {
              let Qm = xm.toLowerCase(),
                Xm = mm[Qm];
              if (Xm && void 0 !== Xm[am]) return Xm[am]
            }
            let nm = Object.values(mm).map((mm => {
              let xm = mm[am];
              return void 0 !== xm ? xm : 0
            })).sort(((mm, xm) => mm - xm));
            return ((null != (Xm = nm[1]) ? Xm : 0) + (null != (Om = nm[2]) ? Om : 0)) / 2
          })) : {}
        }(Om, mm.graph().align)
    }

    function KQ(mm, xm, Qm) {
      var am;
      if (!Qm) return !1;
      let Xm = null == (am = xm.node(mm)) ? void 0 : am.edgeObj;
      if (!Xm || xm.node(mm).edgeLabel.reversed) return !1;
      let Om = Qm.indexOf(null == Xm ? void 0 : Xm.v),
        nm = Qm.indexOf(null == Xm ? void 0 : Xm.w);
      return -1 !== Om && -1 !== nm && Om === (nm + 1) % Qm.length || Om === (nm - 1) % Qm.length
    }

    function yQ(mm, xm) {
      (function(mm) {
        let xm = Wm(mm),
          Qm = mm.graph(),
          am = Qm.ranksep,
          Xm = Qm.rankalign,
          Om = 0;
        xm.forEach((xm => {
          let Qm = xm.reduce(((xm, Qm) => {
            var am;
            let Xm = null != (am = mm.node(Qm).height) ? am : 0;
            return xm > Xm ? xm : Xm
          }), 0);
          xm.forEach((xm => {
            let am = mm.node(xm);
            am.y = "top" === Xm ? Om + am.height / 2 : "bottom" === Xm ? Om + Qm - am.height / 2 : Om + Qm / 2
          })), Om += Qm + am
        }))
      })(mm = Mm(mm)), Object.entries(cQ(mm, xm)).forEach((xm => {
        let [Qm, am] = xm;
        return mm.node(Qm).x = am
      }))
    }
    var eQ = new WeakMap;

    function FQ(mm) {
      return VQ(mm, Rm, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), mm
    }

    function bQ(mm, xm, Qm) {
      let am = xm;
      for (; void 0 !== am;) {
        let xm = mm.parent(am);
        if (xm === Qm) return am;
        am = xm
      }
    }

    function VQ(mm, xm, Qm) {
      var am;
      let Xm = mm.nodes().filter((xm => mm.children(xm).length)),
        Om = {};
      Xm.forEach((am => {
        let Xm = mm.node(am);
        if (Xm && Xm.rankdir) {
          let nm = new pm({
            multigraph: !0,
            compound: !0
          });
          nm.setGraph({
            rankdir: Xm.rankdir
          });
          let gm = mm.children(am);
          gm.forEach((xm => {
            let Qm = {
              ...mm.node(xm)
            };
            nm.setNode(xm, Qm);
            let Xm = mm.parent(xm);
            Xm && Xm !== am && gm.includes(Xm) && nm.setParent(xm, Xm)
          }));
          let Ym = new Set;
          mm.edges().forEach((xm => {
            let Qm = bQ(mm, xm.v, am),
              Xm = bQ(mm, xm.w, am);
            if (Qm && Xm && Qm !== Xm) {
              let am = `${Qm}\0${Xm}`;
              Ym.has(am) || (Ym.add(am), nm.setEdge(Qm, Xm, {
                ...mm.edge(xm)
              }))
            }
          })), VQ(nm, xm, Qm);
          let cm = TQ(nm);
          DQ(cm, xm, Qm, null), uQ(nm, cm);
          let Km = 1 / 0,
            ym = 1 / 0,
            em = -1 / 0,
            Fm = -1 / 0;
          nm.nodes().forEach((mm => {
            if (mm === am) return;
            let xm = nm.node(mm);
            xm && "number" == typeof xm.x && "number" == typeof xm.y && "number" == typeof xm.width && "number" == typeof xm.height && (Km = Math.min(Km, xm.x - xm.width / 2), em = Math.max(em, xm.x + xm.width / 2), ym = Math.min(ym, xm.y - xm.height / 2), Fm = Math.max(Fm, xm.y + xm.height / 2))
          })), (!isFinite(Km) || !isFinite(ym) || !isFinite(em) || !isFinite(Fm)) && (Km = ym = 0, em = Fm = 0);
          let bm = em - Km,
            Vm = Fm - ym;
          Om[am] = {
            minX: Km,
            Ax: ym,
            maxX: em,
            Zx: Fm,
            width: bm,
            height: Vm,
            offsetX: Km,
            offsetY: ym
          }, Xm._dagreClusterSubgraph = nm
        }
      }));
      let nm = [],
        gm = new Map;
      Xm.forEach((xm => {
        let Qm = mm.node(xm);
        Qm && Qm.rankdir && Om[xm] && gm.set(xm, (mm.children(xm) || []).filter((mm => mm !== xm)))
      }));
      let Ym = new Set([...gm.values()].flat()),
        cm = new Map;
      gm.forEach(((xm, Qm) => {
        Ym.has(Qm) || cm.set(Qm, (xm => {
          let Qm = [],
            am = (mm.children(xm) || []).filter((mm => mm !== xm));
          for (; am.length > 0;) {
            let xm = am.shift();
            Qm.push(xm), (mm.children(xm) || []).filter((mm => mm !== xm)).forEach((mm => am.push(mm)))
          }
          return Qm
        })(Qm))
      }));
      let Km = new Set([...cm.values()].flat()),
        ym = mm => {
          for (let [xm, Qm] of cm)
            if (Qm.includes(mm)) return xm;
          return mm
        },
        em = [];
      mm.edges().forEach((xm => {
        (Km.has(xm.v) || Km.has(xm.w)) && em.push({
          edge: xm,
          label: mm.edge(xm)
        })
      }));
      let Fm = new Map;
      Km.forEach((xm => {
        let Qm = mm.parent(xm);
        Fm.set(xm, "string" == typeof Qm ? Qm : void 0)
      })), cm.forEach(((xm, Qm) => {
        let am = mm.node(Qm),
          Xm = [];
        xm.forEach((xm => {
          let Qm = mm.node(xm);
          Qm && (Xm.push({
            id: xm,
            node: Qm,
            parent: Fm.get(xm)
          }), mm.removeNode(xm))
        }));
        let gm = em.filter((mm => {
            let {
              edge: Qm
            } = mm;
            return xm.includes(Qm.v) || xm.includes(Qm.w)
          })),
          Ym = Om[Qm];
        am && (nm.push({
          clusterId: Qm,
          subgraph: am._dagreClusterSubgraph,
          bounds: Ym,
          children: xm,
          removedNodes: Xm,
          removedEdges: gm
        }), am.width = Ym.width, am.height = Ym.height)
      }));
      let bm = new Set;
      em.forEach((xm => {
        let {
          edge: Qm,
          label: am
        } = xm, Xm = ym(Qm.v), Om = ym(Qm.w);
        if (Xm !== Om && mm.hasNode(Xm) && mm.hasNode(Om)) {
          let xm = `${Xm}\0${Om}`;
          bm.has(xm) || (bm.add(xm), mm.setEdge(Xm, Om, {
            ...am,
            width: 0,
            height: 0
          }))
        }
      }));
      let Vm = TQ(mm),
        Dm = DQ(Vm, xm, Qm, null != (am = eQ.get(mm)) ? am : null);
      eQ.set(mm, Dm), uQ(mm, Vm), bm.forEach((xm => {
        let Qm = xm.indexOf("\0"),
          am = xm.slice(0, Qm),
          Xm = xm.slice(Qm + 1);
        mm.hasEdge(am, Xm) && mm.removeEdge(am, Xm)
      })), nm.forEach((xm => {
        let {
          clusterId: Qm,
          subgraph: am,
          bounds: Xm,
          removedNodes: Om,
          removedEdges: nm
        } = xm;
        var gm, Ym;
        let cm = mm.node(Qm),
          Km = null != (gm = null == cm ? void 0 : cm.x) ? gm : 0,
          ym = null != (Ym = null == cm ? void 0 : cm.y) ? Ym : 0,
          em = (Xm.minX + Xm.maxX) / 2,
          Fm = (Xm.Ax + Xm.Zx) / 2;
        Om.forEach((xm => {
          let {
            id: Qm,
            node: am,
            parent: Xm
          } = xm;
          mm.setNode(Qm, am), void 0 !== Xm && mm.setParent(Qm, Xm)
        })), nm.forEach((xm => {
          let {
            edge: Qm,
            label: am
          } = xm;
          mm.setEdge(Qm, am)
        })), am.nodes().forEach((xm => {
          if (xm === Qm) return;
          let Xm = am.node(xm),
            Om = mm.node(xm);
          Om && Xm && "number" == typeof Xm.x && "number" == typeof Xm.y && (Om.x = Km + (Xm.x - em), Om.y = ym + (Xm.y - Fm))
        })), delete cm._dagreClusterSubgraph
      })), Xm.forEach((xm => {
        var Qm, am;
        let Xm = mm.node(xm),
          nm = Om[xm];
        if (Xm && Xm.rankdir && Xm._dagreClusterSubgraph && nm) {
          let Om = Xm._dagreClusterSubgraph,
            gm = null != (Qm = Xm.x) ? Qm : 0,
            Ym = null != (am = Xm.y) ? am : 0,
            cm = (nm.minX + nm.maxX) / 2,
            Km = (nm.Ax + nm.Zx) / 2;
          Om.nodes().forEach((Qm => {
            if (Qm === xm) return;
            let am = Om.node(Qm),
              Xm = mm.node(Qm);
            if (Xm && am && "number" == typeof am.x && "number" == typeof am.y) {
              let mm = am.x - cm,
                xm = am.y - Km;
              Xm.x = gm + mm, Xm.y = Ym + xm
            }
          })), delete Xm._dagreClusterSubgraph
        }
      }))
    }

    function DQ(mm, xm, Qm) {
      let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var Xm, Om;
      let nm = !1 !== (null == Qm ? void 0 : Qm.useDynamic),
        gm = nm && null != (Xm = null == am ? void 0 : am.graph) ? Xm : null,
        Ym = nm && null != (Om = null == am ? void 0 : am.rawNodes) ? Om : null;
      xm("    makeSpaceForEdgeLabels", (() => function(mm) {
        let xm = mm.graph();
        xm.ranksep /= 2, mm.edges().forEach((Qm => {
          var am;
          let Xm = mm.edge(Qm);
          Xm.minlen *= 2, "c" !== (null != (am = Xm.labelpos) ? am : "r").toLowerCase() && ("TB" === xm.rankdir || "BT" === xm.rankdir ? Xm.width += Xm.labeloffset : Xm.height += Xm.labeloffset)
        }))
      }(mm))), xm("    removeSelfEdges", (() => function(mm) {
        mm.edges().forEach((xm => {
          if (xm.v === xm.w) {
            let Qm = mm.node(xm.v);
            Qm.selfEdges || (Qm.selfEdges = []), Qm.selfEdges.push({
              e: xm,
              label: mm.edge(xm)
            }), mm.removeEdge(xm)
          }
        }))
      }(mm))), xm("    acyclic", (() => Fx(mm, gm))), xm("    nestingGraph.run", (() => Ex(mm))), xm("    rank", (() => Ux(Mm(mm)))), xm("    injectEdgeLabelProxies", (() => function(mm) {
        mm.edges().forEach((xm => {
          let Qm = mm.edge(xm);
          if (Qm.width && Qm.height) {
            let Qm = mm.node(xm.v),
              am = {
                rank: (mm.node(xm.w).rank - Qm.rank) / 2 + Qm.rank,
                e: xm
              };
            lm(mm, "edge-proxy", am, "_ep")
          }
        }))
      }(mm))), xm("    removeEmptyRanks", (() => function(mm) {
        let xm = mm.nodes().map((xm => mm.node(xm).rank)).filter((mm => void 0 !== mm)),
          Qm = zm(Math.min, xm),
          am = [];
        mm.nodes().forEach((xm => {
          let Xm = mm.node(xm).rank - Qm;
          am[Xm] || (am[Xm] = []), am[Xm].push(xm)
        }));
        let Xm = 0,
          Om = mm.graph().nodeRankFactor;
        Array.from(am).forEach(((xm, Qm) => {
          void 0 === xm && Qm % Om !== 0 ? --Xm : void 0 !== xm && Xm && xm.forEach((xm => mm.node(xm).rank += Xm))
        }))
      }(mm))), xm("    nestingGraph.cleanup", (() => function(mm) {
        let xm = mm.graph();
        mm.removeNode(xm.nestingRoot), delete xm.nestingRoot, mm.edges().forEach((xm => {
          mm.edge(xm).nestingEdge && mm.removeEdge(xm)
        }))
      }(mm))), xm("    normalizeRanks", (() => function(mm) {
        let xm = mm.nodes().map((xm => {
            let Qm = mm.node(xm).rank;
            return void 0 === Qm ? Number.MAX_VALUE : Qm
          })),
          Qm = zm(Math.min, xm);
        mm.nodes().forEach((xm => {
          let am = mm.node(xm);
          Object.hasOwn(am, "rank") && (am.rank -= Qm)
        }))
      }(mm))), xm("    assignRankMinMax", (() => function(mm) {
        let xm = 0;
        mm.nodes().forEach((Qm => {
          let am = mm.node(Qm);
          am.borderTop && (am.minRank = mm.node(am.borderTop).rank, am.maxRank = mm.node(am.borderBottom).rank, xm = Math.max(xm, am.maxRank))
        })), mm.graph().maxRank = xm
      }(mm))), xm("    removeEdgeLabelProxies", (() => function(mm) {
        mm.nodes().forEach((xm => {
          let Qm = mm.node(xm);
          if ("edge-proxy" === Qm.dummy) {
            let am = Qm;
            mm.edge(am.e).labelRank = Qm.rank, mm.removeNode(xm)
          }
        }))
      }(mm))), xm("    normalize.run", (() => bx(mm))), xm("    parentDummyChains", (() => Ix(mm))), xm("    addBorderSegments", (() => px(mm))), xm("    order", (() => aQ(mm, Qm, Ym))), xm("    insertSelfEdges", (() => function(mm) {
        Wm(mm).forEach((xm => {
          let Qm = 0;
          xm.forEach(((xm, am) => {
            let Xm = mm.node(xm);
            "number" != typeof Xm.rank && (Xm.rank = 0), Xm.order = am + Qm, (Xm.selfEdges || []).forEach((xm => {
              lm(mm, "selfedge", {
                width: xm.label.width,
                height: xm.label.height,
                rank: Xm.rank,
                order: am + ++Qm,
                e: xm.e,
                edgeLabel: xm.label
              }, "_se"), (!Array.isArray(xm.label.points) || 7 !== xm.label.points.length) && (xm.label.points = [{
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
            })), delete Xm.selfEdges
          }))
        }))
      }(mm))), xm("    adjustCoordinateSystem", (() => function(mm) {
        var xm;
        let Qm = null == (xm = mm.graph().rankdir) ? void 0 : xm.toLowerCase();
        ("lr" === Qm || "rl" === Qm) && ix(mm)
      }(mm))), xm("    position", (() => yQ(mm, Qm.corePath))), xm("    positionSelfEdges", (() => function(mm) {
        mm.nodes().forEach((xm => {
          let Qm = mm.node(xm),
            am = mm => "number" == typeof mm && isFinite(mm);
          if ("selfedge" === Qm.dummy) {
            let Xm = Qm,
              Om = mm.node(Xm.e.v),
              nm = am(null == Om ? void 0 : Om.x) ? Om.x : 0,
              gm = am(null == Om ? void 0 : Om.y) ? Om.y : 0,
              Ym = am(null == Om ? void 0 : Om.width) ? Om.width : 0,
              cm = am(null == Om ? void 0 : Om.height) ? Om.height : 0,
              Km = am(Qm.x) ? Qm.x : nm,
              ym = am(Qm.y) ? Qm.y : gm,
              em = Ym / 2,
              Fm = cm / 2;
            Xm.edgeLabel.points = [{
              x: Km + em,
              y: ym - Fm
            }, {
              x: Km + em,
              y: ym - Fm
            }, {
              x: Km,
              y: ym
            }, {
              x: Km - em,
              y: ym + Fm
            }, {
              x: Km - em,
              y: ym + Fm
            }, {
              x: Km,
              y: ym
            }, {
              x: Km,
              y: ym
            }], Xm.edgeLabel.x = Km, Xm.edgeLabel.y = ym, mm.setEdge(Xm.e, Xm.edgeLabel), mm.removeNode(xm)
          } else Qm && Array.isArray(Qm.selfEdges) && Qm.selfEdges.forEach((mm => {
            if (!Array.isArray(mm.label.points) || 7 !== mm.label.points.length) {
              let xm = am(Qm.x) ? Qm.x : 0,
                Xm = am(Qm.y) ? Qm.y : 0,
                Om = (am(Qm.width) ? Qm.width : 0) / 2,
                nm = (am(Qm.height) ? Qm.height : 0) / 2;
              mm.label.points = [{
                x: xm + Om,
                y: Xm - nm
              }, {
                x: xm + Om,
                y: Xm - nm
              }, {
                x: xm,
                y: Xm
              }, {
                x: xm - Om,
                y: Xm + nm
              }, {
                x: xm - Om,
                y: Xm + nm
              }, {
                x: xm,
                y: Xm
              }, {
                x: xm,
                y: Xm
              }]
            }
          }))
        }))
      }(mm)));
      let cm = JSON.parse(JSON.stringify(mm._nodes));
      return xm("    removeBorderNodes", (() => function(mm) {
        mm.nodes().forEach((xm => {
          if (mm.children(xm).length) {
            let Qm = mm.node(xm),
              am = mm.node(Qm.borderTop),
              Xm = mm.node(Qm.borderBottom),
              Om = mm.node(Qm.borderLeft[Qm.borderLeft.length - 1]),
              nm = mm.node(Qm.borderRight[Qm.borderRight.length - 1]);
            Qm.width = Math.abs(nm.x - Om.x), Qm.height = Math.abs(Xm.y - am.y), Qm.x = Om.x + Qm.width / 2, Qm.y = am.y + Qm.height / 2
          }
        })), mm.nodes().forEach((xm => {
          "border" === mm.node(xm).dummy && mm.removeNode(xm)
        }))
      }(mm))), xm("    normalize.undo", (() => function(mm) {
        mm.graph().dummyChains.forEach((xm => {
          let Qm, am = mm.node(xm),
            Xm = am.edgeLabel;
          for (mm.setEdge(am.edgeObj, Xm); am.dummy;) Qm = mm.successors(xm)[0], mm.removeNode(xm), Xm.points.push({
            x: am.x,
            y: am.y
          }), "edge-label" === am.dummy && (Xm.x = am.x, Xm.y = am.y, Xm.width = am.width, Xm.height = am.height), xm = Qm, am = mm.node(xm)
        }))
      }(mm))), xm("    fixupEdgeLabelCoords", (() => function(mm) {
        mm.edges().forEach((xm => {
          let Qm = mm.edge(xm);
          if (Object.hasOwn(Qm, "x")) switch (("l" === Qm.labelpos || "r" === Qm.labelpos) && (Qm.width -= Qm.labeloffset), Qm.labelpos) {
            case "l":
              Qm.x -= Qm.width / 2 + Qm.labeloffset;
              break;
            case "r":
              Qm.x += Qm.width / 2 + Qm.labeloffset
          }
        }))
      }(mm))), xm("    undoCoordinateSystem", (() => Mx(mm))), xm("    translateGraph", (() => function(mm) {
        let xm = Number.POSITIVE_INFINITY,
          Qm = 0,
          am = Number.POSITIVE_INFINITY,
          Xm = 0,
          Om = mm.graph(),
          nm = Om.marginx || 0,
          gm = Om.marginy || 0;

        function Ym(mm) {
          let Om = mm.x,
            nm = mm.y,
            gm = mm.width,
            Ym = mm.height;
          xm = Math.min(xm, Om - gm / 2), Qm = Math.max(Qm, Om + gm / 2), am = Math.min(am, nm - Ym / 2), Xm = Math.max(Xm, nm + Ym / 2)
        }
        mm.nodes().forEach((xm => Ym(mm.node(xm)))), mm.edges().forEach((xm => {
          let Qm = mm.edge(xm);
          Object.hasOwn(Qm, "x") && Ym(Qm)
        })), xm -= nm, am -= gm, mm.nodes().forEach((Qm => {
          let Xm = mm.node(Qm);
          Xm.x -= xm, Xm.y -= am
        })), mm.edges().forEach((Qm => {
          let Xm = mm.edge(Qm);
          Xm.points.forEach((mm => {
            mm.x -= xm, mm.y -= am
          })), Object.hasOwn(Xm, "x") && (Xm.x -= xm), Object.hasOwn(Xm, "y") && (Xm.y -= am)
        })), Om.width = Qm - xm + nm, Om.height = Xm - am + gm
      }(mm))), xm("    assignNodeIntersects", (() => function(mm) {
        mm.edges().forEach((xm => {
          if (xm.v === xm.w) return;
          let Qm, am, Xm = mm.edge(xm),
            Om = mm.node(xm.v),
            nm = mm.node(xm.w);
          Xm.points ? (Qm = Xm.points[0], am = Xm.points[Xm.points.length - 1]) : (Xm.points = [], Qm = nm, am = Om), Xm.points.unshift(im(Om, Qm)), Xm.points.push(im(nm, am))
        }))
      }(mm))), xm("    reversePoints", (() => function(mm) {
        mm.edges().forEach((xm => {
          let Qm = mm.edge(xm);
          Qm.reversed && Qm.points.reverse()
        }))
      }(mm))), xm("    acyclic.undo", (() => function(mm) {
        mm.edges().forEach((xm => {
          let Qm = mm.edge(xm);
          if (Qm.reversed) {
            mm.removeEdge(xm);
            let am = Qm.forwardName;
            delete Qm.reversed, delete Qm.forwardName, mm.setEdge(xm.w, xm.v, Qm, am)
          }
        }))
      }(mm))), {
        graph: mm,
        rawNodes: cm
      }
    }

    function uQ(mm, xm) {
      mm.nodes().forEach((Qm => {
        let am = mm.node(Qm),
          Xm = xm.node(Qm);
        am && (am.x = Xm.x, am.y = Xm.y, am.order = Xm.order, am.rank = Xm.rank, xm.children(Qm).length && (am.width = Xm.width, am.height = Xm.height))
      })), mm.edges().forEach((Qm => {
        let am = mm.edge(Qm),
          Xm = xm.edge(Qm);
        am.points = Xm.points, Object.hasOwn(Xm, "x") && (am.x = Xm.x, am.y = Xm.y)
      })), mm.graph().width = xm.graph().width, mm.graph().height = xm.graph().height
    }
    var PQ = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      tQ = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      JQ = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      AQ = ["width", "height", "rank"],
      ZQ = {
        width: 0,
        height: 0
      },
      kQ = ["minlen", "weight", "width", "height", "labeloffset"],
      oQ = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      SQ = ["labelpos"];

    function TQ(mm) {
      let xm = new pm({
          multigraph: !0,
          compound: !0
        }),
        Qm = dQ(mm.graph());
      return xm.setGraph(Object.assign({}, tQ, rQ(Qm, PQ), Qx(Qm, JQ))), mm.nodes().forEach((Qm => {
        let am = rQ(dQ(mm.node(Qm)), AQ);
        Object.keys(ZQ).forEach((mm => {
          void 0 === am[mm] && (am[mm] = ZQ[mm])
        })), xm.setNode(Qm, am);
        let Xm = mm.parent(Qm);
        void 0 !== Xm && xm.setParent(Qm, Xm)
      })), mm.edges().forEach((Qm => {
        let am = dQ(mm.edge(Qm));
        xm.setEdge(Qm, Object.assign({}, oQ, rQ(am, kQ), Qx(am, SQ)))
      })), xm
    }

    function rQ(mm, xm) {
      return ax(Qx(mm, xm), Number)
    }

    function dQ(mm) {
      let xm = {};
      return mm && Object.entries(mm).forEach((mm => {
        let [Qm, am] = mm;
        "string" == typeof Qm && (Qm = Qm.toLowerCase()), xm[Qm] = am
      })), xm
    }

    function sQ(mm) {
      let xm = Wm(mm),
        Qm = new pm({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return mm.nodes().forEach((xm => {
        Qm.setNode(xm, {
          label: xm
        }), Qm.setParent(xm, "layer" + mm.node(xm).rank)
      })), mm.edges().forEach((mm => Qm.setEdge(mm.v, mm.w, {}, mm.name))), xm.forEach(((mm, xm) => {
        let am = "layer" + xm;
        Qm.setNode(am, {
          rank: "same"
        }), mm.reduce(((mm, xm) => (Qm.setEdge(mm, xm, {
          style: "invis"
        }), xm)))
      })), Qm
    }
    var GQ = {
        time: Cm,
        notime: Rm
      },
      fQ = {
        graphlib: Om,
        version: nx,
        layout: FQ,
        debug: sQ,
        util: {
          time: Cm,
          notime: Rm
        }
      }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);