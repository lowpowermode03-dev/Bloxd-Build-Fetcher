/*! For license information please see sc9uua.168.b7ee5354.chunk.js.LICENSE.txt */
export const id = 168;
export const ids = [168];
export const modules = {
  10223: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      Graph: () => rm,
      debug: () => ZU,
      default: () => nU,
      graphlib: () => Am,
      layout: () => kU,
      util: () => CU,
      version: () => DH
    });
    var dm = Object.defineProperty,
      xm = (mm, Hm, Um) => ((mm, Hm, Um) => Hm in mm ? dm(mm, Hm, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Um
      }) : mm[Hm] = Um)(mm, "symbol" != typeof Hm ? Hm + "" : Hm, Um),
      Am = {};
    ((mm, Hm) => {
      for (var Um in Hm) dm(mm, Um, {
        get: Hm[Um],
        enumerable: !0
      })
    })(Am, {
      Graph: () => rm,
      alg: () => Im
    });
    var Dm = Object.defineProperty,
      Bm = (mm, Hm) => {
        for (var Um in Hm) Dm(mm, Um, {
          get: Hm[Um],
          enumerable: !0
        })
      },
      Pm = class {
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
        setNodes(mm, Hm) {
          return mm.forEach((mm => {
            void 0 !== Hm ? this.setNode(mm, Hm) : this.setNode(mm)
          })), this
        }
        setNode(mm, Hm) {
          return mm in this._nodes ? (arguments.length > 1 && (this._nodes[mm] = Hm), this) : (this._nodes[mm] = arguments.length > 1 ? Hm : this._defaultNodeLabelFn(mm), this._isCompound && (this._parent[mm] = "\0", this._children[mm] = {}, this._children["\0"][mm] = !0), this._in[mm] = {}, this._preds[mm] = {}, this._out[mm] = {}, this._sucs[mm] = {}, ++this._nodeCount, this)
        }
        node(mm) {
          return this._nodes[mm]
        }
        hasNode(mm) {
          return mm in this._nodes
        }
        removeNode(mm) {
          if (mm in this._nodes) {
            let Hm = mm => this.removeEdge(this._edgeObjs[mm]);
            delete this._nodes[mm], this._isCompound && (this._removeFromParentsChildList(mm), delete this._parent[mm], this.children(mm).forEach((mm => {
              this.setParent(mm)
            })), delete this._children[mm]), Object.keys(this._in[mm]).forEach(Hm), delete this._in[mm], delete this._preds[mm], Object.keys(this._out[mm]).forEach(Hm), delete this._out[mm], delete this._sucs[mm], --this._nodeCount
          }
          return this
        }
        setParent(mm, Hm) {
          if (!this._isCompound) throw new Error("Cannot set parent in a non-compound graph");
          if (void 0 === Hm) Hm = "\0";
          else {
            for (let Um = Hm += ""; void 0 !== Um; Um = this.parent(Um))
              if (Um === mm) throw new Error("Setting " + Hm + " as parent of " + mm + " would create a cycle");
            this.setNode(Hm)
          }
          return this.setNode(mm), this._removeFromParentsChildList(mm), this._parent[mm] = Hm, this._children[Hm][mm] = !0, this
        }
        parent(mm) {
          if (this._isCompound) {
            let Hm = this._parent[mm];
            if ("\0" !== Hm) return Hm
          }
        }
        children() {
          let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
          if (this._isCompound) {
            let Hm = this._children[mm];
            if (Hm) return Object.keys(Hm)
          } else {
            if ("\0" === mm) return this.nodes();
            if (this.hasNode(mm)) return []
          }
          return []
        }
        predecessors(mm) {
          let Hm = this._preds[mm];
          if (Hm) return Object.keys(Hm)
        }
        successors(mm) {
          let Hm = this._sucs[mm];
          if (Hm) return Object.keys(Hm)
        }
        neighbors(mm) {
          let Hm = this.predecessors(mm);
          if (Hm) {
            let Um = new Set(Hm),
              dm = this.successors(mm);
            if (dm)
              for (let mm of dm) Um.add(mm);
            return Array.from(Um.values())
          }
        }
        isLeaf(mm) {
          var Hm;
          let Um;
          return Um = this.isDirected() ? this.successors(mm) : this.neighbors(mm), 0 === (null != (Hm = null == Um ? void 0 : Um.length) ? Hm : 0)
        }
        filterNodes(mm) {
          let Hm = new this.constructor({
            directed: this._isDirected,
            multigraph: this._isMultigraph,
            compound: this._isCompound
          });
          Hm.setGraph(this.graph()), Object.entries(this._nodes).forEach((Um => {
            let [dm, xm] = Um;
            mm(dm) && Hm.setNode(dm, xm)
          })), Object.values(this._edgeObjs).forEach((mm => {
            Hm.hasNode(mm.v) && Hm.hasNode(mm.w) && Hm.setEdge(mm, this.edge(mm))
          }));
          let Um = {},
            dm = mm => {
              let xm = this.parent(mm);
              return !xm || Hm.hasNode(xm) ? (Um[mm] = xm, xm) : xm in Um ? Um[xm] : dm(xm)
            };
          return this._isCompound && Hm.nodes().forEach((mm => Hm.setParent(mm, dm(mm)))), Hm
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
        setPath(mm, Hm) {
          return mm.reduce(((mm, Um) => (void 0 !== Hm ? this.setEdge(mm, Um, Hm) : this.setEdge(mm, Um), Um))), this
        }
        setEdge(mm, Hm, Um, dm) {
          let xm, Am, Dm, Bm, Pm = !1;
          "object" == typeof mm && null !== mm && "v" in mm ? (xm = mm.v, Am = mm.w, Dm = mm.name, 2 === arguments.length && (Bm = Hm, Pm = !0)) : (xm = mm, Am = Hm, Dm = dm, arguments.length > 2 && (Bm = Um, Pm = !0)), xm = "" + xm, Am = "" + Am, void 0 !== Dm && (Dm = "" + Dm);
          let Fm = hm(this._isDirected, xm, Am, Dm);
          if (Fm in this._edgeLabels) return Pm && (this._edgeLabels[Fm] = Bm), this;
          if (void 0 !== Dm && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
          this.setNode(xm), this.setNode(Am), this._edgeLabels[Fm] = Pm ? Bm : this._defaultEdgeLabelFn(xm, Am, Dm);
          let bm = function(mm, Hm, Um, dm) {
            let xm = "" + Hm,
              Am = "" + Um;
            if (!mm && xm > Am) {
              let mm = xm;
              xm = Am, Am = mm
            }
            let Dm = {
              v: xm,
              w: Am
            };
            return dm && (Dm.name = dm), Dm
          }(this._isDirected, xm, Am, Dm);
          return xm = bm.v, Am = bm.w, Object.freeze(bm), this._edgeObjs[Fm] = bm, Lm(this._preds[Am], xm), Lm(this._sucs[xm], Am), this._in[Am][Fm] = bm, this._out[xm][Fm] = bm, this._edgeCount++, this
        }
        edge(mm, Hm, Um) {
          let dm = 1 === arguments.length ? bm(this._isDirected, mm) : hm(this._isDirected, mm, Hm, Um);
          return this._edgeLabels[dm]
        }
        edgeAsObj(mm, Hm, Um) {
          let dm = 1 === arguments.length ? this.edge(mm) : this.edge(mm, Hm, Um);
          return "object" != typeof dm || null === dm ? {
            label: dm
          } : dm
        }
        hasEdge(mm, Hm, Um) {
          return (1 === arguments.length ? bm(this._isDirected, mm) : hm(this._isDirected, mm, Hm, Um)) in this._edgeLabels
        }
        removeEdge(mm, Hm, Um) {
          let dm = 1 === arguments.length ? bm(this._isDirected, mm) : hm(this._isDirected, mm, Hm, Um),
            xm = this._edgeObjs[dm];
          if (xm) {
            let mm = xm.v,
              Hm = xm.w;
            delete this._edgeLabels[dm], delete this._edgeObjs[dm], Fm(this._preds[Hm], mm), Fm(this._sucs[mm], Hm), delete this._in[Hm][dm], delete this._out[mm][dm], this._edgeCount--
          }
          return this
        }
        inEdges(mm, Hm) {
          return this.isDirected() ? this.filterEdges(this._in[mm], mm, Hm) : this.nodeEdges(mm, Hm)
        }
        outEdges(mm, Hm) {
          return this.isDirected() ? this.filterEdges(this._out[mm], mm, Hm) : this.nodeEdges(mm, Hm)
        }
        nodeEdges(mm, Hm) {
          if (mm in this._nodes) return this.filterEdges({
            ...this._in[mm],
            ...this._out[mm]
          }, mm, Hm)
        }
        _removeFromParentsChildList(mm) {
          delete this._children[this._parent[mm]][mm]
        }
        filterEdges(mm, Hm, Um) {
          if (!mm) return;
          let dm = Object.values(mm);
          return Um ? dm.filter((mm => mm.v === Hm && mm.w === Um || mm.v === Um && mm.w === Hm)) : dm
        }
      };

    function Lm(mm, Hm) {
      mm[Hm] ? mm[Hm]++ : mm[Hm] = 1
    }

    function Fm(mm, Hm) {
      void 0 !== mm[Hm] && !--mm[Hm] && delete mm[Hm]
    }

    function hm(mm, Hm, Um, dm) {
      let xm = "" + Hm,
        Am = "" + Um;
      if (!mm && xm > Am) {
        let mm = xm;
        xm = Am, Am = mm
      }
      return xm + "\x01" + Am + "\x01" + (void 0 === dm ? "\0" : dm)
    }

    function bm(mm, Hm) {
      return hm(mm, Hm.v, Hm.w, Hm.name)
    }

    function am(mm) {
      let Hm = {
          options: {
            directed: mm.isDirected(),
            multigraph: mm.isMultigraph(),
            compound: mm.isCompound()
          },
          nodes: km(mm),
          edges: Rm(mm)
        },
        Um = mm.graph();
      return void 0 !== Um && (Hm.value = structuredClone(Um)), Hm
    }

    function km(mm) {
      return mm.nodes().map((Hm => {
        let Um = mm.node(Hm),
          dm = mm.parent(Hm),
          xm = {
            v: Hm
          };
        return void 0 !== Um && (xm.value = Um), void 0 !== dm && (xm.parent = dm), xm
      }))
    }

    function Rm(mm) {
      return mm.edges().map((Hm => {
        let Um = mm.edge(Hm),
          dm = {
            v: Hm.v,
            w: Hm.w
          };
        return void 0 !== Hm.name && (dm.name = Hm.name), void 0 !== Um && (dm.value = Um), dm
      }))
    }

    function lm(mm) {
      let Hm = new Pm(mm.options);
      return void 0 !== mm.value && Hm.setGraph(mm.value), mm.nodes.forEach((mm => {
        Hm.setNode(mm.v, mm.value), mm.parent && Hm.setParent(mm.v, mm.parent)
      })), mm.edges.forEach((mm => {
        Hm.setEdge({
          v: mm.v,
          w: mm.w,
          name: mm.name
        }, mm.value)
      })), Hm
    }
    Bm({}, {
      read: () => lm,
      write: () => am
    });
    var Im = {};
    Bm(Im, {
      CycleException: () => Zm,
      bellmanFord: () => sm,
      components: () => pm,
      dijkstra: () => Qm,
      dijkstraAll: () => qm,
      findCycles: () => Xm,
      floydWarshall: () => jm,
      isAcyclic: () => nm,
      postorder: () => um,
      preorder: () => Tm,
      prim: () => em,
      shortestPaths: () => Sm,
      tarjan: () => cm,
      topsort: () => Cm
    });
    var Nm = () => 1;

    function sm(mm, Hm, Um, dm) {
      return function(mm, Hm, Um, dm) {
        let xm, Am = {},
          Dm = 0,
          Bm = mm.nodes(),
          Pm = function(mm) {
            let Hm = Am[mm.v],
              dm = Am[mm.w];
            if (!Hm || !dm) return;
            let Dm = Um(mm);
            Hm.distance + Dm < dm.distance && (Am[mm.w] = {
              distance: Hm.distance + Dm,
              predecessor: mm.v
            }, xm = !0)
          },
          Lm = function() {
            Bm.forEach((function(mm) {
              dm(mm).forEach((function(Hm) {
                let Um = Hm.v === mm ? Hm.v : Hm.w,
                  dm = Um === Hm.v ? Hm.w : Hm.v;
                Pm({
                  v: Um,
                  w: dm
                })
              }))
            }))
          };
        Bm.forEach((function(mm) {
          let Um = mm === Hm ? 0 : Number.POSITIVE_INFINITY;
          Am[mm] = {
            distance: Um,
            predecessor: ""
          }
        }));
        let Fm = Bm.length;
        for (let hm = 1; hm < Fm && (xm = !1, Dm++, Lm(), xm); hm++);
        if (Dm === Fm - 1 && (xm = !1, Lm(), xm)) throw new Error("The graph contains a negative weight cycle");
        return Am
      }(mm, String(Hm), Um || Nm, dm || function(Hm) {
        var Um;
        return null != (Um = mm.outEdges(Hm)) ? Um : []
      })
    }

    function pm(mm) {
      let Hm, Um = {},
        dm = [];

      function xm(dm) {
        var Am, Dm;
        dm in Um || (Um[dm] = !0, Hm.push(dm), null == (Am = mm.successors(dm)) || Am.forEach(xm), null == (Dm = mm.predecessors(dm)) || Dm.forEach(xm))
      }
      return mm.nodes().forEach((function(mm) {
        Hm = [], xm(mm), Hm.length && dm.push(Hm)
      })), dm
    }
    var Mm = class {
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
          let Hm = this._keyIndices[mm];
          if (void 0 !== Hm) return this._arr[Hm].priority
        }
        min() {
          if (0 === this.size()) throw new Error("Queue underflow");
          return this._arr[0].key
        }
        add(mm, Hm) {
          let Um = this._keyIndices,
            dm = String(mm);
          if (!(dm in Um)) {
            let mm = this._arr,
              xm = mm.length;
            return Um[dm] = xm, mm.push({
              key: dm,
              priority: Hm
            }), this._decrease(xm), !0
          }
          return !1
        }
        removeMin() {
          if (0 === this.size()) throw new Error("Queue underflow");
          this._swap(0, this._arr.length - 1);
          let mm = this._arr.pop();
          return delete this._keyIndices[mm.key], this._heapify(0), mm.key
        }
        decrease(mm, Hm) {
          let Um = this._keyIndices[mm];
          if (void 0 === Um) throw new Error(`Key not found: ${mm}`);
          let dm = this._arr[Um].priority;
          if (Hm > dm) throw new Error(`New priority is greater than current priority. Key: ${mm} Old: ${dm} New: ${Hm}`);
          this._arr[Um].priority = Hm, this._decrease(Um)
        }
        _heapify(mm) {
          let Hm = this._arr,
            Um = 2 * mm,
            dm = Um + 1,
            xm = mm;
          Um < Hm.length && (xm = Hm[Um].priority < Hm[xm].priority ? Um : xm, dm < Hm.length && (xm = Hm[dm].priority < Hm[xm].priority ? dm : xm), xm !== mm && (this._swap(mm, xm), this._heapify(xm)))
        }
        _decrease(mm) {
          let Hm, Um = this._arr,
            dm = Um[mm].priority;
          for (; 0 !== mm && (Hm = mm >> 1, !(Um[Hm].priority < dm));) this._swap(mm, Hm), mm = Hm
        }
        _swap(mm, Hm) {
          let Um = this._arr,
            dm = this._keyIndices,
            xm = Um[mm],
            Am = Um[Hm];
          Um[mm] = Am, Um[Hm] = xm, dm[Am.key] = mm, dm[xm.key] = Hm
        }
      },
      Km = () => 1;

    function Qm(mm, Hm, Um, dm) {
      return function(mm, Hm, Um, dm) {
        let xm, Am, Dm = {},
          Bm = new Mm,
          Pm = function(mm) {
            let Hm = mm.v !== xm ? mm.v : mm.w,
              dm = Dm[Hm];
            if (!dm) return;
            let Pm = Um(mm),
              Lm = Am.distance + Pm;
            if (Pm < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + mm + " Weight: " + Pm);
            Lm < dm.distance && (dm.distance = Lm, dm.predecessor = xm, Bm.decrease(Hm, Lm))
          };
        for (mm.nodes().forEach((function(mm) {
            let Um = mm === Hm ? 0 : Number.POSITIVE_INFINITY;
            Dm[mm] = {
              distance: Um,
              predecessor: ""
            }, Bm.add(mm, Um)
          })); Bm.size() > 0;) {
          xm = Bm.removeMin();
          let mm = Dm[xm];
          if (!mm || mm.distance === Number.POSITIVE_INFINITY) break;
          Am = mm, dm(xm).forEach(Pm)
        }
        return Dm
      }(mm, String(Hm), Um || Km, dm || function(Hm) {
        var Um;
        return null != (Um = mm.outEdges(Hm)) ? Um : []
      })
    }

    function qm(mm, Hm, Um) {
      return mm.nodes().reduce((function(dm, xm) {
        return dm[xm] = Qm(mm, xm, Hm, Um), dm
      }), {})
    }

    function cm(mm) {
      let Hm = 0,
        Um = [],
        dm = {},
        xm = [];

      function Am(Dm) {
        var Bm;
        let Pm = dm[Dm] = {
          onStack: !0,
          lowlink: Hm,
          index: Hm++
        };
        if (Um.push(Dm), null == (Bm = mm.successors(Dm)) || Bm.forEach((function(mm) {
            if (mm in dm) {
              let Hm = dm[mm];
              null != Hm && Hm.onStack && (Pm.lowlink = Math.min(Pm.lowlink, Hm.index))
            } else {
              Am(mm);
              let Hm = dm[mm];
              Hm && (Pm.lowlink = Math.min(Pm.lowlink, Hm.lowlink))
            }
          })), Pm.lowlink === Pm.index) {
          let mm, Hm = [];
          do {
            mm = Um.pop();
            let xm = dm[mm];
            xm && (xm.onStack = !1), Hm.push(mm)
          } while (Dm !== mm);
          xm.push(Hm)
        }
      }
      return mm.nodes().forEach((function(mm) {
        mm in dm || Am(mm)
      })), xm
    }

    function Xm(mm) {
      return cm(mm).filter((function(Hm) {
        var Um;
        let dm = Hm[0];
        return !!dm && (Hm.length > 1 || 1 === Hm.length && (null != (Um = mm.outEdges(dm, dm)) ? Um : []).length > 0)
      }))
    }
    var tm = () => 1;

    function jm(mm, Hm, Um) {
      return function(mm, Hm, Um) {
        let dm = {},
          xm = mm.nodes();
        return xm.forEach((function(mm) {
          let Am = {};
          dm[mm] = Am, Am[mm] = {
            distance: 0,
            predecessor: ""
          }, xm.forEach((function(Hm) {
            mm !== Hm && (Am[Hm] = {
              distance: Number.POSITIVE_INFINITY,
              predecessor: ""
            })
          })), Um(mm).forEach((function(Um) {
            let dm = Um.v === mm ? Um.w : Um.v,
              xm = Hm(Um);
            Am[dm] = {
              distance: xm,
              predecessor: mm
            }
          }))
        })), xm.forEach((function(mm) {
          let Hm = dm[mm];
          Hm && xm.forEach((function(Um) {
            let Am = dm[Um];
            Am && xm.forEach((function(Um) {
              let dm = Am[mm],
                xm = Hm[Um],
                Dm = Am[Um];
              if (dm && xm && Dm) {
                let mm = dm.distance + xm.distance;
                mm < Dm.distance && (Dm.distance = mm, Dm.predecessor = xm.predecessor)
              }
            }))
          }))
        })), dm
      }(mm, Hm || tm, Um || function(Hm) {
        var Um;
        return null != (Um = mm.outEdges(Hm)) ? Um : []
      })
    }
    var Zm = class extends Error {
      constructor(mm) {
        super(mm), this.name = "CycleException"
      }
    };

    function Cm(mm) {
      let Hm = {},
        Um = {},
        dm = [];
      if (mm.sinks().forEach((function xm(Am) {
          var Dm;
          if (Am in Um) throw new Zm;
          Am in Hm || (Um[Am] = !0, Hm[Am] = !0, null == (Dm = mm.predecessors(Am)) || Dm.forEach(xm), delete Um[Am], dm.push(Am))
        })), Object.keys(Hm).length !== mm.nodeCount()) throw new Zm;
      return dm
    }

    function nm(mm) {
      try {
        Cm(mm)
      } catch (Hm) {
        if (Hm instanceof Zm) return !1;
        throw Hm
      }
      return !0
    }

    function om(mm, Hm, Um, dm, xm) {
      Array.isArray(Hm) || (Hm = [Hm]);
      let Am = Hm => {
          var Um;
          return null != (Um = mm.isDirected() ? mm.successors(Hm) : mm.neighbors(Hm)) ? Um : []
        },
        Dm = {};
      return Hm.forEach((function(Hm) {
        if (!mm.hasNode(Hm)) throw new Error("Graph does not have node: " + Hm);
        xm = zm(mm, Hm, "post" === Um, Dm, Am, dm, xm)
      })), xm
    }

    function zm(mm, Hm, Um, dm, xm, Am, Dm) {
      return Hm in dm || (dm[Hm] = !0, Um || (Dm = Am(Dm, Hm)), xm(Hm).forEach((function(Hm) {
        Dm = zm(mm, Hm, Um, dm, xm, Am, Dm)
      })), Um && (Dm = Am(Dm, Hm))), Dm
    }

    function Jm(mm, Hm, Um) {
      return om(mm, Hm, Um, (function(mm, Hm) {
        return mm.push(Hm), mm
      }), [])
    }

    function um(mm, Hm) {
      return Jm(mm, Hm, "post")
    }

    function Tm(mm, Hm) {
      return Jm(mm, Hm, "pre")
    }

    function em(mm, Hm) {
      var Um;
      let dm, xm = new Pm,
        Am = {},
        Dm = new Mm;

      function Bm(mm) {
        let Um = mm.v === dm ? mm.w : mm.v,
          xm = Dm.priority(Um);
        if (void 0 !== xm) {
          let Bm = Hm(mm);
          Bm < xm && (Am[Um] = dm, Dm.decrease(Um, Bm))
        }
      }
      if (0 === mm.nodeCount()) return xm;
      mm.nodes().forEach((function(mm) {
        Dm.add(mm, Number.POSITIVE_INFINITY), xm.setNode(mm)
      }));
      let Lm = mm.nodes()[0];
      void 0 !== Lm && Dm.decrease(Lm, 0);
      let Fm = !1;
      for (; Dm.size() > 0;) {
        if (dm = Dm.removeMin(), dm in Am) xm.setEdge(dm, Am[dm]);
        else {
          if (Fm) throw new Error("Input graph is not connected: " + mm);
          Fm = !0
        }
        null == (Um = mm.nodeEdges(dm)) || Um.forEach(Bm)
      }
      return xm
    }

    function Sm(mm, Hm, Um, dm) {
      return function(mm, Hm, Um, dm) {
        if (void 0 === Um) return Qm(mm, Hm, Um, dm);
        let xm = !1,
          Am = mm.nodes();
        for (let Dm = 0; Dm < Am.length; Dm++) {
          let Bm = Am[Dm];
          if (void 0 === Bm) continue;
          let Pm = dm(Bm);
          for (let mm = 0; mm < Pm.length; mm++) {
            let Hm = Pm[mm];
            if (!Hm) continue;
            let dm = Hm.v === Bm ? Hm.v : Hm.w;
            Um({
              v: dm,
              w: dm === Hm.v ? Hm.w : Hm.v
            }) < 0 && (xm = !0)
          }
          if (xm) return sm(mm, Hm, Um, dm)
        }
        return Qm(mm, Hm, Um, dm)
      }(mm, Hm, Um, null != dm ? dm : Hm => {
        var Um;
        return null != (Um = mm.outEdges(Hm)) ? Um : []
      })
    }
    var rm = Pm;

    function gm(mm, Hm, Um, dm) {
      let xm = dm;
      for (; mm.hasNode(xm);) xm = mH(dm);
      return Um.dummy = Hm, mm.setNode(xm, Um), xm
    }

    function ym(mm) {
      let Hm = new rm({
        multigraph: mm.isMultigraph()
      }).setGraph(mm.graph());
      return mm.nodes().forEach((Um => {
        mm.children(Um).length || Hm.setNode(Um, mm.node(Um))
      })), mm.edges().forEach((Um => {
        Hm.setEdge(Um, mm.edge(Um))
      })), Hm
    }

    function Em(mm, Hm) {
      let Um, dm, xm = mm.x,
        Am = mm.y,
        Dm = Hm.x - xm,
        Bm = Hm.y - Am,
        Pm = mm.width / 2,
        Lm = mm.height / 2;
      if (!Dm && !Bm) throw new Error("Not possible to find intersection inside of the rectangle");
      return Math.abs(Bm) * Pm > Math.abs(Dm) * Lm ? (Bm < 0 && (Lm = -Lm), Um = Lm * Dm / Bm, dm = Lm) : (Dm < 0 && (Pm = -Pm), Um = Pm, dm = Pm * Bm / Dm), {
        x: xm + Um,
        y: Am + dm
      }
    }

    function Vm(mm) {
      let Hm = HH(Gm(mm) + 1).map((() => []));
      return mm.nodes().forEach((Um => {
        let dm = mm.node(Um),
          xm = dm.rank;
        void 0 !== xm && (Hm[xm] || (Hm[xm] = []), Hm[xm][dm.order] = Um)
      })), Hm
    }

    function Wm(mm, Hm, Um, dm) {
      let xm = {
        width: 0,
        height: 0
      };
      return arguments.length >= 4 && (xm.rank = Um, xm.order = dm), gm(mm, "border", xm, Hm)
    }
    var Om = 65535;

    function fm(mm, Hm) {
      if (Hm.length > Om) {
        let Um = function(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Om,
            Um = [];
          for (let dm = 0; dm < mm.length; dm += Hm) {
            let xm = mm.slice(dm, dm + Hm);
            Um.push(xm)
          }
          return Um
        }(Hm);
        return mm(...Um.map((Hm => mm(...Hm))))
      }
      return mm(...Hm)
    }

    function Gm(mm) {
      let Hm = mm.nodes().map((Hm => {
        let Um = mm.node(Hm).rank;
        return void 0 === Um ? Number.MIN_VALUE : Um
      }));
      return fm(Math.max, Hm)
    }

    function wm(mm, Hm) {
      let Um = Date.now();
      try {
        return Hm()
      } finally {
        console.log(mm + " time: " + (Date.now() - Um) + "ms")
      }
    }

    function Ym(mm, Hm) {
      return Hm()
    }
    var im = 0;

    function mH(mm) {
      return mm + "" + ++im
    }

    function HH(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      null == Hm && (Hm = mm, mm = 0);
      let dm = mm => mm < Hm;
      Um < 0 && (dm = mm => Hm < mm);
      let xm = [];
      for (let Am = mm; dm(Am); Am += Um) xm.push(Am);
      return xm
    }

    function UH(mm, Hm) {
      let Um = {};
      for (let dm of Hm) void 0 !== mm[dm] && (Um[dm] = mm[dm]);
      return Um
    }

    function dH(mm, Hm) {
      let Um;
      return Um = "string" == typeof Hm ? mm => mm[Hm] : Hm, Object.entries(mm).reduce(((mm, Hm) => {
        let [dm, xm] = Hm;
        return mm[dm] = Um(xm, dm), mm
      }), {})
    }
    var xH = "\0";

    function AH(mm, Hm, Um) {
      var dm, xm, Am, Dm, Bm, Pm;
      if (!(mm && Hm && Um && "edge" === Hm.dummy && "edge" === Um.dummy && Hm.edgeObj && Um.edgeObj && mm[Hm.edgeObj.v] && mm[Um.edgeObj.v] && mm[Hm.edgeObj.w] && mm[Um.edgeObj.w])) return 0;
      let Lm = !0;
      Hm.edgeObj.w === Um.edgeObj.w && (Lm = !1);
      let Fm = Lm ? null != (xm = null == (dm = mm[Hm.edgeObj.v]) ? void 0 : dm.rank) ? xm : NaN : null != (Dm = null == (Am = mm[Hm.edgeObj.w]) ? void 0 : Am.rank) ? Dm : NaN,
        hm = Object.entries(mm).find((mm => {
          var Um, dm;
          return (null == (Um = mm[1].edgeObj) ? void 0 : Um.v) === Hm.edgeObj.v && (null == (dm = mm[1].edgeObj) ? void 0 : dm.w) === Hm.edgeObj.w && mm[1].rank === Fm
        })),
        bm = Object.entries(mm).find((mm => {
          var Hm, dm;
          return (null == (Hm = mm[1].edgeObj) ? void 0 : Hm.v) === Um.edgeObj.v && (null == (dm = mm[1].edgeObj) ? void 0 : dm.w) === Um.edgeObj.w && mm[1].rank === Fm
        }));
      if (!hm || !bm) return 0;
      let am = null != (Bm = hm[1].order) ? Bm : NaN,
        km = null != (Pm = bm[1].order) ? Pm : NaN;
      return isNaN(am - km) ? 0 : am - km
    }
    var DH = "3.1.1";

    function BH(mm) {
      mm._prev._next = mm._next, mm._next._prev = mm._prev, delete mm._next, delete mm._prev
    }

    function PH(mm, Hm) {
      if ("_next" !== mm && "_prev" !== mm) return Hm
    }
    var LH = class {
        constructor() {
          xm(this, "_sentinel");
          let mm = {};
          mm._next = mm._prev = mm, this._sentinel = mm
        }
        dequeue() {
          let mm = this._sentinel,
            Hm = mm._prev;
          if (Hm !== mm) return BH(Hm), Hm
        }
        enqueue(mm) {
          let Hm = this._sentinel;
          mm._prev && mm._next && BH(mm), mm._next = Hm._next, Hm._next._prev = mm, Hm._next = mm, mm._prev = Hm
        }
        toString() {
          let mm = [],
            Hm = this._sentinel,
            Um = Hm._prev;
          for (; Um !== Hm;) mm.push(JSON.stringify(Um, PH)), Um = Um._prev;
          return "[" + mm.join(", ") + "]"
        }
      },
      FH = () => 1;

    function hH(mm, Hm) {
      if (mm.nodeCount() <= 1) return [];
      let Um = function(mm, Hm) {
        let Um = new rm,
          dm = 0,
          xm = 0;
        mm.nodes().forEach((mm => {
          Um.setNode(mm, {
            v: mm,
            in: 0,
            out: 0
          })
        })), mm.edges().forEach((mm => {
          let Am = Um.edge(mm.v, mm.w) || 0,
            Dm = Hm(mm),
            Bm = Am + Dm;
          Um.setEdge(mm.v, mm.w, Bm);
          let Pm = Um.node(mm.v),
            Lm = Um.node(mm.w);
          xm = Math.max(xm, Pm.out += Dm), dm = Math.max(dm, Lm.in += Dm)
        }));
        let Am = function(mm) {
            let Hm = [];
            for (let Um = 0; Um < mm; Um++) Hm.push(Um);
            return Hm
          }(xm + dm + 3).map((() => new LH)),
          Dm = dm + 1;
        return Um.nodes().forEach((mm => {
          aH(Am, Dm, Um.node(mm))
        })), {
          graph: Um,
          buckets: Am,
          zeroIdx: Dm
        }
      }(mm, Hm || FH);
      return function(mm, Hm, Um) {
        var dm;
        let xm, Am = [],
          Dm = Hm[Hm.length - 1],
          Bm = Hm[0];
        for (; mm.nodeCount();) {
          for (; xm = Bm.dequeue();) bH(mm, Hm, Um, xm);
          for (; xm = Dm.dequeue();) bH(mm, Hm, Um, xm);
          if (mm.nodeCount())
            for (let Dm = Hm.length - 2; Dm > 0; --Dm)
              if (xm = null == (dm = Hm[Dm]) ? void 0 : dm.dequeue(), xm) {
                Am = Am.concat(bH(mm, Hm, Um, xm, !0) || []);
                break
              }
        }
        return Am
      }(Um.graph, Um.buckets, Um.zeroIdx).flatMap((Hm => mm.outEdges(Hm.v, Hm.w) || []))
    }

    function bH(mm, Hm, Um, dm, xm) {
      let Am = [],
        Dm = xm ? Am : void 0;
      return (mm.inEdges(dm.v) || []).forEach((dm => {
        let Dm = mm.edge(dm),
          Bm = mm.node(dm.v);
        xm && Am.push({
          v: dm.v,
          w: dm.w
        }), Bm.out -= Dm, aH(Hm, Um, Bm)
      })), (mm.outEdges(dm.v) || []).forEach((dm => {
        let xm = mm.edge(dm),
          Am = dm.w,
          Dm = mm.node(Am);
        Dm.in -= xm, aH(Hm, Um, Dm)
      })), mm.removeNode(dm.v), Dm
    }

    function aH(mm, Hm, Um) {
      var dm, xm, Am;
      Um.out ? Um.in ? null == (Am = mm[Um.out - Um.in + Hm]) || Am.enqueue(Um) : null == (xm = mm[mm.length - 1]) || xm.enqueue(Um) : null == (dm = mm[0]) || dm.enqueue(Um)
    }

    function kH(mm, Hm) {
      var Um;
      ("greedy" === mm.graph().acyclicer ? hH(mm, (Um = mm, mm => Um.edge(mm).weight)) : function(mm, Hm) {
        let Um = [],
          dm = {},
          xm = {};

        function Am(Hm) {
          Object.hasOwn(xm, Hm) || (xm[Hm] = !0, dm[Hm] = !0, mm.outEdges(Hm).forEach((mm => {
            Object.hasOwn(dm, mm.w) ? Um.push(mm) : Am(mm.w)
          })), delete dm[Hm])
        }

        function Dm(Am) {
          var Bm;
          Object.hasOwn(xm, Am) || (xm[Am] = !0, dm[Am] = !0, null == (Bm = mm.outEdges(Am)) || Bm.forEach((xm => {
            var Bm, Pm;
            Object.hasOwn(dm, xm.w) || (null == (Bm = Hm.node(Am)) ? void 0 : Bm.rank) > (null == (Pm = Hm.node(xm.w)) ? void 0 : Pm.rank) && function(mm, Hm, Um) {
              let dm = new Set;

              function xm(Hm) {
                var Am;
                if (mm.sources().includes(Hm)) return !0;
                dm.add(Hm);
                for (let Dm of null != (Am = mm.inEdges(Hm)) ? Am : [])
                  if ((Dm.v !== Um.v || Dm.w !== Um.w) && !dm.has(Dm.v) && xm(Dm.v)) return !0;
                return !1
              }
              return xm(Hm)
            }(mm, xm.w, xm) ? Um.push(xm) : Dm(xm.w)
          })), delete dm[Am])
        }
        let Bm = Am;
        return Hm && "function" == typeof Hm.node && (Bm = Dm), mm.sources().forEach(Bm), mm.nodes().forEach(Bm), Um
      }(mm, null != Hm ? Hm : null)).forEach((Hm => {
        let Um = mm.edge(Hm);
        mm.removeEdge(Hm), Um.forwardName = Hm.name, Um.reversed = !0, mm.setEdge(Hm.w, Hm.v, Um, mH("rev"))
      }))
    }

    function RH(mm) {
      mm.graph().dummyChains = [], mm.edges().forEach((Hm => function(mm, Hm) {
        let Um, dm, xm, Am = Hm.v,
          Dm = mm.node(Am).rank,
          Bm = Hm.w,
          Pm = mm.node(Bm).rank,
          Lm = Hm.name,
          Fm = mm.edge(Hm),
          hm = Fm.labelRank;
        if (Pm === Dm + 1) return;
        for (mm.removeEdge(Hm), xm = 0, ++Dm; Dm < Pm; ++xm, ++Dm) Fm.points = [], dm = {
          width: 0,
          height: 0,
          edgeLabel: Fm,
          edgeObj: Hm,
          rank: Dm
        }, Um = gm(mm, "edge", dm, "_d"), Dm === hm && (dm.width = Fm.width, dm.height = Fm.height, dm.dummy = "edge-label", dm.labelpos = Fm.labelpos), mm.setEdge(Am, Um, {
          weight: Fm.weight
        }, Lm), 0 === xm && mm.graph().dummyChains.push(Um), Am = Um;
        mm.setEdge(Am, Bm, {
          weight: Fm.weight
        }, Lm)
      }(mm, Hm)))
    }

    function lH(mm) {
      let Hm = {};
      mm.sources().forEach((function Um(dm) {
        let xm = mm.node(dm);
        if (Object.hasOwn(Hm, dm)) return xm.rank;
        Hm[dm] = !0;
        let Am = mm.outEdges(dm),
          Dm = Am ? Am.map((Hm => null == Hm ? Number.POSITIVE_INFINITY : Um(Hm.w) - mm.edge(Hm).minlen)) : [],
          Bm = fm(Math.min, Dm);
        return Bm === Number.POSITIVE_INFINITY && (Bm = 0), xm.rank = Bm
      }))
    }

    function IH(mm, Hm) {
      return mm.node(Hm.w).rank - mm.node(Hm.v).rank - mm.edge(Hm).minlen
    }
    var NH = function(mm) {
      let Hm = new rm({
          directed: !1
        }),
        Um = mm.nodes();
      if (0 === Um.length) throw new Error("Graph must have at least one node");
      let dm, xm, Am = Um[0],
        Dm = mm.nodeCount();
      for (Hm.setNode(Am, {}); sH(Hm, mm) < Dm && (dm = pH(Hm, mm), dm);) xm = Hm.hasNode(dm.v) ? IH(mm, dm) : -IH(mm, dm), MH(Hm, mm, xm);
      return Hm
    };

    function sH(mm, Hm) {
      return mm.nodes().forEach((function Um(dm) {
        let xm = Hm.nodeEdges(dm);
        xm && xm.forEach((xm => {
          let Am = xm.v,
            Dm = dm === Am ? xm.w : Am;
          !mm.hasNode(Dm) && !IH(Hm, xm) && (mm.setNode(Dm, {}), mm.setEdge(dm, Dm, {}), Um(Dm))
        }))
      })), mm.nodeCount()
    }

    function pH(mm, Hm) {
      return Hm.edges().reduce(((Um, dm) => {
        let xm = Number.POSITIVE_INFINITY;
        return mm.hasNode(dm.v) !== mm.hasNode(dm.w) && (xm = IH(Hm, dm)), xm < Um[0] ? [xm, dm] : Um
      }), [Number.POSITIVE_INFINITY, null])[1]
    }

    function MH(mm, Hm, Um) {
      mm.nodes().forEach((mm => Hm.node(mm).rank += Um))
    }
    var {
      preorder: KH,
      postorder: QH
    } = Im, qH = cH;

    function cH(mm) {
      mm = function(mm) {
        let Hm = (new rm).setGraph(mm.graph());
        return mm.nodes().forEach((Um => Hm.setNode(Um, mm.node(Um)))), mm.edges().forEach((Um => {
          let dm = Hm.edge(Um.v, Um.w) || {
              weight: 0,
              minlen: 1
            },
            xm = mm.edge(Um);
          Hm.setEdge(Um.v, Um.w, {
            weight: dm.weight + xm.weight,
            minlen: Math.max(dm.minlen, xm.minlen)
          })
        })), Hm
      }(mm), lH(mm);
      let Hm, Um, dm = NH(mm);
      for (tH(dm), vH(dm, mm); Hm = ZH(dm);) Um = CH(dm, mm, Hm), nH(dm, mm, Hm, Um)
    }

    function vH(mm, Hm) {
      let Um = QH(mm, mm.nodes());
      Um = Um.slice(0, Um.length - 1), Um.forEach((Um => function(mm, Hm, Um) {
        let dm = mm.node(Um).parent,
          xm = mm.edge(Um, dm);
        xm.cutvalue = XH(mm, Hm, Um)
      }(mm, Hm, Um)))
    }

    function XH(mm, Hm, Um) {
      let dm = mm.node(Um).parent,
        xm = !0,
        Am = Hm.edge(Um, dm),
        Dm = 0;
      Am || (xm = !1, Am = Hm.edge(dm, Um)), Dm = Am.weight;
      let Bm = Hm.nodeEdges(Um);
      return Bm && Bm.forEach((Am => {
        let Bm = Am.v === Um,
          Pm = Bm ? Am.w : Am.v;
        if (Pm !== dm) {
          let dm = Bm === xm,
            Lm = Hm.edge(Am).weight;
          if (Dm += dm ? Lm : -Lm, function(mm, Hm, Um) {
              return mm.hasEdge(Hm, Um)
            }(mm, Um, Pm)) {
            let Hm = mm.edge(Um, Pm).cutvalue;
            Dm += dm ? -Hm : Hm
          }
        }
      })), Dm
    }

    function tH(mm, Hm) {
      arguments.length < 2 && (Hm = mm.nodes()[0]), jH(mm, {}, 1, Hm)
    }

    function jH(mm, Hm, Um, dm, xm) {
      let Am = Um,
        Dm = mm.node(dm);
      Hm[dm] = !0;
      let Bm = mm.neighbors(dm);
      return Bm && Bm.forEach((xm => {
        Object.hasOwn(Hm, xm) || (Um = jH(mm, Hm, Um, xm, dm))
      })), Dm.low = Am, Dm.lim = Um++, xm ? Dm.parent = xm : delete Dm.parent, Um
    }

    function ZH(mm) {
      return mm.edges().find((Hm => mm.edge(Hm).cutvalue < 0))
    }

    function CH(mm, Hm, Um) {
      let dm = Um.v,
        xm = Um.w;
      Hm.hasEdge(dm, xm) || (dm = Um.w, xm = Um.v);
      let Am = mm.node(dm),
        Dm = mm.node(xm),
        Bm = Am,
        Pm = !1;
      return Am.lim > Dm.lim && (Bm = Dm, Pm = !0), Hm.edges().filter((Hm => Pm === oH(mm, mm.node(Hm.v), Bm) && Pm !== oH(mm, mm.node(Hm.w), Bm))).reduce(((mm, Um) => IH(Hm, Um) < IH(Hm, mm) ? Um : mm))
    }

    function nH(mm, Hm, Um, dm) {
      let xm = Um.v,
        Am = Um.w;
      mm.removeEdge(xm, Am), mm.setEdge(dm.v, dm.w, {}), tH(mm), vH(mm, Hm),
        function(mm, Hm) {
          let Um = mm.nodes().find((Hm => !mm.node(Hm).parent));
          if (!Um) return;
          let dm = KH(mm, [Um]);
          dm = dm.slice(1), dm.forEach((Um => {
            let dm = mm.node(Um).parent,
              xm = Hm.edge(Um, dm),
              Am = !1;
            xm || (xm = Hm.edge(dm, Um), Am = !0), Hm.node(Um).rank = Hm.node(dm).rank + (Am ? xm.minlen : -xm.minlen)
          }))
        }(mm, Hm)
    }

    function oH(mm, Hm, Um) {
      return Um.low <= Hm.lim && Hm.lim <= Um.lim
    }
    cH.initLowLimValues = tH, cH.initCutValues = vH, cH.calcCutValue = XH, cH.leaveEdge = ZH, cH.enterEdge = CH, cH.exchangeEdges = nH;
    var zH = function(mm) {
      let Hm = mm.graph().ranker;
      if ("function" == typeof Hm) return Hm(mm);
      switch (Hm) {
        case "network-simplex":
        default:
          uH(mm);
          break;
        case "tight-tree":
          ! function(mm) {
            lH(mm), NH(mm)
          }(mm);
          break;
        case "longest-path":
          JH(mm);
        case "none":
      }
    };
    var JH = lH;

    function uH(mm) {
      qH(mm)
    }
    var TH = function(mm) {
      let Hm = function(mm) {
          let Hm = {},
            Um = 0;

          function dm(xm) {
            let Am = Um;
            mm.children(xm).forEach(dm), Hm[xm] = {
              low: Am,
              lim: Um++
            }
          }
          return mm.children(xH).forEach(dm), Hm
        }(mm),
        Um = mm.graph();
      if (!Array.isArray(Um.dummyChains)) return;
      Um.dummyChains.forEach((Um => {
        let dm = mm.node(Um),
          xm = dm.edgeObj,
          Am = function(mm, Hm, Um, dm) {
            let xm, Am = [],
              Dm = [],
              Bm = Math.min(Hm[Um].low, Hm[dm].low),
              Pm = Math.max(Hm[Um].lim, Hm[dm].lim);
            xm = Um;
            do {
              xm = mm.parent(xm), Am.push(xm)
            } while (xm && (Hm[xm].low > Bm || Pm > Hm[xm].lim));
            let Lm = xm,
              Fm = dm;
            for (;
              (Fm = mm.parent(Fm)) !== Lm;) Dm.push(Fm);
            return {
              path: Am.concat(Dm.reverse()),
              lca: Lm
            }
          }(mm, Hm, xm.v, xm.w),
          Dm = Am.path,
          Bm = Am.lca,
          Pm = 0,
          Lm = Dm[Pm],
          Fm = !0;
        for (; Um !== xm.w;) {
          if (dm = mm.node(Um), Fm) {
            for (;
              (Lm = Dm[Pm]) !== Bm && mm.node(Lm).maxRank < dm.rank;) Pm++;
            Lm === Bm && (Fm = !1)
          }
          if (!Fm) {
            for (; Pm < Dm.length - 1 && mm.node(Dm[Pm + 1]).minRank <= dm.rank;) Pm++;
            Lm = Dm[Pm]
          }
          void 0 !== Lm && mm.setParent(Um, Lm), Um = mm.successors(Um)[0]
        }
      }))
    };

    function eH(mm) {
      let Hm = gm(mm, "root", {}, "_root"),
        Um = function(mm) {
          let Hm = {};

          function Um(dm, xm) {
            let Am = mm.children(dm);
            Am && Am.length && Am.forEach((mm => Um(mm, xm + 1))), Hm[dm] = xm
          }
          return mm.children(xH).forEach((mm => Um(mm, 1))), Hm
        }(mm),
        dm = Object.values(Um),
        xm = fm(Math.max, dm) - 1,
        Am = 2 * xm + 1;
      mm.graph().nestingRoot = Hm, mm.edges().forEach((Hm => mm.edge(Hm).minlen *= Am));
      let Dm = function(mm) {
        return mm.edges().reduce(((Hm, Um) => Hm + mm.edge(Um).weight), 0)
      }(mm) + 1;
      mm.children(xH).forEach((dm => {
        SH(mm, Hm, Am, Dm, xm, Um, dm)
      })), mm.graph().nodeRankFactor = Am
    }

    function SH(mm, Hm, Um, dm, xm, Am, Dm) {
      var Bm;
      let Pm = mm.children(Dm);
      if (!Pm.length) return void(Dm !== Hm && mm.setEdge(Hm, Dm, {
        weight: 0,
        minlen: Um
      }));
      let Lm = Wm(mm, "_bt"),
        Fm = Wm(mm, "_bb"),
        hm = mm.node(Dm);
      mm.setParent(Lm, Dm), hm.borderTop = Lm, mm.setParent(Fm, Dm), hm.borderBottom = Fm, Pm.forEach((Bm => {
        var Pm;
        SH(mm, Hm, Um, dm, xm, Am, Bm);
        let hm = mm.node(Bm),
          bm = hm.borderTop ? hm.borderTop : Bm,
          am = hm.borderBottom ? hm.borderBottom : Bm,
          km = hm.borderTop ? dm : 2 * dm,
          Rm = bm !== am ? 1 : xm - (null != (Pm = Am[Dm]) ? Pm : 0) + 1;
        mm.setEdge(Lm, bm, {
          weight: km,
          minlen: Rm,
          nestingEdge: !0
        }), mm.setEdge(am, Fm, {
          weight: km,
          minlen: Rm,
          nestingEdge: !0
        })
      })), mm.parent(Dm) || mm.setEdge(Hm, Lm, {
        weight: 0,
        minlen: xm + (null != (Bm = Am[Dm]) ? Bm : 0)
      })
    }
    var rH = function(mm) {
      mm.children(xH).forEach((function Hm(Um) {
        let dm = mm.children(Um),
          xm = mm.node(Um);
        if (dm.length && dm.forEach(Hm), xm && Object.hasOwn(xm, "minRank")) {
          xm.borderLeft = [], xm.borderRight = [];
          for (let Hm = xm.minRank, dm = xm.maxRank + 1; Hm < dm; ++Hm) gH(mm, "borderLeft", "_bl", Um, xm, Hm), gH(mm, "borderRight", "_br", Um, xm, Hm)
        }
      }))
    };

    function gH(mm, Hm, Um, dm, xm, Am) {
      let Dm = {
          width: 0,
          height: 0,
          rank: Am,
          borderType: Hm
        },
        Bm = xm[Hm][Am - 1],
        Pm = gm(mm, "border", Dm, Um);
      xm[Hm][Am] = Pm, mm.setParent(Pm, dm), Bm && mm.setEdge(Bm, Pm, {
        weight: 1
      })
    }

    function yH(mm) {
      var Hm;
      let Um = null == (Hm = mm.graph().rankdir) ? void 0 : Hm.toLowerCase();
      ("bt" === Um || "rl" === Um) && function(mm) {
        mm.nodes().forEach((Hm => WH(mm.node(Hm)))), mm.edges().forEach((Hm => {
          var Um;
          let dm = mm.edge(Hm);
          null == (Um = dm.points) || Um.forEach(WH), Object.hasOwn(dm, "y") && WH(dm)
        }))
      }(mm), ("lr" === Um || "rl" === Um) && (function(mm) {
        mm.nodes().forEach((Hm => OH(mm.node(Hm)))), mm.edges().forEach((Hm => {
          var Um;
          let dm = mm.edge(Hm);
          null == (Um = dm.points) || Um.forEach(OH), Object.hasOwn(dm, "x") && OH(dm)
        }))
      }(mm), EH(mm))
    }

    function EH(mm) {
      mm.nodes().forEach((Hm => VH(mm.node(Hm)))), mm.edges().forEach((Hm => VH(mm.edge(Hm))))
    }

    function VH(mm) {
      let Hm = mm.width;
      mm.width = mm.height, mm.height = Hm
    }

    function WH(mm) {
      mm.y = -mm.y
    }

    function OH(mm) {
      let Hm = mm.x;
      mm.x = mm.y, mm.y = Hm
    }

    function fH(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Um = {},
        dm = mm.nodes().filter((Hm => !mm.children(Hm).length)),
        xm = dm.map((Hm => mm.node(Hm).rank)),
        Am = HH(fm(Math.max, xm) + 1).map((() => []));
      return dm.sort(((Hm, Um) => mm.node(Hm).rank - mm.node(Um).rank)).forEach((function dm(xm) {
        if (Um[xm]) return;
        Um[xm] = !0;
        let Dm = mm.node(xm);
        Am[Dm.rank].push(xm);
        let Bm = mm.successors(xm);
        Bm && [...Bm].sort(((Um, dm) => function(Um, dm) {
          let xm = mm.node(Um),
            Am = mm.node(dm);
          return AH(Hm, xm, Am)
        }(Um, dm))).forEach(dm)
      })), Am
    }

    function GH(mm, Hm) {
      let Um = 0;
      for (let dm = 1; dm < Hm.length; ++dm) Um += wH(mm, Hm[dm - 1], Hm[dm]);
      return Um
    }

    function wH(mm, Hm, Um) {
      let dm = function(mm, Hm) {
          return mm.reduce(((mm, Um, dm) => (mm[Um] = Hm[dm], mm)), {})
        }(Um, Um.map(((mm, Hm) => Hm))),
        xm = Hm.flatMap((Hm => {
          let Um = mm.outEdges(Hm);
          return Um ? Um.map((Hm => ({
            pos: dm[Hm.w],
            weight: mm.edge(Hm).weight
          }))).sort(((mm, Hm) => mm.pos - Hm.pos)) : []
        })),
        Am = 1;
      for (; Am < Um.length;) Am <<= 1;
      let Dm = 2 * Am - 1;
      Am -= 1;
      let Bm = new Array(Dm).fill(0),
        Pm = 0;
      return xm.forEach((mm => {
        let Hm = mm.pos + Am;
        Bm[Hm] += mm.weight;
        let Um = 0;
        for (; Hm > 0;) Hm % 2 && (Um += Bm[Hm + 1]), Hm = Hm - 1 >> 1, Bm[Hm] += mm.weight;
        Pm += mm.weight * Um
      })), Pm
    }

    function YH(mm, Hm) {
      let Um = {};
      return mm.forEach(((mm, Hm) => {
          let dm = {
            indegree: 0,
            in: [],
            out: [],
            vs: [mm.v],
            i: Hm
          };
          void 0 !== mm.barycenter && (dm.barycenter = mm.barycenter, dm.weight = mm.weight), Um[mm.v] = dm
        })), Hm.edges().forEach((mm => {
          let Hm = Um[mm.v],
            dm = Um[mm.w];
          void 0 !== Hm && void 0 !== dm && (dm.indegree++, Hm.out.push(dm))
        })),
        function(mm) {
          let Hm = [];

          function Um(mm) {
            return Hm => {
              Hm.merged || (void 0 === Hm.barycenter || void 0 === mm.barycenter || Hm.barycenter >= mm.barycenter) && function(mm, Hm) {
                let Um = 0,
                  dm = 0;
                mm.weight && (Um += mm.barycenter * mm.weight, dm += mm.weight), Hm.weight && (Um += Hm.barycenter * Hm.weight, dm += Hm.weight), mm.vs = Hm.vs.concat(mm.vs), mm.barycenter = Um / dm, mm.weight = dm, mm.i = Math.min(Hm.i, mm.i), Hm.merged = !0
              }(mm, Hm)
            }
          }

          function dm(Hm) {
            return Um => {
              Um.in.push(Hm), 0 === --Um.indegree && mm.push(Um)
            }
          }
          for (; mm.length;) {
            let xm = mm.pop();
            Hm.push(xm), xm.in.reverse().forEach(Um(xm)), xm.out.forEach(dm(xm))
          }
          return Hm.filter((mm => !mm.merged)).map((mm => UH(mm, ["vs", "i", "barycenter", "weight"])))
        }(Object.values(Um).filter((mm => !mm.indegree)))
    }

    function iH(mm, Hm, Um, dm, xm) {
      let Am = {},
        Dm = null,
        Bm = null,
        Pm = xm;
      "boolean" == typeof Hm ? (Pm = Hm, Am = {}) : Hm && (Am = Hm, Dm = null != Um ? Um : null, Bm = null != dm ? dm : null);
      let Lm = function(mm, Hm) {
          let Um = {
            lhs: [],
            rhs: []
          };
          return mm.forEach((mm => {
            Hm(mm) ? Um.lhs.push(mm) : Um.rhs.push(mm)
          })), Um
        }(mm, (mm => Object.hasOwn(mm, "barycenter"))),
        Fm = Lm.lhs,
        hm = Lm.rhs.sort(((mm, Hm) => Hm.i - mm.i)),
        bm = [],
        am = 0,
        km = 0,
        Rm = 0;
      Fm.sort(function(mm, Hm, Um) {
        return (dm, xm) => {
          if (dm.barycenter < xm.barycenter) return -1;
          if (dm.barycenter > xm.barycenter) return 1;
          if (mm && ("string" == typeof dm.vs[0] || "string" == typeof xm.vs[0])) {
            let Um = mm.node(dm.vs[0]),
              Am = mm.node(xm.vs[0]),
              Dm = AH(Hm, Um, Am);
            if (0 !== Dm) return Dm
          }
          return Um ? xm.i - dm.i : dm.i - xm.i
        }
      }(Bm, Dm, !!Pm));
      for (let [Im, Nm] of Object.entries(Am)) {
        let mm = Fm.findIndex((mm => mm.vs[0] === Im));
        Fm.splice(mm + 1, 0, Nm)
      }
      Rm = mU(bm, hm, Rm), Fm.forEach((mm => {
        Rm += mm.vs.length, bm.push(mm.vs), am += mm.barycenter * mm.weight, km += mm.weight, Rm = mU(bm, hm, Rm)
      }));
      let lm = {
        vs: bm.flat(1)
      };
      return km && (lm.barycenter = am / km, lm.weight = km), lm
    }

    function mU(mm, Hm, Um) {
      let dm;
      for (; Hm.length && (dm = Hm[Hm.length - 1]).i <= Um;) Hm.pop(), mm.push(dm.vs), Um++;
      return Um
    }

    function HU(mm, Hm, Um, dm, xm) {
      var Am, Dm, Bm, Pm, Lm, Fm, hm, bm, am, km, Rm;
      let lm = null,
        Im = xm;
      "boolean" == typeof dm ? (Im = dm, lm = null) : void 0 !== dm && (lm = dm);
      let Nm = mm.children(Hm),
        sm = mm.node(Hm),
        pm = sm ? sm.borderLeft : void 0,
        Mm = sm ? sm.borderRight : void 0,
        Km = {};
      pm && (Nm = Nm.filter((mm => mm !== pm && mm !== Mm)));
      let Qm = function(mm) {
        return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((Hm => {
          let Um = mm.inEdges(Hm);
          if (!Um || !Um.length) return {
            v: Hm
          };
          {
            let dm = Um.reduce(((Hm, Um) => {
              let dm = mm.edge(Um),
                xm = mm.node(Um.v);
              return {
                sum: Hm.sum + dm.weight * xm.order,
                weight: Hm.weight + dm.weight
              }
            }), {
              sum: 0,
              weight: 0
            });
            return {
              v: Hm,
              barycenter: dm.sum / dm.weight,
              weight: dm.weight
            }
          }
        }))
      }(mm, Nm);
      Qm.forEach((Hm => {
        if (mm.children(Hm.v).length) {
          let {
            result: dm
          } = HU(mm, Hm.v, Um, lm, Im);
          Km[Hm.v] = dm, Object.hasOwn(dm, "barycenter") && function(mm, Hm) {
            void 0 !== mm.barycenter ? (mm.barycenter = (mm.barycenter * mm.weight + Hm.barycenter * Hm.weight) / (mm.weight + Hm.weight), mm.weight += Hm.weight) : (mm.barycenter = Hm.barycenter, mm.weight = Hm.weight)
          }(Hm, dm)
        }
      }));
      let qm = YH(Qm, Um);
      ! function(mm, Hm) {
        mm.forEach((mm => {
          mm.vs = mm.vs.flatMap((mm => Hm[mm] ? Hm[mm].vs : mm))
        }))
      }(qm, Km);
      let cm = {},
        Xm = !1;
      for (let jm = 0; jm < qm.length; jm++)
        for (let Hm = jm + 1; Hm < qm.length; Hm++)
          if (qm[jm] && qm[Hm] && null != (Am = qm[jm]) && Am.barycenter && null != (Dm = qm[Hm]) && Dm.barycenter && (null == (Bm = qm[jm]) ? void 0 : Bm.barycenter) === qm[Hm].barycenter) {
            let Um = null != (Lm = null == (Pm = qm[jm]) ? void 0 : Pm.vs[0]) ? Lm : "",
              dm = null != (hm = null == (Fm = qm[Hm]) ? void 0 : Fm.vs[0]) ? hm : "",
              xm = mm.node(Um),
              Am = mm.node(dm);
            if ("edge" === xm.dummy && "edge" === Am.dummy && (null == (bm = xm.edgeObj) ? void 0 : bm.v) === (null == (am = Am.edgeObj) ? void 0 : am.v) && (null == (km = xm.edgeObj) ? void 0 : km.w) === (null == (Rm = Am.edgeObj) ? void 0 : Rm.w)) {
              if (xm.edgeLabel.reversed) {
                cm[dm] = qm[jm], qm.splice(jm, 1), jm--;
                break
              }
              cm[Um] = qm[Hm], qm.splice(Hm, 1), Hm--
            } else Xm = !0
          } let tm = iH(qm, cm, lm, mm, Im);
      if (pm && Mm) {
        tm.vs = [pm, tm.vs, Mm].flat(1);
        let Hm = mm.predecessors(pm);
        if (Hm && Hm.length) {
          let Um = mm.node(Hm[0]),
            dm = mm.predecessors(Mm),
            xm = mm.node(dm[0]);
          Object.hasOwn(tm, "barycenter") || (tm.barycenter = 0, tm.weight = 0), tm.barycenter = (tm.barycenter * tm.weight + Um.order + xm.order) / (tm.weight + 2), tm.weight += 2
        }
      }
      return Object.defineProperty(tm, "result", {
        value: tm,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), Object.defineProperty(tm, "usedBias", {
        value: Xm,
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), tm
    }

    function UU(mm, Hm, Um, dm) {
      dm || (dm = mm.nodes());
      let xm = function(mm) {
          let Hm;
          for (; mm.hasNode(Hm = mH("_root")););
          return Hm
        }(mm),
        Am = new rm({
          compound: !0
        }).setGraph({
          root: xm
        }).setDefaultNodeLabel((Hm => mm.node(Hm)));
      return dm.forEach((dm => {
        let Dm = mm.node(dm),
          Bm = mm.parent(dm);
        if (Dm.rank === Hm || Dm.minRank <= Hm && Hm <= Dm.maxRank) {
          Am.setNode(dm), Am.setParent(dm, Bm || xm);
          let Pm = mm[Um](dm);
          Pm && Pm.forEach((Hm => {
            let Um = Hm.v === dm ? Hm.w : Hm.v,
              xm = Am.edge(Um, dm),
              Dm = void 0 !== xm ? xm.weight : 0;
            Am.setEdge(Um, dm, {
              weight: mm.edge(Hm).weight + Dm
            })
          })), Object.hasOwn(Dm, "minRank") && Am.setNode(dm, {
            borderLeft: Dm.borderLeft[Hm],
            borderRight: Dm.borderRight[Hm]
          })
        }
      })), Am
    }

    function dU(mm) {
      let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      if ("function" == typeof Hm.customOrder) return void Hm.customOrder(mm, dU);
      let dm = Gm(mm),
        xm = xU(mm, HH(1, dm + 1), "inEdges"),
        Am = xU(mm, HH(dm - 1, -1, -1), "outEdges"),
        Dm = fH(mm, Um);
      if (DU(mm, Dm), Hm.disableOptimalOrderHeuristic) return;
      let Bm, Pm = Number.POSITIVE_INFINITY,
        Lm = Hm.constraints || [];
      for (let Fm = 0, hm = 0; hm < 4; ++Fm, ++hm) {
        AU(Fm % 2 ? xm : Am, Fm % 4 >= 2, Lm, Um), Dm = Vm(mm);
        let Hm = GH(mm, Dm);
        Hm < Pm ? (hm = 0, Bm = Object.assign({}, Dm), Pm = Hm) : Hm === Pm && (Bm = structuredClone(Dm))
      }
      DU(mm, Bm)
    }

    function xU(mm, Hm, Um) {
      let dm = new Map,
        xm = (mm, Hm) => {
          dm.has(mm) || dm.set(mm, []), dm.get(mm).push(Hm)
        };
      for (let Am of mm.nodes()) {
        let Hm = mm.node(Am);
        if ("number" == typeof Hm.rank && xm(Hm.rank, Am), "number" == typeof Hm.minRank && "number" == typeof Hm.maxRank)
          for (let mm = Hm.minRank; mm <= Hm.maxRank; mm++) mm !== Hm.rank && xm(mm, Am)
      }
      return Hm.map((function(Hm) {
        return UU(mm, Hm, Um, dm.get(Hm) || [])
      }))
    }

    function AU(mm, Hm, Um, dm) {
      let xm = !0,
        Am = new rm;
      mm.forEach((function(mm) {
        Um.forEach((mm => Am.setEdge(mm.left, mm.right)));
        let Dm = mm.graph().root,
          {
            result: Bm,
            usedBias: Pm
          } = HU(mm, Dm, Am, dm, xm);
        Hm && Pm && (xm = !xm), Bm.vs.forEach(((Hm, Um) => mm.node(Hm).order = Um)),
          function(mm, Hm, Um) {
            let dm, xm = {};
            Um.forEach((Um => {
              let Am, Dm, Bm = mm.parent(Um);
              for (; Bm;) {
                if (Am = mm.parent(Bm), Am ? (Dm = xm[Am], xm[Am] = Bm) : (Dm = dm, dm = Bm), Dm && Dm !== Bm) return void Hm.setEdge(Dm, Bm);
                Bm = Am
              }
            }))
          }(mm, Am, Bm.vs)
      }))
    }

    function DU(mm, Hm) {
      Object.values(Hm).forEach((Hm => Hm.forEach(((Hm, Um) => mm.node(Hm).order = Um))))
    }

    function BU(mm, Hm, Um) {
      if (Hm > Um) {
        let mm = Hm;
        Hm = Um, Um = mm
      }
      let dm = mm[Hm];
      dm || (mm[Hm] = dm = {}), dm[Um] = !0
    }

    function PU(mm, Hm, Um) {
      if (Hm > Um) {
        let mm = Hm;
        Hm = Um, Um = mm
      }
      let dm = mm[Hm];
      return void 0 !== dm && Object.hasOwn(dm, Um)
    }

    function LU(mm, Hm, Um, dm) {
      let xm = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        Am = {},
        Dm = function(mm, Hm, Um, dm) {
          let xm = new rm,
            Am = mm.graph(),
            Dm = function(mm, Hm, Um) {
              return (dm, xm, Am) => {
                let Dm, Bm = dm.node(xm),
                  Pm = dm.node(Am),
                  Lm = 0;
                if (Lm += Bm.width / 2, Object.hasOwn(Bm, "labelpos")) switch (Bm.labelpos.toLowerCase()) {
                  case "l":
                    Dm = -Bm.width / 2;
                    break;
                  case "r":
                    Dm = Bm.width / 2
                }
                if (Dm && (Lm += Um ? Dm : -Dm), Dm = void 0, Lm += (Bm.dummy ? Hm : mm) / 2, Lm += (Pm.dummy ? Hm : mm) / 2, Lm += Pm.width / 2, Object.hasOwn(Pm, "labelpos")) switch (Pm.labelpos.toLowerCase()) {
                  case "l":
                    Dm = Pm.width / 2;
                    break;
                  case "r":
                    Dm = -Pm.width / 2
                }
                return Dm && (Lm += Um ? Dm : -Dm), Lm
              }
            }(Am.nodesep, Am.edgesep, dm);
          return Hm.forEach((Hm => {
            let dm;
            Hm.forEach((Hm => {
              let Am = Um[Hm];
              if (void 0 !== Am) {
                if (xm.setNode(Am), void 0 !== dm) {
                  let Bm = Um[dm];
                  if (void 0 !== Bm) {
                    let Um = xm.edge(Bm, Am);
                    xm.setEdge(Bm, Am, Math.max(Dm(mm, Hm, dm), Um || 0))
                  }
                }
                dm = Hm
              }
            }))
          })), xm
        }(mm, Hm, Um, xm),
        Bm = xm ? "borderLeft" : "borderRight";

      function Pm(mm, Hm) {
        let Um = Dm.nodes().slice(),
          dm = {},
          xm = Um.pop();
        for (; xm;) {
          if (dm[xm]) mm(xm);
          else {
            dm[xm] = !0, Um.push(xm);
            for (let mm of Hm(xm)) Um.push(mm)
          }
          xm = Um.pop()
        }
      }
      return Pm((function(mm) {
        let Hm = Dm.inEdges(mm);
        Am[mm] = Hm ? Hm.reduce(((mm, Hm) => {
          var Um;
          let dm = null != (Um = Am[Hm.v]) ? Um : 0,
            xm = Dm.edge(Hm);
          return Math.max(mm, dm + (void 0 !== xm ? xm : 0))
        }), 0) : 0
      }), (function(mm) {
        return Dm.predecessors(mm) || []
      })), Pm((function(Hm) {
        let Um = Dm.outEdges(Hm),
          dm = Number.POSITIVE_INFINITY;
        Um && (dm = Um.reduce(((mm, Hm) => {
          let Um = Am[Hm.w],
            dm = Dm.edge(Hm);
          return Math.min(mm, (void 0 !== Um ? Um : 0) - (void 0 !== dm ? dm : 0))
        }), Number.POSITIVE_INFINITY));
        let xm = mm.node(Hm);
        dm !== Number.POSITIVE_INFINITY && xm.borderType !== Bm && (Am[Hm] = Math.max(void 0 !== Am[Hm] ? Am[Hm] : 0, dm))
      }), (function(mm) {
        return Dm.successors(mm) || []
      })), Object.keys(dm).forEach((mm => {
        var Hm;
        let dm = Um[mm];
        void 0 !== dm && (Am[mm] = null != (Hm = Am[dm]) ? Hm : 0)
      })), Am
    }

    function FU(mm, Hm) {
      let Um, dm = Vm(mm),
        xm = Object.assign(function(mm, Hm) {
          let Um = {};
          return Hm.length && Hm.reduce((function(Hm, dm) {
            let xm = 0,
              Am = 0,
              Dm = Hm.length,
              Bm = dm[dm.length - 1];
            return dm.forEach(((Hm, Pm) => {
              let Lm = function(mm, Hm) {
                  if (mm.node(Hm).dummy) {
                    let Um = mm.predecessors(Hm);
                    if (Um) return Um.find((Hm => mm.node(Hm).dummy))
                  }
                }(mm, Hm),
                Fm = Lm ? mm.node(Lm).order : Dm;
              (Lm || Hm === Bm) && (dm.slice(Am, Pm + 1).forEach((Hm => {
                let dm = mm.predecessors(Hm);
                dm && dm.forEach((dm => {
                  let Am = mm.node(dm),
                    Dm = Am.order;
                  (Dm < xm || Fm < Dm) && (!Am.dummy || !mm.node(Hm).dummy) && BU(Um, dm, Hm)
                }))
              })), Am = Pm + 1, xm = Fm)
            })), dm
          })), Um
        }(mm, dm), function(mm, Hm) {
          let Um = {};

          function dm(Hm, dm, xm, Am, Dm) {
            HH(dm, xm).forEach((dm => {
              let xm = Hm[dm];
              if (void 0 !== xm && mm.node(xm).dummy) {
                let Hm = mm.predecessors(xm);
                Hm && Hm.forEach((Hm => {
                  if (void 0 === Hm) return;
                  let dm = mm.node(Hm);
                  dm.dummy && (dm.order < Am || dm.order > Dm) && BU(Um, Hm, xm)
                }))
              }
            }))
          }
          return Hm.length && Hm.reduce((function(Hm, Um) {
            let xm = -1,
              Am = -1,
              Dm = 0;
            return Um.forEach(((Bm, Pm) => {
              if ("border" === mm.node(Bm).dummy) {
                let Hm = mm.predecessors(Bm);
                if (Hm && Hm.length) {
                  let Bm = Hm[0];
                  if (void 0 === Bm) return;
                  Am = mm.node(Bm).order, dm(Um, Dm, Pm, xm, Am), Dm = Pm, xm = Am
                }
              }
              dm(Um, Dm, Um.length, Am, Hm.length)
            })), Um
          })), Um
        }(mm, dm)),
        Am = {};
      ["u", "d"].forEach((Dm => {
        Um = "u" === Dm ? dm : Object.values(dm).reverse(), ["l", "r"].forEach((dm => {
          "r" === dm && (Um = Um.map((mm => Object.values(mm).reverse())));
          let Bm = function(mm, Hm, Um, dm, xm) {
              let Am = {},
                Dm = {},
                Bm = {};
              return Hm.forEach((mm => {
                mm.forEach(((mm, Hm) => {
                  Am[mm] = mm, Dm[mm] = mm, Bm[mm] = Hm
                }))
              })), Hm.forEach((Hm => {
                let Pm = -1,
                  Lm = -1,
                  Fm = !1,
                  hm = Hm,
                  bm = Hm.findIndex((Hm => (null == xm ? void 0 : xm.includes(Hm)) || hU(Hm, mm, xm)));
                bm > 0 && (hm = [Hm[bm], ...Hm.slice(0, bm), ...Hm.slice(bm + 1)], Fm = !0), hm.forEach((Hm => {
                  var hm;
                  let bm = dm(Hm);
                  if (bm && bm.length) {
                    null != xm && xm.includes(Hm) && (bm = bm.filter((Hm => hU(Hm, mm, xm))));
                    let dm = bm.sort(((mm, Hm) => {
                        let Um = Bm[mm],
                          dm = Bm[Hm];
                        return (void 0 !== Um ? Um : 0) - (void 0 !== dm ? dm : 0)
                      })),
                      am = (dm.length - 1) / 2;
                    for (let mm = Math.floor(am), xm = Math.ceil(am); mm <= xm; ++mm) {
                      let xm = dm[mm];
                      if (void 0 === xm) continue;
                      let bm = Bm[xm];
                      if (void 0 !== bm && Dm[Hm] === Hm && Pm < bm && Bm[xm] !== Lm && !PU(Um, Hm, xm)) {
                        let mm = Am[xm];
                        void 0 !== mm && (Dm[xm] = Hm, Dm[Hm] = Am[Hm] = mm, Pm = bm, Fm && (Pm = -1, Lm = null != (hm = Bm[xm]) ? hm : -1, Fm = !1))
                      }
                    }
                  }
                }))
              })), {
                root: Am,
                align: Dm
              }
            }(mm, Um, xm, (Hm => ("u" === Dm ? mm.predecessors(Hm) : mm.successors(Hm)) || []), Hm),
            Pm = LU(mm, Um, Bm.root, Bm.align, "r" === dm);
          "r" === dm && (Pm = dH(Pm, (mm => -mm))), Am[Dm + dm] = Pm
        }))
      }));
      let Dm = function(mm, Hm) {
        return Object.values(Hm).reduce(((Hm, Um) => {
          let dm = Number.NEGATIVE_INFINITY,
            xm = Number.POSITIVE_INFINITY;
          Object.entries(Um).forEach((Hm => {
            let [Um, Am] = Hm, Dm = function(mm, Hm) {
              return mm.node(Hm).width
            }(mm, Um) / 2;
            dm = Math.max(Am + Dm, dm), xm = Math.min(Am - Dm, xm)
          }));
          let Am = dm - xm;
          return Am < Hm[0] && (Hm = [Am, Um]), Hm
        }), [Number.POSITIVE_INFINITY, null])[1]
      }(mm, Am);
      return function(mm, Hm) {
          let Um = Object.values(Hm),
            dm = fm(Math.min, Um),
            xm = fm(Math.max, Um);
          ["u", "d"].forEach((Um => {
            ["l", "r"].forEach((Am => {
              let Dm = Um + Am,
                Bm = mm[Dm];
              if (!Bm || Bm === Hm) return;
              let Pm = Object.values(Bm),
                Lm = dm - fm(Math.min, Pm);
              "l" !== Am && (Lm = xm - fm(Math.max, Pm)), Lm && (mm[Dm] = dH(Bm, (mm => mm + Lm)))
            }))
          }))
        }(Am, Dm),
        function(mm) {
          let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
            Um = mm.ul;
          return Um ? dH(Um, ((Um, dm) => {
            var xm, Am;
            if (Hm) {
              let Um = Hm.toLowerCase(),
                xm = mm[Um];
              if (xm && void 0 !== xm[dm]) return xm[dm]
            }
            let Dm = Object.values(mm).map((mm => {
              let Hm = mm[dm];
              return void 0 !== Hm ? Hm : 0
            })).sort(((mm, Hm) => mm - Hm));
            return ((null != (xm = Dm[1]) ? xm : 0) + (null != (Am = Dm[2]) ? Am : 0)) / 2
          })) : {}
        }(Am, mm.graph().align)
    }

    function hU(mm, Hm, Um) {
      var dm;
      if (!Um) return !1;
      let xm = null == (dm = Hm.node(mm)) ? void 0 : dm.edgeObj;
      if (!xm || Hm.node(mm).edgeLabel.reversed) return !1;
      let Am = Um.indexOf(null == xm ? void 0 : xm.v),
        Dm = Um.indexOf(null == xm ? void 0 : xm.w);
      return -1 !== Am && -1 !== Dm && Am === (Dm + 1) % Um.length || Am === (Dm - 1) % Um.length
    }

    function bU(mm, Hm) {
      (function(mm) {
        let Hm = Vm(mm),
          Um = mm.graph(),
          dm = Um.ranksep,
          xm = Um.rankalign,
          Am = 0;
        Hm.forEach((Hm => {
          let Um = Hm.reduce(((Hm, Um) => {
            var dm;
            let xm = null != (dm = mm.node(Um).height) ? dm : 0;
            return Hm > xm ? Hm : xm
          }), 0);
          Hm.forEach((Hm => {
            let dm = mm.node(Hm);
            dm.y = "top" === xm ? Am + dm.height / 2 : "bottom" === xm ? Am + Um - dm.height / 2 : Am + Um / 2
          })), Am += Um + dm
        }))
      })(mm = ym(mm)), Object.entries(FU(mm, Hm)).forEach((Hm => {
        let [Um, dm] = Hm;
        return mm.node(Um).x = dm
      }))
    }
    var aU = new WeakMap;

    function kU(mm) {
      return lU(mm, Ym, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), mm
    }

    function RU(mm, Hm, Um) {
      let dm = Hm;
      for (; void 0 !== dm;) {
        let Hm = mm.parent(dm);
        if (Hm === Um) return dm;
        dm = Hm
      }
    }

    function lU(mm, Hm, Um) {
      var dm;
      let xm = mm.nodes().filter((Hm => mm.children(Hm).length)),
        Am = {};
      xm.forEach((dm => {
        let xm = mm.node(dm);
        if (xm && xm.rankdir) {
          let Dm = new rm({
            multigraph: !0,
            compound: !0
          });
          Dm.setGraph({
            rankdir: xm.rankdir
          });
          let Bm = mm.children(dm);
          Bm.forEach((Hm => {
            let Um = {
              ...mm.node(Hm)
            };
            Dm.setNode(Hm, Um);
            let xm = mm.parent(Hm);
            xm && xm !== dm && Bm.includes(xm) && Dm.setParent(Hm, xm)
          }));
          let Pm = new Set;
          mm.edges().forEach((Hm => {
            let Um = RU(mm, Hm.v, dm),
              xm = RU(mm, Hm.w, dm);
            if (Um && xm && Um !== xm) {
              let dm = `${Um}\0${xm}`;
              Pm.has(dm) || (Pm.add(dm), Dm.setEdge(Um, xm, {
                ...mm.edge(Hm)
              }))
            }
          })), lU(Dm, Hm, Um);
          let Lm = XU(Dm);
          IU(Lm, Hm, Um, null), NU(Dm, Lm);
          let Fm = 1 / 0,
            hm = 1 / 0,
            bm = -1 / 0,
            am = -1 / 0;
          Dm.nodes().forEach((mm => {
            if (mm === dm) return;
            let Hm = Dm.node(mm);
            Hm && "number" == typeof Hm.x && "number" == typeof Hm.y && "number" == typeof Hm.width && "number" == typeof Hm.height && (Fm = Math.min(Fm, Hm.x - Hm.width / 2), bm = Math.max(bm, Hm.x + Hm.width / 2), hm = Math.min(hm, Hm.y - Hm.height / 2), am = Math.max(am, Hm.y + Hm.height / 2))
          })), (!isFinite(Fm) || !isFinite(hm) || !isFinite(bm) || !isFinite(am)) && (Fm = hm = 0, bm = am = 0);
          let km = bm - Fm,
            Rm = am - hm;
          Am[dm] = {
            minX: Fm,
            kH: hm,
            maxX: bm,
            RH: am,
            width: km,
            height: Rm,
            offsetX: Fm,
            offsetY: hm
          }, xm._dagreClusterSubgraph = Dm
        }
      }));
      let Dm = [],
        Bm = new Map;
      xm.forEach((Hm => {
        let Um = mm.node(Hm);
        Um && Um.rankdir && Am[Hm] && Bm.set(Hm, (mm.children(Hm) || []).filter((mm => mm !== Hm)))
      }));
      let Pm = new Set([...Bm.values()].flat()),
        Lm = new Map;
      Bm.forEach(((Hm, Um) => {
        Pm.has(Um) || Lm.set(Um, (Hm => {
          let Um = [],
            dm = (mm.children(Hm) || []).filter((mm => mm !== Hm));
          for (; dm.length > 0;) {
            let Hm = dm.shift();
            Um.push(Hm), (mm.children(Hm) || []).filter((mm => mm !== Hm)).forEach((mm => dm.push(mm)))
          }
          return Um
        })(Um))
      }));
      let Fm = new Set([...Lm.values()].flat()),
        hm = mm => {
          for (let [Hm, Um] of Lm)
            if (Um.includes(mm)) return Hm;
          return mm
        },
        bm = [];
      mm.edges().forEach((Hm => {
        (Fm.has(Hm.v) || Fm.has(Hm.w)) && bm.push({
          edge: Hm,
          label: mm.edge(Hm)
        })
      }));
      let am = new Map;
      Fm.forEach((Hm => {
        let Um = mm.parent(Hm);
        am.set(Hm, "string" == typeof Um ? Um : void 0)
      })), Lm.forEach(((Hm, Um) => {
        let dm = mm.node(Um),
          xm = [];
        Hm.forEach((Hm => {
          let Um = mm.node(Hm);
          Um && (xm.push({
            id: Hm,
            node: Um,
            parent: am.get(Hm)
          }), mm.removeNode(Hm))
        }));
        let Bm = bm.filter((mm => {
            let {
              edge: Um
            } = mm;
            return Hm.includes(Um.v) || Hm.includes(Um.w)
          })),
          Pm = Am[Um];
        dm && (Dm.push({
          clusterId: Um,
          subgraph: dm._dagreClusterSubgraph,
          bounds: Pm,
          children: Hm,
          removedNodes: xm,
          removedEdges: Bm
        }), dm.width = Pm.width, dm.height = Pm.height)
      }));
      let km = new Set;
      bm.forEach((Hm => {
        let {
          edge: Um,
          label: dm
        } = Hm, xm = hm(Um.v), Am = hm(Um.w);
        if (xm !== Am && mm.hasNode(xm) && mm.hasNode(Am)) {
          let Hm = `${xm}\0${Am}`;
          km.has(Hm) || (km.add(Hm), mm.setEdge(xm, Am, {
            ...dm,
            width: 0,
            height: 0
          }))
        }
      }));
      let Rm = XU(mm),
        lm = IU(Rm, Hm, Um, null != (dm = aU.get(mm)) ? dm : null);
      aU.set(mm, lm), NU(mm, Rm), km.forEach((Hm => {
        let Um = Hm.indexOf("\0"),
          dm = Hm.slice(0, Um),
          xm = Hm.slice(Um + 1);
        mm.hasEdge(dm, xm) && mm.removeEdge(dm, xm)
      })), Dm.forEach((Hm => {
        let {
          clusterId: Um,
          subgraph: dm,
          bounds: xm,
          removedNodes: Am,
          removedEdges: Dm
        } = Hm;
        var Bm, Pm;
        let Lm = mm.node(Um),
          Fm = null != (Bm = null == Lm ? void 0 : Lm.x) ? Bm : 0,
          hm = null != (Pm = null == Lm ? void 0 : Lm.y) ? Pm : 0,
          bm = (xm.minX + xm.maxX) / 2,
          am = (xm.kH + xm.RH) / 2;
        Am.forEach((Hm => {
          let {
            id: Um,
            node: dm,
            parent: xm
          } = Hm;
          mm.setNode(Um, dm), void 0 !== xm && mm.setParent(Um, xm)
        })), Dm.forEach((Hm => {
          let {
            edge: Um,
            label: dm
          } = Hm;
          mm.setEdge(Um, dm)
        })), dm.nodes().forEach((Hm => {
          if (Hm === Um) return;
          let xm = dm.node(Hm),
            Am = mm.node(Hm);
          Am && xm && "number" == typeof xm.x && "number" == typeof xm.y && (Am.x = Fm + (xm.x - bm), Am.y = hm + (xm.y - am))
        })), delete Lm._dagreClusterSubgraph
      })), xm.forEach((Hm => {
        var Um, dm;
        let xm = mm.node(Hm),
          Dm = Am[Hm];
        if (xm && xm.rankdir && xm._dagreClusterSubgraph && Dm) {
          let Am = xm._dagreClusterSubgraph,
            Bm = null != (Um = xm.x) ? Um : 0,
            Pm = null != (dm = xm.y) ? dm : 0,
            Lm = (Dm.minX + Dm.maxX) / 2,
            Fm = (Dm.kH + Dm.RH) / 2;
          Am.nodes().forEach((Um => {
            if (Um === Hm) return;
            let dm = Am.node(Um),
              xm = mm.node(Um);
            if (xm && dm && "number" == typeof dm.x && "number" == typeof dm.y) {
              let mm = dm.x - Lm,
                Hm = dm.y - Fm;
              xm.x = Bm + mm, xm.y = Pm + Hm
            }
          })), delete xm._dagreClusterSubgraph
        }
      }))
    }

    function IU(mm, Hm, Um) {
      let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      var xm, Am;
      let Dm = !1 !== (null == Um ? void 0 : Um.useDynamic),
        Bm = Dm && null != (xm = null == dm ? void 0 : dm.graph) ? xm : null,
        Pm = Dm && null != (Am = null == dm ? void 0 : dm.rawNodes) ? Am : null;
      Hm("    makeSpaceForEdgeLabels", (() => function(mm) {
        let Hm = mm.graph();
        Hm.ranksep /= 2, mm.edges().forEach((Um => {
          var dm;
          let xm = mm.edge(Um);
          xm.minlen *= 2, "c" !== (null != (dm = xm.labelpos) ? dm : "r").toLowerCase() && ("TB" === Hm.rankdir || "BT" === Hm.rankdir ? xm.width += xm.labeloffset : xm.height += xm.labeloffset)
        }))
      }(mm))), Hm("    removeSelfEdges", (() => function(mm) {
        mm.edges().forEach((Hm => {
          if (Hm.v === Hm.w) {
            let Um = mm.node(Hm.v);
            Um.selfEdges || (Um.selfEdges = []), Um.selfEdges.push({
              e: Hm,
              label: mm.edge(Hm)
            }), mm.removeEdge(Hm)
          }
        }))
      }(mm))), Hm("    acyclic", (() => kH(mm, Bm))), Hm("    nestingGraph.run", (() => eH(mm))), Hm("    rank", (() => zH(ym(mm)))), Hm("    injectEdgeLabelProxies", (() => function(mm) {
        mm.edges().forEach((Hm => {
          let Um = mm.edge(Hm);
          if (Um.width && Um.height) {
            let Um = mm.node(Hm.v),
              dm = {
                rank: (mm.node(Hm.w).rank - Um.rank) / 2 + Um.rank,
                e: Hm
              };
            gm(mm, "edge-proxy", dm, "_ep")
          }
        }))
      }(mm))), Hm("    removeEmptyRanks", (() => function(mm) {
        let Hm = mm.nodes().map((Hm => mm.node(Hm).rank)).filter((mm => void 0 !== mm)),
          Um = fm(Math.min, Hm),
          dm = [];
        mm.nodes().forEach((Hm => {
          let xm = mm.node(Hm).rank - Um;
          dm[xm] || (dm[xm] = []), dm[xm].push(Hm)
        }));
        let xm = 0,
          Am = mm.graph().nodeRankFactor;
        Array.from(dm).forEach(((Hm, Um) => {
          void 0 === Hm && Um % Am !== 0 ? --xm : void 0 !== Hm && xm && Hm.forEach((Hm => mm.node(Hm).rank += xm))
        }))
      }(mm))), Hm("    nestingGraph.cleanup", (() => function(mm) {
        let Hm = mm.graph();
        mm.removeNode(Hm.nestingRoot), delete Hm.nestingRoot, mm.edges().forEach((Hm => {
          mm.edge(Hm).nestingEdge && mm.removeEdge(Hm)
        }))
      }(mm))), Hm("    normalizeRanks", (() => function(mm) {
        let Hm = mm.nodes().map((Hm => {
            let Um = mm.node(Hm).rank;
            return void 0 === Um ? Number.MAX_VALUE : Um
          })),
          Um = fm(Math.min, Hm);
        mm.nodes().forEach((Hm => {
          let dm = mm.node(Hm);
          Object.hasOwn(dm, "rank") && (dm.rank -= Um)
        }))
      }(mm))), Hm("    assignRankMinMax", (() => function(mm) {
        let Hm = 0;
        mm.nodes().forEach((Um => {
          let dm = mm.node(Um);
          dm.borderTop && (dm.minRank = mm.node(dm.borderTop).rank, dm.maxRank = mm.node(dm.borderBottom).rank, Hm = Math.max(Hm, dm.maxRank))
        })), mm.graph().maxRank = Hm
      }(mm))), Hm("    removeEdgeLabelProxies", (() => function(mm) {
        mm.nodes().forEach((Hm => {
          let Um = mm.node(Hm);
          if ("edge-proxy" === Um.dummy) {
            let dm = Um;
            mm.edge(dm.e).labelRank = Um.rank, mm.removeNode(Hm)
          }
        }))
      }(mm))), Hm("    normalize.run", (() => RH(mm))), Hm("    parentDummyChains", (() => TH(mm))), Hm("    addBorderSegments", (() => rH(mm))), Hm("    order", (() => dU(mm, Um, Pm))), Hm("    insertSelfEdges", (() => function(mm) {
        Vm(mm).forEach((Hm => {
          let Um = 0;
          Hm.forEach(((Hm, dm) => {
            let xm = mm.node(Hm);
            "number" != typeof xm.rank && (xm.rank = 0), xm.order = dm + Um, (xm.selfEdges || []).forEach((Hm => {
              gm(mm, "selfedge", {
                width: Hm.label.width,
                height: Hm.label.height,
                rank: xm.rank,
                order: dm + ++Um,
                e: Hm.e,
                edgeLabel: Hm.label
              }, "_se"), (!Array.isArray(Hm.label.points) || 7 !== Hm.label.points.length) && (Hm.label.points = [{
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
            })), delete xm.selfEdges
          }))
        }))
      }(mm))), Hm("    adjustCoordinateSystem", (() => function(mm) {
        var Hm;
        let Um = null == (Hm = mm.graph().rankdir) ? void 0 : Hm.toLowerCase();
        ("lr" === Um || "rl" === Um) && EH(mm)
      }(mm))), Hm("    position", (() => bU(mm, Um.corePath))), Hm("    positionSelfEdges", (() => function(mm) {
        mm.nodes().forEach((Hm => {
          let Um = mm.node(Hm),
            dm = mm => "number" == typeof mm && isFinite(mm);
          if ("selfedge" === Um.dummy) {
            let xm = Um,
              Am = mm.node(xm.e.v),
              Dm = dm(null == Am ? void 0 : Am.x) ? Am.x : 0,
              Bm = dm(null == Am ? void 0 : Am.y) ? Am.y : 0,
              Pm = dm(null == Am ? void 0 : Am.width) ? Am.width : 0,
              Lm = dm(null == Am ? void 0 : Am.height) ? Am.height : 0,
              Fm = dm(Um.x) ? Um.x : Dm,
              hm = dm(Um.y) ? Um.y : Bm,
              bm = Pm / 2,
              am = Lm / 2;
            xm.edgeLabel.points = [{
              x: Fm + bm,
              y: hm - am
            }, {
              x: Fm + bm,
              y: hm - am
            }, {
              x: Fm,
              y: hm
            }, {
              x: Fm - bm,
              y: hm + am
            }, {
              x: Fm - bm,
              y: hm + am
            }, {
              x: Fm,
              y: hm
            }, {
              x: Fm,
              y: hm
            }], xm.edgeLabel.x = Fm, xm.edgeLabel.y = hm, mm.setEdge(xm.e, xm.edgeLabel), mm.removeNode(Hm)
          } else Um && Array.isArray(Um.selfEdges) && Um.selfEdges.forEach((mm => {
            if (!Array.isArray(mm.label.points) || 7 !== mm.label.points.length) {
              let Hm = dm(Um.x) ? Um.x : 0,
                xm = dm(Um.y) ? Um.y : 0,
                Am = (dm(Um.width) ? Um.width : 0) / 2,
                Dm = (dm(Um.height) ? Um.height : 0) / 2;
              mm.label.points = [{
                x: Hm + Am,
                y: xm - Dm
              }, {
                x: Hm + Am,
                y: xm - Dm
              }, {
                x: Hm,
                y: xm
              }, {
                x: Hm - Am,
                y: xm + Dm
              }, {
                x: Hm - Am,
                y: xm + Dm
              }, {
                x: Hm,
                y: xm
              }, {
                x: Hm,
                y: xm
              }]
            }
          }))
        }))
      }(mm)));
      let Lm = JSON.parse(JSON.stringify(mm._nodes));
      return Hm("    removeBorderNodes", (() => function(mm) {
        mm.nodes().forEach((Hm => {
          if (mm.children(Hm).length) {
            let Um = mm.node(Hm),
              dm = mm.node(Um.borderTop),
              xm = mm.node(Um.borderBottom),
              Am = mm.node(Um.borderLeft[Um.borderLeft.length - 1]),
              Dm = mm.node(Um.borderRight[Um.borderRight.length - 1]);
            Um.width = Math.abs(Dm.x - Am.x), Um.height = Math.abs(xm.y - dm.y), Um.x = Am.x + Um.width / 2, Um.y = dm.y + Um.height / 2
          }
        })), mm.nodes().forEach((Hm => {
          "border" === mm.node(Hm).dummy && mm.removeNode(Hm)
        }))
      }(mm))), Hm("    normalize.undo", (() => function(mm) {
        mm.graph().dummyChains.forEach((Hm => {
          let Um, dm = mm.node(Hm),
            xm = dm.edgeLabel;
          for (mm.setEdge(dm.edgeObj, xm); dm.dummy;) Um = mm.successors(Hm)[0], mm.removeNode(Hm), xm.points.push({
            x: dm.x,
            y: dm.y
          }), "edge-label" === dm.dummy && (xm.x = dm.x, xm.y = dm.y, xm.width = dm.width, xm.height = dm.height), Hm = Um, dm = mm.node(Hm)
        }))
      }(mm))), Hm("    fixupEdgeLabelCoords", (() => function(mm) {
        mm.edges().forEach((Hm => {
          let Um = mm.edge(Hm);
          if (Object.hasOwn(Um, "x")) switch (("l" === Um.labelpos || "r" === Um.labelpos) && (Um.width -= Um.labeloffset), Um.labelpos) {
            case "l":
              Um.x -= Um.width / 2 + Um.labeloffset;
              break;
            case "r":
              Um.x += Um.width / 2 + Um.labeloffset
          }
        }))
      }(mm))), Hm("    undoCoordinateSystem", (() => yH(mm))), Hm("    translateGraph", (() => function(mm) {
        let Hm = Number.POSITIVE_INFINITY,
          Um = 0,
          dm = Number.POSITIVE_INFINITY,
          xm = 0,
          Am = mm.graph(),
          Dm = Am.marginx || 0,
          Bm = Am.marginy || 0;

        function Pm(mm) {
          let Am = mm.x,
            Dm = mm.y,
            Bm = mm.width,
            Pm = mm.height;
          Hm = Math.min(Hm, Am - Bm / 2), Um = Math.max(Um, Am + Bm / 2), dm = Math.min(dm, Dm - Pm / 2), xm = Math.max(xm, Dm + Pm / 2)
        }
        mm.nodes().forEach((Hm => Pm(mm.node(Hm)))), mm.edges().forEach((Hm => {
          let Um = mm.edge(Hm);
          Object.hasOwn(Um, "x") && Pm(Um)
        })), Hm -= Dm, dm -= Bm, mm.nodes().forEach((Um => {
          let xm = mm.node(Um);
          xm.x -= Hm, xm.y -= dm
        })), mm.edges().forEach((Um => {
          let xm = mm.edge(Um);
          xm.points.forEach((mm => {
            mm.x -= Hm, mm.y -= dm
          })), Object.hasOwn(xm, "x") && (xm.x -= Hm), Object.hasOwn(xm, "y") && (xm.y -= dm)
        })), Am.width = Um - Hm + Dm, Am.height = xm - dm + Bm
      }(mm))), Hm("    assignNodeIntersects", (() => function(mm) {
        mm.edges().forEach((Hm => {
          if (Hm.v === Hm.w) return;
          let Um, dm, xm = mm.edge(Hm),
            Am = mm.node(Hm.v),
            Dm = mm.node(Hm.w);
          xm.points ? (Um = xm.points[0], dm = xm.points[xm.points.length - 1]) : (xm.points = [], Um = Dm, dm = Am), xm.points.unshift(Em(Am, Um)), xm.points.push(Em(Dm, dm))
        }))
      }(mm))), Hm("    reversePoints", (() => function(mm) {
        mm.edges().forEach((Hm => {
          let Um = mm.edge(Hm);
          Um.reversed && Um.points.reverse()
        }))
      }(mm))), Hm("    acyclic.undo", (() => function(mm) {
        mm.edges().forEach((Hm => {
          let Um = mm.edge(Hm);
          if (Um.reversed) {
            mm.removeEdge(Hm);
            let dm = Um.forwardName;
            delete Um.reversed, delete Um.forwardName, mm.setEdge(Hm.w, Hm.v, Um, dm)
          }
        }))
      }(mm))), {
        graph: mm,
        rawNodes: Lm
      }
    }

    function NU(mm, Hm) {
      mm.nodes().forEach((Um => {
        let dm = mm.node(Um),
          xm = Hm.node(Um);
        dm && (dm.x = xm.x, dm.y = xm.y, dm.order = xm.order, dm.rank = xm.rank, Hm.children(Um).length && (dm.width = xm.width, dm.height = xm.height))
      })), mm.edges().forEach((Um => {
        let dm = mm.edge(Um),
          xm = Hm.edge(Um);
        dm.points = xm.points, Object.hasOwn(xm, "x") && (dm.x = xm.x, dm.y = xm.y)
      })), mm.graph().width = Hm.graph().width, mm.graph().height = Hm.graph().height
    }
    var sU = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
      pU = {
        ranksep: 50,
        edgesep: 20,
        nodesep: 50,
        rankdir: "TB",
        rankalign: "center"
      },
      MU = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
      KU = ["width", "height", "rank"],
      QU = {
        width: 0,
        height: 0
      },
      qU = ["minlen", "weight", "width", "height", "labeloffset"],
      cU = {
        minlen: 1,
        weight: 1,
        width: 0,
        height: 0,
        labeloffset: 10,
        labelpos: "r"
      },
      vU = ["labelpos"];

    function XU(mm) {
      let Hm = new rm({
          multigraph: !0,
          compound: !0
        }),
        Um = jU(mm.graph());
      return Hm.setGraph(Object.assign({}, pU, tU(Um, sU), UH(Um, MU))), mm.nodes().forEach((Um => {
        let dm = tU(jU(mm.node(Um)), KU);
        Object.keys(QU).forEach((mm => {
          void 0 === dm[mm] && (dm[mm] = QU[mm])
        })), Hm.setNode(Um, dm);
        let xm = mm.parent(Um);
        void 0 !== xm && Hm.setParent(Um, xm)
      })), mm.edges().forEach((Um => {
        let dm = jU(mm.edge(Um));
        Hm.setEdge(Um, Object.assign({}, cU, tU(dm, qU), UH(dm, vU)))
      })), Hm
    }

    function tU(mm, Hm) {
      return dH(UH(mm, Hm), Number)
    }

    function jU(mm) {
      let Hm = {};
      return mm && Object.entries(mm).forEach((mm => {
        let [Um, dm] = mm;
        "string" == typeof Um && (Um = Um.toLowerCase()), Hm[Um] = dm
      })), Hm
    }

    function ZU(mm) {
      let Hm = Vm(mm),
        Um = new rm({
          compound: !0,
          multigraph: !0
        }).setGraph({});
      return mm.nodes().forEach((Hm => {
        Um.setNode(Hm, {
          label: Hm
        }), Um.setParent(Hm, "layer" + mm.node(Hm).rank)
      })), mm.edges().forEach((mm => Um.setEdge(mm.v, mm.w, {}, mm.name))), Hm.forEach(((mm, Hm) => {
        let dm = "layer" + Hm;
        Um.setNode(dm, {
          rank: "same"
        }), mm.reduce(((mm, Hm) => (Um.setEdge(mm, Hm, {
          style: "invis"
        }), Hm)))
      })), Um
    }
    var CU = {
        time: wm,
        notime: Ym
      },
      nU = {
        graphlib: Am,
        version: DH,
        layout: kU,
        debug: ZU,
        util: {
          time: wm,
          notime: Ym
        }
      }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);